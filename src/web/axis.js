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
 const wash=c.createLinearGradient(0,-250,0,252);
 wash.addColorStop(0,'#1a2a32');wash.addColorStop(1,'#0b141e');c.fillStyle=wash;c.fillRect(-256,-256,512,512);
 c.strokeStyle='#415563';c.lineWidth=2.5;c.beginPath();c.arc(0,0,245,0,tau);c.stroke();
 for(let i=0;i<60;i++){
  c.fillStyle=i%5?'#57696e':'#fefdf6';
  c.fillRect(i%5?-1.7:-7.8,-236,i%5?3.4:15.6,i%5?9:49);c.rotate(PI/30)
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
 // Dark steel edge channels around the folded curtain wall. Very fine
 // secondary mullions do not need separate collision volumes.
 const steel=0x394852,edge=0x808e90,silver=0xbbc6c3;
 const bar=(u,y,v,w,h,d,c)=>s.f.box(...t.v(u,y,v),w,h,d,c,-t.angle);
 t.block(0,0,8.21,8.21,-2,50.4,14,0xd1e3df,iron,2);
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   t.box(4.14*i,24,4.14*j,.32,49.4,.32,steel);
   bar(4.28*i,24,4.28*j,.109,49.4,.109,edge)
  }
  for(let k=-3;k<=3;k++){
   bar(4.14*i,24,k*1.021,.168,48,.061,steel);
   bar(k*1.021,24,4.14*i,.061,48,.168,steel)
  }
  for(let j=1;j<37;j++){
   const y=j*1.31;
   bar(4.12*i,y,0,.074,.044,8.34,edge);bar(0,y,4.12*i,8.34,.044,.074,edge)
  }
 }
 for(let i=1;i<=9;i++){
  const y=i*5.24;
  bar(0,y,0,8.72,.315,8.72,steel);bar(0,y+.139,0,8.78,.061,8.78,edge)
 }
 t.block(-1.29,0,5.48,8.18,48.27,6.4,2,0xd3e5df,steel,2);
 for(let i of [0,1,2]){
  bar(-1.29,48.33+3.2*i,0,6.16,.24,8.51,steel);
  bar(-1.29,48.49+3.2*i,0,6.17,.075,8.52,silver)
 }
 for(let i of [-1,1])for(let j of [-2,-1,0,1,2])bar(-1.29+1.34*j,51.48,4.14*i,.11,6.5,.14,steel);
 t.block(-.22,0,2.4,5.44,54.72,3.55,1,0xafc0c9,iron,2);
 for(const y of [54.85,56.53,58.35])bar(-.22,y,0,2.75,.174,5.67,steel);
 for(let i of [-1,1]){
  for(let j=0;j<4;j++)bar(-3.86+1.4*j,55.35,3.89*i,.073,1.19,.073,steel);
  bar(-1.31,55.93,3.89*i,5.42,.089,.09,steel)
 }
 t.post(-.086,62.34,0,.153,14.8,silver);t.post(-.086,70.8,0,.077,9.41,pearl);
 const dx=4.18,[cx,cz]=t.pt(dx,0);
 t.box(dx,41,0,6.95,6.42,9.1,0x1c2a35);
 for(let i of [-1,1]){
  bar(dx,41+i*3.274,0,7.36,.199,9.55,steel);
  bar(dx,41+i*3.39,0,7.36,.069,9.55,edge);
  for(const j of [-1,1])bar(dx+3.485*i,41,4.556*j,.092,6.47,.092,steel);
  brace(t,[3.78,35.87,i*3.62],[7.4,37.59,i*3.62],.13,steel);
  brace(t,[3.78,36.51,i*3.62],[5.49,37.61,i*3.62],.07,edge)
 }
 let c=canvas(512);dial={c,map:texture(c),minute:0};refreshDial();
 const m=new T.MeshBasicMaterial({map:dial.map,transparent:true});
 for(let j=0;j<3;j++){
  let a=j*PI/2-xduAxis,o=mesh(new T.PlaneGeometry(6.28,6.28),m,false,false);
  let offset=j===1?3.51:4.584;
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
