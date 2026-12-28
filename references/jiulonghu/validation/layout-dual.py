"""Recheck the two S2B scenes embedded in a local copy of the game. Run at the repository root with numpy and Pillow."""
# Numeric registration of the scene against both Earth-observation dates.
from pathlib import Path
import json, numpy as np, math, io,base64
from PIL import Image,ImageDraw
s=Path('src/web/seu.js').read_text('utf8').split('=',1)[1].strip().rstrip(';')
d=json.loads(s)
Path('qa-registration').mkdir(exist_ok=True)
N=720
m=5800/(N-1)
def build(paths):
 # Rasterise only our footprint vectors. Pixel centres from orthos.py::local.
 k=4
 im=Image.new("L",(N*k,N*k))
 for path in paths:
  if len(path)>2: ImageDraw.Draw(im).polygon([(int((p[0]/m+N*.5)*k),int((p[1]/m+N*.5)*k)) for p in path],fill=255)
 return np.array(im,dtype=np.float32).reshape(N,k,N,k).mean((1,3))/255
def fft(a):return np.fft.rfft2(a)
def invert(f):return np.fft.irfft2(f,s=(N,N),axes=(0,1))
def filter2d(freq,sigma):
 return freq*np.exp(-(np.fft.fftfreq(N)[:,None]**2+np.fft.rfftfreq(N)[None,:]**2)*(2*np.pi**2*sigma**2))
# Use runtime manual volumes for the valley and the unchanged source
# survey for campus structures. Gardens do not count as roof polygons.
import subprocess
layout=json.loads(subprocess.check_output(['node',str(Path(__file__).with_name('scene-layout.cjs'))]))
b=[b for b in d['b'] if not b.get('valley')]+layout['b']
w=[p[1][0] for p in d['areas'] if p[0]=='water']
cases={
 'campus':[a['p'][0] for a in b if a['z']<815 and a['z']>-730 and a['h']>7 and abs(a['x'])<900],
 'orange':[a['p'][0] for a in b if a.get('n','').startswith('橘园')],
 'valley':[a['p'][0] for a in b if a.get('valley') and not a['id'].startswith('wv-northgarden') and a['valley']!='courtGreen'],
 'northlake':[p for p in w if min(t[1] for t in p)<-640 and min(t[0] for t in p)<-300],
 'valleylake':[p for p in w if min(t[1] for t in p)>1550 and 350<min(t[0] for t in p)<750]
}
def detail(x):
 f=x-invert(filter2d(fft(x),4))
 return np.clip(f/np.sqrt(invert(filter2d(fft(f*f),8))+1.),-2.8,2.8)
def corr(k,feature):
 f=fft(k);g=f-filter2d(f,4)
 return invert(np.conj(g)*fft(detail(feature)))/(np.std(detail(feature))*np.sum(np.abs(invert(g)))*.5)
def report(maps):
 scores=np.mean(maps,axis=0)
 a,b=np.mgrid[-N//2:N//2,-N//2:N//2]
 valid=(a>=12-ymin)&(a<N-ymax-12)&(b>=12-xmin)&(b<N-xmax-12)
 W=scores[a,b];dist=m*np.hypot(a,b)
 def where(mask):
  I=np.unravel_index(np.argmax(np.where(valid&mask,W,-2000)),W.shape)
  return [round(float(b[I]*m),1),round(float(a[I]*m),1),round(float(W[I]),4)]
 return dict(all=where(dist>=0),local=where(dist<200),outside1000=where(dist>1000),at_origin=round(float(W[N//2,N//2]),4))
def roadmask():
 k=4;im=Image.new('L',(N*k,N*k))
 for mode,w,pts,*_ in d['roads']:
  if mode!='road' or len(pts)<2:continue
  for u,v in zip(pts,pts[1:]):
   if all(-210<=pt[0]<=660 and 1520<=pt[1]<=2110 for pt in [u,v]):
    ImageDraw.Draw(im).line([(int((p[0]/m+N*.5)*k),int((p[1]/m+N*.5)*k)) for p in (u,v)],fill=255,width=max(1,round(k*w/m)))
 return np.array(im,dtype=np.float32).reshape(N,k,N,k).mean((1,3))/255
feat={}
for field in ('sat','winterSat'):
 im=np.array(Image.open(io.BytesIO(base64.b64decode(d[field].split(',')[1])))).astype(float)
 R,G,B=im.transpose(2,0,1)
 feat[d[field+'Date']]={'roof':R+B-2*G,'water':B-R-.32*R,'road':R+B-2*G}
groups={'campus':['campus'],'orange':['orange'],'valley':['valley'],'valley_context':['valley','valleylake','road'],'full':['campus','valley','valleylake','road','northlake']}
keys={k:build(v) for k,v in cases.items()};keys['road']=roadmask()
maps={}
for i,(k,img) in enumerate(keys.items()):
 maps[k]={dt:corr(img,v['water' if 'lake' in k else 'road' if k=='road' else 'roof']) for dt,v in feat.items()}
out={}
for name,ks in groups.items():
 y,x=np.where(sum(keys[k] for k in ks)>0);ymin,ymax,xmin,xmax=map(int,(y.min(),y.max(),x.min(),x.max()))
 r=dict(nPolygons={k:len(cases[k]) for k in ks if k in cases},span=[[round(max(-N//2,12-xmin)*m),round(min(N//2-1,N-xmax-13)*m)],[round(max(-N//2,12-ymin)*m),round(min(N//2-1,N-ymax-13)*m)]])
 dates={dt:[maps[k][dt] for k in ks] for dt in feat}
 for dt,v in dates.items():r[dt]=report(v)
 r['both']=report(sum(dates.values(),[]))
 out[name]=r
 print(name,[(k,v['all'],v['outside1000'][-1]) for k,v in r.items() if 'all' in v])
Path('qa-registration/dual.json').write_text(json.dumps(out,indent=1),'utf8')
