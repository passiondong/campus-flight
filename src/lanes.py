"""Small illustrative traffic circuits on the road graph and marked parking bays.
No real bus schedules or positions are used. Keep cars clear of mapped features."""
from check import *
sys.path.insert(0,'libs')
import shapely as sh
import networkx as nx
from random import Random
import numpy as np
from collections import Counter
def poly(p):
 return sh.Polygon(p[0],p[1:]).buffer(0)
def near(sites):
 grid=sh.STRtree(sites)
 return lambda p,r=0:len(grid.query(p,predicate='dwithin',distance=r))>0
def cars(k,d,region,avoid,raw,xy):
 right=k in ('xdu','seu')
 rng=Random('loop'+k)
 # Roads with separate sidewalks, pedestrian ways and roofs stay distinct.
 roadTypes=('service','living_street','residential','unclassified','tertiary','secondary','primary','secondary_link','tertiary_link','primary_link')
 aims=region.buffer(115)
 sh.prepare(aims)
 # Reconstructed vehicle underpasses on the two NTU teaching spines.
 hits=near(avoid)
 G=nx.DiGraph()
 for w in raw:
  if w['type']!='way':continue
  t=w.get('tags',{})
  kind=t.get('highway')
  if kind not in roadTypes or t.get('service') in ('parking_aisle','drive-through','emergency_access') or t.get('access') in ('private','no') or t.get('area')=='yes':continue
  if t.get('tunnel')=='yes' or t.get('bridge') in ('yes','viaduct') or t.get('indoor')=='yes' or t.get('location')=='underground' or t.get('level','0')!='0':continue
  one=t.get('oneway') in ('yes','1','true','-1') or t.get('junction')=='roundabout'
  ids=w['nodes']
  if t.get('oneway')=='-1':ids=ids[::-1]
  local=kind in ('service','living_street')
  for a,b in zip(ids,ids[1:]):
   if a not in xy or b not in xy or a==b:continue
   u,v=xy[a],xy[b]
   if not sh.contains_xy(aims,*u) or not sh.contains_xy(aims,*v):continue
   l=dist(u,v)
   if l<.04:continue
   line=sh.LineString((u,v))
   if hits(line,.42):continue
   spec=dict(wt=l*(1.52 if local else 1.),one=one,small=local,name=t.get('name',''))
   G.add_edge(a,b,**spec)
   if not one:G.add_edge(b,a,**spec)
 # Select closed directed paths. Removing the reverse edge prevents an instant U-turn.
 pool={};ubs=G.to_undirected()
 edges=[e for e in G.edges() if ubs.degree(e[0])>2 or ubs.degree(e[1])>2]
 rng.shuffle(edges)
 candidates=[]
 if not right:
  # The short crossovers between divided streets form tiny cycles. Look for
  # longer through journeys between two different campus intersections as well.
  nodes=[n for n in ubs if ubs.degree(n)>2]
  for n in range(970):
   a,b=rng.sample(nodes,2)
   if not (210<dist(xy[a],xy[b])<1800):continue
   try:
    first=nx.shortest_path(G,a,b,weight='wt')
    tail=nx.shortest_path(nx.restricted_view(G,first[1:-1],[]),b,a,weight='wt')
   except nx.NetworkXNoPath:continue
   candidates.append(first+tail[1:-1])
 for a,b in edges[:2000]:
  rev=G.get_edge_data(b,a)
  if rev:G.remove_edge(b,a)
  try:
   path=nx.shortest_path(G,b,a,weight='wt')
  except nx.NetworkXNoPath:path=[]
  if rev:G.add_edge(b,a,**rev)
  if len(path)>=4:candidates.append(path)
 for path in candidates:
  key=frozenset(path)
  if key in pool:continue
  if not right and all(G[x][y]['small'] for x,y in zip(path,path[1:])):continue
  pts=[xy[x] for x in path]
  shape=sh.Polygon(pts)
  if not shape.is_valid or shape.length<365 or shape.length>7480 or shape.area<4300 or shape.area/shape.length<9:continue
  # Follow the local driving side. A mapped one-way carriageway uses its centre.
  side=(1 if right else -1)
  coords=[]
  for j,node in enumerate(path):
   last,nxt=path[j-1],path[(j+1)%len(path)]
   pt=xy[node]
   def tangent(b,a):
    length=dist(xy[b],xy[a])
    x,z=((xy[a][i]-xy[b][i])/length for i in (0,1))
    edge=G[b][a]
    offset=(0 if edge['one'] else 1.19 if edge['small'] else 1.5)*side
    return x,z,offset,length
   x,z,u,l=tangent(last,node)
   X,Z,v,L=tangent(node,nxt)
   dot=x*X+z*Z
   if dot<-.78:break
   denom=max(.82,1+dot)
   centre=(pt[0]-(z*u+Z*v)/denom,pt[1]+(x*u+X*v)/denom)
   r=min(3,.39*l,.39*L)
   if dot<.976 and r>.25:
    for t in (0,.25,.5,.75,1):
     coords.append((centre[0]+r*(X*t*t-x*(1-t)**2),centre[1]+r*(Z*t*t-z*(1-t)**2)))
   else:coords.append(centre)
  else:
   coords.append(coords[0])
   route=sh.LineString(coords).simplify(.10)
   if hits(route,.99):continue
   e=set(zip(path,path[1:]+path[:1]))
   major=sum(G[x][y]['wt'] for x,y in e if not G[x][y]['small'])/max(1,sum(G[x][y]['wt'] for x,y in e))
   score=route.intersection(region).length/route.length*(1+major*.4)*min(2,route.length/650)**.55
   pool[key]=(score,route,e,major)
 out=[];taken=set()
 for s,route,edges,major in sorted(pool.values(),key=lambda t:-t[0]):
  overlap=sum(G[x][y]['wt'] for x,y in edges & taken)/route.length
  if overlap>(.11 if right else .19) or s<.33:continue
  if len(out)>=24:break
  pts=[[round(x,2),round(z,2)] for x,z in route.coords]
  out.append([round(route.length),round(major,2),pts])
  taken.update(edges)
 print(k,'roads',len(G),'candidates',len(pool),'routes',len(out),'distance',sum(t[0] for t in out),'m',flush=True)
 return out
def parking(k,d,region,avoid,raw,xy):
 rng=Random(k+'carpark')
 items=[]
 blocked=avoid+[sh.LineString(p).buffer(w*.5+.4,quad_segs=2) for typ,w,p,flag,*rest in d['roads'] if typ in ('road','walk','river')]
 blocked += [sh.Point(x,z) for x,z,*_ in d['trees']]
 for w in raw:
  if w['type']=='way' and w.get('tags',{}).get('amenity')=='bicycle_parking':
   ps=[xy[i] for i in w['nodes'] if i in xy]
   if len(ps)>2:blocked.append(sh.Polygon(ps).buffer(.3))
 hit=near(blocked);done=[]
 for mode,p,_,rect,name,area in d['areas']:
  if mode!='parking' or len(rect)!=4 or area<85:continue
  park=poly(p)
  if park.is_empty or not park.intersects(region):continue
  a,b,c,e=rect
  if dist(a,b)<dist(b,c):a,b,c,e=b,c,e,a
  w,h=dist(a,b),dist(a,e)
  if h<4.8:continue
  angle=atan2(b[1]-a[1],b[0]-a[0])
  u,v=cos(angle),sin(angle)
  s=1 if u*(e[1]-a[1])-v*(e[0]-a[0])>0 else -1
  def pt(x,z):return [a[0]+x*u-s*z*v,a[1]+x*v+s*z*u]
  rows=[(2.65,1)]
  if h>14.6:rows.append((h-2.65,-1))
  if h>31:
   n=int((h-10)/16)
   for j in range(1,n+1):
    mid=5+j*(h-10)/(n+1)
    if mid>15.35 and mid<h-15.35:rows.extend([(mid-2.55,-1),(mid+2.55,1)])
  for t,sgn in rows:
   for j in range(int((w-.3)/2.72)):
    x=1.58+j*2.72
    bay=sh.Polygon([pt(x+X,t+Z) for X,Z in ((1.32,2.4),(1.32,-2.4),(-1.32,-2.4),(-1.32,2.4))])
    if not park.covers(bay) or hit(bay,.1):continue
    mid=pt(x,t)
    if any(dist(mid,P)<2.5 for P in done):continue
    done.append(mid);A=angle+pi/2*s*sgn
    items.append([round(mid[0],2),round(mid[1],2),round(A,4),int(rng.random()<.428)])
 print(k,'bays',len(items),'occupied',sum(i[-1] for i in items),flush=True)
 return items
def build(k):
 d=read(k)
 raw=json.loads(Path('raw/'+k+'.json').read_text(encoding='utf8'))['elements']
 xy={w['id']:((w['lon']-d['lon'])*d['mx'],(d['lat']-w['lat'])*d['my']) for w in raw if w['type']=='node'}
 region=sh.union_all([poly(p) for p in d['border']])
 avoid=[poly(b['p']) for b in d['b'] if b['k']!='cover']
 avoid.extend(poly(p) for kind,p,*_ in d['areas'] if kind in ('water','pool','track','pitch'))
 roadBoundaries=[poly(b['p']) for b in d['b'] if b['k']!='cover' and b['id'] not in (49967805,49967806,49967820,49967875,49967975,49968075,533743289)]
 roadBoundaries.extend(poly(p) for kind,p,*_ in d['areas'] if kind in ('water','pool','track','pitch'))
 return dict(drives=cars(k,d,region,roadBoundaries,raw,xy),parking=parking(k,d,region,avoid,raw,xy))
if __name__=='__main__':
 lanes={k:build(k) for k in ['xdu','seu','nus','ntu']}
 Path('web/lanes.js').write_text('const streetData='+json.dumps(lanes,separators=(',',':'))+';',encoding='utf8')

