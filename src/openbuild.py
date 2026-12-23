"""Google Open Buildings Temporal v1 2023, Singapore, local GeoTIFF windows."""
import sys,os,json
sys.path.insert(0,'libs')
from dem import *
import rasterio as rio
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds
os.environ['GDAL_DISABLE_READDIR_ON_OPEN']='EMPTY_DIR'
os.environ['GDAL_HTTP_MULTIRANGE']='SERIAL'
os.environ['GDAL_HTTP_TIMEOUT']='54'
os.environ['GDAL_HTTP_MAX_RETRY']='1'
os.environ['GDAL_HTTP_RETRY_DELAY']='1'
def tiles(k,extent=1400):
 p=Path('raw/googlebh2023.json')
 if not p.exists():
  r=requests.get('https://storage.googleapis.com/open-buildings-temporal-data/v1/manifests/31_EPSG_32648_2023_06_30.json',timeout=60)
  r.raise_for_status();p.write_bytes(r.content)
 manifest=json.loads(p.read_bytes())
 lon,lat=centers[k]
 x=extent/111280;y=extent/110575
 l,b,r,t=transform_bounds('EPSG:4326','EPSG:32648',lon-x,lat-y,lon+x,lat+y)
 for tile in manifest['tilesets'][0]['sources']:
  a=tile['affineTransform']
  west=a['translateX'];north=a['translateY'];east=west+tile['dimensions']['width']*a['scaleX'];south=north+tile['dimensions']['height']*a['scaleY']
  if west>r or east<l or north<b or south>t:continue
  url=manifest['uriPrefix'].replace('gs://','https://storage.googleapis.com/')+tile['uris'][0]
  yield url,[max(west,l),max(south,b),min(east,r),min(t,north)]
def process(k,preview=True):
 for j,(url,bounds) in enumerate(tiles(k)):
  path=Path('raw/'+k+'_open'+str(j)+'.npz')
  if path.exists():continue
  with rio.open(url) as fp:
   w=from_bounds(*bounds,fp.transform).round_offsets().round_lengths()
   print(k,j,Path(url).name,fp.crs,fp.block_shapes,fp.dtypes,fp.overviews(2),w,flush=True)
   if preview:continue
   data=fp.read([2,3],window=w)
   print(k,np.percentile(data[:,::9,::9],[0,25,50,75,99,100],axis=(1,2)),flush=True)
   np.savez_compressed(path,data=data,affine=list(fp.window_transform(w))[:6])
if __name__=='__main__':
 for k in ['nus','ntu']:
  try:process(k,'--read' not in sys.argv)
  except Exception as e:print(str(e)[:160],flush=True)

