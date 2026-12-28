'use strict';
// Photographs of the Common Lounge and The Box Office define the seating
// groups, carpet, low cabinets, games and display wall. The mural is new.
const TembusuClub=(()=>{
 const {L,white,ivory,linen,clay,steel,grey,oak,walnut,mahogany,coal,navy}=CollegeSouth;
 const {couch,plant,coffee,lamp,volume,schoolArt,uplight}=CollegeRooms;
 function screen(r,x,z,a,name){
  const c=Math.cos(a),s=Math.sin(a);
  const box=(u,y,v,w,h,d,col,k='stone')=>r.part(k,x+c*u-s*v,y,z+s*u+c*v,w,h,d,col,-a);
  box(0,1.761,-.518,4.71,3.547,.185,0x553828,'wood');
  box(0,.373,-.093,4.741,.724,.739,0x63422d,'wood');
  box(0,.77,-.084,4.774,.079,.781,0x714630,'wood');
  for(let k=-2;k<=2;k++){
   box(k*.919,.398,.294,.902,.624,.074,k?0x5d3522:0x211e21,'wood');
   if(k)box(k*.919+.265,.509,.34,.084,.021,.047,silver)
  }
  box(0,.831,-.071,1.01,.048,.298,coal);
  box(0,.942,-.097,.433,.229,.096,coal);
  box(0,1.727,-.063,2.757,1.582,.136,0x15181a);
  schoolArt(r,name,x-s*.017,1.736,z+c*.017,2.647,1.477,-a,true);
  r.hit(x,0,z,4.748,.839,.767,false,a)
 }
 const silver=0xa7aaaa;
 function lounge(r){
  const y=L;
  // A three-sided arrangement with red cushions, cream armchairs,
  // two separate coffee tables and the long teak TV cabinet.
  r.part('fabric',11.941,.013,-8.541,8.319,.028,8.887,0xa19282);
  for(let j=1;j<9;j++)r.part('fabric',11.94,.028,-12.926+j*.954,8.27,.004,.042,0x807262);
  screen(r,11.855,-12.287,0,'T E M B U S U     /     T O W N   G R E E N');
  plant(r,8.829,.027,-12.283,1.967);
  for(const i of [-1,1]){
   couch(r,11.885+i*2.491,.023,-9.59,-i*PI/2,3,0x736253,0x913143,'坐进公共休息室');
   coffee(r,11.885+i*.566,.019,-9.506,1.087,.839,0x854f30);
   lamp(r,11.909+3.456*i,.022,-11.131,1.898)
  }
  volume(r,11.305,.453,-9.548,0x334556);
  for(let j=-1;j<=1;j++)couch(r,11.838+j*1.122,.026,-7.115,0,1,0xd4cbbb,null,'坐在米色扶手椅',.803);
  r.wood(11.854,3.615,-9.529,7.712,.092,6.972,0xb99471);
  for(let i=0;i<21;i++)r.wood(8.211+i*.361,3.568,-9.529,.226,.147,6.961,0x996d47);
  for(let k of [-1,1])r.lamp(11.847,3.467,-9.528+k*2.852,7.578,.048,.046,0xffe0b0);
  for(let z of [-10.438,-6.054]){
   r.desk(4.163,z,2.42,1.26,.743,0xcaa17d);
   r.hit(4.163,0,z,2.42,.762,1.26);
   for(let j of [-1,1])for(let i of [-1,1])
    r.chair(4.163+.599*i,z+j*.993,j>0?0:PI,0x563e30);
   EducationCentre.laptop(r,4.732,.744,z+.044,1);
   volume(r,3.61,.749,z+.143,0x77523e)
  }
  r.npcAt('tcroom',4.784,.038,-9.457,0,'walker','Iris','赶设计作业的同学','reading');
  Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.029,desk:'book',deskTop:.788,bookZ:.597});
  r.npcAt('tcdesk',-14.073,.03,2.941,0,'hiker','Ming','书院前台同学');
  plant(r,16.883,.023,-5.75);plant(r,-18.471,.018,2.987)
 }
 function mural(g,w,h){
  g.save();g.scale(w/876,h/426);g.fillStyle='#372845';g.fillRect(0,0,876,426);
  for(let j=0;j<16;j++){
   g.beginPath();g.moveTo(-18,18*j);g.bezierCurveTo(211,65*j,336,-155+19*j,482,71+13*j);g.bezierCurveTo(693,193-j*13,791,-94+23*j,903,13*j);
   g.lineWidth=20-j*.68;g.strokeStyle=['#1c6e77','#d35337','#dca769','#752f67','#332943'][j%5];g.stroke()
  }
  for(let i=0;i<29;i++){
   g.fillStyle=i%3?'#e4c893':'#e79851';g.beginPath();g.arc(i*31,73+45*Math.sin(i*.39),i%4+2,0,tau);g.fill()
  }
  g.fillStyle='#1a1c34';g.beginPath();g.arc(650,280,94,0,tau);g.fill();
  g.lineWidth=7;g.strokeStyle='#e9ca85';g.stroke();
  for(let i=0;i<5;i++){g.beginPath();g.arc(650+54*Math.cos(tau*i/5),280+54*Math.sin(tau*i/5),25,0,tau);g.fillStyle='#75516f';g.fill()}
  g.fillStyle='#f0dcab';g.font='bold 32px Arial';g.fillText('THE BOX OFFICE',67,360);g.restore()
 }
 function box(r){
  const z=8.18;
  r.part('fabric',10.072,.019,z,14.439,.043,9.126,0x605256);
  r.part('soffit',10.081,3.694,z,14.449,.082,9.196,0x383438);
  r.part('fabric',10.191,1.813,12.864,14.409,3.589,.128,0x392044);
  r.hit(10.19,0,12.881,14.389,3.574,.144);
  r.graphic('box-office',876,426,mural,9.509,1.855,12.788,12.703,3.578,PI);
  screen(r,6.474,12.167,PI,'THE BOX OFFICE    /    UNIVERSITY TOWN');
  couch(r,4.067,.039,9.771,PI/2,2,0x353030,0xd3447b);
  couch(r,9.217,.039,9.402,-PI/2,2,0x62564a,0xbf872b);
  couch(r,6.511,.039,7.815,PI,3,0x4b3b34,0xc7405b);
  coffee(r,6.442,.039,9.904,1.635,.772,0xe2e5dd);
  lamp(r,3.578,.039,11.582,1.838);lamp(r,9.294,.039,11.563,1.663);
  for(let j=0;j<2;j++){
   const u=13.699+j*2.197;
   r.wood(u,.677,12.386,2.171,1.351,.684,0x593e36);r.wood(u,1.379,12.364,2.195,.07,.734,0x956744);
   r.hit(u,0,12.384,2.188,1.385,.739);
   for(let k=0;k<5;k++)r.part('dish',u-.801+k*.228,1.54,12.334,.08,.25,.08,k%2?0x528989:0xded9cb);
   r.chair(u,11.219,PI,0xb5b1aa,true)
  }
  CollegeKickers.table(r,13.492,.036,7.26);
  for(let i=0;i<4;i++){
   r.box(4.483+3.637*i,3.455,7.443,2.544,.149,.171,0x282829);
   r.lamp(4.483+3.637*i,3.384,7.443,2.41,.051,.157,0xffebc6)
  }
  r.npcAt('tcfoos',13.946,.043,8.286,0,'hiker','Theo','桌上足球搭档');
  plant(r,16.777,.024,5.873)
 }
 function rooms(r){lounge(r);box(r)}
 return {rooms}
})();
