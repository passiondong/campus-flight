'use strict';
function createTower(s){
 const ps=s.b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
 const white=0xf0f0e9,steel=0xb2c2c6,slate=0x617c82;
 // The mapped outline includes the low podium and its curved edge.
 s.mass(ps,-5,17.35,3,0xe2eff3,0xadb9b7,2);
 s.belt(ps,ps,11.6,12.8,white);
 s.block(-9,-5,65,27,12.32,53.3,13,0xfafbfc,0xa1aba8,2);
 s.block(3,11.4,38.8,12,12.32,37,9,0xdfedee,0xa4aeaa,2);
 s.block(-37,1,11.6,22,12.32,53.3,12,0xe0eaf2,0xafb8b6,2);
 for(let j=0;j<14;j++){
  let y=12.3+j*4.1;
  for(let a of [-1,1]){
   s.box(-9,y,-5+a*13.87,65.6,.53,1.45,white);
   s.box(-9,y-.51,-5+a*13.79,65.5,.13,1.29,steel)
  }
  if(j<=9){
   s.box(3,y,18.02,39,.65,1.76,white);s.box(3,y-.49,17.97,39,.14,1.34,steel);
   s.box(22.94,y,11,1.56,.52,14,white)
  }
 }
 for(let j=0;j<17;j++){
  let x=-41+j*4;
  s.box(x,38.9,-18.84,.34,53.55,.55,steel);
  if(j<6||j>15)s.box(x,38.9,8.95,.38,53.55,.57,steel)
 }
 s.box(-25.4,39,9.3,6.5,52,.7,0x477057);
 for(let j=0;j<10;j++)s.box(-28+j*.58,39,9.61,.41,52,.44,[0x54864b,0x6c8e51,0x46714b][j%3]);
 s.box(-13.9,66.55,-4,47.7,2.2,21,0x8f9c9b);
 for(let x of [-34,-17,0])solarRoof(s,x,-5,67.77,15.6,15.56,11,8);
 for(let j=0;j<5;j++){
  let y=13.1+j*12.6;
  s.box(29,y,-.9,12.8,.56,22.6,white);
  let rise=j===4?1.73:12.6;
  for(let x of [24,33.8])for(let z of [-10.2,8.1])s.box(x,y+rise/2,z,.62,rise,.63,steel);
  s.box(34.77,y+1.24,0,.2,.19,21,white);
  s.box(34.49,y+.49,0,.96,.57,21,stone);
  for(let i=0;i<5;i++)s.box(34.49,y+1.1,-8+i*3.7,.99,1.13,2.99,0x608444);
  s.box(29.4,y+1.07,10,10,.25,.13,steel)
 }
 for(let j=0;j<7;j++)s.box(21.3+j*2.7,65.2,-.5,.27,.55,25.7,white);
 for(let j=0;j<10;j++)s.box(29.45,65.5,-12.7+j*2.7,16.6,.28,.25,white);
 for(let i=0;i<9;i++)s.box(-40+i*7.1,69.35,-18.8,.32,7.85,.32,white);
 for(let i=0;i<4;i++)s.box(-11.7,66.1+i*2.26,-18.76,57.1,.3,.32,white);
 s.box(2.2,48.19,18.65,25.2,2.78,.48,white);s.sign('C R E A T E',2.2,48.23,18.95,19,3.1,'#a13936');
 for(let j=0;j<12;j++)s.box(-38+j*5.74,4.3,-22.75,.61,16.15,.61,white)
}
function gardenTerraces(s,step){
 let ps=s.b.p[0].map(([x,z])=>[x-s.x,z-s.z]);
 const white=0xe8e7df,roof=0x7d9e55,h=s.b.h;
 const scale=(ring,k,dx=0,dz=0)=>ring.map(([x,z])=>[x*k+dx,z*k+dz]);
 let base=scale(ps,.967);
 // Long white edges frame recessed glass floors and a planted upper terrace.
 s.mass(base,-6,h+5.9,s.b.l,0xf1f9f7,roof,2);
 for(let level=1;level<=s.b.l;level++){
  let y=h*level/s.b.l,edge=scale(ps,1-(level%2)*.007);
  s.belt(base,edge,y-.61,y-.61,0x9eafa9);
  s.belt(edge,edge,y-.61,y+.15,white);
  s.belt(base,edge,y+.15,y+.15,level===s.b.l?0xd7d4c8:0xd7dcd1);
  if(level<s.b.l)s.belt(edge,edge,y+.13,y+.39,0xb1c5bf)
 }
 const top=scale(ps,.92);
 s.cap(top,h+.17,step?0x8ca15d:0x76994d);
 s.belt(scale(ps,.967),top,h+.16,h+.17,0xc0bda7);
 for(let i=0;i<ps.length;i++){
  let p=ps[i],q=ps[(i+1)%ps.length],a=s.pt(...p),b=s.pt(...q);
  const L=Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(L<2)continue;
  if(!step||Math.min(p[1],q[1])>-40||Math.max(p[0],q[0])< -21)s.f.bar(a,b,s.base+h+.49,.28,.29,white);
  const n=Math.max(1,Math.ceil(L/7.8));
  for(let j=0;j<n;j++){
   const x=lerp(p[0],q[0],j/n),z=lerp(p[1],q[1],j/n);
   s.post(x*.993,h*.5-2,z*.993,.186,h+4,white)
  }
 }
 if(step){
  const pool=D.areas.find(a=>a[4]==='UTown Pool');
  let shape=pool[1][0].map(([x,z])=>[x-s.x,z-s.z]);
  s.box(-14.6,h-.08,-58.4,22.6,.8,36.37,0xd2cebd,-.057);
  const shell=shrink(shape,1.093,-10,-59);
  s.mass(shell,h-1.18,1.54,0,0xf1eeea,0xeae4d4);
  for(let k=0;k<5;k++){
   let z=-48-k*5.85;
   s.post(-22.7,h+1.48,z,.06,2.38,iron);
   s.band(-22.7,z,1.57,.16,h+2.5,h+3.1,k%2?0xf6f4e7:0x86d3ce,12)
  }
  for(let j=0;j<6;j++){
   let z=-42.9-j*6.62;
   s.box(-5.9,h*.5-2.31,z,.39,h+3.85,.48,white)
  }
  s.cap(shape,h+.385,0x399fb8);
  for(let i=0;i<shape.length;i++){
   let a=s.pt(...shape[i]),b=s.pt(...shape[(i+1)%shape.length]);
   s.f.bar(a,b,s.base+h+.47,.52,.26,white)
  }
  for(let i=0;i<6;i++){
   let z=-42.8-i*5.77;
   s.box(-19.96,h+.62,z,2,.45,1.1,white,.16);s.post(-21.2,h+1.5,z,.053,2.2,stone)
  }
  s.block(-15,-12,30,16,h+.16,1.58,0,0xbdbfba,0xc4c7c5);
  solarRoof(s,-15,-12,h+1.78,28,14,18,8);
  s.block(-52,-54,29,20,h,2.1,0,0xc6c7b9,0xcdd6c7);
  s.box(11.2,h+1.65,17,33,2.9,14,0xa6b8b9,.59);
  for(let i=0;i<12;i++)s.box(-1.9+i*2.31,h+3.17,8.35+i*1.54,.35,.18,14.2,white,.59);
  s.box(34,h+.66,43,15,1.08,28,0x9ba87c,.58)
 }else{
  s.block(-5,-5,27,33,h+.12,2.55,1,0xe8f3f2,roof,2);
  s.box(-4,h+2.73,-5,27.4,.42,33.4,0xc0c4b8);
  s.box(-4,h+3,-5,25.75,.22,31.7,0x81a856);
  for(let j=0;j<10;j++)s.box(-15+j*2.5,h+3.16,-8,.31,.21,11.4,0x9cba6f);
  s.box(-4,4,51,35,.44,9.2,white,.18);
  s.sign('EDUCATION RESOURCE CENTRE',-2,6.62,52.3,24.7,2.35)
 }
}
function townLandscaping(){
 const field=D.areas.find(a=>a[4]==='Town Green');
 if(!field)return;
 const line=field[1][0];
 let avenue=segments([...line,line[0]]);
 for(let j=0;j<avenue.length;j+=11.7){
  let [x,z]=avenue.at(j);let u=x*.962-267*.038,v=z*.962-767*.038;
  if(inside(u,v,field[1])&&Math.hypot(u+267,v+767)>24)planted.push([u,v,57+(j*9)%44,j%37<6?2:1])
 }
 for(let j=0;j<7;j++)planted.push([-306+j*9.2,-810.9+(j%3)*1.65,75+(j*17)%32,1])
}

