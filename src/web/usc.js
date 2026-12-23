'use strict';
// NUS University Sports Centre. The pool level is cut into the hillside,
// with a through concourse overlooking the lanes and a hall above.
function universitySports(s){
 uscPools(s);
 const white=0xe5e7e6,wall=0xc7c5c0,frame=0x344046,mid=0x839196,orange=0xd86a34;
 const roof=0x9fa9ae,glass=0x385361,amber=0xe7a325;
 walkPlate(s,rectangle(12.58,-.5,38.8,65.9),6.62,7.32,wall,wall,white);
 s.block(12.65,-.5,38.45,65.57,7.32,2.01,0,0x9b9281,0);
 s.block(12.65,-.5,38.51,65.5,9.33,7.52,2,0xf0f5fa,white,2);
 s.block(12.65,-.5,38.6,65.61,16.85,2.85,0,0xb1b9b8,white);
 for(let j=0;j<12;j++){
  let z=-32.07+5.76*j;
  s.box(32.04,13.57,z,.56,12.31,.25,white);
  s.box(-6.71,13.44,z,.41,11.82,.41,white);
  s.box(32.55,12.82,z,.64,6.83,.16,j%2?orange:0xd9794e)
 }
 for(let t of [1,-1]){
  const wallZ=t*33.15-.5;
  for(let i=0;i<12;i++){
   s.box(12.63-18.7+i*3.4,13.39,wallZ,.24,12.24,.9,white)
  }
  for(let j=0;j<8;j++){
   s.box(12.61,10.13+j*.81,wallZ,38.43,.16,.96,0x7c8c8f)
  }
  const a=12.61+t*20.34;
  const p=(X,Y,Z)=>s.v(X,Y,Z);
  s.tops.quad(p(12.61,22.36,-34.13),p(a,19.73,-34.13),p(a,19.73,33.21),p(12.61,22.36,33.21),roof,1,1,s.i);
  s.tops.tri(p(12.61,22.36,wallZ),p(a,19.68,wallZ),p(12.61-t*20.34,19.68,wallZ),mid,undefined,s.i);
  for(let j=0;j<17;j++){
   let z=-33.73+j*4.13;
   brace(s,[a,19.76,z],[12.61,22.42,z],.07,white,4);
   s.box(a+t*.08,19.44,z,.52,.54,4.2,mid)
  }
 }
 recordPrism(s,rectangle(12.65,-.5,39.7,66.91),19.7,21.59);
 s.box(12.6,22.32,-.45,.49,.36,67.18,mid);
 // The taller service spine also acts as the high chord of the louvre wall.
 s.block(-7.47,-1,3.44,66.15,6.9,18.54,0,white,wall);
 for(let i=0;i<9;i++)s.box(-9.25,23.01,-28+i*7.51,.21,2.04,5.63,mid);
 s.block(-9.16,-34.26,4.38,9.82,-5.93,32.52,0,0xa7a6a2,0x929b9a);
 s.block(-17.83,1.29,9.2,65.96,-5.24,7.09,0,wall,0xe8e1d6);
 // Poolside spectators' gallery, its low steps, and the open central walk.
 deckSlab(s,-8.61,-5.11,9.68,53.42,.32,.41,0xe2d8bf);
 balustrade(s,[[-3.79,-31.56],[-3.79,21.48]],.32,1.12,frame,true);
 s.box(-10.99,-2.49,-1.89,3.71,5.25,59.21,wall);
 for(let i=0;i<4;i++){
  const y=.32+.38*(i+1);
  deckSlab(s,-11.42-i*.56,-3.33,.57,53.24,y,y-.27,wall);
  for(let j=0;j<4;j++)s.box(-11.16-i*.56,y-.082,-23.2+13.28*j,.056,.15,11.21,amber)
 }
 deckSlab(s,-8.53,27.72,9.75,13.05,1.84,.5,white);
 s.box(-8.16,-1.72,24.39,9.1,6.34,5.68,wall);
 balustrade(s,[[-3.72,21.54],[-3.72,34.08],[-13.04,34.08]],1.84,1.08,mid,true);
 s.block(-20.79,21.98,13.73,19.81,-3.72,10.25,1,0xdce7e8,frame,2);
 s.box(-20.91,6.73,21.91,14.71,.36,20.34,frame);
 for(let z of [14.83,20.75,26.62])planter(s,-28.21,1.34,z,1.24,5.21,.64,wall,0x43763a,18);
 // Convex facade. Each metal blade projects beyond the ribs and is angled
 // against the afternoon sun. A gap below admits light from the west.
 const ribs=13,n=22;
 const pt=(i,j,u=0)=>[-24.1+7.81*(j/n)**1.62+u,5.43+20.04*j/n,-9.12+i*3.19];
 for(let i=0;i<=ribs;i++){
  const z=pt(i,0)[2];
  for(let j=0;j<n;j++){
   brace(s,pt(i,j,-.73),pt(i,j+1,-.73),.205,frame,6);
   if(i===ribs)continue;
   let color=[0xbf482a,0xcf5233,0xb74c2b,0xd56137][j%4];
   s.tops.quad(s.v(...pt(i,j,-.67)),s.v(...pt(i+1,j,-.67)),s.v(...pt(i+1,j+.79,.3)),s.v(...pt(i,j+.79,.3)),color,1,1,s.i);
   if(j%3===0)recordPrism(s,rectangle(pt(i,j)[0]+.14,z+1.59,1.26,3.24),pt(i,j)[1],pt(i,j)[1]+2.69)
  }
  brace(s,pt(i,n,-.62),[-8.71,25.42,z],.17,frame);
  if(i<ribs){
   s.box(-12.53,25.53,z+1.59,7.76,.17,3.19,i%3?0xb4bcbb:0xd1dbdd);
   if(i%3===0){
    brace(s,pt(i+1,14,.57),[-8.91,6.97,z+1.59],.118,mid);
    brace(s,pt(i+1,6,.57),[-8.91,25.11,z+1.59],.118,mid)
   }
  }
 }
 s.box(-9.33,9.33,-.22,.54,2.04,56.04,amber);
 // West entry overhang and offset approach, separate from the pool deck.
 const W=setAxis(s,-28.09,0,PI/2);
 walkPlate(W,[[-42.73,-14.28],[-32.12,-5.45],[-24.23,1.12],[4.97,1.12],[6,-14.28]],1.32,1.84,wall,white,wall);
 W.stairs(-15.3,1.2,9.11,1.84,14,.28);
 W.block(-12.8,-10.09,21.29,6.34,1.84,5.01,1,0xbad3d4,mid,2);
 lobby(W,-16.4,-6.89,1.84,8.46,4,frame,glass,4.73);
 W.belt(rectangle(-9.3,-.74,3.21,2.03),rectangle(-9.3,-.74,8.46,3.31),1.84,6.75,mid);
 recordPrism(W,rectangle(-9.3,-.74,5.1,2.21),1.84,6.76);
 walkPlate(W,[[-23.94,.85],[-6.41,.85],[-6.41,-16.83],[-52.24,-16.83],[-43.9,-4.64],[-24,-4.64]],6.73,7.31,frame,wall,0xc59862);
 W.block(-15.24,-1.79,17.63,5.38,7.31,8.57,0,0xa3a29f,frame);
 for(let i=0;i<9;i++)W.box(-15.19,7.93+i*.91,.94,17.73,.044,.054,0x73787b);
 W.sign('UNIVERSITY',-19.15,14.46,1.04,8.02,1.36,'#fff8e9');
 W.sign('SPORTS CENTRE',-17.31,13.33,1.04,11.59,1.32,'#fff8e9');
 W.mass([[-51.94,-16.72],[-43.58,-4.93],[-42.74,-5.17],[-50.81,-16.72]],7.31,8.61,0,0xc9a86d,frame);
 walkPlate(W,[[-24.13,1.16],[-6.12,1.16],[-6.12,-16.86],[-53.16,-16.86],[-44.11,-4.31],[-24.13,-4.31]],15.87,16.41,frame,mid,0xc59965);
 W.block(-28.3,-12.09,21.26,7.26,-4.95,20.86,3,0xd4cebd,wall,5);
 for(let z of [-42,-32.23,-24.9])s.post(-14.25,.73,z,.48,12.17,white);
 s.mass([[-22.97,32],[-8.36,32],[-8.36,42.32],[-22.97,53.05]],-3.42,8.71,1,0xe8e5df,wall,4);
 s.mass([[-23.58,31.99],[-7.84,31.99],[-7.84,42.57],[-23.58,53.55]],5.29,.53,0,frame,wall);
 deckSlab(s,12.74,31.91,32.58,5.19,-2.54,4.11,wall);
 for(let i=0;i<3;i++)s.stairs(4.25+i*10.21,34.67,7.81,-2.54,10,.41);
 for(let z of [-35.91,-25.2,-16.2,-7.5])s.box(-24.13,-1.84,z,.77,6.37,.88,mid);
 for(let t of [39,-50])s.post(-13.97,.44,t,.67,12.96,wall);
 W.mass([[-40.4,-16.35],[-40.24,-15.15],[-27.6,-5.7],[-26.9,-6.75]],-4.85,11.73,0,0xc4b598,mid);
 for(let i=0;i<8;i++)W.box(-37.5+i*1.39,3.11,-12.91+i*1.04,.21,5.32,.25,frame);
}
