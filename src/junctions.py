"""Rejoin driveable OSM ways at shared nodes before the base map's line simplification.
Run in src after the road and entrance generators. Inputs are local and never sent online.
© OpenStreetMap contributors, ODbL 1.0. This is a game graph, not navigation advice.
"""
from pathlib import Path
import sys, json, collections
base=Path(__file__).resolve().parent
sys.path.insert(0,str(base/'libs'))
from shapely.geometry import LineString, box

def build(k,raw):
    d=json.JSONDecoder().raw_decode((base/'web'/(k+'.js')).read_text(encoding='utf8').split('=',1)[1])[0]
    roads=d['roads']
    src=json.loads((raw/(k+'.json')).read_text(encoding='utf8'))['elements']
    xy={n['id']:((n['lon']-d['lon'])*d['mx'],(d['lat']-n['lat'])*d['my']) for n in src if n['type']=='node'}
    R=d['r']
    zone=box(-R,-R,R,R)
    ix=collections.defaultdict(list)
    def coords(l):return [[round(x,1),round(y,1)] for x,y in l.coords]
    def key(p,h):return (h,*p[0],*p[-1],len(p))
    for i,(mode,w,ps,f,name,h) in enumerate(roads):
        if mode=='road' and w>=2.95:ix[key(ps,h)].append(i)
    count=sum(len(v) for v in ix.values())
    graph={}
    for way in src:
        t=way.get('tags',{})
        h=t.get('highway','')
        if way['type']!='way' or not h or t.get('tunnel')=='yes' or t.get('indoor')=='yes' or t.get('area')=='yes' or t.get('access')=='no':continue
        pts=[xy[n] for n in way['nodes'] if n in xy]
        if len(pts)<2:continue
        line=LineString(pts).intersection(zone)
        if line.is_empty or line.length<1:continue
        direction= t.get('oneway','yes' if t.get('junction')=='roundabout' or h=='motorway' else 'no')
        sign=-1 if direction=='-1' else 1 if direction in ('yes','1','true') else 0
        downgraded= t.get('access')=='private' or t.get('motor_vehicle')=='no' or t.get('service') in ('parking_aisle','emergency_access','drive-through')
        for l in getattr(line,'geoms',[line]):
            if l.length<1:continue
            p=coords(l.simplify(.25))
            ids=ix.get(key(p,h))
            if not ids:continue
            i=next((j for j in ids if roads[j][2]==p),None)
            if i is None:continue
            ids.remove(i)
            full=coords(l)
            if sign or downgraded or full!=p:graph[i]=[sign,int(downgraded),full if full!=p else None]
    for ids in ix.values():
        for i in ids:
            if roads[i][-1]=='gate_model':
                # Both custom carriageways run N→S in the drawing.
                graph[i]=[1 if roads[i][2][1][0]<roads[i][2][0][0] else -1,0,None]
    missed=[(i,roads[i][4]) for ids in ix.values() for i in ids if i not in graph]
    print(k,count,'roads',len(graph),'supplements',len(missed),'fallbacks',missed[:5],flush=True)
    return graph

if __name__=='__main__':
    raw=Path(sys.argv[1]) if len(sys.argv)>1 else base/'raw'
    out={k:build(k,raw) for k in ('seu','xdu','nus','ntu')}
    (base/'web'/'street-junctions.js').write_text('/* © OpenStreetMap contributors · ODbL 1.0 */\nconst StreetJunctions='+json.dumps(out,separators=(',',':'))+';\n',encoding='utf8')
