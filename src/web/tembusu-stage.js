'use strict';
// Tembusu Student Spaces, Basement 1. The mapped elevated route turns
// across the court above an open colonnade. The timber stage is lower.
const TembusuStage=(()=>{
 const {B,J,L,white,ivory,linen,clay,stone,steel,silver,grey,oak,walnut,mahogany,grass,slat,rail,steps,glazing}=CollegeSouth;
 const {floor,wall,garden,pier,tree,link,awning,path}=CollegeGarden;
 function stage(r){
  const s=r.s,y=J+.803,x=-39.606,z=-2.812;
  const p=[[-43.862,-7.238],[-35.111,-7.238],[-35.111,1.229],[-42.938,1.229],[-43.862,.639]];
  walkPlate(s,p,J-.112,y-.033,0x785345,walnut,stone);
  for(let i=0;i<47;i++){
   const l=Math.min(1,(46-i)*.271),a=lerp(-42.877,-43.821,l),w=-35.131-a;
   const col=[0x916452,0x8a6252,0x835b4e,0x815848,0x996857,0x8f6250][i%6];
   r.wood(a+w/2,y-.035,-7.139+i*.17978,w,.074,.175,col);
   if(i%5===1)r.box(-39.836-.853*Math.sin(i),y+.004,-7.139+i*.17978,.014,.009,.172,mahogany)
  }
  r.hit(-39.422,y-.121,z,8.673,.121,8.388,true);
  for(let i=0;i<5;i++){
   const v=1.12-i*2.058;
   r.part('rod',-35.205,y+1.444,v,.042,2.883,.042,silver);
   r.part('rod',-35.205,y+.056,v,.086,.122,.086,grey);
   if(i<4)r.beam([-35.205,y+2.857,v],[-35.205,y+2.857,v-2.062],.037,0xc3c6c7,'rod')
  }
  for(let i=0;i<3;i++){
   const v=-5.936+i*3.01;
   r.beam([-43.011,y+.101,v],[-42.882,y+2.503,v],.032,steel,'rod')
  }
  // Two access routes leave the full sightline from the seating clear.
  steps(r,-32.805,z,-35.137,z,J+.022,y,4.012,5,false,0xa47c66);
  steps(r,-45.695,z,-43.856,z,J+.021,y,3.188,5,false,linen);
  for(let v of [-5.946,.645]){
   garden(r,-32.721,J,v,4.151,1.736,.55,1);
   r.box(-35.015,J+.433,v,.167,.884,2.102,clay);r.hit(-35.013,J,v,.167,.864,2.09)
  }
  garden(r,-41.231,J,-7.616,5.791,.827,1.043,0,linen);
  garden(r,-40.941,J,1.741,6.344,.882,.979,0,linen);
  // Low bleachers across the east lip of the courtyard.
  for(let j=0;j<3;j++){
   const a=-28.755+.901*j;
   r.box(a,J+.186*(j+1),-3.069,.888,.372*(j+1),7.768,linen);
   r.hit(a,J,-3.069,.894,.372*(j+1),7.758);
   for(let i=0;i<5;i++)r.wood(a-.336+.167*i,J+.372*(j+1)+.038,-3.069,.158,.076,7.779,0x9a6c51);
   r.box(a-.452,J+.372*(j+1)-.066,-3.069,.027,.048,7.767,stone)
  }
  for(let i=0;i<4;i++){
   const v=-5.758+i*1.803;
   r.action(-29.517,J,v,1.31,'坐看下沉舞台',()=>Venues.sit(r.v(-28.894,J+1.237,v),r.site.angle-PI/2),.083)
  }
  for(let [i,v] of [-6.027,-3.376,-1.21].entries()){
   const u=-27.95+.901*(i%2);
   r.npcAt('tcaud'+i,u,J+.354+.37*(i%2),v,-PI/2,i===1?'walker':'hiker',['Lynn','Rui','Ken'][i],'Tembusu · 观众','reading');
   Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.044})
  }
  for(let i of [-1,1]){
   r.part('rod',x+1.287,y+.028,z+i*1.776,.176,.042,.176,0x262c2c);
   r.part('rod',x+1.287,y+.672,z+i*1.776,.018,1.33,.018,steel);
   r.beam([x+1.478,y+1.115,z+i*1.776],[x+.935,y+1.549,z+i*1.776],.019,steel,'rod');
   r.part('soft',x+.937,y+1.552,z+i*1.776,.103,.054,.053,0x141c20,0,0,-.437)
  }
  r.action(x+1.035,y,z-1.754,1.84,'站到话筒前',()=>{
   yaw=s.angle+PI/2;pitch=-.034;manual();notice('Tembusu · 开放舞台　转身看看台下的同学')
  },.082);
  for(let [u,v]of [[-43.377,-6.165],[-43.232,.279]]){
   r.box(u,y+.372,v,.476,.745,.499,0x212224);
   for(let k=0;k<2;k++)r.part('soft',u+.249,y+.262+k*.291,v,.031,.132,.132,0x383a3e);
   r.hit(u,y,v,.488,.78,.529)
  }
 }
 function crossing(r){
  // Main crossing follows the geometry of the two OSM bridge ways.
  link(r,[-25.346,-12.64],[-25.346,10.288],L,3.248,3.281,'left',J);
  link(r,[-25.346,10.207],[-41.168,3.052],L,3.031,3.281,'left',J);
  link(r,[-25.346,10.183],[-25.346,13.651],L,3.731,3.281,'none');
  floor(r,-23.798,-22.302,-12.585,10.963,L-.034,clay,'frWalk',.454);
  // Deep northern landing with a broad stair down to the covered deck.
  floor(r,-27.527,-22.884,-13.455,-7.1,L-.015,clay,'frWalk',.433);
  steps(r,-36.221,-10.327,-27.341,-10.327,J+.023,L,4.061,24,true,linen);
  garden(r,-36.032,J,-14.031,5.763,2.431,.718,1);
  garden(r,-42.631,J,-12.699,5.884,2.692,.576,1);
  for(let v of [-12.578,-7.983]){
   r.beam([-36.526,J+.048,v],[-27.441,L+.048,v],.241,white);
   r.beam([-36.526,J-.143,v],[-27.441,L-.143,v],.312,ivory)
  }
  rail(r,[[-27.426,-8.148],[-26.964,-7.414],[-26.961,8.143]],L,false,false);
  rail(r,[[-27.423,-12.502],[-27.423,-13.376],[-23.213,-13.376]],L,false,false);
  rail(r,[[-30.682,9.443],[-40.727,4.92]],L,false,false);
  rail(r,[[-26.692,7.911],[-40.547,1.86]],L,false,false);
  garden(r,-27.336,L,-3.883,.964,6.338,.358,0);
  garden(r,-27.479,L,4.74,1.211,5.678,.442,0);
  // Upper link to the classrooms at the west end.
  floor(r,-42.9,-39.623,2.865,6.513,L-.016,linen);
  slat(r,[-40.33,4.835],[-31.693,8.702],L-.303,.426,1.72,linen);
  for(let j=0;j<22;j++){
   const t=(j+.5)/31,x=-40.476+12.562*t,z=4.451+5.656*t;
   const [a,b]=r.pt(x,z);CollegeGarden.plants().add('fern',a,L-.017,b,.888,.538,.69,j%3?0x577431:0x486c3e,t);
   if(j%3!==2)r.part('soft',x+.312,L-.211-.099*(j%4),z-.994,.206,.394,.159,0x5b7d41,t,.066,.178)
  }
 }
 function build(s){
  const r=new CollegeSouth.Commons(s,'Tembusu · Amphitheatre',-32,-4,J,51,4.126,52);
  r.contains=p=>p.y>=J-.155&&p.y<4.135&&p.x< -22.39&&p.x> -50.32&&p.z> -16.8&&p.z<12.81;
  // A courtyard over sloping ground. Occlude the exposed edges from
  // below. Leave clearance under both parts of the high link.
  floor(r,-49.231,-15.697,-16.856,7.294,J,0xd5c9b8,'frWalk',.371);
  floor(r,-35.199,-15.691,7.241,14.085,J+.004,0xd5cbba,'frWalk',.381);
  floor(r,-39.413,-18.645,-21.481,-16.838,J-.004,clay);
  wall(r,-49.178,-15.708,-16.812,3.949,J-6.342,5.986,stone);
  wall(r,-28.44,-15.703,3.79,11.74,J-6.351,5.984,stone);
  wall(r,-39.366,-18.669,-21.456,-16.721,J-6.327,6.122,stone);
  for(let z of [-11.529,-6.034,-.462,5.052,10.827]){
   pier(r,-21.937,J,z,4.054,.465);
   r.box(-18.03,J+2.101,z,.261,3.773,4.985,0x395357);
   for(let v=-2;v<=2;v++)r.box(-18.18,J+2.07,z+v,.083,3.761,.057,steel)
  }
  for(let [x,z]of [[-26.252,-14.678],[-21.995,6.749],[-19.847,-6.981],[-39.322,4.342]])garden(r,x,J,z,1.796,2.131,.448);
  for(let z of [-14.664,4.462]){
   garden(r,-48.156,J,z,2.344,4.071,.341,1);
   rail(r,[[-49.012,z-2],[-49.012,z+2]],J,false,false)
  }
  const down=CollegeSouth.at(-58.886,-2.579);
  path(r,-58.886,-2.579,-49.076,-2.579,down+.044,J,4.813,clay);
  for(let z of [-5.043,-.167])r.beam([-58.886,down+1.284,z],[-49.129,J+1.071,z],.059,grey,'rod');
  for(let k=0;k<5;k++){
   const x=-58.73+k*2.299,h=lerp(down,J,(x+58.886)/9.858);
   for(let z of [-5.023,-.181])r.part('rod',x,h+.397,z,.043,1.628,.043,steel)
  }
  crossing(r);stage(r);
  r.buttonSign('AMPHITHEATRE','B1    /    TEMBUSU COLLEGE',-46.907,J+1.326,-5.278,3.406,.819,-PI/2);
  for(let u of [-1,1])r.box(-46.907,J+.496,-5.278+1.27*u,.083,.996,.076,steel);
  r.finish()
 }
 return {build}
})();
