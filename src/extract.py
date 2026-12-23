import sys,json
sys.path.insert(0,'libs')
import osmium as osm
from pathlib import Path
boxes={'nus':(103.762,1.286,103.789,1.310),'ntu':(103.669,1.335,103.697,1.362)}
def save(k,v):
 Path('raw/'+k+'.json').write_text(json.dumps({'elements':v},ensure_ascii=False),encoding='utf8')
db={k:[] for k in boxes}
ids={k:set() for k in boxes}
for n in osm.FileProcessor('raw/sg.osm.pbf',osm.osm.NODE).with_filter(osm.filter.GeoInterfaceFilter() if False else osm.filter.EntityFilter(osm.osm.NODE)):
 x,y=n.location.lon,n.location.lat
 if 103.66<x<103.79 and 1.28<y<1.37:
  for k,(l,b,r,t) in boxes.items():
   if l<x<r and b<y<t:
    ids[k].add(n.id)
    db[k].append(dict(type='node',id=n.id,lon=x,lat=y,tags=dict(n.tags)))
print([len(i) for i in db.values()],flush=True)
ways={k:set() for k in boxes}
for w in osm.FileProcessor('raw/sg.osm.pbf',osm.osm.WAY):
 if not len(w.nodes): continue
 for k in boxes:
  if w.nodes[0].ref in ids[k] or w.nodes[-1].ref in ids[k] or w.nodes[len(w.nodes)//2].ref in ids[k]:
   ways[k].add(w.id)
   db[k].append(dict(type='way',id=w.id,nodes=[i.ref for i in w.nodes],tags=dict(w.tags)))
for rel in osm.FileProcessor('raw/sg.osm.pbf',osm.osm.RELATION).with_filter(osm.filter.TagFilter(('type','multipolygon'))):
 for k in boxes:
  if any(m.ref in ways[k] for m in rel.members):
   db[k].append(dict(type='relation',id=rel.id,members=[dict(type='way',role=m.role,ref=m.ref) for m in rel.members if m.type=='w'],tags=dict(rel.tags)))
for k in db:save(k,db[k])

