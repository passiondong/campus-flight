from check import *
import sys
sys.path.insert(0,'libs')
from shapely.geometry import Polygon
from shapely.strtree import STRtree
import re
from collections import defaultdict
for k in ['nus','ntu']:
 d=read(k);elements=json.loads(Path('raw/'+k+'.json').read_text(encoding='utf8'))['elements']
 pts={i['id']:((i['lon']-d['lon'])*d['mx'],(d['lat']-i['lat'])*d['my']) for i in elements if i['type']=='node'}
 polys=[Polygon(b['p'][0],b['p'][1:]).buffer(0)for b in d['b']];tree=STRtree(polys)
 parts=defaultdict(list)
 for i in elements:
  t=i.get('tags',{})
  if i['type']!='way' or 'building:part' not in t or t['building:part']=='no':continue
  coords=[pts[j]for j in i['nodes'] if j in pts]
  if len(coords)<4:continue
  p=Polygon(coords).buffer(0)
  if p.area<9:continue
  matches=sorted([(polys[j].intersection(p).area/p.area,int(j))for j in tree.query(p)],reverse=True)
  if not matches or matches[0][0]<.84:continue
  j=matches[0][1];b=d['b'][j]
  if p.geom_type!='Polygon' or not b['i']:continue
  def num(key):
   m=re.search('^[0-9.]+',t.get(key,''))
   return float(m[0]) if m else 0
  h=num('height');l=num('building:levels')
  if not h and not l:continue
  if h>0 and l>0 and h/l>6.4:h=0
  storey=3.16 if b['k']=='res' else 4.05
  H=h or l*storey
  Y=num('min_height') or num('building:min_level')*storey
  if H<Y+1:continue
  parts[j].append(dict(id=i['id'],h=round(H,1),l=l or round(H/storey),base=round(Y,1),a=round(p.area),p=[[[round(x,1),round(z,1)]for x,z in i.coords][:-1]for i in [p.exterior,*p.interiors]],s=2 if h else 1))
 print(k,len(parts),sum(len(v) for v in parts.values()))
 for j,pp in sorted(parts.items(),key=lambda t:-d['b'][t[0]]['a'])[:32]:
  b=d['b'][j];print(b['id'],b['n'],b['h'],round(sum(t['a'] for t in pp)/b['a'],2),len(pp),sorted(set(t['h'] for t in pp))[:12])
 Path('raw/'+k+'parts.json').write_text(json.dumps({d['b'][j]['id']:v for j,v in parts.items()},ensure_ascii=False),encoding='utf8')

