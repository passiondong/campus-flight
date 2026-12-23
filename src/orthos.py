"""Co-register recent 10 m Sentinel-2 Level-2A colour and NIR using pixel centres."""
from recent import *
from check import read
from build import as64
from scipy.ndimage import map_coordinates
from PIL import ImageDraw,ImageFont
def bands(k,i,grid):
 d=read(k)
 record=scenes(k)[i]
 x,z=grid
 f=[]
 for b in ('red','green','blue','nir'):
  with np.load('raw/'+k+'_'+record['id']+'_'+b+'.npz') as a:
   if not f:
    tr=rio.Affine(*a['transform'][:6])
    lon=d['lon']+x/d['mx'];lat=d['lat']-z/d['my']
    u,v=transform('EPSG:4326','EPSG:'+str(a['epsg']),lon.ravel(),lat.ravel())
    c,r=(~tr)*(np.array(u),np.array(v))
    indices=[r.reshape(x.shape)-.5,c.reshape(x.shape)-.5]
   f.append(map_coordinates(a['data'][0].astype(np.float32),indices,order=1,mode='nearest'))
 return np.array(f)
def local(x,z,size,n,a):
 v,u=np.mgrid[-size/2:size/2:complex(n),-size/2:size/2:complex(n)]
 return x+u*cos(a)-v*sin(a),z+v*cos(a)+u*sin(a)
def visual(b):
 f=b[:3].transpose(1,2,0)
 return Image.fromarray(np.clip(16+227*(f/2470)**.8,0,247).astype('uint8'))
def show(k,i,x,z,w,a=0.,overlay=True,nir=False):
 from math import cos,sin
 r=bands(k,i,local(x,z,w,720,a))
 im=visual(r)
 if nir:im=Image.fromarray(np.clip(r[3]*.08,0,255).astype('uint8')).convert('RGB')
 draw=ImageDraw.Draw(im)
 def pts(p):return [(360+719/w*((u-x)*cos(a)+(v-z)*sin(a)),360+719/w*((v-z)*cos(a)-(u-x)*sin(a))) for u,v in p]
 if overlay:
  d=read(k)
  for b in d['b']:
   for p in b['p']:
    draw.line(pts(p+[p[0]]),'#f2cf52')
  for t,ps,*etc in d['areas']:
   if t=='water':draw.line(pts(ps[0]+ps[0][:1]),'#4adbff')
  for t,_,p,*e in d['roads']:
   if t=='road':draw.line(pts(p),'#ca8585')
 step=20 if w<400 else 50 if w<900 else 200
 for i in range(-int(.5*w/step),int(.5*w/step)+1):
  s=360+719/w*i*step
  draw.text((s,4),str(i*step),'white',anchor='mt',stroke_width=1,stroke_fill='black')
  draw.text((4,s),str(i*step),'white',anchor='lm',stroke_width=1,stroke_fill='black')
  for j in range(-int(.5*w/step),int(.5*w/step)+1):
   t=360+719/w*j*step
   draw.ellipse((s-1,t-1,s+1,t+1),fill='#ff9090')
 im.save('qa/ortho.png')
def contact():
 imgs=[]
 for k in ['xdu','seu','nus','ntu']:
  for i,rec in enumerate(scenes(k)):
   if not Path('raw/'+k+'_'+rec['id']+'_nir.npz').exists():continue
   b=bands(k,i,local(0,0,4200,340,0))
   im=visual(b);draw=ImageDraw.Draw(im)
   draw.text((5,5),k+'  '+str(i)+'  '+rec['date'],'white',stroke_width=2,stroke_fill='black')
   imgs.append(im)
 all=Image.new('RGB',(3*340,340*ceil(len(imgs)/3)))
 for j,im in enumerate(imgs):all.paste(im,((j%3)*340,(j//3)*340))
 all.save('qa/compare_dates.jpg',quality=93)
choices={'xdu':[2,0],'seu':[3,1],'nus':[0],'ntu':[0]}
def bake():
 for k,indices in choices.items():
  d=read(k)
  for j,i in enumerate(indices):
   rec=scenes(k)[i]
   windows(k,i)
   field='winterSat' if j else 'sat'
   b=bands(k,i,local(0,0,5800,720,0))
   d[field]=as64(np.asarray(visual(b)))
   d[field+'Date']=rec['date']
   print(k,rec['id'],len(d[field]))
  Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 if '--bake' in sys.argv:bake()
 else:contact()
