'use strict';
// E1 L4, terrace at E2 B1. Based on NUS CDE 2025 tour pp. 83–85 & 100–113, the OSA
// photograph of PitStop and CDE campus life photographs. The space
// artwork is drawn here; no photograph is required by the browser.
const EngineeringOne=(()=>{
 const Y=1.584,top=25.897,first=8.674;
 const pale=0xe8e6e0,white=0xf0f0eb,ink=0x233e51,slate=0x4b5b62,red=0xb83238,
  trim=0xb9bdbc,tile=0xb2b7ba,metal=0x899491,green=0x209795,deep=0x262d35;
 function shell(w){
  DesignLink.info(w,'Engineering 1 (E1)','工程一号楼 E1',8,top);
  const line=[[-55.604,53.185],[-55.571,57.441],[-61.639,57.552],[-61.684,69.041],[-56.179,68.986],[-56.17,73],[-51.231,73.017],[-51.197,87.331],[8.058,87.078],[8,80.63],[11.057,80.63],[11.057,83.694],[26.815,83.687],[26.852,72.667],[22.956,72.655],[22.957,52.88]];
  const core=line.map(([x,z])=>[x,z<53.31?56.434:z]);
  w.mass(core,-6.944,8.382,2,0xbdbfb6,0xb4aea1,0);
  w.mass(core.map(([x,z])=>[x,z===56.434?64.421:z]),1.403,first-1.401,2,0xd2d5d2,0xc5c4be,0);
  w.mass(line,first,top-first,5,0xcad0cf,0xc8c5bd,2);
  w.cap(line,first-.013,white);
  for(let k=0;k<line.length;k++){
   let [x,z]=line[k],[u,v]=line[(k+1)%line.length];
   const dx=u-x,dz=v-z,L=Math.hypot(dx,dz),a=Math.atan2(dz,dx);
   if(L<4.1)continue;
   const mid=(x+u)/2,mz=(z+v)/2;
   w.box(mid,first+.068,mz,L+.293,.687,.731,pale,a);
   for(let j=1;j<6;j++){
    const y=first+(top-first)/5*j;
    w.box(mid,y-.218,mz,L+.121,.434,.625,pale,a);
    w.box(mid,y-.474,mz,L+.101,.082,.441,0x91999a,a)
   }
   const n=Math.round(L/6.547);
   for(let j=0;j<=n;j++)w.box(lerp(x,u,j/n),17.018,lerp(z,v,j/n),.242,16.874,.602,pale,a)
  }
  for(let j=0;j<6;j++){
   let x=-41.443+10.31*j;
   w.block(x,68.469,5.985,3.456,top,1.824,0,0xc9caca,0xbec2bf);
   for(let s of [-1,1])w.box(x+s*1.439,top+1.03,66.695,2.431,1.259,.13,slate);
   if(j%2===0){
    w.block(x+1.733,81.49,7.573,3.588,top,.878,0,0xcfd2c8,trim);
    for(let j of [-1,0,1])w.post(x+1.733+j*2.287,top+.957,81.483,.928,.159,slate)
   }
  }
 }
 function arcade(w,r){
  // Change the exposed walkway into an inhabited arcade with a
  // coffered beam grid and the deep rectangular piers in the foreground.
  
  r.floor(-4.094,51.95,38.398,9.217,Y,.278,tile,'tile');
  r.floor(17.838,54.626,5.619,3.597,Y-.009,.323,tile,'tile');
  r.floor(21.188,51.598,3.548,9.561,Y-.015,.215,tile,'tile');
  r.floor(-32.858,49.146,19.164,14.655,Y-.012,.236,0xb2b4b6,'tile');
  r.floor(-48.677,50.196,12.526,12.434,Y-.022,.227,tile,'tile');
  r.floor(-23.468,49.33,1.468,14.179,Y-.007,.277,tile,'tile');
  for(let z of [47.472,47.71,50.73,50.819])r.box(-.765,Y+.012,z,30.72,.028,.039,0x868788);
  for(let [x,z,u,v]of[[-1.989,47.417,33.685,.146],[-34.431,41.833,19.865,.147],[22.797,50.493,.216,7.531],[-50.863,44.003,8.161,.153]]){
   r.panel(x,z,u,v,-4.018,5.466,0x9b9c93)
  }
  for(let x of [-55.332,-48.157,-41.642,-34.927,-28.241,-21.261,-10.307,-1.442,5.331,12.111,19.013,22.594]){
   r.wall(x,52.989,.624,.605,-3.51,first+3.513,white);
   r.box(x,first-.215,54.424,.482,.532,4.529,pale);
   r.box(x+.317,5.394,52.984,.091,6.992,.104,0xc2c6c3);
   r.box(x+.331,Y+.283,52.983,.109,.488,.123,0x908e89);
   r.shade(x,Y,52.973,.63,.612,.583,.948);
   r.lamp(x+.591,8.236,55.617,.711,.054,.472)
  }
  // Keep passages between the free-standing piers and the rooms clear.
  for(let j=0;j<57;j++)r.box(-54.673+j*1.352,first-.119,54.891,.149,.247,4.132,white);
  for(let j=0;j<4;j++)r.box(-15.948,first-.077,53.383+j*1.146,77.482,.207,.127,white);
  r.box(-15.946,8.204,53.131,77.463,.689,.448,white);
  r.panel(-15.974,56.329,77.239,.562,4.7,1.098,pale);
  r.box(-15.935,5.8,56.139,77.199,.177,.328,deep);
  for(let j=0;j<52;j++){
   let x=-54.092+1.478*j;
   let c=j%4===1?0x293b3e:j%4===0?0x1b262a:0x35484b;
   r.box(x,6.978,56.323,1.469,2.232,.406,c);
   r.box(x-.733,6.826,56.098,.074,3.584,.109,deep);
   for(let k=0;k<7;k++)r.box(x-.646+.211*k,6.931,56.099,.022,1.986,.027,0x485959);
   r.box(x,7.722,56.092,1.469,.063,.069,deep);
   if(x>-21.196&&x< -6.515)continue;
   r.box(x,Y+1.489,56.226,1.479,1.244,.182,c);
   r.box(x,Y+1.488,56.115,.044,1.258,.055,slate);
   r.box(x,Y+2.102,56.079,1.483,.049,.135,trim)
  }
  for(let [l,h] of [[-55.48,-21.206],[-6.593,22.97]]){
   const x=(l+h)/2;
   r.wall(x,60.395,h-l,7.88,Y,3.136,0xe7e6de);
   r.box(x,Y+.506,56.279,h-l,1.02,.354,white);
   r.box(x,Y+2.678,56.369,h-l,1.119,.437,pale)
  }
  for(let x of [-50.097,-35.778,18.076]){
   r.box(x,3.02,56.066,2.108,2.839,.193,deep);
   for(let i of [-1,1]){
    r.box(x+i*.507,3.022,55.938,.959,2.716,.074,0x526768);
    r.box(x+i*.162,2.775,55.862,.039,.587,.074,metal)
   }
   r.print.sign('E1',x,4.571,56.035,1.418,.302,PI,'#183657','#f1f5ea','ENGINEERING')
  }
  r.box(17.719,5.127,55.681,10.336,.169,.153,red);
  r.round(21.802,3.323,55.671,.065,3.601,red);
  r.wall(14.059,55.696,1.112,.623,Y,1.051,red);
  r.print.sign('FIRE',14.059,Y+.539,55.377,.798,.42,PI,'#b23a33','#fff1dc','HOSE REEL');
  r.buttonSign('PITSTOP    /    E2     →','←    TECHNO EDGE     •     E1',16.938,4.019,55.827,3.021,.536,PI);
  r.buttonSign('E4   /   E-CUBES','E2A     •     E3',16.87,4.071,52.588,2.224,.469)
 }
 function parasols(w,r){
  const batch=new Batch(),bed=courtNursery(w);
  for(let [j,x] of [12.288,8.249,4.272,.356,-10.931,-24.348,-21.014,-35.941,-44.223].entries()){
   let z=49.071+(j>6?.491:0);
   const p=(t,a,y)=>w.v(x+a*Math.cos(t),Y+y,z+a*Math.sin(t));
   const edge=t=>p(t,1.656,2.201);
   for(let k=0;k<8;k++){
    let a=k*PI/4,b=a+PI/4,c=j%2?k%2?0x0478b6:0x0e6fa9:k%2?0x0f83bc:0x0276b6;
    batch.tri(p(0,0,2.864),edge(a),edge(b),c);
    batch.quad(edge(a),edge(b),p(b,1.656,2.145),p(a,1.656,2.145),c);
    r.beam([x,Y+2.771,z],[x+1.657*Math.cos(a),Y+2.178,z+1.657*Math.sin(a)],.019,0xe4e2da);
    r.beam([x,Y+1.876,z],[x+.977*Math.cos(a),Y+2.448,z+.977*Math.sin(a)],.022,white)
   }
   r.round(x,Y+1.476,z,.047,2.893,white);
   r.round(x,Y+2.88,z,.09,.089,slate);
   r.round(x,Y+.758,z,.734,.069,0x2dacae);
   r.round(x,Y+.688,z,.533,.067,0x137d7e);
   r.round(x,Y+.411,z,.066,.665,metal);
   for(let k of [-1,1]){
    const v=z+k*.866;
    r.box(x,Y+.473,v,1.219,.074,.328,green);
    for(let j of [-1,1]){
     const X=x+j*.439;
     r.beam([X,Y+.457,v],[X,Y+.061,v-k*.162],.044,metal);
     r.box(X,Y+.067,z+k*.356,.054,.069,.796,metal);
     r.beam([X,Y+.061,z+k*.1],[X,Y+.692,z+k*.382],.052,metal)
    }
   }
   r.shade(x,Y,z,1.498,1.799,.763,.603);
   r.hit(x,Y,z,1.542,.821,2.111);
   r.hit(x,Y,z,.155,2.747,.156);
   if(j===1||j===4){
    r.npcAt('pitTea'+j,x-.226,Y+.029,z-.863,PI,'hiker',j===1?'Dev':'June','在伞下自习','reading');
    r.box(x-.179,Y+.803,z-.427,.294,.028,.221,0xf8f5dc);
    r.round(x+.084,Y+.899,z-.357,.061,.205,0xefdbc4)
   }else if(j<=6)r.action(x,Y,z+.871,1.454,'坐在蓝伞下',()=>Venues.sit(r.v(x,Y+1.26,z+.874),r.site.angle),.222,.215)
  }
  for(let [l,h] of [[-21.732,-8.601],[-2.765,14.793]]){
   const x=(l+h)/2;
   r.wall(x,47.635,h-l,.352,Y,.349,0x858982);
   r.box(x,Y+.371,47.633,h-l,.067,.356,0xadb0a9);
   r.box(x,Y+.316,47.178,h-l,.049,.582,0x655f47);
   for(let i=l+.132;i<h;i+=.292)bed.shrub(i,Y+.389,47.103,.292,.187+r.rand()*.09,.267,i%1>.4?0x6e9336:0x98a345,r.rand()*3)
  }
  bed.bind(149);
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.73,side:T.DoubleSide});
  const o=batch.build(m,false,true);o.name='Blue canopies · E1 terrace'
 }
 function space(c,w,h){
  let grad=c.createLinearGradient(0,0,w,h);
  for(let [k,t] of [[0,'#9561ba'],[.144,'#533976'],[.284,'#ac548b'],[.51,'#3b2062'],[.711,'#2d2555'],[1,'#b95e96']])grad.addColorStop(k,t);
  c.fillStyle=grad;c.fillRect(-2,-2,w+4,h+4);
  let seed=412;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function ell(x,y,a,b,color,L=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,L,0,tau);c.fill()}
  for(let j=0;j<27;j++){
   let X=w*rand(),Z=h*rand(),r=186*rand()+71;
   let blue=j%2?'114,177,246':'234,120,200';
   let g=c.createRadialGradient(X,Z,8,X,Z,r);
   g.addColorStop(0,'rgba('+blue+',.51)');g.addColorStop(1,'rgba('+blue+',0)');
   ell(X,Z,r,r,g)
  }
  for(let j=0;j<1519;j++){
   let x=w*rand(),y=h*rand(),r=rand()**7*3.118+.39;
   ell(x,y,r,j%11?r:3*r,'#fff1d999')
  }
  const orbit=(x,y,s,t)=>{
   ell(x,y,s,s,t);
   c.beginPath();c.ellipse(x,y,s*1.48,s*.337,-.38,0,tau);
   c.strokeStyle='#fff0cd';c.lineWidth=3;c.stroke();
   ell(x-.321*s,y-.327*s,s*.25,s*.154,'#ffffff66',-.519)
  };
  const cloud=(x,y,s,color)=>{
   ell(x,y,s,s*.657,color);ell(x-s*.633,y+s*.277,s*.496,s*.35,color);
   ell(x+s*.654,y+s*.291,s*.482,s*.36,color);
   for(let i of [-1,1])ell(x+s*i*.36,y,s*.063,s*.102,'#263453');
   c.strokeStyle='#3a2a4a';c.lineWidth=3;c.beginPath();c.arc(x,y+s*.05,s*.139,.15,PI-.15);c.stroke()
  };
  const colors=['#ee996a','#ffd348','#55c6c2','#ecd5d0','#b6db9d','#f4f0da'];
  for(let i=0;i<10;i++)(i%3===1?orbit:cloud)(74+158*i,55,40+rand()*16,colors[i%6]);
  cloud(73,464,52,'#72d2cf');cloud(1441,493,72,'#4ba6b8');
  orbit(1261,463,55,'#ffb364');
  c.fillStyle='#efdacc';c.fillRect(246,424,153,88);
  c.fillStyle='#2d213a';c.fillRect(257,433,131,71);
  cloud(318,472,32,'#e87d91');
  ell(218,536,56,39,'#372447');ell(412,538,56,39,'#41254e');
  for(let i=0;i<7;i++)for(let j=0;j<5;j++)
   {c.fillStyle=(i+j)%2?'#212432':'#fff0cb';c.fillRect(1077+17*i-9*j,468+13*j,18,14)}
  cloud(1110,438,48,'#fff5db');
  c.save();c.translate(782,463);c.rotate(-.054);
  c.shadowColor='#250e53';c.shadowBlur=9;c.fillStyle='#ffffff';
  c.font='bold italic 131px "Segoe Script", Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PitStop',0,0,504);
  c.restore();c.fillStyle='#fff4e7';c.font='bold 39px Arial';c.fillText('@CDE',919,564)
 }
 function wall(r){
  const x=-15.491,z=56.165,w=10.533,h=3.896;
  r.wall(x,z,w,.228,Y,1.421,pale);
  r.wall(x,z,w,.228,Y+3.112,.857,pale);
  r.panel(-15.514,60.274,11.377,8.968,5.461,.273,pale,'soffit');
  const cut=(from,to)=>r.graphic('pitstop',1600,596,space,x,Y+h*(from+to)/2,z-.142,w,h*(to-from),PI,[0,1-to,1,1-from]);
  cut(0,.366);cut(.793,1);
  for(let j=0;j<6;j++){
   let u=x+w*((j+.5)/6-.5);
   r.part('glass',u,Y+2.253,z,1.718,1.821,.056,0x364955);
   r.box(u-.872,Y+2.255,z,.099,1.743,.272,trim);
   for(let v of [1.445,3.067])r.box(u,Y+v,z,1.786,.07,.282,0xd9d8ce);
   r.box(u,Y+1.35,z+.112,1.813,.12,.106,white)
  }
  r.hit(x,Y,z,w,3.828,.259);
  r.wall(-20.941,60.173,.414,8.583,Y,3.797,white);
  r.wall(-10.31,58.815,.235,5.373,Y,3.791,white);
  r.wall(-10.31,63.796,.235,1.536,Y,3.797,white);
  // A small clear edge around the entrance keeps access legible.
  r.part('glass',-10.337,Y+2.682,62.336,.046,.864,1.787,0xb6c4cc);
  r.box(-10.347,Y+2.313,62.342,.108,.086,1.882,0x626362);
  r.box(-10.356,Y+1.201,61.432,.118,2.339,.099,0x786f65);
  r.box(-10.361,Y+1.203,63.126,.122,2.343,.091,0x786f65);
  r.graphic('spacebar',512,404,doorMark,-10.242,Y+1.769,61.098,1.265,.989,PI*.5);
  r.wall(-13.719,64.131,14.147,.23,Y,3.937,0xe3dbca);
  r.floor(-13.978,60.039,14.823,8.949,Y,.29,0xb99972,'wood');
  r.floor(-15.421,60.121,10.647,7.977,Y+.012,.263,0x86817e,'tile');
  r.panel(-8.462,60.127,3.545,8.677,4.644,.196,0xe6e4d6,'soffit');
  for(let j=0;j<4;j++){
   r.lamp(-8.443,4.629,57.021+j*1.879,.816,.044,.644);
   for(let x of [-19.416,-16.342,-13.146]){
    let z=57.842+j*1.747;
    r.box(x,5.456,z,1.281,.075,.868,0x8c9491);
    r.lamp(x,5.409,z,1.211,.042,.784);
    for(let k=0;k<6;k++)r.box(x-.504+k*.2,5.377,z,.019,.021,.78,0x959c94)
   }
  }
  r.door(-8.442,Y,56.267,2.088,2.301,-1,'E1-04-14','THE SPACEBAR   /   PITSTOP');
  r.wall(-10.168,56.322,.232,.376,Y,3.221,pale);
  r.buttonSign('THE    SPACEBAR','←     E1-04-14     •     CDE',-8.358,3.247,63.963,2.129,.562,PI);
  for(let x of [-10.173,-6.737]){
   for(let [y,c] of [[.645,0x1b739c],[.798,0xe7b637]])r.box(x,Y+y,58.972,.093,.087,4.523,c);
   for(let j=0;j<3;j++)r.box(x,Y+1.718,57.633+j*1.291,.088,1.332,1.161,0x3b5054)
  }
  r.print.sign('←    PITSTOP',-7.482,3.267,64.002,1.31,.353,PI,'#1c3656','#e9e5d9');
  r.print.sign('E1-04-14',-10.163,3.115,60.204,.354,.172,PI/2,'#183752','#f7f9e9');
  // Leave the final turn clear on the inside of the door.
  r.box(-10.144,3.764,61.223,.043,.286,.362,0xa73735)
 }
 function pool(r){
  const x=-14.17,z=57.913,y=Y+.803,w=2.531,d=1.266;
  r.box(x,y-.023,z,w+.105,.046,d+.112,0x27477b);
  r.box(x,y-.175,z,w+.226,.243,d+.208,0x272321);
  for(let j of [-1,1]){
   const k=x+j*1.081;
   r.box(k,y-.506,z,.254,.582,1.298,0x282321);
   r.box(k,y-.746,z,.302,.083,1.308,0x9e958b);
   r.box(x,y-.503,z+j*.506,2.16,.109,.136,0x242125);
   r.box(x+j*(w/2+.065),y-.043,z,.132,.194,d-.083,0x373332);
   r.box(x+j*(w/2+.007),y+.015,z,.046,.031,d-.119,0x244371);
   for(let side of [-1,1]){
    r.box(x+side*w*.25,y-.041,z+j*(d/2+.056),w/2-.082,.198,.142,0x302b2a);
    r.box(x+side*w*.25,y+.018,z+j*(d/2+.004),w/2-.101,.041,.043,0x213f6b);
    for(let n=1;n<4;n++)r.round(x+side*.316*n,y+.061,z+j*(d/2+.063),.013,.004,0xd7c8a7)
   }
   for(const side of [-1,0,1]){
    const u=x+side*(w/2+.013),v=z+j*(d/2+.017);
    r.round(u,y+.014,v,.084,.086,0xc0bbb5);
    r.round(u,y+.043,v,.071,.038,0x161617)
   }
  }
  r.hit(x,Y,z,w+.263,.918,d+.241);
  r.shade(x,Y,z,2.53,1.371,.729,.687);
  // A single break. Deterministic short steps, equal mass contact,
  // cloth drag, cushioned rails and six holes. The camera stays free.
  const colors=[0xfff7e6,0xfcc523,0x2654af,0xc53a29,0x752b8a,0xe7671c,0x33804a,0x8e3831,0x101519];
  const balls=[],rad=.029,maxX=w/2-rad,maxZ=d/2-rad;
  const g=new T.SphereGeometry(rad,16,10);
  const mats=colors.map(v=>new T.MeshStandardMaterial({color:v,roughness:.234,envMapIntensity:.661,emissive:v,emissiveIntensity:.148}));
  const spin=new T.SphereGeometry(rad*1.004,14,7,0,tau,1.068,.996);
  function newBall(id,u,v){
   const o=new T.Mesh(g,id>8?mats[0]:mats[id]);
   if(id>8)o.add(new T.Mesh(spin,mats[id-8]));
   o.name='The SpaceBar · '+id;r.root.add(o);
   balls.push({id,u,v,o,x:u,z:v,a:0,b:0,in:false})
  }
  newBall(0,.662,.004);
  let idx=0;
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++)newBall([1,11,3,5,8,14,9,7,2,12,4,15,13,6,10][idx++],-.441-.051*i,.059*(j-i*.5));
  let moving=false,broken=false,elapsed=0;
  const action=()=>{
   const label=broken?'重新摆球':'台球 · 开球';
   for(let a of actions)a.name=label
  };
  function reset(){
   for(let q of balls){
    q.x=q.u;q.z=q.v;q.a=q.b=0;q.in=false;
    q.o.position.set(x+q.x,y+rad,z+q.z);q.o.visible=true
   }
   moving=false;broken=false;action()
  }
  function shoot(){
   if(broken){reset();notice('已摆好球 · 再按 X 开球');return}
   elapsed=0;balls[0].a=-9.4;balls[0].b=.044;moving=true;broken=true;action()
  }
  const start=r.actions.length;
  for(let i of [-1,1])r.action(x+i*.802,Y,z+.718,1.607,'台球 · 开球',shoot,-.277,.265);
  const actions=r.actions.slice(start);
  function step(dt){
   let m=0;
   for(let a of balls)if(!a.in){
    let dx=a.a*dt,dz=a.b*dt;
    a.x+=dx;a.z+=dz;a.o.rotation.z-=dx/rad;a.o.rotation.x+=dz/rad;
    const vx=Math.abs(a.x),vz=Math.abs(a.z);
    if(vz>maxZ-.009&&(vx>maxX-.048||vx<.053)){
     a.in=true;a.o.visible=false;continue
    }
    if(vx>maxX){a.x=clamp(a.x,-maxX,maxX);a.a*=-.787}
    if(vz>maxZ){a.z=clamp(a.z,-maxZ,maxZ);a.b*=-.787}
    const t=Math.hypot(a.a,a.b),mul=Math.max(0,1-.14*dt/(t+.00001)-.147*dt);
    a.a*=mul;a.b*=mul;m+=t
   }
   for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){
    const a=balls[i],b=balls[j];
    if(a.in||b.in)continue;
    let u=b.x-a.x,v=b.z-a.z,len=Math.hypot(u,v);if(len>=rad*2||len<.000001)continue;
    u/=len;v/=len;
    const split=(rad*2-len)*.51; a.x-=u*split;b.x+=u*split;a.z-=v*split;b.z+=v*split;
    const kick=.971*Math.max(0,u*(a.a-b.a)+v*(a.b-b.b));
    a.a-=u*kick;a.b-=v*kick;b.a+=u*kick;b.b+=v*kick
   }
   moving=m>.0001
  }
  const original=r.update?.bind(r);
  r.update=(dt,...more)=>{
   original?.(dt,...more);if(!moving)return;
   const tick=1/480;elapsed+=Math.min(.117,dt);
   while(elapsed>=tick&&moving){step(tick);elapsed-=tick}
   for(let a of balls)a.o.position.set(x+a.x,y+rad,z+a.z)
  };
  reset()
 }
 function doorMark(c,w,h){
  c.clearRect(0,0,w,h);
  const oval=(x,y,w,h,a,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()};
  const navy='#291b3b',cream='#ffdc90',sun='#f38944';
  for(let a of [[264,192,203,148,-.018],[222,123,167,92,-.138],[268,279,177,92,.04],[71,167,61,23,0],[466,146,44,21,.02],[235,348,125,41,0]])oval(...a,navy);
  c.save();c.translate(322,252);c.rotate(.38);
  oval(39,46,53,94,.43,'#dc9e62');oval(0,34,47,76,.02,cream);
  oval(-13,-37,48,46,0,sun);oval(-17,-41,46,42,0,cream);
  oval(-32,-39,31,28,-.167,'#462f4c');oval(-38,-51,14,5,-.344,'#fef8ca');
  oval(-54,61,24,56,.933,cream);oval(-41,77,24,62,1.26,sun);
  oval(-81,22,53,17,-.112,cream);oval(-81,21,11,16,.093,sun);c.restore();
  c.font='italic bold 65px Georgia';c.textAlign='center';c.shadowColor='#f6481f';c.shadowBlur=10;c.fillStyle='#ffc973';
  c.fillText('The',228,94);c.fillText('Space Bar',252,166,346);
  c.shadowBlur=0;
  for(let [x,y]of [[168,227],[226,189],[361,79],[169,55],[404,191],[110,193],[393,314]]){
   oval(x,y,3,18,0,cream);oval(x,y,13,3,0,cream)
  }
 }
 function lounge(r){
  const cushions=[0x457385,0x61868b,0x7b8889,0x3b655f];
  const sofa=(x,z,rot,len,color=0x607779)=>{
   const c=Math.cos(rot),s=Math.sin(rot),p=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
   const box=(u,y,v,L,h,d,col,q=0)=>{
    const [a,b]=p(u,v);
    r.part(h>.08?'pillow':'stone',a,Y+y,b,L,h,d,col,-rot,q)
   };
   box(0,.259,0,len,.327,.971,color);
   box(0,.642,.421,len,.789,.181,color,.062);
   const n=Math.round(len/.825);
   for(let j=0;j<n;j++){
    let u=((j+.5)/n-.5)*(len-.173),width=(len-.173)/n-.02;
    box(u,.456,-.117,width,.153,.711,color);
    box(u,.807,.212,width,.628,.182,cushions[j%4],.11);
    for(let h of [-1,1])box(u,.777+h*.149,.094,width*.728,.012,.019,cushions[(j+1)%4],.02)
   }
   for(let k of [-1,1])box((len/2-.097)*k,.634,-.068,.191,.417,.787,color);
   r.shade(x,Y,z,len,1.042,.781,.84);
   r.hit(x,Y,z,len,1.073,.996,false,rot);
   const [u,v]=p(0,-.58),[a,b]=p(0,-.183);
   r.action(u,Y,v,1.557,'在休息室坐下',()=>Venues.sit(r.v(a,Y+1.27,b),r.site.angle+rot,true),-.06,.37)
  };
  pool(r);
  // The seat row faces two screens, with the games area behind.
  sofa(-14.267,63.287,0,3.719);
  sofa(-18.271,60.491,PI/2,2.212,0x96918a);
  sofa(-19.921,62.552,PI/2,1.363,0x617987);
  r.part('rug',-14.96,Y+.036,60.797,4.598,.036,2.936,0x5e6064);
  r.wall(-20.271,57.608,.537,1.97,Y,.651,0x845a3d,'wood');
  for(let j=0;j<5;j++)r.wood(-20.266,Y+.826,56.937+.257*j,.26,.426,.231,cushions[j%4]);
  r.box(-20.439,Y+1.644,59.586,.163,1.053,1.776,deep);
  r.box(-20.329,Y+1.649,59.585,.059,.988,1.638,0x192833);
  r.print.sign('THE SPACEBAR',-20.262,Y+1.58,59.624,1.256,.561,PI/2,'#192833','#c6d5ec','E1      •       CDE');
  r.box(-18.649,Y+.269,60.507,.432,.491,2.172,0x343a3a);
  r.box(-18.795,Y+.708,60.512,.413,.061,2.337,0x434c4c);
  for(let j=0;j<4;j++){
   let v=60.123+j*.182;
   r.box(-18.801,Y+.779+j*.046,v,.321,.042,.253,cushions[j]);
   r.box(-18.743,Y+.808,v,.121,.055,.093,0xd4c691)
  }
  r.desk(-11.283,59.127,1.632,.781,.774,0x423e3c);
  r.hit(-11.29,Y,59.136,1.681,.775,.775);
  r.chair(-11.247,59.901,PI,0xe4dfce);
  r.box(-11.161,Y+1.106,58.927,.677,.401,.052,deep);
  r.box(-11.146,Y+1.109,58.957,.63,.354,.015,0x3c5558);
  r.box(-11.156,Y+.861,58.919,.049,.189,.068,slate);
  r.box(-11.13,Y+.809,59.22,.443,.042,.147,0xd8d8d1);
  for(let i=0;i<5;i++){
   let x=-12.043+i*.068;
   r.round(x,Y+.849,59.286,.032,.146,[red,green,0xfec126,trim,slate][i])
  }
  for(let x of [-17.481,-14.686,-11.701]){
   r.box(x,Y+2.121,63.96,1.072,1.237,.07,0x6f513b);
   r.print.sign(x<-16?'BREATHE':x<-12?'PLAY':'REST',x,Y+2.117,63.909,.956,1.158,PI,'#e5e0ce','#203b57','SPACEBAR     /     CDE',.37)
  }
  for(let [x,z]of[[-16.876,63.261],[-19.795,57.562],[-11.387,57.07]]){
   r.round(x,Y+.311,z,.237,.566,0x897362);
   r.round(x,Y+.602,z,.266,.082,0x827769);
   for(let i=0;i<11;i++){
    const t=tau*i/11;
    r.beam([x,Y+.59,z],[x+.346*Math.cos(t),Y+.914+.48*r.rand(),z+.364*Math.sin(t)],.097,i%2?0x547b44:0x619357)
   }
  }
  for(let j=0;j<6;j++){
   const theta=.911*j;
   r.part('plush',-13.301-j*.386,Y+.741,63.068,.213,.221,.14,[0x2c6661,0x557672,0x426072][j%3],theta*.149,-.149)
  }
  for(let j of [-1,1]){
   r.part('plush',-17.011+j*.439,Y+.259,59.808+j*.465,.493,.302,.427,j<0?0x817d72:0x404747,-j*.42,.23)
  }
  r.wood(-12.044,Y+.442,63.448,.687,.743,.714,0x9c724d);
  r.round(-12.039,Y+.988,63.516,.137,.336,0xe8e4d6);
  for(let j=0;j<9;j++){
   let t=2.399*j,b=-12.046+Math.sin(t)*.183,d=63.483+Math.cos(t)*.147,v=Y+1.29+.167*r.rand();
   r.beam([-12.04,Y+.973,63.514],[b,v,d],.013,0x456735);
   r.part('plush',b,v,d,.116,.128,.115,[0xd388a3,0xf5c0c9,0xf0d7c8][j%3])
  }
  r.npcAt('psHost',-11.243,Y+.039,59.778,0,'walker','Adrian','休息室值班同学','reading');
  r.npcAt('psGuest',-18.131,Y+.032,57.101,PI,'hiker','Yong','等朋友的同学')
 }
 class Lounge extends CDECommons{
  geometry(k){
   if(k==='plush')return new T.SphereGeometry(1,11,7);
   if(k!=='pillow')return;
   const g=new T.BoxGeometry(1,1,1,10,10,10);
   const p=g.attributes.position,n=g.attributes.normal;
   for(let i=0;i<p.count;i++){
    const a=new V().fromBufferAttribute(p,i),b=a.clone().clampScalar(-.356,.356);
    const d=a.sub(b).normalize();b.addScaledVector(d,.144);
    p.setXYZ(i,b.x,b.y,b.z);n.setXYZ(i,d.x,d.y,d.z)
   }
   return g
  }
  surface(k){
   const m=super.surface(k);
   if(k==='glass'){
    const base=m.onBeforeCompile;
    m.customProgramCacheKey=()=> 'e1-interior-glass';
    m.onBeforeCompile=s=>{
     base(s);
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      float outGlass=step(0.,eyeRay.z*.426-eyeRay.x*.905);
      outgoingLight=mix(outgoingLight,outgoingLight*.196+vec3(.008,.01,.018),outGlass);
      diffuseColor.a=mix(diffuseColor.a,.926,outGlass);
      #include <opaque_fragment>
     `)
    }
   }
   return m
  }
  finish(){
   super.finish();
   const sign=this.root.children.find(o=>o.name.endsWith('gallery signs'));
   if(sign)sign.material.alphaTest=.421
  }
  recipe(){return 'e1lounge'}
  illuminate(k){return super.illuminate(k)+`
    float roof=smoothstep(52.03,56.3,roomPos.z);
    float rim=min(1.,max(0.,min(64.1-roomPos.z,roomPos.z-56.22)));
    float foot=1.-smoothstep(.0,.6,abs(roomPos.y-1.584));
    float ed=1.-smoothstep(.0,.52,min(abs(roomPos.x+20.752),abs(roomPos.x+10.413)));
    float baseShadow=1.-.279*foot*max(1.-rim,ed);
    float peak=cos(3.599*(roomPos.z-57.842))*cos(2.059*(roomPos.x+16.342));
    vec3 hue=vec3(.993,.923,.838)*(.797+.093*peak);
    outgoingLight*=mix(vec3(.896),hue*baseShadow,roof);
    outgoingLight+=vec3(.082,.073,.068)*diffuseColor.rgb*roof*(.5+.5*peak);
    ${k==='rug'||k==='pillow'?'outgoingLight*=.865+.148*cos(254.6*roomPos.x)*cos(254.*roomPos.z);':''}
  `}
 }
 function build(w){
  shell(w);
  const r=new Lounge(w,'E1 Level 4 · The SpaceBar',153,-9.167,55.661,Y);
  arcade(w,r);parasols(w,r);wall(r);lounge(r);r.finish()
 }
 return {build}
})();
