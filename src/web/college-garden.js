'use strict';
// Warm limestone under the links, fine shadows on the curved terraces.
const CollegeGarden=(()=>{
 const {white,ivory,linen,stone,steel,steelBlue,teal,clay,grey,oak,dark,walnut,coal,leaf,grass,slat,rail,at}=CollegeSouth;
 const mid=(a,b)=>(a+b)*.5;
 function floor(r,a,b,c,d,y,col=linen,k='frWalk',depth=.226){
  r.floor(mid(a,b),mid(c,d),b-a,d-c,y,depth,col,k)
 }
 function wall(r,a,b,c,d,y,h,col=ivory,k='stone'){
  r.part(k,mid(a,b),y+h*.5,mid(c,d),b-a,h,d-c,col);
  r.hit(mid(a,b),y,mid(c,d),b-a,h,d-c)
 }
 function pier(r,x,y,z,h,side=.432,c=white){
  r.box(x,y+h*.5,z,side,h,side,c);r.hit(x,y,z,side,h,side);
  r.box(x,y+.137,z,side+.025,.273,side+.025,0xbcbab4)
 }
 function garden(r,x,y,z,w=3.2,d=1.64,h=.56,trees=0,tint=ivory){
  r.box(x,y+h/2,z,w,h,d,tint);r.hit(x,y,z,w,h,d);
  r.box(x,y+h+.015,z,w-.122,.049,d-.122,0x493e2c);
  r.box(x,y+h+.132,z,w-.19,.257,d-.151,0x436333);
  const kit=plants(),k=Math.ceil(w/1.26),l=Math.ceil(d/1.244);
  for(let i=0;i<k;i++)for(let j=0;j<l;j++){
   const [u,v]=r.pt(x+(w-.156)*((i+.5)/k-.5),z+(d-.134)*((j+.5)/l-.5));
   kit.add('hedge',u,y+h+.056,v,(w-.119)/k,.467+r.rand()*.177,(d-.114)/l,[0x54712e,0x617d36,0x689342][Math.floor(3*r.rand())],r.site.angle);
   if(j%2||i%2)kit.add('sedge',u,y+h+.311,v,.947,.61,.961,0x719744,r.rand()*6.237)
  }
  for(let i=0;i<trees;i++)tree(r,x+(i-(trees-1)/2)*w/trees,y+h+.12,z,1+.133*r.rand())
 }
 function tree(r,x,y,z,b=1){
  RainTree.stand(r.s,[[x,z,5.416*b,1.854*b,1,y,x*.343+z*.426]]);
  r.hit(x,y,z,.196,2.227,.19)
 }
 let kit=null;
 function plants(){return kit??=new GardenKit()}
 function finish(){if(kit){kit.build();kit=null}}
 function awning(r,p,q,y,w=2.61,h=3.441,roof=0xc4c8ca,posts='left'){
  const [a,b]=p,[c,d]=q,t=Math.atan2(d-b,c-a),cs=Math.cos(t),sn=Math.sin(t),l=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(l/4.286));
  const at=(f,i)=>[lerp(a,c,f)-sn*i,lerp(b,d,f)+cs*i];
  const strip=(off,dy,depth,height,col)=>{
   let [x,z]=at(.5,off);
   r.box(x,y+h+dy,z,l+.162,height,depth,col,-t)
  };
  strip(0,.105,w,.14,roof);
  for(let j of [-1,1])strip(j*w*.499,.023,.063,.306,steel);
  for(let j=0;j<=n;j++){
   const f=j/n,[x,z]=at(f,0);
   r.box(x,y+h-.047,z,.089,.137,w-.043,steel,-t);
   for(let dir of (posts==='none'?[]:posts==='both'?[-1,1]:[posts==='left'?-1:1])){
    const [a,b]=at(f,dir*(w/2-.152));
    r.box(a,y+h*.5,b,.143,h,.147,white,-t);
    r.hit(a,y,b,.142,h,.142)
   }
   if(j<n){
    let [a,b]=at((j+.5)/n,0);r.part('lamp',a,y+h-.004,b,1.165,.074,.123,0xfaf0cf,-t)
   }
  }
 }
 function link(r,p,q,y,w,h=3.471,posts='left',low=null){
  const l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=mid(p[0],q[0]),z=mid(p[1],q[1]);
  const a=Math.atan2(q[1]-p[1],q[0]-p[0]),c=Math.cos(a),s=Math.sin(a);
  r.part('stone',x,y-.211,z,l+.024,.401,w,ivory,-a);r.part('frWalk',x,y-.012,z,l,.034,w-.088,clay,-a);
  r.hit(x,y-.414,z,l+.021,.422,w,true,a);
  if(h>0)awning(r,p,q,y,w+.078,h,0xc4c9c6,posts);
  if(low!=null){
   const n=Math.ceil(l/4.732);
   for(let j=0;j<=n;j++){
    const f=j/n;
    pier(r,lerp(p[0],q[0],f),low,lerp(p[1],q[1],f),y-low-.223,.419)
   }
  }
 }
 function sign(r,x,y,z,a,name,alt,w=6.41){
  const cs=Math.cos(a),sn=Math.sin(a),q=(u,v)=>[x+cs*u+sn*v,z-sn*u+cs*v];
  r.box(x,y+.726,z,w,1.452,.509,0xdfdfd4,a);r.hit(x,y,z,w,1.494,.534,false,-a);
  const [u,v]=q(.84,.269);
  r.print.sign(name,u,y+.769,v,w-1.98,1.05,a,'#e8e6dd','#28292e',alt,.956);
  const [s,t]=q(.82-w*.5,.269);
  r.print.sign('NUS',s,y+.766,t,1.67,1.372,a,'#192e4c','#fffceb','Kent Ridge');
  let [i,j]=q(.82-w*.5,.279);r.box(i,y+.112,j,1.685,.175,.062,0xc85a23,a);
  r.box(x,y+.034,z,w+.229,.068,.698,stone,a)
 }
 function path(r,x0,z0,x1,z1,y0,y1,w,col=clay,n=10){
  const t=Math.atan2(z1-z0,x1-x0),c=Math.cos(t),s=Math.sin(t),l=Math.hypot(x1-x0,z1-z0);
  const b=Math.atan2(y1-y0,l),d=Math.hypot(l,y1-y0);
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,x=lerp(x0,x1,f),z=lerp(z0,z1,f),y=lerp(y0,y1,f);
   r.part('frWalk',x,y-.116,z,d/n+.009,.214,w,col,-t,0,b);
   r.hit(x,y-.46,z,l/n+.026,.726,w,(u,v)=>{
    const p=r.site;
    const a=(u-p.x)*p.c+(v-p.z)*p.s,b=(v-p.z)*p.c-(u-p.x)*p.s;
    return lerp(y0,y1,clamp(((a-x0)*c+(b-z0)*s)/l,0,1))
   },t)
  }
 }
 return {finish,plants,floor,wall,pier,tree,garden,awning,link,sign,path}
})();
