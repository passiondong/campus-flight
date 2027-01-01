'use strict';
// Static hosting or a self-contained copy of the exact same compressed bytes.
// Only the small lookup table contains records for the three inactive maps.
window.cfStream=(()=>{
 const manifest=/*FILES*/{},pending=new Map(),failed=new Set(),models=new Map(),campuses=new Map();
 const embedded=/*LOCAL*/null;
 const text=new TextDecoder(),assets=window.CFAssets={};
 const params=new URLSearchParams(location.search);
 const first=manifest.maps?.[location.hash.slice(1)]?location.hash.slice(1):'seu';
 // Hand desktop decoders the already verified blobs as each pack arrives.
 // The same bitmap backs the Three texture, the rear view and the CPU cloth
 // atlas. Do not repeat WebP decoding on the first driver or street draw.
 const images=new Map();
 const bitmap=typeof createImageBitmap==='function'&&/Google/.test(navigator.vendor)&&
  !matchMedia('(pointer:coarse)').matches&&(navigator.deviceMemory||8)>=6;
 function preloadImage(name,bytes){
  if(!bitmap||!name.endsWith('.webp')||name==='terrazzo-normal.webp'||bytes.length<24576)return;
  try{
   const blob=new Blob([bytes],{type:'image/webp'});
   const task=createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});
   images.set(name,task.catch(()=>null))
  }catch{} // Older implementations reject the options object.
 }
 function bitmapFor(name){
  const job=images.get(name);
  images.delete(name);return job
 }
 let loaded=0;
 const announce=n=>{
  const line=document.getElementById('arrivalStatus');
  if(line&&!window.ready)line.textContent=n
 };
 async function read(url){
  if(!pending.has(url)){
   const promise=(async()=>{
    let data;
    if(embedded){
     const b64=embedded[url];
     if(!b64)throw Error('离线文件不完整，请重新下载');
     if(Uint8Array.fromBase64)data=Uint8Array.fromBase64(b64);
     else{
      const raw=atob(b64);data=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i)
     }
    }else{
     const response=await fetch(url,{cache:failed.has(url)?'reload':'force-cache'});
     if(!response.ok)throw Error('资源暂不可用 · '+response.status);
     data=new Uint8Array(await response.arrayBuffer())
    }
    loaded+=data.length;
    announce('正在载入　'+(loaded/1e6).toFixed(1)+' MB');
    if(data[0]===31&&data[1]===139){
     const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
     data=new Uint8Array(await new Response(stream).arrayBuffer())
    }
    const expected=url.split('/').pop().split('.')[1];
    if(window.crypto?.subtle&&expected?.length===16){
     const sum=await crypto.subtle.digest('SHA-256',data);
     const actual=Array.from(new Uint8Array(sum,0,8)).map(n=>n.toString(16).padStart(2,'0')).join('');
     if(actual!==expected)throw Error('页面资源校验失败，请刷新后重试')
    }
    return data
   })();
   pending.set(url,promise);
   promise.then(()=>{failed.delete(url);pending.delete(url)},()=>{failed.add(url);pending.delete(url)})
  }
  return pending.get(url)
 }
 async function pack(url){
  const data=await read(url),size=new DataView(data.buffer).getUint32(0,true);
  const table=JSON.parse(text.decode(data.subarray(4,4+size)));
  let start=4+size;
  for(const [key,len] of table){
   if(start+len>data.length)throw Error('文件不完整 · '+key);
   assets[key]=data.subarray(start,start+len);start+=len;
   preloadImage(key,assets[key])
  }
 }
 function vehicle(name){
  const tag=name+'.glb';
  if(assets[tag]||!manifest.cars?.[name])return Promise.resolve();
  if(!models.has(name)){
   const p=read(manifest.cars[name]).then(bytes=>{assets[tag]=bytes});
   models.set(name,p);p.catch(()=>models.delete(name))
  }
  return models.get(name)
 }
 async function json(url){return JSON.parse(text.decode(await read(url)))}
 function loadMap(k){
  if(campuses.has(k))return campuses.get(k);
  // Share terrain across the two Xi'an campuses and the two Singapore maps.
  // Keep the base skyline when this optional background is unavailable.
  const id=k==='nwpu'||k==='xdu'?'xian':k==='seu'?'nanjing':'singapore';
  const regions=window.RegionData??={};
  const hills=manifest.relief?.[id]&&!regions[id]
   ?json(manifest.relief[id]).then(data=>{regions[id]=data}).catch(()=>null):null;
  const get=Promise.all([json(manifest.maps[k]),hills]).then(([d])=>{
   const proxy=window.maps[k];
   if(proxy){
    // Entries already in the search panel keep valid object references.
    for(let i=0;i<d.b.length;i++)d.b[i]=Object.assign(proxy.b[i]||{},d.b[i])
   }
   window.maps[k]=d;return d
  });
  campuses.set(k,get);get.catch(()=>campuses.delete(k));return get
 }
 async function study(){
  // Embedded pages use the same data-URI representation as the cover art.
  const url=manifest.study;
  assets['look-study.webp']=url.startsWith('data:')?url.slice(url.indexOf(',')+1):await read(url)
 }
 async function setup(){
  if(!embedded&&location.protocol==='file:')throw Error('这是在线分享版，请使用网页链接或打开离线版');
  if(!window.DecompressionStream)throw Error('请用新版 Chrome、Edge、Safari 或 Firefox 打开');
  const init=async()=>{
   const [lookup]=await Promise.all([json(manifest.index),loadMap(first)]);
   for(let [k,data] of Object.entries(lookup))if(k!==first)window.maps[k]=data
  };
  const [common,local]=await Promise.all([
   json(manifest.common),json(manifest.code),init(),study(),
   Promise.all(manifest.assets.map(pack)),
   vehicle(({sedan:'family-sedan',sport:'supercar'})[params.get('drive')])
  ]);
  const all={...common,...local};
  announce('正在建立三维场景');
  for(const name of manifest.order){
   if(!all[name])throw Error('缺少组件 · '+name);
   const node=document.createElement('script');node.textContent=all[name]+'\n//# sourceURL='+name;
   document.head.append(node);node.remove();delete all[name];
   if(name==='frame-pace.js')await FramePace.prepare()
  }
 }
 function error(e){
  console.error(e);
  if(window.showLoadError)showLoadError(e);
  if(document.querySelector('.graphicsError'))return;
  const el=document.getElementById('loading');
  if(el){
   el.hidden=false;el.textContent=e.message||String(e);
   el.style.pointerEvents='auto';
   const b=document.createElement('button');b.textContent='重试';
   b.onclick=()=>location.reload();b.style.cssText='color:#0f3338;background:#9ef7d4;margin-left:12px;padding:9px 16px;border-radius:9px;border:none;cursor:pointer';el.append(b)
  }
 }
 return {loadMap,vehicle,bitmapFor,offline:!!embedded,ready:()=>setup().catch(error),get loaded(){return loaded},get schools(){return [...campuses.keys()]}}
})();
cfStream.ready();
