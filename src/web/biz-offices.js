'use strict';
// The high galleries are open. Recess the doors behind the balustrades,
// letting light spill out of the rooms opposite and across the risers.
const BizOffices=(()=>{
 const {F,M,H,R,levels}=BusinessSchool;
 const {panel:wallPanel}=SeaCommons,{axis}=ArtsLink;
 const grey=0xb8b6aa,white=0xf1f0e7,cream=0xdadbd5,black=0x212734,
  ink=0x293957,green=0x144339,orange=0xe68430,red=0xb6332b,warm=0xffefd1;
 function floorNo(r,j,x,y,z,t){
  const c=Math.cos(t),d=Math.sin(t);
  r.wood(x,y+1.713,z,.604,.914,.152,0x837968,t);
  r.graphic('biz-floor'+j,84,121,(g,w,h)=>{
   g.fillStyle='#2d3034';g.fillRect(-2,-2,w+4,h+4);g.fillStyle='#efefe8';
   g.font='bold 72px Arial';g.textAlign='center';g.fillText(''+(j+1),42,79);
   g.font='bold 11px Arial';g.fillText('B I Z  1',42,102);
   g.fillStyle='#e29b5a';g.fillRect(14,110,56,3)
  },x+.085*d,y+1.711,z+.085*c,.571,.871,t)
 }
 function lightbox(r,x,y,z,t,upper,under='',w=2.598){
  const c=Math.cos(t),d=Math.sin(t),h=y+2.929;
  r.box(x,h,z,w+.041,.469,.188,black,t);
  for(let i of [-1,1])r.box(x+i*.396*w*c,h+.843,z-i*.396*w*d,.025,1.412,.029,0x687274);
  r.graphic('biz-location'+upper,383,74,(g,l,h)=>{
   g.fillStyle='#1d2a3e';g.fillRect(-2,-2,l+4,h+4);
   g.fillStyle='#f6f5ea';g.font='bold '+(under?'29':'33')+'px Segoe UI';g.textAlign='center';
   g.fillText(upper,l/2,under?33:49,l-24);
   if(under){g.font='bold 17px Segoe UI';g.fillText(under,l/2,58,l-22)}
   g.fillStyle='#e48742';g.fillRect(9,11,4,53)
  },x+d*.099,h,z+c*.099,w,.447,t)
 }
 function room(r,x,z,u,v,y,k){
  const a=axis(x,z,u,v),{w,t,q}=a,h=4.055,L=w/2;
  wallPanel(r,x,z,...a.p(2.655),y,h,white,1);
  const p=a.p(2.681);
  EducationCentre.glazing(r,[p,[u,v]],y+.934,y+3.213,1.273,0x717879,null,false);
  const b=(x,h,z,w,H,d,c=cream,kind='stone')=>r.part(kind,...q(x,y+h,z),w,H,d,c,-t);
  const D=w-2.662,m=w-D/2;
  b(m,.474,0,D,.967,.201,cream);
  b(m,3.666,0,D,.914,.201,white);
  b(m,1.239,.021,D,.097,.078,grey);
  b(m,1.377,.021,D,.029,.078,grey);
  b(m,.933,.028,D,.058,.376,0xb7b592,'wood');
  r.hit(...q(m,y),D,1.095,.166,false,t);
  b(L,h/2,-3.565,w,h,.21,0xb6b4a6);
  b(L,3.114,-1.853,w,.136,3.423,0xdad9d0);
  b(L,3.032,-1.948,w-.443,.056,.224,k%3===0?0xe2f2fa:warm,'lamp');
  for(let i of [.056,w-.043])b(i,1.882,-1.845,.136,3.832,3.416,0xbbbaaf);
  const n=Math.max(1,Math.floor(D/2.371));
  for(let j=0;j<n;j++){
   const p=2.615+(j+.5)*D/n;
   b(p,.782,-1.352,D/n-.275,.087,.964,k%2?0xba9a6f:0xddd6be,'wood');
   for(let d of [-1,1])b(p+d*(D/n*.5-.277),.396,-1.341,.048,.771,.807,0x454746);
   b(p,.926,-1.516,.053,.275,.039,black);
   b(p,1.25,-1.517,.783,.483,.071,black);
   b(p,1.26,-1.478,.743,.446,.033,(j+k)%3===1?0x94acb8:0x304252);
   b(p-.388,1.097,-2.388,.461,.518,.129,0x413f40);
   b(p,1.65,-3.389,1.635,.065,.322,0x785437,'wood');
   for(let i=0;i<9;i++){
    const v=.268+.124*r.rand();
    b(p-.701+i*.072,1.679+v/2,-3.398,.059,v,.207,[0xf0dfbd,0x924533,0x2b3339,0xc9ac92][(i+j+k)%4])
   }
  }
 }
 function surround(r){
  for(let j=1;j<=5;j++){
   const y=levels[j];
   floorNo(r,j,-21.586,y,-1.883,PI/2);
   floorNo(r,j,18.159,y,4.688,PI);
   // Back of the lift lobby. Leave the access to 2-4 and the fourth
   // floor pedestrian link open, including the rear turn at the north.
   const partition=(x,z,u,v,k=0,c=cream)=>wallPanel(r,x,z,u,v,y,4.085,c,k);
   if(j===1){
    partition(-25.184,2.156,-25.188,4.97);
    partition(-25.184,-9.662,-25.184,-6.182);
    partition(-25.193,-9.638,-17.137,-9.638,2);
    partition(-1.431,-14.024,-1.431,-9.584);
    partition(-1.411,-14.081,9.247,-14.081,2);
    partition(9.254,-16.834,9.254,-14.034);
    partition(12.873,-14.015,12.87,-17.131);
    partition(12.874,-14.04,21.745,-14.04,1);
    lightbox(r,11.066,y,-13.743,0,'↑  HON SUI SEN','LIBRARY    /    BIZ2');
    lightbox(r,.074,y,-7.319,-PI/2,'↑   HSS  /  LIBRARY','HERITAGE WALL     L2');
    lightbox(r,1.169,y,-7.233,PI/2,'↑    LIFTS    /    2-4','STUDY PODS    •    ATRIUM');
    lightbox(r,-19.441,y,-3.224,0,'↑    OUR HERITAGE','LIBRARY  /  HSS  /  BIZ2',2.344);
    lightbox(r,-19.448,y,3.796,PI,'↑    SEMINAR  2-4','STUDY PODS   /   L2',2.239)
   }else{
    const a=j===2?-8.578:j===3?-10.904:2.373;
    if(j===2){
     partition(-25.293,-10.363,-25.188,-6.114);
     partition(-25.371,-10.222,a,-10.203,4);
     partition(a,-10.154,a,-9.031);
     partition(6.839,-10.187,21.804,-10.187,3);
     lightbox(r,-11.761,y,-8.151,-PI/2,'↑   TRADING LAB','SIMULATION    /    L3')
    }else{
     if(j===3){
      partition(-34.288,-12.55,-25.337,-10.311);
      partition(-36.549,-10.127,-35.427,-9.173);
      partition(-35.492,-9.244,-33.87,-5.712);
      partition(-33.912,-5.746,-32.291,-4.226);
      partition(-32.335,-4.237,-25.221,-3.759);
      partition(-25.265,-3.726,-25.173,-6.251);
      lightbox(r,-25.328,y,-8.269,PI/2,'↑   SHAW FOUNDATION','ALUMNI HOUSE    /    KRGH',2.578);
      lightbox(r,-19.377,y,-3.827,0,'↑   LINK BRIDGE','ALUMNI HOUSE    /    L4',2.294);
      partition(-25.299,-10.412,-10.807,-10.338,3);
      partition(4.159,-10.122,21.809,-10.037,4);
      lightbox(r,-13.341,y,-8.069,-PI/2,'↑    STUDY PODS  II','QUIET AREA    /    L4')
     }else{
      partition(-25.293,-10.363,-25.188,-6.114);
      partition(-25.166,-10.366,-16.26,-10.352,2);
      for(let k=0;k<3;k++)room(r,-16.281+k*10.522,-10.43,-5.763+k*10.522,-10.43,y,k+j);
      partition(15.286,-10.426,21.94,-10.426,2)
     }
    }
    partition(-25.281,2.171,-25.267,9.604,2);
    partition(-25.331,9.564,-17.559,9.564,1);
    for(let k=0;k<3;k++)room(r,-6.034+k*11.521,9.538,-17.562+k*11.521,9.538,y,k+j*2);
    partition(22.171,9.558,17.001,9.558,1)
   }
   for(let k=0;k<2;k++)room(r,22.043,-1.465-k*8.818,22.043,7.364-k*8.818,y,k+j);
   partition(22.041,9.514,22.041,7.358);
   if(j===1){
    partition(22.056,-10.24,22.056,-14.093);
    partition(22.101,5.139,18.169,5.139)
   }
  }
 }
 function mural(s,r){
  // An original garden and a paper glider on the west link. The campus
  // photo locates the artwork on L4 and provides its theme and palette.
  const A=axis(-34.288,-12.55,-25.337,-10.311),{q,w,t}=A,y=levels[3];
  r.part('fabric',...q(w/2,y+.008,2.56),w-.11,.042,5.179,0x424144,-t);
  r.part('tile',...q(w/2,y+3.237,3.328),w,.125,6.928,0xd4d3cc,-t);
  for(let i=0;i<5;i++){
   r.round(...q((i+.5)*w/5,y+3.156,1.611),.164,.07,0x544c42);
   r.round(...q((i+.5)*w/5,y+3.118,1.611),.14,.042,0xffe9c4)
  }
  r.part('tile',-29.066,y+3.236,-5.167,7.839,.125,3.94,0xd4d3cc,-.061);
  for(let t of [-32.107,-29.866,-27.492]){
   r.round(t,y+3.164,-5.611,.164,.082,0x544c42);
   r.lamp(t,y+3.11,-5.611,.202,.036,.209,0xffeacd)
  }
  for(let [x,z]of [[-33.314,-6.109],[-25.956,-4.602]])BizFoyer.plant(r,x,y,z,1.336,0x8a9687);
  const paint=(c,W,H)=>{
   c.fillStyle='#eeede7';c.fillRect(-3,-3,W+6,H+6);
   const ellipse=(x,y,w,h,a,col)=>{
    c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=col;c.fill()
   };
   let n=3261,rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
   const fill=c.createLinearGradient(0,13,0,H);
   fill.addColorStop(0,'#045695');fill.addColorStop(.63,'#22b6c4');fill.addColorStop(.94,'#09526f');
   c.beginPath();c.moveTo(-3,H+3);c.lineTo(-3,47);
   for(let i=0;i<8;i++)c.bezierCurveTo(i*104+14,-9,i*104+79,8,i*104+104,39);
   c.lineTo(W+3,H+3);c.closePath();c.fillStyle=fill;c.fill();
   for(let j=0;j<334;j++){
    let a=rand()*W,b=36+rand()*166,d=rand()**4*3+.56;
    ellipse(a,b,d,d,0,rand()<.25?'#fee988':'#a0efea');
    if(j%9===0){c.fillStyle='#faf2bb';c.fillRect(a-.76,b-d-2,1.5,2*d+4);c.fillRect(a-d-2,b-.76,2*d+4,1.5)}
   }
   for(let j=0;j<181;j++){
    let x=rand()*W;
    ellipse(x,220+21*Math.sin(x/117)+rand()*9,20+14*rand(),17+19*rand(),rand(),['#11708b','#119670','#28587a'][j%3])
   }
   for(let j=0;j<35;j++){
    let x=19+j*22,y=187+rand()*36+13*Math.cos(x*.014);
    c.fillStyle='#b7de79';c.fillRect(x,y,1.5,76);
    for(let k=0;k<7;k++){
     const a=tau*k/7,d=6+rand()*5;
     ellipse(x+d*Math.cos(a),y+d*Math.sin(a),d,3+rand()*2,a,['#f55556','#ff8273','#ffd054','#ffab6d','#f4b3bf'][j%5])
    }
    ellipse(x,y,4.341,4.341,0,j%3?'#f3c04a':'#dd663b')
   }
   for(let j=0;j<616;j++){
    let x=rand()*W,z=236+rand()*51;
    ellipse(x,z,5+rand()*5,15+rand()*16,rand()*2-1,['#095254','#56af4b','#226959','#408457','#0c806e'][j%5])
   }
   c.font='bold italic 93px Georgia';c.textAlign='center';c.textBaseline='middle';
   c.lineWidth=13;c.strokeStyle='#00538a';c.strokeText('Innovation',370,116,552);
   c.fillStyle='#fff3d6';c.fillText('Innovation',370,116,552);
   c.beginPath();c.moveTo(615,147);c.bezierCurveTo(675,148,710,137,692,99);
   c.bezierCurveTo(667,34,609,113,688,71);c.setLineDash([6,6]);c.lineWidth=2;c.strokeStyle='#fff2bc';c.stroke();
   for(let [a,b,col] of [[[677,55],[685,76],'#ffd15e'],[[685,76],[706,87],'#fff4c5'],[[685,76],[680,93],'#ff8442']]){
    c.fillStyle=col;c.beginPath();c.moveTo(...a);c.lineTo(737,46);c.lineTo(...b);c.fill()
   }
  };
  r.graphic('mrb-innovate',768,279,paint,...q(w/2,y+1.641,.168),w-.562,2.892,-t);
  const show=()=>{
   if(!walking||!openPanel('mrbArtwork','Innovation　·　四楼主题墙',true))return;
   const rail=document.createElement('div'),g=canvas(1536,558);
   g.scale(2,2);paint(g,768,279);
   rail.style.cssText='width:100%;overflow:auto;touch-action:pan-x pan-y;border-radius:8px';
   g.canvas.style.cssText='display:block;width:100%;height:auto;touch-action:pan-x pan-y';
   rail.append(g.canvas);panel.append(rail);
   let zoom=false;
   const toggle=button(panel,'放大看细节',()=>{
    zoom=!zoom;g.canvas.style.width=zoom?'246%':'100%';
    toggle.firstChild.firstChild.textContent=zoom?'查看全幅':'放大看细节';
    rail.scrollLeft=zoom?(rail.scrollWidth-rail.clientWidth)/2:0
   },'row','放大后可左右滑动。');
   button(panel,'回到四楼',closePanel,'row','保留原作的蓝色天空和花丛，游戏中的纸飞机和插画为重新绘制。')
  };
  for(let [x,z,d]of [[-30.431,-6.958,3.14],[-30.631,-9.569,2.911],[-33.316,-10.365,2.203],[-27.28,-8.832,2.243]])
   r.action(x,y,z,d,'查看全幅 · Innovation',show,.216)
 }
 function furniture(r){
  // Landings double as small group study spaces. Furniture is set back
  // at the two main junctions to leave a clear path across each gallery.
  const discs=[
   [1,16.38,-11.173],[2,11.478,8.103],[3,-3.471,7.59],
   [3,10.278,8.156],[4,-9.071,7.926],[5,-3.186,7.67],[5,15.998,7.783]
  ];
  for(let [j,x,z]of discs){
   let y=levels[j];r.deck=y;
   let first=j===1?0x947547:0xc39a64;
   for(let i of [-1,1])KentReading.tub(r,x+i*1.139,y,z,i<0?PI*.423:-PI*.438,i<0?first:0x6e695e,null,true);
   r.part('disc',x,y+.571,z-.204,.441,.058,.441,0xc49b6f);
   r.round(x,y+.29,z-.204,.055,.561,0x5f615f);
   r.round(x,y+.048,z-.204,.254,.084,0x626563);
   r.hit(x,y,z-.204,.736,.612,.79);
   EducationCentre.cup(r,x-.206,y+.601,z-.134);
   r.box(x+.133,y+.625,z-.281,.189,.036,.249,0xeee4dc,-.342);
   r.box(x+.13,y+.649,z-.286,.177,.013,.226,j%2?ink:green,-.342)
  }
  for(let i=1;i<=5;i++){
   const y=levels[i];
   for(let [x,z]of [[21.174,-6.519],[-21.391,-7.272],[-21.114,3.776]])BizFoyer.plant(r,x,y,z,1.537,0xd4c8ad);
   if(i!==1)BizFoyer.plant(r,18.616,y,8.688,1.368,0xb3a7a5)
  }
 }
 function build(s,r){
  surround(r);furniture(r);mural(s,r);
  lightbox(r,-18.236,F,-.585,PI/2,'LIFTS    ↑    BIZCareers','STUDY PODS  /   L2     •     SEMINAR ROOM  2-4',3.188);
  lightbox(r,12.336,F,-7.818,PI/2,'↑    HERITAGE WALL','LIBRARY  /  L2',2.208)
 }
 return {build}
})();
