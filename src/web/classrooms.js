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
 t.block(0,0,w,d,-2.73,h+2.73,n,0xdcdcd4,0xb2b8b5,0);
 for(let face of [-1,1]){
  let dz=d*.5*face;
  for(let j=0;j<=15;j++){
   const px=w*(j/15-.5);
   t.box(px,h*.5,dz,j%5===0?1.46:.87,h+.26,1.51,pale);
   if(j%5===0)t.box(px,h-1.47,dz+face*.61,1.69,1.12,1.28,cream)
  }
  for(let l=1;l<=n;l++)t.box(0,l*h/n,dz,w+.6,.58,1.31,0xbfbeb7);
  t.box(0,h-.18,dz,w+1.96,.57,2.44,white);
  t.box(0,h+.06,dz,w+2.34,.32,2.57,slate)
 }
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
