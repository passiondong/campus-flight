'use strict';
// Public circulation, glazed lift hall, stair and the east drop-off.
// Five floors are modelled. Offices are represented by their entrances.
const SixteenLobby=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;
 const stone0=0xbdb8ad,metal=0x27292d,plaster=0xe8e8e4,sky=0xafaead,oak=0x9a6943;
 const plate=(r,lo,z,hi,v,y,k='tile',c=stone0,d=.257)=>r.floor(.5*(lo+hi),.5*(z+v),hi-lo,v-z,y,d,c,k);
 function floorplan(s,r){
  const shaft=[[5.234,-53.126],[9.117,-53.126],[9.117,-49.008],[5.234,-49.008]];
  const stairs=[[3.612,-47.457],[11.272,-47.457],[11.272,-42.125],[3.612,-42.125]];
  const gallery=[[3.187,-60.49],[17.972,-60.49],[17.972,-42.477],[42.917,-42.379],[42.917,-28.567],[3.187,-28.567]];
  const lobby=[[3.187,-60.49],[17.972,-60.49],[17.972,-42.379],[3.187,-42.061]];
  const loop=[[17.786,-63.385],[38.652,-63.385],[38.652,-42.463],[17.786,-42.463]];

  seaPlate(s,[lobby,shaft],-2.217,-.016,stone,stone0,dark);
  seaPlate(s,[gallery,stairs,shaft],L-.343,L,stone,stone0,plaster);
  for(let y of [U,F,N])seaPlate(s,[gallery,shaft],y-.344,y,stone,stone0,plaster);
  for(let y of [U,F])seaPlate(s,[loop],y-.356,y,stone,stone0,plaster);
  for(let y of [F+delta,N+delta])seaPlate(s,[gallery],y-.363,y-.116,stone,white,plaster);
  // Upper lobby air space between the landing and the facade.
  for(let y of floors){
   for(let [x,z,w,d]of [[5.261,-51.059,.207,4.256],[7.061,-53.012,3.701,.204],[7.061,-49.121,3.703,.191]])
    r.wall(x,z,w,d,y-.089,4.122,plaster);
   r.wall(9.073,-51.061,.251,4.192,y+3.353,.859,stone);
   r.wall(4.25,-51.244,1.966,4.761,y,3.881,0xdad5c9)
  }
  for(let y of [0,L]){
   r.wall(10.453,-60.256,14.48,.213,y,4.031,plaster);
   r.wall(3.378,-50.686,.197,18.553,y,4,plaster);
   if(!y)r.wall(10.448,-42.001,14.352,.178,0,3.721,plaster)
  }
  for(let y of [L,U,F,N]){
   // Public landing and return aisle.
   for(let [x,z,w,d]of [[3.519,-35.536,.242,14.163],[42.844,-35.37,.273,14.283],[30.567,-42.441,24.184,.226]]){
    r.wall(x,z,w,d,y,4.009,plaster)
   }
   if(y>L){
    r.wall(10.494,-60.263,14.337,.336,y,4.062,plaster);
    r.wall(3.414,-51.154,.194,19.328,y,3.872,plaster);
    r.wall(23.052,-28.672,39.832,.227,y,4.136,plaster)
   }
  }
  r.wall(16.244,-28.654,24.074,.237,L,U-L,plaster);
  r.wall(38.742,-28.654,8.5,.224,L,U-L,plaster);
  r.door(31.361,L,back,3.667,2.874,1,'S16   /   LEVEL 2','LIFT   •   LT 31');
  r.wall(31.356,back,6.214,.236,L+3.859,.378,shell);
  r.lift16=new GalleryLift(r,lift[0],lift[1],-PI/2,'S16',['1','2','3','5','9'],floors,[3.323,3.323,3.389,3.387,3.379],[0,-.836,0,0,0],[
   ['理学院 · 落客区','Science Drive 1'],['通往食堂','The Frontier'],['科学讲堂','LT31'],['五层接待区','Faculty of Science'],['会议室走廊','S16-09-04']])
 }
 function lower(s,r){
  const X=17.911,z=-51.61;
  r.sideDoor(X,.004,z,2.867,2.502,1,'LIFT LOBBY','S16   /   SCIENCE');
  const corner=[[X,-60.31],[X,-54.019]];
  glazing(r,corner,0,U-.427,1.392,ink,null,false);
  glazing(r,[[X,-54.019],[X,-49.203]],L-.236,U-.427,1.336,ink,null,false);
  const end=[[X,-49.203],[24.197,-42.711],[58.214,-42.711]];
  glazing(r,end,0,U-.351,1.577,metal,null,false);
  for(let [a,b]of [[X,-60.181],[X,-49.17],[24.123,-42.723],[31.294,-42.613],[38.467,-42.648]]){
   r.round(a,3.692,b,.325,7.444,white);r.hit(a,0,b,.613,7.533,.613)
  }
  for(let y of [.144,2.698,L-.247,L+.046,U-.693]){
   slat(r,[X,-60.536],[X,y<2.199?-54.011:-49.163],y,.092,.157,metal);
   for(let j=0;j<2;j++)slat(r,end[j],end[j+1],y,.068,.169,metal)
  }
  // The interior walk runs behind a transparent mezzanine above
  // the lower glass doors. A chamfer turns toward the car drop-off.
  seaPlate(s,[[[17.89,-49.121],[24.057,-42.607],[17.866,-42.23]]],L-.267,L,stone,stone0,plaster);
  r.wall(52.207,-42.606,15.489,.236,0,U,coat);
  for(let j=0;j<12;j++){
   let x=39.489+j*1.769;
   r.box(x,1.901,-42.937,1.717,3.333,.123,0x35434a);
   r.part('glass',x,1.884,-43.019,1.632,3.189,.063,0x869696);
   for(let y of [.574,3.229])r.box(x,y,-43.109,1.883,.069,.116,silver)
  }
  for(let x of [39.976,45.196,51.864,57.654])s.post(x,1.584,-43.609,.232,5.937,white);
  for(let y of [L,L+.099,U-.27])support(s,49.106,y,-43.447,21.698,.321,1.697,0xc5cbd2);
  for(let i=0;i<5;i++){
   let x=5.041+i*2.775;
   for(let j=0;j<4;j++){
    let z=-58.512+j*4.314;
    if(z> -47.4&&x<11)continue;
    r.lamp(x,L-.371,z,.526,.045,.508,0xfff6e4)
   }
  }
  for(let [x,z]of [[15.425,-45.54],[5.073,-57.321],[4.827,-54.452]]){
   BizFoyer.plant(r,x,.017,z,2.187,0x577045)
  }
  r.buttonSign('LIFTS   /   S16','LT31   3F     •     FACULTY    5F',11.519,2.464,-60.087,4.713,.829);
  r.wall(13.697,-59.618,5.491,.537,0,.473,oak,'wood');
  for(let x of [12.32,14.881])r.action(x,0,-59.09,1.531,'坐在电梯厅等候',()=>Venues.sit(r.v(x,1.237,-59.624),r.site.angle+PI,true));
  r.box(16.118,2.931,z, .093,.43,3.119,navy);
  r.print.sign('←  2   /   THE FRONTIER',16.182,2.923,z,3.036,.397,PI/2,'#20345a','#fef4dd')
 }
 function stairs(s,r){
  // Offset flights line up with the two white columns behind the foyer glass.
  const a=11.281,b=5.967,t=-46.076,u=-43.463,half=L/2;
  steps(r,a,t,b,t,0,half,2.45,12,true,0xb5b3ab);
  plate(r,3.588,-47.46,5.989,-42.075,half,'tile',0xb8b8b3,.214);
  steps(r,b,u,a,u,half,L,2.421,12,true,0xbdb9af);
  rail(r,[[b,-47.397],[3.741,-47.395],[3.744,-42.142],[b,-42.142]],half,false,false);
  rail(r,[[a,-42.079],[3.664,-42.083],[3.651,-47.422],[a,-47.422],[a,-44.812]],L,false,false);
  r.wall(6.72,u,8.791,2.437,0,1.878,shell);
  for(let j=0;j<12;j++){
   let x=lerp(a,b,(j+.5)/12),h=half*(j+.16)/12;
   r.wall(x,t,(a-b)/12+.016,2.388,-.184,h+.125,0xb7b5af)
  }
  r.wall(11.123,u,.244,2.567,0,3.263,coat);
  r.print.sign('2      ↑',11.261,2.016,u,2.107,.732,PI/2,'#dcddd6','#1d3242','THE FRONTIER');
  // Second-level student connection.
  for(let j=0;j<5;j++){
   let x=6.618+j*6.752;
   for(let k=0;k<4;k++){
    let z=-58.621+k*5.9;
    if(x>17.681&&z< -42.16)continue;
    r.lamp(x,U-.392,z,2.521,.061,.148,0xfff6e4)
   }
   for(let z of [-38.083,-34.145,-30.624])r.lamp(x,U-.39,z,2.537,.052,.153,0xfff6e4)
  }
  for(let x of [8.116,15.238,22.37,36.818]){
   r.wood(x,L+.435,-30.238,4.711,.114,.573,oak);
   r.hit(x,L,-30.223,4.716,.493,.586);
   for(let d of [-1,1]){
    r.box(x+d*2.156,L+.229,-30.238,.108,.387,.551,metal);
    r.action(x+d*1.041,L,-30.536,1.581,'坐在二楼连廊',()=>Venues.sit(r.v(x+d*1.041,L+1.22,-30.235),r.site.angle,true),.165)
   }
  }
  for(let [x,z]of [[26.448,-29.852],[33.999,-29.752],[4.472,-30.329],[14.228,-59.258]])BizFoyer.plant(r,x,L,z,2.167,green);
  for(let j=0;j<3;j++){
   const x=20.83+j*6.012;
   r.wood(x,L+1.748,-42.229,5.924,2.632,.193,cream);
   const col=['#30445f','#245451','#8c4835'][j];
   r.print.sign(['01    /    FRONTIER','02    /    SCIENCE','03    /    LIBRARY'][j],x,L+2.17,-42.116,5.441,1.247,0,col,'#fff6e0',['Academic Green','Lecture Theatre 31','Medicine + Science'][j])
  }
  for(let [x,z,t,rot]of [[13.416,-41.659,'THE  FRONTIER     →',PI],[21.501,-35.567,'THE  FRONTIER    ↑',-PI/2],[25.166,-35.69,'↑     LIFTS   /   LT31',PI/2]]){
   r.box(x,L+2.987,z,2.847,.421,.116,navy,rot);
   r.print.sign(t,x+.067*Math.sin(rot),L+2.987,z+.067*Math.cos(rot),2.797,.388,rot,'#1c304e','#fff6e6')
  }
 }
 function build(s,r){floorplan(s,r);lower(s,r);stairs(s,r)}
 return {build,plate}
})();
