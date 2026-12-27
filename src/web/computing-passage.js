'use strict';
// Ground floor: dark quarry tile, cream tile piers and a low grid
// ceiling. The upper storeys have a narrower internal teaching spine.
// Service and staff doors are illustrative closed fronts.
const ComputingPassage=(()=>{
 const {P,B,F,H,U,T4,R,names,levels,spine}=ComputingTwo;
 const {axis,boards,shellBox:box}=ArtsLink;
 const {pinboard,cantilever}=BizJunction,{sit}=BbaLink;
 const {pillar}=ComputingFlight;
 const wall=0xe9e6d9,cream=0xe4dece,ink=0x3b4042,earth=0x794c3d,navy=0x193555,
  pine=0xd1b390,oak=0x935b3b,steel=0x979a9a,grey=0x807d73,zinc=0xb0aa9f;
 function strip(r,a,w,y,h=3.181,amber=true,floor=true){
  const {t,q}=a,l=a.w;
  const n=Math.max(1,Math.round(l/.937)),m=Math.max(1,Math.round(w/1.117));
  if(floor)r.part(amber?'quarry':'tile',...q(l/2,y-.036),l+.052,.101,w+.013,amber?earth:0xc8c1b3,-t);
  r.box(...q(l/2,y+h+.093),l+.009,.181,w+.068,amber?0xdbbe78:wall,-t);
  for(let j=0;j<=n;j++){
   const u=l*j/n;
   r.box(...q(u,y+h-.004),.013,.02,w,amber?0xa29065:0xb8b5af,-t);
   if(j%4!==1)continue;
   for(let k=0;k<(w>=8.5?2:1);k++){
    const v=w<8.5?0:w*(k-.5)*.47;
    const p=u+.434;
    r.box(...q(p,y+h-.014,v),.665,.041,.659,0xbcb6aa,-t);
    r.part('lamp',...q(p,y+h-.04,v),.596,.019,.597,0xfffbe8,-t)
   }
   if(j%12===5){
    r.round(...q(u+1.217,y+h-.058,.747),.218,.052,0xb6b09d);
    for(let c=0;c<5;c++)r.box(...q(u+1.217,y+h-.089,.66+c*.038),.233,.011,.011,grey,-t)
   }
  }
  for(let j=0;j<=m;j++)r.box(...q(l/2,y+h-.004,w*(j/m-.5)),l,.019,.014,amber?0x988359:0xaba9a3,-t)
 }
 function row(r,x,z,X,Z,y,h,n=0,labels=[],windows=false){
  const a=axis(x,z,X,Z),{w,t,q}=a;
  r.box(...q(w/2,y+(h+.132)/2),w+.062,h+.132,.193,wall,-t);
  r.hit(...q(w/2,y),w+.014,h+.136,.196,false,t);
  r.box(...q(w/2,y+.057),w+.049,.116,.254,0x825b42,-t);
  r.box(...q(w/2,y+h-.016),w+.032,.036,.252,0x958c77,-t);
  for(let j=0;j<n;j++){
   const u=w*(j+.5)/n,l=w/n;
   HonAccess.door(r,...q(u,y,.123),-t);
   if(labels[j]){
    r.box(...q(u,y+2.561,.136),2.529,.468,.136,navy,-t);
    r.print.sign(labels[j],...q(u,y+2.561,.219),2.468,.417,-t,'#1d3758','#fffbed')
   }
   if(l>4.241){
    const t1=u+1.131;
    r.box(...q(t1,y+1.579,.116),.274,.413,.054,0xc8bdb2,-t);
    for(let k=0;k<4;k++)r.box(...q(t1,y+1.702-.069*k,.149),.192,.018,.014,0x586164,-t)
   }
   if(!windows||l<4.78)continue;
   r.box(...q(u-1.598,y+1.691,.116),1.076,1.137,.082,ink,-t);
   r.part('glass',...q(u-1.598,y+1.698,.172),1.038,1.084,.054,0x92c2cc,-t)
  }
 }
 function info(r,x,y,z,a,front,back){
  boards(r,x,y+2.678,z,a,3.131,front,back);
  for(let k of [-1,1])r.round(x+1.261*k*Math.cos(a),y+3.066,z-1.261*k*Math.sin(a),.018,.343,ink)
 }
 function foyer(s,r,y){
  const lower=y===B,h=lower?3.071:3.189;
  // Long passage stays open on the east side of the short stairs.
  strip(r,axis(-.368,lower?-124.035:-127.189,-.368,-70.773),4.462,y,h);
  strip(r,axis(2.041,-73.923,2.041,-35.311),5.678,y,h);
  strip(r,axis(6.361,-85.862,6.361,-73.06),9.181,y,h-.022);
  strip(r,axis(6.514,lower?-124.032:-123.674,6.514,-85.969),9.278,y,h-.018);
  for(let z of [-117.773,-79.686]){
   const x=-5.368;
   strip(r,axis(x,z-9.711,x,z+9.711),5.621,y,h+.022,lower,lower);
   if(!lower){
    for(let k of [-1,1])r.part('quarry',x,y-.035,z+6.881*k,5.544,.094,5.67,0x724b3e);
    r.part('quarry',-6.984,y-.035,z,2.511,.094,8.147,0x784f40);
    for(let k of [-1,1])pillar(r,-7.841,y,z+5.837*k,.48,.56,h)
   }
  }
  row(r,-2.557,-107.992,-2.557,-89.426,y,h,2,lower?['B1','COM2']:['LT16','LT17']);
  pinboard(r,-2.411,-98.401,y,5.364,PI/2);
  for(let [u,n]of [[-104.412,16],[-92.463,17]])cantilever(r,-1.854,y,u,0,'LT'+n);
  if(lower){
   row(r,-8.097,-124.22,11.716,-124.22,y,h,2);
   row(r,1.971,-90.584,1.971,-117.331,y,h,3,['TEACHING','COM2','B1'],true);
   row(r,1.991,-117.336,11.863,-117.336,y,h);
   row(r,11.546,-90.625,1.939,-90.625,y,h);
   row(r,-.767,-69.935,-.767,-35.429,y,h,3,['TA / GT','CLUSTER   3','CLUSTER   2']);
   info(r,.088,y,-86.682,0,['COM2  B1','LT16    ↑'],['BIZ2   /  LT19   ←','LIFT    ↑']);
   return
  }
  row(r,-.799,-69.852,-.799,-35.387,y,h,5,['TUTORIAL   9','COM2','INNOVATION','ENTERPRISE','COM2'],true);
  row(r,-8.052,-69.996,-.817,-69.996,y,h);
  row(r,4.966,-35.476,4.966,-56.352,y,h,3,['COM2','LEVEL   1','STAIR   1'],true);
  row(r,4.961,-56.353,10.386,-56.353,y,h);
  row(r,1.971,-90.578,1.971,-111.498,y,h,3,['ISA    LAB','01-06','01-05'],true);
  row(r,1.996,-111.477,11.774,-111.477,y,h);
  row(r,11.52,-90.637,1.96,-90.637,y,h);
  row(r,10.884,-114.646,10.888,-123.694,y,h,1,['ROBOTICS']);
  row(r,-8.113,-127.509,-4.664,-127.509,y,h);
  info(r,.127,y,-126.613,0,['COM1     ↑','COMPUTING  DRIVE   ↑'],['LT16  /  LT17     ↑','COOL  SPOT   ↑']);
  info(r,2.198,y,-73.73,0,['LT16    /    COM1      ↑','LT19    /    BIZ2     →'],['LIFT    /   STAIR 1   ↑','TUTORIAL   9   ↑']);
  info(r,9.737,y,-79.747,PI/2,['COM2     ↑','LT17   /   LIFT    →'],['LT19    /   BIZ2    ↑','THE  TERRACE   ↑']);
  info(r,-.271,y,-108.344,0,['LT16   /   COOL  SPOT   ↑','COM1   ↑'],['LT17    /    PRINT   ↑','BIZ2     ↑']);
  for(let v of [-91.118,-114.038,-78.992,-71.919]){
   if(v!==-78.992)pillar(r,1.863,y,v,.42,.536,h);
   if(v===-71.919)pillar(r,5.597,y,v,.594,.647,h)
  }
  // A narrow alcove alongside the teaching rooms, with benches by
  // the notice boards. The club boards use original miniature prints.
  sit(r,5.576,-90.053,y,PI,'在长椅等同学',4);
  sit(r,9.32,-90.057,y,PI,'坐下翻看课表',3);
  pinboard(r,6.877,-90.476,y,6.548);
  sit(r,5.649,-111.967,y,0,'在连廊歇脚',4);
  pinboard(r,6.401,-111.597,y,7.594,PI);
  BizFoyer.plant(r,10.174,y,-89.033,1.648,0x955e47);
  BizFoyer.plant(r,9.312,y,-112.945,1.278,0x946650)
 }
 function upper(s,r,i){
  const y=levels[i],h=3.283;
  strip(r,axis(1.891,-127.688,1.891,-35.426),5.727,y,h,false);
  row(r,-.638,-128.936,-.638,-35.417,y,h,14,['STAIR   4']);
  row(r,4.498,-35.417,4.498,-56.338,y,h,4,[],true);
  row(r,4.52,-56.342,10.631,-56.342,y,h);
  row(r,4.613,-72.765,4.613,-125.187,y,h,8,[],true);
  row(r,10.933,-72.776,4.596,-72.776,y,h);
  for(let [v,a]of [[-43,0],[-90.884,PI],[-118.396,PI]]){
   const u=v===-90.884?-.18:4.191;
   r.box(u,y+1.633,v,.522,3.236,.546,wall);
   r.print.sign(names[i],u,y+1.651,v+(a===0?.284:-.284),.475,.656,a,'#193554','#fff4e2','COM2')
  }
  const through=i!==5;
  info(r,1.935,y,-78.071,0,[through?'COM1    ↑':'COM2   /   LEVEL 4','STAIR   4   ↑'],['LIFT  /  STAIR 1   ↑','LEVEL    '+names[i]]);
  info(r,1.846,y,-125.979,0,[through?'COM1    ↑':'EXECUTIVE     ↑','LEVEL    '+names[i]],['LIFT    ↑','COM2    ↑'])
 }
 function diagonal(s,r,i){
  const {p,q,t}=spine;
  const y=levels[i],upper=i>2,h=upper?3.283:3.192;
  strip(r,axis(...p(-.391),...p(42.493)),upper?5.445:7.311,y,h-.072,!upper);
  const face=(a,b,d,n,labels)=>row(r,...p(a,d),...p(b,d),y,h,n,labels,true);
  if(upper){
   if(y===H){
    face(1.203,23.42,-2.463,4,[]);
    face(28.237,40.531,-2.463,2,[])
   }else face(1.203,40.531,-2.463,7,i===5?['EXECUTIVE','COMPUTING']:[]);
   if(y===H){
    face(43.575,28.608,2.579,3,[]);
    face(28.608,23.052,2.579,0,[]);
    face(23.052,3.871,2.579,4,[])
   }else face(43.575,3.871,2.579,7,[]);
   row(r,-.64,-128.913,...p(1.211,-2.461),y,h);
   row(r,...p(3.879,2.575),4.598,-125.18,y,h);
   row(r,...p(8.461,-2.462),...p(8.467,-9.276),y,h);
   if(i===5){
    row(r,...p(40.528,-2.467),...p(43.569,2.579),y,h,1,['MULTIPURPOSE   ROOM']);
    return
   }
  }else{
   face(38.968,5.053,3.521,3,['01-02','01-03','01-04']);
   row(r,...p(5.077,3.504),11.697,-122.931,y,h);
   row(r,...p(42.781,3.476),...p(38.994,3.521),y,h);
   face(11.923,35.082,-3.304,3,['COM2','LEVEL   1','SCHOOL   OF   COMPUTING']);

   row(r,...p(35.08,-3.297),...p(35.078,-8.82),y,h);
   // The projecting canopy on Computing Drive leads into this crossing.
   strip(r,axis(...p(6.73,-9.882),...p(6.73,-.016)),8.666,y,h-.114,true);
   row(r,...p(2.298,-3.203),...p(2.301,-9.816),y,h);
   pinboard(r,...p(2.493,-6.575),y,4.253,PI/2-t);
   info(r,...spine.q(6.781,y,-4.185),-t,['COMPUTING  DRIVE    ↑','BUS  STOP   ↑'],['LT16   /   COOL  SPOT   →','COM1    ←']);
   sit(r,...p(15.919,2.966),y,t,'在计算机楼休息',4);
   sit(r,...p(28.117,2.966),y,t,'坐下看公告',4);
   pinboard(r,...p(28.136,3.374),y,4.577,PI-t);
   pinboard(r,...p(15.911,3.374),y,4.661,PI-t);
   for(let u of [9.545,19.263,28.414,37.353]){
    pillar(r,...spine.q(u,y,3.227),.581,.567,h);
    if(u>10)pillar(r,...spine.q(u,y,-3.042),.486,.487,h)
   }
  }
  // A short landing turns towards the side entrance of COM1.
  strip(r,axis(31.178,-154.389,29.354,-182.889),6.392,y,h-.033,!upper);
  row(r,34.087,-156.871,31.701,-181.838,y,h,4,[]);
  row(r,26.437,-180.829,27.765,-160.252,y,h,3,[]);
  row(r,31.762,-181.782,36.218,-184.498,y,h);
  row(r,21.982,-180.806,26.445,-180.814,y,h);
  for(let j=0;j<4;j++){
   const u=30.366-.377*j,v=-164.21-4.668*j;
   r.lamp(u,y+3.11,v,.755,.053,.531,0xfffde6)
  }
  info(r,...q(33.402,y),PI/2-t,['COM2   ↑','LT16   /  LT17    ↑'],['COM1    ↑','LEVEL    '+names[i]]);
  info(r,30.016,y,-172.111,-.062,['COM1   ↑','LEVEL    '+names[i]],['COM2    ↑',upper?'LIFT   /    STAIR   1':'COMPUTING   DRIVE']);
  if(!upper){
   pinboard(r,27.411,-169.637,y,4.134,1.506);
   sit(r,27.986,-169.615,y,1.506,'在 COM1 旁等人',4);
   BizFoyer.plant(r,31.993,y,-163.613,1.53,0x997158)
  }
 }
 function build(s,r){
  r.fresh();
  for(let y of [B,F])foyer(s,r,y);
  for(let i=2;i<6;i++){
   if(i>2)upper(s,r,i);
   diagonal(s,r,i)
  }
 }
 return {build,info,row,strip}
})();
