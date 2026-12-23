from check import *
import sys
sys.path.insert(0,'libs')
from shapely.geometry import Polygon
from shapely.strtree import STRtree
from shapely.ops import unary_union
import re,random
for k in ['xdu','seu','ntu','nus']:
 d=read(k);elements=json.loads(Path('raw/'+k+'.json').read_text(encoding='utf8'))['elements']
 pts={i['id']:((i['lon']-d['lon'])*d['mx'],(d['lat']-i['lat'])*d['my']) for i in elements if i['type']=='node'}
 ids={b['id'] for b in d['b']}
 polys=[Polygon(b['p'][0],b['p'][1:]).buffer(0) for b in d['b']];tree=STRtree(polys)
 region=unary_union([Polygon(r[0],r[1:]).buffer(0) for r in d['border']]).buffer(180)
 rng=random.Random('background'+k);out=[];fixed=0
 for i in elements:
  if i['type']!='way' or i['id'] in ids:continue
  t=i.get('tags',{});typ=t.get('building')
  if not typ or typ in ['no','roof','construction','service','shed','garage','garages'] or t.get('location')=='underground' or not all(n in pts for n in i['nodes']):continue
  p=Polygon([pts[j] for j in i['nodes']]).buffer(0)
  if p.area<95 or p.geom_type!='Polygon' or not p.is_valid or region.intersects(p) or max(map(abs,p.bounds))>d['r']-8:continue
  if any(polys[j].intersection(p).area>p.area*.18 for j in tree.query(p)):continue
  p=p.simplify(.68)
  def num(key):
   m=re.match('^[0-9.]+',t.get(key,''))
   return float(m[0]) if m else 0
  floors=num('building:levels');height=num('height')
  if height>0 and floors>0 and height/floors>6.4:height=0
  housing=typ in ('apartments','residential','dormitory','house','terrace')
  if height or floors:fixed+=1
  if not floors:floors=round(height/3.55) if height else 2 if typ in ('house','terrace') else 10 if housing else 2 if p.area<340 else 4
  if not height:height=floors*(3.14 if housing else 3.86)
  out.append([i['id'],round(height,1),min(45,int(floors)),int(housing),[[round(x,1),round(z,1)] for x,z in p.exterior.coords][:-1]])
 print(k,len(out),fixed)
 d['backdrop']=out
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')

