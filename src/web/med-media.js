'use strict';
// The lobby display is an original illustration. No frames or textures
// from the university tour are shipped with the game.
const MedMedia=(()=>{
 const {L,steel,silver,grey,white,teal,linen,walnut,coal}=MedLibrary;
 function welcome(r){
  const x=7.806,z=-32.324,angle=-PI*.5;
  r.wall(x+.54,z,1.043,6.462,0,4.254,0x252e3b);
  r.graphic('md-lit',640,345,(g,w,h)=>{
   const tint=g.createLinearGradient(0,0,0,h);
   tint.addColorStop(0,'#2665a4');tint.addColorStop(.714,'#a8deef');tint.addColorStop(1,'#397384');
   g.fillStyle=tint;g.fillRect(0,0,w,h);
   for(let i=0;i<12;i++){
    let x=12+58*i,y=143+42*Math.cos(7*i+3);
    g.fillStyle=i%2?'#c5dbeb':'#e5eef6';g.fillRect(x,y,55,h-y);
    g.fillStyle='#326098';
    for(let v=y+5;v<h-31;v+=13)g.fillRect(x+1,v,51,6)
   }
   g.fillStyle='#15304bba';g.fillRect(0,h-65,w,69);
   g.fillStyle='#ecf9fc';g.font='600 17px Arial';g.fillText('NUS  LIBRARIES    /    KENT  RIDGE',26,h-25);
   g.font='600 32px Arial';g.fillText('MEDICINE+SCIENCE LIBRARY',25,61);
   for(let i=0;i<5;i++){
    g.fillStyle='#111f4928';g.fillRect(i*128,0,1.6,h)
   }
  },x-.024,2.119,z,6.334,3.965,angle);
  for(let a of [-1,1])r.box(x-.048,2.126,z+a*3.212,.223,4.249,.101,0x344656);
  for(let i=0;i<2;i++){
   const u=4.987,v=-29.937;
   r.box(u,1.297,v,.146,2.569,.875,0x1b2022);
   r.print.sign('i',u+.083*(2*i-1),1.565,v,.786,.857,(2*i-1)*PI/2,'#233646','#f2f2ec','LIBRARY   GUIDE')
  }
  MedSurface.ceiling(r,1.66,-30.926,L[1],19.221,10.848,6,3,1);
  MedSurface.ceiling(r,4.277,-24.869,L[1],9.724,1.74,4,1,1)
 }
 function mural(r){
  const x=-9.846,z=-23.216;
  r.wall(x,z,10.868,.34,0,4.301,0xeee6dd);
  r.graphic('ms-study-art',716,263,(g,w,h)=>{
   const tones=['#e6d3ad','#7d9895','#446075','#bd6254','#9c9b67','#3c5656','#bb794d'];
   g.fillStyle='#f4f2e9';g.fillRect(0,0,w,h);
   // Silhouettes of book towers, reading lamps, leaves and a line
   // drawing of the helix. Soft pink, ink and green as in the mural.
   for(let i=0;i<34;i++){
    g.fillStyle=tones[i%7];
    const Y=151+Math.cos(i*2.43)*16+21*Math.sin(i*.622);
    g.fillRect(5+i*21,Y,17,h-Y);
    g.fillStyle='#fffcf4';g.fillRect(8+i*21,Y+8,11,4);g.fillRect(8+i*21,Y+17,11,2)
   }
   g.lineWidth=3;
   for(let a of [-1,1]){
    g.strokeStyle=a<0?'#4e9798':'#be6b5c';g.beginPath();
    for(let v=0;v<686;v++){
     const x=16+v,y=73+a*29*Math.sin(v*.031);
     g.lineTo(x,y)
    }
    g.stroke()
   }
   for(let j=0;j<46;j++){
    const x=17+j*15,b=28*Math.sin(j*15*.031);
    g.strokeStyle=tones[j%7];g.beginPath();g.moveTo(x,73+b);g.lineTo(x,73-b);g.stroke()
   }
   g.fillStyle='#fffaf0';g.fillRect(203,109,311,43);g.fillStyle='#36595d';g.font='600 22px Georgia';
   g.fillText('    Books, bodies & beyond',226,137)
  },x,2.109,z-.184,10.698,4.033,PI);
  for(let i=0;i<2;i++){
   const X=-14.018+i*2.228;
   KentReading.tub(r,X,0,-24.139,0,0xae422a)
  }
  r.box(-9.72,3.946,z-.262,10.164,.044,.347,white);
  for(let i=0;i<4;i++)r.lamp(-13.98+2.59*i,3.919,z-.494,.253,.037,.131)
 }
 function build(s,r){
  welcome(r);mural(r);
  for(let [i,z]of [-20.113,-11.987,-4.487].entries()){
   MedSurface.deck(r,14.88,.025,z,10.289,7.338,0xf3ddc1);
   MedSurface.ceiling(r,14.868,z,L[1]-.124,10.829,7.382,3,2);
   for(let x of [11.847,13.633,15.42,17.216]){r.part('cushion',x,.244,z-2.712,.326,.473,.326,i===0?0x93a43b:0xafb35e);r.hit(x,0,z-2.712,.588,.53,.588)}
  }
  for(let [i,z]of [-11.97,-4.41,3.617,12.458,21.423,30.655].entries()){
   const x=-10.076-.244*z;
   MedSurface.deck(r,x-1.01,.02,z,10.337,7.603,i<3?0xf1caa4:0xe3dfda);
   MedSurface.ceiling(r,x-1.05,z,L[1],10.173,7.252,3,2);
   for(let dx of [-3.217,3.147]){
    r.hit(x+dx,.04,z+.537,1.302,2.186,.085);
    r.box(x+dx,1.275,z+.539,1.294,1.807,.056,0xf3f0dd);
    for(let p of [-1,1])r.box(x+dx+p*.566,.77,z+.546,.029,1.496,.064,silver)
   }
  }
 }
 return {build}
})();
