"""Pedestrian connectors inferred between residential front courts and mapped roads.
These are visual approximations and are labelled separately from OSM footways."""
from check import *
sys.path.insert(0,'libs')
import shapely as sh
from shapely.ops import nearest_points
def prepare():
 d=read('xdu')
 d['roads']=[t for t in d['roads'] if t[5]!='model_walk']
 def step(ps,w):
  coords=[[round(x,2),round(z,2)] for x,z in ps]
  d['roads'].append(['walk',w,coords,0,'','model_walk'])
 def ax(x,z):
  c=cos(-1.082);s=sin(-1.082)
  return (x*c-z*s,x*s+z*c)
 for ps in [[(-354,-400),(-116,-400)],[(-354,-204),(-213,-204)],[(-250,-400),(-250,-311)],[(-244,-204),(-244,-133)]]:
  step([ax(x,z) for x,z in ps],3.9)
 paths=sh.union_all([sh.LineString(ps) for t,w,ps,*_ in d['roads'] if t in ('walk','road')])
 for b in d['b']:
  if not b.get('residence'):continue
  p=b['p'][0]
  a=b['rotation']
  def rel(x,z):return (z-b['z'])*cos(a)-(x-b['x'])*sin(a)
  edges=[(x,z) for x,z in zip(p,p[1:]+p[:1]) if dist(x,z)>36]
  u,v=min(edges,key=lambda t:rel(*t[0])+rel(*t[1]))
  x,z=(u[0]+v[0])*.5,(u[1]+v[1])*.5
  front=sh.Point(x,z)
  trace=sh.LineString([(x,z),(x+sin(a)*19,z-cos(a)*19)]).intersection(paths)
  dest=nearest_points(front,paths if trace.is_empty else trace)[1]
  b['access']=[round(front.distance(dest),2),round(dest.x,2),round(dest.y,2)]
  print(b['n'],front.distance(dest).__round__(2))
  if 1.1<front.distance(dest)<35:
   step([(x,z),(dest.x,dest.y)],4.14)
 Path('web/xdu.js').write_text('window.maps.xdu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':prepare()
