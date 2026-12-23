"""Compare a simplified diagram of the teaching stacks to the mapped roof perimeter."""
from check import *
sys.path.insert(0,'libs')
import numpy as np
from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely.affinity import rotate,translate,scale
# pairs of end points, minor radius, intended number of storeys, core type
pods=[
 (456,267,611,89,90,8,2), # central utility core replaced by explicit outline below
 (680,177,790,59,52,8,1),
 (751,242,914,135,64,7,0),
 (803,329,970,331,56,8,0),
 (767,392,931,449,36,8,1),
 (779,471,929,571,51,7,0),
 (712,557,850,723,58,8,0),
 (629,599,635,765,57,7,0),
 (566,534,531,703,37,8,1),
 (489,511,436,681,52,7,0),
 (406,466,295,588,51,7,0),
 (287,418,127,478,52,8,0),
 (252,346,90,393,38,8,1),
 (227,270,42,292,55,7,0),
 (289,210,140,79,64,8,0),
 (403,200,302,58,51,7,0)]
def ellipse(x,z,u,v,w,*_):
 th=atan2(v-z,u-x);r=hypot(u-x,v-z)/2
 return [((x+u)/2+r*cos(a)*cos(th)-w*sin(a)*sin(th),(z+v)/2+r*cos(a)*sin(th)+w*sin(a)*cos(th)) for a in np.linspace(0,2*pi,24,endpoint=False)]
if __name__=='__main__':
 b=next(b for b in read('ntu')['b'] if b['id']==389084380)
 target=Polygon([(x-b['x'],z-b['z']) for x,z in b['p'][0]])
 cluster=unary_union([Polygon([(p[0],p[1]) for p in pods]).buffer(32)]+[Polygon(ellipse(*p)) for p in pods])
 cluster=translate(cluster,-511,-377)
 base=(target.area/cluster.area)**.5
 def measure(t,k,x=0,z=0):
  f=translate(rotate(scale(cluster,k,k,origin=(0,0)),t,origin=(0,0)),x,z)
  return target.intersection(f).area/target.union(f).area
 results=sorted([(round(measure(t,base),4),t) for t in range(0,360,2)],reverse=True)
 print(base,results[:10])
 for guess in [results[0][1],-45,135]:
  print(max((round(measure(t,base,x,z),5),t,x,z)for t in range(guess-12,guess+12,3)for x in range(-3,4) for z in range(-3,4)))
