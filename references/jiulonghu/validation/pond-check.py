"""Check land cover on three dates. Run after layout-wide.py.
Reads small public Sentinel windows. Uses the original game coordinates.
The printed summary represents mixed 10 m pixels, not site measurements.
"""
from pathlib import Path
import json,sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from rasterio.warp import transform
from rasterio.windows import Window
import rasterio as rio

source=Path(sys.argv[1]) if len(sys.argv)>1 else Path.cwd()
dst=Path(sys.argv[2]) if len(sys.argv)>2 else Path('qa-registration')
data=json.loads((source/'src/web/seu.js').read_text('utf8').split('=',1)[1].strip().rstrip(';'))
if not (dst/'B08.npz').exists():
    sys.exit('Run layout-wide.py in the same working directory first.')
with np.load(dst/'B08.npz') as datafile:
    tf=rio.Affine(*datafile['tr'][:6])

def load_for(yyyymmdd):
    key=yyyymmdd[4:]
    primary=key=='1121'
    acq=('S2C' if primary else 'S2B')+'_50SPA_'+yyyymmdd+'_0_L2A'
    base='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/50/S/PA/2026/'+str(int(key[:2]))+'/'+acq+'/'
    def load(k):
        p=dst/(('' if primary else key+'-')+k+'.npz')
        if not p.is_file():
            if primary: raise OSError('Run layout-wide.py first.')
            with rio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MULTIRANGE='SERIAL',GDAL_HTTP_TIMEOUT=45,GDAL_HTTP_MAX_RETRY=1):
                with rio.open(base+k+'.tif') as src:
                    assert src.crs==rio.CRS.from_string('EPSG:32650') and src.res==(10,10)
                    u,v=(~src.transform)*(tf*(800,890))
                    w=Window(round(u)-192,round(v)-192,384,384)
                    im=src.read(1,window=w)
                    assert im.shape==(384,384) and im.min()>0
                    np.savez(p,rgb=im,tr=tuple(src.window_transform(w)))
        with np.load(p) as f:
            return f['rgb'].astype(float),rio.Affine(*f['tr'][:6])
    with ThreadPoolExecutor(3) as ex:
        (nir,tr),(red,tr1),(green,tr2)=ex.map(load,['B08','B04','B03'])
    assert tr==tr1==tr2 and nir.shape==red.shape==green.shape
    h,w=nir.shape
    a,b=np.meshgrid(np.arange(w//2-121,w//2+130)+.5,np.arange(h//2-182,h//2+184)+.5)
    lon,lat=transform("EPSG:32650","EPSG:4326",*(tr*(a.ravel(),b.ravel())))
    x=(np.array(lon)-data['lon'])*data['mx']
    z=(data['lat']-np.array(lat))*data['my']
    N,R,G=[im[b.astype(int),a.astype(int)].ravel() for im in [nir,red,green]]
    ndwi=(G-N)/(G+N)
    ndvi=(N-R)/(N+R)
    def inside(poly,inset):
        active=np.zeros(x.size,dtype=bool)
        dist=np.full(x.size,np.inf)
        for (a,b),(c,d) in zip(poly,poly[1:]+poly[:1]):
            u=c-a;v=d-b
            if v:active^=((b>z)!=(d>z))&(x<a+(z-b)*u/v)
            t=np.clip(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1)
            dist=np.minimum(dist,np.hypot(x-a-t*u,z-b-t*v))
        return active&(dist>inset)
    def stats(sel):
        return {'centres':int(sel.sum()),'NDVI':round(float(np.median(ndvi[sel])),3),
          'NDWI':round(float(np.median(ndwi[sel])),3),'NIR':float(np.median(N[sel])),
          'NDWI_positive':int(np.sum(ndwi[sel]>0))}
    former=[[506,899],[521,885],[562,864],[597,869],[624,884],[633,912],[627,941],[607,965],[584,974],[549,971],[519,950],[498,935]]
    patch=stats(inside(former,6))
    grove=stats((782<x)&(x<872)&(461<z)&(z<601))
    opening=stats((810<x)&(x<834)&(519<z)&(z<551))
    assert patch['centres']>70 and grove['centres']>100 and opening['centres']>=4
    def lights(sel):
        return {'centres':int(sel.sum()),'red_median':float(np.median(R[sel])),
          'red_gt_2950':int(np.sum(R[sel]>2950)),'red_max':float(R[sel].max())}
    width=(x>=765)&(x<858)
    pitches={'taoyuan_north':lights(width&(z>=-232)&(z<-184)),
             'taoyuan_south':lights(width&(z>=-168)&(z<-88)),
             'juyuan':lights((x>=-457)&(x<-394)&(z>=560)&(z<634))}
    assert all(it['centres']>27 for it in pitches.values())
    for key,it in pitches.items():
        assert it['red_gt_2950']==(it['centres'] if key=='taoyuan_north' else 0)
    return {'pitches':pitches,'acquisition':acq,'bands':base,'former_water_polygon':patch,'grove':grove,'opening':opening}

result=[load_for(day) for day in ('20261007','20261121','20261126')]
(dst/'land-cover.json').write_text(json.dumps(result,ensure_ascii=False,indent=1)+'\n','utf8')
for d in result:
    print(d['acquisition'],d['pitches'],[(d[k]['centres'],d[k]['NDVI'],d[k]['NDWI']) for k in ['former_water_polygon','grove','opening']])
