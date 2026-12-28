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
 function bind(mesh){
  const tex=mesh.material.map;
  if(!tex?.userData.printSize)return;
  const bytes=Math.ceil(tex.image.width*tex.image.height*16/3);
  mesh.onBeforeRender=()=>{
   if(!active.has(tex))total+=bytes;
   active.set(tex,performance.now())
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
  active.clear();clock=total=0
 }
 return {make,bind,sweep,reset,get bytes(){return total}}
})();
