"""Filter the public WGS84 3D-GloBFP tiles using their shapefile indices."""
from check import *
import numpy as np,zipfile,struct
from io import BytesIO
sys.path.insert(0,'libs')
import shapefile
def extract(n,keys):
 with zipfile.ZipFile('raw/%d.zip'%n) as z:
  base=next(k[:-4] for k in z.namelist() if k.endswith('.shp'))
  shp=z.read(base+'.shp');idx=z.read(base+'.shx')
  offsets=np.frombuffer(idx,dtype='>i4',offset=100)[::2].astype(np.int64)*2+12
  xmin=np.frombuffer(shp,dtype='<f8',offset=0,count=len(shp)//8)
  reader=shapefile.Reader(shp=BytesIO(shp),shx=BytesIO(idx),dbf=BytesIO(z.read(base+'.dbf')),encodingErrors='replace')
  assert all(i%4==0 for i in offsets[::2000])
  # feature record header, shape type and first XY of the bounding rectangle
  view=np.ndarray((len(shp)//4-2,),dtype='<f8',buffer=shp,strides=(4,))
  x=view[offsets//4];y=view[offsets//4+2]
  for k in keys:
   d=read(k);out=[];lon,lat=d['lon'],d['lat']
   valid=np.nonzero((abs(x-lon)<1800/d['mx']) & (abs(y-lat)<1800/d['my']))[0]
   for i in valid:
    b=reader.shapeRecord(int(i));ps=b.shape.points;ix=list(b.shape.parts)+[len(ps)]
    if len(ps)<4:continue
    h=b.record['Height']
    if not h or h<1 or h>300:continue
    rings=[[[round((u-lon)*d['mx'],2),round((lat-v)*d['my'],2)] for u,v in ps[l:r-1]] for l,r in zip(ix,ix[1:]) if r-l>=4]
    if rings:out.append([round(h,2),rings])
   print(k,len(valid),len(out),np.percentile([row[0] for row in out],[5,50,80,95]),flush=True)
   Path('raw/'+k+'_glob.json').write_text(json.dumps(out,separators=(',',':')))
if __name__=='__main__':
 for n,keys in [(2058,['nus','ntu']),(2184,['xdu']),(2336,['seu'])]:
  extract(n,keys)

