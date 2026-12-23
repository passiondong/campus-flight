'use strict';
const xSand=0xedc497,xBurnt=0xc88860,xLime=0xf2e3ca,xTin=0x97a4a6,xSlate=0x3e555e;
function bridgeBay(s,x,z1,z2,w,h=20.76,low=7.16){
 const z=(z1+z2)/2,d=z2-z1,n=Math.max(1,Math.round((h-low)/4.26));
 s.block(x,z,w,d,low,h-low,n,0xc4d2d6,0x82a4b4,2);
 s.box(x,low-.04,z,w+.61,.21,d+.14,0xd2d5cd);
 for(let j of [-1,1]){
  for(let i=0;i<=n;i++)s.box(x+j*(w*.5+.16),lerp(low,h,i/n),z,.61,.28,d+.13,xTin);
  for(let k=z1+.32;k<z2;k+=3.65)s.box(x+j*(w*.5+.12),(h+low)*.5,k,.35,h-low,.28,iron)
 }
 for(let i=z1;i<z2;i+=2.88)s.box(x,h+.17,i,w+.71,.33,.11,pearl)
}
function stairScreens(s,x,z,w=10,h=19.26,dir=-1){
 s.block(x,z,w,5.46,.14,h,4,0x99a8ad,0x748183,2);
 for(let i=0,n=Math.round(h/.99);i<=n;i++){
  let y=.48+i*h/n;
  s.box(x,y,z+2.99*dir,w+.93,.24,1.38,xTin);
  for(let j of [-1,1])s.box(x+j*w/2,y,z,.88,.24,6.15,xTin)
 }
 for(let j of [-1,1])s.box(x+j*(w/2-.26),h*.5,z+2.83*dir,.16,h,.2,xSlate)
}
function lectureWing(s,w,letter){
 const d=29.1,h=21.86,side=letter==='F'?1:-1;
 s.block(0,0,w,d,-1.51,h+1.51,5,xSand,0xc7bdac,0);
 s.block(0,0,w+.39,6.64,-1.49,25.1,6,0x9baeb4,0xbacace,2);
 // Recessed classroom bays. The two long fronts have projecting sunshades.
 for(let f of [-1,1]){
  let z=f*14.71,n=Math.round(w/8.5);
  for(let j=0;j<=n;j++){
   let x=-w*.5+w*j/n;
   s.box(x,10.74,z,j%2?.73:1.15,22.5,.66,0xe3b98e)
  }
  for(let i=0;i<5;i++){
   const y=h*(i+1)/5;
   s.box(0,y-.31,z,w+.61,1.1,.78,xSand);
   if(i<4)s.box(0,y-.85,z,w,.095,.91,0xb1866e)
  }
  for(let j of [-1,1]){
   s.box(j*(w/2-2.21),h/2,z,4.43,h,.69,xSand);
   s.box(j*w/2,h*.51,f*9.01,.61,h,11.67,xSand);
   s.box(j*w/2,h*.5,f*3.32,.73,h,.34,xSlate)
  }
  s.box(f*(w/2+.4),3.92,0,3.19,.28,9.51,iron);
  s.sign(letter,2.75*f+f*(w*.5-2.3),18.36,-11.31*f,2.71,3.17,'#704831',f*PI/2);
  for(let j=-4;j<=4;j++)s.box(f*(w*.5+.43),11.96,j*.71,.14,23,.18,xSlate);
  s.box(0,h+.27,f*14.59,w,.67,.35,xLime)
 }
 for(let j of [-1,0,1])stairScreens(s,j*w*.284,-15.76,9.84,18.8);
 for(let j of [-1,1]){
  s.box(0,23.73,j*3.32,w+.78,.33,.64,xSlate);
  s.box(0,22.42,j*3.48,w,.11,.25,iron);
  for(let i=0;i<5;i++){
   let x=(i-2)*w*.2;
   s.box(x,22.51,j*6.25,4.36,1.47,3.57,0xd5d0c3);
   s.post(x,23.25,j*6.25,1.16,.22,iron)
  }
 }
 for(let i=-w/2;i<w/2;i+=3.65)s.box(i,23.87,0,.092,.23,6.29,pearl);
 const x=letter==='A'?32:letter==='F'?-17:-14;
 s.box(x,4.21,16.35,14.6,.58,4.93,xTin);
 lobby(s,x,14.86,0,10.9,4,xLime,xSlate,3.95);
 s.sign(letter+' 楼',x,5.42,15.19,5.47,1.76,'#6f4530');
 bridgeBay(s,x,14.1,letter==='A'?47:letter==='F'?47:44,7.45);
 if(letter==='C')bridgeBay(s,65.6,14.1,47,6.46);
 if(letter==='F')bridgeBay(s,49.6,14.1,46.4,6.48)
}
function bWing(s){
 // The hall row is lifted above the pavement, separated by two courts.
 const wall=0xe4b082,frame=0xd6d6d1,low=-1.91;
 s.block(-.92,6.18,301.26,18.99,low,22.8,5,wall,0xbab3a0);
 for(let j of [-1,1]){
  const z=6.18+j*9.67;
  for(let i=0;i<=5;i++){
   s.box(-.91,i*4.23,z,301.41,.73,1.01,xSand);
   if(i)s.box(-.91,i*4.23-.45,z,301.75,.16,1.19,0xc09d84)
  }
  for(let x=-151.12;x<=150;x+=8.36)s.box(x,10.31,z,.78,21.33,.82,0xe4b18b);
  s.box(-.91,21.42,z,301.61,.58,.56,xLime);
  s.block(j*149.77,5.85,3.74,8.81,low,25.46,6,0xa3bac1,xTin,2)
 }
 s.block(-.93,4.42,296.71,5.08,20.88,2.61,1,0xacc0c6,0xbecacc,2);
 for(let i=-146;i<147;i+=4.17)s.box(i,23.54,4.42,.21,.18,5.27,xLime);
 for(let i=0;i<8;i++){
  let x=-133.8+i*38.33;
  s.block(x,9.54,8.34,12.27,-1.11,24.16,5,0xabc4cc,0x7e8d93,2);
  s.box(x,23.34,9.54,9.36,.52,13,xLime);
  for(let r of [-1,1]){
   s.box(x+r*4.1,11.28,16.08,.62,23,.74,wall);
   let u=x+r*6.97;
   s.box(u,21.83,10.61,4.27,1.81,3.84,0xdddacb);
   s.post(u,22.68,10.64,1.51,.29,0x616868)
  }
 }
 let x1=-57.34,interval=26.61;
 for(let j=0;j<5;j++){
  const x=x1+10.72+interval*j;
  s.block(x,-13.86,21.48,21.26,5.07,14.21,2,0xe4e8e7,0xa4a29e,2);
  for(let f of [-1,1]){
   const u=x+f*10.61;
   s.box(u,12.21,-13.8,.68,14.7,21.74,frame);
   s.box(u-.12*f,1.34,-23.41,.88,7.64,1.07,frame);
   s.box(u-.12*f,1.34,-6.6,.88,7.64,1.07,frame);
   if(j>0&&f<0)bridgeBay(s,u-2.73,-20.1,-5.93,5.46,17.59,6.87)
  }
  s.box(x,5.03,-13.95,21.98,.61,21.91,frame);
  for(let y of [5.74,12.24,19.3])s.box(x,y,-24.8,22.2,1.36,.93,frame);
  for(let z of [-19.5,-13.61,-7.22])s.box(x,19.61,z,21.2,.15,.13,0x727879);
  for(let u of [-5.4,0,5.4])s.box(x+u,19.61,-13.92,.15,.15,20.94,0x7a7b79)
 }
 for(let x of [-100.6,2.43,105.02]){
  lobby(s,x,15.94,0,11.6,4,stone,xSlate,3.88);
  s.box(x,4.25,17.15,15.94,.53,4.51,xTin);
  s.sign('B 楼',x,5.89,16.31,5.28,1.81,'#723d26')
 }
}

