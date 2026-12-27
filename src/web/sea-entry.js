'use strict';
// B1 is the drop-off storey in the School of Computing floor plan.
// The street-facing gallery connects to both the spiral and the lift.
const SeaEntry=(()=>{
 const {panel,glass,plank}=SeaCommons;
 const B=4.322,F=8.63,grey=0x919594,cream=0xe8e6da,white=0xf9f5eb,
  steel=0x4f5556,teak=0xb77e4f,oak=0x90603b;
 function arrival(s,r){
  const outline=[[-14.877,4.838],[-.763,-5.783],[5.968,-5.951],[5.951,-23.205],[24.811,-23.183],[24.831,14.082],
   [20.363,14.668],[10.271,17.711],[2.173,22.471],[-14.876,22.299]];
  seaPlate(s,[outline,SeaValley.cut()],B-.491,B,0x92979a,0xb7b6ac,0xd8d9d3);
  SeaValley.build(s,r);
  // Continue the pavement only up to the kerb. The lay-by and the main
  // drive use their own contact surfaces, 2 cm above the landing.
  const low=[[-14.813,4.884],[-14.821,22.144],[.525,22.162]];
  EducationCentre.rail(r,low,B,false,false);
  for(let [a,b]of [[6.152,8.606],[13.357,24.697]]){
   panel(r,a,-20.869,b,-20.869,B,4.186,cream,1)
  }
  panel(r,24.694,-20.869,24.694,5.341,B,4.164,0x8c877e,2);
  panel(r,14.292,-16.288,24.657,-16.296,B,4.055,cream,2);
  panel(r,15.039,-16.273,15.039,-10.331,B,4.081,0x626260,1);
  glass(r,15.038,-10.271,15.038,1.437,B,3.643,true);
  glass(r,15.034,1.437,21.068,1.437,B,3.649,true);
  // Tall café-style windows near the lobby. The entrance clear width
  // and the solid side panels use the same coordinates.
  glass(r,5.992,1.399,9.192,1.399,B,3.74,true);
  glass(r,12.386,1.399,15.038,1.401,B,3.74,true);
  r.deck=B;r.slider(10.786,1.403,3.162,2.844);
  r.box(10.789,B+3.333,1.411,3.234,1.012,.219,0x303746);
  r.buttonSign('COM 3     /     B1','LIFT    ↑       •       STAIRS    ←',10.787,B+3.264,1.616,2.878,.523);
  r.wood(10.73,B+3.321,1.247,3.166,.701,.194,oak);
  r.print.sign('DROP-OFF',10.777,B+3.303,1.128,2.678,.446,PI,'#203148','#fff9e9');
  SeaCommons.top(r,6.076,-16.736,14.924,1.373,B,0xcdbda7);
  SeaCommons.top(r,15.111,-15.371,21.031,1.337,B,0xbdb5a7,'wood');
  r.box(10.104,B+3.698,-8.183,8.693,.446,18.946,cream);
  plank(r,B,6.088,-16.591,14.858,1.117,0,true);
  r.wall(7.263,-17.334,3.056,1.161,B,3.851,0x596062);
  r.wall(13.836,-17.334,1.803,1.158,B,3.851,steel);
  SeaRooms.vignette(r,7.121,-16.775,B,0,'B1',[['↑  LIFT','The Terrace'],['←  SPIRAL','Common space'],['↓  EXIT','Research Link']]);
  SeaRooms.plants(r,6.679,B,-11.934,.883,6.677);
  for(let j=0;j<4;j++){
   let z=-11.511+3.487*j;
   r.round(13.895,B+1.832,z,.227,3.771,white);r.hit(13.895,B,z,.421,3.779,.418)
  }
  for(let k of [-1,1]){
   let x=10.871+8.334*k;
   SeaRooms.plants(r,x,B,3.218,6.431,.668)
  }
  // Sheltered study lounge on the room side of the glass.
  r.deck=B;
  for(let z of [-2.616,-7.784,-12.963])ComputingFoyer.table(r,18.071,z,2,null,B);
  ComputingFoyer.ceiling(r,15.016,24.589,-16.097,1.363,B);
  for(let j=0;j<28;j++)r.wood(-5.667+j*.346,B+1.827,1.637,.105,3.717,.294,j%3?0x946138:0x714020);
  r.box(.015,B+.224,1.81,9.989,.441,.773,grey);r.hit(.015,B,1.81,9.979,.815,.774);
  r.wood(.102,B+.477,1.81,9.861,.088,.866,teak);
  for(let x of [-4.13,-2.297,-.242,1.732,3.884]){
   r.action(x,B,2.361,1.54,'在下客区休息',()=>Venues.sit(r.v(x,B+1.281,2.011),r.site.angle+PI),.169,.21)
  }
  r.deck=F
 }
 function build(s,r){arrival(s,r)}
 return {build}
})();
