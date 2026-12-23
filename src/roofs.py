"""Estimate roof hue from real 10 m pixel centres, aligned to each OSM ring.
Propose frontages for unmodelled buildings using the walkable street network.
"""
from recent import *
from check import read
import shapely as sh
from shapely.geometry import Point,LineString,Polygon
from math import atan2,cos,sin,hypot,log
from collections import Counter
def roof_colours(k,d):
 choices={'xdu':[2,0],'seu':[3,1],'nus':[0,1],'ntu':[0,1]}
 passes=[]
 for index in choices[k]:
  source=scenes(k)[index];data=[]
  for b in ('red','green','blue','nir'):
   path=Path('raw/'+k+'_'+source['id']+'_'+b+'.npz')
   if not path.is_file():break
   with np.load(path) as scene:
    a=scene['data'][0].astype('float64')
    data.append(a)
    if b=='red':
     r,c=np.indices(a.shape)
     east,north=rio.Affine(*scene['transform'][:6])*(c+.5,r+.5)
     lon,lat=transform('EPSG:'+str(scene['epsg']),'EPSG:4326',east.ravel(),north.ravel())
     X=(np.asarray(lon)-d['lon'])*d['mx'];Z=(d['lat']-np.asarray(lat))*d['my']
  if len(data)!=4:continue
  mask=(np.abs(X)<d['r']+10)&(np.abs(Z)<d['r']+10)
  passes.append((source['date'],X[mask],Z[mask],np.array([v.ravel()[mask] for v in data]).T))
 print(k,'scenes',[v[0] for v in passes],flush=True)
 output={}
 for j,b in enumerate(d['b']):
  if not b['i'] or b['k'] in ('small','cover') or b['a']<380:continue
  p=Polygon(b['p'][0],b['p'][1:]).buffer(-3.85)
  if p.area<81:continue
  x,z,u,v=p.bounds
  values=[];when=[]
  for date,X,Z,V in passes:
   ids=np.flatnonzero((X>x)&(X<u)&(Z>z)&(Z<v))
   if not len(ids):continue
   q=V[ids[sh.contains_xy(p,X[ids],Z[ids])]]
   if not len(q):continue
   R,G,B,N=q.T
   ok=((N-R)/(N+R+.01)<.253)&(G>385)&(B>322)&(R>320)&(B<4200)&(R<4800)&(G<4700)
   if ok.sum()<2:continue
   values.append(np.median(q[ok,:3],axis=0));when.append((date,int(ok.sum())))
  if not values:continue
  avg=np.median(np.array(values),axis=0)
  r,g,b0=avg
  chroma=avg/avg.mean()
  # Do not interpret a strong disagreement between passes as a saturated tint.
  if len(values)>1 and np.max(abs(values[0]/values[0].mean()-values[1]/values[1].mean()))>.183:continue
  light=np.interp(g,[390,770,1400,2120,3400],[117,139,164,190,220])
  tint=np.clip(np.rint(light*(1+.85*(chroma-1))),80,236).astype(int).tolist()
  output[j]=dict(dates=when,visible=np.round(avg).astype(int).tolist(),rgb=tint)
 return output
def derive_doors(d,meta):
 footprints=[Polygon(b['p'][0],b['p'][1:]).buffer(0) for b in d['b']]
 obstacles=list(footprints)
 paths=[]
 for kind,w,p,flag,*_ in d['roads']:
  if kind=='road' and flag!=1:obstacles.append(LineString(p).buffer(w*.5+.62))
  if kind=='walk':paths.append(LineString(p))
 for kind,p,*_ in d['areas']:
  if kind in ('pitch','pool','water','track'):obstacles.append(Polygon(p[0],p[1:]).buffer(.45))
 for x,z,*_ in d['trees']:obstacles.append(Point(x,z).buffer(.68,quad_segs=2))
 blockers=sh.STRtree(obstacles);network=sh.STRtree(paths)
 result={}
 for j,(b,m) in enumerate(zip(d['b'],meta)):
  if not b['i'] or m['detailed'] or b.get('parts') or b['a']<190 or b['h']<5.4 or b['k'] not in ('edu','res','gym') or b['id'] in (49968559,54583490):continue
  if any(t in b['n'].lower() for t in ['substation','sub-station','reservoir','water','electric','pump','污水','暖气','变电','service block','tank']):continue
  outer=b['p'][0];options=[]
  for i,(x,z) in enumerate(outer):
   u,v=outer[(i+1)%len(outer)];L=hypot(u-x,v-z)
   if L<8.4:continue
   a=atan2(v-z,u-x)
   if footprints[j].contains(Point((x+u)*.5-sin(a)*.3,(z+v)*.5+cos(a)*.3)):a+=3.141592653589793
   w=min(L*.72,9.7,max(5.4,b['a']**.5*.28))
   for ratio in ([.5,.28,.72] if L>21 else [.5]):
    X=x+(u-x)*ratio;Z=z+(v-z)*ratio
    def pos(dx,dz):return (X+cos(a)*dx-sin(a)*dz,Z+sin(a)*dx+cos(a)*dz)
    for depth in [3.14,1.92]:
     hull=Polygon([pos(i*(w*.5+.11),D) for i,D in ((1,.13),(1,depth),(-1,depth),(-1,.13))])
     if len(blockers.query(hull,predicate='intersects')):continue
     aim=Point(*pos(0,4.47))
     d0=network.query_nearest(aim,return_distance=True)[1]
     distance=float(d0.min()) if len(d0) else 32
     continuity=LineString([pos(0,.3),pos(0,11)])
     count=len(blockers.query(continuity,predicate="intersects"))
     grade=log(L)*.92-abs(.5-ratio)*3.51-min(distance,23)*.197+depth*.39-count*.93
     options.append((grade,[round(X,3),round(Z,3),round(a,5),round(w,3),depth]))
     break
  if options:result[j]=max(options)[1]
 return result
def augment():
 meta=json.loads(Path('qa/scenes.json').read_text(encoding='utf8'))
 for k in ['xdu','seu','nus','ntu']:
  d=read(k);details=meta[k]['footprints']
  evidence=roof_colours(k,d);entries=derive_doors(d,details)
  output={}
  for i,b in enumerate(d['b']):
   b.pop('doorHint',None);b.pop('roofRGB',None)
   if i in entries:b['doorHint']=entries[i]
   if i in evidence and not details[i]['detailed'] and not b.get('parts') and b['id'] not in (49968559,54583490):
    h=evidence[i];output[i]=h
    r,g,y=h['rgb'];b['roofRGB']=r*65536+g*256+y
  print(k,'entries',len(entries),'roofs',len(output),'warm',sum(v['rgb'][0]-v['rgb'][2]>31 for v in output.values()),flush=True)
  Path('raw/'+k+'shades.json').write_text(json.dumps(output,separators=(',',':')),encoding='utf8')
  Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':augment()
