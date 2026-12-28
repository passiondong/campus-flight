'use strict';
// The two towers on College Avenue East face different bearings. Keep
// the original five surveyed footprints, with a common dining terrace.
const CollegeNorth=(()=>{
 const X=-262,Z=-1061.6,A=.18,C=Math.cos(A),S=Math.sin(A);
 const cap=5.18,rc=6.53,lower=4.146,piano=4.072,apron=2*piano,step=3.15,top=apron+15*step+1.595;
 const halls=new Map([
  [124543527,[cap,top,17,'College of Alice & Peter Tan']],
  [124543999,[rc,top,17,'Residential College 4']],
  [124543528,[cap,12.302,2,'CAPT · Multi-Purpose Sports Hall']],
  [124543998,[rc,12.302,2,'RC4 · Multi-Purpose Sports Hall']],
  [124543529,[rc,9.624,2,'UTown Dining Hall · North']]
 ]);
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const to=(u,v)=>[X+u*C-v*S,Z+v*C+u*S];
 function local(s,u,v){
  const [x,z]=to(u,v);
  return [(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]
 }
 function clear(x,z){
  if(D.k!=='nus'||x< -331||x> -194||z< -1178||z> -1008)return false;
  const [u,v]=uv(x,z);
  return v>-103.6&&u<36.486&&(u> -31.99||u>-50&&v< -48)&&v<Math.min(46.34,45.58-u*.295)
 }
 let privatePaths;
 function cover(ps){return D?.k==='nus'&&privatePaths?.has(ps)}
 function prepare(d){
  if(d.k!=='nus')return;
  privatePaths=new WeakSet();
  for(let [kind,w,ps]of d.roads){
   if(kind!=='walk')continue;
   const [u,v]=uv(...ps[0]);
   if(Math.abs(u+42.29)<.4&&Math.abs(v+110.62)<.45)privatePaths.add(ps)
  }
  for(let b of d.b){
   const a=halls.get(b.id);if(!a)continue;
   [b.cdeDatum,b.h,b.l,b.n]=a;
   b.s=1;delete b.parts;delete b.doorHint;
   if(b.l===17){
    b.sourceLabel='书院楼层资料 · 住宿层间距按约 3.15 米';
    b.sourceUrl=b.id===124543527?'https://capt.nus.edu.sg/wp-content/uploads/rb_nus_capt_bro22_v2.pdf':'https://rc4.nus.edu.sg/wp-content/uploads/2025/08/RC4-Open-House-Brochure-2025-Web.pdf.pdf'
   }
  }
  if(d.northSlope)return;
  d.northSlope=true;
  // Keep the grade along the avenue, open daylight on the lower west
  // facades and allow the two basement courts to drain into the slope.
  const n=d.g,span=2*d.r/(n-1),ease=T.MathUtils.smoothstep;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const x=i*span-d.r,z=j*span-d.r;
   if(x< -340||x> -194||z< -1186||z> -1001)continue;
   const [u,v]=uv(x,z);
   if(u< -60||u>42||v< -111||v>51)continue;
   const idx=j*n+i;
   let h=d.ht[idx]*.1;
   const shelf=(a,b,c,e,y,l=9)=>{
    const f=1-ease(Math.max(a-u,u-b,c-v,v-e),0,l);
    h=lerp(h,Math.min(h,y),f)
   };
   shelf(-31.65,23.27,-14.25,14.73,cap-lower-.54,12.093);
   shelf(-22.49,30.2,-14.47,19,cap-.367,5.8);
   shelf(-11.78,29,-52,-15,rc-.435);
   const U=.977189*(u-2.753)+.21237*(v+72.565),V=.977189*(v+72.565)-.21237*(u-2.753);
   const pad=Math.max(-28.337-U,U-22.936,Math.abs(V)-14.82);
   h=lerp(h,Math.min(rc-lower-.641,h),1-ease(pad,0,12));
   shelf(-48,33,-94,-52,rc-.388,6.72);
   d.ht[idx]=Math.round(10*h)
  }
 }
 function on(s){s.base=0;return s}
 function at(s,x,z){return height(...s.pt(x,z))}
 return {A,X,Z,cap,rc,step,lower,piano,apron,top,uv,to,local,at,on,clear,cover,prepare}
})();
