'use strict';
// Sloping brown tile, yellow battens and the break in the handrail at
// the dark green lecture hall doors, as viewed from the canteen.
const ScienceLower=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby,blue,gold,maize,tile,rice,west,canteen,lib,stop,H,gallery,slope,cap,tone,girder,bench}=ScienceWay;
 function front(s,r){
  tone(s,r,5.701,36.575,31.719,6.807,.003,tile,'sciSquares',2.919);
  tone(s,r,14.816,31.286,13.385,3.826,.004,tile,'sciSquares',2.978);
  tone(s,r,-16.398,31.037,10.801,4.492,west,0xb8ab97,'sciSquares',1.938);
  cap(s,r,-.37,36.624,43.37,7.016,H+.251,maize);
  r.part('sciStrip',-6.713,H+.079,36.733,30.336,.349,6.941,0xc0924d);
  cap(s,r,14.86,31.333,13.363,4.145,H+.046,maize);
  for(let i=0;i<9;i++){
   const x=-20.009+i*3.34;
   r.box(x,H-.097,36.156,1.771,.088,.518,grey);
   for(let d of [1,-1])r.lamp(x,H-.152,36.156+.114*d,1.679,.049,.156,0xfffbe7);
   if(i%2===0){
    const u=x+1.597;
    r.round(u,H-.279,36.244,.028,.317,paper);
    r.round(u,H-.464,36.244,.137,.149,stone);
    for(let j=0;j<3;j++){
     const a=i+j*PI*2/3;
     r.box(u+.34*Math.cos(a),H-.474,36.244+.34*Math.sin(a),.663,.034,.141,0xd4ceba,-a)
    }
   }
  }
  for(let x of [-20.917,-16.17,-11.43,-6.69,-1.954,2.789,7.527,12.264,17.009]){
   const y=gallery(x,39.481),col=[0x2e729a,0xbb6542,0x459a91,0x665777][Math.round((x+20.917)/4.74)%4];
   girder(s,r,x,y,39.544,H+.239,col)
  }
  r.wall(-16.509,33.528,11.636,.321,.186,H-.043,rice,'limCeramic');
  r.wall(-10.753,30.926,.346,5.687,-.924,H+1.249,rice,'limCeramic');
  r.wall(-16.367,28.812,11.198,.326,west,H,rice,'limCeramic');
  r.wall(-21.737,30.812,.34,4.354,west,H,rice,'limCeramic');
  cap(s,r,-16.158,31.248,11.635,5.076,H+.232,stone);
  for(let j=0;j<4;j++){
   const x=-20.529+1.178*j,y=gallery(x,34.112);
   r.wall(x,34.147,1.087,.81,y,1.986,j===2?0xa3392e:0x747878);
   r.box(x,y+1.223,34.579,.974,1.126,.053,j===2?0x852d28:0x223736);
   for(let i=0;i<3;i++)r.box(x,y+.887+.264*i,34.627,.88,.065,.044,j===2?0xd5a79c:0xb0bab6);
   r.print.sign(['MIXED','PAPER','DRINKS','BOOKS'][j],x,y+1.784,34.647,.936,.239,0,'#234548','#f7edc9')
  }
  for(let i=0;i<3;i++){
   let x=-13.771+3.87*i,y=gallery(x,34.351);
   r.wood(x,y+.481,34.296,2.976,.136,.594,ash);
   for(let j of [-1,1])r.box(x+.969*j,y+.214,34.297,.115,.445,.541,steel);
   r.hit(x,y,34.287,2.932,.57,.581)
  }
  r.print.sign('LT27',0,3.171,33.704,2.216,.55,0,'#143e3c','#fffcf4','LIM SENG TJOE');
  r.print.sign('←  C4    THE FRONTIER',4.579,1.872,33.519,2.738,.491,0,'#192d40','#faf1e7');
  r.print.sign('LT28   ·   LT29   →',4.579,1.302,33.519,2.738,.477,0,'#192d40','#faf1e7')
 }
 function link(s,r){
  const w=PavingRibbon.road(s,true,gallery,local,'The Frontier · lecture foyer');
  const pave=(a,b,u,v,col,f)=>w.lane([[[a,u],[a,v]],[[b,u],[b,v]]],col,f);
  pave(-21.736,-10.127,33.174,38.185,tile,gallery);
  pave(-21.736,-10.127,38.185,39.978,0xb6aea4,gallery);
  w.finish();
  support(s,-15.931,-.813,36.53,11.729,1.514,6.748,smoke);
  for(let z of [35.169,38.197,39.876]){
   for(let j=0;j<=10;j++){
    const x=lerp(-21.574,-10.007,j/10),y=gallery(x,z);
    r.round(x,y+.496,z,.027,.986,silver);
    if(j===0)continue;
    const u=lerp(-21.574,-10.007,(j-1)/10),v=gallery(u,z);
    for(let h of [1.026,.562])r.beam([x,y+h,z],[u,v+h,z],.056,silver)
   }
   r.hit(-15.738,0,z,11.681,1.55,.074)
  }
  rail(r,[[-10.021,39.812],[6.377,39.82]],0,false,false);
  tone(s,r,-23.179,37.126,3.062,6.238,west,0x907d6a);
  const mid=lerp(west,canteen,.5);
  const path=36.861;
  steps(r,-24.64,path,-29.487,path,west,mid,4.203,10,true,0x98867a);
  tone(s,r,-30.481,path,2.029,4.278,mid,0x9c8c7c);
  steps(r,-31.449,path,-36.355,path,mid,canteen,4.203,10,true,0xb1a9a1);
  tone(s,r,-39.078,path,5.541,5.653,canteen,0xb9b1a4);
  for(let i of [-1,1]){
   const z=path+2.194*i;
   for(let [a,b,c,d]of [[-24.64,-29.487,west,mid],[-29.487,-31.466,mid,mid],[-31.46,-36.355,mid,canteen],[-36.355,-41.676,canteen,canteen]]){
    for(let j=0;j<4;j++){
     let t=(j+.5)/4,y=lerp(c,d,t);
     support(s,lerp(a,b,t),y-.279,z,Math.abs(b-a)*.25+.011,1.589,.211,stone)
    }
    r.beam([a,c+1.037,z],[b,d+1.037,z],.064,silver);
    r.hit((a+b)*.5,c-.118,z,Math.abs(b-a),d-c+1.241,.172)
   }
  }
  const cover=[[-41.821,-34.162,canteen],[-34.162,-29.477,3.947],[-29.477,-25.514,2.748],[-25.514,-21.931,1.852]];
  for(const [a,b,h] of cover){
   const x=(a+b)/2;
   cap(s,r,x,37.242,b-a,6.488,h+3.029,0xc0bbb1);
   for(let z of [34.32,40.111])girder(s,r,x,base(x,z)-.3,z,h+3.097);
   r.lamp(x,h+2.974,36.745,1.913,.063,.266,0xfff5da)
  }
  r.print.sign('LT27   /   28   /   29',-34.155,6.311,36.842,3.629,.731,-PI/2,'#263e50','#ffedcc','SCIENCE');
  r.print.sign('THE  FRONTIER',-29.643,5.276,36.823,3.597,.63,PI/2,'#263e50','#f1f1df','SCIENCE   CANTEEN')
 }
 function build(s,r){front(s,r);link(s,r)}
 return {build}
})();
