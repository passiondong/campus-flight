'use strict';
function xinyuan(s){
 const peach=0xd1ab98,clay=0xae876f,slate=0x626961,white=0xc9cac8,cap=0xcfb9a4;
 const top=22.62;
 // Long laboratory bar, with an elevated central bay looking into the court.
 for(let side of [-1,1]){
  let x=-1.12+side*34.68;
  s.block(x,-42.2,54.89,19.9,-2.52,top+2.52,5,peach,cap,0);
  for(let j=0;j<=5;j++)s.box(x,-.05+4.48*j,-52.26,55,.37,.64,0xd8b79b);
  for(let j=0;j<7;j++)s.box(x+side*(j-3)*8.11,11.4,-52.19,.65,22.54,.68,clay)
 }
 s.block(-1.12,-42.2,14.61,19.96,7.34,top-7.34,3,0xe3edef,xTin,2);
 for(let j of [-1,1]){
  s.box(-1.12,7.31,-42.2+9.72*j,15.12,.47,2.94,pearl);
  s.box(-1.1+6.36*j,3.37,-42.15,.86,7.75,18.84,0xc6bab0)
 }
 s.block(55.38,.68,16.26,83.36,-2.62,top+2.62,5,peach,cap,0);
 s.block(23.67,.38,47.84,15.07,-2.62,top+2.62,5,peach,cap);
 s.block(-46.26,20.18,30.49,56.29,-2.41,top+2.41,5,peach,cap);
 s.block(-19.27,45.34,84.54,15.52,-2.5,top+2.5,5,peach,cap,0);
 s.block(10.73,39.83,52.29,12.33,-2.27,top+2.27,5,0xcda695,cap,0);
 bridgeBay(s,24.27,7.34,34.31,4.69,17.38,7.64);
 for(let y of [8.2,14.7]){
  s.box(12.1,y,-19.88,3.8,.56,25.2,0xb0a397);
  for(let f of [-1,1]){
   s.box(12.1+f*1.79,y+.78,-19.88,.18,.23,25.4,xSlate);
   for(let k=-31;k<=-7;k+=2.84)s.box(12.1+f*1.79,y+.32,k,.14,.98,.16,xSlate)
  }
 }
 // Double-height stone portico on the west edge of the teaching block.
 s.block(-58.5,13.71,6.88,40.78,-2.78,22.22,4,0xc6d7d9,xTin,2);
 for(let j=0;j<=5;j++){
  let z=-7.22+j*8.74;
  s.box(-63.3,10.74,z,4.84,22.79,1.81,white);
  s.box(-65.92,11.06,z,.49,22.07,1.91,0xd4d7d6);
  s.box(-62.6,20.7,z,5.27,3.55,7.9,0xc0c1b9)
 }
 s.box(-64.21,21.13,14.54,4.02,2.38,45.68,white);
 const entry=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+PI/2);
 const floor=height(...entry.pt(14.5,64.31))-s.base+.37;
 lobby(entry,14.5,62.14,floor,5.71,3,0x8a9697,xSlate,4.78-floor);
 deckSlab(entry,14.5,64.33,6.72,5.48,floor,.88,0xbcb4aa);
 entry.stairs(14.5,67.26,6.72,floor,3,.43);
 entry.box(14.5,4.94,65.23,7.31,.45,6.37,0x788688);
 entry.sign('信 远 楼',14.52,6.03,66.27,9.37,1.79,'#f1d1a2');
 for(let i=0;i<19;i++){
  let z=-7.61+i*2.43;
  s.box(-66.24,21.09,z,.085,2.43,.047,0x939698)
 }
 // West entrance: pale, square-cut cladding on deep piers rather
 // than a flat curtain wall. The lintels return into the reveals.
 const {box,panel}=ShaanxiDetail.detail(entry);
 for(let i=0;i<6;i++){
  const x=-7.22+i*8.74;
  box(x,.387,66.185,1.974,.741,.217,0x91897e);
  for(let j=1;j<=12;j++)panel(x,1.617*j,66.201,1.874,.032,0x959493);
  panel(x-.21,10.4,66.205,.031,18.483,0x919494);
  if(i<5){
   box(x+4.37,19.142,63.695,7.27,.313,3.675,0x807f78);
   panel(x+4.37,18.756,62.082,6.761,.617,0x2e3d3f);
   for(let k=0;k<4;k++)box(x+1.573+k*1.86,9.86,62.065,.105,17.811,.162,0x3e484b)
  }
 }
 for(let j of [-1,1]){
  const y=height(...entry.pt(14.5+j*10.406,69.312))-s.base;
  planter(entry,14.5+j*10.406,y,69.312,10.274,1.596,.302,0xb6a891,0x749246,34);
  box(14.5+j*10.406,y+.455,69.33,9.974,.491,1.434,0x658345)
 }
 for(let a of [-1,1]){
  if(a<0)for(let y of [4.75,9.13,13.5,17.88]){
   s.box(-19.37,y,53.29,84.49,.728,.93,0xc1a28b);
   s.box(63.54,y,1.21,.71,.53,81.21,clay)
  }
  s.box(55.52,22.88,1.23+a*33.15,15.64,.44,1.11,pearl)
 }
 for(let x of [-48,-32,-16,0,16])s.box(x,10.84,53.36,1.53,23.56,1.88,0xba9984);
 // The sunlit stair corner projects beyond the classroom wing.
 // Keep the steel skeleton square, visible on both faces.
 const {box:trim,panel:face}=ShaanxiDetail.detail(s);
 s.block(26.663,48.416,8.669,10.462,-1.78,24.54,5,0xe5f1f1,xTin,2);
 for(let i=0;i<=5;i++){
  const y=i*4.481+.327;
  trim(26.683,y,48.739,9.048,.267,10.369,0xc3d1ce);
  trim(26.683,y-.181,53.831,8.911,.124,.327,0x4b6265);
  if(i<5){
   ShaanxiDetail.grille(s,26.661,y+2.27,53.701,8.653,4.332,6,0xa3b5b5);
   for(let j=-3;j<=3;j++)trim(31.046,y+2.261,48.764+j*1.593,.161,4.377,.091,0xa5b6b6);
   for(let j=0;j<3;j++)face(26.668,y+.694+j*.287,53.776,8.566,.061,0xacbfbf)
  }
 }
 trim(26.665,22.953,48.451,9.575,.364,11.42,0x5d6e70);
 for(let f of [-1,1]){
  trim(26.669+4.321*f,11.58,53.734,.193,22.22,.212,0xc4d0ca);
  s.box(26.669+4.948*f,11.143,49.34,1.056,23.114,6.672,0xb38d79)
 }
 // Recessed classroom fronts and pale stone sills.
 for(let j=1;j<=4;j++){
  const y=j*4.379+.38;
  face(-19.161,y-.531,53.157,83.646,.389,0x866e61);
  trim(-19.36,y-.387,53.713,84.517,.121,.361,0xaf9783)
 }
 for(let x=-56;x<=16;x+=8){
  for(let i=1;i<=4;i++){
   const y=2.56+i*4.34;
   face(x,y-.72,53.246,7.429,.07,0x969994);
   for(let j=-2;j<=2;j++)face(x+j*1.451,y-.373,53.222,.042,.664,0x9ea49e)
  }
 }
 for(let j=0;j<6;j++){
  const x=15.446+j*5.35,y=height(...s.pt(x,58.665))-s.base;
  trim(x,y+.188,58.622,5.353,.384,1.469,0x658533);
  for(let m=-3;m<=3;m++)trim(x+m*.757,y+.47+.058*Math.cos(m*17+j),58.62,.818,.379,1.238,m%2?0x90a442:0x829c36)
 }
 let y=height(...s.pt(-6.96,55))-s.base;
 lobby(s,-6.96,53.44,y+.29,11.42,5,xSlate,glass);
 s.box(-6.96,4.21,55.1,14.27,.41,4.23,0x727e80);
 s.box(-6.96,5.38,56.8,9.21,1.86,.34,0x88513c);
 s.sign('信远楼',-6.96,5.4,57.02,8.72,1.92);
 for(let x of [-48,45]){
  s.box(x,23.47,-42.54,7.84,1.38,6.61,0xb6aa9a);
  s.box(x,24.28,-42.4,6.93,.31,5.72,xTin)
 }
 for(let [x,z] of [[-20,21],[-20,11],[-19,-9],[1,17],[15,18],[-42,-18],[38,-17],[37,24]]){
  planted.push([...s.pt(x,z),84,1]);
  planter(s,x,height(...s.pt(x,z))-s.base,z,5.2,5.2,.36,0x9e9382,0x84a842,37)
 }
}
function officeAnnex(s){
 const wall=0xe5be96,trim=0xc99b76,roof=0xc0b7aa;
 s.block(.41,10.84,50.77,17.54,-1.64,17.44,3,wall,roof,8);
 for(let j of [-1,1]){
  const x=j*17.93;
  s.block(x,-11.11,14.89,27.9,-1.6,17.4,3,wall,roof,8);
  s.block(x,18.99,14.28,2.87,-1.55,17.41,3,0xe1eaec,roof,2);
  for(let k=-1;k<=1;k++){
   const u=x+k*5.41;
   s.box(u,10.31,20.57,.87,11.07,2.23,trim);
   s.box(u,2.39,20.11,.37,5.18,.68,xSlate)
  }
  s.box(x,5.06,20.44,15,.45,2.18,trim);
  for(let i=0;i<5;i++)s.box(x+7.28*j,7.82,-21.28+i*5.12,1.11,16.21,.81,trim);
  s.box(x,16.14,-11.82,15.12,.54,.57,pearl)
 }
 for(let x of [-11.92,-5.67,5.67,11.92]){
  s.box(x,7.82,-24.4,1.43,16.78,1.88,trim);
  s.box(x,15.45,-13.17,1.45,1.32,24.4,trim)
 }
 s.box(0,15.49,-24.37,27.67,1.41,1.93,trim);
 for(let i=-3;i<=3;i++)s.box(i*3.3,10.49,20.74,.67,11.74,2,trim);
 s.block(0,19.16,21.84,2.75,-1.46,17.41,3,0xc2d3d7,xTin,2);
 s.box(0,16.06,20.34,52.64,.56,3.55,wall);
 s.box(0,16.06,9.76,25.1,.54,7.62,xTin);
 s.box(0,4.88,22,19.71,.45,4.16,xSlate);
 lobby(s,0,20.69,-.14,13.21,5,xSlate,glass,4.59);
 s.box(0,5.77,22.02,9.11,1.87,.21,0x514b46);
 s.sign('办公辅楼',0,5.8,22.18,11.34,1.81,'#ffebbc')
}
