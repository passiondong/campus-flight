'use strict';
// Covered engineering connection between E5 and the library. The mapped
// walk runs through E5 and crosses Kent Ridge Crescent north of the bus
// stops. The painted wall, lighting, exact grade, handrails, turn and
// additional flights resolve the different floor datums of the game.
const KentLink=(()=>{
 const {steps,line,rail,glazing}=EducationCentre;
 const {sticker}=KentReading;
 const ivory=0xf3f1e9,clay=0xa06348,stone=0xc6c0b3,navy=0x1d3b4a,slate=0x536669,
  warm=0xf5c44a,metal=0x767675,ink=0x373c3b,sand=0xdbaf67,earth=0x754839,A=PI/2;
 function gallery(s,Room,Y){
  const r=new Room(s,'E5 · Engineering Bridge',176,65.756,50.981,Y);
  r.viewBounds=[62.029,1.177,50.83,47,14.611];
  const y=Y+3.157;
  for(let [x,z,w,d]of [[20.467,44.286,6.969,4.743],[25.887,47.452,4.591,11.193],[65.241,51.136,84.982,5.319],[105.129,56.581,5.493,6.144]]){
   r.floor(x,z,w,d,Y+.012,.258,0x956951,'lobbytile');
   r.panel(x,z,w+.145,d+.137,y,.174,w<9?warm:ivory,'soffit')
  }
  // Light wells at the bends and a strip of dark brick beside the rooms.
  for(let i=0;i<3;i++)r.lamp(17.943+3.855*i,y-.042,44.373,1.628,.072,.229,0xfff8db);
  for(let k of [-1,1]){
   const a=k<0?48.527:53.746,t=k===1?PI:0;
   const start=k<0?28.142:27.617,end=k<0?108.343:102.368;
   const l=end-start,x=(start+end)*.5;
   r.panel(x,a,l,.203,Y+.011,3.19,ivory);
   r.box(x,Y+1.217,a-k*.116,l,.094,.062,0xffc53e);
   r.box(x,Y+.157,a-k*.121,l,.317,.082,0x666057);
   r.panel(x,a-k*.429,l,.743,y-.182,.317,0xb8b1a5);
   for(let j=0;j<10;j++){
    let u=30.248+7.696*j+(k>0?2.513:0);
    if(u>end-1)continue;
    r.box(u,Y+1.532,a-k*.108,.711,3.079,.383,ivory);
    r.box(u,Y+2.691,a-k*.178,.752,.326,.487,0xd5d1c4);
    r.box(u,Y+.127,a-k*.154,.74,.224,.364,0x776d63);
    const d=u+1.954;
    r.box(d,Y+1.207,a-k*.137,1.613,2.391,.108,ink);
    r.box(d,Y+1.129,a-k*.233,1.469,2.211,.113,k>0?0x64888a:0x577978);
    r.box(d+.418*k,Y+.994,a-k*.301,.039,.372,.065,metal);
    r.box(d-.319,Y+1.583,a-k*.308,.398,.498,.038,0x394f5b);
    r.part('glass',d-.319,Y+1.587,a-k*.342,.359,.457,.037,0xa1c4cb);
    r.print.sign('E5   /   01',d,Y+2.521,a-k*.201,1.457,.218,t,'#344d50','#f7ebce');
    if(u+6.945>end)continue;
    r.box(u+4.971,Y+1.796,a-k*.169,3.719,1.287,.089,ink);
    for(let j=0;j<4;j++){
     const v=u+3.629+.895*j;
     r.part('glass',v,Y+1.801,a-k*.221,.834,1.153,.046,0x89afbb);
     for(let d of [0,1])r.box(v,Y+1.661+d*.506,a-k*.247,.878,.041,.043,0xb1bab7)
    }
   }
  }
  for(let i=0;i<17;i++){
   let u=26.29+i*4.88;
   r.box(u,y-.037,51.014,2.193,.084,.421,0x95948c);
   r.lamp(u,y-.097,51.014,2.092,.071,.349,0xfff8dc);
   for(let d of [-1,1]){
    const z=51.12+d*1.563;
    r.box(u,y-.127,z,4.911,.164,.173,i%3===1?0xffc342:0xe5a328);
    r.box(u,y-.199,z,.189,.042,.192,ink)
   }
  }
  r.buttonSign('→  中文图书馆  /  E5','ENGINEERING BRIDGE',26.734,Y+2.397,44.418,3.647,.601,-A);
  r.buttonSign('←   E4     /     E-Cubes','ENGINEERING   4',26.117,Y+2.414,43.246,3.643,.606);
  r.buttonSign('→   Chinese Library','KENT RIDGE CRESCENT',105.247,Y+2.565,51.11,4.018,.619,-A);
  r.buttonSign('E4     ↑','E5   /   LINKWAY',61.472,Y+2.684,51.193,3.649,.557,A);
  r.buttonSign('↑    Engineering Bridge','LT 3   ·   LT 4   ·   LIBRARIES',61.314,Y+2.684,51.193,3.649,.557,-A);
  for(let x of [26.732,61.385,105.25])for(let d of [-1,1])r.round(x,Y+2.912,(x<30?44.383:51.138)+1.493*d,.017,.576,metal);
  r.lamp(105.179,y-.052,56.639,.227,.09,2.203,0xfff0be);
  r.box(105.154,Y+2.964,59.237,5.557,.503,.331,warm);
  for(let k of [-1,1])r.box(105.151+k*2.69,Y+1.52,59.247,.359,3.189,.478,ivory);
  for(let [x,z,h,name]of [[43.424,49.539,.991,'Emma'],[86.271,52.684,-1.244,'Tom']])r.npcAt('e5hall'+name,x,Y,z,h,'walker',name,'工程学院同学');
  r.finish()
 }
 const X=-68.411,Z=-111.657,Y=2.98,B=5.477,H=10.193,end=-6.287,t0=-66.093,t1=-8.732;
 const rise=x=>lerp(B,H,clamp((x-t0)/(t1-t0),0,1));
 // A shallow crossfall looks like one plane from either end and can
 // also be traversed with the mobile control without snapping up steps.
 function span(r){
  const d=t1-t0,w=4.522;
  const along=(x,h,k)=>[x,rise(x)+h,Z+k];
  const skin=(h,k,depth,width,tone,kind='stone')=>{
   const d=t1-t0,y=rise(t1)-rise(t0);
   r.part(kind,(t1+t0)*.5,(B+H)*.5+h,Z+k,Math.hypot(d,y)+.03,depth,width,tone,0,0,Math.atan2(y,d))
  };
  skin(-.245,0,.481,w+.092,0xc1bdae);
  skin(-.037,0,.081,w,0xad8c71,'lobbytile');
  skin(3.391,0,.254,5.367,0xbabcc0);
  skin(3.248,0,.061,5.254,0xd3a02e,'soffit');
  for(let i=0;i<16;i++){
   const a=lerp(t0,t1,i/16),b=lerp(t0,t1,(i+1)/16),x=(a+b)/2;
   const poly=[[a,Z-w/2],[b,Z-w/2],[b,Z+w/2],[a,Z+w/2]].map(p=>r.pt(...p));
   addShape(poly,r.site.base+rise(a)-.51,r.site.base+rise(b),(u,v)=>r.site.base+rise((u-r.site.x)*r.site.c+(v-r.site.z)*r.site.s));
   r.box(a,rise(a)+2.985,Z,.286,.442,4.948,0xe3dbca);
   r.lamp(x,rise(x)+3.048,Z,.361,.102,1.227,0xfff7df);
   r.box(x,rise(x)+3.141,Z,.428,.211,1.295,0x66584c);
   r.box(a,rise(a)+.006,Z,.043,.018,w,0xe0c1a3);
   for(let k of [-1,1]){
    const z=Z+k*2.153;
    if(k>0&&i>=2&&i<=3)continue;
    r.box(a,rise(a)+1.517,z,.198,3.456,.223,ivory);
    r.box(a,rise(a)+.183,z,.259,.377,.291,slate);
    r.beam(along(a,.184,2.155*k),along(b,.18,2.155*k),.284,0xcecfca);
    r.beam(along(a,1.169,2.155*k),along(b,1.17,2.155*k),.084,0x4a4944);
    for(let j=1;j<14;j++){
     const u=lerp(a,b,j/14);
     r.box(u,rise(u)+.648,z,.032,1.063,.043,j%5===0?0x827863:0x5e6563)
    }
    r.hit(x,rise(x)-.157,z,b-a+.034,1.374,.276);
    r.hit(a,rise(a),z,.246,3.241,.276)
   }
  }
  for(let k of [-1,1]){
   skin(-.491,k*1.583,.378,.393,0x8c877b);
   skin(3.281,k*2.572,.579,.294,ivory);
   skin(3.286,k*2.743,.148,.076,0x9b9c91);
   skin(3.68,k*.876,.412,1.434,0x6d7576);
   skin(3.93,k*.867,.109,1.496,0x9fa6a2);
   skin(2.797,k*1.891,.093,.103,metal)
  }
  for(let x of [t0-.692,-59.477,-34.637,-27.904,t1+.605]){
   const h=rise(x),lo=height(...r.pt(x,Z))-r.site.base-.476;
   r.wall(x,Z,.712,2.763,lo,h-lo-.566,0xc6c2b8);
   r.box(x,h-.704,Z,1.269,.446,4.508,0xb1ac9e);
   for(let k of [-1,1])r.beam([x,h-1.981,Z+k*.918],[x,h-.622,Z+k*2.29],.441,0xe8e5de)
  }
  r.box(-43.383,rise(-43.383)+.497,Z+2.263,4.947,.677,.109,navy);
  r.print.sign('NUS',-43.386,rise(-43.386)+.487,Z+2.328,4.206,.536,0,'#1a364e','#ffefcc','KENT RIDGE');
  for(let k of [-1,1]){
   const x=k<0?t0+4.256:t1-4.261;
   sticker(r,k<0?'LT3    /    中文图书馆   ↑':'E5      /      E4   ↑','ENGINEERING BRIDGE',x,rise(x)+2.444,Z,3.12,.473,k*A);
   for(let v of [-1.249,1.249])r.round(x,rise(x)+2.902,Z+v,.018,.548,slate)
  }
 }
 function flySteps(r,x,z,d,u,v,w,n,hue=0xb8b0a3,roof=true){
  const m=z+d,h=(u+v)/2,l=Math.hypot(v-u,d),pitch=-Math.atan((v-u)/d);
  steps(r,x,z,x,m,u,v,w,n,true,hue);
  r.part('stone',x,h-.219,z+d/2,w+.087,.2,l,0xe7e2da,0,pitch);
  for(let k of [-1,1]){
   r.part('stone',x+k*(w*.5+.015),h-.147,z+d/2,.192,.627,l,ivory,0,pitch);
   for(let i=1;i<n;i++){
    const t=(i+.01)/n,y=lerp(u,v,t);
    r.box(x+k*(w*.5-.058),y+.527,z+t*d,.039,.879,.029,slate)
   }
   if(roof)r.part('stone',x+k*(w*.5+.322),h+3.191,z+d/2,.247,.487,l+.211,ivory,0,pitch)
  }
  if(!roof)return;
  // The chase camera can trail a climbing visitor into the underside
  // of the canopy. Sample its slope just like the nosings below it.
  for(let i=0;i<n;i++){
   const f=(i+.5)/n;
   r.hit(x,lerp(u,v,f)+3.162,z+d*f,w+.831,.283,Math.abs(d)/n+.011)
  }
  r.part('stone',x,h+3.342,z+d/2,w+.874,.181,l+.189,0xb5b4aa,0,pitch);
  r.part('stone',x,h+3.212,z+d/2,w+.703,.084,l+.08,0xe4b439,0,pitch);
  const j=Math.max(1,Math.round(Math.abs(d)/3.75));
  for(let i=0;i<j;i++){
   let t=(i+.495)/j;
   r.lit(x,lerp(u,v,t)+3.066,z+t*d,1.562,.21,0xfff0bd)
  }
 }
 function all(s,g){
  const r=new g.Room(s,'E5 · Engineering Bridge',196,-37.239,-94.047,5.749);
  r.contains=()=>false;r.viewBounds=[-36.837,10,-95.079,39.829,31.182];
  r.floor(X,-118.483,4.723,1.231,Y,.423,stone,'slab');
  flySteps(r,X,-118.109,4.374,Y,B,4.298,15,0xab9986);
  r.floor(X,Z,4.784,4.581,B,.437,0xb69678,'slab');
  r.panel(X,Z,5.545,5.412,B+3.19,.324,0xd7b161);
  rail(r,[[X-2.172,Z-2.109],[X-2.17,Z+2.1],[X+2.277,Z+2.1]],B,false,false);
  span(r);
  junction(s,r,g);fromIT(s,r);
  r.finish()
 }
 function landing(r,x,z,h,w,d,edges=true){
  r.floor(x,z,w,d,h,.456,0xa08a7a,'slab');
  r.hit(x,h+3.137,z,w+.818,.314,d+.298);
  r.box(x,h+3.336,z,w+.889,.235,d+.364,stone);
  r.box(x,h+3.196,z,w+.796,.094,d+.258,0xe6b532);
  for(let k of [-1,1]){
   let u=x+k*(w*.5-.064);
   if(edges)rail(r,[[u,z-d*.5],[u,z+d*.5]],h,false,false);
   r.box(u,h+1.626,z,.171,3.343,.224,ivory);
   r.box(u,h+3.194,z,.263,.232,d+.21,0xd9d7cf)
  }
  r.lit(x,h+3.117,z,1.503,.289)
 }
 function junction(s,r,g){
  const x=end,W=4.342;
  r.floor(x,Z,5.326,4.954,H,.355,0xb38764,'slab');
  r.panel(x,Z,6.011,5.189,H+3.231,.323,0xe4bf60);
  for(let k of [-1,1])r.round(x+k*2.355,H+1.577,Z-2.198,.163,3.239,ivory);
  rail(r,[[x+2.539,Z-2.066],[x+2.539,Z+2.412]],H,false,false);
  r.box(x+2.471,H+1.664,Z,.391,3.321,4.836,0xa26349);
  // Original geometric mural beside the turn at LT3.
  r.graphic('ridge-line',601,388,(c,w,h)=>{
   c.fillStyle='#21334a';c.fillRect(-2,-2,w+4,h+4);
   c.fillStyle='#eeac50';c.beginPath();c.arc(w*.773,h*.387,h*.233,0,tau);c.fill();
   for(let j=0;j<7;j++){
    c.fillStyle=['#599590','#bad1b5','#ea9e59','#276579','#52a4a0','#a9cec6','#173c55'][j];
    c.beginPath();c.moveTo(0,h);
    for(let i=0;i<25;i++){let u=i*25;c.lineTo(u,h*.601+j*22+85*Math.sin(1.637+j*.29+i*.171)+45*Math.cos(j*.571+i*.501))}
    c.lineTo(w,h);c.fill()
   }
   c.fillStyle='#f5eccb';c.font='bold 26px Arial';
   c.fillText('←   LT 3      /      LT 4',173,51);
   c.fillText('Chinese Library    →',173,94)
  },x+2.27,H+1.622,Z,4.605,3.006,-A);
  const z=Z+2.311,d=8.874,landingDepth=2.923;
  for(let i=0;i<3;i++){
   const a=z+i*(d+landingDepth),y=lerp(H,g.F,i/3),top=lerp(H,g.F,(i+1)/3);
   flySteps(r,x,a,d,y,top,W,21,0xbf9376);
   landing(r,x,a+d+landingDepth*.5,top,W,landingDepth+.048);
   const lo=height(...r.pt(x,a+d))-r.site.base;
   if(i!==1)r.wall(x,a+d+.861,2.018,.856,lo-.437,top-lo+.159,0xbbbcaf);
   for(let k of [-1,1]){
    const v=a+d*.5,u=x+k*(W*.5-.06),M=(y+top)*.5;
    r.box(u,M+1.653,v,.156,3.263,.141,ivory);
    r.box(u,M+2.881,v,.153,.388,.146,0xd4b433)
   }
  }
  // Continue the yellow ceiling to the recessed entrance of the
  // Chinese Library. Do not turn the stair landing into a solid block.
  rail(r,[[-10.547,-73.834],[-10.547,-58.692]],g.F);
  r.panel(-7.336,-75.256,6.457,3.29,g.F+3.193,.133,warm);
  r.box(-4.073,g.F+1.59,-74.617,.289,3.165,4.113,stone);
  sticker(r,'←   中文图书馆','WAN BOO SOW CHINESE LIBRARY',x,g.F+2.678,-75.276,3.931,.594,PI,'#5f3725');
  sticker(r,'E5    ↑    E4','ENGINEERING BRIDGE',x,g.F+2.678,-75.05,3.93,.594,0);
  for(let k of [-1,1])r.round(x+1.732*k,g.F+3.036,-75.16,.024,.386,slate);
 }
 function fromIT(s,r){
  const x=(t0*13+t1*3)/16,w=3.641,z=-71.161,d=9.112,l=3.418;
  const a=height(...r.pt(x,z+2.173))-r.site.base+.026;
  const h=rise(x),edge=Z+2.234;
  r.floor(x,z+1.128,w+1.376,2.721,a,.323,0xbbafa2,'slab');
  for(let i=0;i<3;i++){
   let t=z-i*(d+l),b=lerp(a,h,i/3),c=lerp(a,h,(i+1)/3);
   flySteps(r,x,t,-d,b,c,w,15,0xafa596);
   const end=i===2?edge:t-d-l;
   landing(r,x,(t-d+end)*.5,c,w,t-d-end+.056);
   const lo=height(...r.pt(x,t-d))-r.site.base;
   r.wall(x,t-d-.47,1.974,.361,lo-.527,c-lo+.175,0xb9b6ac)
  }
  for(let k of [-1,1]){
   let u=x+k*3.595,v=x+k*1.752;
   rail(r,[[u,edge],[v,edge]],h,false,false)
  }
  sticker(r,'↑  Engineering Bridge','E5   ·   LT 3   ·   中文图书馆',x,a+2.675,z+.358,3.557,.529);
  r.box(x,a+3.088,z,4.474,.481,.836,0xe8e3dc);
  for(let k of [-1,1])r.box(x+k*1.953,a+1.573,z,.187,3.097,.17,ivory)
 }
 function onDeck(x,z){
  if(D.k!=='nus'||x< -368||x> -224||z< -8||z>96)return false;
  const u=(x+271)*.947+(z-160.5)*.321,v=(z-160.5)*.947-(x+271)*.321;
  return u> -72.46&&u< -6.941&&v> -120.781&&v< -68.236
 }
 function theatre(s){
  // LT3 abuts the bridge. The former ground-to-roof polygon closed
  // the end of the walk. Its south recess is a covered opening here.
  s.x=-271;s.z=160.5;s.base=26.646;
  const lo=1.835,hi=19.231;
  const north=[[-18.05,-150.05],[-18.41,-133.35],[-23.28,-133.39],[-23.9,-113.983],[-8.299,-113.971],[1.064,-113.986],[.691,-132.761],[-3.992,-133.183],[-3.727,-149.846]];
  s.mass(north,lo,hi-lo,3,0xd3d4c9,0xb9b7ac,1);
  s.block(-3.216,-109.623,9.095,8.66,14.645,4.586,1,0xd3cdc1,0xb2b1a7,1);
  s.block(-1.381,-109.906,4.408,8.063,lo,14.642-lo,2,0xd3cbbc,0xdedbd6,2);
  for(let z of [-105.279,-113.947])for(let h of [14.666,18.966])s.box(-3.382,h,z,9.468,.544,.757,ivory);
  s.box(-5.28,15.783,-105.131,4.344,1.648,.493,navy);
  s.sign('LT3',-5.283,15.812,-104.852,3.494,1.378,0xfff2b8);
  for(let i=0;i<3;i++)s.box(-12.016,hi+.409,-140.429+i*8.912,4.136,.848,1.709,0xabada5);
  return true
 }
 // Follow the same landing heights both ways. Samples on each level
 // use an eye-height hint so the course stays below the walk's roof.
 function walk(room,stage){
  if(stage!=='library'&&stage!=='return')return null;
  const east=stage==='library',points=[];
  function push(p,f,b){
   p.y=pedestrianY(p.x,p.z,false,p.y+1.78)??p.y;
   p.label=east?f:b;points.push(p)
  }
  const e=(x,z,y,f,b)=>push(room.v(x,y,z),f,b);
  const c=Math.cos(.327),s=Math.sin(.327);
  const n=(x,z,y,f,b)=>push(new V(-271+c*x-s*z,26.646+y,160.5+s*x+c*z),f,b);
  e(-12.051,15.522,.61,null,'到达 E4 电梯 · 选 7 层');
  e(12.94,15.483,.61,'右转 · E5 方向','左转 · E4 电梯');
  e(13.08,38.99,-.736);
  e(13.382,43.57,-.736,'左转 · 经过咨询台','右转 · 上坡到 E4');
  e(17.684,44.27,-.736);
  e(25.893,44.294,-.736,'右转 · 黄色顶棚','左转 · 去 E4');
  e(25.919,51.176,-.736,'左转 · 直行到东端','右转 · 咨询台');
  e(105.213,51.195,-.736,'右转 · 天桥入口','左转 · 沿长廊直行');
  e(105.234,59.644,-.736,'上台阶','进入 E5');
  n(X,-111.617,B,'左转 · 过天桥','右转 · 下台阶');
  n(t0,Z,B);
  n(t1,Z,H);
  n(-6.245,-111.641,H,'右转 · 顺楼梯上行','左转 · 过天桥');
  for(let i=0;i<3;i++){
   const z=Z+2.311+i*11.797;
   n(end,z,lerp(H,20.647,i/3));
   n(end,z+8.874,lerp(H,20.647,(i+1)/3))
  }
  n(-6.362,-75.925,20.647,'沿黄顶走廊直行','下楼 · LT3 天桥');
  n(-7.218,-70.236,20.647);
  n(-7.218,-58.337,20.647,'左转 · 走进圆环门','右转 · 沿走廊去天桥');
  n(-4.508,-58.306,20.647,'入口闸机');
  n(3.278,-58.487,20.647,null,'从圆环门出去');
  n(6.487,-58.41,20.647,'到达中文图书馆');
  return east?points:points.reverse()
 }
 return {gallery,all,onDeck,theatre,walk}
})();
