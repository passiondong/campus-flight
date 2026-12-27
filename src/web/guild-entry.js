'use strict';
// A long dark soffit, a white edge under the overhang, a short raking
// screen and the glazed portion of the hall face Kent Ridge Drive.
const GuildEntry=(()=>{
 const {Y,F,M,L,TN}=KentGuild;
 const {axis,ground,shellBox:box}=ArtsLink;
 const {rail,glazing,steps}=EducationCentre;
 const white=0xe2e2dd,metal=0x868a89,silver=0xacb4b7,light=0xffefcf,
  ink=0x202e35,chalk=0xd3cabc,beige=0xa09b8d,grey=0x9c9b98,iron=0x525658,
  ash=0x9c9d9a,zinc=0x979d9d,wood=0x68422d,black=0x323735;
 function face(s,r){
  r.part('metal',-20.347,10.412,8.222,46.169,.51,9.273,0x4d5052);
  box(s,-20.347,10.491,8.353,46.136,.509,9.122,0x888f91);
  for(let i=0;i<39;i++){
   const x=-43.115+1.196*i;
   r.box(x,10.473,12.931,1.182,.574,.118,silver);
   r.box(x,10.12,8.264,.031,.046,9.361,0x808683);
   if(i%2===0)for(let j of [6.622,11.157]){
    r.round(x+.17,10.114,j,.071,.048,0x2e3436);
    r.lamp(x+.17,10.074,j,.114,.039,.115,light)
   }
  }
  for(let j=0;j<6;j++)r.box(-20.278,10.149,4.611+j*1.621,46.199,.046,.017,0x878785);
  for(let i=0;i<2;i++){
   const x=i===0?-30.617:-19.667,w=i===0?18.609:3.301;
   r.wall(x,3.751,w,.698,-1.675,11.916,white,'limestone');
   r.box(x,10.1,4.189,w,.242,.441,white)
  }
  r.wall(-41.16,3.721,2.763,1.779,-1.778,12.087,0x9a9b95,'granite');
  r.wall(-27.174,-9.348,.618,26.79,0,10.56,white);
  for(let i=0;i<34;i++)r.box(-39.622+i*.658,4.947,4.113,.018,10.341,.029,0xb3b3ad);
  for(let i=0;i<4;i++)r.box(-28.489,1.461+2.349*i,4.116,22.171,.021,.033,0xc2bfb6);
  // Carved wall and the exposed lettering over the smaller plinth.
  r.part('limestone',-31.629,2.982,4.592,15.463,7.847,.941,0xc3bcb3);
  r.hit(-31.66,-1.464,4.594,15.474,8.413,.997);
  for(let i=0;i<6;i++){
   for(let j=0;j<9;j++)r.box(-38.391+j*1.686,.384+i*1.158,5.073,1.682,1.154,.059,
    [0xb6b1aa,0xc5c0b7,0xc4bcb2,0xc0bcb4][(i*j+2*i+j)%4])
  }
  BizType.raised(s,-37.953,4.002,5.126,0,[['NUSS',4.344,1.019,.018,.168,.148]],'Kent Ridge · NUSS');
  r.label('The Graduate Club',-35.536,3.524,5.166,4.731,.662,0,'#3c4141',null,'','Georgia');
  for(let j=0;j<3;j++){
   let x=-41.674+j*.618;
   s.box(x,2.011,5.071,.613,6.839,1.161,0x8d9390)
  }
  // Triangular silver fins below the logo, full height near the entry.
  for(let i=0;i<72;i++){
   let x=-37.364+i*.174,h=.124+.067*i;
   r.box(x,h*.5-.354,6.245,.148,h+.35,.243,i%2?0x888c8b:0xa0a5a7)
  }
  r.beam([-37.449,-.147,6.224],[-24.924,4.764,6.224],.128,0x55595b);
  r.hit(-31.313,-1.213,6.205,12.759,3.695,.433);
  s.box(-31.14,-.661,5.809,13.612,1.537,1.342,slate());
  function slate(){return 0x999991}
  r.part('soft',-39.764,1.476,5.921,1.121,.778,.819,0x2c2d2b);
  s.box(-39.726,.058,5.926,2.64,1.447,1.601,0x969389);
  // Bronze filter over the transom.
  r.wall(-8.95,3.958,18.163,.371,L,3.207,ink);
  for(let j=0;j<14;j++)r.part('glass',-17.527+j*1.31,8.521,4.228,1.279,2.384,.106,0x78aba4);
  for(let i=0;i<8;i++){
   box(s,-8.959,6.321+i*.384,4.531,18.355,.082,.781,i%2?0x275058:0x385b5b)
  }
  for(let x of [-17.828,-11.764,-5.991,.046])box(s,x,7.727,4.699,.071,3.432,.384,black);
  r.sideDoor(.066,0,-.043,2.593,2.172,1,'','');
  r.sideDoor(.066,M,-.043,2.681,2.126,1,'','');
  r.door(-11.931,F,4.167,3.438,2.415,1,'NUSS   /   KENT RIDGE','GUILD HOUSE');
  for(let [u,v]of [[-18.321,-14.828],[-9.007,-.038]])glazing(r,[[u,4.137],[v,4.137]],F,3.642,1.268,iron,null,false);
  glazing(r,[[-18.326,4.147],[-.021,4.147]],3.646,L+.045,1.349,iron,null,false);
  for(let x of [-18.072,-14.946,-8.951,-4.495,-.082]){
   r.box(x,3.805,4.127,.129,7.562,.277,black);
   r.hit(x,F,4.117,.137,7.711,.218)
  }
  r.box(-9.074,3.637,4.087,18.251,.274,.522,0x918a7d);
  for(let [h,word]of [[F,'NUSS    /    GALLERY'],[M,'NUSS    /    LINK BRIDGE']]){
   r.box(.426,h+2.421,-.046,.506,.491,3.053,0x1b3a44);
   r.print.sign(word,.692,h+2.433,-.046,2.94,.409,PI/2,'#193642','#fff3e5','KENT RIDGE GUILD HOUSE')
  }
  for(let m of [F,M])r.box(.072,m+3.312,-.018,.334,.314,4.441,white);
  for(let z of [-2.31,2.344])r.wall(.047,z,.364,.416,-.253,7.642,white);
  for(let [x,z,w,d]of [[-.056,3.318,.317,1.722],[-.067,-8.566,.341,12.297],[-.108,-19.571,.418,10.872]]){
   if(z< -15){r.wall(x,z,w,d,-.209,TN,white);continue}
   glazing(r,[[x,z-d/2],[x,z+d/2]],0,6.884,1.426,iron,null,false);
   for(let h of [.147,3.512,6.831])r.box(x,h,z,.362,.341,d,white)
  }
  r.wall(.032,-5.092,.312,19.294,L-.216,TN-L+.061,0x55493a);
  for(let i=0;i<39;i++){
   const z=-14.473+i*.482;
   box(s,.256,8.539,z,.62,3.63,.083,i%4===0?0x353a3c:0x5b5a54)
  }
  for(let j=0;j<6;j++)box(s,.619,7.061+.671*j,-5.079,.069,.054,19.105,grey);
  r.box(.579,6.82,-5.075,1.382,.632,19.434,0xe2e3dd);
  r.box(.669,6.462,-5.075,1.517,.112,19.413,slate());
  r.wall(-8.991,-19.836,18.714,.311,-.82,TN+.449,white)
 }
 function apron(s,r){
  const begin=-24.931,finish=.382;
  // Step-free arrivals along both sides of the short front flight.
  const verge=[[-18.832,3.636],[.032,3.621],[1.997,4.183],[.135,6.52],[-19.082,6.521]];
  walkPlate(s,verge,-1.579,-.008,0x968e81,0xc5aea1,0xa8a39a);
  r.part('tile',-9.767,.001,5.254,18.471,.022,2.347,0xd5c5af);
  const shape=(x,z,y)=>[x,y,z];
  for(let [l,h]of [[-18.913,-14.462],[-9.345,-.073]]){
   const z=9.787;
   const grade=(x,v)=>lerp(ground(s,x,z)+.11,0,clamp((z-v)/(z-6.342),0,1));
   const b=(a,v)=>s.v(...shape(a,v,grade(a,v)));
   const n=Math.ceil((h-l)/.748);
   for(let i=0;i<n;i++){
    let x=lerp(l,h,i/n),u=lerp(l,h,(i+1)/n);
    s.tops.quad(b(x,6.342),b(x,z),b(u,z),b(u,6.342),i%2?0xbca28b:0xb29a85,1,1,s.i)
   }
   addShape([[l,6.342],[h,6.342],[h,z],[l,z]].map(q=>s.pt(...q)),s.base-1.671,s.base+.024,
    (X,Z)=>s.base+grade(...KentGuild.point(X,Z)))
  }
  const b=ground(s,-11.936,9.701)+.085;
  steps(r,-11.934,9.786,-11.934,6.477,b,0,5.232,6,true,0xbcb4a3);
  r.part('limestone',-19.713,-.363,5.597,1.523,1.596,2.457,0x909383);
  r.part('metal',-18.401,1.307,6.25,.88,2.799,.411,0x525856);
  r.hit(-18.393,-1.14,6.241,.857,3.963,.431);
  r.print.sign('9',-18.337,1.896,6.467,.619,.594,0,'#3a4242','#f2f1df');
  r.print.sign('KENT RIDGE',-18.398,1.283,6.459,.714,.287,0,'#3a4242','#f2f1df','DRIVE');
  for(let i=0;i<24;i++)r.box(-17.514+i*.743,.022,5.436,.014,.018,2.08,0xab987f);
  // The low porch continues out towards the drop-off on the right.
  box(s,(begin+finish)*.5,3.809,6.104,finish-begin,.365,4.689,white);
  r.part('wood',-12.183,3.608,6.116,25.157,.16,4.657,0x785640);
  for(let i=0;i<=21;i++)r.box(-24.548+i*1.164,3.553,6.206,.022,.069,4.273,0x4f382a);
  for(let i=0;i<9;i++){
   const x=-23.391+2.812*i;
   for(let z of [4.716,7.565])r.lamp(x,3.509,z,.141,.066,.138,light)
  }
  for(let x of [-23.024,-18.816,-4.376,-.109]){
   const h=ground(s,x,6.938)-.151;
   s.post(x,(3.672+h)/2,6.938,.123,3.704-h,0x595e5b);
   r.hit(x,h,6.938,.231,3.744-h,.255);
   r.round(x,h+.368,6.938,.169,.739,0x313433)
  }
  for(let x of [-18.024,-6.674]){
   BizFoyer.plant(r,x,.012,4.96,1.976,0x876347);
   r.shade(x,0,4.916,.7,.686,.78,.636)
  }
  const nursery=courtNursery(s);
  for(let x=-41.37;x< -24.431;x+=.578){
   const z=7.014+(x+41.37)*.062;
   nursery.shrub(x,ground(s,x,z)+.382,z,.446,.444,.491,r.rand()>.5?0x5a8538:0x608b2a,r.rand())
  }
  for(let i=0;i<24;i++){
   const x=-21.783+1.574*Math.cos(i*2.399),z=7.129+1.136*Math.sin(i*2.399);
   nursery.shrub(x,ground(s,x,z)+.344,z,.558,.561,.361,i%2?0x5a7c45:0x74933f,i*.134)
  }
  nursery.bind(176)
 }
 function build(s,r){face(s,r);apron(s,r)}
 return {build}
})();
