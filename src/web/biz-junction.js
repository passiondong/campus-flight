'use strict';
// Upper LT19 gallery in the HSS coordinate system. The terminal
// balconies turn at the two legs of a U surrounding the rear doors.
const BizJunction=(()=>{
 const {L,U,V}=BizTwo;
 const {pier,sit,ceiling}=BbaLink;
 const {axis,deck,boards,fence,ground,shellBox:box}=ArtsLink;
 const pale=0xebe9e1,paint=0xe5e4db,blue=0x1f3656,grey=0x848a8a,steel=0x797f80,iron=0x464849,ash=0xb9b8af,
  teak=0xa47851,brass=0xc5ac7b,brick=0x835c4c;
 // Public noticeboards, bulletin cards and the projecting navy number blocks.
 function pinboard(r,x,z,y,w,t=0){
  const c=Math.cos(t),s=Math.sin(t),p=(u,h,v)=>[x+u*c+v*s,y+h,z+v*c-u*s];
  r.box(...p(0,1.73,0),w+.093,1.276,.081,iron,t);
  r.part('fabric',...p(0,1.73,.039),w,1.201,.031,0x234d43,t);
  const n=Math.floor(w/.436);
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){
   if((i+3*j)%7===5)continue;
   const a=w*((i+.5)/n-.5),h=1.466+.526*j+(r.rand()-.5)*.119,fold=i===1||i===4;
   r.box(...p(a,h,.073),.343,.433,.018,i%5===2?0xc2d1db:fold?0xf5e3c5:0xf3eddf,t);
   r.box(...p(a,h+.137,.086),.307,.086,.012,fold?0xba5140:0x4f7985,t);
   for(let k=0;k<4;k++)r.box(...p(a-.013,h+.037-k*.052,.088),.18+r.rand()*.104,.016,.012,0x777268,t);
   r.box(...p(a,h+.203,.091),.022,.022,.025,0xc25432,t)
  }
 }
 function cantilever(r,x,y,z,a,label){
  const q=(p,h,v)=>[x+p*Math.cos(a)+v*Math.sin(a),y+h,z+v*Math.cos(a)-p*Math.sin(a)];
  r.box(...q(0,2.934,0),1.165,.603,.119,blue,a);
  for(let k of [-1,1]){
   r.print.sign(label,...q(0,2.934,.073*k),1.15,.571,k===1?a:a+PI,'#172f52','#fbf6ec');
   r.box(...q(.397*k,3.197,0),.026,.293,.026,iron,a)
  }
 }
 function level(s,r,y){
  const top=y===U;
  const o=[[11.243,-72.913],[21.704,-72.913],[21.789,-82.106],[40.62,-82.106],[40.62,-71.211],[50.097,-71.211],
    [50.099,-89.482],[39.761,-89.482],[39.761,-91.143],[21.941,-91.143],[21.941,-90.681],[11.406,-90.68]];
  seaPlate(s,[o],y-.337,y,pale,ash,paint);
  ceiling(s,r,11.433,-86.031,49.985,-86.031,y,7.877,3.14,true);
  ceiling(s,r,45.304,-71.267,45.304,-82.051,y,9.27,3.14,true);
  ceiling(s,r,16.478,-72.917,16.478,-82.017,y,10.364,3.14,true);
  for(let [x,b,d,g]of [[31.057,-90.326,1.707,17.561],[16.651,-90.285,.772,10.662]]){
   r.part('quarry',x,y-.031,b,g,.088,d,brick);
   r.box(x,y+3.177,b,g,.119,d,pale)
  }
  if(!top){
   // Solid wall below the upper doors. Keep the long crossing clear.
   r.wall(31.158,-82.137,18.662,.177,y,3.263,pale);
   pinboard(r,35.199,-82.32,y,5.947,PI);
   pinboard(r,25.486,-82.319,y,5.034,PI);
   sit(r,32.932,-89.868,y,PI,'在 LT19 外等同学',4);
   sit(r,42.804,-88.813,y,PI,'在走廊休息',4);
   fence(s,r,[12.124,-72.951],[13.856,-72.951],y,grey);
   fence(s,r,[18.047,-72.951],[21.815,-72.951],y,grey)
  }else{
   r.wall(31.018,-82.121,8.212,.121,y,3.171,pale);
   pinboard(r,31.037,-82.28,y,6.537,PI);ComputingPrint.build(r,31.037,y,-82.74);
   for(let x of [25.803,36.496]){
    cantilever(r,x,y,-83.022,PI/2,'LT19');
    r.hit(x,y,-82.357,.592,2.999,.596);
    r.part('tile',x,y+1.606,-82.357,.578,3.232,.574,pale)
   }
   fence(s,r,[11.535,-73.043],[21.728,-73.043],y,grey);
   for(let u of [27.779,36.705])sit(r,u,-90.109,y,PI,'在 LT19 后门等同学',4)
  }
  fence(s,r,[40.633,-71.304],[50.064,-71.304],y,grey);
  fence(s,r,[40.733,-71.422],[40.733,-81.929],y,grey);
  fence(s,r,[21.604,-73.114],[21.604,-81.921],y,grey);
  for(let [a,b]of [[11.492,21.972],[21.972,39.806],[39.806,40.739],[45.055,top?49.846:45.796]]){
   const z=a<21.88?-90.531:a<39.806?-90.986:-89.319;
   fence(s,r,[a,z],[b,z],y,grey)
  }
  if(!top){
   fence(s,r,[40.69,-89.321],[45.185,-89.321],y,grey);
   fence(s,r,[49.325,-89.32],[49.991,-89.32],y,grey)
  }
  for(let x of [21.959,39.772])fence(s,r,[x,-90.973],[x,x<25?-90.527:-89.369],y,grey);
  boards(r,46.589,y+2.667,-79.174,PI/2,3.69,[top?'LT19    /    COM2   →':'COM2   B1    →',top?'THE  TERRACE   →':'LT18   /   BIZ2'],['↑    BIZ2   /   '+(top?'LEVEL 4':'LEVEL 3'),'LIFT    •    STAIRS']);
  boards(r,41.316,y+2.637,-85.697,PI/2,3.751,[top?'LT19   •   COM2   ↑':'COM2    ↑',top?'LT16    /    LT17':'LOWER   GALLERY'],[top?'←   THE TERRACE':'BIZ2   →',top?'BIZ2     →     /    LEVEL 4':'STAIRS']);
  boards(r,18.924,y+2.589,-85.881,-PI/2,3.59,[top?'LT19    ↑':'BIZ2     ↑',top?'THE TERRACE    /    BIZ2':'LEVEL    3'],['COM2   ↑',top?'LT16    /    LT17':'→    LT18   /   BIZ2']);
  if(top)boards(r,42.919,y+2.59,-88.428,0,3.886,['COM3    ↑','THE    TERRACE'],['LT19    /    LT16   →','←   BIZ2     /    L4'])
 }
 function build(s,r){
  level(s,r,L);level(s,r,U);
  const cols=[[11.698,-90.265],[11.818,-82.527],[14.081,-73.393],[18.001,-73.374],[21.29,-73.468],
   [21.174,-82.561],[21.3,-90.036],[26.619,-90.637],[30.811,-90.551],[36.662,-90.628],[39.452,-90.611],
   [40.789,-89.088],[45.186,-89.127],[49.538,-89.065],[41.062,-82.007],[49.384,-82.032],[41.091,-71.845],[49.527,-71.826]];
  for(let [x,z]of cols)pier(s,r,x,z,U+3.495,.471);
  for(let [x,z,w,d,h,turn]of [[30.692,-86.534,9.673,38.814,1.214,true],[16.564,-77.54,10.481,9.781,.879,false],[45.309,-76.721,9.563,11.211,.917,false]]){
   BizLecture.barrel(s,r,x,z,w,d,U+3.634,h,turn);
   const W=turn?d:w,D=turn?w:d;
   box(s,x,U+3.386,z,W,.336,D,pale);
   r.hit(x,U+3.14,z,W,.339,D,false)
  }
  // Steel kickers at the canopy edges.
  for(let [x,z]of cols){
   if(z<-88.756||z> -75.072){
    const dir=z<-88.756?1:-1;
    r.beam([x,U+2.682,z],[x,U+3.108,z+dir*1.033],.072,grey)
   }
  }
 }
 return {build,pinboard,cantilever}
})();
