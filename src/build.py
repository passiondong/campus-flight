"""Build the compact offline map from local OSM, Terrarium and WorldCover extracts."""
import sys,io,base64,random,json,re
sys.path.insert(0,'libs')
from dem import *
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import polygonize,unary_union
from shapely import contains_xy,prepare
from PIL import ImageDraw
campuses=dict(xdu=[287806713],seu=[171389014],ntu=[115105262],nus=[54519165,92357946])
def num(s,default=0):
 m=re.match(r'[0-9.]+',str(s))
 return float(m.group()) if m else default
def coords(line):
 return [[round(x,1),round(y,1)] for x,y in line.coords]
def rings(p):
 return [coords(t)[:-1] for t in [p.exterior,*p.interiors]]
def pieces(p):
 if p.is_empty:return
 if p.geom_type=='Polygon':yield p
 elif hasattr(p,'geoms'):
  for sub in p.geoms:yield from pieces(sub)
def as64(a):
 bio=io.BytesIO()
 Image.fromarray(a).save(bio,'JPEG',quality=92)
 return 'data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode()
def build(k):
 trop=k in ('nus','ntu')
 lon,lat=centers[k]
 mx=111319.49*cos(radians(lat))
 my=110574+1120*sin(radians(lat))**2
 rng=random.Random(k)
 data=json.loads(Path('raw/'+k+'.json').read_text(encoding='utf8'))['elements']
 pts={i['id']:((i['lon']-lon)*mx,(lat-i['lat'])*my) for i in data if i['type']=='node'}
 ways={i['id']:i for i in data if i['type']=='way'}
 def path(i):return [pts[j] for j in i['nodes'] if j in pts]
 region=unary_union([Polygon(path(ways[id])).buffer(0) for id in campuses[k]])
 print(k,region.bounds,region.area,flush=True)
 limit=region.buffer(260)
 prepare(limit);prepare(region)
 radius=1600 if trop else 1440
 zone=box(-radius,-radius,radius,radius)
 polys={}; lines=[]; consumed=set()
 for i in data:
  if i['type']!='relation' or i.get('tags',{}).get('type')!='multipolygon':continue
  def combine(inner):
   ps=[path(ways[m['ref']]) for m in i['members'] if m['type']=='way' and m['ref'] in ways and (m['role']=='inner')==inner]
   return unary_union(list(polygonize([LineString(p) for p in ps if len(p)>1])))
  p=combine(False).difference(combine(True))
  if p.is_empty:continue
  polys[-i['id']]=(i['tags'],p)
  for m in i['members']:
   if m['role']!='inner' and m['ref'] in ways and any(key in i['tags'] and key in ways[m['ref']].get('tags',{}) for key in ('building','natural','leisure','landuse')):consumed.add(m['ref'])
 for id,i in ways.items():
  t=i.get('tags',{})
  if not t or id in consumed:continue
  p=path(i)
  if len(p)<2:continue
  if p[0]==p[-1] and len(p)>=4:polys[id]=(t,Polygon(p).buffer(0))
  if not ('highway' in t or 'waterway' in t or t.get('natural')=='tree_row' or 'barrier' in t):continue
  if t.get('area')=='yes' or t.get('indoor')=='yes' or t.get('tunnel')=='yes' or t.get('location')=='underground' or t.get('access')=='no':continue
  if 'level' in t and t['level']!='0' and not 'bridge' in t:continue
  line=LineString(p).intersection(zone)
  if line.is_empty or line.length<1:continue
  h=t.get('highway','')
  if h in ['construction','proposed','corridor','platform','elevator','raceway']:continue
  w={'footway':2.5,'path':2,'pedestrian':5,'steps':2.8,'cycleway':3,'track':3,'service':5,'living_street':5,'residential':7,'unclassified':7,'tertiary':10,'secondary':11,'primary':12,'trunk':13,'motorway':15}.get(h,6)
  mode='walk' if h in ['footway','pedestrian','steps','path','cycleway','track'] else 'road'
  if not h:
   if t.get('natural')=='tree_row':mode='trees'
   elif t.get('waterway') in ('river','canal','stream'):mode='river';w=6 if t['waterway']=='river' else 3
   elif t.get('barrier') in ('fence','wall','hedge') and limit.intersects(line):mode=t['barrier'];w=.35
   else:continue
  w=min(28,max(1,num(t.get('width'),num(t.get('lanes'))*3.25 or w))) if h else w
  flag=1 if t.get('bridge') in ['yes','viaduct'] else 2 if t.get('covered')=='yes' else 0
  for l in getattr(line,'geoms',[line]):
   if l.length>=1:lines.append([mode,round(w,1),coords(l.simplify(.25)),flag,t.get('name',''),h])
 buildings=[];areas=[];water=[];trees=[];markers=[]
 for id,(t,geometry) in polys.items():
  name=t.get('name',t.get('addr:housename',''))
  if not zone.intersects(geometry):continue
  for p in pieces(geometry):
   if p.area<2:continue
   b=t.get('building')
   if b and b not in ['no','construction','ruins'] and t.get('location')!='underground':
    if not limit.intersects(p) or p.area<6:continue
    p=p.simplify(.24)
    c=p.centroid
    inside=int(region.intersects(p))
    a=p.area
    levels=num(t.get('building:levels')); h=num(t.get('height'))
    source=2 if h>0 else 1 if levels>0 else 0
    kind='edu'
    if b in ['dormitory','residential','house','apartments','terrace'] or re.search('舍|橘园|梅园|桃园|Residence|Hall of Residence|宿舍',name):kind='res'
    if b in ['roof','shelter','carport']:kind='cover'
    if b in ['stadium','sports_hall'] or re.search('体育馆|Auditorium|Gymnasium|Sports Hall|体育中心',name):kind='gym'
    if b in ['garage','garages','toilets','shed','service','substation'] or a<95:kind='small'
    if not levels:levels=1 if kind in ['cover','small'] else 2 if a<300 or b=='house' else 3 if kind=='gym' else 6 if kind=='res' else 5 if a>1050 else 3
    if not source and b=='residential' and not inside:levels=11 if trop else 13
    if not source and re.search('门$|亭$|Pavilion',name):levels=1
    if not source and re.search('餐厅|食堂|Canteen',name):levels=2
    if id==158043098:levels=6
    if id in (158043094,300030310):levels=7
    if not h:h=levels*dict(res=3.15,small=3.3,cover=3.6,gym=6,edu=4.1)[kind]
    if source==2 and 'building:levels' not in t:levels=max(1,round(h/3.8))
    buildings.append(dict(id=id,n=name,zh=t.get('name:zh',''),h=round(h,1),l=int(levels),s=source,k=kind,p=rings(p),x=round(c.x,1),z=round(c.y,1),a=round(a),i=inside,roof=t.get('roof:shape','')))
    continue
   l=t.get('leisure');u=t.get('landuse');n=t.get('natural');a=t.get('amenity')
   typ=None
   if n=='water' or u=='reservoir' or a=='fountain' or t.get('waterway')=='riverbank':typ='water'
   elif l=='swimming_pool':typ='pool'
   elif l=='track' and t.get('sport') in ['running','athletics',None]:typ='track'
   elif l=='pitch':typ='pitch'
   elif l in ('park','garden') or u in ('grass','meadow','recreation_ground','flowerbed') or n=='grassland':typ='grass'
   elif n in ('wood','scrub','heath') or u in ('forest','orchard'):typ='wood'
   elif a in ('parking','bicycle_parking') and t.get('parking','surface')=='surface':typ='parking'
   elif t.get('place')=='square' or t.get('highway')=='pedestrian' and (id<0 or t.get('area')=='yes') or t.get('area:highway')=='pedestrian':typ='square'
   if not typ:continue
   if typ in ('water','pool'):water.append(p)
   for pp in pieces(p.intersection(zone)):
    if pp.area<5:continue
    rect=coords(pp.minimum_rotated_rectangle.exterior)[:-1] if typ in ['pitch','track','parking'] else []
    areas.append([typ,rings(pp.simplify(.32)),t.get('sport',''),rect,name,round(pp.area)])
 for i in data:
  if i['type']!='node':continue
  t=i.get('tags',{})
  if not t:continue
  x,z=pts[i['id']]
  if not contains_xy(limit,x,z):continue
  if t.get('natural')=='tree':trees.append([round(x,1),round(z,1),rng.randint(75,135)])
  typ='bus' if t.get('highway')=='bus_stop' else 'cross' if t.get('highway')=='crossing' else 'gate' if t.get('barrier')=='gate' else ''
  if typ:markers.append([typ,round(x,1),round(z,1),t.get('name','')])
 # Prepare satellite colour and NDVI arrays in the same local projection as streets.
 rgb=np.load('raw/'+k+'sat.npz')['data'].astype(float)
 def sample(a,half,size):
  y,x=np.mgrid[-half:half:complex(size),-half:half:complex(size)]
  return map_coordinates(a,[(.5+y/(my*.06))*a.shape[0]-.5,(.5+x/(mx*.07))*a.shape[1]-.5],order=1,mode='nearest')
 sat=np.stack([sample(b,2900,720) for b in rgb],axis=-1)
 ndvi=(sat[:,:,3]-sat[:,:,0])/(sat[:,:,3]+sat[:,:,0]+1)
 sat=np.clip(18+sat[:,:,:3]/10,0,240)
 # Suppress DSM rooftop artefacts while retaining broad elevation changes.
 dem=np.load('raw/'+k+'.npz')
 grid=321
 y,x=np.mgrid[-radius:radius:complex(grid),-radius:radius:complex(grid)]
 ht=map_coordinates(gaussian_filter(np.clip(dem['a'],0,999),5 if trop else 7),[dem['y']+y/dem['m'],dem['x']+x/dem['m']],order=1)
 base=round(np.median(ht))
 ht-=base
 for p in water:
  if p.area<500:continue
  mask=contains_xy(p,x,y)
  if mask.any():
   fac=np.clip(1-distance_transform_edt(~mask)/4,0,1)
   ht+=fac*(np.median(ht[mask])-ht)
 # Dense but deterministic tree scatter. Exclude courts, hardscape, paths and roofs.
 mask=Image.new('L',(2*radius,2*radius),0)
 draw=ImageDraw.Draw(mask)
 def offsets(ps):return [(x+radius,z+radius) for x,z in ps]
 for poly in pieces(limit):draw.polygon(offsets(coords(poly.exterior)),1)
 for typ,ps,_,_,name,_ in sorted(areas,key=lambda a:a[0] not in ('wood','grass')):
  draw.polygon(offsets(ps[0]),2 if typ=='wood' else 3 if typ=='grass' else 0)
 for b in buildings:
  shape=offsets(b['p'][0])
  draw.polygon(shape,0);draw.line(shape+[shape[0]],0,6)
 for mode,w,ps,flag,_,_ in lines:
  if mode=='trees':
   line=LineString(ps)
   for t in range(0,int(line.length),9):
    v=line.interpolate(t);trees.append([round(v.x,1),round(v.y,1),rng.randint(75,115)])
  else:draw.line(offsets(ps),0,int(w+3))
 m=np.array(mask)
 for z in range(-radius+5,radius-5,10):
  for x in range(-radius+5,radius-5,10):
   xx=x+rng.randint(-4,4);zz=z+rng.randint(-4,4)
   f=m[zz+radius,xx+radius]
   if not f:continue
   v=ndvi[round(359.5+zz*719/5800),round(359.5+xx*719/5800)]
   chance=.83 if f==2 else .045 if f==3 else min(.83,max(.015,(v-(.38 if trop else .32))*1.68))
   if rng.random()<chance:trees.append([xx,zz,rng.randint(65,145)])
 print('buildings',len(buildings),sum(i['i'] for i in buildings),'trees',len(trees),'roads',len(lines),'areas',len(areas),flush=True)
 d=dict(k=k,lon=lon,lat=lat,mx=mx,my=my,r=radius,base=base,g=grid,ht=np.round(ht*10).astype(int).ravel().tolist(),sat=as64(sat.astype('uint8')),b=buildings,areas=areas,roads=lines,trees=trees,markers=markers,border=[rings(p) for p in pieces(region)])
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in sys.argv[1:] or centers:build(k)

