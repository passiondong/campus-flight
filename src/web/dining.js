'use strict';
const canteens={
 159348964:[PI+.468,68.02,67.38,0],
 159349045:[.468,105.18,49.58,1],
 291096994:[.495,57.2,95.93,2]
};
function diningForecourt(c){
 for(let b of D.b)if(canteens[b.id]){
  let [a,w,d,k]=canteens[b.id],reach=[20,24,21][k],width=[39,47,46][k];
  c.save();c.translate(b.x,b.z);c.rotate(a);c.translate(0,d/2);
  c.fillStyle='#d5cdbc';
  c.fillRect(-width/2,-1,width,reach+1);
  for(let j=-3;j<=3;j++)road(c,[[j*4,-1],[j*4,reach]],.46,'#af9e8e');
  for(let j=1;j<5;j++)road(c,[[-width/2,j*3.78],[width/2,j*3.78]],.28,'#b5ada3');
  c.restore()
 }
}
function haitangRoof(s,w,d){
 const z=d*.5;
 s.block(-21,z-.84,8.9,5.41,-1.64,15.8,3,pearl,stone,8);
 s.box(-21.03,7.31,z+1.94,5.44,14.37,.47,pearl);
 for(let j=0;j<4;j++)s.sign('海棠餐厅'[j],-21.1,12.1-j*1.66,z+2.26,10.43,1.87,'#46382f');
 for(let x of [-15,-6,6,16,24])s.box(x,6.41,z+1.12,1.24,13.11,2.01,pearl);
 s.box(3.81,12.89,z+1.06,45.92,1.11,1.92,pearl);
 s.box(2,13.26,0,14,2.56,38,0xb98769);
 for(let j of [-1,1]){
  let x=j*16.74;
  const pos=(t,Z)=>s.v(x+9.74*t,12.17+1.68*(1-t*t),Z);
  for(let i=0;i<14;i++){
   let a=i/7-1,b=(i+1)/7-1;
   s.tops.quad(pos(a,-44),pos(a,44),pos(b,44),pos(b,-44),0xddd7c6,1,1,s.i);
   for(let v of [-44,44])s.tops.quad(pos(a,v),pos(b,v),s.v(x+9.74*b,11.83,v),s.v(x+9.74*a,11.83,v),0xaaa79d,1,1,s.i)
  }
  s.box(x,12.34,0,17.85,.76,86,stone)
 }
}
function canteen(s,w,d,k){
 const h=s.b.h,front=d*.5,roof=0xb5b2ab,grey=0xb5b8b8,trim=k===2?0xe9dfc9:0xd0d1ce,metal=0x3e555f;
 const walls=[0xdde0df,0xf2e9d5,0xd19d7f],tint=walls[k],body=k===2?11.96:h-.67,H=k===0?5.47:k===1?4.78:3.78;
 const wall=k===2?3:8;
 s.block(0,-3.43,w,d-6.86,-2.45,body+2.45,3,tint,roof,wall);
 s.block(0,front-3.98,w-.95,5.89,-2.06,body+2.06,3,0xffffff,roof,2);
 for(let side of [-1,1]){
  s.block(side*(w*.25+5.77),front-3.42,w*.5-11.61,6.82,-2.2,body+2.2,3,tint,roof,wall);
  for(let j=0;j<3;j++)s.box(side*w*.5,body*(j+1)/3-.27,-.47,.83,.59,d-.28,trim);
  for(let z=-front+2;z<front;z+=7.66)s.box(side*(w*.5+.05),body/2,z,.84,body+.28,.56,k===2?0xc0b49b:grey);
  for(let i=0;i<=4;i++)s.box(side*(11.4+i*(w/2-11.6)/4),body/2,front,.86,body+.3,.89,trim)
 }
 const g=height(...s.pt(0,front+3.54))-s.base;
 deckSlab(s,0,front+1.41,20.14,5.19,g+.63,1.37,0xb6b3a9);
 s.stairs(0,front+4.15,20.12,g+.63,4,.39);
 lobby(s,0,front-.69,g+.63,14.56,6,metal,0x29424f,H-.58-g);
 s.box(0,H+.12,front+1.5,20.05,.51,5.24,metal);
 for(let j=-4;j<=4;j++)s.box(j*2.36,H+.45,front+1.99,.17,.36,5.83,0x8e9598);
 for(let u of [-9.56,9.56])s.post(u,H/2+g,front+3.47,.23,H+.41,0x7e8082);
 if(k!==2){
  s.box(0,H+1.63,front+1.29,14.77,2.79,.67,k===0?0x863e35:0xe5e2d4);
  s.sign(s.b.n,0,H+1.68,front+1.68,16.2,2.59,k===0?'#f8e8bc':'#544b43')
 }
 if(k===0){
  // Dingxiang. Grey grid of deep reveals around the two upper floors.
  for(let j of [-1,1]){
   let x=j*22.6;
   s.block(x,front-.22,21.53,1.28,5.19,11,2,0xd5e2e6,grey,2);
   for(let i=-2;i<=2;i++)s.box(x+4.11*i,11.02,front+.56,.73,12.3,1.12,0xa3a2a0);
   s.box(x,10.84,front+.43,22.27,1.18,1.28,0xaba9a6)
  }
  s.box(0,16.79,front+.55,w+.83,1.52,1.84,0xbab9b6);
  for(let j=0;j<9;j++){
   let x=-27+6.69*j;
   s.box(x,h+.92,-3.44,3.22,1.63,6.4,xTin);
   s.post(x,h+1.87,-3.46,1.31,.28,metal)
  }
  s.box(0,18.11,-front+6.21,57,1.2,5.21,grey)
 }else if(k===1){
  // Zhuyuan. White end walls and the steel-clad projecting portal.
  for(let j of [-1,1]){
   let a=j*15.38;
   s.box(a,8.39,front+1.13,7.07,17.07,2.5,0xf1ecde);
   for(let f of [-1,1])for(let y of [5.68,10.8])s.box(a+f,1.8+y,front+2.42,.75,2.73,.16,metal);
   s.box(j*19.67,8.38,front+1.32,1.88,17.31,3.76,0x9ea5af);
   s.box(j*19.13,17.11,0,1.72,.72,d+4,grey);
   for(let m=0;m<12;m++)s.box(j*19.71,.5+m*1.4,front+3.21,2.04,.055,.11,0x64696d)
  }
  s.box(0,15.88,front+1.68,42.16,2.54,3.59,0x9da2a8);
  for(let i=-12;i<=12;i++)s.box(i*1.61,15.96,front+3.5,.035,2.43,.08,0x73787e);
  s.box(1.39,17.57,-1.5,25.04,.82,31.62,0x93aab3);
  for(let j=-6;j<=6;j++)s.box(j*1.81,18.04,-1.51,.15,.28,31.76,pearl);
  for(let j=-3;j<=3;j++)s.box(1.32,18.06,-1.5+j*4.22,25.27,.22,.24,pearl)
 }else haitangRoof(s,w,d);
 for(let j of [-1,1]){
  planter(s,j*14.1,g,front+4.65,6.45,2.76,.49,0xaca292,0x66934f,36);
  for(let i=0;i<2;i++){
   let y=height(...s.pt(16*j,front+10.62+i*6.41))-s.base;
   s.post(j*16,y+.05,front+10.62+i*6.41,1.33,.31,0xa09886);
   planted.push([...s.pt(j*16,front+10.62+i*6.41),76,1])
  }
 }
}
