'use strict';
// NUS wayfinding is procedurally typeset in 2D, once per building. Most
// of the atlas is flat colour. Retain exact RGBA runs in system memory,
// and only inflate a map while Three uploads it (also on WebGL restore).
const CampusPrint=(()=>{
 function pack(raw){
  const a=new Uint32Array(raw.buffer,raw.byteOffset,raw.length/4);
  const n=a.length,b=new Int32Array(n+16);
  let i=0,w=0,prev=0;
  // Literal blocks carry a negative count. The savings on a run of four
  // pixels already exceed the count of a following literal block.
  while(i<n){
   const pixel=a[i];
   if(i+3>=n||pixel!==a[i+1]||pixel!==a[i+2]||pixel!==a[i+3]){i++;continue}
   if(i>prev){
    b[w++]=prev-i;
    for(let k=prev;k<i;k++)b[w++]=a[k]
   }
   const start=i;
   i+=4;while(i<n&&a[i]===pixel)i++;
   b[w++]=i-start;b[w++]=pixel;prev=i
  }
  if(prev<n){
   b[w++]=prev-n;
   for(let k=prev;k<n;k++)b[w++]=a[k]
  }
  return b.slice(0,w)
 }
 function expand(runs,n){
  const a=new Uint32Array(n);let w=0,i=0;
  while(i<runs.length){
   let count=runs[i++];
   if(count>0){a.fill(runs[i++],w,w+count);w+=count}
   else for(;count<0;count++)a[w++]=runs[i++]
  }
  return new Uint8Array(a.buffer)
 }
 // Many buildings share a paint size, but not a texture. Reuse one CPU
 // drawing board and retain only the occupied rectangle of each atlas.
 let board=null;
 // Paint independent NUS sheets while the main thread is constructing
 // the next building. No request or extra file. Jobs retain a local draw
 // recipe until the worker replies, so a slow or unavailable worker never
 // leaves a missing sign and a context restore reuses the same pixels.
 function paintSheets(){
  let board,shade;
  const brush=(w,h)=>new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});
  self.onmessage=({data:[id,ops,w,h]})=>{
   try{
    if(!w){
     const red=contactLayer(shade??=brush(512,1024),ops);
     postMessage([id,red],[red.buffer]);return
    }
    const c=board??=brush(2048,2048);
    c.save();replay(c,ops);
    const raw=c.getImageData(0,0,w,h).data;
    c.restore();c.beginPath();c.clearRect(0,0,2048,2048);
    const a=pack(raw),b=previewSize(w,h)?smallRuns(raw,w,h):null;
    postMessage([id,a,b],b?[a.buffer,b.buffer]:[a.buffer])
   }catch{
    board=shade=null;
    postMessage([id])
   }
  }
 }
 let worker=null,busy=new Map(),next=0,closed=false,failed=false;
 function stop(){
  worker?.terminate();worker=null;busy.clear()
 }
 function finish(){
  closed=true;
  if(!busy.size)stop()
 }
 function start(){
  if(failed||closed||!window.OffscreenCanvas||!window.Worker)return false;
  if(!worker){
   let url;
   try{
    const src=[pack,smallRuns,previewSize,replay,contactLayer,contactBrush,paintSheets].join('\n');
    url=URL.createObjectURL(new Blob([src,'\npaintSheets();'],{type:'text/javascript'}));
    worker=new Worker(url);
    worker.onmessage=({data:[id,a,b]})=>{
     const apply=busy.get(id);busy.delete(id);
     if(a)apply?.(a,b);
     if(closed&&!busy.size)stop()
    };
    worker.onerror=e=>{e.preventDefault();failed=true;stop()}
   }catch{failed=true;stop();return false}
   finally{if(url)URL.revokeObjectURL(url)}
  }
  return true
 }
 function issue(ops,done,w=0,h=0){
  if(!start())return false;
  const id=++next;
  try{worker.postMessage([id,ops,w,h]);busy.set(id,done);return true}
  catch{return false}
 }
 function previewSize(w,h){return w*h>315000&&!(w%4||h%4)}
 function replay(ctx,ops,inks=[]){
  for(const [key,args,value]of ops){
   if(key==='createLinearGradient'||key==='createRadialGradient')inks[value]=ctx[key](...args);
   else if(key==='stop')inks[value].addColorStop(...args);
   else if(key==='paint')ctx[args]=inks[value];
   else if(args)ctx[key](...args);else ctx[key]=value
  }
 }
 // An unseen building does not need a pixel buffer. Record simple
 // vector artwork in drawing order, including its final text and all
 // random choices. A read or unsupported operation immediately
 // promotes that sheet to a normal context and resumes drawing there.
 const recipes=new WeakMap();
 const tools=new Set('fillRect fillText strokeText beginPath save restore translate rotate scale rect clip ellipse arc fill stroke moveTo lineTo bezierCurveTo quadraticCurveTo closePath roundRect strokeRect clearRect setLineDash'.split(' '));
 function open(record){
  if(record.ctx)return record.ctx;
  const ctx=record.ctx=sheet();
  replay(ctx,record.ops,record.inks);
  record.ops=null;
  return ctx
 }
 function borrow(){
  if(D.k!=='nus')return sheet();
  const record={ops:[],ctx:null,inks:[]},ids=new WeakMap();
  // CanvasGradient objects cannot cross a worker boundary. Recreate each
  // brush at its original transform and apply stops and style changes in
  // order, even when a brush is reused after save/restore. If a read forces
  // a local canvas, continue with exactly the same brush on that canvas.
  function gradient(k,...args){
   if(!record.ops)return record.ctx[k](...args);
   const id=record.inks.length;
   record.inks.push(null);record.ops.push([k,args,id]);
   const ink={addColorStop(offset,color){
    if(record.ops)record.ops.push(['stop',[offset,color],id]);
    else record.inks[id].addColorStop(offset,color)
   }};
   ids.set(ink,id);return ink
  }
  const pen=new Proxy(record,{
   get(r,k){
    if(k==='createLinearGradient'||k==='createRadialGradient')return (...args)=>gradient(k,...args);
    if(r.ops&&tools.has(k))return (...args)=>{
     if(window.Path2D&&args[0] instanceof Path2D)return open(r)[k](...args);
     if(r.ops)r.ops.push([k,args]);else r.ctx[k](...args)
    };
    const c=open(r),v=c[k];
    return typeof v==='function'?v.bind(c):v
   },
   set(r,k,v){
    if(ids.has(v)){
     if(r.ops)r.ops.push(['paint',k,ids.get(v)]);
     else r.ctx[k]=r.inks[ids.get(v)]
    }else if(r.ops)r.ops.push([k,null,v]);else r.ctx[k]=v;
    return true
   }
  });
  recipes.set(pen,record);return pen
 }
 function sheet(){
  const c=board||Object.assign(document.createElement('canvas'),{width:2048,height:2048})
    .getContext('2d',{willReadFrequently:true});
  board=null;c.save();return c
 }
 function release(c){
  const log=recipes.get(c);
  if(log){if(!log.ctx)return;c=log.ctx;log.ctx=null}
  c.restore();c.clearRect(0,0,2048,2048);c.beginPath();
  board=c
 }
 // At street distances entire information boards often span <20 pixels.
 // Sample a small copy from the existing CPU readback. The full artwork
 // stays available with its original padding, type and antialiasing.
 const mini=new WeakMap();
 function smallRuns(rgba,w,h){
  const a=new Uint32Array(rgba.buffer,rgba.byteOffset,w*h),out=new Uint32Array(w*h/16);
  const pair=0x00ff00ff;
  for(let y=1,k=0;y<h;y+=4){
   const end=(y+1)*w;
   for(let i=y*w+1;i<end;i+=4){
    const p=a[i],q=a[i+1],r=a[i+w],t=a[i+w+1];
    const l=(p&pair)+(q&pair)+(r&pair)+(t&pair)+0x20002;
    const m=(p>>>8&pair)+(q>>>8&pair)+(r>>>8&pair)+(t>>>8&pair)+0x20002;
    out[k++]=(l>>>2&pair)|(m>>>2&pair)<<8
   }
  }
  return pack(new Uint8Array(out.buffer))
 }
 function atlas(ctx,width,height){
  const record=recipes.get(ctx);
  if(record?.ops){
   let full,small;
   const pair=previewSize(width,height);
   const get=low=>{
    if(!full){
     const c=open(record);
     try{
      const raw=c.getImageData(0,0,width,height).data;
      full=pack(raw);
      if(pair)small=smallRuns(raw,width,height)
     }finally{release(c);record.ctx=null}
    }
    return low?small:full
   };
   // Keep the replay recipe on the main thread until the result arrives.
   // A blocked worker or an early upload uses get() for an exact local
   // replay. Unseen sheets don't need a synchronous paint at startup.
   // Rotated ellipses (Tembusu) and clipped radial gradients (BIZ2) can
   // differ slightly between worker and document canvases on Windows.
   // Replay those small vector illustrations locally on first use.
   if(width*height>=786432||width*height>=49152&&!record.ops.some(([k])=>k==='ellipse'||k==='createRadialGradient'))
    issue(record.ops,(a,b)=>{
    if(!full){full=a;small=b;record.ops=null}
   },width,height);
   const map=mapFromRuns(width,height,()=>get(false));
   if(pair)mini.set(map,mapFromRuns(width/4,height/4,()=>get(true)));
   return map
  }
  if(D.k==='nus'){
   const rgba=ctx.getImageData(0,0,width,height).data;
   const runs=pack(rgba);
   if(runs.byteLength<rgba.byteLength*.919){
    const map=mapFromRuns(width,height,runs);
    if(previewSize(width,height))mini.set(map,mapFromRuns(width/4,height/4,smallRuns(rgba,width,height)));
    return map
   }
  }
  const crop=canvas(width,height);
  crop.drawImage(ctx.canvas,0,0,width,height,0,0,width,height);
  return texture(crop)
 }
 function make(ctx){
  const c=ctx.canvas,{width,height}=c,n=width*height;
  if(n<19456||D?.k!=='nus')return texture(ctx);
  const data=ctx.getImageData(0,0,width,height).data;
  const compressed=pack(data);
  if(compressed.byteLength>=data.byteLength*.919)return texture(ctx);
  c.width=1;c.height=1;
  return mapFromRuns(width,height,compressed)
 }
 function mapFromRuns(width,height,compressed){
  const map=new T.DataTexture();
  let pixels=null;
  map.image={width,height,get data(){
    if(!pixels&&typeof compressed==='function'){
     compressed=compressed();map.userData.printSize=compressed.byteLength
    }
    return pixels??=expand(compressed,width*height)
   }};
  map.onUpdate=()=>{pixels=null};
  map.userData.printSize=compressed.byteLength||1;
  map.colorSpace=T.SRGBColorSpace;map.flipY=true;map.generateMipmaps=true;map.anisotropy=4;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
  return map
 }
 // Limit the GPU cost when teleporting from one large interior to
 // another. Keep a grace interval for turning back and for slow frames.
 let active=new Map(),total=0,clock=0;
 function letters(mesh,tex,preview){
  const g=mesh.geometry,p=g.attributes.position,uv=g.attributes.uv;
  const a=new V(),b=new V(),v=new V(),inverse=new T.Matrix4(),boxes=[];
  for(let i=0;i+5<p.count;i+=6){
   a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+2);
   const size=Math.hypot((uv.getX(i)-uv.getX(i+2))*tex.image.width,(uv.getY(i)-uv.getY(i+2))*tex.image.height);
   const l=a.distanceTo(b);
   boxes.push({c:a.clone().lerp(b,.5),r:l*.5,scale:l/Math.max(1,size)})
  }
  const mat=mesh.material;
  g.addEventListener('dispose',()=>{
   // The other map is not visible to the normal scene disposal pass.
   (mat.map===tex?preview:tex).dispose()
  });
  return (cam,renderer)=>{
   if(!FramePace.adaptive||CampusLens.active||quality===2)return tex;
   v.copy(cam.position).applyMatrix4(inverse.copy(mesh.matrixWorld).invert());
   const h=renderer.getRenderTarget()?.height||renderer.domElement.height;
   const projection=Math.abs(cam.projectionMatrix.elements[5])*h*.5;
   const limit=mat.map===tex?4.82:3.68;
   for(const tile of boxes){
    const range=tile.r+Math.max(8,limit*projection*tile.scale);
    if(v.distanceToSquared(tile.c)<range*range)return tex
   }
   return preview
  }
 }
 function bind(mesh){
  const tex=mesh.material.map;
  if(!tex?.userData.printSize)return;
  const select=mini.has(tex)?letters(mesh,tex,mini.get(tex)):null;
  mesh.onBeforeRender=(renderer,scene,cam)=>{
   const map=select?select(cam,renderer):tex;
   if(select)mesh.material.map=map;
   if(!active.has(map))total+=Math.ceil(map.image.width*map.image.height*16/3);
   active.set(map,performance.now())
  }
 }
 function sweep(){
  const budget=[72,118,164][quality]*1048576;
  if(total<budget)return;
  const t=performance.now();
  if(t<clock)return;clock=t+(quality===0?386:887);
  let old=[];
  const age=total>budget*1.31?846:quality===0?1859:3801;
  for(const item of active)if(item[1]<t-age)old.push(item);
  old.sort((a,b)=>a[1]-b[1]);
  for(const [map]of old){
   if(total<budget*.748)break;
   active.delete(map);
   total-=Math.ceil(map.image.width*map.image.height*16/3);
   map.dispose();map.needsUpdate=true
  }
 }
 function reset(lost=false){
  // Unsubscribe these uploads from the lost renderer before a new
  // context takes ownership. Keep the compressed originals for reuse.
  if(lost)for(const map of active.keys()){map.dispose();map.needsUpdate=true}
  active.clear();clock=total=0;
  if(!lost){stop();closed=false;board=null}
 }
 return {make,bind,sweep,reset,atlas,borrow,release,start,issue,finish,get bytes(){return total}}
})();
