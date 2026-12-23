'use strict';
// The 18 m enclosure and lower barrel-roof workshop share a single mapped outline.
function workshop(s){
 const wall=0xf2d4bf,stone=0xd1aa95,cream=0xf6e8db,steel=0x54717d;
 const h=17.8,w=146.1;
 for(let j of [-1,1]){
  s.block(j*40.03,33.54,66.12,18.51,-2.62,h+2.62,4,wall,0xc4bdb3,8);
  s.block(j*64.45,-8.79,17.11,66.26,-2.54,h+2.54,4,wall,0xbdb5ae,8);
  for(let m of [-1,1]){
   for(let i=0;i<12;i++){
    let z=22.86-i*5.76;
    s.box(j*64.45+m*8.67,h*.49,z,.83,h+.48,1.04,stone)
   }
   for(let i=0;i<11;i++){
    let x=j*(9+i*6.17);
    s.box(x,h*.49,33.56+m*9.2,1.54,h+.48,1.43,stone)
   }
  }
  for(let i=0;i<5;i++){
   const y=4.45*i;
   s.box(j*40.04,y,42.96,66.57,.29,.7,cream);
   s.box(j*73.13,y,-8.87,.55,.28,66.81,cream)
  }
  s.box(j*64.45,h+.22,-8.82,17.71,.43,67,0xd5d4cb);
  for(let m of [-26,5,31]){
   s.box(j*65.5,h+.61,m,6.54,.8,4.32,xTin);
   for(let z of [-1.03,1.03])s.box(j*65.5,h+1.12,m+z,5.06,.32,1.29,0x8b9695)
  }
 }
 s.block(0,33.62,14.7,18.4,6.5,11.32,2,0xe2efef,xTin,2);
 s.box(0,6.57,33.42,14.8,.5,19.33,cream);
 for(let i=-2;i<=2;i++)s.box(i*3.4,12.45,43.42,.36,11.69,1.06,cream);
 for(let j of [-1,1]){
  s.post(j*6.79,3.02,42.31,.42,7.4,cream);
  s.post(j*6.79,3.02,25.14,.42,7.4,cream);
  s.box(j*7.87,8.81,42.97,1.26,18.55,2.88,cream);
  s.box(j*7.28,18.39,33.39,.86,.73,22.16,pearl);
  lobby(s,j*19.71,42.99,-.48,10.83,4,0xe4dbcc,xSlate,4.68)
 }
 s.box(0,6.69,44.7,18.3,.53,5.51,cream);
 s.box(0,7.83,44.39,16.16,2.28,.51,0x8a4740);
 s.sign('工程训练中心',0,7.84,44.7,14.39,2.27);
 s.box(0,18.28,43.91,16.1,.51,1.06,cream);
 // Barrel vault, separate skylights, eaves and clerestory bands.
 const H=10.38,W=111.7,R=17.52,Z=-22.99;
 s.block(0,Z,W,R*2,-2.44,H+2.44,2,0xd9e2e6,0x8c9499,4);
 const top=(z)=>H+5.64*(1-((z-Z)/R)**2);
 const pos=(x,z,o=0)=>s.v(x,top(z)+o,z);
 const cover=(x1,x2,o,col)=>{
  for(let i=0;i<22;i++){
   let z=Z-R+i*2*R/22,v=z+2*R/22;
   s.tops.quad(pos(x1,z,o),pos(x1,v,o),pos(x2,v,o),pos(x2,z,o),col,1,1,s.i)
  }
 };
 cover(-W/2,W/2,0,0xd5d9d6);
 for(let i=0;i<11;i++){
  const x=(i-5)*10;
  cover(x-1.13,x+1.13,.045,0x81a4b4);
  for(let j of [-1,1])cover(x+j*1.1-.075,x+j*1.1+.075,.121,steel);
  for(let j of [-1,1])s.box(x,4.98,Z+j*(R+.1),.77,11.52,1.04,0xb4bcc1)
 }
 for(let i=0;i<9;i++){
  let z=Z-R+i*R/4;
  s.box(0,top(z)+.111,z,W+.33,.15,.14,0xb6c2c3)
 }
 const ring=[[-W/2,Z-R],[W/2,Z-R],[W/2,Z+R],[-W/2,Z+R]].map(t=>s.pt(...t));
 addShape(ring,s.base+H-.07,s.base+H+5.87,(x,z)=>s.base+top((z-s.z)*s.c-(x-s.x)*s.s)+.12);
 for(let a of [-1,1]){
  s.box(0,H+.07,Z+a*R,W,.57,.87,pearl);
  s.box(0,5.18,Z+a*R,W,.79,1.08,steel);
  s.box(a*37.4,3.8,Z+R+.62,14.04,.5,2.6,0x9c9c91);
  lobby(s,a*37.4,Z+R+.52,-.38,10.3,4);
  for(let k=0;k<6;k++){
   let x=a*(9.16+k*7.94),z=9.64;
   const y=height(...s.pt(x,z))-s.base;
   planter(s,x,y,z,6.79,5.18,.39,0xbfb7a5,0x629049,61);
   planted.push([...s.pt(x,z),69+k%3*5,1])
  }
 }
}
function workshopApron(x,z){
 if(D.k!=='xdu'||x<311||x>390||z< -215||z> -168)return false;
 let u=(x-372.8)*.88375+(z+242.4)*.46797,v=(z+242.4)*.88375-(x-372.8)*.46797;
 return Math.abs(u)<27&&v>=42&&v<61.1
}
function courseGround(c){
 for(let [x,z,a,w,d,reach] of [[372.8,-242.4,.487,144,85,18],[531.2,-147,.485,125,106,8]]){
  c.save();c.translate(x,z);c.rotate(a);
  c.fillStyle='#cac5b5';c.fillRect(-w/2,-d/2,w,d);
  if(reach===18){
   c.fillRect(-30,41,60,22);
   for(let i=-3;i<=3;i++)road(c,[[i*3,20],[i*3,62]],.57,'#b4a68f')
  }else{
   c.fillRect(-84,-.1,26,32);
   c.fillRect(-16,52,18,21);
   for(let i=-2;i<=2;i++)road(c,[[-82.6,14.5+i*2],[-63,14.5+i*2]],.41,'#988e7f')
  }
  c.restore()
 }
 c.save();c.translate(297.3,180);c.rotate(.498);c.fillStyle='#cbc6b4';c.fillRect(-32,-9,20,18);c.restore()
}
