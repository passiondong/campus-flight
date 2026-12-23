'use strict';
// Plan registered to the same public aerial as the natatorium. Local origin
// is the OSM centroid of the theatre, with an axis 0.04 radians west of north.
const jiaoGrey=0xbec4c5,jiaoWall=0xe4e2dc,jiaoRed=0xa04539,jiaoIron=0x4e666f;
function activityBar(s){
 const top=17.36;
 s.block(-29.04,-37.13,56.12,18.65,-2.19,18.23,4,jiaoWall,0xafa89c,4);
 s.block(20.02,-31.84,41.83,30.1,-2.25,top+2.25,4,0xebe4d6,jiaoGrey,4);
 s.block(42.47,-26.76,4,20.09,-2.25,top+2.27,4,0xeca689,0xa1a6a2,0);
 for(let x of [-53,-21,-5,26,39]){
  s.box(x,8.13,-46.93,1.44,16.52,1.23,jiaoGrey)
 }
 for(let i=0;i<3;i++){
  s.box(-6.13,4+4.02*i,-46.63,98.2,.45,1.71,pearl);
  s.box(44.42,4+4.02*i,-27.58,1.08,.35,20.64,pearl)
 }
 solarRoof(s,-29.25,-42.53,16.29,50.19,5.81,32,4);
 for(let i=0;i<3;i++)solarRoof(s,12.79,-40.36+i*8.61,17.8,32,7.16,20,4);
 s.box(37.66,18.24,-30.14,6.47,1.48,18,0x9eacb3);
 for(let z=-36;z< -21;z+=4){
  s.post(37.72,19.14,z,1.58,.32,jiaoIron)
 }
 const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-PI/2);
 t.x=s.x;t.z=s.z;
 lobby(t,27.53,44.91,.13,10,4);
 t.box(27.49,4.22,46.35,14.16,.64,4.66,jiaoIron);
 t.sign('大学生活动中心',27.5,6.17,45.26,16.23,2.11,'#663422')
}
function roundTheatre(s){
 // Flattened cylinder offset from the main entrance. Long axis follows the
 // diagonal of the oval measured in the vertical photograph.
 const n=72,H=13.47,stretch=.733,steel=0x96a4a9;
 const oval=(r)=>s.ring(0,0,r,n,stretch);
 const pos=(a,r,h)=>s.v(r*Math.cos(a),h,r*stretch*Math.sin(a));
 s.mass(oval(18.87),-1.47,15.07,3,0xeaf4f7,0xb5c1c5,2);
 s.belt(oval(18.98),oval(21.86),4.21,5.16,0xa3b1b6);
 s.belt(oval(21.86),oval(21.99),5.16,12.65,0x8f999b);
 for(let j=0;j<n;j++){
  let a=j*tau/n,b=(j+1)*tau/n;
  let col=(j>=2&&j<=19)?0xc44b35:(j%3===0?0xbac4c4:0xa6b5ba);
  s.tops.quad(pos(a,22.1,5.11),pos(a,22.27,12.76),pos(b,22.27,12.76),pos(b,22.1,5.11),col,1,1,s.i);
  s.tops.quad(pos(a,22.1,5.11),pos(a+.005,22.29,5.17),pos(a+.005,22.4,12.76),pos(a,22.27,12.76),jiaoIron,1,1,s.i);
  if(j%4===0)s.post(19.67*Math.cos(a),2.26,19.67*stretch*Math.sin(a),.31,6.26,0x9ba5a3)
 }
 s.belt(oval(22.27),oval(22.16),12.74,H,pearl);
 s.belt(oval(22.16),oval(20.65),H,H+.14,pearl);
 s.cap(oval(20.67),H-.11,0xe1e4e1);
 s.box(3.61,13.51,1.81,2.35,.25,20.06,0x758e97);
 for(let i=0;i<12;i++)s.box(3.6,13.77,-7.71+i*1.72,2.74,.36,.18,steel);
 for(let j=0;j<7;j++)s.box(-11+j*2.1,13.58,2,1.83,.36,.21,jiaoGrey);
 s.box(0,4.6,14.61,14.25,.39,5.71,steel);
 lobby(s,0,13.76,-.15,9.91,4,0xaab6b8,0x2f5460,4.24);
 s.sign('圆形报告厅',.12,8.31,16.56,14.46,2.13,'#ffe8ac')
}
function auditoriumComplex(s,unit){
 if(unit===2){roundTheatre(s);return}
 s.x=507;s.z=-155.1;
 if(unit===1){activityBar(s);return}
 // West lobby, glazed passage, and long stairs from the open south forecourt.
 const silver=0xced1d0,glassTint=0xd9e8ea,cap=0xb9b6ae;
 s.block(-28.73,-23.45,45.36,11.96,-1.16,15.63,3,jiaoWall,cap,0);
 s.block(-18.04,-12.85,23,9.83,2.84,10.68,2,glassTint,jiaoGrey,2);
 for(let j=-4;j<=4;j++){
  const x=-18+j*2.73;
  s.box(x,8.11,-7.64,.26,10.88,.37,jiaoIron)
 }
 s.box(-18.18,3.29,-8.82,22.4,.64,8.47,jiaoGrey);
 s.box(-18.18,10.39,-7.16,22.7,.53,3.27,silver);
 s.box(-18.47,13.48,-7.85,23.1,.54,2.63,jiaoGrey);
 s.block(-22.11,-13.86,6.1,11.82,2.08,13.35,3,0xd0dbe1,jiaoGrey,2);
 for(let j of [-1,1])for(let i=0;i<7;i++)s.box(-22.11+j*2.97,3.6+i*1.64,-13.79,.74,.19,11.85,pearl);
 // Main hall is rectangular. The ellipsoid is a separate volume to the west.
 s.block(14.52,7.44,40.41,49.6,-2.08,21.86,4,glassTint,0x9eaaae,2);
 s.block(35.15,2.45,6.1,39.86,-2.08,21.28,4,jiaoWall,cap,5);
 for(let side of [-1,1]){
  const x=14.6+side*20.14;
  s.box(x,12.95,6.39,1.84,13.94,43.73,silver);
  s.box(x,12.19,29.96,1.39,15.78,5.38,jiaoGrey);
  for(let j=-6;j<=6;j++){
   let z=5.32+j*3.32;
   s.box(x+side*.94,12.91,z,.42,14.01,.14,0x8f9b9f);
   s.box(x+side*1.36,7.19,z,.85,.66,.78,0xa1aaad)
  }
  for(let i=0;i<=8;i++)s.box(x+side*.96,6.64+1.55*i,5.46,.11,.046,40.88,0x869498);
  s.box(x,20,6.29,2.43,.48,46.37,pearl)
 }
 for(let i=-4;i<=4;i++){
  s.box(14.31+i*4.19,12.39,27.66,.18,15.17,7.7,0x718086);
  s.box(14.31+i*4.19,19.81,28.1,.74,.82,9.29,jiaoGrey)
 }
 s.box(19,11.71,32.48,27.62,12.04,1.57,jiaoRed);
 for(let i=0;i<9;i++)s.box(19,6.2+1.35*i,33.28,27.61,.061,.044,0x763a30);
 for(let x=7.02;x<31.9;x+=2.73)s.box(x,11.67,33.3,.046,12.22,.09,0x8c433b);
 s.box(13.86,18.59,32.51,40.54,2.49,.73,jiaoGrey);
 s.sign('焦 廷 标 馆',18.73,12.36,33.43,24.28,4.73,'#fad18a');
 s.box(20.34,5.91,32.81,29.14,.43,3.41,silver);
 for(let i=0;i<7;i++)s.box(6.78+i*4.03,2.76,32.74,.42,6.53,.45,0x8c9295);
 deckSlab(s,-.92,34.15,10.86,4.37,3.37,4.92,0xc1c2bb);
 const low=s.stairs(-.92,36.47,10.86,3.37,20,.41);
 landingRail(s,-.92,36.47,10.92,3.37,low,20,.41);
 s.box(-.91,7.71,33.94,11.05,.46,4.32,jiaoGrey);
 lobby(s,-.91,32.61,3.38,9.56,4,0x87959a,0x3d5a6d,3.94);
 // Narrow bridge from the auditorium foyer into the oval hall.
 s.block(-17.64,8.79,24.69,7.81,4.58,4.41,1,0xe1ebef,0xa2b8c1,2);
 s.box(-17.89,4.49,8.77,24.98,.41,8.17,0xbec8c3);
 for(let x=-28.3;x< -5.61;x+=2.26){
  s.box(x,9.22,8.77,.14,.45,8.41,pearl);
  for(let side of [-1,1])s.box(x,6.78,8.78+side*3.89,.18,4.29,.39,jiaoIron)
 }
 for(let i=0;i<5;i++)solarRoof(s,13.33,-11.05+i*6.16,20.12,34.15,5.29,21,4);
 s.box(14.16,20.19,28.63,37.81,.78,3.81,0xa1aaae);
 for(let j=0;j<9;j++)s.box(j*4.07-2,20.69,28.76,3.4,.28,3.18,0x737983)
}
