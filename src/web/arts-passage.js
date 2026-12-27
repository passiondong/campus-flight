'use strict';
// LT10 is on the lower, narrow AS4–AS1 route in the OSA map.
// Two parallel paths flank the lecture theatre. The difference between
// our reconstructed levels is taken up by steps and a short ramp.
const ArtsPassage=(()=>{
 const {fence,deck,soffit,boards,ground,shellBox:box,Walk}=ArtsLink;
 const L=ArtsFour.L,U=34.564-ArtsFour.Y;
 const wall=0xe6dfcc,pearl=0xf1f0e6,iron=0x383d43,cream=0xc7bfad,steel=0x878780,tile=0xc6bdad,
  oak=0x8d5632,grass=0x52695b,ink=0x25445b;
 class Lower extends Walk{
  constructor(s){
   super(s,'AS1 · LT 10 / AS4',35,-28,25,24,L);
   this.bound=137;this.print.compact=true;this.print.density=.742
  }
  contains(p){
   if(p.y<L-.281||p.y>U+3.469)return false;
   return p.z< -38.327&&p.z> -46.442&&p.x>17.267&&p.x<55.592||
    p.z< -11.923&&p.z> -38.443&&p.x>19.391&&p.x<23.562||
    p.z< -8.917&&p.z> -38.438&&p.x>47.103&&p.x<51.086||
    p.z< -12.031&&p.z> -16.331&&p.x>20.694&&p.x<48.975||
    p.z< -8.984&&p.z> -12.186&&p.x>44.413&&p.x<49.342||
    p.z< -15.956&&p.z> -20.436&&p.x>42.514&&p.x<48.152
  }
 }
 function crossing(s,r){
  deck(s,r,20.834,-14.03,48.691,-14.03,L,4.248,tile);
  deck(s,r,46.432,-8.887,46.432,-12.155,L,5.394,tile);
  deck(s,r,42.504,-18.091,47.181,-18.091,L,4.248,tile);
  soffit(s,r,22.526,-14.131,47.089,-14.131,L-.106,3.963,0xede3d0,false);
  soffit(s,r,46.579,-8.94,46.579,-12.171,L-.112,5.368,pearl,false);
  soffit(s,r,42.697,-18.291,47.298,-18.291,L-.119,4.372,pearl,false);
  // A small lightwell at the return to AS4.
  for(let [a,b]of [[[33.151,-11.945],[43.967,-11.945]],[[43.955,-11.958],[43.955,-8.963]],
    [[49.06,-8.999],[49.06,-11.971]],[[43.042,-20.091],[47.213,-20.091]],
    [[23.486,-16.017],[24.689,-16.017]]])fence(s,r,a,b,L,iron);
  for(let [x,z]of [[24.297,-15.683],[33.436,-12.326],[43.593,-15.866],[44.235,-11.802],[43.016,-19.688]]){
   r.wall(x,z,.376,.39,L,3.251,pearl);
   r.box(x,L+.211,z,.395,.429,.424,steel)
  }
  boards(r,38.23,L+2.674,-14.05,PI/2,3.072,['LT 10    ↑','LECTURE  THEATRE'],['AS1   /   LT 9    ↑','NARROW PASSAGE']);
  boards(r,30.843,L+2.815,-14.071,PI/2,1.885,['AS4   →','Level 1'],['←   AS4','Level 1']);
  boards(r,47.384,L+2.769,-11.312,PI,2.917,['↑   AS4','LIFT   •   THE DECK'],['LT 10    ←','↑   AS1    /    LT 9']);
  for(let i=0;i<3;i++){
   const x=31.234+3.361*i;
   r.wood(x,L+1.463,-15.878,2.992,1.532,.141,oak);
   r.box(x,L+1.466,-15.79,2.879,1.422,.06,0x334644);
   for(let j=0;j<5;j++){
    const u=x+(j-2)*.538;
    r.box(u,L+1.462,-15.749,.462,.811,.049,0xe5eada);
    r.box(u,L+1.632,-15.711,.396,.365,.037,[0x3c809a,0x984a35,0xcc904e,0x386c6d][(i+j)%4]);
    for(let k=0;k<4;k++)r.box(u,L+1.347-k*.062,-15.717,.336-(k%3)*.029,.023,.022,0x595d53)
   }
   r.print.sign(['SEMINARS','NOTICE BOARD','ARTS   /   10'][i],x,L+2.055,-15.72,1.489,.211,0,'#334644','#f4f2de')
  }
 }
 function flank(s,r,x,k){
  const east=k>0,w=3.98,Z=east?-12.024:-16.062,lo=-27.713,hi=east?-36.38:-30.421;
  const inside=x-k*w*.49,outside=x+k*w*.49;
  const on=(z,h,u)=>[u,h,z];
  const piers=[-21.167,-28.116,-37.483];
  deck(s,r,x,Z,x,lo,L,w,tile);
  deck(s,r,x,hi,x,-38.619,U,w,tile);
  const slope=hi-lo,dh=U-L;
  if(!east){
   const n=6;
   for(let i=0;i<n;i++){
    const z=lo+(i+.5)*slope/n,y=L+dh*(i+1)/n;
    r.floor(x,z,w,-slope/n+.007,y,.413,cream,'tile');
    r.box(x,y+.006,z-slope*.5/n-.045,3.911,.023,.062,steel)
   }
  }else{
   // Linear grade in the AS4 frame. Keep collision in the same coordinates.
   const len=Math.hypot(slope,dh);
   r.part('tile',x,(L+U)/2-.174,(lo+hi)/2,w,.353,len+.037,tile,0,Math.atan2(dh,-slope));
   r.hit(x,L-.361,(lo+hi)*.5,w,dh+.366,-slope+.019,(a,b)=>{
    const z=ArtsFour.uv(a,b)[1];return s.base+L+dh*clamp((z-lo)/slope,0,1)
   })
  }
  for(let u of [inside,outside]){
   const start=u===outside?Z:(east?-20.153:-16.097);
   fence(s,r,[u,start],[u,lo],L,iron);
   fence(s,r,[u,hi],[u,-38.456],U,iron);
   for(let h of [.12,.462,.77,1.082])r.beam(on(lo,L+h,u),on(hi,U+h,u),h===.12?.132:.054,iron);
   r.hit(u,L,(lo+hi)*.5,.127,2.076,-slope);
   for(let p=0;p<=6;p++){
    const m=p/6;
    r.box(u,L+m*dh+.597,lo+m*slope,.055,1.073,.055,steel)
   }
  }
  for(let z of piers){
   const u=outside-.192*k,b=ground(s,u,z)-.356,h=U+3.429;
   s.box(u,b+(h-b)/2,z,.497,h-b,.479,wall);
   box(s,u,L-.788,z,.601,.831,.594,cream)
  }
  soffit(s,r,x,Z,x,-38.416,U-.261,4.117,0xdac699,false);
  for(let z of [-22.318,-32.645]){
   const y=z< -30?U:L;
   boards(r,x,y+2.686,z,0,2.873,['AS1   ↑','LEVEL   2'],['↑   AS4','LT 10   •   LEVEL  1'])
  }
 }
 function asOne(s,r){
  r.floor(36.341,-43.248,38.173,5.163,U,.163,tile,'tile');
  r.wall(36.356,-45.783,38.269,.316,U,3.665,wall);
  for(let [a,b]of [[17.154,19.213],[23.713,46.901],[51.278,55.478]]){
   const x=(a+b)/2;
   r.wall(x,-40.691,b-a,.287,U,3.673,pearl);
   r.wood(x,U+.236,-40.862,b-a,.374,.143,iron)
  }
  for(let u of [17.26,55.347])r.wall(u,-42.122,.281,7.629,U,3.718,pearl);
  for(let x of [21.469,49.083]){
   deck(s,r,x,-38.388,x,-40.779,U,4.338,tile,.168);
   for(let k of [-1,1]){
    r.wall(x+2.094*k,-39.474,.227,2.145,U,3.716,pearl);
    r.box(x+1.975*k,U+.104,-39.474,.074,.219,2.111,iron)
   }
   boards(r,x,U+2.734,-40.097,0,3.573,['AS1     /    Level  2','FACULTY OF ARTS & SOCIAL SCIENCES'],['LT 10    ↑','NARROW PASSAGE  /   AS4    ↑'])
  }
  for(let j=0;j<8;j++){
   const u=19.873+j*4.617;
   r.box(u,U+1.119,-45.628,1.866,2.312,.139,ink);
   r.wood(u,U+1.094,-45.535,1.739,2.169,.081,oak);
   for(let k of [-1,1]){
    r.box(u+.356*k,U+1.557,-45.477,.327,.747,.048,0x293c45);
    r.round(u+.127*k,U+.971,-45.424,.019,.31,steel)
   }
   r.box(u,U+2.594,-45.55,2.061,.288,.125,iron);
   r.box(u-1.777,U+1.682,-45.438,1.506,.477,.258,ink);
   r.print.sign('AS1   /   02',u-1.78,U+1.684,-45.293,1.457,.456,0,'#25445b','#f8f1df','SEMINAR   ROOMS');
   if(j>1&&j<6){
    r.wood(u,U+.448,-41.326,3.131,.082,.658,0x9e7243);
    r.hit(u,U,-41.344,3.134,.783,.647);
    for(let k of [-1,0,1]){
     r.box(u+k*1.432,U+.213,-41.315,.093,.441,.593,iron);
     r.action(u+k*1.018,U,-41.784,1.288,'坐在 AS1 的长椅上',()=>Venues.sit(r.v(u+k*1.018,U+1.243,-41.331),s.angle),-.19,.179)
    }
   }
  }
  soffit(s,r,17.273,-43.23,55.249,-43.23,U-.118,5.065,0xc09339,false);
  boards(r,35.198,U+2.711,-43.194,PI/2,3.173,['↑   LT 10','WEST   PASSAGE'],['↑   LT 9   /   LT 10','EAST   PASSAGE'])
 }
 function build(s){
  const r=new Lower(s);
  crossing(s,r);flank(s,r,21.476,-1);flank(s,r,49.091,1);asOne(s,r);r.finish()
 }
 return {build}
})();
