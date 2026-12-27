'use strict';
// The blue posts carry a laminated yellow canopy from 18301. A second
// covered path continues beyond the banner to the library steps.
const ScienceColonnade=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby,blue,gold,maize,tile,rice,west,canteen,lib,stop,H,gallery,slope,cap,tone,girder,bench}=ScienceWay;
 const bus=[[45.203,15.728],[42.284,15.743],[19.706,25.339],[19.395,29.561]];
 const runway=(x,z)=>stop*clamp(((x-19.706)*.92-(z-25.339)*.391+.382)/24.735,0,1);
 function shelter(s,r){
  const paving=PavingRibbon.road(s,true,runway,local,'LT27 · covered walk');
  const edge=paving.path(bus,3.576,0xb89c83);
  paving.finish();
  for(let [k,p]of edge.entries()){
   for(let [i,[x,z]]of p.entries()){
    let y=runway(x,z);
    if(k>0&&k!==1){
     const [u,v]=edge[k-1][i];
     s.tops.quad(s.v(u,runway(u,v),v),s.v(x,y,z),s.v(x,base(x,z)-.192,z),s.v(u,base(u,v)-.192,v),0xb9b5ad,1,1,s.i);
     if(k===3||k===2&&i!==1)continue;
     r.beam([u,runway(u,v)+.051,v],[x,y+.051,z],.156,stone)
    }
   }
  }
  const post=(x,z)=>{
   const y=runway(x,z);
   s.post(x,y+1.717,z,.199,3.432,blue);
   r.hit(x,y,z,.396,3.479,.396);
   for(let j=0;j<5;j++)s.post(x,y+.714*j+.392,z,.208,.023,0xc5c4b6)
  };
  for(let i=1;i<bus.length;i++){
   const [x,z]=bus[i-1],[u,v]=bus[i],d=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x),n=i===2?7:1;
   const local=(j,k=0)=>[lerp(x,u,j/n)-k*Math.sin(a),lerp(z,v,j/n)+k*Math.cos(a)];
   for(let j=0;j<n;j++){
    const [cx,cz]=local(j+.5),top=runway(cx,cz)+3.391;
    support(s,cx,top,cz,d/n+.097,.183,3.928,maize,a);
    support(s,cx,top+.179,cz,d/n+.125,.182,4.044,smoke,a);
    for(let side of [-1,1]){
     const [m,q]=local(j+.5,side*1.997);
     support(s,m,top+.036,q,d/n+.148,.434,.193,blue,a);
     if(i===2&&j!==0||i===3)post(...local(j,side*1.563))
    }
    if(i===2&&j===0)for(let side of [-1,1])post(...local(.298,side*1.499));
    r.lamp(cx,top-.1,cz,1.292,.032,.632,0xfff3d8,-a)
   }
  }
  cap(s,r,19.552,25.641,4.398,3.21,3.201,maize);
  post(17.583,29.286);post(21.014,29.262);
  r.print.sign('FACULTY OF SCIENCE',19.294,2.754,29.086,3.471,.781,PI,'#f3ad28','#32324b');
  r.print.sign('WELCOME  TO',19.297,3.024,29.073,1.101,.196,PI,'#432b20','#ffefbe');
  r.print.sign('LT27     /     BUS  STOP',19.294,2.797,29.451,3.474,.643,0,'#f5ab20','#34324b','18301    •    LOWER  KENT  RIDGE  RD');
  // A row of display boards accompanies the approach. The contours,
  // titles and diagrams are original illustrations.
  for(let j=0;j<3;j++){
   const [x,z]=bus[1],[u,v]=bus[2],a=Math.atan2(v-z,u-x);
   let t=.186+j/7;
   const p=(y,k)=>[lerp(x,u,t)-k*Math.sin(a),runway(lerp(x,u,t),lerp(z,v,t))+y,lerp(z,v,t)+k*Math.cos(a)];
   support(s,...p(1.601,-1.584),2.956,2.433,.111,0xc4d4d2,a);
   support(s,...p(1.398,-1.518),2.694,1.666,.046,[0x315f68,0x35435b,0x42634f][j],a);
   r.print.sign(['THE EARTH','LIFE SCIENCES','DATA + DESIGN'][j],...p(2.484,-1.506),2.745,.396,-a,'#e9eae1','#33425c');
   for(let k=0;k<18;k++){
    const [w,b,e]=p(.649+.393*(1+Math.sin(k*.445+2*j)),-1.469),d=(k-8.5)*.133;
    support(s,w+Math.cos(a)*d,b,e+Math.sin(a)*d,.109,.073+Math.cos(k*.277+j)**2,.038,[0x92b78c,0x8daece,0xdec088][j],a)
   }
   r.hit(...p(.438,-1.56),2.971,2.429,.194,false,a)
  }
 }
 function court(s,r){
  tone(s,r,10.884,43.739,9.277,7.721,0,tile,'sciSquares',2.578);
  tone(s,r,18.23,44.439,6.942,9.019,.004,tile,'sciSquares',2.768);
  cap(s,r,14.01,43.825,15.54,8.163,H,0xbf9a62);
  cap(s,r,18.136,48.217,7.092,1.453,H-.117,stone);
  for(let z of [41.81,45.572]){
   for(let x of [7.778,12.702,18.439])r.lamp(x,H-.033,z,2.192,.068,.369,0xffefd8);
   bench(r,19.755,.002,z,PI/2);
   bench(r,8.469,0,z);
   bench(r,12.087,0,z)
  }
  bench(r,10.724,.003,31.259);bench(r,15.145,.002,31.259,PI/2);
  for(let x of [6.431,13.443]){
   for(let z of [40.398,47.326])girder(s,r,x,0,z,H,[0x319675,0xcd7739][x>12?1:0])
  }
  rail(r,[[6.371,40.038],[6.371,47.574],[14.648,47.574]],0,false,false);
  rail(r,[[8.133,32.794],[8.133,29.644],[17.463,29.644]],0,false,false);
  // Low planting fills the pocket at the turn, behind the railing.
  const plants=new GardenKit();
  for(let j=0;j<7;j++){
   const x=-5.178+1.641*j,z=41.582;
   plants.bed(s,x,z,1.674,1.391,1.197,'hedge',[j%2?0x688234:0x476933,0x829d55],.046)
  }
  plants.build()
 }
 function library(s,r){
  // From the shared foyer past the return of LT29, under the covered
  // portico and up to the yellow tactile strip outside the stacks.
  tone(s,r,13.037,54.506,3.721,14.041,0,0x887061,'sciSquares',2.004);
  cap(s,r,13.082,54.591,4.069,14.336,3.491,0xb49054);
  for(let i=0;i<4;i++){
   const z=48.808+3.979*i;
   girder(s,r,11.482,0,z,3.51,i%2===0?0x286f93:0xd48b49);
   r.lamp(13.038,3.451,z,1.553,.057,.287,0xfff9e6)
  }
  rail(r,[[11.39,47.695],[11.39,61.461]],0,false,false);
  // The canopy ends at the kerb. The last six metres are the
  // zebra crossing visible from the library pickup point.
  const w=PavingRibbon.road(s,true,slope,local,'LT29 to MSL');
  w.lane([[[11.166,61.391],[14.83,61.391]],[[11.166,66.128],[14.821,62.991]],[[13.771,67.556],[16.939,63.649]],[[17.908,67.619],[21.414,63.689]],[[17.926,67.905],[21.445,67.905]]],0xe1d4cd);
  w.finish();
  for(let [x,z,b,d] of [[12.981,63.715,4.032,4.754],[17.618,65.647,7.856,4.193]]){
   const y=slope(x,z);
   cap(s,r,x,z,b,d,y+3.526,0xd1cebf);
   support(s,x,y-1.468,z,b,2.259,d,grey);
   for(let j of [-1,0,1])r.lamp(x+.981*j,y+3.471,z,.464,.068,.441,0xfffce8)
  }
  for(let [x,z] of [[11.414,65.993],[14.331,63.247],[18.137,67.429],[21.088,64.287]]){
   const y=slope(x,z);
   girder(s,r,x,y,z,y+3.891)
  }
  const road=PavingRibbon.road(s,false,slope,local,'MSL · pickup point crossing');
  const kerb=[[16.929,67.895],[16.877,74.137]],pave=[[22.995,67.757],[22.989,74.021]];
  const yAt=(x,z)=>lerp(slope(x,z),base(x,z)+.103,T.MathUtils.smoothstep(x,22.986,31.79));
  road.lane([kerb,pave,[[31.91,67.168],[31.91,73.789]]],0xb7babc,yAt);
  road.finish();
  for(let i=0;i<7;i++){
   let z=68.421+i*.803;
   MedApproach.mark(s,18.016,z,21.433,z-.023,.438,.026,i?paper:0xe3d5b7,yAt)
  }
  for(let u of [0,.166])MedApproach.mark(s,17.147,67.989+u,29.769,67.635+u,.071,.023,0xf4c255,yAt);
  for(let i of [-1,1]){
   const x=19.738+1.621*i,y=slope(x,67.672);
   r.round(x,y+.431,67.601,.054,.864,steel);
   r.round(x,y+.746,67.601,.055,.093,0xeab84d)
  }
  r.print.sign('MEDICINE + SCIENCE',19.661,2.58,67.473,2.723,.474,PI,'#283a49','#f3f4e6','L I B R A R Y')
 }
 function build(s,r){shelter(s,r);court(s,r);library(s,r)}
 return {build}
})();
