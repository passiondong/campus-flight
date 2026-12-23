'use strict';
// SEU civil engineering and transport. The two office towers share a lower
// east wing. The four-span testing hall has its own mapped footprint.
function civilTowers(s){
 const tan=0xd5c9b6,stone=0xcfc9bd,grey=0x7d888d;
 const north=setAxis(s,-14.23,-53.32),south=setAxis(s,-2.26,44.19);
 for(let [t,w,d,h,n] of [[north,61.65,16.92,65.48,16],[south,78.77,17.89,57.56,14]]){
  studyTower(t,w,d,-1.9,h,n,'civil');
  for(let j of [-1,1]){
   t.box(0,h+.31,j*d*.5,w+1.44,.9,2.31,tan);
   t.box(0,h+1.05,j*(d*.5-.11),w+1.81,.47,2.53,pearl);
   for(let k of [-1,1]){
    let x=k*(w*.5-3.62);
    t.box(x,h*.5,j*(d*.5+.5),5.05,h,1.12,tan);
    t.box(x,h*.5,j*(d*.5+1.13),3.13,h-4.13,.17,0x678492);
    for(let f=0;f<n;f++)t.box(x,h*(f+.2)/n,j*(d*.5+1.38),3.25,.55,.28,stone)
   }
   for(let i=-4;i<=4;i++)t.box(i*4.63,4.32,j*(d*.5+.5),1.5,10.77,1.89,stone)
  }
  t.box(0,8.79,d*.5+.92,w+.93,.89,2.49,tan);
  t.box(0,4.99,d*.5+1.43,17.38,.46,5.28,grey);
  lobby(t,-.89,d*.5+.34,.17,12.38,5,tan,0x536976,4.18)
 }
 const f=setAxis(s,10.42,-4.73,PI/2);
 f.block(0,0,79.92,20.12,-3.28,16.51,3,0xcfd7de,0x989c9d,2);
 for(let j of [-1,1]){
  for(let i=0;i<=20;i++)f.box(-40+i*4,6.51,j*10.13,.7,13.23,1.32,stone);
  for(let k=1;k<=3;k++)f.box(0,4.4*k,j*10.13,80,.59,1.38,tan)
 }
 solarRoof(f,0,.1,13.46,71.2,12.38,33,7);
 lobby(f,6.6,10.59,.19,10,4);
 f.box(6.6,4.06,12.13,13.89,.42,4.31,0x9c9d97);
 for(let i=0;i<3;i++)planter(s,-21.7,height(...s.pt(-21.7,-25+i*15))-s.base,-25+i*15,22,5.5,.46,0xc3bba8,0x699840,44)
}
function trialsHall(s){
 const grey=0xc5c9cc,blue=0x547681,roof=0xe0e2e3;
 const ps=[[-36,-56],[31,-56],[31,56],[-35,56],[-35,19],[-24,19],[-24,-24],[-36,-24]];
 s.mass(ps,-3.51,18.71,3,0xd8deda,0xbebfbe,6);
 for(let i=0;i<4;i++){
  const z=(i-1.5)*28,w=i===0||i===3?66.5:55,x=i===0||i===3?-2.12:3.36;
  s.belt(rectangle(x,z,w+.6,27.84),rectangle(x,z,w-1.83,2.64),15.31,16.73,roof);
  s.box(x,16.68,z,w-1.89,.33,3.52,grey);
  for(let j=-3;j<=3;j++){
   s.box(x+j*6.31,16.94,z,5.74,.21,2.87,0x829da7);
   s.box(x+j*6.31,17.09,z,5.77,.12,.13,0xe5edec)
  }
  for(let j of [-1,1])s.box(x,15.43,z+j*13.91,w+.55,.49,.45,grey);
  s.box(31.13,4.03,z,1.22,8.67,11.71,blue);
  for(let j=0;j<9;j++)s.box(31.82,.53+j*.91,z,.23,.23,11.3,0xb6bfc0);
  s.box(32.54,8.56,z,3.73,.34,13,grey);
 }
 for(let i=-7;i<=7;i++)s.box(31.31,7.34,i*7.92,.95,15.69,.85,grey);
 lobby(s,-8.67,56.36,.03,8,3)
}
function researchGround(c){
 function local(id,a,fn){
  const b=D.b.find(b=>b.id===id);
  c.save();c.translate(b.x,b.z);c.rotate(a);fn();c.restore()
 }
 local(1056927536,-.056,()=>{
  c.fillStyle='#dbd8ce';c.fillRect(31,-20,61,68);
  c.fillRect(-21,57,40,8);
  c.fillStyle='#babfc0';
  for(let k=0;k<9;k++)c.fillRect(38.61+k*6.23,-17,1.51,63);
  c.fillStyle='#84994e';for(let k=0;k<4;k++)c.fillRect(42.25+k*6.21,-3.2,2.83,32.74);
  c.fillRect(67.4,-1.26,8.4,35.5);
  road(c,[[14,47],[51,47],[72,62]],3.6,'#cdcbbd')
 });
 local(1056927537,-.076,()=>{
  c.fillStyle='#dddcd9';c.fillRect(-29,38,58,15.9);c.fillRect(-7,51,14,22);
  c.fillStyle='#96babc';c.fillRect(-27,39.45,17.23,9.1);c.fillRect(9,39.45,16.91,9.1)
 });
 local(549677715,-.055,()=>{
  c.fillStyle='#d3d1c9';c.fillRect(-34,-43,34.3,76.23);
  c.fillStyle='#839858';for(let k=0;k<3;k++)c.fillRect(-33,-28+k*15,22,6)
 })
}
