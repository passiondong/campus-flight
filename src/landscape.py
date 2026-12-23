"""Fill open roadside verges and plant shorelines, avoiding streets, entrances and sports fields.
All added trees and props are representative. Named stops/benches originate in OSM when present.
"""
from check import *
sys.path.insert(0,'libs')
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
from shapely import contains_xy,prepare
import numpy as np,random
from PIL import Image,ImageDraw
def plan(k):
 d=read(k);r=d['r'];side=2*r;tropic=k in ['nus','ntu']
 rng=random.Random('campus verge 5/'+k)
 zone=unary_union([Polygon(p[0],p[1:]).buffer(0) for p in d['border']]).buffer(8)
 prepare(zone)
 def new():
  m=Image.new('L',(side,side),0);return m,ImageDraw.Draw(m)
 def poly(c,ps,w=0):
  q=[(x+r,z+r) for x,z in ps]
  c.polygon(q,1)
  if w:c.line(q+[q[0]],1,round(w*2),joint='curve')
 def mark(c,x,z,radius):
  c.ellipse((x+r-radius,z+r-radius,x+r+radius,z+r+radius),1)
 def contains(mask,x,z):
  a,b=round(x+r),round(z+r)
  return a<0 or b<0 or a>=side or b>=side or mask.getpixel((a,b))
 barriers,bar=new();structures,bl=new()
 for b in d['b']:
  poly(bar,b['p'][0],2.3)
  poly(bl,b['p'][0],1.7)
 for b in d.get('backdrop',[]):poly(bar,b[-1],1.75)
 for typ,w,ps,flag,n,t in d['roads']:
  if typ=='trees':continue
  q=[(x+r,z+r) for x,z in ps]
  pad=1.7 if typ=='road' else .7
  bar.line(q,1,max(1,round(w+2*pad)),joint='curve')
  if typ=='road':
   for a,b in [ps[0],ps[-1]]:mark(bar,a,b,w/2+pad)
 for typ,ps,sp,rect,n,area in d['areas']:
  if typ in ['water','pool','track','pitch','parking','square']:poly(bar,ps[0],.7 if typ=='water' else 1.3)
  if typ in ['water','pool','track','pitch','square']:poly(bl,ps[0],1.)
 def local(x,z,w,h,a):
  poly(bar,[(x+i*w/2*cos(a)-j*h/2*sin(a),z+i*w/2*sin(a)+j*h/2*cos(a)) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 if k=='xdu':
  local(193,-293,148,219,.48);local(595,155,65,17,-1.092)
  for x,z,a in [(349,-589,.482),(-464,-577,2.05),(-293,-886,2.05)]:local(x,z,68,22,a)
  local(-90,-146,187,86,.47);mark(bar,409,363,59);local(154,174,151,159,.481)
 if k=='seu':
  local(-142,6,144,111,-.064);local(-99,659,94,31,-.064)
  local(-141.9,-76.6,184,116,-.064);local(564.6,12.4,171,157,-.064)
 if k=='ntu':
  for x,z,L in [(229,662,11),(174,594,8),(-32,582,37),(111,521,26)]:mark(bar,x,z,L)
  local(111,521,119,40,-.69)
  local(103,-98,127,107,0)
 if k=='nus':
  local(-573,132,82,44,.327);local(-271,161,69,110,.327)
  local(-210,-389,77,65,.315)
 # A second mask reserves access paths, lakes and buildings for all generated planting.
 raw=Path('raw/'+k+'forest.json')
 if not raw.exists():raw.write_text(json.dumps(d['trees'],separators=(',',':')))
 earlier=json.loads(raw.read_bytes())
 grown=[];neighbours,pts=new()
 for x,z,s in earlier:
  if contains(barriers,x,z) or contains(neighbours,x,z):continue
  grown.append([x,z,s]);mark(pts,x,z,3.1)
 for x,z,s in grown:mark(pts,x,z,5.)
 added=[];hedges=[];benches=[];stones=[]
 def fill(x,z,a,s,typ):
  if not contains_xy(zone,x,z) or contains(barriers,x,z) or contains(neighbours,x,z):return False
  if k=='ntu' and 74<x<399 and 190<z<779:return False
  added.append([round(x,1),round(z,1),s,typ])
  mark(pts,x,z,5.35);return True
 for mode,w,ps,flag,n,t in d['roads']:
  if flag or mode!='road' or w<4.8 or t in ('motorway','trunk','motorway_link','primary_link','trunk_link'):continue
  path=LineString(ps);length=path.length
  if length<23 or not zone.intersects(path):continue
  step=rng.uniform(9.2,12.5) if not tropic else rng.uniform(10.2,14.5)
  if w<5.5:step*=1.21
  count=max(1,int((length-3)/step))
  mode=2 if tropic and rng.random()<.26 else 1 if rng.random()<.7 else 0
  h=rng.randint(68,96) if mode!=2 else rng.randint(78,105)
  for j in range(count):
   distance=3+(length-6)*(j+.5)/count
   x,z=path.interpolate(distance).coords[0];u,v=path.interpolate(distance+.45).coords[0];a=atan2(v-z,u-x)
   for side_ in (-1,1):
    if rng.random()<(.12 if w>5.5 else .25):continue
    for m in ([3.3,5.55] if w>=6 else [3.15,4.9]):
     r0=side_*(m+w*.5)
     X=x-sin(a)*r0;Z=z+cos(a)*r0
     if fill(X,Z,a,h+rng.randint(-11,12),mode):break
 # Large water edges have small planting clusters inland from the shoreline.
 for typ,ps,sp,rect,n,area in d['areas']:
  if typ!='water' or area<470:continue
  q=Polygon(ps[0],ps[1:]).buffer(0)
  if q.geom_type!='Polygon' or not zone.intersects(q):continue
  line=q.exterior
  for i in range(0,int(line.length),3):
   x,z=line.interpolate(i).coords[0]
   if not contains_xy(zone,x,z) or (k=='ntu' and 58<x<405 and 194<z<782):continue
   X,Z=line.interpolate(i+.7).coords[0];a=atan2(Z-z,X-x)
   side_=-1 if q.contains(Point(x-sin(a)*1.3,z+cos(a)*1.3)) else 1
   if area>1600 and i%15==0 and rng.random()<.62:
    t=side_*rng.uniform(4.3,7.6);fill(x-sin(a)*t,z+cos(a)*t,a,rng.randint(77,118),1)
   if rng.random()<.45:continue
   t=side_*1.63;u=x-sin(a)*t;v=z+cos(a)*t
   if not contains(barriers,u,v):hedges.append([round(u,1),round(v,1),round(a,2),rng.randint(68,132)])
   elif rng.random()<.24 and not contains(structures,x-1.5*sin(a)*side_,z+1.5*cos(a)*side_):stones.append([round(x,1),round(z,1),round(a,2),rng.randint(63,149)])
 # Seating on the lawn side of exterior paths.
 for mode,w,ps,flag,n,t in d['roads']:
  if mode!='walk' or flag or t in ('steps','cycleway'):continue
  path=LineString(ps);length=path.length
  if length<49 or not zone.intersects(path):continue
  for i in range(24,int(length-14),61):
   if rng.random()<.4:continue
   x,z=path.interpolate(i).coords[0]
   if not contains_xy(zone,x,z):continue
   a0,b0=path.interpolate(i+.8).coords[0];a=atan2(b0-z,a0-x)
   for side_ in [1,-1]:
    t=side_*(w*.5+1.35);X=x-sin(a)*t;Z=z+cos(a)*t
    if contains(barriers,X,Z) or contains(neighbours,X,Z):continue
    benches.append([round(X,1),round(Z,1),round(a+(pi if side_>0 else 0),3)])
    mark(pts,X,Z,3.2);break
 dataset=json.loads(Path('raw/'+k+'.json').read_bytes())
 for obj in dataset['elements']:
  if obj['type']!='node' or obj.get('tags',{}).get('amenity')!='bench':continue
  x=(obj['lon']-d['lon'])*d['mx'];z=(d['lat']-obj['lat'])*d['my']
  if contains_xy(zone,x,z) and not contains(structures,x,z):benches.append([round(x,1),round(z,1),0])
 print(k,'trees',len(earlier),'->',len(grown),'+',len(added),'hedges',len(hedges),'stone',len(stones),'benches',len(benches),flush=True)
 d['trees']=grown+added
 d['gardens']={'bush':hedges,'rocks':stones,'benches':benches}
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in ['xdu','seu','nus','ntu']:plan(k)

