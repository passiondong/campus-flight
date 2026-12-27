'use strict';
// Low desktop printers, maple cabinetry and a freestanding leaflet
// rack beside the corridor. Service windows and notices are decorative.
const ComputingPrintLab=(()=>{
 const {B}=ComputingBasement;
 const wood=0x946445,white=0xf1eee5,cream=0xccc9bf,steel=0x8a8f8d,ink=0x26272b,blue=0x1d3551;
 function unit(r,x,z,y,i){
  const b=(u,h,v,w,g,d,c)=>r.box(x+u,y+h,z+v,w,g,d,c);
  b(0,.271,0,.681,.519,.55,ink);
  for(let j=0;j<3;j++){
   b(0,.077+.094*j,-.281,.587,.082,.071,cream);
   b(0,.083+.094*j,-.323,.207,.022,.018,ink)
  }
  b(.246,.395,-.283,.147,.211,.056,white);
  b(-.016,.347,-.308,.436,.033,.174,0x777976);
  b(-.016,.368,-.369,.282,.013,.199,white);
  b(0,.523,0,.668,.107,.55,cream);
  b(.064,.594,.011,.504,.044,.451,white);
  b(0,.541,-.294,.327,.043,.113,ink);
  b(.051,.564,-.312,.126,.012,.064,0x6695b9);
  b(.177,.588,-.112,.162,.037,.264,steel);
  r.lamp(x-.106,y+.569,z-.314,.017,.012,.021,0x79d6b3);
  if(i%2===0)r.box(x+.143,y+.619,z+.034,.252,.028,.302,white)
 }
 function counter(r,x,z,y,w,isB){
  r.wall(x,z,w,.755,y,.901,wood,'wood');
  r.box(x,y+.916,z,w+.112,.079,.897,0xb49b7d);
  const n=Math.round(w/.621);
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5);
   r.wood(u,y+.427,z-.401,w/n-.017,.837,.061,0xa47653);
   r.box(u+.158,y+.675,z-.452,.094,.026,.028,steel);
   r.box(u,y+.759,z-.44,.109,.033,.018,white)
  }
  for(let j=0;j<(isB?4:3);j++){
   const u=x+(j-(isB?1.5:1))*1.187;
   unit(r,u,z-.012,y+.964,j);
   const c=j===2?0xd6cbe1:0xf3eddb;
   r.box(u,y+1.996,z+.271,.457,.644,.018,c);
   for(let k=0;k<7;k++)r.box(u,y+2.243-k*.079,z+.256,k%4?.247:.314,k?.017:.076,.009,k?steel:blue)
  }
  r.part('stone',x+w*.233,y+2.745,z+.124,.776,.461,.144,ink,0,.144);
  r.part('stone',x+w*.233,y+2.751,z+.031,.711,.403,.037,0x474845,0,.144)
 }
 function studio(r){
  const x=-4.941;
  const panel=(v,h,d,w,l,a,c,k='stone')=>r.part(k,x-d,h,v,a,l,w,c);
  r.hit(x,0,3.756,.271,3.796,10.323);
  panel(.698,1.854,0,4.209,3.73,.274,white);
  panel(3.588,1.29,0,1.596,2.609,.216,0x9f764b,'wood');
  panel(3.589,1.237,.101,1.277,2.413,.099,0xbb925f,'wood');
  panel(3.709,1.426,.158,.167,1.491,.024,0x47555a);
  panel(3.944,1.221,.204,.039,1.331,.055,steel);
  for(let v of [.748,1.754])panel(3.944,v,.179,.044,.044,.082,steel);
  panel(5.806,3.092,.013,6.225,1.079,.321,white);
  panel(6.648,.218,0,4.714,.427,.302,white);
  panel(6.646,1.478,-.053,4.562,2.046,.096,0xa99e85);
  panel(6.646,1.497,.061,4.587,2.094,.052,0xc2c7b9,'glass');
  for(let u of [4.361,5.829,7.371,8.881])panel(u,1.403,.081,.091,2.382,.131,0x956535,'wood');
  for(let h of [.481,2.539])panel(6.638,h,.103,4.608,.07,.128,0xac8556);
  r.part('pod',x-.459,.182,4.744,.171,.381,.151,steel);
  r.part('pod',x-.459,.387,4.744,.183,.047,.16,cream);
  r.part('pod',x-.459,.411,4.744,.151,.007,.143,ink);
  r.hit(x-.454,0,4.745,.311,.423,.338);
  r.graphic('com-studio',519,97,(g,w,h)=>{
   g.textAlign='left';g.textBaseline='alphabetic';
   g.fillStyle='#f5f1e6';g.fillRect(0,0,w,h);
   g.font='bold 51px Arial';let u=91;
   for(let [t,c]of [['robo','#31373e'],['living','#34577f'],['studio','#929391']]){
    g.fillStyle=c;g.fillText(t,u,59);u+=g.measureText(t).width+1
   }
   g.font='bold 16px Arial';g.fillStyle='#36495d';g.fillText('School of Computing',94,81);
   g.strokeStyle='#26537e';g.strokeRect(21,36,28,32);g.lineWidth=5;g.strokeRect(28,23,16,14);
   g.beginPath();g.moveTo(69,71);g.lineTo(69,46);g.lineTo(83,23);g.moveTo(69,46);g.lineTo(52,29);g.stroke()
  },x-.157,1.778,1.025,2.626,.486,-PI/2);
  for(let u of [.007,1.404])panel(u,.16,.144,2.724,.069,.048,wood);
  r.part('labRug',-8.386,-.017,5.412,6.527,.069,13.683,0x73574d);
  r.part('labRug',11.353,-.018,-5.529,45.867,.065,8.117,0x73574d)
 }
 function build(r){
  studio(r);
  counter(r,-21.119,-5.682,B,6.086,true);
  const z=-5.349;
  r.print.sign('PRINTING   /   B1',-22.328,B+2.696,z,2.417,.441,PI,'#284362','#fff7eb');
  r.wall(-22.309,z+.066,2.536,.096,B+2.454,.514,blue);
  // Narrow rack in the recess, keeping the turning point open.
  const x=-26.499,v=-6.049;
  r.round(x,B+.763,v,.034,1.506,steel);
  r.box(x,B+.073,v,.924,.064,.11,ink);
  for(let k of [-1,1])r.box(x+.398*k,B+.058,v,.051,.103,.446,ink);
  for(let j of [0,1]){
   for(let f of [-1,1]){
    r.part('stone',x+.191*f,B+1.031+j*.427,v,.328,.417,.016,j?cream:white,-PI/17);
    r.box(x+.172*f,B+1.019+j*.427,v-.062,.162,.027,.022,j?blue:steel)
   }
   r.box(x,B+.82+j*.427,v,.904,.029,.22,steel)
  }
  r.hit(x,B,v,.864,1.793,.351);
  for(let [k,u,z,n,a]of [['forms',-26.376,-6.847,'Lina',3.387],['queue',-19.28,-6.882,'Mason',3.541],['print',-20.453,-6.728,'Jia',3.201]]){
   r.npcAt('cbpage'+k,u,B,z,a,k==='queue'?'hiker':'walker',n,'课前打印','idle')
  }
  counter(r,6.342,-1.976,0,4.41,false);
  r.buttonSign('PRINTING','COM1     /     L1',6.569,2.583,-1.708,1.406,.355,PI);
  r.npcAt('cbpageupper',5.127,0,-3.146,PI,'hiker','Boon','课前打印','idle')
 }
 return {build}
})();
