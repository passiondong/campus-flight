'use strict';
// BBA tour stops. The white wall, two timber honour boards, orange
// safety strip, yellow soffit and tiled floor are visible in the guide.
// The writing is abstract. No lists of real students are reproduced.
const BbaClub=(()=>{
 const {U,V,H,T:roof}=BizTwo;
 const {glazing,chair}=HonStudy;
 const {boards}=ArtsLink;
 const white=0xf6f2e9,cream=0xebe6de,ash=0xbbb2a3,iron=0x332e2b,navy=0x182d44,rail=0x7d7b75,
  honey=0xdcad33,orange=0xe18b1f,slate=0x4e4944,gold=0xc5904f,teak=0x793e23,
  oak=0xb47946,hat=0x77513d,brick=0x8a5544;
 function register(r,x,y,z,k){
  r.wood(x,y+1.927,z,1.114,1.526,.072,teak);
  for(let j=0;j<11;j++){
   const h=.221-j*.017;
   r.wood(x,y+2.701+j*.014,z,1.102-j*.056,.025,.069,j%3?0x703922:teak)
  }
  r.print.sign('NUS   BUSINESS',x,y+2.606,z+.045,1.079,.274,0,'#76391d','#f5dd9a',k?'STUDENTS’  CLUB':'SCHOOL');
  for(let i=0;i<16;i++){
   const a=y+1.236+i*.074;
   r.wood(x,a,z+.039,1.063,.067,.017,i%3===0?0x754025:0x71361e);
   r.box(x-.456,a,z+.053,.081,.01,.009,gold);
   r.box(x-.108,a,z+.053,.392+r.rand()*.162,.008,.009,i%2?0xb97a4b:0xba8451);
   r.box(x+.33,a,z+.053,.193+r.rand()*.142,.008,.009,gold)
  }
 }
 function meet(r,y,x,z){
  r.part('ashFloor',x,y-.03,z,7.493,.085,6.708,0xb29771);
  for(let j=0;j<2;j++){
   const a=x-1.536+j*3.094;
   r.wood(a,y+.762,z,2.234,.067,1.572,oak);
   r.hit(a,y,z,2.253,.826,1.559);
   for(let k of [-1,1]){
    r.box(a+k*.993,y+.38,z,.064,.743,1.434,rail);
    for(let i of [-1,1]){
     const u=a+i*.528,v=z+k*1.091;
     const guest=j===0&&k===-1&&i===-1;
     chair(r,u,y,v,k,guest?['bbclubguest','Inez']:null,false,'在社团活动桌旁坐下');
     if(!guest)r.actions.at(-1).bySeat=true;
     if(guest){r.npc.at(-1).job='学生社团成员';KentReading.openBook(r,u,y+.799,z-.554,k)}
    }
   }
   EducationCentre.cup(r,a+.489,y+.801,z+.041);
   if(j===0)EducationCentre.laptop(r,a+.563,y+.8,z-.387,-1);
   else{
    for(let i=1;i<=4;i++)r.wood(a-i*.071,y+.798+i*.029,z+.251,.485,.025,.357,i%2?0x616850:0xead49d,-.058*i)
   }
  }
 }
 function club(s,r){
  const x=9.133,z=-1.855,y=U,h=3.219;
  const lo=x-2.139,hi=x+4.941;
  r.wall(x-1.522,z,1.291,.193,y,h,white);
  r.wall(x+2.911,z,4.084,.203,y,h,white);
  r.wall(x,z,1.821,.194,y+2.679,h-2.677,white);
  r.wall(lo,-5.589,.149,7.691,y,h,white);
  r.wall(hi,-5.512,.162,7.623,y,h,white);
  r.box(x+2.904,y+.081,z+.111,4.054,.162,.066,0x786655);
  r.box(x-1.541,y+.081,z+.111,1.271,.162,.066,0x786655);
  for(let k of [-1,1]){
   r.box(x+.872*k,y+1.331,z+.018,.061,2.69,.179,slate);
   r.box(x,y+1.335+1.315*k,z+.041,1.793,.074,.148,rail)
  }
  // One sliding leaf is recessed in the right side of the wall.
  const w=1.705,a=new T.Group(),door={x,y,z,w,single:true,parts:[[1,a]],open:0};
  r.doors.push(door);r.root.add(a);a.position.set(x,y,z);
  const g=new T.BoxGeometry(),pane=new T.MeshStandardMaterial({color:0x95b5ba,opacity:.354,transparent:true,depthWrite:false,roughness:.346,metalness:.241});
  const red=new T.MeshStandardMaterial({color:orange,emissive:0x492008});
  const metal=new T.MeshStandardMaterial({color:rail,metalness:.46,roughness:.387,emissive:0x161616});
  function part(x,y,z,l,h,d,m){
   const t=new T.Mesh(g,m);t.scale.set(l,h,d);t.position.set(x,y,z);a.add(t)
  }
  part(0,1.353,0,w,2.664,.047,pane);
  part(0,1.319,.018,w,.061,.048,red);
  part(.616,1.172,.13,.042,.817,.041,metal);
  part(0,2.616,0,w,.052,.061,metal);
  for(let v of [.817,1.551])part(.613,v,.079,.033,.047,.123,metal);
  r.box(x+3.049,y+2.979,z+.151,.96,.466,.079,navy);
  r.print.sign('BIZ2',x+3.046,y+2.992,z+.203,.935,.443,0,'#152130','#fffdeb','4TH   STOREY');
  for(let j=0;j<2;j++)register(r,x+1.513+j*1.239,y,z+.169,j);
  r.box(x-1.543,y+1.481,z+.163,.946,.636,.067,slate);
  r.box(x-1.544,y+.923,z+.155,.964,.449,.059,0x996e4f);
  r.print.sign('Bizad',x-1.548,y+.967,z+.205,.887,.387,0,'#836044','#f6e4cb','STUDENTS’   CLUB');
  r.part('disc',x-1.831,y+3.119,z+.291,.104,.105,.104,slate);
  r.print.sign('Bizad Club',x+.86,y+2.104,-9.223,3.236,.733,0,'#193450','#fbe5bd','NUS   BUSINESS   SCHOOL');
  r.wall(x+1.39,-9.355,7.067,.233,y,h,cream);
  meet(r,y,x+1.039,-5.59);
  BizFoyer.plant(r,x-1.379,y,-7.983,1.666,0x886245)
 }
 function stairs(s,r){
  // Timber doors either side of the stair to level 5. Recess the two
  // open leaves in the side walls to keep the centre of the run clear.
  const x=16.927,z=-6.559,y=U;
  for(let k of [-1,1]){
   let v=z+k*1.565;
   r.wood(16.922,y+1.643,v,.193,3.276,.123,oak);
   r.wood(16.484,y+1.432,v,.944,2.872,.118,0xb97840);
   r.hit(16.484,y,v,.947,2.872,.122);
   r.box(16.273,y+1.197,v-k*.077,.219,.063,.044,rail);
   r.wood(20.266,y+1.761,v,6.559,3.523,.166,k===1?0x925d3b:oak);
   for(let i=0;i<5;i++){
    const a=17.337+i*1.35;
    r.box(a,y+1.807,v-k*.087,.018,3.657,.012,hat)
   }
   r.box(23.507,y+2.812,v,.163,2.143,.114,rail)
  }
  r.wood(x,y+3.089,z,.218,.273,3.256,oak);
  r.box(x-.134,y+2.96,z,.036,.446,2.377,navy);
  r.print.sign('LEVEL 5    ↑',x-.162,y+2.965,z,2.275,.438,-PI/2,'#233955','#fff5df','THE PULSE   /   BBA');
  // A painted round directional sticker on the tiled approach.
  const v=-3.181,u=15.451;
  r.part('disc',u,U+.031,v,.411,.009,.407,navy);
  r.box(u,U+.041,v+.04,.041,.01,.511,cream,-.23);
  for(let a of [-1,1])r.box(u-a*.081+.052,U+.043,v-.124,.035,.011,.204,cream,-.23+a*.746);
  r.part('quarry',u,U-.054,-4.078,2.469,.146,8.394,brick);
  r.wood(25.229,V-1.531,-4.959,.732,.994,1.301,oak);
  r.part('glass',25.896,V-.143,-4.954,.057,2.367,4.663,0xaad3dc);
  for(let a of [-1,1])r.box(25.809,V-.157,-4.954+a*1.521,.063,2.275,.084,rail)
 }
 function pulse(s,r){
  const x=11.821,z=2.321,y=V,h=3.211,edge=4.066,end=22.927;
  r.wall(7.24,z,6.426,.202,y,h,white);
  r.wall(18.032,z,9.776,.202,y,h,white);
  r.wall(edge,6.128,.182,7.696,y,h,white);
  r.wall(end,6.128,.182,7.696,y,h,white);
  r.wall(x,z,2.799,.172,y+2.566,h-2.564,cream);
  const door={x,y,z,w:2.712,parts:[],open:0};
  r.doors.push(door);
  const g=new T.BoxGeometry();
  const glass=new T.MeshStandardMaterial({color:0xb5c6ca,opacity:.316,roughness:.307,metalness:.253,transparent:true,depthWrite:false});
  const grey=new T.MeshStandardMaterial({color:rail,metalness:.466,roughness:.337,emissive:0x17181a});
  const stripe=new T.MeshStandardMaterial({color:orange});
  for(let k of [-1,1]){
   const layer=new T.Group();
   const leaf=(x,c,z,w,h,d,m=grey)=>{const q=new T.Mesh(g,m);q.position.set(x,c,z);q.scale.set(w,h,d);layer.add(q)};
   leaf(0,1.286,0,1.327,2.539,.053,glass);
   leaf(0,1.117,0,1.339,.065,.061,stripe);
   leaf(-k*.51,1.241,-.093,.038,.865,.044);
   for(let a of [-1,1]){
    leaf(a*.651,1.285,0,.039,2.56,.072);leaf(0,1.277+1.247*a,0,1.312,.051,.076)
   }
   layer.position.set(x+k*.679,y,z);door.parts.push([k,layer]);r.root.add(layer)
  }
  r.print.sign('THE   PULSE',x,y+2.86,z-.101,3.314,.504,PI,'#eae7dd','#212d43','BIZ2    /    5-16');
  r.box(x+1.717,y+1.26,z-.126,.209,.409,.063,iron);
  r.lamp(x+1.716,y+1.373,z-.167,.131,.042,.01,0x97ffc9);
  r.print.sign('5-16',x+2.373,y+1.94,z-.116,.737,.292,PI,'#1f344d','#fff9de');
  r.part('ashFloor',13.477,y-.033,5.919,18.713,.092,6.959,0xb49269);
  // The activity space and seating are an interpretation. Public
  // guidelines mention whiteboards. The game does not use campus cards.
  HonStudy.lid(r,13.47,6.021,y+h,18.538,7.289,6,2);
  r.box(19.216,y+1.629,z+.218,5.223,1.847,.145,slate);
  r.box(19.216,y+1.628,z+.302,5.147,1.771,.043,0xcad0cb);
  r.print.sign('IDEA    LAB',19.212,y+2.119,z+.343,2.599,.596,0,'#d1d6d0','#32515e','THE PULSE  /  STUDENT  PROJECTS');
  for(let k=0;k<8;k++){
   const u=17.447+.482*k;
   r.box(u,y+1.437,z+.362,.35,.36,.015,[0xebc860,0xbcdfca,0xef996e][k%3],0,0,k*.033-.13);
   r.box(u,y+1.497,z+.38,.21,.019,.012,slate)
  }
  r.wood(19.227,y+.724,z+.36,5.21,.064,.351,oak);
  r.hit(19.227,y,z+.315,5.217,.779,.34);
  for(let j=0;j<3;j++){
   const a=7.84+6.245*j;
   for(let i=-1;i<=1;i++){
    const u=a+i*1.184;
    r.part('fabric',u,y+.424,8.428,1.179,.312,.793,0x374b65);
    r.part('fabric',u,y+.779,8.813,1.175,.767,.169,0x2d4161,0,.127);
    r.wood(u,y+.183,8.44,1.141,.23,.764,hat);
    r.shade(u,y,8.43,1.23,.873);
    if(i===1&&j===1){
     r.npcAt('bbpulse',u,y+.073,8.408,0,'hiker','Jocelyn','商学院学生','reading');
     Object.assign(r.npc.at(-1),{seated:true,sofa:true,desk:false,shadowHeight:.031})
    }
    else{
     r.action(u,y,7.882,1.261,'在 The Pulse 休息',()=>Venues.sit(r.v(u,y+1.337,8.414),r.site.angle,true),.198,.254);r.actions.at(-1).bySeat=true
    }
   }
   r.hit(a,y,8.563,3.577,1.177,1.064);
   r.part('disc',a,y+.477,6.739,.937,.078,.612,cream);r.round(a,y+.235,6.739,.092,.481,rail);
   r.part('disc',a,y+.059,6.739,.464,.053,.331,iron);
   r.hit(a,y,6.749,1.711,.563,1.056);
   EducationCentre.cup(r,a+.416,y+.518,6.8);
   BizFoyer.plant(r,a+2.061,y,8.732,1.693,0x967462)
  }
  for(let j=0;j<4;j++){
   const x=5.571+j*1.269;
   r.wood(x,y+.732,3.079,1.269,.081,.776,oak);
   r.box(x-.527,y+.353,2.992,.053,.706,.64,rail);
   r.hit(x,y,3.079,1.267,.813,.768);
   chair(r,x,y,3.832,1);
   if(j===2)EducationCentre.laptop(r,x,y+.789,3.084,1)
  }
  BizFoyer.plant(r,22.16,y,4.482,1.657,0xbba477)
 }
 function office(s,r){
  const x=10.323,y=V,z=-1.751,h=3.189;
  r.wall(6.364,z,3.782,.179,y,h,white);
  r.wall(13.184,z,1.72,.163,y,h,white);
  r.wall(x,z,4.267,.207,y+2.729,h-2.699,cream);
  glazing(r,x-2.092,z,x+2.092,z,y,2.746,2);
  r.box(x,y+1.096,z+.061,4.113,.051,.042,orange);
  r.print.sign('NUS     BUSINESS     SCHOOL',x,y+1.934,z+.076,3.317,.402,0,'#7b8890','#fbfbf5');
  r.box(x-2.247,y+1.441,z+.119,.215,.424,.07,iron);
  r.print.sign('BBA   OFFICE',x-2.993,y+1.806,z+.129,1.336,.479,0,'#c5ae84','#262e38','LEVEL   5');
  r.wall(x,-7.044,8.06,.193,y,h,cream);
  r.wall(4.51,-5.412,.219,7.318,y,h,cream);
  r.wall(14.024,-5.345,.185,7.3,y,h,white);
  r.wood(x,y+.569,-5.046,5.787,1.144,.881,teak);
  r.box(x,y+1.144,-5.041,5.877,.071,.983,cream);
  r.print.sign('BBA   OFFICE',x,y+1.971,-6.917,3.47,.661,0,'#eae5dc','#252b37','NUS   BUSINESS   SCHOOL');
  for(let k of [-1,1]){
   r.box(x+k*.722,y+1.327,-4.759,1.184,.115,.717,iron);
   r.box(x+k*.722,y+1.474,-4.348,.917,.507,.054,cream);
   BizFoyer.plant(r,x+k*2.884,y,-3.342,1.467,0x856449)
  }
  r.action(x,y,z+.451,1.29,'查看办公室导览',()=>notice('本科办公室在这里，走廊另一侧是 The Pulse 学生休息区'),.243,2.168)
 }
 function build(s,r){
  r.fresh();club(s,r);stairs(s,r);pulse(s,r);office(s,r)
 }
 return {build}
})();
