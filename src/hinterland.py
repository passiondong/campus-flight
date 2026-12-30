"""Build relief and land cover for the exterior of the five game maps.

Offline asset generation only. See docs/SOURCES.md for attribution. Elevations
come from Mapzen Terrain Tiles (AWS). Colour and vegetation indices use the
ESA WorldCover 2021 Sentinel-2 RGBNIR annual composite, under CC BY 4.0. These
generalised, recoloured surroundings are not current photography or survey data.
"""
from concurrent.futures import ThreadPoolExecutor
import argparse
import base64
from io import BytesIO
import json
import os
from pathlib import Path
import urllib.request

import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import Delaunay
from scipy.interpolate import LinearNDInterpolator

OUTPUT=Path(__file__).parent/'web'/'hinterland.js'
# lon,lat; metres per degree; z level, tile range; S2 crop west,south,east,north
REGIONS = {
    'xian': ((108.7601,34.0298),(92251,110925),12,(3283,3289,1633,1638),(108.627,34.0001,108.969,34.222)),
    'nanjing': ((118.81558,31.88915),(94518,110887),11,(1699,1701,831,834),(118.69,31.783,118.942,31.993)),
    'singapore': ((103.729,1.322),(111290,110575),11,(1613,1616,1015,1018),(103.574,1.201,103.883,1.451))
}


def elevation_tile(cache, tile):
    level,i,j=tile
    target=cache/f'{level}-{i}-{j}.png'
    if not target.exists():
        url=f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{level}/{i}/{j}.png'
        with urllib.request.urlopen(url,timeout=40)as r:
            raw=r.read()
        Image.open(BytesIO(raw)).verify()
        target.write_bytes(raw)
    with Image.open(target)as img:
        assert img.size==(256,256)and img.mode=='RGB'
        r,g,b=np.moveaxis(np.asarray(img,dtype=np.float32),2,0)
    return (i,j),r*256+g+b/256-32768


def heights(cache,name):
    cache.mkdir(parents=True,exist_ok=True)
    (lon,lat),(mx,my),level,(west,east,north,south),_=REGIONS[name]
    scale=2**level
    xs,zs=range(west,east),range(north,south)
    need=[(level,i,j) for i in xs for j in zs]
    with ThreadPoolExecutor(3)as jobs:
        tiles=dict(jobs.map(lambda t:elevation_tile(cache,t),need))
    h=np.block([[tiles[i,j] for i in xs]for j in zs])
    # Reproject centres of XYZ Terrarium samples into the local plane.
    x=((west+(np.arange(h.shape[1])+.5)/256)*360/scale-180-lon)*mx
    t=(north+(np.arange(h.shape[0])+.5)/256)/scale
    z=(lat-np.rad2deg(np.arctan(np.sinh(np.pi*(1-2*t)))))*my
    xlo,xhi=np.searchsorted(x,[-30000,30000])
    zlo,zhi=np.searchsorted(z,[-26200,26000])
    h=h[zlo:zhi,xlo:xhi]
    x,z=x[xlo:xhi],z[zlo:zhi]
    if name=='xian':
        assert 421<h[np.argmin(abs(z)),np.argmin(abs(x))]<450
    h=nd.gaussian_filter(h,.45 if name=='xian'else 1.01)
    if name=='singapore':
        # Clip DEM spikes over the flat industrial waterfront and remove
        # bathymetry. Keep the hills and the original coastline colour.
        sea=z>4450
        patch=h[sea]
        floor=nd.median_filter(patch,size=9)
        ceiling=16+np.maximum(floor,0)*1.9
        patch=np.where(floor<17,np.minimum(ceiling,patch),patch)
        h[sea]=np.maximum(0,patch)
        # The low berths have little natural relief. Smooth the roof and
        # crane returns where the game creates its own container yard.
        X,Z=x[None,:]-5175,z[:,None]-2654
        west=np.minimum.reduce(np.broadcast_arrays(X+2860,400-X,Z-1830,3340-Z,Z-.582*X-1670))
        east=np.minimum.reduce(np.broadcast_arrays(X-280,2035-X,Z-2480,4700-Z))
        weight=np.clip(np.maximum(west,east)/171,0,1)
        h-=weight*np.maximum(h-2,0)
    return x,z,h


def surface(x,z,h,name):
    # Start with a sparse ground net. Refine against the greatest projected
    # residuals of the triangulation. Keep crests at their measured elevation.
    y,x0 = np.mgrid[:h.shape[0],:h.shape[1]]
    relative = np.hypot(x[x0], z[y])
    err = np.clip(3.2+.00154*relative,4,43)
    err *= np.where(h<509,1.74,1.)
    keep = np.zeros_like(h, dtype=bool)
    pitch=26 if name=='xian' else 16
    keep[::pitch,::pitch]=True
    keep[-1,::pitch]=True
    keep[::pitch,-1]=True
    if name!='xian':
        err=np.minimum(15.,5+.00057*relative)
        if name=='singapore':
            err *= .89
    keep[-1,-1]=True
    limits=[(13,1750),(9,2375),(7,2540),(5,3020),(4,1810)] if name=='xian' else [(9,920),(6,1300),(4,1550)]
    for size, limit in limits:
        current = LinearNDInterpolator(np.stack((y[keep],x0[keep]),axis=-1),h[keep])
        residual = abs(current(y,x0)-h)/err
        maximal = (residual==nd.maximum_filter(residual,size=size)) & (residual>1.)
        points = np.flatnonzero(maximal)
        if not len(points):
            break
        order = np.argsort(-residual.flat[points], kind='stable')
        keep.flat[points[order[:limit]]]=True
    # A relatively fine ring just outside each game map keeps the handoff
    # between the detailed terrain and its regional surface continuous.
    centres={'xian':[(0,0,1440),(6356,-10561,1440)],
             'nanjing':[(0,0,2448)],'singapore':[(-5119,-2930,1600),(5175,2654,1600)]}
    for px,pz,r in centres[name]:
        for extra,step in [(-110,89),(16,72),(164,117),(447,175)]:
            radius=r+extra
            along=np.linspace(-radius,radius,int(2*radius/step)+1)
            for sign in (-radius,radius):
                keep[np.searchsorted(z,pz+along),np.searchsorted(x,px+sign)]=True
                keep[np.searchsorted(z,pz+sign),np.searchsorted(x,px+along)]=True
    u,v = x[x0[keep]], z[y[keep]]
    pos = np.stack((u,h[keep],v),axis=1)
    # Quantise world coordinates to metres, preserving a common origin for
    # both campuses. The index is wound upwards in the engine's X/Z plane.
    stored = np.rint(pos).astype('<i2')
    tri = Delaunay(stored[:,[0,2]].astype(float)).simplices[:,[0,2,1]]
    tri = tri[np.argsort(np.min(tri,axis=1),kind='stable')].astype('<u2')
    assert len(pos)<65536
    return stored,tri


def relief(h):
    # Sky visibility for the valleys. Average eight upward horizons, then
    # blend a local curvature estimate to keep small shaded gullies readable.
    occ = np.zeros_like(h)
    for dy,dx in [(1,0),(0,1),(-1,0),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)]:
        horizon = np.zeros_like(h)
        for pitch in (2,5,11,22,47):
            peak = nd.shift(h,(dy*pitch,dx*pitch),order=0,mode='nearest')
            horizon = np.maximum(horizon,(peak-h)/(pitch*31.67*np.hypot(dx,dy)))
        occ += horizon/(.84+horizon)
    light = .861-.156*occ + .165*np.tanh((h-nd.gaussian_filter(h,4.4))*.034)
    dz,dx = np.gradient(h,31.55,31.67)
    norm = 1/np.sqrt(1+dx*dx+dz*dz)
    axes = np.stack([.5-.573*dx*norm,.5-.573*dz*norm,light],axis=2)
    rgb = np.clip(np.rint(axes*255),0,255).astype(np.uint8)
    buf = BytesIO()
    Image.fromarray(rgb).save(buf,'WEBP',quality=89,method=6)
    return buf.getvalue()



def reflectance(cache,name):
    file=cache/('sg.npz' if name=='singapore' else name+'.npz')
    bounds=REGIONS[name][-1]
    cache.mkdir(exist_ok=True,parents=True)
    if not file.exists():
        os.environ['GDAL_DISABLE_READDIR_ON_OPEN']='EMPTY_DIR'
        os.environ['GDAL_HTTP_MULTIRANGE']='SERIAL'
        os.environ['GDAL_HTTP_TIMEOUT']='50'
        import rasterio as rio
        floor='N%02dE%03d'%(bounds[1],bounds[0])
        url='https://esa-worldcover-s2.s3.eu-central-1.amazonaws.com/rgbnir/2021/'+floor[:3]+'/ESA_WorldCover_10m_2021_v200_'+floor+'_S2RGBNIR.tif'
        with rio.open(url) as r:
            w=rio.windows.from_bounds(*bounds,r.transform)
            a=r.read(window=w,out_shape=(4,round(w.height/2),round(w.width/2)),resampling=rio.enums.Resampling.bilinear)
            np.savez(file,data=a,bounds=bounds)
    source=np.load(file)
    assert np.allclose(source['bounds'],bounds)
    return source['data'].astype(np.float32)


def cover(cache,name):
    r,g,b,nir=reflectance(cache,name)
    # Separate woodlands, built areas and low near-infrared water returns.
    clip=lambda f: np.clip(f,0,1)
    ndvi=(nir-r)/(nir+r+1.)
    canopy=clip((ndvi-.21)*2.3)
    water=clip((g*1.22-nir)/440.)*clip((1120.-nir)/460.)
    tone=np.clip(.25+.76*(.44*r+.38*g+.18*b)/1140,.46,1.52)
    rgb=np.stack((r,g,b),axis=2)
    rgb=np.clip(27.+rgb*.096,14.,219.)
    rgb=.36*rgb+.64*tone[:,:,None]*[153,149,137]
    trees=clip((ndvi-.38)*2.7)
    green=np.stack((128-63*trees,149-38*trees,81-12*trees),axis=2)
    green=green*np.clip(.63+g/1950,.83,1.31)[:,:,None]
    rgb+=(green-rgb)*canopy[:,:,None]
    blue=np.stack((.026*r+24,.041*g+60,.039*b+71),axis=2)
    rgb+=(blue-rgb)*water[:,:,None]
    img=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8))
    img.thumbnail((1592,1332),Image.Resampling.LANCZOS)
    buf=BytesIO()
    img.save(buf,'WEBP',quality=77,method=6)
    return buf.getvalue()


def build(root,name):
    center,meter,_,_,box=REGIONS[name]
    x,z,h=heights(root/'heights',name)
    pos,indices=surface(x,z,h,name)
    if name=='xian':
        # Store the high-resolution slope layer only for the mountains.
        z=z[-672:]
        tex=relief(h[-672:])
    else:
        tex=b''
    earth=cover(root/'s2',name)
    encode=lambda v:base64.b64encode(v).decode('ascii')
    bounds=[(box[0]-center[0])*meter[0],(center[1]-box[3])*meter[1],
            (box[2]-center[0])*meter[0],(center[1]-box[1])*meter[1]]
    rounded=lambda a:list(map(lambda v:round(v,2),a))
    data=dict(origin=center,metres=meter,count=len(pos),bounds=rounded((x[0],z[0],x[-1],z[-1])),
              geometry=encode(pos.tobytes()+indices.tobytes()),slope=encode(tex),
              ground=encode(earth),region=rounded(bounds))
    print(name,len(pos),'vertices',len(indices),'triangles',len(tex),'slope bytes',len(earth),'colour bytes',flush=True)
    from skyline import bake, street_layers
    data['blocks']=bake(root,name,center,meter,pos)
    data['streets']=street_layers(root,name,center,meter,data['blocks'])
    return data


def run(cache,output):
    regions={k:build(cache,k) for k in REGIONS}
    output.write_text('// © OpenStreetMap contributors and Overture Maps contributors / ODbL 1.0. Mapzen Terrain Tiles. ESA WorldCover 2021. Attribution: docs/SOURCES.md. Generated by src/hinterland.py\nwindow.RegionData='+
                      json.dumps(regions,separators=(',',':'))+';\n',encoding='utf8',newline='\n')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cache',type=Path)
    parser.add_argument('--output',type=Path,default=OUTPUT)
    opt=parser.parse_args()
    run(opt.cache,opt.output)
