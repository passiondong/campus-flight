import sys,os
sys.path.insert(0,'libs')
from dem import *
import rasterio as rio
from rasterio.windows import from_bounds
os.environ['GDAL_DISABLE_READDIR_ON_OPEN']='EMPTY_DIR'
os.environ['GDAL_HTTP_MULTIRANGE']='SERIAL'
os.environ['GDAL_HTTP_TIMEOUT']='60'
for k,(lon,lat) in centers.items():
 if Path('raw/'+k+'sat.npz').exists():continue
 f='N%02dE%03d'%(lat,lon)
 url='https://esa-worldcover-s2.s3.eu-central-1.amazonaws.com/rgbnir/2021/'+f[:3]+'/ESA_WorldCover_10m_2021_v200_'+f+'_S2RGBNIR.tif'
 try:
  with rio.open(url) as r:
   print(k,r.descriptions,r.count,r.transform,flush=True)
   w=from_bounds(lon-.035,lat-.03,lon+.035,lat+.03,r.transform)
   data=r.read(window=w)
   print(np.percentile(data,[0,25,50,75,100],axis=(1,2)),flush=True)
   np.savez('raw/'+k+'sat.npz',data=data)
 except Exception as e: print(str(e)[:400],flush=True)

