'use strict';
// Jiulonghu · stepped lake-front massing. The university's 87 m figure is
// used for the upper edge. The individual setbacks are estimated in plan.
function rectangle(x,z,w,d){
 return [[x-w*.5,z-d*.5],[x+w*.5,z-d*.5],[x+w*.5,z+d*.5],[x-w*.5,z+d*.5]]
}
function griddedMass(s,ps,y,top,n,spacing=2.11,tint=0xe1e8ef,frame=0xe8e8e4){
 const h=top-y,stone=0xd4d4d2;
 s.mass(ps,y,h,n,tint,0x797974,2);
 if(y>1)s.cap(ps,y-.021,stone);
 for(let j=0;j<ps.length;j++){
  let [x,z]=ps[j],[a,b]=ps[(j+1)%ps.length];
  const L=Math.hypot(x-a,z-b),m=Math.round(L/spacing);
  if(L<.3)continue;
  const angle=Math.atan2(b-z,a-x);
  for(let k=0;k<=n;k++){
   let level=lerp(y,top,k/n);
   s.box((x+a)*.5,level,(z+b)*.5,L+.21,k===0||k===n?.57:.36,1.21,frame,angle);
   if(k<n&&k%3===0)s.box((x+a)*.5,level+.87,(z+b)*.5,L,.87,.67,0xb7c1c8,angle)
  }
  for(let i=0;i<m;i++){
   const r=i/m;
   s.box(lerp(x,a,r),(y+top)*.5,lerp(z,b,r),i%3===0?.32:.147,h+.29,1.65,i%3?stone:frame,angle)
  }
 }
}
function terraceBorder(s,x,z,w,d,y,green=true){
 for(let side of [-1,1]){
  s.box(x,y+.28,z+side*(d/2-.38),w,.75,.61,pearl);
  s.box(x+side*(w/2-.38),y+.28,z,.61,.75,d,pearl);
  if(green){
   s.box(x,y+.3,z+side*(d/2-1.59),w-2,.51,1.94,0x727934);
   s.box(x+side*(w/2-1.48),y+.28,z,1.67,.49,d-2.71,0x737c3c)
  }
 }
}
function roofUnit(s,x,z,y,span=2.64){
 let color=0xacb1b0;
 s.box(x,y+.43,z,span,.83,2.28,color);
 s.post(x,y+.9,z,.82,.17,0x697679);
 s.post(x,y+1,z,.34,.14,0x9b9f99)
}
function screenRed(s,x,z,rx,rz,y,h,n=55){
 const color=0xa5503a;
 s.mass(s.ring(x,z,rx-.08,n,rz/rx),y,h,2,0x997776,0x9c9b91,2);
 for(let i=0;i<n;i++){
  let a=tau*i/n,c=Math.cos(a),m=Math.sin(a);
  s.box(x+rx*c,y+h*.5,z+rz*m,.74,h+.34,.48,i%4===0?0x844536:color,Math.atan2(m/rz,c/rx))
 }
}
function humanities(s){
 lakeForecourt(s);
 const stone=0xd4d4cc,iron=0x636e74;
 // The upper eighteen-storey range extends east of the lower wings.
 griddedMass(s,rectangle(27.1,-21.9,68.8,25.6),-.48,76.58,16,2.16);
 griddedMass(s,rectangle(49.1,14.62,24.42,47.11),13.54,63,11,2.15);
 s.block(49.1,14.62,24.4,47.17,-2.55,16.1,3,0xaeb4b7,0x9fa6a2,8);
 s.block(22.95,-1.2,18.11,16.23,-1.78,61.85,14,0xc6d4e0,0x828c8c,2);
 for(let j=0;j<14;j++)s.box(23.17,4.5*j,7.06,18.3,.46,1.11,0xc3c4be);
 terraceBorder(s,49.1,14.62,24.4,47.11,63);
 terraceBorder(s,27.1,-21.9,68.8,25.6,76.58,false);
 s.box(25.42,81.68,-21.91,60.57,10.43,19.23,0x704c40);
 for(let side of [-1,1]){
  for(let i=0;i<56;i++){
   let x=-4.65+i*1.099,t=i/55;
   let rise=.51-Math.cos(t*PI)*.42;
   s.box(x,81.43+rise*.28,-21.91+side*9.79,.5,10.11+rise*.56,1.32,i%4?0x99513d:0xae6245,.16)
  }
  for(let j=0;j<=19;j++)s.box(25.43+side*30.36,81.66,-31.38+j,.96,10.53,.45,0x944b3c,.18)
 }
 s.box(24.7,86.99,-21.78,60.36,.24,19.63,0xbcbcb5);
 s.box(23.27,87.27,-21.73,34.6,.53,11.72,0x898f91);
 for(let i=0;i<8;i++)roofUnit(s,9.45+i*3.94,-21.22,87.51);
 // Three storey bands recede toward the higher south-east volume.
 for(let [x0,x1,h,n] of [[-19,2.18,28.1,3],[2.18,19.54,41.65,6],[19.54,36.93,54.82,9]]){
  let x=(x0+x1)/2,w=x1-x0;
  griddedMass(s,rectangle(x,26.82,w,22.81),13.54,h,n,2.22);
  terraceBorder(s,x,26.82,w,22.81,h);
  for(let j=0;j<2;j++)roofUnit(s,x+3.77,20.21+j*2.6,h)
 }
 screenRed(s,-3.04,29.65,14.71,8.66,-1.61,15.41,72);
 griddedMass(s,[[-19.02,38.18],[-62.33,-10.68],[-40.14,-10.71],[-18.95,15.47]],13.54,28.1,3);
 for(let j of [-1,1]){
  let a=13.18+j*5;
  s.post(a,5.96,33.18,.53,15.3,pearl);
  s.post(-33+j*7.46,5.96,6+j*8.81,.43,15.3,pearl);
  let m=-13.59+j*5.16;
  s.box(m,9.23,43.96,.54,6.78,16.61,iron)
 }
 s.block(-13.74,44.31,9.96,15.91,6.28,6.87,1,0xd1e2e8,0x7c898e,2);
 s.box(-13.74,6.31,44.22,10.39,.43,16.5,pearl);
 // West gallery on a dark plinth over the shore.
 griddedMass(s,rectangle(-34.87,-22.64,55.17,23.43),13.54,40,6);
 terraceBorder(s,-34.87,-22.64,55.17,23.43,40);
 s.block(-53,-22.61,11.83,6.12,39.91,3.24,1,pearl,stone,6);
 s.block(-34.71,-22.69,12.9,23.14,-2.62,16.47,3,0xc9d9e0,xTin,2);
 s.block(-14.64,-22.74,15.25,23.6,-2.62,16.42,2,0xeaf0ed,stone,2);
 s.block(-82,-22.54,39.56,22.18,-2.31,12.38,2,0x74888b,0x555b5d,2);
 griddedMass(s,rectangle(-82.34,-22.27,43.7,24.74),10.14,24.22,3,2.02);
 terraceBorder(s,-82.34,-22.27,43.7,24.74,24.22);
 s.box(-82,24.42,-22.27,29.14,.3,13.77,0xb9d2d6);
 for(let k=-6;k<=6;k++)s.box(-82+2.21*k,24.6,-22.3,.18,.21,14,pearl);
 s.box(-82.61,1.3,-22.34,48.7,1.61,28.32,0x807f79);
 lobby(s,-14.52,-10.73,.4,11.3,5,0xb7bfc0);
 lobby(s,48.7,38.49,.12,13.84,6,0xc1c6c6);
 s.box(48.71,4.71,39.37,16.89,.36,2.14,iron)
}
