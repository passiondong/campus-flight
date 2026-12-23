"""Restore the roof and shelter tags which were obscured by the initial small-structure classification."""
from check import *
sys.path.insert(0,'libs')
from shapely.geometry import Point, Polygon
from collections import Counter
def restore(k):
 d=read(k)
 src={e['id']:e.get('tags',{}) for e in json.loads(Path('raw/'+k+'.json').read_text(encoding='utf8'))['elements'] if e['type']=='way'}
 roofs=[];types=Counter()
 for i,b in enumerate(d['b']):
  t=src.get(b['id'],{})
  if t.get('amenity')!='shelter' and t.get('building')!='roof':continue
  if b['n']=='Chinese Pavilion' or b.get('parts'):continue
  kind=t.get('shelter_type','shelter' if t.get('amenity')=='shelter' else 'roof')
  types[kind]+=1
  if b['k']!='cover' and b['s']==0:
   b.update(k='cover',h=3.6 if kind in ('public_transport','shelter') else 3.45,l=1)
   b.pop('doorHint',None)
   b.update(method='Open-sided construction based on mapped roof or shelter. Post spacing and clearance are illustrative.')
  b['shelterType']=kind
  if kind=='public_transport':b.setdefault('alias','');b['alias']='公交候车亭 bus shelter'
  if b['k']=='cover':
   roofs.append((i,Polygon(b['p'][0],b['p'][1:]),kind))
 d['busShelters']={}
 for j,m in enumerate(d['markers']):
  if m[0]!='bus' or not roofs:continue
  pt=Point(m[1:3])
  opts=sorted((g.distance(pt)+(0 if kind=='public_transport' else .6),i) for i,g,kind in roofs if g.distance(pt)<2.2 and g.area<300)
  if opts:
   i=opts[0][1]
   d['busShelters'][str(j)]=i
   b=d['b'][i]
   if m[3]:b['zh']=m[3]+' · 候车亭'
 print(k,types,'mapped stops',len(d['busShelters']))
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in ['xdu','seu','nus','ntu']:restore(k)
