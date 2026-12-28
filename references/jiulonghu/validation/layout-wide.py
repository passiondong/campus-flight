"""Optional QA for a different acquisition from the two textures shipped in the game.
Run at a copy of the project root with numpy, rasterio and Pillow, outside the playable build.
Only reads public COG windows. No Google imagery or location services. No interactive browser.
"""
import os,sys,math,json
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
import rasterio as rio
from rasterio.warp import transform
from rasterio.windows import Window
base=Path.cwd()
data=json.loads((base/'src/web/seu.js').read_text('utf8').split('=',1)[1].strip().rstrip(';'))
acq='S2C_50SPA_20261121_0_L2A'
source='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/50/S/PA/2026/11/'+acq+'/'
crs='EPSG:32650'
e0,n0=[v[0] for v in transform('EPSG:4326',crs,[data['lon']],[data['lat']])]
dim=1600
outdir=base/'qa-registration'
outdir.mkdir(exist_ok=True)
def band(k):
 p=outdir/(k+'.npz')
 if not p.exists():
  with rio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MULTIRANGE='SERIAL',GDAL_HTTP_TIMEOUT=34,GDAL_HTTP_MAX_RETRY=1):
   with rio.open(source+k+'.tif') as src:
    assert src.crs==rio.CRS.from_string(crs) and src.res==(10,10)
    u,v=(~src.transform)*(e0,n0)
    box=Window(round(u)-dim//2,round(v)-dim//2,dim,dim)
    a=src.read(1,window=box)
    assert a.shape==(dim,dim) and np.all(a>0)
    np.savez(p,rgb=a,tr=tuple(src.window_transform(box)))
 with np.load(p) as npz:
  arr=npz['rgb'].astype(float);tf=rio.Affine(*npz['tr'][:6])
  print(k,[round(float(z)) for z in np.percentile(arr,[5,50,95])],flush=True)
  return arr,tf
with ThreadPoolExecutor(3) as ex: earth=list(ex.map(band,['B08','B04','B03']))
(nir,tr),(red,rtr),(green,gtr)=earth
assert tr==rtr==gtr
print('Centre',e0,n0,'COG',tr,flush=True)
if '--fetch' in sys.argv:sys.exit(0)


# Pixel footprints in the actual map projection of the independent raster.
def mapmask(shapes,roads=False):
 k=4
 img=Image.new('L',(dim*k,dim*k))
 dr=ImageDraw.Draw(img)
 seq=np.array([p for path,w in shapes for p in path],float)
 east,north=transform('EPSG:4326',crs,data['lon']+seq[:,0]/data['mx'],data['lat']-seq[:,1]/data['my'])
 cx,cy=(~tr)*(np.array(east),np.array(north))
 px=np.stack([cx,cy],axis=1)*k
 assert px.min()>k*520 and px.max()<(dim-520)*k
 start=0
 for polygon,w in shapes:
  points=[tuple(p) for p in px[start:start+len(polygon)]]
  start+=len(polygon)
  if roads:dr.line(points,fill=255,width=max(1,round(w*k/10)))
  elif len(points)>2:dr.polygon(points,fill=255)
 return np.asarray(img,np.float32).reshape(dim,k,dim,k).mean((1,3))/255
# Use runtime manual volumes for the valley and the unchanged source
# survey for campus structures. Gardens do not count as roof polygons.
import subprocess
layout=json.loads(subprocess.check_output(['node',str(Path(__file__).with_name('scene-layout.cjs'))]))
b=[b for b in data['b'] if not b.get('valley')]+layout['b']
waters=[p[1][0] for p in data['areas'] if p[0]=='water']
roads=[([u,v],w) for mode,w,path,*_ in data['roads'] if mode=='road'
        for u,v in zip(path,path[1:]) if all(-210<=p[0]<=660 and 1520<=p[1]<=2110 for p in (u,v))]
features={
 'campus':[v['p'][0] for v in b if -730<v['z']<815 and abs(v['x'])<900 and v['h']>7],
 'orange':[v['p'][0] for v in b if v.get('n','').startswith('橘园')],
 'valley':[v['p'][0] for v in b if v.get('valley') and not v['id'].startswith('wv-northgarden') and v['valley']!='courtGreen'],
 'northwater':[p for p in waters if min(t[1] for t in p)<-640 and min(t[0] for t in p)<-300],
 'valleywater':[p for p in waters if min(t[1] for t in p)>1550 and 350<min(t[0] for t in p)<750]
}
fft=np.fft.rfft2
def inv(x):return np.fft.irfft2(x,s=(dim,dim),axes=(0,1))
freq=np.fft.fftfreq(dim)[:,None]**2+np.fft.rfftfreq(dim)[None,:]**2
def low(w):
 return np.exp(-freq*(2*math.pi**2*w*w))
def detail(p):
 high=p-inv(fft(p)*low(3.2))
 norm=np.sqrt(np.maximum(0,inv(fft(high*high)*low(7)))+70**2)
 f=np.clip(high/norm,-2.5,2.5)
 return fft(f)/f.std()
# Hard surfaces tend to show a weaker NIR surplus than greenery.
# Water absorbs NIR more strongly than green. Evaluate local contrasts.
hard=detail(red-nir)
water=detail(green-nir)
def corr(mask,feature):
 f=fft(mask)*(1-low(3.2))
 val=inv(np.conj(f)*feature)/(.5*np.abs(inv(f)).sum())
 return np.fft.fftshift(val)[dim//2-500:dim//2+501,dim//2-500:dim//2+501].astype(np.float32)
scores={k:corr(mapmask([(p,0) for p in polys]),water if k.endswith('water') else hard) for k,polys in features.items()}
scores['roads']=corr(mapmask(roads,True),hard)
# Additional groups use only the prepared scene, without reusing the
# previous peak. Keep the original groups above for a like-for-like test.
structures=layout['buildings']
surface=layout['allAreas']
base_roads=layout['roads']
def paved_at_campus(x,z):
 return -963<=x<=965 and -825<=z<=774
def paved_at_valley(x,z):
 return -224<=x<=1036 and 1480<=z<=2365
def streets(check):
 return [([a,b],min(w,19)) for ty,w,p,*_ in base_roads if ty=='road'
         for a,b in zip(p,p[1:]) if check(*a) and check(*b)]
def now(check):
 return [a['p'][0] for a in structures if not a.get('retired') and check(a['x'],a['z'])
         and a['h']>7 and a.get('valley') not in ('courtGreen','northgarden')
         and not str(a['id']).startswith('wv-northgarden')]
def track_rings():
 # From SEUFields.fieldPaint and .prepare. The band includes just the
 # eight reddish lanes. Do not correlate the football pitch or seats.
 for kind,_,__,pts,*_ in surface:
  if kind!='track' or len(pts)!=4:continue
  (a,b),(c,e),(f,g),_=pts
  if math.hypot(c-a,e-b)<140:continue
  x,z=(a+f)*.5,(b+g)*.5
  axis=math.atan2(e-b,c-a)-math.pi
  C,S=math.cos(axis),math.sin(axis)
  L,R,width=(41.4,35.64,8*1.155) if x<0 else (42.195,36.5,8*1.22)
  def oval(r):
   return [(x+C*u-S*v,z+S*u+C*v) for sign in [1,-1] for j in range(65)
           for t in [(j/64-.5)*math.pi]
           for u,v in [(sign*(L+r*math.cos(t)),sign*r*math.sin(t))]]
  yield ('ju' if x<0 else 'tao' if z<0 else 'mei'),oval(R+width),oval(R)
updated={'campus_render':now(paved_at_campus),'park_render':now(paved_at_valley)}
for key,polys in updated.items():
 scores[key]=corr(mapmask([(p,0)for p in polys]),hard)
runs=list(track_rings())
assert len(runs)==3
running_red=detail(red-green)
tracks=np.zeros((dim,dim),np.float32)
for name,a,b in runs:
 bandmask=mapmask([(a,0)])-mapmask([(b,0)])
 tracks+=bandmask
 scores['running_'+name]=corr(bandmask,running_red)
scores['running']=corr(tracks,running_red)
moats=[a[1][0]for a in surface if a[0]=='water' and a[4].endswith('水道')
       and a[4] not in ('南工路桥北水道','东北门外水道','图书馆北侧水道')]
assert len(moats)==7
scores['perimeter']=corr(mapmask([(p,0) for p in moats]),water)
new_roads={'campus_roads':streets(paved_at_campus),'park_roads':streets(paved_at_valley)}
for k,parts in new_roads.items():scores[k]=corr(mapmask(parts,True),hard)
y,x=np.mgrid[-500:501,-500:501]
distance=np.hypot(x,y)*10
def peaks(f):
 def peak(mask):
  v=np.unravel_index(np.where(mask,f,-1e6).argmax(),f.shape)
  return [int(x[v])*10,int(y[v])*10,round(float(f[v]),4)]
 return dict(best=peak(distance>=0),local=peak(distance<200),far=peak(distance>=1000),origin=round(float(f[500,500]),4))
tests={k:[k] for k in scores}
tests.update(valley_noroads=['valley','valleywater'],valley_context=['valley','valleywater','roads'],landmarks=['campus','valley','northwater','valleywater','roads'])
tests.update(campus_render_full=['campus_render','campus_roads','running','northwater','perimeter'],
             park_render_full=['park_render','park_roads','valleywater'])
report={'satellite':acq,'resolution_m':10,'epsg':32650,'search_halfwidth_m':5000,'columns':['grid east (m)','grid south (m)','contrast score'],'groups':tests,'counts':{k:len(v) for k,v in features.items()}|{'road_segments':len(roads)},'scores':{}}
report['counts'].update({k:len(v)for k,v in {**new_roads,**updated}.items()},perimeter=len(moats),running=len(runs))
for name,keys in tests.items():
 r=peaks(np.mean([scores[k] for k in keys],axis=0))
 report['scores'][name]=r
 print(name,r['best'],'near',r['local'],'distant',r['far'],flush=True)
(outdir/'wide.json').write_text(json.dumps(report,indent=2),'utf8')
