'use strict';
// Acacia's two angles make a small triangular space below the gallery.
// Keep the curved seating low: the main sightline runs under the trees
// from the steps between the two Learn Lobes.
const AcaciaCourt=(()=>{
 const {U,K,ivory,white,linen,clay,grey,steel,coal,teal,oak,walnut,mahogany,rail,steps,at}=CollegeSouth;
 const {floor,wall,pier,garden,path,tree,sign,link,awning}=CollegeGarden;
 const {plant,coffee}=CollegeRooms;
 function court(r){
  const x=-26.062,z=-82.49;
  floor(r,-48.492,-18.09,-89.319,-71.522,K-.027,0xd8d0c0,'frWalk',.255);
  floor(r,-33.456,-16.639,-106.443,-89.205,K-.032,0xddd6c6,'frWalk',.252);
  floor(r,-32.186,-19.229,-71.608,-46.22,K-.031,0xc8c1b4,'frWalk',.271);
  floor(r,-51.859,-48.492,-81.069,-75.645,K-.026,clay);
  path(r,-51.829,-78.413,-59.223,-78.39,K-.026,at(-59.223,-78.39)+.037,4.729,clay,12);
  // Lightly polygonal deck strips follow the open arc of the court.
  for(let i=-20;i<=20;i++){
   const t=i*.173,w=2*Math.sqrt(1-t*t/13.434);
   r.wood(x,K-.022,z+t,w*3.889,.076,.17,i%3?0x9c6f58:0xb07f64);
   for(let j of [-1,1])r.box(x+j*w*1.94,K+.019,z+t,.018,.005,.017,steel)
  }
  const radial=(a,b,h,off=0)=>[x+(4.496+b)*Math.cos(a)+Math.sin(a)*off,K+h,z+(4.226+b)*Math.sin(a)-Math.cos(a)*off];
  for(let j=0;j<19;j++){
   const a=-1.942+.151*j;
   if(j===6||j===7)continue;
   r.box(...radial(a,0,.192),.781,.433,.711,0xe5ded1,-a);
   r.box(...radial(a,0,.421),.818,.058,.734,0xeadfce,-a);
   const [u,,v]=radial(a,0,0);
   r.hit(u,K,v,.841,.434,.709,false,a);
   if(j%3===1){
    let [b,,c]=radial(a,-.863,0);
    r.action(b,K,c,1.243,'坐在弧形看台',()=>Venues.sit(r.v(u,K+1.244,v),r.s.angle+a-PI/2,true),.144,.194)
   }
   r.box(...radial(a,.811,.147),.913,.346,.853,0x4d4930,-a);
   for(let k of [-1,1]){
    r.part('soft',...radial(a,.809,.388,.186*k),.564,.266,.447,j%3===0?0x48572d:0x563e39,-a)
   }
  }
  const kit=CollegeGarden.plants();
  for(let i=0;i<67;i++){
   if(i>=20&&i<=27)continue;
   const a=-2.03+i*.044;
   const [u,,v]=radial(a,.658+.337*r.rand(),0);
   const [x,z]=r.pt(u,v);
   kit.add(i%3?'fern':'sedge',x,K+.337,z,.573,.343+.207*r.rand(),.588,i%4===0?0x714332:0x4e612f,a+r.rand());
   if(i%5===2)kit.add('bloom',x,K+.642,z,.521,.283,.485,0xd69e6e,a)
  }
  for(let i=0;i<3;i++){
   const u=-19.987+i*1.172,dy=.916*i;
   r.box(u,K+.207+dy*.5,-84.558,1.24,.463+dy,7.135,0xafa69a);
   garden(r,u,K+.449+dy,-84.559,1.232,7.135,.401,i===2?2:0,0xcdc9bc)
  }
  // The low arc has two openings, one toward each lobe.
  for(let a of [-1.706,-.614,.501]){
   const [u,,v]=radial(a,.827,0);
   tree(r,u,K+.341,v,.82)
  }
  garden(r,-28.441,K,-86.65,4.522,.876,.393);
  garden(r,-32.464,K,-84.291,1.299,3.331,.384,1);
  garden(r,-35.499,K,-73.891,1.755,.763,.373);
  garden(r,-45.552,K,-81.386,6.516,.888,.419,2);
  garden(r,-24.44,K,-102.078,5.034,.86,.38,1);
  for(let z of [-68.136,-54.135,-50.48]){
   garden(r,-20.748,K,z,2.013,3.461,.37,0,0xbdb9b4)
  }
  for(let j of [-1,1]){
   const u=x-1.612*j;
   r.npcAt('awcourt'+(j>0?'1':'2'),u,K+.018,z+.651*j,j*PI/2,j>0?'walker':'hiker',j>0?'Rhea':'Mel','在庭院里找同伴的同学','idle')
  }
  r.buttonSign('SOUTH LEARN LOBE','Writing Centre   /   Multimedia Lab',-38.21,K+2.789,-75.734,5.342,.674,PI);
  for(let k of [-1,1])r.box(-38.217+k*2.454,K+1.391,-75.759,.069,2.784,.084,steel);
  r.buttonSign('WEST LEARN LOBE','Project Space   →',-24.287,K+2.286,-90.248,3.812,.681,0);
  for(let k of [-1,1])r.box(-24.287+k*1.766,K+1.233,-90.249,.081,2.376,.085,steel)
 }
 function upper(r){
  // Threshold at the north side of the Acacia tower. The entrance
  // facing College Avenue East stays close to the original street grade.
  floor(r,-19.078,23.784,-79.576,-72.094,U-.018,linen);
  floor(r,-27.532,-24.37,-72.788,-46.32,U-.029,clay);
  floor(r,-27.534,-18.522,-74.825,-72.027,U-.037,clay);
  path(r,23.763,-75.606,27.226,-75.681,U-.016,at(27.226,-75.681)+.012,5.178,clay,6);
  wall(r,-17.914,23.729,-79.514,-72.106,K-.586,U-K+.314,0xaba99f);
  for(let v of [-49.491,-55.702,-62.736,-70.406]){
   pier(r,-26.748,K-.03,v,U-K-.232,.327);
   pier(r,-24.87,K-.03,v,U-K-.232,.327)
  }
  rail(r,[[-24.697,-46.489],[-27.429,-46.489],[-27.429,-57.39]],U);
  rail(r,[[-27.422,-63.414],[-27.422,-72.557]],U);
  // Both upper doors are on slightly oblique walks, with no lips.
  link(r,[-24.211,-59.539],[-30.449,-60.645],U-.014,4.19,3.384,'both');
  rail(r,[[-27.093,-57.958],[-30.668,-58.599]],U);
  rail(r,[[-27.02,-62.118],[-29.876,-62.649]],U);
  link(r,[-36.043,-84.897],[-32.856,-73.504],U-.036,3.056,3.386,'right');
  link(r,[-33.854,-73.537],[-25.676,-73.557],U-.029,2.507,3.386,'left');
  for(let f of [.104,.491,.922])pier(r,-36.029+3.1*f,K-.038,-84.897+11.343*f,3.91,.351);
  rail(r,[[-34.485,-84.709],[-31.726,-74.867],[-28.672,-74.869]],U);
  rail(r,[[-37.344,-84.291],[-34.083,-72.527],[-27.491,-72.378]],U);
  // Direct stair at the east lip of the sunken court.
  steps(r,-29.143,-76.819,-19.012,-76.819,K-.024,U-.018,3.584,25,true,0xd8cbbb);
  rail(r,[[-19.061,-78.817],[-19.061,-79.528],[-12.795,-79.528]],U);
  rail(r,[[-7.595,-79.482],[23.649,-79.482]],U);
  // Approach the front steps of Chua Thian Poh Hall along its own axis.
  link(r,[-11.073,-76.713],[-9.087,-83.462],U-.021,4.846,3.602,'right');
  for(let k of [-1,1]){
   const x=-10.35+2.351*k,z=-79.484+.695*k;
   rail(r,[[x,z],[x+1.03,z-3.538]],U)
  }
  awning(r,[-23.777,-73.446],[22.472,-74.281],U-.018,2.594,3.362,0xd9dcd8,'right');
  awning(r,[-25.964,-70.872],[-25.974,-47.81],U-.025,2.747,3.413,0xe1dfd5,'right');
  r.buttonSign('CHUA THIAN POH HALL','WEST LEARN LOBE   ←',-11.39,U+2.88,-75.034,4.217,.602,0);
  for(let i of [-1,1])r.box(-11.39+1.77*i,U+3.317,-75.034,.044,1.008,.046,steel);
  sign(r,20.137,U,-78.827,0,'Acacia College','LEARN LOBE',5.226);
  for(let i=0;i<3;i++){
   const x=.344+i*5.562;
   garden(r,x,U-.018,-78.233,4.214,2.042,.362,1,0x997156);
   for(let j of [-1,1]){
    r.wood(x,U+.361,-78.241+j*1.035,4.491,.171,.531,0x965f42);
    r.hit(x,U-.012,-78.241+j*1.035,4.502,.424,.525)
   }
   r.action(x,U,-76.511,1.255,'坐在树下长椅',()=>Venues.sit(r.v(x,U+1.241,-77.075),r.site.angle+PI/2,true),.219)
  }
 }
 function build(s){
  const r=new CollegeSouth.Commons(s,'Acacia · Lower Court',-25.409,-77.279,K,89,4.126,65);
  r.contains=()=>false;court(r);upper(r);r.finish()
 }
 return {build}
})();
