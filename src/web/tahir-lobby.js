'use strict';
// The street entrance threads between the limestone wall and the broad
// open stairs. The masonry passage turns left to the glazed lift hall.
const TahirLobby=(()=>{
 const {Y,M,U,ceil,white,silver,slate,steel,shade,ink,wood,marble,tea,cream,plaster,rail,glazing,steps,support,slat}=Tahir;
 const dark=0x474746,black=0x232627,clad=0xdec7b2,mist=0xc6cbc7,light=0xe2ddcd;
 const liftX=-12.677,liftZ=-2.379;
 const stair=-43.213;
 function deck(r,x,z,w,d,h,m='basalt',c=0x777879){
  r.floor(x,z,w,d,h,.354,c,m)
 }
 function trim(r,x,z,w,d,h,y=0,col=clad){
  r.wall(x,z,w,d,y,h,col,'travertine');
  r.box(x,y+.068,z,w+.031,.136,d+.031,0x5b514a)
 }
 function sign(r,t,x,y,z,w,a=PI,sub='',color='#1c344b'){
  const h=sub?.592:.428;
  r.box(x,y,z,w+.044,h+.034,.064,0x293441,a);
  r.print.sign(t,x+.038*Math.sin(a),y,z+.038*Math.cos(a),w,h,a,color,'#f6f4e9',sub)
 }
 function hung(r,t,x,y,z,w,a,sub='',hi=3.96){
  sign(r,t,x,y,z,w,a,sub);
  for(let k of [-1,1])r.box(x+k*w*.377*Math.cos(a),(hi+y)/2,z-k*w*.377*Math.sin(a),.023,hi-y,.023,steel)
 }
 function pool(r,x,z,h,w,d,cols,rows,color=light){
  r.box(x,h,z,w,.135,d,color);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=x+w*((i+.5)/cols-.5),v=z+d*((j+.5)/rows-.5);
   r.round(u,h-.077,v,.139,.043,0x817d75);
   r.lamp(u,h-.107,v,.164,.033,.165,0xfff2d8)
  }
 }
 function vent(r,x,y,z,w,h){
  r.box(x,y,z,w,h,.189,0x353936);
  for(let i=0;i<Math.floor(h/.149);i++)r.box(x,y-h/2+.092+.149*i,z-.102,w,.05,.092,0xa6a199)
 }
 function bin(r,x,y,z){
  r.round(x,y+.401,z,.225,.795,silver);
  r.round(x,y+.766,z,.229,.044,0xcbc8bd);
  r.round(x,y+.813,z,.178,.044,0x282a2b);
  r.round(x,y+.043,z,.227,.087,steel);
  r.hit(x,y,z,.437,.791,.437)
 }
 function approach(s,r){
  deck(r,-8.634,-10.079,83.56,20.01,0);
  deck(r,-20.728,2.267,58.918,5.862,0);
  // A 5.9 m stair balanced by a lower, accessible route at its left.
  const lo=-12.718,hi=-.763,cut=-7.732,end=-5.759;
  const w=6.269;
  steps(r,stair,lo,stair,cut,0,M/2,w,14,true,0x8b8c88);
  deck(r,stair,(cut+end)*.5,w,end-cut+.087,M/2,'tile',0xb0ada7);
  steps(r,stair,end,stair,hi,M/2,M,w,14,true,0x98978f);
  for(let d of [-1,1]){
   const x=stair+d*(w*.5-.028);
   rail(r,[[x,cut],[x,end]],M/2,false,false);
   r.wall(x, -6.667,.272,11.967,-.142,.731,shade)
  }
  for(let [z,Z,y,top]of [[lo,cut,0,M/2],[end,hi,M/2,M]]){
   for(let i=0;i<14;i++){
    const v=lerp(z,Z,i/14),h=lerp(y,top,(i+1)/14);
    r.box(stair,h-.057,v+.005,w-.158,.051,.026,0x494b4a);
    if(i%3===0)r.lamp(stair+2.836,h-.085,v-.02,.124,.041,.039,0xffebaf)
   }
   for(let i=0;i<=4;i++){
    const v=lerp(z,Z,i/4),h=lerp(y,top,i/4);
    r.round(stair,h+.519,v,.027,1.012,steel);
    r.hit(stair,h-.122,v,.061,1.103,.128)
   }
   r.beam([stair,y+1.013,z],[stair,top+1.013,Z],.037,silver,'rod')
  }
  r.beam([stair,M/2+1.013,cut],[stair,M/2+1.013,end],.037,silver,'rod');
  // Side returns are solid below the stringers, leaving no wedge
  // beneath the steps where a player can accidentally become stuck.
  for(let j=0;j<18;j++){
   const v=lerp(lo,hi,(j+.5)/18),h=Math.max(.261,lerp(0,M,(j+.184)/18)-.38);
   r.wall(stair,v,6.339,.693,-.43,h,0x777671)
  }
  trim(r,-48.318,-5.728,3.436,13.948,5.457,0,0xd2c4b1);
  trim(r,-38.439,-7.157,2.946,11.099,4.273);
  bin(r,-39.426,0,-13.217);
  // Deep horizontal shadow and warm soffit over the lower passage.
  pool(r,-33.143,-9.129,3.664,10.348,7.901,4,2,0xf4f0e8);
  r.box(-33.237,3.317,-12.945,10.128,.436,.223,white);
  r.lamp(-33.271,3.478,-12.626,9.726,.051,.056,0xffedc5);
  trim(r,-29.064,-10.735,3.917,4.208,5.342);
  trim(r,-21.882,-9.508,10.565,1.803,3.958);
  trim(r,-31.65,-1.193,10.872,1.318,4.526);
  trim(r,-37.736,.344,3.681,5.056,4.554);
  trim(r,-20.553,-1.71,11.349,.708,4.523);
  pool(r,-25.349,-5.267,3.527,11.452,6.627,4,2);
  sign(r,'←    MD1     /     LIFT  LOBBY',-31.547,1.664,-1.889,3.64,PI,'TAHIR  FOUNDATION  BUILDING','#756250');
  // Actual sliding doors before the vestibule. The approach is level.
  r.sideDoor(-24.229,0,-5.323,2.814,2.664,-1,'MD1     /     LIFT  LOBBY','TAHIR   FOUNDATION   BUILDING');
  for(let v of [-8.061,-2.622])trim(r,-24.24,v,.276,.823,3.628);
  sign(r,'MD1',-48.622,2.732,-12.831,2.314,PI,'SCIENCE  DRIVE   2');
  // Light limestone landmark beside the NUS name on the outer steps.
  r.print.sign('T A H I R',-29.184,2.197,-12.857,3.664,.758,PI,'#dcc7b3','#725541','F O U N D A T I O N   B U I L D I N G')
 }
 function vestibule(s,r){
  r.deck=0;
  // Walk along the inside of the glazed strip to the passenger lift.
  glazing(r,[[-17.04,-9.381],[32.917,-9.381]],.023,4.258,1.514,steel,null,false);
  for(let i=0;i<13;i++){
   const u=-15.782+i*3.825;
   r.box(u,2.157,-9.513,.172,4.236,.328,silver);
   r.box(u,1.148,-9.477,3.886,.037,.021,white)
  }
  pool(r,-11.122,-5.126,4.17,16.662,8.329,6,3);
  vent(r,12.079,2.638,-9.551,14.332,2.813);
  trim(r,2.637,-5.41,.534,7.959,4.251);
  r.wall(17.973,-2.011,30.657,2.675,-.749,8.339,0xbcbab3);
  trim(r,-2.288,-1.112,9.71,1.379,4.263);
  r.wall(33.184,-4.273,.341,10.316,0,8.711,shade);
  for(let j=0;j<4;j++){
   const x=-19.523+2.396*j;
   r.lamp(x,3.987,-4.025,1.656,.074,.101,0xffefdd)
  }
  // Low seats and red back panels seen through the first set of doors.
  for(let [i,x]of [-20.93,-18.56,-7.518].entries()){
   const z=i===2?-7.83:-2.801,k=i===2?-1:1;
   r.part('fabric',x,.354,z,2.137,.283,.738,i===1?0x42413d:0x963329);
   r.part('fabric',x,.683,z+k*.312,2.135,.552,.131,i===1?0x515258:0xb24535);
   for(let d of [-1,1]){
    let u=x+.627*d;
    r.box(x+.865*d,.124,z,.041,.248,.626,black);
    r.action(u,0,z-k*.642,1.521,'坐在等候区',()=>Venues.sit(r.v(u,1.259,z),r.site.angle+(k>0?0:PI),true),.263)
   }
   r.hit(x,0,z,2.157,.891,.757)
  }
  for(let x of [-16.669,-6.665])BizFoyer.plant(r,x,0,-2.981,1.63,0x777877);
  r.print.sign('K E N T   R I D G E',-19.786,2.125,-2.075,3.892,1.748,PI,'#913223','#ffedce','S C I E N C E   D R I V E   2');
  trim(r,-7.813,-1.877,5.354,1.281,4.057);
  r.wall(21.091,-6.196,21.793,5.817,0,3.883,0xb5c5c5);
  r.print.sign('MD 1',-5.677,2.134,-2.528,1.019,.558,PI,'#244353','#fffcf3');
  // Plate and primary support line below the tower.
  for(let x of [-22.451,-2.32,7.537,16.79,26.65]){
   r.wall(x,-8.818,.728,.936,.034,8.51,0xc3c1be);
   r.lamp(x,3.357,-9.314,.128,.295,.075)
  }
  for(let x of [-23.827,-9.184,10.427,26.814])r.lamp(x,3.981,-10.414,6.133,.093,.103,0xfff5e3);
  // First-storey rear is a bank at the upper street. The lobby and
  // the stairs use different levels on the same patch of terrain.
  r.wall(-26.763,2.551,24.008,4.853,-1.181,5.656,0xa7a7a5);
  r.wall(2.48,2.551,26.112,4.853,-1.181,5.656,0xa7a7a5);
  r.wall(liftX,3.378,4.209,3.183,-1.181,5.656,0xa7a7a5)
 }
 function lift(s,r){
  const x=liftX,z=liftZ,stop=[0,M,U],levels=['1','2','3'];
  const desc=[
   ['门厅与食堂方向','Main foyer   /   The Frontier'],
   ['雨棚与连廊','Link to MD2   /   Science Drive 2'],
   ['教学区与 LT37','Learning Wing   /   Lecture Theatre 37']
  ];
  r.mdLift=new GalleryLift(r,x,z,PI,'MD1',levels,stop,[2.984,2.984,2.984],[0,0,0],desc);
  for(let d of [-1,1])r.wall(x+2.078*d,z+1.895,.266,4.311,-.071,U+4.137,clad,'travertine');
  r.wall(x,z+4.023,4.379,.222,-.126,U+4.282,clad,'travertine');
  for(let i=0;i<3;i++){
   let y=stop[i];
   r.wall(x,z,4.293,.352,y+3.258,1.317,clad,'travertine');
   r.lamp(x,y+3.477,z-.256,3.763,.058,.087);
   r.box(x+2.668,y+1.624,z,1.191,3.148,.323,clad);
   r.print.sign(levels[i],x+2.632,y+2.05,z-.185,.729,.719,PI,'#dcc6ad','#614838');
   r.print.sign(i===2?'←  LT37':i?'MD2  →':'FOYER',x+2.632,y+1.42,z-.187,1.11,.38,PI,'#264158','#fffdf6');
   r.box(x-2.649,y+1.727,z,1.251,3.359,.299,clad);
   r.print.sign('MD1',x-2.63,y+1.701,z-.167,1.024,.556,PI,'#dbc6ae','#292a21','T A H I R');
   r.hit(x+2.696,y,z,1.219,3.242,.341);
   r.hit(x-2.721,y,z,1.291,3.342,.348)
  }
 }
 function build(s,r){approach(s,r);vestibule(s,r);lift(s,r)}
 return {build,deck,trim,sign,hung,pool,vent,bin,stair,liftX,liftZ}
})();
