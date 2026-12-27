'use strict';
// Orientation, window seating and the infill between the two lift cores.
// Unpictured service wings stop at closed, unnumbered doors.
const HonAccess=(()=>{
 const {F,W,M,U,R,T:roof}=HonBuilding;
 const {lid,glazing,chair}=HonStudy;
 const white=0xeeeae4,grey=0xbebfbe,paper=0xf5f5f0,oak=0xc9a278,teak=0x986047,rail=0x7e7f7a,
  iron=0x363738,blue=0x1f3e5b,dark=0x27313e,ash=0xad957f,cream=0xece8e2;
 function door(r,x,y,z,a,title){
  const c=Math.cos(a),s=Math.sin(a),pt=(u,h,v=0)=>[x+c*u+s*v,y+h,z-s*u+c*v];
  r.box(...pt(0,1.162),1.516,2.342,.136,iron,a);
  for(let k of [-1,1]){
   r.wood(...pt(.354*k,1.142,.071),.693,2.249,.065,ash,a);
   r.box(...pt(.384*k,1.478,.109),.218,.614,.034,rail,a);
   r.box(...pt(.384*k,1.476,.129),.164,.566,.015,dark,a);
   r.box(...pt(.084*k,1.107,.167),.024,.531,.068,rail,a);
   r.box(...pt(.356*k,.121,.114),.683,.223,.022,grey,a)
  }
  if(title)r.print.sign(title,...pt(0,2.538,.028),2.139,.35,a,'#eaeae5','#253649')
 }
 function strip(r,x,y,z,w,d,b){
  r.part('tile',x,b,z,w,.082,d,paper);
  for(let u=0;u<w-1;u+=3.547){
   const a=x-w/2+u+1.669;
   r.box(a,b-.075,z,.752,.068,.493,grey);
   r.lamp(a,b-.114,z,.68,.027,.426,0xfffbf0)
  }
 }
 function service(r){
  for(let [y,h]of [[F,W],[W,U-W],[U,R-U],[R,roof-R]]){
   const hi=y+h-.41;
   r.wall(-21.648,-9.154,.216,4.998,y,h,white);
   if(y===W)r.wall(-7.638,-9.246,.236,4.782,y,h,white);
   if(y!==W){
    r.wall(.202,-10.317,4.282,.246,y,h,white);
    r.wall(-1.519,-10.892,.249,1.382,y,h,white);
    door(r,.023,y,-10.142,0)
   }
   if(y===U||y===R||y===F)strip(r,-13.994,y,-8.589,14.974,5.076,hi);
   if(y===U||y===R){
    strip(r,15.414,y,-7.956,21.382,4.247,hi);
    ArtsLink.boards(r,8.224,y+2.672,-7.953,-PI/2,3.198,
     y===U?['BIZ2   ↑','THE TERRACE  /  COM']:['STUDY   ↑','GROUP  DISCUSSION'],
     ['↑   HSS-P1 / P2','2F   •   BIZ1']);
    BizFoyer.plant(r,-20.705,y,-9.833,1.612,0x9d8066)
   }
  }
  r.wall(.132,-10.31,4.419,.238,M,U-M,white);
  r.wall(-1.557,-10.782,.213,1.379,M,U-M,white);
  door(r,.371,M,-10.148,0);
  r.wall(-7.619,20.984,.213,7.166,F,W,white);
  r.wall(-7.622,16.054,.177,17.956,M,U-M,white);
  // Line of lockers, map and end of the rear foyer. Preserve the direct
  // CP12 — stacks sightline across the library.
  const x=29.886;
  glazing(r,33.73,-9.523,33.73,-6.471,F,3.217,2);
  glazing(r,33.73,6.966,33.73,9.537,F,3.219,2);
  r.wall(x,-6.178,.211,6.929,0,3.297,paper);
  r.wall(x,6.924,.19,5.698,0,3.321,paper);
  for(let i=0;i<5;i++){
   const z=-7.656+i*.748;
   for(let j=0;j<4;j++){
    const y=.356+.473*j;
    r.box(x-.351,y,z,.578,.459,.736,j%2===0?0xc4bcad:0xdbd8cc);
    r.box(x-.657,y,z+.206,.044,.172,.073,iron);
    for(let k=-1;k<=1;k++)r.box(x-.659,y+.091,z-.155+k*.028,.028,.103,.013,rail)
   }
  }
  r.hit(x-.39,0,-6.141,.637,2.099,3.773);
  r.box(x-.31,2.101,-6.163,.728,.087,3.796,rail);
  r.box(x-.25,.066,-6.161,.698,.129,3.792,dark);
  for(let k of [-1,1])BizFoyer.plant(r,28.861,0,k<0?-3.114:4.707,1.542,0x605e62);
  r.print.sign('HSSML    /    01',30.028,2.314,-4.271,2.722,.467,PI/2,'#f3f2ec','#18334e');
  r.print.sign('LIFT     ↑',30.022,2.351,5.692,2.131,.475,PI/2,'#f3f2ec','#18334e');
  for(let i=0;i<4;i++){
   const v=-4.273;
   r.print.sign(['HSSML Collection','Quiet Study Area','MPR   /   Study','TOMORO  •  Level 2'][i],30.036,1.922-i*.289,v,2.794,.289,PI/2,i!==3?'#24425d':'#ba582d','#fff8e9')
  }
  for(let k=0;k<3;k++){
   const z=5.899+k*.969;
   r.wood(29.561,.786,z,.628,.361,.997,oak);
   r.part('fabric',29.196,.448,z,.867,.181,.963,0x466076);
   r.box(29.276,.204,z,.624,.318,.912,dark);
   r.action(28.406,F,z,1.394,'在门厅休息',()=>Venues.sit(r.v(29.024,1.301,z),r.site.angle-PI/2),.122,.231)
  }
  r.hit(29.284,0,6.853,1.057,1.006,2.985);
  ArtsLink.boards(r,25.284,2.688,.216,PI/2,3.911,['HSSML    /    Level 1','↑    QUIET   STUDY   AREA'],['EXIT    ↑','CP12    /    DROP-OFF'])
 }
 function windows(r,y,h){
  const b=y+h,high=y===M;
  const line=(z,n,x)=>{
   for(let j=0;j<n;j++){
    const u=x+j*2.376;
    r.wood(u,y+.733,z,2.37,.081,.697,oak);
    for(let k of [-1,1]){
     r.box(u+k*1.002,y+.371,z,.052,.719,.638,grey);
     chair(r,u+k*.562,y,z-.659,-1)
    }
    r.hit(u,y,z,2.384,.791,.694);
    if(j===1)EducationCentre.laptop(r,u-.582,y+.778,z,-1);
    else if(j%2)EducationCentre.cup(r,u+.469,y+.777,z-.136)
   }
  };
  line(23.161,8,-5.374);
  strip(r,3.124,y,20.785,20.701,6.328,b);
  lid(r,-1.912,13.974,b,11.033,8.117,3,2);
  r.part('ashFloor',-1.792,y-.034,14.722,11.307,.094,9.391,0xbda080);
  r.part('ashFloor',3.187,y-.031,21.727,21.322,.089,5.866,0xb59981);
  HonStudy.mpr(r,-5.482,12.261,y,4,2);
  if(!high){
   r.wall(-7.488,14.487,.214,10.348,y,h,white);
   r.wall(-7.513,7.776,.245,2.957,y,h,white);
   r.wall(26.582,17.748,.215,13.793,y,h,white);
   return
  }
  const x=20.443,z=10.338;
  lid(r,x,17.216,b,12.184,13.39,3,4);
  r.wall(14.282,17.216,.183,13.872,y,h,white);
  r.wall(26.562,17.216,.165,13.728,y,h,white);
  glazing(r,14.223,z,19.377,z,y,h);glazing(r,21.546,z,26.555,z,y,h);
  r.box(x,y+2.696,z,2.181,.535,.191,blue);
  r.print.sign('STUDY   /   2',x,y+2.695,z-.113,2.162,.511,PI,'#1c3654','#fffbed');
  r.part('ashFloor',20.471,y-.033,17.351,12.187,.088,13.717,0xb69b81);
  HonStudy.mpr(r,16.397,14.334,y,7,2);
  line(23.254,4,16.812);
  // Open tables along the east window.
  for(let k=0;k<3;k++){
   const t=-5.938+k*5.197;
   const a=30.829;
   r.wood(a,y+.733,t,5.167,.074,1.376,oak);r.hit(a,y,t,5.164,.751,1.371);
   for(let d of [-1,1]){
    r.box(a+d*2.338,y+.333,t,.079,.735,1.277,ash);
    for(let j of [-1,0,1])chair(r,a+j*1.473,y,t+1.043*d,d)
   }
   if(k!==1)EducationCentre.laptop(r,a-.341,y+.777,t-.361,-1)
  }
  r.wall(30.959,8.929,7.959,.291,y,h+.053,white);
  door(r,29.227,y,8.738,PI);
  BizFoyer.plant(r,34.124,y,7.948,1.621,0xa47850)
 }
 function build(s,r){
  r.fresh();service(r);windows(r,F,3.283);windows(r,M,3.204)
 }
 return {build,door,strip}
})();
