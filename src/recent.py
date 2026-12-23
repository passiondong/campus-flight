"""Collect cloud-free Sentinel-2 COG windows for checking recent construction."""
import os,sys
sys.path.insert(0,'libs')
from dem import *
import json
import rasterio as rio
from rasterio.windows import from_bounds
from rasterio.warp import transform
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MULTIRANGE='SERIAL',GDAL_HTTP_TIMEOUT='45')
def scenes(k):
 lon,lat=centers[k]
 file=Path('raw/'+k+'cogs.json')
 if file.exists():return json.loads(file.read_text(encoding='utf8'))
 params=dict(collections='sentinel-2-l2a',bbox=f'{lon-.005},{lat-.004},{lon+.005},{lat+.004}',datetime='2025-04-01T00:00:00Z/2026-11-30T23:00:00Z',limit=100)
 r=requests.get('https://earth-search.aws.element84.com/v1/search',params=params,timeout=42)
 print(k,r.status_code,len(r.content),flush=True)
 r.raise_for_status()
 rows=[];seen=set()
 for c in r.json()['features']:
  dt=c['properties']['datetime'][:10]
  scene={'date':dt,'id':c['id'],'cloud':c['properties']['eo:cloud_cover'],'sun':c['properties'].get('view:sun_elevation',0),'b':{}}
  for band in ('blue','green','red','nir','visual','scl'):
   scene['b'][band]=c['assets'][band]['href']
  if dt not in seen:rows.append(scene)
  seen.add(dt)
 rows.sort(key=lambda x:x['cloud'])
 file.write_text(json.dumps(rows,indent=1),encoding='utf8')
 print(k,[(r['id'],r['cloud']) for r in rows[:5]],flush=True)
 return rows
def windows(k,i,bands=('blue','green','red','nir')):
 row=scenes(k)[i]
 lon,lat=centers[k]
 for b in bands:
  url=row['b'][b]
  file=Path('raw/'+k+'_'+row['id']+'_'+b+'.npz')
  if not file.exists():
   with rio.open(url) as r:
    x,y=transform('EPSG:4326',r.crs,[lon],[lat])
    x=x[0];y=y[0]
    w=from_bounds(x-3400,y-3400,x+3400,y+3400,r.transform).round_offsets().round_lengths()
    data=r.read(window=w)
    print(k,row['id'],b,data.shape,np.percentile(data,[1,25,50,95]),flush=True)
    np.savez(file,data=data,transform=tuple(r.window_transform(w)),epsg=r.crs.to_epsg())
if __name__=='__main__':
 for k in (sys.argv[1:] or ['seu','xdu','ntu','nus']):
  try:
   scenes(k)
  except Exception as e:print(str(e)[:160],flush=True)
