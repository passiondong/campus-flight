'use strict';
// Third floor, above Café on the Ridge. Keep the sightlines from the
// treadmills down the full length of the swimming lanes.
const GuildGym=(()=>{
 const ink=0x212927,metal=0xb7babc,iron=0x3e4346,shadow=0x5c605d,white=0xe9eae7,
  red=0xa31c21,yellow=0xe9862a,aqua=0x92e4d2;
 function treadmill(r,x,y,z,pace,id,name){
  const at=(u,h,d)=>[x+u,y+h,z+d];
  r.box(x,y+.124,z,2.467,.177,.935,iron);
  r.box(x,y+.218,z,2.268,.103,.779,ink);
  if(pace)r.part(id===0?'belt':'beltTwo',x,y+.272,z,2.23,.01,.734,0x303434);
  else for(let j=0;j<14;j++)r.box(...at(-1.041+.158*j,.28,0),.012,.012,.726,0x35383a);
  r.hit(x,y,z,2.443,1.282,.981);
  r.part('stone',...at(.988,.348,0),.493,.252,.937,iron,0,0,.171);
  r.shade(x,y,z,2.424,.89,.715,.519);
  for(let d of [-1,1]){
   const v=d*.428;
   r.box(...at(0,.244,v),2.357,.108,.146,0x6a6e70);
   for(let j=0;j<15;j++)r.box(...at(-1.059+.135*j,.303,v),.017,.016,.127,ink);
   r.beam(at(.697,.271,v),at(.908,1.424,v),.062,metal,'rod');
   r.beam(at(.811,.73,v),at(.247,1.086,v),.043,iron,'rod');
   r.beam(at(.162,1.091,v),at(1.057,1.196,v),.05,ink,'rod');
   r.round(...at(.233,.097,v),.08,.197,0x424343);
   r.beam(at(-.921,.089,v-.049),at(-.921,.089,v+.041),.077,ink,'disc');
   r.box(...at(.79,1.185,v),.349,.156,.168,iron);
   r.round(...at(.782,1.269,v),.061,.027,ink)
  }
  r.part('stone',...at(.957,1.433,0),.181,.519,.834,ink,0,0,-.185);
  r.box(...at(.807,1.396,0),.073,.344,.685,iron);
  r.box(...at(.839,1.581,0),.119,.061,.73,0x393d3e);
  const k=pace?(pace*3.6).toFixed(1)+'   KM/H':'READY';
  r.print.sign(k,...at(.768,1.409,0),.616,.296,-PI/2,'#1d282d',pace?'#8ef1ca':'#829799','RUN   /   03');
  r.beam(at(.641,1.14,-.341),at(.641,1.14,.342),.049,iron,'rod');
  r.round(...at(.644,1.201,0),.058,.08,red);
  if(pace){
   r.npcAt('krg-run'+id,...at(-.239,.28,0),PI/2,id?'hiker':'walker',name,'健身房跑者');
   const p=r.npc.at(-1);
   Object.assign(p,{habit:'jog',pace,greeted:true,style:id?0x307489:0x3b4049});
  }
 }
 function bench(r,x,y,z){
  r.shade(x,y,z,.844,2.01,.735,.411);
  r.hit(x,y,z,.805,.873,2.166);
  for(let d of [-1,1]){
   r.beam([x-.416,y+.112,z+d*.821],[x+.412,y+.112,z+d*.821],.065,metal,'rod');
   r.beam([x,y+.106,z+d*.821],[x,y+.442,z+d*.441],.133,shadow);
   r.box(x+d*.396,y+.071,z+.821,.122,.139,.218,ink);
   r.box(x+d*.396,y+.071,z-.821,.122,.139,.218,ink)
  }
  r.part('fabric',x,y+.506,z+.602,.491,.157,.636,red);
  r.part('fabric',x,y+.75,z-.412,.467,.151,1.309,0xbb2537,0,.369);
  r.beam([x,y+.428,z+.894],[x,y+.389,z-.841],.111,metal);
  r.beam([x,y+.267,z-.704],[x,y+.842,z-.775],.079,metal)
 }
 function weights(r,x,y,z){
  for(let d of [-1,1]){
   r.box(x,y+.688,z+2.543*d,.547,1.376,.104,metal);
   r.box(x,y+.078,z+2.545*d,.988,.153,.169,ink)
  }
  r.hit(x,y,z,.799,1.347,5.024);
  for(let j=0;j<3;j++){
   const h=y+.34+.422*j;
   r.box(x,h,z,.541,.086,5.021,iron);
   for(let i=0;i<9;i++){
    const v=z+(i-4)*.547,a=.159-j*.029+(i%2)*.008;
    r.beam([x-.254,h+a,v],[x+.248,h+a,v],.029,metal,'rod');
    for(let e of [-1,1]){
     r.beam([x+e*.115,h+a,v],[x+e*.227,h+a,v],a,ink,'disc');
     r.beam([x+e*.228,h+a,v],[x+e*.237,h+a,v],a*.519,0x454849,'disc')
    }
   }
  }
  r.shade(x,y,z,.716,5,.743,.498)
 }
 function build(s,r,y){
  for(let j=0;j<6;j++){
   let z=[-8.931,-6.643,-2.551,-.344,1.992,4.274][j];
   const pace=j===1?2.72:j===4?2.555:0;
   treadmill(r,-7.526,y,z,pace,j===1?0:1,j===1?'Ivan':'Jo')
  }
  weights(r,-14.981,y,-7.447);
  for(let z of [-2.215,2.061])bench(r,-13.919,y,z);
  r.print.sign('FITNESS',-15.635,y+2.562,-7.477,4.145,.745,PI/2,'#333633','#f5efdb','STRENGTH  TRAINING');
  r.box(-15.659,y+2.553,-7.467,.134,.817,4.231,ink);
  for(let i=0;i<7;i++){
   const z=-3.746+i*1.381;
   r.box(-15.598,y+1.531,z,.143,2.764,1.374,0x809697);
   r.part('glass',-15.497,y+1.538,z,.024,2.723,1.361,0xe1ffe9);
   r.box(-15.438,y+1.268,z,.112,.064,1.412,metal)
  }
  r.box(-10.523,y+2.19,-10.771,10.553,4.427,.075,0x5b665f);
  for(let i=0;i<3;i++){
   const x=-12.587+i*2.021;
   r.box(x,y+2.442,-10.678,1.444,.882,.106,ink);
   r.print.sign(['CARDIO','02   /   03','STRETCH'][i],x,y+2.444,-10.61,1.364,.796,0,'#24383b',['#b8fcda','#ffdf97','#dde8ed'][i],['08:45','NATIONAL UNIVERSITY','10   MIN'][i])
  }
  for(let i=0;i<3;i++){
   const x=-7.169-i*1.57,z=10.14;
   r.part('fabric',x,y+.021,z,.884,.049,2.441,[0x27868b,0x706f89,0x4a7962][i]);
   r.beam([x-.453,y+.119,z-1.177],[x+.448,y+.119,z-1.177],.081,iron,'disc');
   if(i!==1)r.part('soft',x,y+.348,z+1.347,.36,.36,.36,i?0x3868a0:0x9aadae)
  }
  r.npcAt('krg-stretch',-8.713,y+.051,10.189,-.761,'hiker','Sofia','热身训练');
  Object.assign(r.npc.at(-1),{habit:'warmup',site:true,greeted:true});
  for(let i=0;i<6;i++){
   const x=-6.27-i*.891;
   r.wood(x,y+1.373,17.559,.86,2.705,.639,0xa67c57);
   for(let j=0;j<2;j++){
    r.box(x,y+1.366+j*1.317,17.241,.864,.031,.033,ink);
    r.round(x+.328,y+.775+j*1.299,17.167,.027,.388,ink);
    r.print.sign(String(101+i*2+j),x-.277,y+1.173+j*1.301,17.223,.237,.148,PI,'#303732','#efebd3')
   }
  }
  r.hit(-8.511,y,17.553,5.332,2.739,.626);
  r.box(-6.187,y+.431,14.012,.588,.16,4.364,0x8a674a);
  for(let d of [-1,1])r.box(-6.175,y+.21,14.012+d*1.662,.535,.417,.141,ink);
  r.hit(-6.187,y,14.012,.578,.489,4.346);
  r.action(-6.262,y,14.013,1.55,'在健身房休息',()=>Venues.sit(r.v(-6.21,y+1.262,14.012),s.angle-PI/2));
  r.motion={belt:{value:0},beltTwo:{value:0}};
  r.gymClock=dt=>{
   for(let [tag,rate]of [['belt',2.72],['beltTwo',2.555]]){
    const u=r.motion[tag];u.value=(u.value+dt*rate)%18
   }
  }
 }
 return {build}
})();
