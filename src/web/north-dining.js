'use strict';
// North Dining Hall. A broad skylight, dark louvres, large white fans,
// gallery tables, and a warm timber wall opposite the serving stations.
const NorthDining=(()=>{
 const {white,ivory,linen,clay,grey,steel,coal,dark,walnut,oak,navy,silver,rail,glazing,steps}=CollegeSouth;
 const {rc:Y,at}=CollegeNorth;
 const {pier,wall,floor,link,tree,garden,path,awning}=CollegeGarden;
 const x=-21.036,X=16.667,d=16.439,top=Y+6.421;
 class Room extends CollegeDining.Refectory{
  constructor(s){
   super(s,['UTown · North Dining Hall',-.061,0,Y,49,6.147,41]);
   this.diningName='CAPT × RC4';this.north=true;this.spinners=[];
   this.viewBounds=[0,Y+2.142,0,24.794,18.204]
  }
  contains(p){return p.x>x-.167&&p.x<21.177&&Math.abs(p.z)<d+.18&&p.y>Y-.396&&p.y<top+.272}
  update(dt,p,inside){
   super.update(dt,p,inside);
   if(inside||Math.abs(p.z)<35&&Math.abs(p.x)<36)for(let fan of this.spinners)fan.rotation.y+=dt*.593
  }
 }
 function ceiling(r){
  const y=top;
  for(let j of [-1,1]){
   const v=j*(d+4.579)*.5,depth=d-4.579;
   r.floor(-.067,v,42.508,depth,y,.322,0xc0bfb6,'stone');
   r.floor(j*14.709,0,13.212,9.173,y,.324,0xc9c8b8,'stone');
   r.wall(0,j*4.602,16.651,.188,y-.334,1.597,white);
   r.wall(j*8.193,0,.181,9.389,y-.331,1.596,ivory);
   r.wall(0,j*d,42.731,.23,y-.538,.939,ivory);
   r.wall(j*21.313,0,.247,d*2,y-.54,.941,ivory);
   r.box(0,y+1.284,j*4.616,16.671,.062,.337,steel);
   for(let k=0;k<4;k++){
    const base=y-1.021+.174*k;
    r.wood(-1.892,base,j*(d-.476),38.12,.129,.239,0x724733)
   }
  }
  r.part('glass',0,y+1.167,0,16.514,.069,9.311,0xa2b4af);
  r.hit(0,y+1.066,0,16.616,.144,9.324,true);
  for(let i=-6;i<=6;i++){
   r.box(i*1.343,y+1.248,0,.068,.145,9.291,steel);
   r.box(i*1.343,y+.935,0,.133,.177,9.252,white)
  }
  for(let j=-3;j<=3;j++)r.box(0,y+1.229,j*1.51,16.459,.139,.077,steel);
  // Slats change direction around the opening, as in the dining photographs.
  for(let i=0;i<75;i++){
   const u=-20.523+i*.496;
   if(Math.abs(u)<7.911){
    for(let j of [-1,1])r.wood(u,y-.687,j*10.428,.217,.484,11.694,0x553626)
   }else r.wood(u,y-.69,0,.215,.482,32.587,i%4?0x4c3228:0x694632)
  }
  for(let j of [-1,1])for(let i=0;i<3;i++){
   const v=j*(4.629+i*4.23);
   r.wood(-1.704,y-.698,v,37.212,.552,.193,0x41291f);
   for(let k=0;k<9;k++){
    r.box(-17.632+k*3.82,y-.961,v,.261,.08,.247,0x5f4536);
    r.lamp(-17.632+k*3.82,y-1.016,v,.204,.046,.186,0xffecc9)
   }
  }
  // One batch per rotating fan. Hub and suspension stay in the shell.
  const blade=new T.BoxGeometry(),m=new T.MeshStandardMaterial({color:0xf4f1e6,roughness:.62,emissive:0x6e604d});
  for(let [u,v] of [[-8.859,-8.66],[6.482,-8.693],[-8.843,8.651],[6.444,8.653]]){
   const h=top-1.614;
   r.part('rod',u,h+.572,v,.047,1.164,.047,ivory);
   r.part('disc',u,h-.022,v,.211,.284,.211,white);
   const fan=new T.InstancedMesh(blade,m,8),o=new T.Object3D();
   for(let j=0;j<8;j++){
    let a=PI*.25*j;
    o.rotation.set(.21,-a,0,'YXZ');o.position.set(Math.cos(a)*1.514,0,Math.sin(a)*1.514);o.scale.set(2.835,.043,.218);
    o.updateMatrix();fan.setMatrixAt(j,o.matrix)
   }
   fan.position.set(u,h,v);fan.name='North Dining Hall · ceiling fan';fan.rotation.y=v;
   r.root.add(fan);r.spinners.push(fan)
  }
 }
 function structure(r){
  floor(r,x,21.158,-d,d,Y,0xdad2bf,'tile',.314);
  wall(r,x+.037,21.134,-d+.179,d-.149,Y-8.916,8.604,0xccc5b5);
  for(let j of [-1,1]){
   const z=j*d,a=j>0?0:PI;
   glazing(r,[[-10.867,z],[7.391,z]],Y,top-.735,1.463,steel,null,false);
   glazing(r,[[12.648,z],[X,z]],Y,top-.735,1.369,steel,null,false);
   if(j<0)r.wall(x+.147,0,.296,2*d,Y,top-Y,ivory);
   wall(r,x,-10.893,z-.117,z+.124,Y,5.949,ivory);
   wall(r,7.381,12.689,z-.172,z+.169,Y+3.122,2.862,ivory);
   for(let u of [-10.886,-4.824,1.428,7.423,12.583,X]){
    pier(r,u,Y,z-.136*j,5.803,.432,0xf7f5ef);
    r.wood(u,Y+.739,z-.207*j,.462,1.491,.457,0x957359)
   }
   r.print.sign('NORTH  DINING  HALL',10.021,Y+3.483,z+j*.189,5.161,.649,a,'#503829','#ffe6b3','CAPT    •    RC4');
   r.buttonSign(j>0?'CAPT':'RC4',j>0?'LIFT  /  FLYING SEED':'LIFT  /  COMMON LOUNGE',10.011,Y+3.139,z-.308*j,4.431,.583,a+PI);
   r.wood(-15.976,Y+2.721,z-.239*j,9.712,5.462,.173,0xb57b52);
   r.print.sign('CAPT    /    RC4',-16.212,Y+3.886,z-.349*j,5.291,1.105,a+PI,'#925e3b','#fff6df','SHARED DINING HALL');
   DeckKitchen.service(r,-13.872,Y,z-1.011*j,a+PI);
   for(let i=0;i<2;i++)pier(r,-10.941+i*18.799,Y,j*7.679,5.786,.494);
   floor(r,7.621,12.312,j>0?16.3:-17.981,j>0?17.639:-16.268,Y-.009,linen);
   if(j<0)r.box(9.996,Y+3.821,-17.037,5.682,.369,2.766,white);
   if(j>0){
    glazing(r,[[X,2.266],[X,16.422]],Y+.223,Y+5.326,1.281,steel,null,false);
    r.wall(X,9.337,.171,14.186,Y,.234,ivory);
    r.wall(X,9.273,.272,14.187,Y+5.312,.909,ivory);
    for(let h of [.82,2.791,3.331,3.56])r.wood(X+.132,Y+h,9.32,.224,.109,14.193,0x563931);
    for(let k=0;k<=5;k++)r.box(X+.173,Y+1.763,2.384+2.774*k,.239,3.519,.099,0x573e30)
   }else{
   r.wood(X-.021,Y+2.661,9.262*j,.346,5.338,14.011,0xbc805a);
   r.hit(X-.021,Y,9.262*j,.362,5.537,14.021);
   for(let k=0;k<14;k++){
    const v=j*(2.819+k*.998);
    r.wood(X-.204,Y+2.644,v,.051,5.294,.023,0x815136);
    r.box(X-.21,Y+2.662,v,.031,.026,1.001,0x815136)
   }
   for(let k=0;k<4;k++){
    r.box(X-.21,Y+1.964,j*(3.727+3.221*k),.112,1.612,1.124,0x996845);
    r.lamp(X-.279,Y+2.021,j*(3.727+3.221*k),.071,1.466,.413,0xffd786)
   }
   r.wall(X+.131,9.16*j,.251,14.269,Y,top-Y-.314,0xb09b7e);
   for(let k=0;k<6;k++){
    const z=-3.419-k*2.338;
    r.wood(X+.33,Y+1.979,z,.132,3.735,2.279,0x62402e);
    r.box(X+.425,Y+1.953,z,.17,2.844,2.157,0x3b595d);
    r.wood(X+.528,Y+1.912,z,.108,3.317,.086,0x684939);
    for(let h of [.861,2.73,3.271])r.wood(X+.518,Y+h,z,.116,.087,2.133,0x704735)
   }
   }
  }
  r.wall(X,0,.31,4.564,Y+3.336,2.712,ivory);
  r.wood(X-.132,Y+4.381,0,.133,2.275,4.682,0xb57550);
  r.print.sign('COLLEGE AVENUE',X-.206,Y+3.976,0,4.189,.762,-PI*.5,'#7b4e38','#ffeab8','GALLERY   /   STEPS');
  ceiling(r)
 }
 function seats(r){
  let n=0;
  const names=['Ian','Gina','Lucy','Kavin'];
  for(let row=0;row<8;row++){
   const v=(row<4?-1:1)*(3.038+3.527*(row<4?3-row:row-4));
   for(let u of [-8.171,-3.669,.78,5.16,13.721]){
    if(u>10&&v< -4)continue;
    const cnt=u<11?5:4,w=cnt*.602+.016,t=Y+.736;
    const party=n%4<2,tray=party?0xf4eee2:0x704333;
    r.wood(u,t,v,w,.083,.941,tray);
    for(let j of [-1,1]){
     const x=u+j*(w*.5-.234);
     r.box(x,Y+.374,v,.104,.74,.433,steel);
     r.box(x,Y+.033,v,.166,.062,.825,coal);
     if(party){
      r.part('fabric',u,t-.147,v+.451*j,w,.374,.037,0xe8dbc5);
      r.part('fabric',x+.204*j,t-.133,v,.061,.318,.929,0xe8dbc5)
     }
     for(let k=0;k<cnt;k++){
      const a=u+.602*(k-(cnt-1)*.5),z=v+j*.831,peer=n%10===3&&k===1&&j===1;
      const busy=!peer&&r.rand()<.239&&(n%5!==1||k>2);
      r.part('frSeat',a,Y,z,1,1,1,0x44342c,(j>0?0:PI)+(peer||busy?0:r.rand()*.146-.074));
      if(peer){
       r.npcAt('undine'+n,a,Y,z,0,n%3?'hiker':'walker',names[Math.floor(n/10)],'吃饭的同学','reading');
       Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.009,desk:'book',deskTop:.793,bookZ:.604})
      }else if(busy){
       const k=Math.floor(r.rand()*4);
       r.crowd.push([a,Y,z,j,k]);DeckKitchen.meal(r,a,Y+.778,v+j*.183,k,j<0?PI:0)
      }else r.action(a,Y,v+j*1.058,1.377,'入座 · 北餐厅',()=>DeckKitchen.sit(r,a,Y,v,j),.169,.197)
     }
    }
    r.shade(u,Y,v,w+.061,1.783,.687,.618);
    r.hit(u,Y,v,w-.084,.853,1.935);
    r.tables.push([u,v,cnt*2]);
    if(n%2===0){
     r.box(u,Y+.852,v,.178,.157,.129,0x815237);
     r.box(u,Y+.943,v,.126,.101,.021,white)
    }
    n++
   }
  }
 }
 function stage(r){
  const z=-9.937;
  // Student open-mic setup. No recording or third-party performance.
  floor(r,13.173,16.391,z-4.224,z+4.228,Y+.348,0x784834,'wood',.351);
  steps(r,12.341,z,13.178,z,Y,Y+.348,3.415,2,false,0x9e7151);
  r.box(X-.335,Y+2.926,z,.174,3.58,6.192,coal);
  CollegeRooms.schoolArt(r,'OPEN MIC      /      CAPT    +    RC4',X-.431,Y+2.916,z,6.094,3.459,-PI/2,true);
  TembusuStudio.stand(r,14.298,Y+.355,z,-1.544);
  for(let i of [-1,1]){
   const a=z+i*3.167;
   r.box(14.94,Y+.928,a,.711,1.165,.776,0x292827);
   r.hit(14.94,Y+.356,a,.714,1.159,.779);
   r.part('disc',14.571,Y+.951,a,.261,.036,.263,0x151617,0,0,PI*.5);
   r.part('disc',14.557,Y+1.311,a,.097,.036,.097,0x181717,0,0,PI*.5)
  }
  r.action(14.221,Y+.35,z+.338,1.606,'站到开放麦话筒前',()=>{
   closePanel();Journey.clearInput();camera.position.copy(r.v(14.918,Y+.351+1.78,z+.05));
   yaw=r.site.angle-PI/2;pitch=-.111;Avatar.teleport=true
  })
 }
 function veranda(r){
  // Overhanging white fascia and warm timber soffits above a covered
  // dining gallery. The lower timber screen follows the run of tables.
  const a=19.218;
  r.wood(a,Y+4.154,0,4.994,.195,2*d+.33,0xbf9266);
  for(let k=0;k<=23;k++){
   const z=-d+2*d*k/23;
   r.box(a,Y+4.042,z,4.881,.056,.032,0x816450)
  }
  r.box(X+1.316,Y+5.321,0,3.06,1.697,2*d+.357,ivory);
  r.box(20.593,Y+5.125,0,.28,2.074,2*d+.437,ivory);
  for(let j of [-1,1]){
   const h=13.87;
   r.wall(19.338,j*(d-.128),4.384,.263,Y+3.842,2.533,ivory);
   for(let n=0;n<12;n++){
    r.wood(20.935,Y+4.329+n*.141,j*8.388,.645,.083,16.726,0xd9d2c3);
    r.box(20.98,Y+4.293+n*.141,j*8.393,.331,.036,16.752,0xb6ac9f)
   }
   for(let i=0;i<4;i++){
    const v=j*(2.457+i*4.553);
    pier(r,20.83,Y,v,4.088,.357);
    r.lamp(18.727,Y+4.025,v,.181,.057,.164,0xffedc6);
    if(i===3)continue;
    const z=v+j*2.197;
    for(let f of [-1,1])for(let l of [-1,1])r.box(18.821+f*.91,Y+.376,z+l*.453,.073,.748,.077,steel);
    r.hit(18.793,Y,z,2.093,.785,1.146);
    r.wood(18.793,Y+.743,z,2.124,.086,1.145,0x7a5437);
    for(let o of [-1,1])for(let t of [-1,1]){
     const x=18.771+t*.439,g=z+.913*o;
     r.part('frSeat',x,Y,g,1,1,1,0x3e3936,o===1?0:PI);
     r.hit(x,Y,g,.457,.811,.442);
     r.action(x,Y,g+o*.306,1.181,'坐在外廊看车来车往',()=>Venues.sit(r.v(x,Y+1.237,g),r.site.angle+(o===1?0:PI),true),.161,.214)
    }
   }
   rail(r,[[20.955,2.577*j],[20.955,d*j],[X+.011,d*j]],Y,false,false);
   for(let i=0;i<6;i++)r.wood(20.986,Y+.237+i*.139,j*(d+2.551)*.5,.106,.072,h,0x74503b);
   garden(r,22.169,Y-.612,j*9.47,1.764,12.766,.711,2);
   r.wall(22.142,j*9.483,1.76,12.873,Y-5.144,4.587,0xc4bcac)
  }
  floor(r,20.858,24.298,-2.647,2.646,Y+.009,clay);
  path(r,24.219,0,30.686,0,Y,at(r.s,30.686,0)+.083,5.24);
  r.box(22.063,Y+3.94,0,5.024,.248,5.746,white);
  r.print.sign('NORTH DINING HALL',24.589,Y+3.929,0,5.396,.471,PI*.5,'#3a3026','#ffedbe');
  for(let k of [-1,1])pier(r,24.264,Y,k*2.427,3.846,.291)
 }
 function build(s){
  CollegeNorth.on(s);
  const r=new Room(s);
  structure(r);seats(r);stage(r);veranda(r);CollegeDining.line(r,-17.417,Y,0,true);
  r.finish();return true
 }
 return {build}
})();
