'use strict';
// E2 west passage, B1 lift, L3 Tech Hub and E2A link. The guide to
// the stairs-free route is the basis for the turns, not a floor survey.
const EngineeringTwo=(()=>{
 const Y=1.584,U=7.612,low=.61,top=20.471;
 const pale=0xe5e5db,white=0xf1f1eb,ochre=0xf6b920,steel=0x606d70,grey=0xabaeaa,
  dark=0x2c3839,red=0xbd332f;
 function hall(w,r){
  const run=92.211,mid=-73.107,roof=5.159;
  w.block(mid,31.186,run,19.365,-11.004,11.281,3,0xd7d6d0,0xbfb9ad);
  w.block(mid,31.186,run,19.365,11.013,top-11.013,3,0xcbd4d2,0xb4b4ad,2);
  w.block(mid,29.614,run,16.221,roof,U-roof-.354,1,0xc7d1d2,0xbebdb5,1);
  for(let [x,X] of [[-119.2,-34.595],[-31.462,-27.008]])w.block((x+X)*.5,39.321,X-x,3.168,roof,U-roof-.354,1,0xc7d1d2,0xbebdb5,1);
  w.block(-81.42,31.178,75.284,19.341,U-.157,3.614,1,0xc9d4d2,0xa9a99f,2);
  w.block(-35.468,28.92,17.052,14.557,U-.157,3.614,1,0xced5d1,0xb2aca1,1);
  for(let z of [21.514,40.874]){
   for(let y of [roof,7.691,11.107,14.024,17.232,20.439]){
    if(z>30&&y<8)continue;
    w.box(mid,y+.089,z,run+.637,.399,.966,white);
    w.box(mid,y-.195,z,run+.493,.16,.627,0x959c98)
   }
   for(let j=0;j<=14;j++){
    const x=-119.081+j*6.551;
    if(z<30||Math.abs(x+33.029)>1.6)w.box(x,12.762,z,.191,15.573,.554,pale);
    if(z<30)r.wall(x+((j===2||j===11)?2.852:0),21.924,.471,.51,-6.439,11.653,white)
   }
  }
  for(let j=0;j<6;j++){
   const x=-105.741+j*13.589;
   w.block(x,28.81,7.827,3.583,top,1.783,0,0xc3c7bf,0xabafa8);
   for(let i of [-1,0,1]){
    w.box(x+i*2.467,top+.854,30.674,2.075,1.321,.139,steel);
    w.post(x+i*2.467,top+1.837,28.889,.897,.097,steel)
   }
  }
  // A long teaching wing rises with the natural contour on its east
  // end. Keep a clear turn into the passage behind the lift shaft.
  r.floor(-82.534,31.122,73.383,19.537,low,.278,0xb67459,'lobbytile');
  r.panel(mid,24.472,run,6.006,roof-.387,.385,pale,'soffit');
  r.panel(-28.582,33.233,3.967,14.718,roof-.39,.366,pale,'soffit');
  r.wall(-119.016,31.166,.237,19.597,low,4.477,white);
  r.wall(-79.176,33.558,77.033,14.379,low,4.465,pale);
  r.wall(-39.237,32.202,17.312,11.713,low,4.549,pale);
  for(let j=0;j<14;j++){
   let x=-115.773+j*6.574;
   r.lamp(x,roof-.414,24.004,1.36,.053,.514);
   if(j!==1&&j!==2&&j!==10&&j!==11){
    r.wall(x,21.946,6.61,.234,low,.934,pale,'brickface');
    r.box(x,low+1.002,21.94,6.57,.072,.245,steel)
   }
   if(j===13)continue;
   for(let k=0;k<3;k++){
    let u=x-2.093+2.136*k;
    r.box(u,3.189,26.313,2.085,1.338,.086,k===2?0x30474b:0x405963);
    r.box(u,2.433,26.247,2.138,.163,.202,0xaaa89f);
    r.box(u,3.896,26.24,2.156,.087,.166,white)
   }
   r.box(x+.613,2.732,26.231,.122,2.997,.105,steel);
   if(j%2)continue;
   r.box(x-1.272,2.314,26.179,1.617,3.172,.105,pale);
   r.wood(x-1.277,2.257,26.114,1.457,3.009,.071,0x945e39);
   r.box(x-1.682,2.743,26.056,.327,.757,.053,0x2e4143);
   r.box(x-.732,1.953,26.034,.287,.053,.074,steel);
   r.print.sign('E2',x-.848,2.721,26.053,.372,.194,PI,'#163553','#ecefdf')
  }
  for(let [x,width] of [[-110.057,3.378],[-102.021,3.03],[-52.238,3.031],[-41.913,4.878]]){
   r.wall(x,21.916,width,.207,low,.932,pale,'brickface');
   r.box(x,low+1.02,21.914,width+.031,.059,.224,steel)
  }
  r.print.sign('E2      /     E3',-105.964,3.057,21.789,2.192,.447,PI,'#0c3754','#fff7ee','TECH HUB    →');
  r.print.sign('E2    /    E1',-47.172,3.176,21.868,2.51,.506,PI,'#133b57','#f1f3df','LIFT    →');
  r.buttonSign('↑     E2   /   E1     →','←    THE  COMMON  GROUND     •     E3',-105.902,3.488,26.041,2.818,.632,PI);
  r.buttonSign('E2   /   E2A    →','←    E3     •     E4',-47.324,3.971,26.032,2.702,.539,PI);
  r.buttonSign('E3    ↑','THE  COMMON  GROUND',-105.964,3.059,21.847,2.196,.451);
  r.buttonSign('E4    ↑','ARISE  &  SHINE',-47.172,3.176,21.926,2.53,.513);
  const a=-45.875,b=-31.174,length=b-a;
  const tilt=Math.atan2(Y-low,length);
  r.part('lobbytile',(a+b)/2,(Y+low)/2-.143,23.943,Math.hypot(Y-low,length),.277,4.862,0xad7056,0,0,tilt);
  const ramp=(x,z)=>w.base+lerp(low,Y,clamp(((x-w.x)*w.c+(z-w.z)*w.s-a)/length,0,1));
  r.hit((a+b)/2,low-.262,23.943,length,Y-low+.266,4.862,ramp);
  for(let z of [22.238,26.061]){
   r.beam([a,low+.96,z],[b,Y+.96,z],.059,steel,'round');
   for(let j=0;j<8;j++)r.round(lerp(a,b,j/7),lerp(low,Y,j/7)+.484,z,.039,.949,steel);
   r.hit((a+b)/2,low, z,length,Y-low+1.006,.092)
  }
  r.floor(-29.102,24.046,4.248,5.009,Y,.246,0xb57253,'lobbytile');
  r.floor(-27.433,34.02,6.291,16.662,Y-.014,.331,0xb7b4ac,'tile');
  r.wall(-26.799,31.284,.268,19.438,low,4.563,0xbfbcb3);
  r.box(-26.983,3.313,31.275,.089,1.139,17.119,0x3c565b);
  for(let j=0;j<5;j++)r.lamp(-28.777,roof-.419,26.687+j*3.068,.454,.053,.962);
  for(let x of [-31.701,-59.281,-107.41]){
   r.round(x,Y+1.24,26.013,.081,3.741,red)
  }
 }
 function hub(w,r){
  const x=-33.029,z=40.934;
  for(let i of [-1,1])r.wall(x+i*1.811,39.118,.311,3.459,Y,3.596,0xb7b7ad);
  r.wall(x,37.654,4.17,.258,Y,3.596,0xb7b7ad);
  r.wall(-24.557,38.132,4.329,9.151,Y,4.964,0xbbb8ad);
  r.floor(-33.053,41.741,4.216,2.245,Y-.006,.343,0xb6b4ad,'tile');
  for(let [l,h]of[[-43.726,-34.595],[-31.462,-22.38]])r.floor((l+h)*.5,39.998,h-l,8.029,U,.435,0xab6751,'lobbytile');
  r.floor(x,42.453,3.139,3.111,U,.435,0xab6751,'lobbytile');
  r.floor(x,36.841,3.139,1.756,U,.435,0xab6751,'lobbytile');
  r.floor(-32.818,44.929,21.212,2.406,U-.009,.364,0xae624f,'lobbytile');
  for(let i of [-1,1])r.wall(x+i*2.029,38.632,.329,4.374,U,3.384,0xd4d4ce);
  r.wall(x,37.385,4.578,.311,U,3.384,0xd4d4ce);
  // Paired doors at two levels. Keep both landing areas open, with
  // a clear line to the next glazed door as the player leaves the lift.
  new GalleryLift(r,x,z,0,'E2',['B1','L3'],[Y,U],[3.153,2.726],[-1.048,-PI*.5]);
  r.panel(-30.51,43.644,15.353,5.356,U-.746,.416,0xeeb41a,'soffit');
  r.panel(-30.34,42.801,15.76,6.451,U+2.872,.321,pale,'soffit');
  for(let j=0;j<6;j++){
   const u=-37.36+2.297*j;
   r.lamp(u,U-.793,44.057,.559,.041,.532);
   r.lamp(u,U+2.846,44.136,.433,.033,.448);
   r.box(u,U+2.679,41.038,.15,.149,4.229,red)
  }
  r.box(-29.189,U+2.593,41.047,15.493,.121,.125,red);
  r.wall(-36.273,39.692,1.43,6.587,Y,5.794,pale);
  r.panel(-35.647,44.693,17.68,.211,U-.766,.663,white);
  for(let j=0;j<2;j++){
   const u=-36.341-j*1.376;
   r.wall(u,41.181,.8,1.061,Y,5.973,pale);
   r.box(u,U+.9,41.513,.64,.84,.411,red);
   r.print.sign('FIRE',u,U+.91,41.733,.41,.258,0,'#992323','#ffeedd','HOSE REEL')
  }
  r.wall(-36.047,45.855,16.315,.235,U,1.111,white);
  r.wall(-43.491,41.196,.326,9.554,U,3.317,0xe4e2df);
  r.wall(-24.713,45.851,6.591,.269,U,3.109,white);
  r.wall(-30.277,38.858,1.635,4.209,U,3.373,pale);
  r.wall(-27.091,38.511,4.313,4.674,U,3.266,pale);
  r.wall(-24.542,37.129,4.941,1.192,U,3.287,white);
  r.wall(-25.764,39.716,1.508,4.417,U,3.242,white);
  r.wall(-27.72,40.479,.217,2.409,U,3.344,white);
  r.wall(-27.72,45.4,.217,1.026,U,3.344,white);
  r.sideDoor(-27.73,U,43.068,2.126,2.258,-1,'Tech Hub','E2   /   LEVEL 3');
  r.wall(-22.188,44.287,.341,3.244,U,3.274,0xe3e0d6);
  r.sideDoor(-21.415,U,39.873,1.831,2.28,-1,'E2A   /   L2','STUDIOS  •  GALLERY');
  r.wall(-21.417,41.878,.342,1.463,U,3.191,white);
  r.floor(-24.811,41.649,5.801,7.787,U+.036,.203,0xb29171,'wood');
  r.panel(-24.667,41.769,5.981,7.827,U+2.856,.095,0xe0ded3,'soffit');
  r.box(-24.683,U+.147,37.679,4.636,.322,.247,0x7a674b);
  r.print.sign('E2A    →',-23.917,U+1.677,37.788,1.765,.416,0,'#173855','#fff7e9','LEVEL  2');
  r.print.sign('TECH HUB  →',-26.119,U+1.586,45.684,2.419,.479,PI,'#143857','#efefdd','E2   •   03');
  r.buttonSign('←    E2     /     B1','E1   •   PITSTOP     /     E4',-27.762,4.438,43.117,2.779,.528,PI/2);
  r.buttonSign('E2    ↑','LIFT     •     B1',-28.856,4.026,33.472,1.797,.409,PI);
  for(let i=0;i<5;i++){
   r.box(-27.112,3.296,27.131+3.101*i,.18,1.259,.084,pale);
   r.print.sign(i%2?'INNOVATE':'DESIGN',-30.493,3.331,28.099+2.156*i,1.198,.659,PI/2,i%2?'#305476':'#237269','#d7e6e5','COLLEGE   •   CDE')
  }
  r.buttonSign('E2A     /     TECH HUB    →','LIFT    •     L3',-33.044,4.739,41.234,2.588,.411);
  r.print.sign('E2',-26.706,3.518,42.719,1.49,1.217,0,'#c4c2b6','#223343','B1      /      LIFT');
  for(let u of [-21.941,-24.488])for(let v of [38.995,43.775])r.lamp(u,U+2.808,v,.631,.052,.556);
  w.box(-31.827,U-.295,46.012,19.448,.658,.434,0xf1b836);
  w.box(-31.827,U+3.412,46.032,19.463,.619,.496,0xe1e0df);
  for(let i=0;i<6;i++)w.box(-40.824+3.47*i,U+1.648,45.981,.232,3.166,.297,0xe6e6df);
  for(let x of [-27.937,-42.012]){
   r.wall(x,45.88,.395,.489,Y,5.521,pale);
   r.box(x,5.985,44.221,.442,.263,4.097,ochre)
  }
 }
 function cross(w){
  DesignLink.info(w,'E1 / E2 link','E2 至 E1 连廊',2,8.283);
  const x=-41.12,z=46.814;
  const r=new CDECommons(w,'E2 · cross link to E1',142,x,z,Y);
  r.floor(x,z,3.001,12.764,7.617,.311,0xc6815a,'lobbytile');
  r.floor(x,41.365,3.979,1.948,Y-.016,.342,0xa8b2b1,'tile');
  r.panel(x,z,3.442,12.361,6.841,.579,0xf4b718,'soffit');
  for(let j of [-1,1]){
   const u=x+j*1.531;
   r.wall(u,z,.207,12.472,U,.942,white);
   r.box(u,U+1.03,z,.083,.074,12.231,steel);
   for(let v of [41.737,51.922])r.wall(u,v,.419,.514,Y,5.664,pale);
   r.lamp(x,6.818,z+j*2.887,.594,.042,.592)
  }
  r.finish()
 }
 function build(w){
  DesignLink.info(w,'Engineering 2 (E2)','工程二号楼 E2',5,top);
  const r=new CDECommons(w,'E2 · Tech Hub',177,-34.04,36.365,Y);
  hall(w,r);hub(w,r);r.finish()
 }
 return {build,cross}
})();
