'use strict';
// The two Taoyuan dining halls are distinct buildings, on the same east walk.
// Exterior studies only. Dimensions within the footprints are estimated.
const TaoYuanHalls={
 // The service wall photographs show dark punched reveals. Lower panes
 // stay flush. Several of the upper sashes hinge out under rust-red fins.
 side(s,x,z,width,n,front,back=0x504e49,skip=[]){
  const t=setAxis(s,x,z,front),dx=width/n;
  t.box(0,4.34,0,width,12.911,.539,back);
  const face=(u,y,w,h,d,c,lift=0)=>{
   t.tops.quad(t.v(u-w/2,y,d+lift),t.v(u+w/2,y,d+lift),t.v(u+w/2,y+h,d),t.v(u-w/2,y+h,d),c,1,1,t.i)
  };
  for(let j=0;j<n;j++){
   const u=width*(j/n-.5)+dx*.5;
   for(const k of [0,1]){
    if(skip.includes(j))continue;
    const y=.709+k*5.125,w=Math.min(dx*.371,1.067),g=0x302e2d;
    const open=(j+k*3)%8>2;
    face(u,y-.08,w+.189,4.412,.283,0x855039);
    face(u,y,w+.065,4.317,.298,g);
    face(u,y+.063,w-.068,1.497,.318,k?0x6186a6:0x426478);
    const f=open?.634:0;
    face(u,y+1.656,w,1.248,.329,0x242727,f);
    face(u,y+1.716,w-.105,1.119,.389,open?0x8aa9b5:0x447297,f*.9);
    if(open)face(u,y+1.656,w,.078,.38+f,0x555d60);
    for(let l=0;l<9;l++)face(u,y+3.008+l*.151,w+.068,.078,.379,0xc26743,.054)
   }
   if(j>0&&j%3===0)face(u-dx*.5,.03,.027,10.502,.28,0x474542)
  }
  for(const y of [5.438,9.109])face(0,y,width,.024,.28,0x494741)
 },
 // The west loading court is stepped back under two short roof spans.
 // The upper gallery on the south side ends at a glazed return.
 service(s){
  const back=0x69635c,light=0xe4e3d9,grey=0x43494c;
  this.side(s,31.414,-23.265,36.127,10,-PI/2,0x645e56);
  this.side(s,17.833,-41.122,27.673,9,PI,back,[2]);
  this.side(s,-14.413,-41.122,10.311,4,PI,back);
  this.side(s,-31.807,-16.215,49.878,14,PI/2,0x66615b);
  const west=setAxis(s,0,-40.96,PI);
  function doorway(u,w,hi){
   west.box(u,hi/2,.154,w+.421,hi,.347,grey);
   WirelessValley.pane(west,u,.339,w,.036,hi-.17,Math.round(w/2),Math.round(hi/4),0xeaf2ff);
   for(let k of [-1,0,1])west.box(u+k*w*.31,hi*.432,.369,.099,hi*.862,.081,grey);
   for(let y of [3.782,4.812,8.612])if(y<hi)west.box(u,y,.413,w,.113,.114,grey)
  }
  doorway(-23.945,2.688,4.745);
  doorway(2.024,11.57,9.681);
  doorway(26.61,10.16,4.556);
  for(const x of [-4.512,9.445]){
   west.box(x,4.183,1.762,.849,12.913,3.824,light);
   west.box(x,4.844,3.702,.882,10.346,.071,0xb4b3b3)
  }
  west.box(2.447,10.382,1.789,14.734,.628,3.773,light);
  for(let j=0;j<4;j++)west.box(2.451,9.997,j*.941+.515,13.119,.205,.185,0x8e877c);
  for(let j=0;j<5;j++)west.box(25.782,3.781-j*.845,.719,11.19,.342,.129,0x7e7a72);
  for(let j=0;j<2;j++)west.box(23.446+j*6.412,2.14,.795,.401,6.186,1.084,0x82786a);
  west.box(25.642,4.872,1.156,12.705,.643,2.435,light);
  west.box(25.642,10.252,1.157,12.705,.872,2.439,light);
  for(let j=0;j<14;j++)west.box(25.667,5.329+j*.273,2.105,11.879,.115,.181,0xaf6745);
  west.box(31.783,7.873,1.216,.523,5.561,2.427,light)
 },
 // Photo of the gallery and external stair from above. Keep a clear strip
 // beside the stair and leave gaps in the outer part of the return.
 skylight(s,x,z,w,d,n,glass=true){
  for(let q of [-1,1])s.box(x,10.723,z+q*(d*.5-.061),w,.215,.161,0x5a6263);
  if(glass){
   const sheet=mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({
    side:T.DoubleSide,color:0x8bafc0,transparent:true,opacity:.334,depthWrite:false,roughness:.19
   }),false,false);
   sheet.position.set(...s.v(x,10.786,z));sheet.rotation.order='YXZ';
   sheet.rotation.y=-s.angle;sheet.rotation.x=-PI/2;
   for(let k=0;k<n;k++)for(let j=1;j<5;j++)
    s.box(x+((k+j*.2)/n-.5)*w,10.755,z,.089,.105,d,0x46545b)
  }
  for(let j=0;j<=n;j++)s.box(x+(j/n-.5)*w,10.357,z,.407,.746,d,0xe6e4dc)
 },
 rail(s,x,z,w,y){
  const n=Math.max(2,Math.ceil(w/1.623));
  s.box(x,y+1.031,z,w,.081,.078,0x87969a);
  s.box(x,y+.088,z,w,.079,.139,0x475a60);
  for(let j=0;j<=n;j++)s.box(x+w*(j/n-.5),y+.568,z,.061,1.02,.089,0x4a5e66);
  const pane=mesh(new T.PlaneGeometry(w,.869),new T.MeshStandardMaterial({
   side:T.DoubleSide,color:0x77a3b4,transparent:true,opacity:.34,depthWrite:false,roughness:.19
  }),false,false);
  pane.position.set(...s.v(x,y+.568,z));pane.rotation.y=-s.angle;
  recordPrism(s,rectangle(x,z,w,.183),y-.054,y+1.06)
 },
 north(s){
  const white=0xf1f1eb,grey=0xadacaa,orange=0xcb5c32,steel=0x414e58,frame=0xd4d5cf;
  Object.assign(s.b,{l:2,sourceLabel:'桃园北食堂 · 校方竣工照与楼层资料',sourceUrl:'https://jbjsc.seu.edu.cn/2017/0920/c18724a198637/page.htm'});
  // Two differently coloured service walls sit behind the glass-fronted corner.
  s.block(-.303,-5.329,62.97,71.283,-2.52,13.224,2,0xbbd8de,0xa9a8a4,2);
  this.service(s);
  s.box(-35.903,4.258,24.052,8.271,13.767,17.177,orange);
  s.box(-35.917,11.341,23.401,8.236,1.282,15.9,0x47525a);
  s.box(-35.945,12.491,23.421,8.453,1.113,16.034,orange);
  s.box(-35.903,13.129,23.445,8.677,.192,16.228,0xb1aea6);
  s.box(-34.95,4.412,32.881,10.009,12.498,.568,orange);
  s.box(-30.677,5.225,33.241,1.278,10.43,.103,steel);
  for(let j=0;j<=8;j++)s.box(-30.67,j*1.27,33.336,1.305,.056,.152,frame);
  s.box(-36.11,3.088,33.289,6.66,2.715,.212,0x443a38);
  // The sheltered first floor, rust-red columns, bridge fascia and shop bays.
  s.box(-.087,5.061,30.426,62.961,.423,.41,frame);
  for(let j=0;j<=28;j++)s.box(-30.53+j*2.172,5.2,30.442,.077,10.246,.152,steel);
  for(const h of [1.155,3.544,7.895,9.276])s.box(-.002,h,30.517,62.67,.083,.153,steel);
  for(const x of [-26.61,-20.694,-14.836])lobby(s,x,30.629,.447,5.565,2,0x809399,0x425968,3.905);
  for(const x of [-26.61,-20.694,-14.836])
   WirelessValley.pane(s,x,30.85,5.456,.711,4.134,2,1,0xe2f4ff);
  for(const x of [-28.32,-19.681,-11.52,-3.82,4.002,12.36,21.27,30.68]){
   s.post(x,4.862,33.128,.531,11.831,orange);
   for(let j=0;j<9;j++)s.post(x,.807+j*1.133,33.128,.539,.024,0x9d4f3c)
  }
  for(const x of [-40.76,-22.51,-14.021,12.842,23.791,33.63]){
   if(x< -30||x>13)s.post(x,4.86,37.452,.429,11.805,x< -40?frame:orange);
   s.box(x,10.388,34.368,.583,.628,8.513,white)
  }
  // The stair is covered by glazed slots, the shop corner has a solid top.
  s.box(23.886,10.782,34.444,22.258,.493,8.597,0xc1c6c5);
  s.box(-3.534,10.528,38.617,77.351,1.019,.532,white);
  this.skylight(s,.638,34.37,24.208,8.207,6);
  this.skylight(s,-22.327,34.37,21.62,8.205,5);
  s.box(-18.95,10.392,33.139,30.789,.627,.598,frame);
  s.box(-37.712,10.395,34.499,8.442,.616,8.331,0xb9b7b1);
  s.box(-.814,10.377,33.146,27.67,.618,.547,frame);
  // End wall behind the name panel, visible from the stair.
  s.box(1.823,7.74,38.168,27.198,5.057,.093,0xe28a4e);
  for(let j=1;j<=4;j++)s.box(1.845,5.072+j*1.061,38.103,27.204,.037,.083,0x9b5732);
  // Open light slots on the south return.
  const left=setAxis(s,-40.443,23.61,PI/2);
  left.box(0,10.377,0,28.829,.92,1.038,white);
  for(let j=-3;j<=3;j++)left.box(j*4.351,10.36,-2.1,.296,.583,5.971,white);
  // Upper walkway and a real flight of steps beside the building.
  const top=5.14;
  deckSlab(s,-18.429,34.441,31.358,8.221,top,.427,frame);
  deckSlab(s,22.08,34.437,25.946,8.226,top,.427,frame);
  deckSlab(s,3.18,31.697,12.116,2.889,top,.427,frame);
  s.box(1.72,7.832,38.463,28.157,5.687,.531,white);
  for(let i=0;i<6;i++)s.box(1.718,5.195+i*.956,38.744,28.106,.022,.047,0xb5b7b6);
  for(let i=0;i<15;i++)s.box(-11.139+i*1.862,7.866,38.741,.016,5.526,.032,0xc7c9c6);
  s.sign('桃　园　北　食　堂',1.694,7.831,38.796,24.214,2.636,'#ae2135');
  s.box(1.68,4.924,38.459,28.301,.469,.677,white);
  for(const [x,w] of [[-23.243,21.656],[25.16,18.764]]){
   this.rail(s,x,38.159,w,top);
   s.box(x,4.879,38.347,w,.544,.639,white)
  }
  this.rail(setAxis(s,-34.13,34.48,PI/2),0,0,7.899,top);
  const stair=setAxis(s,-2.75,35.743,-PI/2);
  const bottom=stair.stairs(0,.185,4.699,top,31,.382,1.558);
  landingRail(stair,0,.185,4.46,top,bottom,31,.382);
  for(let k=0;k<31;k++){
   const y=lerp(top,bottom,k/31);
   for(const j of [-1,1])stair.box(j*2.327,y+.408,.185+k*.382,.1,.893,.391,0x6c797d)
  }
  this.rail(s,3.421,33.079,12.317,top);
  this.rail(setAxis(s,9.189,35.633,-PI/2),0,0,4.963,top);
  s.box(3.292,4.941,33.081,11.583,.391,.171,0xaba69f);
  for(let k=0;k<=10;k++)s.box(11.907+k*2.061,2.053,30.811,.176,4.378,.28,steel);
  s.box(22.399,3.974,31.441,21.454,.773,.66,0x41474a);
  s.sign('餐 饮　 ·　 茶 点',22.321,3.946,31.823,11.165,.952,'#efe7ce');
  for(let i=0;i<3;i++){
   const y=.451-i*.151,z=i?38.89+(i-1)*.421:34.48;
   deckSlab(s,-20.994,z,22.72,i?.441:8.44,y,.835,i%2?0xc2bbb0:frame)
  }
  // Three-sided white frame. The corner is opaque upstairs, then there
  // is an inset balcony and a short horizontal grille facing the road.
  const north=setAxis(s,31.123,32.86,-PI/2);
  north.box(16.431,10.526,3.499,44.471,1.014,.734,white);
  north.box(16.441,4.877,3.53,44.489,.542,.609,white);
  deckSlab(north,16.213,1.79,44.464,3.717,top,.461,frame);
  // Slab along the outside half of the corner. The upper floor remains
  // connected to the entrance stairs via the 2.6 m strip behind the rail.
  north.box(1.239,7.561,3.531,13.989,5.879,.674,white);
  north.box(8.19,7.652,3.225,.426,5.448,1.272,orange);
  north.box(38.452,7.742,1.94,.564,5.583,3.726,white);
  north.box(34.821,7.773,1.858,7.174,5.581,3.628,0x5b4d41);
  for(let i=0;i<22;i++){
   north.box(34.901,5.276+i*.223,3.773,6.91,.086,.125,i%4?0x986647:0xb5a18f)
  }
  for(let j=0;j<5;j++){
   north.box(31.633+j*1.634,7.507,3.895,.069,4.93,.083,0x9e9a91)
  }
  north.box(1.194,10.594,1.827,13.917,.558,3.873,0xc8c9c7);
  north.box(33.53,10.564,1.827,9.922,.597,3.887,0xc8c9c7);
  this.skylight(north,18.37,1.742,20.414,3.403,6,true);
  for(let j=1;j<=5;j++)north.box(1.197,5.164+.893*j,3.88,13.919,.031,.03,0xb7b8b3);
  this.rail(north,19.808,3.487,22.983,top);
  const col=[1.399,8.928,16.484,24.151,31.832];
  for(const u of col){
   north.post(u,4.861,2.996,.433,11.263,orange);
   for(let i=1;i<=8;i++)north.post(u,i*1.159,2.996,.438,.034,0x913f2d)
  }
  for(let i=0;i<16;i++)north.box(2.248+i*2.134,5.181,.146,.067,10.11,.247,steel);
  north.box(16.319,4.945,.228,33.614,.491,.288,steel);
  for(let y of [1.179,3.832,6.158,9.086])north.box(16.317,y,.25,33.576,.079,.199,steel);
  lobby(north,13.126,.346,.194,9.379,4,0x75878e,0x364859,3.806);
  WirelessValley.pane(north,13.126,.581,9.319,.402,3.793,4,1,0xe2f4ff);
  // Returns on the upper level are accessible. The grille and the
  // closed part stay behind their own front edge.
  this.rail(setAxis(s,31.376,-5.566,PI),-1.374,0,3.091,top);
  // A long glazed monitor separates two outer banks of panels. The
  // contemporary roof photo shows fewer panels over the central plant.
  for(const [x,z,w,d,n,m] of [
   [21.663,-29.24,10.241,15.978,6,8],[21.663,-7.946,10.241,17.238,6,9],
   [21.663,9.628,10.241,13.095,6,6],[21.663,23.34,10.241,9.194,6,5],
   [-22.923,-22.811,10.101,21.473,6,9],[-22.923,-3.908,10.101,13.286,6,7],
   [-22.923,13.701,10.101,14.829,6,7],[-5.217,1.74,24.61,5.912,12,3],
   [6.184,20.741,13.057,9.57,7,5]
  ])solarRoof(s,x,z,11.064,w,d,n,m);
  for(let j=0;j<4;j++)s.box(-4.682,11.38,5.231+j*2.317,23.886,.763,.216,0x868988);
  s.box(-4.667,11.176,8.732,23.868,.452,7.231,0x88a5ad);
  for(let j=0;j<13;j++)s.box(-16.535+j*1.977,11.545,8.741,.126,.228,7.234,0x7c8181);
  for(let i=0;i<5;i++)for(const v of [-24.334,-18.94,-13.281])roofUnit(s,-12.515+i*5.373,v,10.764);
  for(const x of [-14.162,-9.441,-4.861])roofUnit(s,x,22.72,10.751);
  for(const z of [-41,29.868])s.box(-.35,10.848,z,63.699,.564,.337,frame);
  for(const x of [-31.632,31.217])s.box(x,10.814,-5.56,.383,.557,70.851,frame);
  for(const x of [-38.12,-31.866,18.222,25.468,32.747])planted.push([...s.pt(x,53.618),71+Math.round(Math.abs(x))%11,1])
 },
 old(s){
  const dark=0x454b57,slate=0x697880,white=0xe5e3da,blue=0x7891a1;
  // This entrance opens onto the square between the two dining halls.
  // Its glazed lobby, charcoal portal and green end panel follow the SEU photo.
  const ps=s.b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
  Object.assign(s.b,{l:2,h:10.95,y:s.base+10.95,sourceLabel:'校方确认两层 · 桃园餐厅门头照片',sourceUrl:'https://zwc.seu.edu.cn/cyfw_61983/list.htm'});
  s.mass(ps,-2.654,13.347,2,0xe6e5dd,0xb3b6b5,4);
  const front=setAxis(s,18.714,25.764);
  front.box(.364,5.343,.228,45.934,11.141,.892,0xd6d5ce);
  front.box(-2.6,5.191,.724,19.647,9.445,.373,0x465761);
  for(let j=-4;j<=4;j++){
   const x=-2.6+2.195*j;
   front.box(x,7.158,.954,2.122,4.7,.189,blue);
   front.box(x,7.147,1.081,2.051,2.998,.147,0x506d7d);
   front.box(x,8.638,1.129,2.146,.054,.187,slate)
  }
  WirelessValley.pane(front,-2.6,1.164,19.53,4.871,9.452,4,1,0xe1f6ff);
  for(const x of [-12.41,-7.982,-.242,7.18])front.box(x,7.084,1.161,.287,5.222,.384,white);
  lobby(front,-3.461,1.438,.371,16.411,7,0x819198,0x435864,4.023);
  WirelessValley.pane(front,-3.461,1.632,16.315,.594,4.22,7,1,0xd4e6fb);
  for(let i=-3;i<=3;i++)front.box(-3.461+i*2.345,1.265,1.771,2.26,.07,.046,0xb73c44);
  for(const x of [-11.16,-6.164,1.588,4.731])front.box(x,2.321,1.861,.347,4.268,.338,slate);
  front.box(-.12,4.822,2.27,24.021,1.112,3.857,dark);
  front.box(-.12,4.351,4.217,23.85,.194,.092,0x2c3541);
  front.box(9.365,2.141,3.783,5.531,4.887,1.016,dark);
  front.box(9.303,2.163,4.328,4.72,4.157,.082,0x087250);
  front.sign('止 于 至 善',9.299,2.314,4.392,4.39,.892,'#d3f0c1');
  front.sign('桃 园 餐 厅',-5.372,5.974,4.151,8.372,1.619,'#fbf0e0');
  front.sign('Southeast University',2.873,5.796,4.162,7.338,.969,'#fbf0e0');
  front.sign('SOUTHEAST',-2.161,3.716,2.017,4.038,.541,'#ffeec2');
  for(let i=0;i<4;i++)deckSlab(front,-2.768,i?4.58+i*.473:2.926,18.926,i?.489:3.967,.39-i*.132,.884,0xbdb8b1);
  const n=setAxis(s,-41.58,0,PI/2);
  n.box(0,4.963,0,52.64,10.712,.672,0xb3b5b3);
  for(let j=0;j<3;j++)for(const i of [-1,1]){
   const x=15.365*i+3.96*j;
   for(const y of [2.424,7.267]){
    n.box(x,y,.383,3.676,2.812,.153,0x475d6c);
    for(const k of [-1,0,1])n.box(x+k*1.103,y,.518,.074,2.826,.134,0x839094)
   }
  }
  const side=setAxis(s,-41.646,-1.45,PI/2);
  side.box(-.08,6.97,.491,16.88,5.561,.308,0x4c6a75);
  for(let j=-4;j<=4;j++)side.box(j*1.973,6.988,.702,.109,5.41,.114,slate);
  side.box(0,4.377,1.861,18.423,.678,4.611,dark);
  lobby(side,0,.747,.221,14.971,6,slate,0x405c62);
  side.sign('桃 园 餐 厅',0,5.327,4.189,9.171,1.573,'#f3dfb7');
  side.stairs(0,3.828,17.868,.281,3,.44,3.364);
  s.box(-.02,10.752,-26.756,72.631,.706,.592,white);
  s.box(3.109,10.784,25.748,86.43,.71,.622,white);
  for(let i=-2;i<=2;i++){
   s.box(14.619*i,11.239,.381,12.937,1.071,9.961,0xc0c1bd);
   for(let j=-1;j<=1;j++)roofUnit(s,i*14.619+j*3.768,1.133,11.831)
  }
 }
};
