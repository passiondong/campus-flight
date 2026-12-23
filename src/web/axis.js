'use strict';
// Central teaching axis at XDU. The position and proportions of the shaft
// are inferred from the opening between the wings and the axis of the plaza.
const xduAxis=.481,clockPoint=[129.55,-185.78];
let dial=null;
function refreshDial(){
 if(!dial||D.k!=='xdu')return;
 const minutes=Math.floor(Date.now()/60000)+8*60;
 if(minutes===dial.minute)return;
 dial.minute=minutes;
 const c=dial.c;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,512,512);c.translate(256,256);
 c.fillStyle='#172837';c.beginPath();c.arc(0,0,255,0,tau);c.fill();
 c.strokeStyle='#bbc7c7';c.lineWidth=5;c.beginPath();c.arc(0,0,242,0,tau);c.stroke();
 for(let i=0;i<60;i++){
  c.fillStyle=i%5?'#93abbb':'#fff3d7';
  c.fillRect(i%5?-1.5:-5,-230,i%5?3:10,i%5?12:34);c.rotate(PI/30)
 }
 function hand(angle,width,len,color){
  c.save();c.rotate(angle);c.fillStyle=color;
  c.beginPath();c.moveTo(-width,18);c.lineTo(-width*.62,-len+16);c.lineTo(0,-len);c.lineTo(width*.62,-len+16);c.lineTo(width,18);c.fill();
  c.restore()
 }
 hand(tau*((minutes%720)/720),12,147,'#fdf5dd');
 hand(tau*((minutes%60)/60),7.5,206,'#fff5df');
 c.fillStyle='#f0b551';c.beginPath();c.arc(0,0,15,0,tau);c.fill();
 dial.map.needsUpdate=true
}
function clockTower(s){
 const [x,z]=clockPoint,base=s.base;
 let t=new Site({x,z,y:base,h:0},s.i,s.walls,s.tops,s.f,xduAxis);
 const steel=0x475462,edge=0x949da1;
 t.block(0,0,8.45,8.45,-2,50.4,12,0xd9e6e7,iron,2);
 for(let i of [-1,1])for(let j of [-1,1])t.box(4.26*i,24,4.26*j,.56,49.4,.56,steel);
 for(let i=1;i<=14;i++){
  const y=i*3.43;
  t.box(0,y,0,i%2?8.81:9.45,i%2?.27:.54,i%2?8.81:9.45,steel);
  if(!(i%2))t.box(0,y+.28,0,9.55,.08,9.55,edge)
 }
 for(let i of [-1,1])for(let j of [-2,0,2]){
  t.box(4.28*i,24,j,.14,48,.14,steel);t.box(j,24,4.28*i,.14,48,.14,steel)
 }
 t.block(-1.48,0,5.85,8.18,48.4,6.65,2,0xd0dadd,steel,2);
 for(let i of [0,1,2])t.box(-1.48,48.4+3.3*i,0,6.7,.41,8.9,steel);
 t.box(-2.8,56.75,-.3,2,3.44,7.35,0x667580);
 for(let y of [55.5,57.6,58.7])t.box(-2.7,y,0,2.8,.23,7.99,steel);
 t.post(.7,60.2,0,.24,22.5,edge);t.post(.7,69,0,.1,12.2,pearl);
 const dx=4.32,[cx,cz]=t.pt(dx,0);
 t.box(dx,41,0,9.08,7.48,10.08,0x233345);
 t.box(dx,37.2,0,9.55,.36,10.61,steel);
 t.box(dx,44.8,0,9.55,.36,10.61,steel);
 for(let sign of [-1,1])brace(t,[3.6,34.77,sign*3.9],[8.11,37.01,sign*3.9],.24,steel);
 let c=canvas(512);dial={c,map:texture(c),minute:0};refreshDial();
 const m=new T.MeshBasicMaterial({map:dial.map,transparent:true});
 for(let j=0;j<3;j++){
  let a=j*PI/2-xduAxis,o=mesh(new T.PlaneGeometry(6.85,6.85),m,false,false);
  let offset=j===1?4.6:5.09;
  o.rotation.y=a;o.position.set(cx+offset*Math.sin(a),base+41,cz+offset*Math.cos(a));
  o.name='UTC+08';o.userData.stop='钟塔';directTargets.push(o)
 }
}
function steelAtrium(s){
 const stoneTint=0xe9b488,h=s.b.h,grey=0x77828a;
 for(let side of [-1,1]){
  s.block(46*side,0,50,34,-2,h+2,4,stoneTint,0xc8b99d,0);
  s.block(24.4*side,0,7.1,34.6,-2,h+2,4,0xc7dce5,0x898f90,2);
  for(let z of [-1,1]){
   for(let x of [30,54,68])s.box(side*x,h/2,17.22*z,1.55,h+.6,.9,0xdd9c6a);
   for(let k=0;k<=4;k++)s.box(46*side,k*h/4,17.26*z,50,.32,1.38,0xf2d2ae);
   s.box(46*side,h+.36,z*17.33,52,.59,1.6,pearl)
  }
  s.box(46*side,h+.3,0,50,.33,33,0xc5c6ba);
  for(let i=0;i<3;i++){
   let x=(33+i*12)*side;
   s.box(x,h+.64,1,8,.64,15,0x909e9c);
   for(let j=-2;j<=2;j++)s.box(x,h+1,1+j*2.85,8,.2,.19,pearl)
  }
  for(let i=0;i<=8;i++){
   const x=-20+i*5;
   s.box(x,h/2,side*16.6,.36,h,.48,grey);
   for(let k of [1,2,3])s.box(x,k*4.3,side*16.6,.89,.54,.78,pearl)
  }
  for(let y of [13.7,16.5,17.5])s.box(0,y,16.6*side,42,.29,.47,grey);
  s.box(0,h+.35,side*17.35,42,.57,1.3,pearl)
 }
 for(let i=-5;i<=5;i++){
  s.box(i*4,h+.3,0,.42,.76,33.6,pearl);
  if(i<5)s.box(i*4+2,h+.28,0,3.6,.12,33.4,0x8babb6)
 }
 for(let z=-15;z<=15;z+=3)s.box(0,h+.5,z,42,.31,.26,pearl);
 for(let i of [-1,1])s.box(i*14,9.8,4,14,.4,6,0x7b929e);
 s.box(0,14.4,7,43,1.15,5,iron);
 s.box(0,15.15,7,43,.43,5.8,pearl);
 for(let x of [-19,19])s.box(x,h/2,0,1.1,h,1.1,grey);
 clockTower(s);fanSteps(s)
}
function axisPassage(s){
 s.x=136.2;s.z=-169.8;
 const h=s.b.h,outer=0xdca176;
 const extents=[[-113.45,-23],[23,363.5]];
 for(let [a,b] of extents){
  let x=(a+b)/2;
  s.block(x,52.5,b-a,19.65,-2,h+2,5,0xedbc91,0xd3cab5);
  for(let side of [-1,1]){
   let z=52.5+side*10.1;
   for(let k=0;k<=5;k++)s.box(x,h*k/5,z,b-a+.6,.29,1.09,0xebc398);
   for(let i=a+3;i<b-3;i+=12)s.box(i,h/2,z,1.1,h+.6,1.32,outer);
   s.box(x,h+.42,z,b-a+.8,.37,1.85,pearl)
  }
  for(let i=a+17;i<b-15;i+=42){
   s.box(i,h+.92,49,12,1.7,8,0xb1ab9c);
   for(let j=-1;j<=1;j++)s.box(i+3.65*j,h+2.01,49,2.5,.63,4,0x908f87)
  }
 }
 for(let i of [207.3,279.8,352]){
  s.block(i,68,14,12,-2,h+2,5,0xe4b081,stone,0);
  s.box(i,h/2,74,5,h,.48,0xbb825c)
 }
 s.block(0,52.5,46,19.7,12.6,h-12.6,3,0xe5edf0,0xccd1cc,2);
 for(let side of [-1,1]){
  const z=52.5+side*10.3;
  for(let y of [12.5,lerp(12.6,h,1/3),lerp(12.6,h,2/3),h+.12])s.box(0,y,z,48,.37,1.4,pearl);
  for(let i=-21;i<=21;i+=3)s.box(i,(h+12.6)*.5,z,.28,h-12.39,.58,iron);
  for(let x of [-21,21])s.box(x,6.1,z,1.32,13,1.3,pearl);
  for(let i of [-1,1])s.box(24.7*i,h*.5,z,4,h+.29,.68,outer)
 }
 s.box(0,12.56,52.5,46,.24,19.7,pearl);
 s.sign('E',25,16.2,63.3,4.55,3.4,'#76372c')
}
