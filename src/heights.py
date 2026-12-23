import sys,requests,concurrent.futures,json
from pathlib import Path
sys.path.insert(0,'libs')
import rasterio as rio
from rasterio.windows import from_bounds
from rasterio.io import MemoryFile
import numpy as np
from dem import centers as geo
from rasterio.warp import transform
def sites(g):
 for k,(x,y) in geo.items():
  a,b=transform('EPSG:4326',g.crs,[x],[y])
  yield k,(a[0],b[0])
def get(t):
 u='https://zenodo.org/records/7923866/files/CNBH10m_'+t+'.tif?download=1'
 f=Path('raw/'+t+'.tif')
 if not f.exists():
  with requests.get(u,stream=True,headers={'Range':'bytes=0-65535'},timeout=60) as r:
   print(t,r.status_code,r.headers.get('Content-range'),flush=True)
   if not r.ok:return
   header=next(r.iter_content(65536))
   with MemoryFile(header) as m:
    with m.open() as g:
     print(t,g.bounds,g.dtypes,g.nodata,g.count,flush=True)
     print(g.crs,list(sites(g)),flush=True)
     for k,(x,y) in sites(g):
      if g.bounds.left<x<g.bounds.right and g.bounds.bottom<y<g.bounds.top:break
     else:return
   if r.status_code==200:f.write_bytes(header+b''.join(r.iter_content(1024*1024)))
  if not f.exists():
   r=requests.get(u,timeout=130);r.raise_for_status();f.write_bytes(r.content)
 with rio.open(f) as g:
  for k,(x,y) in sites(g):
   if g.bounds.left<x<g.bounds.right and g.bounds.bottom<y<g.bounds.top:
    w=from_bounds(x-1800,y-1800,x+1800,y+1800,g.transform)
    a=g.read(1,window=w)
    print(k,a.shape,np.percentile(a,[0,10,50,85,99,100]),flush=True);np.save('raw/'+k+'bh.npy',a)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(2) as ex:list(ex.map(get,sys.argv[1:]))

