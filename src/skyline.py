"""Build the compact exterior skylines for src/hinterland.py.

Data from Overture Maps Foundation, Buildings, release 2026-12-16.0.
Derivative database ODbL 1.0. Credits and method in docs/SOURCES.md.
The input record may have a roof height, a floor count, or neither.
These coarse rectangular envelopes are only used outside playable maps.
"""
import base64
from pathlib import Path

import numpy as np
import pyarrow.parquet as pq
import shapely as sg
from scipy.interpolate import LinearNDInterpolator

# Longitude, latitude, half-width of the playable square, draw budget.
MAPS={
    'xian': {'xdu':(108.829,34.125,1440,3500),'nwpu':(108.7601,34.0298,1440,2976)},
    'nanjing': {'seu':(118.81558,31.88915,2448,4360)},
    'singapore': {'nus':(103.7755,1.298,1600,5230),'ntu':(103.683,1.3485,1600,4680)}
}
PARTS={'xian':[467],'nanjing':[484,486],'singapore':[339]}


def footprints(cache,name,origin,metres):
    import pyarrow as pa
    db=pa.concat_tables([pq.read_table(cache/f'footprint-{part}.parquet',
        columns=['geometry','bbox','height','num_floors','class','subtype','is_underground'])
        for part in PARTS[name]])
    mx,my=metres
    lon,lat=origin
    b=db['bbox'].combine_chunks()
    x=((b.field('xmin').to_numpy().astype(float)+b.field('xmax').to_numpy())*.5-lon)*mx
    z=(lat-(b.field('ymin').to_numpy().astype(float)+b.field('ymax').to_numpy())*.5)*my
    count=db['num_floors'].to_numpy()
    raw=db['height'].to_numpy()
    # Filter very small roofs and outliers before computing oriented envelopes.
    w=(b.field('xmax').to_numpy()-b.field('xmin').to_numpy())*mx
    d=(b.field('ymax').to_numpy()-b.field('ymin').to_numpy())*my
    near=np.full(len(x),np.inf)
    for cx,cz,ring,_ in MAPS[name].values():
        dx=x-(cx-lon)*mx
        dz=z-(lat-cz)*my
        distance=np.hypot(dx,dz)
        near=np.minimum(near,np.where(np.maximum(abs(dx),abs(dz))>ring+6,distance,np.inf))
    ok=(np.minimum(w,d)>4.7)&(np.maximum(w,d)<476)&(w*d>181)&(near<9880)
    ok&=(db['is_underground'].to_numpy()!=True)
    t=db.filter(ok)
    shapes=sg.from_wkb(t['geometry'].to_pylist())
    def local(q):
        return (q-np.array([lon,lat]))*np.array([mx,-my])
    shapes=sg.transform(shapes,local)
    area=sg.area(shapes)
    sel=(area>162)&(area<42500)
    shapes=shapes[sel]
    shells=sg.oriented_envelope(shapes)
    xy=sg.get_coordinates(shells).reshape(-1,5,2)
    centres=.5*(xy[:,0]+xy[:,2])
    side=xy[:,1:3]-xy[:,:2]
    width=np.hypot(side[:,:,0],side[:,:,1])
    turn=np.arctan2(side[:,:,1],side[:,:,0])
    long=width.argmax(1)
    angle=turn[np.arange(len(turn)),long]%np.pi
    a=width.max(1)
    b=width.min(1)
    # Irregular outlines fill only part of their oriented bounding box.
    fill=np.clip(area[sel]/(a*b),.21,1.)
    w=a*fill**.29
    d=b*fill**.55
    x,z=centres.T
    kind=np.array(t['subtype'].to_pylist(),dtype='U24')[sel]
    category=np.array(t['class'].to_pylist(),dtype='U22')[sel]
    known=raw[ok][sel]
    floors=count[ok][sel]
    # One variation per small neighbourhood, to group apartment blocks
    # and avoid random height flicker between nearby equal footprints.
    bit=np.abs(np.sin(np.floor(x/255)*43.721+np.floor(z/236)*1.931))
    industrial=(kind=='industrial')|((w>98)&(d>45))
    tower=(category=='apartments')|(category=='residential')|(category=='dormitory')
    guess=np.where(w*d<301,6.3,np.where(d<24,10.7+bit*6.,12.7+bit*4.))
    guess=np.where((d<26)&(w>33)&(w<117),15.8+bit*10.,guess)
    guess=np.where(industrial,7+bit*6.6,guess)
    guess=np.where(tower,17.6+bit*16.,guess)
    guess=np.where(category=='house',7.,guess)
    source=np.where((known>=2.5)&(known<325),2,np.where((floors>=1)&(floors<89),1,0))
    h=np.where(source==2,known,np.where(source==1,floors*3.12+1.4,guess))
    # Grouped heights use a separate flag in the database.
    flag=source+4*industrial.astype(int)+8*tower.astype(int)
    return x,z,w,d,angle,h,flag,fill


def bake(cache,name,origin,metres,pos):
    x,z,w,d,angle,h,flag,fill=footprints(Path(cache)/'blocks',name,origin,metres)
    lon,lat=origin
    mx,my=metres
    height=LinearNDInterpolator(pos[:,[0,2]],pos[:,1])
    y=height(x,z)
    results={}
    for key,(cx,cz,rad,n) in MAPS[name].items():
        u=np.rint(x-(cx-lon)*mx)
        v=np.rint(z-(lat-cz)*my)
        r=np.hypot(u,v)
        sep=np.maximum(abs(u),abs(v))-rad
        footprint=np.hypot(w,d)
        ok=(sep>footprint*.49+6)&(r<9100)&(d>4.1)&(w<313)&(fill>.28)&(h>4.1)&np.isfinite(y)
        if name=='xian':ok&=(y<790)
        # Keep the dominant landmarks visible at all distances. Low warehouses
        # are important in aerial views but do not dominate a skyline on foot.
        importance=(.25*w*d+.735*(h+3)*(w+7))*(1.+.23*((flag%4)>0))
        rank=importance/(r-526.)**1.68
        all_idx=np.flatnonzero(ok)
        keep=all_idx[np.argsort(-rank[all_idx],kind='stable')[:n]]
        score=(h**1.81*(w+13)+.002*importance)/(r-471.)**1.84
        keep=keep[np.argsort(-score[keep],kind='stable')]
        # (east,south,elevation) signed metres. (long,short,height)
        # metres, angle in half-turns / 256 and provenance/class bit field.
        data=np.empty((len(keep),11),dtype=np.uint8)
        data[:,:6]=np.stack([u[keep],v[keep],np.rint(y[keep])],axis=1).astype('<i2').view(np.uint8)
        data[:,6:]=np.rint(np.stack([w[keep],d[keep],h[keep],angle[keep]*256/np.pi,flag[keep]],axis=1)).clip(0,255).astype(np.uint8)
        results[key]=base64.b64encode(data.tobytes()).decode('ascii')
        print(key,'background envelopes',len(keep),'estimated/floors/heights',np.bincount(flag[keep]%4,minlength=3).tolist(),flush=True)
    return results


def trace_roads(cache,name,origin,metres):
    paths={'xian':[118],'nanjing':[120],'singapore':[96,108]}
    import pyarrow as pa
    import pyarrow.compute as pc
    table=pa.concat_tables([pq.read_table(Path(cache)/'blocks'/f'roads-{n}.parquet',
        columns=['geometry','class','subtype','sources']) for n in paths[name]])
    # Keep public OSM geometry only. Ignore third-party navigation labels.
    sources=pc.list_flatten(table['sources'])
    which=pc.list_parent_indices(table['sources']).to_numpy()
    source=pc.struct_field(sources,'dataset').to_numpy(zero_copy_only=False)
    width={'motorway':29,'trunk':22,'primary':18,'secondary':14,'tertiary':9,
           'residential':6,'unclassified':6,'living_street':5,'motorway_link':8}
    ok=np.array([width.get(x,0) for x in table['class'].to_pylist()])
    mask=np.bincount(which,(source=='OpenStreetMap').astype(int),minlength=len(ok))>0
    pick=(ok>0)&mask
    shapes=sg.from_wkb(table.filter(pick)['geometry'].to_pylist())
    local=lambda xy:(xy-np.asarray(origin))*np.array([metres[0],-metres[1]])
    shapes=sg.simplify(sg.transform(shapes,local),1.1,preserve_topology=False)
    return shapes,ok[pick]


def streets(shapes,width,ox,oz,rad,blocks,key):
    """Bake roads and contact darkening, without new per-frame scene nodes."""
    from PIL import Image,ImageDraw,ImageFilter
    from io import BytesIO
    pixels=1536
    half=5530 if key=='seu' else 5160
    oversample=3
    scale=pixels*oversample/(2*half)
    size=(pixels*oversample,)*2
    pavement=Image.new('L',size)
    shadow=Image.new('L',size)
    draw=ImageDraw.Draw(pavement)
    occlusion=ImageDraw.Draw(shadow)
    support=sg.box(ox-half,oz-half,ox+half,oz+half)
    ring=sg.box(ox-rad+328,oz-rad+328,ox+rad-328,oz+rad-328)
    sel=sg.intersects(shapes,support)&~sg.within(shapes,ring)
    lines=shapes[sel]
    width=width[sel]
    coordinates,indices=sg.get_coordinates(lines,return_index=True)
    coordinates=np.rint((coordinates-np.array([ox-half,oz-half]))*scale).astype(int)
    strips=np.split(coordinates,np.flatnonzero(np.diff(indices))+1)
    for i in np.argsort(width):
        w=width[i]
        pts=strips[i]
        if len(pts)<2:continue
        draw.line(pts.ravel().tolist(),int(min(255,w*7+108)),round(max(1.,w*scale)),joint='curve')
    src=np.frombuffer(base64.b64decode(blocks),np.uint8).reshape(-1,11)
    xy=src[:,:4].copy().view('<i2').astype(float)
    lot=src[:,6:].astype(float)
    sides=np.exp(1j*np.pi*lot[:,3]/256)[:,None]
    outline=(lot[:,0:1]*np.array([1,1,-1,-1]) + 1j*lot[:,1:2]*np.array([1,-1,-1,1]))*.5*sides
    centre=xy[:,0:1]+1j*xy[:,1:2]+half*(1+1j)
    direction=(-.59 if key=='nwpu' else .51)-.45j
    delta=lot[:,2:3]*direction
    valid=np.flatnonzero(np.max(abs(xy),axis=1)<half+92)
    for row in valid:
        for shape,value in [(centre[row]+delta[row]*.61+outline[row]*1.145,139),
                            (centre[row]+outline[row]*1.081,209)]:
            path=np.rint(np.stack((shape.real,shape.imag),axis=-1)*scale).astype(int)
            occlusion.polygon(path.ravel().tolist(),value)
    pavement=pavement.resize((pixels,pixels),Image.Resampling.LANCZOS)
    shadow=shadow.resize((pixels,pixels),Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.932))
    # Luma keeps the direction of narrow road lines; the chroma difference
    # carries the soft building silhouettes.
    atlas=Image.merge('RGB',(pavement,pavement,shadow))
    buf=BytesIO()
    atlas.save(buf,'WEBP',quality=71,method=5)
    print(key,'roads',len(lines),'atlas bytes',len(buf.getvalue()),flush=True)
    return [half,base64.b64encode(buf.getvalue()).decode('ascii')]


def street_layers(cache,name,origin,metres,blocks):
    paths,width=trace_roads(cache,name,origin,metres)
    lon,lat=origin
    mx,my=metres
    return {k:streets(paths,width,(u-lon)*mx,(lat-v)*my,r,blocks[k],k)
            for k,(u,v,r,_) in MAPS[name].items()}
