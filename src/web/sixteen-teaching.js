'use strict';
// S16 hybrid teaching rooms, modelled after the publicly documented
// modular six-seat tables in 03-06 and 05-98 and solo desks in 03-07.
// Arrangement in relation to the lift is approximate.
const SixteenTeaching=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const bone=0xedece5,sky=0x28649a,oak=0x4d3631,black=0x242328,alloy=0xaeaeb0,plinth=0x554e4d;
 const backZ=-38.957;
 function wedge(){
  const s=new T.Shape();
  s.moveTo(-.056,-.09);s.lineTo(.056,-.09);s.lineTo(.596,-1.018);
  s.quadraticCurveTo(.633,-1.101,.527,-1.108);s.lineTo(-.508,-1.108);
  s.quadraticCurveTo(-.623,-1.101,-.598,-1.023);s.closePath();
  let o=new T.ExtrudeGeometry(s,{depth:.042,bevelSegments:1,bevelSize:.009,bevelThickness:.008,curveSegments:4});
  o.rotateX(-PI/2);return o
 }
 function seat(r,x,z,y,a,c,name,enabled=true){
  const p=ScienceLecture.axis(x,y,z,a);
  r.part('seatMesh',...p(0,.686,.194),.452,.384,.091,bone,-a);
  r.part('felt',...p(0,.449,0),.467,.089,.452,c,-a);
  r.part('stone',...p(0,.379,0),.436,.059,.413,bone,-a);
  for(let i of [-1,1]){
   r.beam(p(.143*i,.062,.191),p(.203*i,.417,.151),.026,alloy);
   r.beam(p(.186*i,.421,.151),p(.183*i,.672,.215),.027,bone);
   r.beam(p(.168*i,.421,-.141),p(.185*i,.041,-.195),.029,alloy);
   for(let j of [-1,1])r.box(...p(.181*i,.046,j*.195),.041,.068,.052,black,-a)
  }
  r.shade(x,y,z,.521,.416,.687,.291,a);
  if(enabled)SeminarKit.place(r,[x,y,z],a,name)
 }
 function pods(r,x,y,z,name,t){
  r.hit(x,y,z,2.217,.763,2.179);
  r.shade(x,y,z,1.831,1.763,.647,.556);
  for(let j=0;j<6;j++){
   const a=j*PI/3+t,p=ScienceLecture.axis(x,y,z,a);
   r.part('sciWedge',x,y+.737,z,1,1,1,0xe0dacf,-a);
   for(let i of [-1,1]){
    r.round(...p(.419*i,.398,.928),.026,.688,alloy);
    r.round(...p(.419*i,.047,.928),.035,.08,black)
   }
   r.round(...p(0,.379,.229),.031,.726,alloy);
   const [u,h,v]=p(0,0,1.455);
   seat(r,u,v,h,a,sky,name);
   r.hit(u,y,v,.454,.81,.468,false,a)
  }
 }
 function solo(r,y){
  for(let j=0;j<6;j++)for(let i=0;i<10;i++){
   const x=12.526+(i-4.5)*1.071+(i<3?-.975:i>6?.975:0),z=-31.286-j*1.119;
   r.box(x,y+.74,z,.812,.046,.571,bone);
   r.box(x,y+.533,z+.247,.591,.339,.052,0xbdbfc0);
   for(let k of [-1,1]){
    r.beam([x+k*.292,y+.707,z+.196],[x+k*.362,y+.043,z-.208],.048,alloy);
    r.beam([x+k*.323,y+.726,z-.147],[x+k*.361,y+.042,z+.228],.046,alloy);
    for(let s of [-1,1])r.box(x+k*.361,y+.041,z+s*.219,.059,.074,.083,black)
   }
   r.hit(x,y,z-.216,.837,.879,1.012);
   seat(r,x,z-.57,y,PI,0x788734,'S16-03-07',[0,2,3,6,7,9].includes(i))
  }
 }
 function board(r,x,y,z,w,sign,screen=false){
  r.box(x,y+1.799,z,w+.059,1.764,.088,screen?black:oak);
  r.box(x,y+1.799,z+sign*.064,w,1.696,.043,screen?0x1e1c23:bone);
  if(!screen)r.box(x,y+.943,z+.108*sign,w-.055,.043,.113,silver);
  else r.lamp(x-w*.381,y+.975,z+.089*sign,.026,.023,.021,0x86ccee)
 }
 function sideScreen(r,x,y,z,a=0){
  r.box(x,y,z,1.697,.987,.099,0x16161a,a);
  r.box(x+.072*Math.sin(a),y,z+.072*Math.cos(a),1.609,.892,.054,0x202331,a);
  r.box(x-.072*Math.sin(a),y,z-.072*Math.cos(a),1.609,.892,.054,0x202331,a)
 }
 function carpet(r,x,z,w,d,y,c){
  r.part('frCarpet',x,y+.007,z,w,.019,d,c)
 }
 function lab(r,y,t){
  const third=t===6,room=third?'S16-03-06':'S16-05-98';
  carpet(r,32.238,-33.897,20.819,9.891,y,third?0x815d59:0x43464e);
  r.wall(32.122,backZ,14.494,.201,y,3.532,bone);
  r.wall(41.792,backZ,2.171,.201,y,3.527,bone);
  r.wall(39.883,backZ,1.716,.201,y,3.551,bone);
  r.door(23.398,y,-38.959,1.865,2.514,-1,room,'HYBRID CLASSROOM');
  r.wall(21.663,-33.934,.198,10.153,y,3.604,white);
  for(let j=0;j<4;j++){
   const x=24.784+j*4.769;
   board(r,x,y,-28.931,4.689,-1);
   if(third||j%2)sideScreen(r,x+.843,y+1.789,-29.139,PI-.284);
   else sideScreen(r,x+.181,y+2.473,-29.203,PI)
  }
  if(third){
   board(r,31.926,y,-38.804,12.913,1);
   for(let i=0;i<3;i++)sideScreen(r,27.12+i*4.717,y+1.64,-38.549,.173)
  }else{
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    const x=25.758+j*5.448+k*1.759;
    r.box(x,y+1.925,-38.824,1.776,2.015,.106,0x242739);
    r.box(x,y+1.886,-38.746,1.697,1.945,.057,0x6c808c);
    r.box(x,y+2.318,-38.682,1.741,1.426,.049,0xb9b7b1);
    r.box(x,y+1.601,-38.665,1.745,.043,.081,alloy)
   }
   for(let i=0;i<2;i++)sideScreen(r,29.421+i*6.373,y+2.48,-38.243)
  }
  for(let i=0;i<6;i++){
   const z=-37.6+i*1.52;
   r.box(42.673,y+1.884,z,.139,2.186,1.587,ink);
   r.box(42.577,y+1.878,z,.087,2.073,1.45,third?0x262332:0x7a878e);
   r.part('glass',42.517,y+1.885,z,.022,2.031,1.44,0xa3bdd4)
  }
  for(let i=0;i<4;i++)pods(r,24.913+4.843*i,y,-31.326,room,0);
  for(let i=0;i<3;i++)pods(r,27.279+4.833*i,y,-36.288,room,PI/6);
  const x=40.526,z=-36.157;
  r.wall(x,z,1.372,.767,y,1.091,oak,'wood');
  r.box(x,y+1.107,z,1.541,.052,.818,black);
  r.box(x+.109,y+1.311,z-.177,.583,.372,.068,black);
  r.box(x-.126,y+1.144,z+.186,.416,.026,.126,alloy);
  seat(r,x,z-.681,y,PI,0xa14843,room);
  r.print.sign(room,21.922,y+2.113,-34.143,6.851,1.504,PI/2,'#ecece9','#383735','FACULTY  OF  SCIENCE');
  r.box(21.791,y+1.995,-34,.094,2.092,7.708,oak);
  r.box(21.855,y+1.996,-34,.044,1.972,7.633,bone);
  r.print.sign('09:26',42.433,y+2.889,-37.844,.841,.277,-PI/2,'#292b2a','#fff9db');
  SeminarKit.projector(r,36.178,y+3.344,-33.349);
  r.box(37.213,y+3.406,-36.294,1.262,.142,.615,silver)
 }
 function lecture(r,y){
  carpet(r,12.484,-33.932,17.698,10.04,y,0x484955);
  for(let [x,w]of [[3.854,.772],[12.545,10.722],[21.251,.797]])r.wall(x,-38.968,w,.22,y,3.569,bone);
  for(let x of [5.685,19.388])r.door(x,y,backZ,1.742,2.492,-1,'S16-03-07','HYBRID CLASSROOM');
  solo(r,y);
  for(let j=0;j<3;j++)board(r,7.023+5.491*j,y,-28.949,5.466,-1);
  for(let j=0;j<2;j++){
   const x=7.322+10.257*j;
   SeminarKit.projector(r,x,y+3.392,-33.346,-1)
  }
  for(let z of [-37.115,-33.934,-30.598])sideScreen(r,3.784,y+2.044,z,PI/2);
  for(let k=0;k<3;k++){
   const z=-37.158+k*3.272;
   r.box(21.529,y+1.823,z,.077,1.784,3.178,silver);
   r.box(21.474,y+1.817,z,.058,1.727,3.128,white)
  }
  r.wall(16.049,-29.863,1.441,.706,y,1.164,oak,'wood');
  r.box(16.096,y+1.334,-29.904,.575,.344,.087,black);
  r.box(16.067,y+1.184,-30.116,.469,.022,.139,alloy);
  for(let x of [6.441,11.943,17.479]){
   sideScreen(r,x,y+2.592,-38.514,-.132);
   r.box(x,y+3.167,-38.626,.142,.732,.117,black)
  }
  for(let j=0;j<6;j++){
   const x=5.424+2.62*j;
   r.box(x,y+.117,-29.087,2.588,.212,.126,0xaba8a4);
   r.box(x,y+.876,-29.062,.286,.019,.054,j%2?0x326895:0x9c3530)
  }
  for(let x of [5.773,19.382])r.print.sign('EXIT',x,y+3.16,-38.752,.853,.264,0,'#097466','#fdfdf2');
  for(let i of [0,1]){
   const x=8.384+i*8.272;
   r.round(x,y+3.011,-38.611,.158,.217,powder);
   r.box(x,y+2.927,-38.531,.227,.214,.124,ink)
  }
 }
 const powder=0xc2c1c1;
 function lounge(r,y){
  r.wall(9.244,-31.319,10.654,4.924,y,3.621,powder);
  r.wall(7.213,-36.23,6.442,4.967,y,3.623,white);
  for(let [x,z,w]of [[12.231,-33.932,4.297],[7.216,-38.798,5.667]]){
   r.print.sign(x<10?'LEVEL    05':'SCIENCE',x,y+1.862,z,w-.028,2.416,PI,'#2f465a','#fffaef',x<10?'S16    /    KENT RIDGE':'FACULTY  OF  SCIENCE');
   r.wood(x,y+.44,z-.397,w,.106,.695,oak);
   r.hit(x,y,z-.401,w,.51,.682);
   for(let i of [-1,1]){
    r.box(x+i*(w*.5-.388),y+.22,z-.417,.129,.392,.681,metal);
    r.action(x+i*.869,y,z-.898,1.384,'坐在五层长椅',()=>Venues.sit(r.v(x+i*.869,y+1.257,z-.423),r.site.angle,true))
   }
  }
  SixteenNine.table(r,17.491,-34.377,y,3,1.525);
  for(let [x,z]of [[20.349,-29.938],[15.593,-30.112],[11.302,-37.731],[4.211,-39.24]])BizFoyer.plant(r,x,y,z,2.115,0x5a713f)
 }
 const metal=0x393d42;
 function build(s,r){
  for(let y0 of [U,F]){
   const y=y0+.022;
   lab(r,y,y0===U?6:98);
   if(y0===U)lecture(r,y);else lounge(r,y);
   for(let x of [6.024,12.003,18.13,24.188,30.277,36.039,40.877]){
    for(let z of [-37.244,-34.463,-31.819,-29.775]){
     r.box(x,y+3.374,z,1.193,.079,.683,silver);
     r.lamp(x,y+3.318,z,1.156,.048,.64,0xfff9ec)
    }
   }
   r.box(15.933,y+2.934,-40.688,.144,.451,2.847,navy);
   r.print.sign(y0===U?'03-06     ↑':'05-98     ↑',15.842,y+2.94,-40.687,2.779,.429,-PI/2,'#21415f','#fffae9');
   r.print.sign('LIFTS   /   S16',16.023,y+2.94,-40.687,2.779,.429,PI/2,'#21415f','#fffae9');
   for(let j=0;j<4;j++)r.print.sign(['S16','SCIENCE','KENT RIDGE','NUS'][j],23.456+j*5.097,y+1.713,-42.312,4.588,1.818,0,['#25415a','#ab5630','#325552','#395865'][j],'#fff9db',y0===U?'LEARNING  SPACES    /    LEVEL  03':'LEARNING  SPACES    /    LEVEL  05')
  }
 }
 return {build,wedge}
})();
