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
 const steel=0x3e494d,edge=0x89928e,silver=0xcbccc0;
 const bar=(u,y,v,w,h,d,c)=>s.f.box(...t.v(u,y,v),w,h,d,c,-t.angle);
 const shaft=new Batch();
 // The mirrored half of each bay sits a little outward from the
 // pale spine. The opaque grey wall and rails remain visible through it.
 const tier=(cx,w,d,y,h,n)=>{
  const hw=w*.5,hd=d*.5,lo=cx-hw,hi=cx+hw;
  t.block(cx,0,w-.351,d-.35,y,h,0,0x586366,steel);
  for(const side of [-1,1]){
   const z=hd*side,x=cx+hw*side;
   const dark=side<0?0x5b747a:0x668188,light=side<0?0xabb4a5:0xb3bcac;
   for(let j=0;j<n;j++){
    const a=y+h*j/n,b=y+h*(j+1)/n;
    if(side>0)bar(cx,a,0,w+.35,.213,d+.35,0x222e30);
    if(side>0)bar(cx,a+.104,0,w+.371,.041,d+.371,edge);
    for(const [left,right,clr] of [[lo,cx,light],[cx,hi,dark]]){
     bar((left+right)/2,(a+b)/2,z-.146*side,right-left-.035,b-a-.115,.051,clr)
    }
    for(let o of [-1,1])bar(x-side*.146,(a+b)/2,o*hd*.497,.053,b-a-.119,hd-.033,o===side?light:dark);
    for(let m=1;m<4;m++){
     const H=a+(b-a)*m/4;
     bar(cx,H,z,w,.046,.083,0x526063);
     bar(x,H,0,.082,.046,d,0x5e696c);
     if(m===1)bar(cx+hw*.485,H+.031,z-side*.079,hw*.969,.111,.034,0x869890)
    }
   }
   shaft.quad(t.v(lo,y,z),t.v(hi,y,z),t.v(hi,y+h,z),t.v(lo,y+h,z),0x9ec9d6);
   shaft.quad(t.v(x,y,-hd),t.v(x,y,hd),t.v(x,y+h,hd),t.v(x,y+h,-hd),0xa3c9d3);
   const bays=Math.ceil(w/1.359)*2;
   for(let i=0;i<=bays;i++){
    const width=(i===bays/2||i===0||i===bays)?.115:i%2?.023:.037;
    bar(lerp(lo,hi,i/bays),y+h/2,z+.044*side,width,h,.156,steel);
    bar(x+.045*side,y+h/2,lerp(-hd,hd,i/bays),.156,h,width,steel)
   }
  }
  bar(cx,y+h-.017,0,w+.192,.204,d+.18,steel)
 };
 tier(0,8.33,8.33,-.79,49.19,10);
 tier(-1.294,5.681,8.281,48.43,5.754,2);
 tier(-.638,2.738,5.925,54.161,3.941,2);
 glassPanelMesh(shaft,'西电钟塔 · 反光玻璃',.274);
 for(let i of [-1,1]){
  for(let j=0;j<4;j++)bar(-3.86+1.4*j,54.75,3.89*i,.053,1.16,.053,steel);
  bar(-1.31,55.31,3.89*i,5.42,.083,.09,steel);
  for(let j=0;j<5;j++)bar(1.761+j*.56,48.969,3.984*i,.057,1.121,.053,steel);
  bar(2.853,49.523,3.984*i,2.629,.095,.07,steel)
 }
 t.post(-.548,63.358,0,.082,10.61,silver);t.post(-.548,70.824,0,.042,4.846,0xb7bdb5);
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
 const h=s.b.h,grey=0x6f7373,pale=0xe8e7d8,sand=0xd9b082,edge=0xf0ca9d;
 const bar=(x,y,z,w,ht,d,col)=>s.f.box(...s.v(x,y,z),w,ht,d,col,-s.angle);
 const curtain=new Batch();
 for(let side of [-1,1]){
  s.block(46*side,0,50,33.81,-2,h+2,4,0xbed2d6,0xbbb7a4,2);
  for(let dir of [-1,1]){
   const z=17.46*dir;
   // On either side of the opening: a glass link, a per-floor pair of
   // small vents, three paired classroom bays and a glazed stair.
   for(let k=0;k<=4;k++){
    const y=h*k/4;
    bar(side*46,y,dir*17.184,50.776,.468,.662,sand);
    bar(side*44.814,y+.209,z+.057*dir,32.631,.08,.852,edge);
    bar(side*46,y-.177,dir*17.314,50.423,.075,.619,grey)
   }
   for(const [u,w] of [[20.952,.94],[28.969,1.09],[33.238,.4],[35.931,.723],[44.315,.911],[52.683,.892],[61.147,.876],[66.02,.966],[70.819,.73]]){
    bar(side*u,h*.5,z,w,h+.17,1.078,u===20.952?pale:sand);
    bar(side*(u-.5*w),h*.5,z+.088*dir,.046,h+.251,1.123,edge)
   }
   for(let k=0;k<4;k++){
    const y=h*k/4;
    for(let u of [31.241,34.541]){
     for(let [b,r] of [[.97,1.57],[3.347,1.961]])bar(side*u,y+b,z,4.12,r,.857,sand);
     for(let p of [-1,1])bar(side*(u+p*.817),y+2.054,z+.396*dir,.963,.597,.105,0x394952)
    }
    for(let j=0;j<3;j++){
     const x=(40.109+8.397*j)*side;
     bar(x,y+.493,z,8.048,.839,.648,sand);
     bar(x,y+3.919,z,8.048,.891,.662,sand);
     bar(x,y+.955,z,7.938,.142,1.018,edge);
     for(let l=-3;l<=3;l++)bar(x+l*.962,y+2.233,dir*17.235,l===0?.345:.085,2.764,l===0?.679:.25,l===0?sand:grey);
     bar(x,y+2.903,dir*17.328,7.911,.094,.233,grey);
     bar(x,y+3.434,dir*17.213,7.912,.106,.651,0xb89778);
     curtain.quad(s.v(x-3.785,y+1.038,dir*17.175),s.v(x+3.785,y+1.038,dir*17.175),s.v(x+3.785,y+3.461,dir*17.175),s.v(x-3.785,y+3.461,dir*17.175),j%2?0x638394:0x87a6b3)
    }
   }
   for(let j=0;j<2;j++){
    let u=j?66.149:24.94,w=j?9.363:7.921;
    for(let k=-3;k<=3;k++)bar(side*(u+k*w/7),8.81,dir*17.534,.109,17.397,.171,grey);
    for(let k=0;k<16;k++)bar(side*u,k*1.091,dir*17.543,w,.074,.222,grey);
    for(let k=0;k<4;k++)bar(side*u,k*4.375,dir*17.793,w+.512,.244,.369,pale)
   }
   bar(side*46,h+.371,z,51.41,.534,1.691,pale);
   for(let i=0;i<20;i++){
    const u=29.645+i*1.601;
    bar(side*u,h+1.054,16.914*dir,.087,1.114,.083,grey);
    bar(side*u,h+1.502,15.467*dir,.119,.171,3.41,pale)
   }
   bar(side*45,h+1.55,dir*17.149,32.11,.153,.211,pale)
  }
  bar(46*side,h+.257,0,50,.325,33,0xc5c6ba);
  for(let i=0;i<3;i++){
   let x=(33+i*12)*side;
   bar(x,h+.64,1,8,.64,15,0x909e9c);
   for(let j=-2;j<=2;j++)bar(x,h+1,1+j*2.85,8,.2,.19,pale)
  }
  // A free-standing louvre screen and paired vertical stanchions, with
  // no infill or invisible panes across the pedestrian and flight route.
  for(let i=-4;i<=4;i++){
   const x=i*4.771;
   if(side<0&&x< -8.1&&x>-17.64)continue;
   s.post(x,8.34,side*16.466,.273,18.019,grey);
   for(let k of [1,2,3,4]){
    bar(x,k*4.278,side*16.539,.859,.274,1.181,pale);
    bar(x,k*4.278-.161,side*16.533,.64,.09,.853,grey)
   }
   for(let x1 of [-.318,.318])bar(x+x1,10.85,side*16.658,.063,13.39,.143,0x444f53)
  }
  for(let k=0;k<17;k++){
   const y=10.479+k*.422;
   bar(0,y,16.929*side,41.991,.114,.487,grey);
   bar(0,y+.056,17.143*side,41.992,.049,.074,0xaeb4ad)
  }
  bar(0,h+.355,side*17.35,42,.611,1.391,pale)
 }
 glassPanelMesh(curtain,'D 楼 · 教室窗',.221);
 for(let i=-17;i<=17;i++)bar(i*1.168,h+.261,0,.159,.55,34.39,pale);
 for(let z=-15;z<=15;z+=3.75)bar(0,h+.204,z,42,.57,.311,pale);
 for(let x of [-19,19])s.box(x,h/2,0,.99,h,1.13,grey);
 for(let u of [-14.581,-8.44,9.71,15.311]){
  s.post(u,8.084,1.8,.693,18.481,pale);
  bar(u,16.854,1.8,2.167,1.041,2.343,pale);
  bar(u,17.329,1.8,1.227,.571,30.912,0xc8ccc8);
  bar(u,.134,1.8,1.711,.75,1.718,0xa6aca7)
 }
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
