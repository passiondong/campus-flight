"""Extend SEU to Jiangning Wireless Valley in the campus local metric CRS.

python valley_update.py                     # uses raw/wireless.json only
python valley_update.py --extract DIR       # optional refresh, see SOURCES.md
The campus survey boundary stays in d.border. d.valley belongs to the city.
"""
from pathlib import Path
import argparse, base64, collections, json, math, random, zlib
import numpy as np
from shapely import contains_xy, union_all, make_valid
from shapely.geometry import Polygon, Point, LineString, box
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates

root = Path(__file__).resolve().parent
source = root / 'raw/wireless.json'
target = root / 'web/seu.js'
extent, step = 2448, 9
grid = 2 * extent // step + 1
park, lake, canal, garden, southern = 327007784, 405433761, 1525415084, 884451832, 327007888
def read(path):
    return json.loads(path.read_bytes())
def dump(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':'), allow_nan=False)
def line(coords):
    return [[round(x, 1), round(z, 1)] for x, z in coords]
def ring(poly):
    return line(list(poly.exterior.coords)[:-1])
def area(p):
    return int(round(Polygon(p).area))
def polygon_parts(p):
    if not p.is_empty:
        if p.geom_type == 'Polygon':
            yield p
        elif hasattr(p, 'geoms'):
            for q in p.geoms:
                yield from polygon_parts(q)

def extract(directory, data):
    # A cut from OSM v0.6, no author, changeset or account metadata in the release.
    elements = read(directory / 'south.json')['elements']
    nodes, roads, stops = {}, {}, []
    for a in elements:
        if a['type'] != 'node':
            continue
        pt = [round((a['lon'] - data['lon']) * data['mx'], 1),
              round((data['lat'] - a['lat']) * data['my'], 1)]
        nodes[a['id']] = pt
        tags = a.get('tags', {})
        if not (1400 < pt[1] < 2240 and -550 < pt[0] < 1100):
            continue
        if tags.get('highway') == 'bus_stop' and 'name' in tags:
            stops.append(['bus', *pt, tags['name']])
        if tags.get('railway') == 'subway_entrance':
            stops.append(['metro', *pt, tags.get('name', '秣周东路')])
    for a in elements:
        if a['type'] != 'way':
            continue
        tags = a.get('tags', {})
        if a['id'] not in {park, lake, canal, garden, southern} and 'highway' not in tags:
            continue
        p = [nodes[n] for n in a['nodes']]
        if max(v[1] for v in p) < 1430 or min(v[1] for v in p) > extent:
            continue
        roads[a['id']] = [tags.get('highway', ''), tags.get('name', ''), int(tags.get('oneway') == 'yes'),
                          int(tags.get('bridge') == 'yes'), p]
    # Sample the same terrain tile as build.py. Keep the original 9 m spacing.
    dem = np.load(directory / 'seu.npz')
    z, x = np.mgrid[-extent:extent+1:step,-extent:extent+1:step]
    ht = map_coordinates(gaussian_filter(np.clip(dem['a'], 0, 999), 7),
                         [dem['y'] + z / dem['m'], dem['x'] + x / dem['m']], order=1) - data['base']
    raw_ht = np.rint(ht * 10).astype('<i2')
    terrain = base64.b64encode(zlib.compress(raw_ht.tobytes(), 9)).decode()
    # The 2020 survey predates an expansion. Only use it for plausible remaining context.
    context = []
    for h, ps, fid in read(directory / 'southern-glob.json'):
        shape = Polygon(ps[0])
        if shape.is_valid and shape.area > 114 and shape.centroid.y < 2510:
            context.append([h, line(ps[0]), fid])
    cut = dict(credit='© OpenStreetMap contributors, ODbL 1.0. 3D-GloBFP (Che et al.), CC BY 4.0. Mapzen / Tilezen terrain. See SOURCES.md.',
               origin=[data['lon'],data['lat']], step=step, radius=extent, ways=roads, stops=stops,
               terrain=terrain, context=context)
    source.parent.mkdir(exist_ok=True)
    source.write_text(dump(cut)+'\n',encoding='utf8')

def prepare(d):
    # This update is reversible for regenerating the southern district.
    if old := d.pop('valley', None):
        m = old['base']
        pad = (d['g'] - m['g']) // 2
        d['ht'] = np.array(d['ht']).reshape((d['g'],d['g']))[pad:-pad,pad:-pad].ravel().tolist()
        for i,p in m['lines'].items():
            d['roads'][int(i)] = p
        d.update(g=m['g'], r=m['r'])
        for k,n in m['counts'].items():
            d[k] = d[k][:n]
        for k,n in m['gardens'].items():
            d['gardens'][k] = d['gardens'][k][:n]
    assert d['k']=='seu' and d['g']==321 and (d['r']*2)==(d['g']-1)*step
    assert d['roads'][32][4]=='双龙大道' and d['roads'][461][4]=='苏源大道'
    return dict(g=d['g'], r=d['r'], lines={},
        counts={k:len(d[k]) for k in ('areas','b','roads','trees','backdrop','markers')},
        gardens={k:len(v) for k,v in d['gardens'].items()})

def landscape(d, src, ways, valley):
    def add(kind, ps, name=''):
        d['areas'].append([kind, [ps], '', [], name, area(ps)])
    valley['outline'] = ways[park][-1][:-1]
    valley['parcel'] = park
    valley['metres'] = round(Polygon(valley['outline']).centroid.y)
    for i, kind in [(garden, 'grass'), (lake,'water'), (canal,'water')]:
        add(kind, ways[i][-1][:-1], ways[i][1])
    valley['metro'] = [v[1:] for v in src['stops'] if v[0]=='metro']
    for t,x,z,name in src['stops']:
        if t == 'bus':
            # Offset the roadside shelter from the recorded vehicle stop.
            d['markers'].append([t, x, round(z-8.4,1), name])
    raw = zlib.decompress(base64.b64decode(src['terrain']))
    h = np.frombuffer(raw,dtype='<i2').astype(float).reshape((grid,grid))/10
    z,x = np.mgrid[-extent:extent+1:step,-extent:extent+1:step]
    for i in [lake,canal]:
        mask = contains_xy(Polygon(ways[i][-1]), x, z)
        h += np.clip(1-distance_transform_edt(~mask)/4,0,1) * (np.median(h[mask])-h)
    # One level plaza and podium, blended into the DEM at the perimeter.
    mask = (x>=40)&(x<=151)&(z>=1815)&(z<=1974)
    h += np.clip(1-distance_transform_edt(~mask)/5,0,1)*(round(float(np.median(h[mask])),1)-h)
    pad = (grid-d['g'])//2
    old = np.pad(np.array(d['ht']).reshape((d['g'],d['g']))/10,pad,mode='edge')
    dist = np.maximum(np.abs(x), np.abs(z))-d['r']
    h += np.clip(1-dist/(6*step),0,1)*(old-h)
    d.update(g=grid, r=extent, ht=np.rint(h*10).astype(int).ravel().tolist())


def roads(d, ways, valley):
    source_lines, storage = valley['base']['lines'], d['roads']
    valve = valley['junctions'] = {}
    ids = valley['ways'] = {}
    decks = valley['decks'] = {}
    limit = box(-extent,1440,extent,extent)
    def preserve(i):
        if str(i) not in source_lines:
            source_lines[str(i)] = list(storage[i])
    def add(ps, width, name='', typ='service', one=0, raised=0, mode='road', ref=0):
        if len(ps) < 2:
            raise ValueError((name,ps))
        i = len(storage)
        storage.append([mode,width,ps,raised,name,typ])
        if one:
            valve[i] = [one,0,None]
        if ref:
            ids[ref] = i
        return i
    def append(i,w,name=None,flag=None,direction=None):
        kind, nm, one, br, ps = ways[i]
        if not limit.covers(LineString(ps)):
            clip = LineString(ps).intersection(limit)
            if clip.is_empty or clip.length < 1:
                return
            ps = line(clip.coords)
        return add(ps,w,nm if name is None else name,kind,one if direction is None else direction,
                   br if flag is None else flag,'walk' if kind in ('footway','path') else 'road',i)
    # The same OSM way in two adjoining extracts can be a decimetre apart.
    # Use the original (already split) node at z=1440 so all lanes remain connected.
    for osm, base, tail in [(189611312,32,1),(759990831,426,0),
                            (423032702,174,1),(852008599,461,0),
                            (884451834,463,1),(884451838,464,0),
                            (313448875,137,0),(313448876,138,1),(329093682,142,1),
                            (189611309,31,0)]:
        j=append(osm,storage[base][1],flag=0)
        if j is not None:
            p=storage[j][2]
            joint=storage[base][2][-1 if tail else 0]
            assert math.dist(joint,p[0 if tail else -1]) < 1.3,(osm,joint,p)
            p[0 if tail else -1]=joint
    # Route underpasses use the continuous provincial and municipal streets.
    # Rejoin the whole ring-road decks before setting their approach lengths.
    for osm, base in [(154464815,5),(154464825,6)]:
        preserve(base)
        storage[base][2]=ways[osm][-1]
        ids[osm]=base
    # Elevation in metres, length of the two approach ramps. Zero = high end.
    for i,profile in {4:[7.4,0,-155],120:[7.4,-155,0],
                      5:[7.4,139,0],6:[7.4,0,139],
                      118:[7.4,144,147],119:[7.4,147,144],
                      122:[6.85,87,89],133:[6.85,89,87],
                      121:[6.5,87,91],127:[6.5,91,87]}.items():
        preserve(i)
        storage[i][3]=1
        decks[i]=profile
    # The westernmost sections of 4 & 120 have short drops into the level portion.
    # A negative value denotes distance measured from the high end, not the low one.
    for i in [995649767,995649768,995649769,995649770,
              256258193,256258194,256258179,256258180,256258187,278181364,329090097,329090098]:
        append(i,9.8,flag=0 if i in [995649768,995649770] else None)
    for i in [852008602,852008601,852008595,852008600,329089333,345918591,
              329089334,329089339,329090095,256394528,839280807,329089335,759990898]:
        if i in ways:
            append(i,6.5)
    for i in [884451835,884451836,884451837,884451839]:
        append(i,6,flag=0)
    for i in [313448871,313448872,313448873,96857956]:
        append(i,13)
    for i in [154465999,154465993,154465995,154469125,154469126,154469127,154469131,154469134,
              313448797,313448800,256258167,313448753,313448798,1482143661,1482143664]:
        if i in ways:
            append(i,5.6)
    for i in [863326707,863326708,863326709,863326710]:
        append(i,3.2)
    # Access and exit lanes follow the island at the main gate. A local spur
    # reflects the open turning space between published service ways.
    labels = {1588494852:'无线谷南环路',1588494853:'无线谷出口',1588494854:'无线谷入口',
              1588494851:'无线谷东侧路',1588494855:'无线谷西侧路',
              1588494859:'无线谷西侧路',1588504654:'园区北侧路',1588504664:'中心楼前路'}
    for i,(k,name,one,br,ps) in sorted(ways.items()):
        if i < 1588494851 or k != 'service' or i > 1588504668:
            continue
        direction = {1588494853:1,1588494854:-1}.get(i,0)
        w = {1588494852:9,1588494853:7.8,1588494854:7.8,1588494851:7.3,
             1588494858:7.2,1588504654:7.5,1588504664:6.4}.get(i,6)
        if i in [1588494853,1588494854]:
            side = -1 if i==1588494853 else 1
            ps = [ps[0],[95+side*14.2,1940.8],[95.24+side*14.55,1948.1],
                  [95.65+side*14.9,1967.2],ps[-1]]
            # Retain the proper route tangent at the intersection with Mozhou East.
            ps[-2][0] = ps[-1][0]
            ps[1][0] = ps[0][0]+side*1.2
            ps[2][0] = ps[0][0]+side*1.25
            add(ps,w,labels[i],k,direction,0,'road',i)
        else:
            append(i,w,name=labels.get(i,''),direction=direction)
    for a,b in [(1588504661,1588504660),(1588504668,1588504666)]:
        p,q=storage[ids[a]][2][-1],storage[ids[b]][2][-1]
        add([p,q],6)
    p=storage[ids[1588504666]][2][0]
    q=storage[ids[1588504667]][2][0]
    add([p,q],6)
    # Paved pedestrian axis and loop around the edge of the forecourt.
    for p in ([[77,1972],[77,1942],[74,1934],[74,1927],[93,1925],[120,1926],[120,1934]],
              [[114,1972],[114,1943],[118,1936]],
              [[103,1873],[103,1927],[87,1927],[87,1873]],
              [[48,1925],[50,1909],[53,1892],[57,1878]],
              [[150,1926],[150,1877],[146,1873],[146,1812],[149,1761]],
              [[96,1934],[96,1925]],[[95,1886],[95,1851]]):
        add(p,2.25,typ='footway',mode='walk')
    # A tour path is designed for this experience, outside the OSM water polygon.
    shore=Polygon(ways[lake][-1])
    track=ring(shore.buffer(10,quad_segs=3).simplify(2.1))
    add(track+[track[0]],3.1,'悠湖环湖步道','path',mode='walk')
    for a in ([[460,1971],[500,1925]],[[372,1966],[425,1965],[467,1955],[508,1926]],
              [[946.6,1925.5],[925,1925.6],[889,1900]]):
        add(a,3.2,typ='footway',mode='walk')

def rectangle(x,z,w,d):
    return [[round(x+a*w/2,2),round(z+b*d/2,2)] for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]

def laboratories(d, valley):
    # Building outlines approximated from 3D-GloBFP, publicly visible exteriors
    # and post-2020 changes. The names describe zones rather than suite numbers.
    start=len(d['b'])
    def build(code,n,x,z,w,depth,h,floors,style,p=None,alias=''):
        p=p if p is not None else rectangle(x,z,w,depth)
        b=dict(id='wv-'+code,n=n,zh='',x=x,z=z,a=area(p),k='university',s=0,h=h,l=floors,
               i=1,manual=True,p=[p],roof='',valley=style,alias=alias,
               sourceLabel='无线谷街区 · 公开航拍与建筑轮廓估算')
        assert Polygon(p).is_valid,code
        d['b'].append(b)
        return b
    center=build('pml','紫金山实验室 · 中心楼',94.8,1836,90,30,21.8,5,'hall',
         alias='江宁无线谷 中国无线谷 南京无线谷 未来网络谷 网络通信与安全 紫金山实验室 Purple Mountain Laboratories China Wireless Valley PML')
    center['sourceUrl']='https://campus.51job.com/pmlabs/about.html'
    build('forum','中心楼 · 玻璃厅',66.7,1859,33.6,15.6,13,2,'forum')
    build('courtyard','无线谷 · 庭院科研楼',94.8,1776,88,84,23.8,5,'court',
          [[51,1734],[138.6,1734],[138.6,1818],[116.2,1818],[116.2,1758],[73.4,1758],[73.4,1818],[51,1818]])
    build('n1','无线谷 · 北侧研发楼',99,1621,89,54,47.5,10,'north')
    build('n2','无线谷 · 北侧联合楼',224,1622,135,56,47.5,10,'north')
    build('n3','',324.5,1620,38,49,35,8,'ribbon')
    for j,x in enumerate([181,228,269,324]):
        for i,(z,depth) in enumerate([(1717,83),(1807,84)]):
            if j==3 and i==1:
                z,depth=1811,87
            nm='无线谷 · 东区科研楼' if j==0 and i==1 else ''
            b=build('row-%s-%s'%(j,i),nm,x,z,18.6 if j<3 else 23,depth,19.3 if j<3 else 21.8,4 if j<3 else 5,'wing')
            if nm:
                b.update(alias='无线谷 东南大学 科研组团',sourceUrl='https://radio.seu.edu.cn/frf/57706/list.htm')
    # Modern expansion. Height and floor counts here are artistic estimates.
    for j,x in enumerate([277,325]):
        build('pair'+str(j),'无线谷 · 双塔' if not j else '',x,1898,23.6,36,83.5,20,'tower')
    for j,x in enumerate([387,432]):
        for i,z in enumerate([1902,1832,1747]):
            build('east-%s-%s'%(j,i),'',x,z,32,37,76-i*4+j*6,18-i+j,'glass')
    build('west','无线谷 · 西侧研发楼',-24,1794,68,71,35.6,8,'west')
    build('northwest','',-27,1622,48,59,43,10,'glass')
    build('workshop','',-112,1616,80,46,49.5,11,'glass')
    build('links','',-107,1799,61,43,32,7,'ribbon')
    build('westhall','',-84,1708,133,38,22,5,'west')
    build('northgarden','',78,1692,39,29,16.6,4,'ribbon')
    build('northgarden2','',125,1692,29,29,16.6,4,'ribbon')
    valley['blocks']=len(d['b'])-start
    # The open lawns and inner street are separate. The concrete terrace
    # surrounds the dedicated reflecting pool drawn in the 3D scene.
    for x,z,w,depth in [(95,1859,93,28),(95,1881,97,11),(95,1922,96,12),(95,1901.5,26,41),
                          (94.8,1805,40,17),(95,1726,88,7),(225,1762.5,119,5.8),(225,1858,103,10)]:
        p=rectangle(x,z,w,depth)
        d['areas'].append(['square',[p],'',[],'',area(p)])
    for x,z,w,depth in [(66,1901,30,29),(125,1901,31,29),(95.5,1958,11.8,32),
                        (101,1779,22,20),(205,1717,17,74),(205,1809,15,72),
                        (249,1717,13,76),(249,1808,12.8,71),(205,1898,48,39)]:
        p=rectangle(x,z,w,depth)
        d['areas'].append(['grass',[p],'',[],'',area(p)])

def surroundings(d,src,valley):
    # Avoid duplicated 2020 shadows and obsolete footprints. Never allow scenery
    # to obstruct a newer mapped carriageway or intersect the OSM water features.
    avoid=[LineString(ps).buffer(w/2+2) for m,w,ps,*_ in d['roads']
           if m in ('road','walk') and max(z for x,z in ps)>740]
    avoid.extend(Polygon(p[0]).buffer(2) for kind,p,*_ in d['areas'] if kind=='water')
    avoid.extend(Polygon(b['p'][0]).buffer(2) for b in d['b'] if b['z']>640)
    avoid.extend(Polygon(q[-1]).buffer(1) for q in d['backdrop'])
    avoid.extend([box(-194,1549,460,1981),box(477,1532,933,1969)])
    blocked=union_all(avoid)
    seen=[]
    for h,ps,fid in sorted(src['context'],key=lambda a: -a[0]):
        shp=Polygon(ps)
        if not shp.is_valid or shp.area<136:
            continue
        x,z=shp.centroid.coords[0]
        if z>2440 or z<858 or (z<1480 and x<900 and x>-755):
            continue
        if shp.intersects(blocked) or any(p.intersects(shp) for p in seen):
            continue
        if z<1500 and shp.area<390:
            continue
        if z>=1500 and (x<-600 or x>1220) and shp.area<470:
            continue
        seen.append(shp)
        simp=ring(shp.simplify(.48))
        typ=int(h>44 and x>970)
        d['backdrop'].append(['glob-'+str(fid),round(h,1),max(1,round(h/(3.2 if typ else 4.1))),typ,simp])
    valley['context']=len(seen)


def planting(d, ways, valley):
    rng=random.Random(818)
    blocked=[LineString(ps).buffer(w*.5+2) for m,w,ps,*_ in d['roads']
             if m in ('road','walk') and max(z for x,z in ps)>751]
    blocked.extend(Polygon(p[0]).buffer(2) for kind,p,*_ in d['areas'] if kind=='water')
    blocked.extend(Polygon(b['p'][0]).buffer(3) for b in d['b'] if b['z']>680)
    blocked.extend(Polygon(q[-1]).buffer(2) for q in d['backdrop'])
    blocked += [box(74,1845,116,1985),box(112,1945,126,1965), box(172,1860,240,1931)]
    avoid=union_all(blocked)
    from shapely import prepare as fast
    fast(avoid)
    planted=set()
    def tree(x,z,size=100,form=1):
        key=round(x/4),round(z/4)
        if key in planted or contains_xy(avoid,x,z):
            return
        planted.add(key)
        d['trees'].append([round(x,1),round(z,1),size+rng.randint(-9,9),form])
    for i in range(2):
        for x in range(-457,939,9):
            if x < -145:
                continue
            tree(x,1972+i*40+(x-80)*.009,111)
        for z in range(785,1931,12):
            x=(950+min(1,(z-785)/640)*15 if not i else 970+min(1,(z-785)/673)*13)
            tree(x+(-20 if not i else 17),z,110)
    for i in [852008595,852008601,423032702,852008599]:
        a=LineString(ways[i][-1])
        for t in range(0,int(a.length),12):
            p=a.interpolate(t)
            if 820<p.y<2278:
                tree(p.x+(9 if i in (852008595,852008599) else -9),p.y,96)
    for x in [20,45,145,171,203,248,306,343]:
        for z in range(1583,1931,11):
            tree(x+rng.uniform(-1,1),z,103)
    for x,z in [(56,1889),(59,1901),(69,1894),(121,1889),(126,1907),(133,1896),(63,1918),(132,1919)]:
        tree(x,z,85)
    for x in range(-185,358,12):
        for z in [1564,1588,1654,1673,1848]:
            tree(x,z,92)
    for i in range(1060):
        x,z=rng.uniform(-397,1159),rng.uniform(1274,2227)
        if x<455 and 1552<z<1982 and x>-200:
            continue
        tree(x,z,rng.randint(72,119),0)
    park_shape=Polygon(ways[garden][-1])
    for i in range(590):
        x,z=rng.uniform(454,934),rng.uniform(1510,1963)
        if contains_xy(park_shape,x,z):
            tree(x,z,rng.randint(80,119),0)
    valley['stems']=len(planted)

def update(d, src):
    v=d['valley']={'base':prepare(d)}
    ways={int(i):a for i,a in src['ways'].items()}
    assert src['radius']==extent and src['step']==step and src['origin']==[d['lon'],d['lat']]
    landscape(d,src,ways,v)
    roads(d,ways,v)
    laboratories(d,v)
    surroundings(d,src,v)
    planting(d,ways,v)
    for b in d['b'][-v['blocks']:]:
        poly=Polygon(b['p'][0])
        for m,w,p,*_ in d['roads'][v['base']['counts']['roads']:]:
            if m=='road':
                assert LineString(p).distance(poly)>w/2+.35,(b['id'],p)
    return v

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--extract',type=Path)
    args=ap.parse_args()
    raw=target.read_text('utf8')
    d=json.loads(raw[raw.index('{'):raw.rindex('}')+1])
    if args.extract:
        extract(args.extract,d)
    v=update(d,read(source))
    print(v['blocks'],'volumes,',v['context'],'neighbouring footprints,',v['stems'],'tree positions,',
          len(d['roads'])-v['base']['counts']['roads'],'road & path additions, grid',d['g'])
    target.write_text('window.maps.seu='+dump(d)+';\n',encoding='utf8')
