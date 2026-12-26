'use strict';
// A shared survey origin lets the eight mapped Jiulonghu teaching wings
// meet at the same circulation edges. Lower-level openings are inferred.
function greyHip(t,w,d,h,rise,hip=3.8){
 const low=rectangle(0,0,w+1.67,d+1.5),top=rectangle(0,0,w-hip*2,1.24);
 t.belt(low,low,h-.53,h,0xbebdbb);
 t.belt(low,top,h,h+rise,0x576675);
 t.cap(top,h+rise,0x8b959e);
 t.box(0,h+rise+.084,0,w-hip*2+.19,.23,1.32,0x69757e);
 for(let j of [-1,1]){
  for(let f=-Math.floor((w*.5-hip)/4);f<=Math.floor((w*.5-hip)/4);f++)brace(t,[4*f,h+.07,j*(d*.5+.67)],[4*f,h+rise+.031,j*.61],.054,0x89929c,4);
  t.box(0,h+.02,j*(d*.5+.64),w+1.77,.22,.28,0x747f85)
 }
 let p=low.map(q=>t.pt(...q));
 addShape(p,t.base+h-.45,t.base+h+.11);
 for(let j=0;j<3;j++){
  p=rectangle(0,0,w-hip*(j+.5)*.667,d*(1-(j+.04)/3)).map(q=>t.pt(...q));
  addShape(p,t.base+h,t.base+h+rise*(j+1)/3)
 }
}
function hallSpan(t,start,end,width,h,lo=4.23){
 const pale=0xe0dfd9,grey=0xbec1bf;
 const w=end-start,z=(start+end)/2;
 t.block(0,z,width,w,lo,h-lo,Math.max(1,Math.round((h-lo)/4.1)),0xc0d0d8,grey,2);
 t.cap(rectangle(0,z,width,w),lo-.03,pale);
 for(let i=0;i<=3;i++){
  let x=width*.5;
  t.box(0,lerp(lo,h,i/3),z,width+.96,.46,w+.13,pale);
  for(let j of [-1,1])t.box(j*x,(h+lo)*.5,start+i*w/3,.68,h-lo,.46,grey)
 }
 for(let j of [-1,1])for(let dir of [-1,1])t.box(j*(width/2-.47),lo*.32,z+dir*(w/2-2.25),.63,lo*1.59,.87,pale)
}
const teachingSEU={
 299961605:[1,-54.51,77.34,85.91,18.5,-23.93,44.38,68.27,-86.34],
 299961615:[2,61.8,54.38,84.5,22.02,30.2,19.41,43.5,92.21],
 299961622:[3,-54.25,35.19,85.28,18.46,-24.02,.99,26.07,-86.02],
 299961617:[4,61.51,9.9,84.72,19.49,30.43,-23.89,.29,91.85],
 299961591:[5,-54,-7.84,84.37,17.97,-24.1,-41.86,-16.71],
 299961595:[6,61.83,-33.51,85.3,19.44,30.95,-66.47,-43.12,91.85],
 299961592:[7,-54.38,-54.33,84.42,25.34],
 299961586:[8,61.76,-76.3,85.5,20.13]
};
function classroomSEU(s){
 const [i,x,z,w,d,ax,start,end,bx]=teachingSEU[s.b.id],sign=i%2?-1:1;
 s.x=251;s.z=-104;
 const t=setAxis(s,x,z),top=s.b.h-.65,cream=0xddd9ce,pale=0xe5e1da,slate=0x637483;
 const n=s.b.l,white=0xf1eee5,h=top-1.12;
 lectureElevation(t,w,d,h,n,-sign);
 greyHip(t,w+.16,d+.2,h+.13,3.73,4.21);
 for(let side of [-1,1]){
  let front=setAxis(t,w*.5*side,0,-side*PI/2);
  front.box(0,h*.5,.34,d,h+.28,.72,cream);
  front.box(0,h*.49,.73,6.43,h-.31,.32,slate);
  for(let l=0;l<n;l++)front.box(0,h*l/n+.52,.91,6.66,.69,.42,0xb0b1ae);
  for(let j of [-1,1]){
   front.box(j*3.91,h*.5,.76,.86,h+.15,1.13,white);
   front.box(j*1.07,h*.5,.99,.24,h+.15,.45,pale)
  }
  front.box(0,h+.12,.65,10.15,1.15,1.72,pale);
  if(side===-sign){
   front.box(0,4.02,2.31,10.64,.48,5.84,slate);
   front.box(0,5.24,1.89,8.35,2.11,1.09,0x8a4133);
   front.sign('教　'+['一','二','三','四','五','六','七','八'][i-1],0,5.29,2.51,6.73,1.89);
   const y=height(...front.pt(0,2.14))-front.base;
   lobby(front,0,1.12,y+.16,7.88,3,cream,0x3d586b,3.62-y);
   deckSlab(front,0,2.62,11.12,4.03,y+.16,.84,stone)
  }
 }
 if(ax!=null)hallSpan(setAxis(s,ax,0),start,end+.38,5.53,14.93);
 if(bx!=null){
  let col=setAxis(s,bx,(start+end)/2);
  col.block(0,0,12.59,end-start+.55,-2.7,h+2.78,n,0xe1ddd3,0xb3b7ba,4);
  let X=bx+sign*15.9,W=sign<0?23.96:22.57,D0=end-start-3.14;
  const annex=setAxis(s,X,(start+end)/2+.6);
  annex.block(0,0,W,D0,-2.71,15.26,3,0xe4e1d7,slate,0);
  for(let side of [-1,1])for(let j=0;j<6;j++){
   annex.box(side*W*.5,6.2,D0*(j/5-.5),.82,12.67,.79,pale)
  }
  greyHip(annex,W,D0,12.68,3.21,8.62);
  let yard=setAxis(s,bx-sign*30,(start+end)/2);
  for(let j of [-1,1]){
   let v=j*5.68;
   planter(yard,0,height(...yard.pt(0,v))-yard.base-.1,v,22.53,2.54,.41,0xc6b799,0x789444,34);
   for(let k of [-1,1])planted.push([...yard.pt(k*18.15,v),62,1])
  }
 }
 if(i===1){
  t.block(-.11,13.11,59.91,9.12,-2.61,16.34,3,0xe1ded3,0xc0bfb7,4);
  for(let j=-5;j<=5;j++)t.box(j*5.41,6.48,17.76,.87,14.07,.74,cream);
  greyHip(setAxis(t,0,13.19),60.17,8.95,13.8,2.94,4.18);
  t.box(0,4.07,20.91,18.17,.56,7.31,cream);
  lobby(t,0,18.01,.05,10.6,5,stone,0x536776);
  for(let sign of [-1,1])t.box(sign*8.21,1.86,23.49,.84,5.22,.87,white)
 }
 if(i===7){
  const annex=setAxis(s,-108.31,-50.3);
  annex.block(0,0,24.91,17.06,-2.46,15.24,3,cream,slate);
  greyHip(annex,24.91,17.06,12.91,3.52,6.76);
  const cross=setAxis(s,0,-53.72,-PI/2);
  hallSpan(cross,-12.07,28.56,6.19,15.18,5.24)
 }
}

// Reading the Jiulonghu teaching buildings at eye level: the lower storeys
// have paired punched windows, a line of utility vents and a glazed attic.
// The common streetside pavilion is kept clear of the existing through walk.
function lectureElevation(t,w,d,h,n,side){
 const ivory=0xe5e0d5,pale=0xece8db,cream=0xd3cdbd,rail=0x777770,sill=0xb2aea4;
 const trim=(x,y,z,W,H,D,c)=>{const [a,b,f]=t.v(x,y,z);t.f.box(a,b,f,W,H,D,c,-t.angle)};
 const dy=h/n,attic=h-dy,span=w-21.4,bay=span/10;
 t.block(0,0,w,d,-2.78,2.81,0,0xbdb5a8,null);
 t.block(0,0,w,d,.017,h-.017,n,0xe5e6df,0xa4aba9,2);
 for(let face of [-1,1]){
  const z=face*(d/2+.233),wall=(x,y,W,H,c=ivory,D=.566,dz=0)=>trim(x,y,z+face*dz,W,H,D,c);
  for(let q of [-1,1]){
   const X=(span*.5+5.35)*q;
   wall(X,attic/2,10.71,attic,q===side?cream:ivory);
   wall(X,1.505,10.727,3.166,0xaaa494,.576,.05);
   if(side!==q){
    for(let j=1;j<n-1;j++)for(let k=0;k<4;k++)for(let l=0;l<2;l++){
     const x=X+q*(k*.963-3.874),y=dy*(j+.329+.396*l);
     wall(x,y,.479,.745,0x617179,.12,.282);
     wall(x,y+.38,.616,.067,0xbab6ab,.31,.366)
    }
   }
   wall(q*(w/2-.451),h/2,.976,h,pale,.8,.052)
  }
  // Recessed shadow returns provide depth from oblique angles.
  for(let j=0;j<=10;j++){
   const x=(j-5)*bay;
   wall(x,attic*.5,bay*.255,attic,ivory);
   if(j<10)wall(x+bay*.5,attic*.5,bay*.105,attic,pale);
   wall(x,h-dy*.41,.493,dy*.89,cream,.751,.078)
  }
  for(let j=0;j<n-1;j++){
   const y=j*dy;
   wall(0,y+dy*.117,span+.21,dy*.238,j?ivory:0xaaa494);
   wall(0,y+dy*.924,span+.21,dy*.163,ivory);
   wall(0,y+dy*.222,span+.2,.081,0xc5bfb2,.459,-.072);
   wall(0,y+dy*.674,span+.2,.087,0x718083,.172,-.175)
  }
  for(const [y,H,D,c] of [[attic-.41,.169,.814,sill],[attic-.19,.39,.76,pale],
   [attic+.23,.48,.925,cream],[attic+.49,.132,1.072,pale],
   [h-.63,.093,2.06,rail],[h-.344,.55,2.19,cream],[h+.029,.238,2.34,pale]])
   wall(0,y,w+D-.15,H,c,D);
  for(let j=-3;j<=3;j++)wall(j*3.671+side*12.88,h-dy*.404,.171,dy*.7,rail,.064,-.144)
 }
 // A lantern above the stair block has a second hipped roof and open sides.
 const X=side*(w/2-4.057),p=setAxis(t,X,0),H=h+2.176;
 p.box(0,h+.195,0,8.96,3.976,d+.579,ivory);
 for(let q of [-1,1]){
  const B=d*.5*q;
  p.box(0,h*.573,B,8.888,h*.94,1.51,ivory);
  p.box(2.64*side,h*.575,B+.787*q,1.445,h*.828,.139,0x586469);
  for(let r=1;r<n;r++){
   p.box(2.64*side,dy*r+.32,B+.861*q,1.68,.91,.247,cream);
   for(let i=0;i<3;i++)p.box(2.64*side,dy*r+1.12+i*.333,B+.892*q,1.449,.052,.135,0xa1a69f)
  }
 }
 p.box(0,H,0,10.17,.56,d+1.888,cream);
 p.box(0,H+.291,0,10.67,.189,d+2.29,pale);
 p.box(0,H+.496,0,9.131,.273,d+.79,0x73797a);
 for(let q of [-1,1])for(let j=-2;j<=2;j++){
  p.box(q*4.12,H+1.39,j*(d+.02)/4,.411,1.68,.416,ivory);
  if(Math.abs(j)<2)p.box(j*2.071,H+1.39,q*d/2,.403,1.68,.419,ivory)
 }
 p.box(0,H+1.36,0,5.615,1.589,d-4.391,0x737f84);
 p.box(0,H+2.228,0,10.11,.354,d+1.448,pale);
 p.box(0,H+2.504,0,10.282,.262,d+1.661,cream);
 const r=rectangle(0,0,10.449,d+1.918),R=rectangle(0,0,1.319,d-6.142);
 p.belt(r,R,H+2.619,H+4.724,0x485e73);
 p.box(0,H+4.754,0,1.371,.17,d-6.136,0x71828a);
 for(let q of [-1,1])for(let a of [-1,1])
  brace(p,[5.22*q,H+2.682,(d/2+.956)*a],[.66*q,H+4.773,(d/2-3.057)*a],.097,0x83909c,5)
}
