'use strict';
// Split levels of the two northern colleges. The room programme is based
// on the student handbooks. Their placement within each floor is adapted.
const NorthRooms=(()=>{
 const {ivory,linen,white,clay,steel,grey,walnut,oak,teal,coal,navy,slat,steps,glazing,rail,silver}=CollegeSouth;
 const {piano,lower}=CollegeNorth;
 const {floor,wall,pier,garden,sign,link,path,awning}=CollegeGarden;
 const {uplight,plant,volume,couch,lamp}=CollegeRooms;
 const {table,seat,shelf,board}=AcaciaWorkshop;
 const bg='#fcf6e7',red='#793942',blue='#193952';
 const side=-25.073;
 function second(s,r,p){
  const {y,low,left,right,d,g,mid,span}=p;
  const m=y+piano,h=low-m;
  // The seminar level has wider bands of glazing and projecting jambs.
  for(let j of [-1,1]){
   const z=j*(g+d)/2;
   s.block(mid,z,span,d-g,m,h,0,0xf7f5ee,0xd8d5cf);
   for(let k=0;k<13;k++){
    const w=span/13,x=left+w*(k+.5),v=j*d;
    r.box(x,m+1.871,v+j*.041,w-.281,2.519,.089,0x416472);
    for(let i of [-1,0,1])r.box(x+i*w/3,m+1.871,v+j*.102,.056,2.577,.103,steel);
    r.box(x,m+2.371,v+j*.115,w-.25,.095,.087,silver);
    r.box(x,m+3.191,v+j*.269,w+.026,.152,.704,ivory);
    r.box(x-.499*w,m+2.011,v+j*.186,.231,3.997,.489,white)
   }
   for(let u of [-1,1]){
    const x=u<0?left:right;
    r.box(x+u*.062,m+1.845,z,.151,2.41,d-g-1.162,0x3e5864);
    for(let k=-3;k<=3;k++)r.box(x+u*.186,m+1.846,z+k*.83,.379,2.511,.119,0xe3e0de)
   }
  }
  r.box(mid,m-.173,0,span+.55,.317,2*d+.462,ivory);
  for(let j of [-1,1]){
   r.box(mid,m-.346,j*(d+.104),span+.74,.629,.433,ivory);
   for(let i=0;i<=10;i++){
    const x=left+.211+(span-.422)*i/10;
    if(x>15.24&&x<20.22||x> -8&&x< -3||x< -25&&j>0)continue;
    pier(r,x,y,j*(d+.041),piano-.19,.412)
   }
  }
 }
 function entry(r,p){
  const {y,d,isRC,right}=p,dir=isRC?1:-1,tone=isRC?blue:red;
  const V=dir*6.569,hero=isRC?'Residential College 4':'College of Alice & Peter Tan';
  const x=right-.35;
  floor(r,right-.154,right+2.33,-7.163,7.163,y+.005,0xd9d0bd);
  const end=isRC?34.423:33.73;
  const Y=CollegeNorth.at(r.s,end,0)+.087;
  path(r,right+2.241,0,end+.36,0,y+.003,Y,5.791,0xd6cdbf,7);
  const reach=right+2.876;
  r.box(x,y+3.603,0,6.688,.375,16.057,0xf7f4ef);
  r.part('wood',x,y+3.389,0,6.559,.076,15.77,0xa87e56);
  for(let z of [-7.396,-4.478,4.478,7.396])pier(r,x+1.593,y,z,3.513,.364);
  r.print.sign(hero,reach+.133,y+3.614,0,10.15,.559,PI/2,'#f3efe4','#263441');
  for(let i=-4;i<=4;i++){
   r.lamp(x+.131,y+3.331,i*1.589,2.111,.041,.088,0xffe0af)
  }
  for(let v of [-5.111,5.111]){
   const a=right+1.393;
   garden(r,a,y,v,1.642,3.159,.496);
   if(v<0)sign(r,a+1.038,y,v,PI/2,hero,isRC?'RC4   /   College Avenue East':'CAPT   /   College Avenue East',5.364)
  }
  for(let j of [-1,1]){
   const z=j*(d-.443);
   pier(r,22.381,y,z,3.852,.377);
   r.box(24.974,y+3.424,z,5.407,.389,.263,0xfffcf8);
   for(let k=0;k<3;k++){
    r.box(25.393,y+2.833+.162*k,z,4.799,.091,.198,steel)
   }
  }
  // A visible path from the lift towards the shared hall.
  r.buttonSign('DINING HALL',isRC?'CAPT   •   THIS WAY':'RC4   •   THIS WAY',18.243,y+3.196,dir*(d-.72),4.011,.606,isRC?PI:0);
  r.buttonSign('LIFT',isRC?'COLO   •   OASIS':'THE FLYING SEED',21.081,y+3.201,0,3.413,.583,PI*.5);
  for(let j of [-1,1]){
   let z=j*4.779;
   r.box(18.444,y+.012,z,.816,.022,5.96,0xb5a282);
   for(let u of [-1,1])r.box(18.444+u*.456,y+.013,z,.044,.023,5.96,0xa58d6f)
  }
  r.box(22.501,y+1.819,V,.303,3.581,4.774,ivory);
  r.hit(22.501,y,V,.277,3.566,4.68);
  r.print.sign(isRC?'RC4':'CAPT',22.668,y+2.151,V,4.361,2.612,PI/2,tone,bg,isRC?'RESIDENTIAL COLLEGE 4':'ALICE   •   PETER TAN');
  NorthLife.snacks(r,22.325,y,V,-PI/2,isRC?'DRINKS':'BERMUDA');
  // Seating, plants, the notice board near the housing desk.
  const z=-dir*6.31;
  r.wall(22.497,z,.239,4.961,y,3.685,teal);
  couch(r,21.793,y,z,-PI/2,3,0x754c40,0xdaa14f,'等候电梯');
  plant(r,21.867,y,z-1.886,1.67);
  r.print.sign('COLLEGE LIFE',22.632,y+2.694,z,4.788,.933,PI/2,'#355f5c','#fff7da','INTEREST GROUPS');
  for(let i=-3;i<=3;i++){
   const c=z+i*.62;
   r.box(22.636,y+1.545,c,.072,.876,.543,[0xd9a454,0xede2bd,0xc46253,0xdbd2bf][(i+4)%4]);
   for(let k=0;k<4;k++)r.box(22.684,y+1.833-k*.108,c,.04,k?.019:.098,.401,0x424549)
  }
  // Keep the inner shortcut around the core clear on both sides.
  for(let j of [-1,1]){
   for(let i=0;i<3;i++)r.lamp(11.208+i*2.664,y+3.584,j*4.829,1.043,.033,.186,0xffe8a7)
  }
 }
 function space(r,p,b,west,j,x,title,accent,window=true){
  const y=p.y-(b?lower:0),d=p.d-.477,a=west?side:-4.183,t=west?-7.812:8.702,z0=j*2.274,z1=j*d;
  const h=b?3.737:3.796,c=(z0+z1)*.5;
  const H=(d-2.223),W=t-a;
  const col=accent||0xd3c7b5;
  for(let u of [a,t])r.wall(u,c,.188,H+.07,y,h,ivory);
  if(window){
   glazing(r,[[a,z1],[t,z1]],y+.384,y+h,1.441,steel,null,false);
   r.wall((a+t)/2,z1,W,.171,y,.399,ivory);
   r.box((a+t)/2,y+.396,z1,W,.07,.251,silver);
   for(let i=0;i<4;i++)r.box(a+(i+.5)*W/4,y+2.95,z1+j*.142,W/4,.08,.1,silver)
  }else r.wall((a+t)*.5,z1,W,.24,y,h,ivory);
  for(let [u,v]of [[a,x-1.833],[x+1.833,t]]){
   if(v-u<.014)continue;
   if(b||!window)r.wall((u+v)/2,z0,v-u,.228,y,h,col);
   else{
    r.wall((u+v)/2,z0,v-u,.23,y,.828,col);
    glazing(r,[[u,z0],[v,z0]],y+.814,y+3.071,1.373,steel,null,false);
    r.wall((u+v)/2,z0,v-u,.24,y+3.066,h-3.046,col)
   }
  }
  r.door(x,y,z0,2.161,2.676,-j,title,p.isRC?'RESIDENTIAL COLLEGE 4':'CAPT',true);
  floor(r,a+.076,t-.075,Math.min(z0,z1),Math.max(z0,z1),y+.027,col,b?'wood':'frWalk',.047);
  uplight(r,(a+t)/2,y,c,W,H,h-.118,0xe6e2d7)
 }
 function stair(r,p){
  const {y,d}=p,b=y-lower;
  // Open-air return to B1 on the garden side of the building.
  const v=d+1.836;
  const a=-19.628,t=-10.178,z=d+3.921;
  floor(r,-27.018,a,d-.01,z,y,clay);
  steps(r,a,v,t,v,y,b,3.058,25,true,0xd3c0a2);
  floor(r,t,-3.036,d-.28,z,b+.007,0xd9d3c6);
  wall(r,-27.19,-2.954,z-.151,z+.09,b-3.142,lower+3.321,ivory);
  wall(r,-3.12,-2.917,d-.153,z,b-3.117,lower+3.193,ivory);
  wall(r,-26.999,-19.7,d-.193,z,b-1.014,lower+.812,0xc7c1b3);
  rail(r,[[a,z-.139],[-25.707,z-.139]],y);
  for(let j of [-25.579,-17.7,-10.409,-4.326]){
   r.box(j,b+2.071,z-.314,.319,7.011,.281,white);
   r.lamp(j,b+2.151,z-.491,.134,1.017,.089,0xffefc6)
  }
  r.box(-14.851,y+3.771,v,24.332,.313,4.156,white);
  r.part('wood',-14.742,y+3.593,v,24.146,.065,3.919,0xb38757);
  for(let j=0;j<11;j++)r.lamp(-25.76+j*2.131,y+3.541,v,.171,.062,.147,0xffefc8);
  r.buttonSign('B1',p.isRC?'THEME ROOMS   /   GYM':'THE WORKSHOP   /   THE ARENA',-7.927,b+2.334,z-.342,4.513,.948,PI);
  r.buttonSign('LEVEL   1','LOBBY   /   DINING HALL',-22.127,y+2.979,v,3.244,.586,PI*.5);
  // Cross the foot of the lightwell by the upper walk behind the stairs.
  link(r,[-25.658,z+1.263],[-1.522,z+1.263],y,2.756,0);
  for(let u of [-25.742,-1.676])link(r,[u,d-.162],[u,z+1.317],y,2.132,0);
  if(p.isRC)rail(r,[[-26.989,z+2.551],[-.188,z+2.551]],y,false,false);
  rail(r,[[-24.584,z+.154],[-2.659,z+.154]],y,false,false)
 }
 function provision(r,p){
  const {left,right,d,y,isRC}=p,b=y-lower;
  const end=20.749;
  floor(r,left-.138,right+.074,-d,d,y,0xd8d5cb,'tile',.286);
  floor(r,left-.067,end,-d,d,b,0xc7bba4,'tile',.232);
  wall(r,left-.103,end,-d+.14,d-.123,b-5.611,5.389,0xc1bdb6);
  wall(r,end-.124,end+.165,-d,d,b-.212,lower+.156,0xdcd6c5);
  wall(r,end+.004,right,-d+.133,d-.126,b-4.426,lower+4.149,0xc7c4ba);
  wall(r,left-.117,left+.156,-d,d,b-.233,lower+.051,0xcecec8);
  for(let j of [-1,1]){
   const v=j*(d-.27);
   r.wall((left+side)*.5,v,side-left,.216,b,lower,ivory);
   if(j<0)r.wall(-6.021,v,3.648,.281,b,lower,ivory);
   r.wall(14.736,v,12.126,.221,b,lower,0xcbbda8);
   if(j<0||isRC){
    // Retaining apron beneath a shaded side gallery.
    const from=-23.943,to=end+.04;
    for(let k=0;k<10;k++){
     const u=from+(to-from)*(k+.5)/10;
     r.box(u,b+.949,v+j*.204,3.619,1.786,.097,0x9a9b91)
    }
   }
   for(let i=0;i<4;i++){
    const u=13.394+i*1.931;
    r.lamp(u,b+3.737,j*4.594,.871,.061,.138,0xffedc7)
   }
   for(let i=0;i<2;i++){
    const h=i?y:b;
    for(let k=0;k<7;k++){
     const x=-23.413+k*4.566;
     r.lamp(x,h+3.676,j*1.473,1.664,.047,.149,0xfff1dc)
    }
   }
   r.box(15.98,b+1.246,j*7.236,6.22,2.499,1.612,0x8a7a6d);
   r.hit(15.98,b,j*7.236,6.22,2.499,1.612);
   for(let k=0;k<7;k++){
    const u=13.476+k*.835;
    r.box(u,b+1.269,j*6.344,.801,2.368,.215,0xcfbaa0);
    r.box(u-.216,b+1.217,j*6.206,.04,.387,.062,steel)
   }
  }
  r.buttonSign('THEME ROOMS','MUSIC   /   GAMES',7.582,b+3.109,0,3.424,.692,PI/2);
  r.buttonSign('LIFT','LEVEL 1   /   LOUNGES',9.421,b+3.112,0,3.434,.612,-PI/2);
  r.print.sign('B1',20.613,b+2.372,0,3.314,2.272,-PI*.5,isRC?blue:red,bg,'THEME ROOMS');
  r.wall(-6.024,-d+.177,3.624,.207,y,piano-.123,0xcfcec4);
  board(r,-6.031,y,-d+.362,3.522,'STUDENT LIFE',isRC?'RC4   /   COLLEGE DIARY':'CAPT   /   NEWS');
  for(let x of [-7.571,-4.328])pier(r,x,y,d-.236,3.819,.238);
  r.buttonSign('B1    ↖','STAIRS   /   LIFT   →',-24.067,y+3.21,0,3.417,.487,PI*.5)
 }
 function route(r,p){
  const {d,y,isRC}=p;
  // Two clear pedestrian bands; the 2nd leads underneath the building.
  for(let j of [-1,1]){
   const a=y-(j<0?lower:0);
   for(let i of [-1,1]){
    r.box(-8.591,a+.012,i*1.716,34.823,.017,.077,0x988166);
    r.box(18.321,a+.012,i*1.716,4.156,.016,.077,0x9c8b74)
   }
  }
  let c=isRC?'RC4':'CAPT';
  r.npcAt(isRC?'rc4-guide':'capt-guide',12.943,y,isRC?7.596:-7.591,PI/2,isRC?'walker':'hiker',isRC?'Rae':'Mel','带同学参观'+c+'的志愿者');
  for(let j of [-1,1])r.buttonSign(j===(isRC?1:-1)?'DINING  →':'←  LOBBY','COLLEGE AVENUE EAST',5.431,y+3.124,j*1.839,3.033,.541,-PI/2)
 }
 function build(s,p){
  const {isRC,y}=p;
  const r=new CollegeSouth.Commons(s,(isRC?'RC4':'CAPT')+' · 公共空间',0,2.793,y-lower,74,lower,43);
  r.viewBounds=[0,y,0,29.4,13.938];
  provision(r,p);second(s,r,p);entry(r,p);route(r,p);stair(r,p);
  space(r,p,true,true,-1,-13.781,isRC?'MUSIC ROOM':'TR2   BLACK BOX',0xc89e74,false);
  space(r,p,true,true,1,-13.727,isRC?'GAMES ROOM':'TR3   THE ARENA',0xb9ac99,false);
  space(r,p,true,false,-1,1.418,isRC?'GYM':'TR1   WORKSHOP',isRC?0x5e6264:0xdbd0be,false);
  space(r,p,true,false,1,1.622,isRC?'TR4   WORKSHOP':'SR 3',0xa7a39c,false);
  space(r,p,false,true,-1,-13.472,isRC?'COMMON LOUNGE':'THE FLYING SEED',0xb3926e);
  space(r,p,false,true,1,-13.721,isRC?'STUDY ROOM':'READING ROOM',0xbda994);
  space(r,p,false,false,-1,1.681,isRC?'OASIS':'MAIL ROOM',0xd0bc9b);
  space(r,p,false,false,1,1.435,isRC?'WORK SPACE':'COMMON ROOM',0xc9b596);
  NorthLife.decorate(r,p);
  r.finish();
  NorthGarden.build(s,p)
 }
 return {build}
})();
