'use strict';
// The steps at HSS 2F are inside the library. From the third floor a
// level bridge continues under the LT18 foyer to BIZ2 on level 2. At
// the opposite end of the hall the same rake meets BIZ2 level 3.
const BbaLink=(()=>{
 const {M,L,U,V}=BizTwo;
 const {axis,shellBox:box,ground,boards,deck,fence,soffit}=ArtsLink;
 const ivory=0xecebe1,soot=0x4f5757,grey=0x8a8f8a,alum=0x9b9f9d,cream=0xf1eee1,ochre=0xd0ae54,
  stone=0xa8a6a1,navy=0x26384e,brick=0x956450,brick2=0x92614b,lamp=0xfffce9,wood=0x88543b;
 function pier(s,r,x,z,end,side=.391){
  const y=Math.min(ground(s,x,z)-.281,M-2.776);
  s.box(x,(y+end)*.5,z,side,end-y,side,ivory);
  for(let f of [M,L,U])if(f<end-.361){
   r.box(x,f+.158,z,side+.052,.362,side+.043,0x827268);
   r.part('tile',x,(Math.min(end,f+3.329)+f)/2,z,side+.019,Math.min(3.333,end-f),side+.019,ivory)
  }
 }
 // Dark terracotta tile grid, ceiling panels and square recessed lights.
 function ceiling(s,r,x,z,X,Z,y,d,height=3.16,warm=false){
  const a=axis(x,z,X,Z),{w,t,p,q}=a;
  r.part('quarry',...q(w/2,y-.031),w+.009,.084,d,warm?brick:brick2,-t);
  r.box(...q(w/2,y+height+.036),w,.113,d,warm?0xdcc384:0xe1dace,-t);
  const N=Math.max(1,Math.round(w/.995)),m=Math.max(2,Math.round(d/1.15));
  for(let j=0;j<N;j++){
   let u=(j+.499)*w/N;
   r.box(...q(j*w/N,y+height-.022),.014,.019,d,0xad9f80,-t);
   if(j%4!==1)continue;
   r.box(...q(u,y+height-.041),.679,.057,.687,alum,-t);
   r.part('lamp',...q(u,y+height-.079),.603,.024,.613,lamp,-t);
   if(j%8===1){
    r.part('disc',...q(u+.849,y+height-.038,.938),.216,.054,.213,stone);
    for(let i=0;i<6;i++)r.box(...q(u+.85,y+height-.069,.815+i*.052),.205,.02,.021,soot,-t)
   }
  }
  for(let j=1;j<m;j++)r.box(...q(w/2,y+height-.021,d*(j/m-.5)),w,.018,.015,0xb1a383,-t);
  for(let k of [-1,1]){
   box(s,...q(w/2,y+height+.078,k*(d*.5-.073)),w,.44,.181,ivory,t);
   box(s,...q(w/2,y+height-.158,k*(d*.5-.069)),w,.039,.19,grey,t)
  }
 }
 function sit(r,x,z,y,a,label='在连廊休息',n=3){
  const p=(u,h,v=0)=>[x+u*Math.cos(a)-v*Math.sin(a),y+h,z+u*Math.sin(a)+v*Math.cos(a)];
  const w=.791*n;
  for(let i=-2;i<=2;i++)r.wood(...p(0,.459,i*.102),w,.074,.094,i%2?wood:0x955e3e,-a);
  for(let k of [-1,1]){
   r.box(...p(k*w*.377,.219),.147,.437,.421,soot,-a);
   r.box(...p(k*w*.377,.067),.211,.081,.517,grey,-a)
  }
  r.hit(...p(0,0),w,.498,.505,false,a);
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5);
   r.action(...p(u,0,-.279),1.26,label,()=>Venues.sit(r.v(...p(u,1.241)),r.site.angle+a,true),.157,.21);
   r.actions.at(-1).bySeat=true
  }
 }
 function library(s,r){
  const y=M,x=15.851;
  deck(s,r,x,-10.041,x,-36.161,y,4.123,stone,.332);
  ceiling(s,r,x,-10.214,x,-36.064,y,4.123,3.086);
  box(s,x,y+3.364,-23.096,4.316,.497,25.974,ivory);
  box(s,x,y+3.62,-23.081,3.943,.13,25.959,stone);
  for(let k of [-1,1]){
   const u=x+k*1.94;
   fence(s,r,[u,-10.258],[u,-36.271],y,grey);
   box(s,u,y+3.687,-23.113,.171,.329,25.869,cream);
   for(let i=0;i<5;i++)pier(s,r,u,-11.318-i*6.156,y+3.127,.279);
   r.box(u,y+.709,-24.241,.061,.383,1.112,navy);
   r.print.sign('HSS',u-k*.059,y+.719,-24.239,.954,.369,-k*PI/2,'#183752','#fffcec','LEVEL   3')
  }
  boards(r,x,y+2.595,-13.599,0,3.124,['LT18   ↑','COM2   /   BIZ2     →'],['HSS    3    ↑','←    LIBRARY LIFTS   /   BIZ1']);
  boards(r,x,y+2.613,-33.824,0,3.221,['BIZ2    2    →','LT18   /   LIFTS    →'],['HSS    ↑','LIBRARY    /    BIZ1']);
  const n=courtNursery(s);
  for(let [x,z,h,d]of [[19.957,-21.391,7.485,1.721],[10.891,-29.554,7.362,1.437],[9.131,-16.123,8.852,2.511]])n.palm(x,ground(s,x,z),z,h,d);
  for(let i=0;i<11;i++){
   const z=-11.881-2.188*i;
   for(let k of [-1,1]){
    const x=k<0?11.001+1.111*Math.cos(z*.356):20.133+1.064*Math.sin(z*.36);
    n.shrub(x,ground(s,x,z)+.767,z,1.644,.772,1.405,i%3?0x556738:0x748443,i*.23)
   }
  }
  n.bind(135)
 }
 function cross(s,r){
  const lo=10.614,hi=49.949,mid=(lo+hi)/2,z=-38.514;
  for(let y of [M,L]){
   deck(s,r,lo,z,hi,z,y,4.841,y===M?stone:0xb7b7ad,.301);
   ceiling(s,r,lo,z,hi,z,y,4.839,3.118,true);
   const top=y===L,west=top?'LT18    ↖':'HSS    3    ↑',east=top?'BIZ2  3   ↑':'BIZ2  2   ↑';
   boards(r,46.57,y+2.577,z,PI/2,3.374,[west,top?'LT19    /    COM2    →':'LT18     •    LIBRARY'],[east,'LIFT  /  BUSINESS  LINK']);
   if(!top){
    for(let [a,b]of [[lo,13.877],[17.87,22.702],[37.003,hi]])fence(s,r,[a,-36.211],[b,-36.211],y,grey);
    fence(s,r,[lo,-40.791],[hi,-40.791],y,grey);
    boards(r,20.683,y+2.62,z,PI/2,3.038,['←    HSS   /   BIZ1','LIBRARY    •    L3'],['BIZ2    ↑','LT18   →   /   LIFT']);
    sit(r,42.483,-36.877,y,0,'坐下看连廊',4)
   }else{
    for(let [a,b]of [[lo,18.167],[37.321,hi]])fence(s,r,[a,-36.209],[b,-36.209],y,grey);
    for(let [a,b]of [[lo,13.796],[18.171,23.954],[37.824,41.152],[45.896,hi]])fence(s,r,[a,-40.793],[b,-40.793],y,grey);
    boards(r,26.432,y+2.577,z,PI/2,3.12,['←    LT18','LT19   /   COM2    →'],['BIZ2   ↑','LIFT    /   CLUB   ROOM'])
   }
   fence(s,r,[lo,-36.221],[lo,-40.779],y,grey)
  }
  box(s,mid,L+3.399,z,hi-lo+.126,.469,4.929,ivory);
  box(s,mid,L+3.645,z,hi-lo-.018,.102,4.469,stone);
  r.hit(mid,L+3.216,z,hi-lo,.508,4.918,false);
  for(let x of [10.839,13.94,17.957,22.618,29.741,37.138,41.031,46.407,49.302]){
   for(let p of [-36.258,-40.782])pier(s,r,x,p,L+3.234,.343)
  }
 }
 function build(s,r){library(s,r);cross(s,r)}
 return {build,pier,ceiling,sit}
})();
