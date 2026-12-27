'use strict';
// The covered passage from MD2 meets the lifts at L2. From L3 a
// stone-lined hall opens to the long glazed corridor and red vestibule.
const TahirWing=(()=>{
 const {M,U,white,plaster,silver,steel,slate,wood,tea,cream,marble,ink,rail,glazing,steps,slat}=Tahir;
 const {deck,trim,hung,pool,sign,bin,vent,liftX,liftZ,stair}=TahirLobby;
 const pale=0xd7d0c3,light=0xe3ddd0,navy=0x1e354d,sand=0xe5ceb7,metal=0x828789,maroon=0x7e2431;
 const riseX=-4.202,sz=.063,ez=-11.008,W=3.278;
 function plate(r,x,z,u,v,y,c=pale,m='tile'){
  deck(r,(x+u)/2,(z+v)/2,u-x,v-z,y,m,c)
 }
 function strip(r,x,z,u,v,y,tint=0x747372){
  const d=Math.hypot(u-x,v-z);
  r.box((x+u)/2,y+.017,(z+v)/2,d,.029,.113,tint,-Math.atan2(v-z,u-x))
 }
 function upper(s,r){
  const l=-50.338,e=33.11,front=-9.413;
  // The lift travels through physical voids between floor plates.
  plate(r,-40.036,front,e,-2.372,M);
  plate(r,-40.018,-2.372,-14.73,-.76,M);
  plate(r,l,-.766,-14.732,8.977,M);
  plate(r,-10.601,-2.372,e,6.974,M);
  plate(r,-14.73,1.679,-10.601,7.06,M);
  plate(r,l,front,-46.463,-.759,M);
  r.wall(-48.533,-5.098,3.622,8.387,M,4.219,sand,'travertine');
  r.wall(-50.284,4.076,.227,9.834,M,4.32,steel);
  rail(r,[[-40.079,-9.382],[-40.079,-.732]],M,false);
  rail(r,[[-40.052,-9.329],[32.974,-9.329]],M,false);
  r.wall(-30.765,-.266,15.304,.236,M,4.136,0xbca793,'travertine');
  r.wall(-37.964,4.224,.874,7.683,M,4.171,sand,'travertine');
  r.wall(-23.261,4.011,1.19,8.15,M,4.103,light);
  r.wall(-18.68,-.942,8.201,2.761,M,4.12,0xa1a9aa);
  r.wall(-18.563,6.858,25.307,.369,M,4.13,plaster);
  r.wall(-.729,6.843,9.874,.433,M,4.583,light);
  trim(r,18.316,3.973,28.937,6.061,4.172,M,0xaaa9a2);
  // The west street is one storey above the main entrance. Leave the
  // opening over the stair landing clear all the way to the kerb.
  r.wall(-35.509,8.879,8.911,.274,M,4.504,0x9eaaa9);
  glazing(r,[[-49.986,8.91],[-46.702,8.91]],M+.059,U-.322,1.349,steel,null,false);
  rail(r,[[-38.821,8.896],[-31.22,8.892]],M,false,false);
  plate(r,-46.804,8.945,-39.875,10.018,M,0x999b95);
  for(let u of [-46.739,-39.96])r.box(u,M+.338,9.452,.129,.686,1.122,silver);
  for(let x of [-38.802,-31.136,-21.865,-11.98,-1.92,7.99,17.994,27.863]){
   const u=x+.301;
   r.wall(u,-8.684,.613,.912,M,4.322,0xb4b3ac);
   for(let i=0;i<10;i++)r.box(u,M+.351+i*.396,-8.683,.621,.017,.919,0x95948d);
   r.lamp(u,M+2.622,-8.187,.133,.338,.049)
  }
  // Thin linear lights above the long return, glass canopy to the east.
  for(let i=0;i<30;i++){
   const x=-39.231+2.387*i;
   r.box(x,U-.628,-5.849,.081,.107,6.775,0xbcbab5);
   if(i%2===1&&Math.abs(x+4.18)>2.377)r.lamp(x,U-.705,-5.093,.092,.045,3.967,0xfbf5d9)
  }
  r.part('soffit',-23.178,U-.561,-5.327,33.294,.175,7.866,0xc9c9c5);
  r.part('soffit',13.541,U-.563,-5.315,31.724,.173,7.894,0xd9d6ce);
  // Light grey tile stripes and tactile threshold observed from MD2.
  for(let i=0;i<25;i++){
   let x=-37.24+2.787*i;
   strip(r,x,-9.117,x,-2.638,M,0xa6a297)
  }
  for(let j=0;j<2;j++)strip(r,-39.912,-7.495+j*3.691,32.98,-7.495+j*3.691,M,0xbcbaa8);
  for(let x of [-36.651,-27.941,-22.791,-9.091,4.689,16.338,29.146])
   BizFoyer.plant(r,x,M,-8.663,1.58,0x83817b);
  hung(r,'←     MD1    /    LIFT  LOBBY',-29.14,M+2.931,-4.754,3.192,-PI/2,'03    ·    LEARNING  WING',U-.49);
  hung(r,'MD1    TAHIR  FOUNDATION  BUILDING',7.464,M+2.936,-5.076,4.162,PI/2,'←    L I F T    •    L T 3 7',U-.512);
  sign(r,'MD2    /    COVERED   LINK    →',9.781,M+2.132,.864,3.612,PI,'S C I E N C E   D R I V E   2');
  bin(r,-15.863,M,-2.613);
  vent(r,-25.139,M+1.956,-.417,3.348,3.711)
 }
 function toWing(s,r){
  // This open return connects L2 to L3 beside the MD1 shaft.
  // Its two runs are separated by a level turn-out and slope rails.
  const x=riseX,a=sz,b=ez,y=.5*(M+U),k1=-4.627,k2=-6.318;
  steps(r,x,a,x,k1,M,y,W,14,true,0x8a8885);
  plate(r,x-W*.5,k2,x+W*.5,k1,y,0xb7b3ae);
  steps(r,x,k2,x,b,y,U,W,14,true,0x979691);
  for(let k of [-1,1]){
   const u=x+k*(W*.5-.044);
   rail(r,[[u,k1],[u,k2]],y,false,false);
   rail(r,[[x+W*.5*k,b],[x+W*.5*k,a]],U,false,true);
   for(let j=0;j<9;j++){
    const v=lerp(a,b,(j+.5)/9);
    const h=Math.max(.45,lerp(M,U,(j+.453)/9)-M);
    r.wall(u,v,.18,1.262,M-.121,h,0xaaa59b)
   }
  }
  rail(r,[[x-W*.5,a],[x+W*.5,a]],U,false,true);
  r.wall(x,-10.689,W+.19,.221,0,M-.257,0x9d9f9e);
  r.wall(x,-10.739,W+.192,.186,M,1.027,white);
  r.wall(x,-10.711,W+.179,.178,M+1.031,.046,steel);
  // Elevation marks look down the flight. Keep the east-west
  // circulation line about 3.8 metres behind the first tread.
  sign(r,'03   /   LT 37',x,U+2.131,-14.067,2.982,0,'LEARNING  WING');
  sign(r,'02   /   LIFT',x,M+2.092,6.584,2.196,PI,'MD1   •   SCIENCE  DRIVE');
  for(let k=0;k<5;k++){
   const h=lerp(M,U,(k+.5)/5);
   r.lamp(x+1.409,h+.723,-.95-2.238*k,.049,.106,.238,0xffe4b3)
  }
  // Glass and vertical silver mullions line the east passage.
  rail(r,[[4.237,.863],[31.961,.863]],M,false,false)
 }
 function third(s,r){
  // Separate floor plates stop at the lift shaft and stair opening.
  const xa=riseX-W*.5,xb=riseX+W*.5,low=-17.663;
  plate(r,-50.176,low,33.154,ez,U);
  plate(r,-50.176,ez,xa,-2.379,U);
  plate(r,-50.176,-2.379,-14.761,6.497,U);
  plate(r,-14.756,1.713,-10.601,6.497,U);
  plate(r,-10.603,-2.38,xa,6.497,U);
  plate(r,xb,ez,33.148,6.497,U);
  plate(r,xa,sz,xb,6.497,U);
  r.wall(-5.36,6.405,40.44,.268,U,4.338,plaster);
  r.wall(-20.653,6.273,11.674,.384,U,4.103,plaster);
  trim(r,7.012,-5.578,15.772,22.865,4.118,U,sand);
  r.wall(23.994,-6.242,18.291,22.735,U,4.542,0xbac1c4);
  trim(r,-11.138,-14.472,19.783,.692,4.122,U);
  r.wall(7.583,-14.276,9.665,.366,U,4.137,0xbcbbb4);
  trim(r,-14.981,-9.488,4.256,.291,3.948,U);
  trim(r,-8.452,-9.478,1.487,.287,4.077,U);
  // The name of the learning wing is fixed to the stone return.
  r.print.sign('Kwan Im Thong Hood Cho Temple',-14.983,U+1.941,-9.326,4.136,.719,0,'#e5ceb7','#44332a','L E A R N I N G    W I N G');
  r.door(-11.014,U,-9.292,2.141,2.549,1,'LEARNING WING','MD1  •  LEVEL  3',true);
  // The adjoining lift lobby and corridor have dark transverse bands.
  for(let i=0;i<8;i++){
   const u=-8.613-i*1.676;
   strip(r,u,-9.079,u,-2.762,U,0x878581)
  }
  pool(r,-12.372,-5.861,U+3.839,11.763,7.084,4,3,0xe7e4e1);
  pool(r,-9.467,3.39,U+3.928,17.431,5.581,5,2);
  pool(r,-8.977,-12.595,U+3.921,15.872,3.367,5,1);
  trim(r,-17.625,-.46,1.538,6.487,4.136,U);
  trim(r,-17.528,-11.441,1.593,6.107,4.139,U);
  hung(r,'←   LT 37',-16.164,U+2.979,-5.829,2.017,PI/2,'TEACHING    /    MD1',U+3.954);
  bin(r,-16.343,U,-3.137);
  BizFoyer.plant(r,-16.48,U,-8.778,1.574,0x949591);
 }
 function link(s,r){
  const y=U;
  const edge=-26.27;
  // Long white opening, then the small maroon sound lock.
  r.wall(-18.395,1.86,.217,8.744,y,4.153,plaster);
  r.wall(-18.43,-11.626,.284,7.095,y,4.117,plaster);
  r.wall(-22.37,-11.698,.291,7.544,y,4.159,plaster);
  r.wall(-19.738,-15.147,4.911,.292,y,4.208,plaster);
  r.wall(-24.343,-12.55,4.273,10.221,y,4.267,plaster);
  r.wall(-20.194,2.261,3.622,7.916,y,4.053,plaster);
  r.wall(-20.352,-2.468,3.886,.184,y,4.134,plaster);
  r.wall(-22.238,1.736,.317,8.901,y,4.171,plaster);
  r.sideDoor(-22.22,y,-5.283,2.856,2.738,1,'LECTURE THEATRE 37    →','MD1    /    LEVEL 3');
  for(let z of [-7.956,-2.747])r.wall(-22.215,z,.329,.441,y,4.124,white);
  for(let a of [-18.802,-20.241]){
   r.box(a,y+3.584,-5.241,.524,.254,5.302,0xdeddd9)
  }
  for(let j=0;j<4;j++)strip(r,-17.703-j*1.129,-7.722,-17.703-j*1.129,-2.851,y,0x777679);
  pool(r,-20.356,-8.983,y+3.721,4.162,12.525,2,5);
  r.wall(-24.31,5.924,4.242,.291,y,4.1,white);
  const floor=0x81232c;
  r.part('carpet',-24.323,y+.011,-.797,4.026,.039,13.314,floor);
  pool(r,-24.322,-.831,y+3.757,4.04,13.374,2,6,0xe5e1da);
  r.box(-25.308,y+3.311,-.808,1.911,.32,13.285,0xedece6);
  r.deck=y;
  // Staggered felt hexagons on the vestibule wall, as in the public
  // visitor directions. Their relief casts a small lip along each edge.
  for(let [i,[z,h]]of [[-6.32,1.69],[-5.051,1.786],[-4.451,2.252],[-3.84,1.771],[-3.24,1.339],[-2.628,1.852],[-1.145,2.124]].entries()){
   const pigment=[0xdc742e,0xc13c23,0xe4b345,0xc14026,0xd57644,0xb85938,0xdda235][i];
   r.part('rod',edge+.207,y+h,z,.517,.082,.498,pigment,0,0,PI/2)
  }
  for(let z of [-6.012,-3.226,.227,3.725])r.lamp(-25.961,y+3.257,z,.053,.041,1.164);
  sign(r,'LT 37    →',-24.402,y+1.886,5.763,2.784,PI,'L E C T U R E    T H E A T R E','#5e1b29')
 }
 function build(s,r){upper(s,r);toWing(s,r);third(s,r);link(s,r)}
 return {build,plate,strip}
})();
