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
 function borrow(){
  const c=board||Object.assign(document.createElement('canvas'),{width:2048,height:2048})
    .getContext('2d',{willReadFrequently:true});
  board=null;c.save();return c
 }
 function release(c){
  c.restore();c.clearRect(0,0,2048,2048);c.beginPath();
  board=c
 }
 // At street distances entire information boards often span <20 pixels.
 // Sample a small copy from the existing CPU readback. The full artwork
 // stays available with its original padding, type and antialiasing.
 const mini=new WeakMap();
 function smallMap(rgba,w,h){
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
  return mapFromRuns(w/4,h/4,pack(new Uint8Array(out.buffer)))
 }
 function atlas(ctx,width,height){
  if(D.k==='nus'){
   const rgba=ctx.getImageData(0,0,width,height).data;
   const runs=pack(rgba);
   if(runs.byteLength<rgba.byteLength*.919){
    const map=mapFromRuns(width,height,runs);
    if(width*height>315000&&!(width%4||height%4))mini.set(map,smallMap(rgba,width,height));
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
  map.image={width,height,get data(){return pixels??=expand(compressed,width*height)}};
  map.onUpdate=()=>{pixels=null};
  map.userData.printSize=compressed.byteLength;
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
  if(!lost)board=null
 }
 return {make,bind,sweep,reset,atlas,borrow,release,get bytes(){return total}}
})();
