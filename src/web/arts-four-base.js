'use strict';
// Connection added in the game between the street and the accessible
// circulation core. Linear lighting, bumpers and a continuous landing
// help make the entry legible from a car without narrowing the road.
const ArtsFourBase=(()=>{
 const {P,B}=ArtsFour;
 const {shellBox:box}=ArtsLink;
 const white=0xede9d9,ink=0x16395b,coal=0x393d42,grey=0x626465,cream=0xc4bba8,
  gold=0xecba33,orange=0xcc6a35,olive=0x47615d;
 function build(s,r){
  r.floor(37.989,2.125,1.215,14.633,P+.008,.422,cream,'tile');
  // Three short treads between the island and the sloping drop-off.
  // Keep the edge of the carriageway clear of the solid stair foot.
  for(let j=0;j<3;j++){
   const u=38.746+j*.298,h=P-.124-j*.124;
   r.floor(u,.571,.301,2.778,h,.412,j%2?0xc4b9a7:0xbeb9a5,'tile');
   r.box(u+.125,h+.008,.571,.045,.009,2.754,0xe4ca7d)
  }
  for(let i=0;i<22;i++){
   const z=-5.146+(i+.5)*.644;
   r.box(38.521,P-.061,z,.203,.16,.637,Math.abs(z)<1.765?cream:i%2?0xf3f2ea:coal);
   if(Math.abs(z)>1.513)r.box(38.289,P+.027,z,.079,.015,.644,gold)
  }
  for(let j=0;j<5;j++)for(let k=0;k<8;k++){
   r.round(38.017+j*.071,P+.029,-.178+k*.093,.025,.025,0xd9a84b)
  }
  for(let z of [-3.781,4.325,8.093]){
   r.round(38.058,P+.516,z,.085,1.029,coal);
   for(let y of [.69,.891])r.round(38.058,P+y,z,.088,.114,gold);
   r.round(38.058,P+1.037,z,.106,.046,grey);
   r.hit(38.058,P,z,.213,1.083,.209)
  }
  r.box(32.113,P+1.566,1.622,.096,2.809,5.782,0x8a7967);
  for(let j=0;j<32;j++)r.wood(32.189,P+1.568,-1.01+j*.171,.104,2.741,.088,j%3?0xa97241:0x90613a);
  r.box(32.247,P+1.742,1.528,.158,1.236,3.716,ink);
  r.print.sign('AS4',32.346,P+1.749,1.528,3.619,1.179,PI/2,'#183758','#f8f6ed','THE  DECK   /   TAKE  LIFT  TO  2');
  r.lamp(32.326,P+2.451,1.508,.109,.035,3.46,0xffe0a7);
  r.wood(32.669,P+.461,1.546,.691,.092,3.331,0x9c643a);
  for(let k of [-1,1]){
   r.box(32.661,P+.207,1.539+k*1.391,.563,.428,.242,grey);
   r.action(33.146,P,1.541+k*.921,1.144,'坐在接驳区等候',()=>Venues.sit(r.v(32.745,P+1.254,1.54+k*.916),s.angle+PI/2),.217,.08)
  }
  r.hit(32.619,P,1.535,.723,.864,3.362);
  for(let z of [-1.579,4.323,8.526]){
   BizFoyer.plant(r,32.748,P,z,1.413,0x766a57)
  }
  for(let [z,w]of [[-5.89,4.291],[6.152,5.785]]){
   r.wall(37.094,z,.297,w,P,3.868,white);
   r.box(37.258,P+.756,z,.097,1.454,w,0xb5a894);
   r.box(37.295,P+.836,z,.054,.419,w,olive);
   r.box(37.286,P+1.513,z,.094,.079,w,0x796651)
  }
  r.box(37.314,P+2.351,6.338,.092,1.051,3.451,ink);
  r.print.sign('AS4    →',37.379,P+2.351,6.338,3.398,1.016,PI/2,'#153650','#f5f4e9','LIFT    TO    LEVEL   2');
  for(let z of [-7.583,-.843,5.674]){
   const x=z*.119+42.241;
   for(let u of [-2.365,2.365]){
    r.box(x+u,B-1.104,z,.738,.414,.917,cream);
    r.box(x+u,B-1.387,z,.073,.184,.043,coal)
   }
   r.box(x,B-1.461,z,5.326,.516,.171,coal);
   for(let i=0;i<12;i++){
    r.part('stone',x-2.341+i*.423,B-1.466,z,.209,.498,.177,gold,0,0,i>=6?.426:-.426)
   }
  }
  for(let z of [-3.844,2.718]){
   r.box(41.926,B-.574,z,3.134,.287,.883,grey);
   for(let k of [-1,1])r.lamp(41.941,B-.736,z+k*.182,2.881,.081,.153,0xe0f4ff)
  }
 }
 return {build}
})();
