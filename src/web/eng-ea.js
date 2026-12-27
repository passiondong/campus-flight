'use strict';
// Engineering at Kent Ridge, viewed from Engineering Drive 1. The footprint,
// drop-off and planted forecourt follow mapped edges. The court-facing
// galleries behind the entrance are an interpretation of the exterior views.
const EngineeringEA=(()=>{
 const axis=.345,C=Math.cos(axis),S=Math.sin(axis),H=3.025;
 const stone=0xe1e1db,white=0xeeeee9,trim=0xb1b7b6,gasket=0x526164;
 const wall=0xacada9,alum=0xc9c4b3,turq=0x548388,glass=0x324950;
 function atEA(s,x,z,angle=0){
  const d=setAxis(s,x,z,angle);d.base=s.base;return d
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+536.7)>105||Math.abs(z+253.2)>102)return false;
  const a=x+536.7,b=z+253.2,X=a*C+b*S,Z=b*C-a*S;
  return Z<-9&&Z> -82&&Math.abs(X)<28
 }
 function rail(s,x,y,z,w,h,d,c){
  s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle)
 }
 function screen(s,buf,a,b,w,h,u,v){
  buf.quad(s.v(a,b,v),s.v(a+w,b,v),s.v(a+w,b+h,v),s.v(a,b+h,v),u,1,1,s.i)
 }
 function sign(s,name,u,y,z,w,h,back,ink,run=0){
  const c=canvas(1152,256);
  if(back){c.fillStyle=back;c.fillRect(0,0,1152,256)}
  c.textAlign='center';c.textBaseline='middle';c.font='bold 191px Arial,sans-serif';
  c.fillStyle='#070c1080';c.fillText(name,584,137,1103);
  c.fillStyle=ink;c.fillText(name,576,128,1101);
  let m=new T.MeshBasicMaterial({map:texture(c),transparent:!back,depthWrite:!!back});
  const o=mesh(new T.PlaneGeometry(w,h),m,false,false);
  o.name=name;o.position.set(...s.v(u,y,z));o.rotation.y=Math.PI-s.angle;o.rotation.z=run
 }
 function banner(s){
  const c=canvas(384,608),g=c.createLinearGradient(0,0,300,561);
  g.addColorStop(0,'#263e66');g.addColorStop(.52,'#153666');g.addColorStop(1,'#354062');
  c.fillStyle=g;c.fillRect(0,0,384,608);c.textAlign='center';c.textBaseline='middle';
  c.strokeStyle='#f4cca6';c.lineWidth=2;c.strokeRect(8,10,368,589);
  for(let [t,y,h]of [['WELCOME',135,61],['TO',207,38],['NUS',321,160],['ENGINEERING',472,30]]){
   c.font='900 '+h+'px Arial,sans-serif';
   c.fillStyle='#d66526';c.fillText(t,195,y+6,321);
   c.fillStyle='#fff8ee';c.fillText(t,192,y,321)
  }
  c.fillStyle='#ee7931';c.fillRect(68,411,248,6);
  const o=mesh(new T.PlaneGeometry(6.96,10.975),new T.MeshBasicMaterial({map:texture(c)}),false,false);
  o.name='Engineering · welcome';o.rotation.y=Math.PI-s.angle;o.position.set(...s.v(-25.395,30.524,-27.182))
 }
 function faculty(s){
  // The two long, nearly perpendicular bands of punched-strip windows
  // meet at one sharp corner. Floor plates cantilever over the canopy.
  const t=[[-23.868,-26.061],[-.49,-49.598],[23.644,-25.765],[23.728,-12.992],[-24.768,-13.269]];
  const H0=17.591,Y=36.861;
  s.mass(t,H0,Y-H0,0,stone,0xbebdb6);
  s.cap(t,H0-.019,0xcaccc7);
  const panes=new Batch(),pen=(i,m,k)=>[0x618c91,0x477b83,0x548086,0x688c92,0x447075][(i+m*5+4*k)%5];
  for(let side of [-1,1]){
   const [x,z]=side>0?t[2]:t[0];
   const L=Math.hypot(x+.49,z+49.598),q=atEA(s,-.49,-49.598,Math.atan2(z+49.598,x+.49)-(side>0?0:Math.PI));
   const count=26,d=L/count;
   for(let k=0;k<4;k++){
    const b=20.194+4.143*k;
    rail(q,L*.5*side,b-.093,-.19,L+.11,.138,.549,0xaaa99f);
    rail(q,L*.5*side,b+1.441,-.163,L+.09,.117,.385,0xc7c7bb);
    for(let j=0;j<count;j++){
     const a=(j+.5)*d*side,leaf=j%8===k&&j!==0&&j!==count-1;
     rail(q,a,b+.687,-.085,d-.043,1.366,.139,pen(j,side,k));
     rail(q,j*d*side,b+.687,-.271,.079,1.417,.248,white);
     if(leaf){
      const frame=(u,v)=>[a+u*d,b+.076+v*1.218,-.289-(1-v)*.407];
      const p=frame(-.43,0),r=frame(.43,0),u=frame(.43,1),v=frame(-.43,1);
      panes.quad(q.v(...p),q.v(...r),q.v(...u),q.v(...v),0x80a4ab);
      for(let [A,B] of [[p,r],[p,v],[r,u]])brace(q,A,B,.0375,white,5)
     }
    }
    screen(q,panes,Math.min(0,side*L),b,L,1.369,0x6aa6b3,-.24);
    rail(q,L*.5*side,b+1.619,-.066,L,.022,.185,0xa7a69d);
    if(k<3)rail(q,L*.5*side,b+2.868,-.057,L,.019,.17,0xb2b1a7)
   }
   for(let i=1;i<9;i++)for(let k=0;k<5;k++){
    const h=k===4?2.67:k===0?2.427:2.577;
    rail(q,side*i*d*3,18.907+k*4.124,-.041,.019,h,.103,0xb8b7ae)
   }
   rail(q,side*L*.5,Y+.093,-.092,L+.183,.167,.46,0xb1b3ab);
   rail(q,side*L*.5,H0-.01,-.123,L+.209,.134,.517,0xa8a99c);
   if(side<0)sign(q,'Engineering',-8.24,35.397,-.344,13.95,2.139,null,'#343c3e');
   else sign(q,'EA',26.982,35.31,-.292,3.981,2.028,null,'#40484c');
   // Grey stair enclosures with portholes and doors on their outer wall.
   const U=side*25.18,Z=-20.837;
   s.block(U,Z,8.716,12.321,-1.311,37.951,0,wall,white);
   for(let i=0;i<8;i++){
    let y=3.522+i*4.276;
    const a=(t,r,z)=>s.v(U+Math.cos(t)*r,y+Math.sin(t)*r,z);
    for(let k=0;k<20;k++){
     let p=k*tau/20,q=p+tau/20;
     s.tops.quad(a(p,.63,-27.061),a(q,.63,-27.061),a(q,.452,-27.091),a(p,.452,-27.091),0x868b87,1,1,s.i);
     s.tops.tri(a(p,.454,-27.088),a(q,.454,-27.088),s.v(U,y,-27.088),0x566c70,undefined,s.i)
    }
    rail(s,U,y-1.864,-27.046,8.723,.046,.194,0x939690);
    for(let a of [-1,1]){
     rail(s,side*29.643,y, Z+a*3.874,.44,1.531,2.366,0x466771);
     rail(s,side*29.704,y+.76,Z+a*3.874,.794,.1,2.434,stone)
    }
   }
   rail(s,U,36.655,Z,8.963,.307,12.558,trim);
   rail(s,U,37.033,Z,6.57,.663,8.58,0x959f9f);
   for(let i=-2;i<=2;i++)rail(s,U,37.474,Z+i*1.42,5.76,.297,.882,0x485456)
  }
  glassPanelMesh(panes,'EA · 绿玻璃窄窗',.317);
  banner(s);
  for(let i=-2;i<=3;i++)s.post(i*1.308,37.812,-39.125,.065,1.781+(i%2)*.369,0x898c84);
  for(let u of [-13,0,13])roofUnit(s,u,-21.349,36.94)
 }
 function spaceFrame(s){
  // Two staggered layers of nodes, connected in four directions per
  // face, under a sloping, pointed glass canopy. The construction is a
  // visual approximation of the space frame shown by the college.
  const cover=new Batch(),m=9,n=10,w=19.18;
  const node=(j,k,lo=false)=>{
   const x=w*(k/n-.5),z=lerp(-29.841,-51.071+Math.abs(x)*.593,j/m);
   return [x,12.61+(-30-z)*.083-(lo?1.561:0),z]
  };
  const member=(p,q,r=.051,col=0xdfcfac)=>brace(s,p,q,r,col,5);
  const pane=t=>s.v(...t);
  for(let j=0;j<=m;j++)for(let k=0;k<=n;k++){
   const A=node(j,k),B=node(j,k+1),D=node(j+1,k),P=node(j+.5,k+.5,true);
   if(k<n)member(A,B,j===m?.083:.055);
   if(j<m)member(A,D,k===0||k===n?.081:.055);
   if(j<m&&k<n){
    const C=node(j+1,k+1);
    for(let Q of [A,B,C,D])member(P,Q,.059);
    if(k<n-1)member(P,node(j+.5,k+1.5,true),.058,0xaba084);
    if(j<m-1)member(P,node(j+1.5,k+.5,true),.058,0xaba084);
    cover.quad(pane(A),pane(B),pane(C),pane(D),j%2?0x90c5b8:0x8fb7b8);
    s.f.post(...s.v(...P),.132,.231,0xa4947a)
   }
   if(k===0||k===n||j===m)s.f.post(...s.v(...A),.121,.183,0xe4d7be)
  }
  glassPanelMesh(cover,'EA · Space Frame',.556);
  const hull=[[-9.59,-45.414],[0,-51.072],[9.59,-45.414],[9.59,-29.8],[-9.59,-29.8]];
  recordPrism(s,hull,11.09,14.45);
  for(const side of [-1,1]){
   rail(s,side*9.293,10.795,-36.041,.44,.38,12.618,alum);
   s.post(side*6.213,10.421,-33.01,.487,14.341,0x3a4549);
   for(let y of [11.227,12.924,17.353])rail(s,side*6.211,y,-33.01,1.041,.183,1.02,gasket)
  }
 }
 function court(s){
  const tiles=atEA(s,0,0,PI);
  const landing=36.788;
  // A broad staircase climbs from the real sloping drop-off to a small
  // open foyer. The line of the drive remains at the height of the road.
  deckSlab(s,0,-32.294,18.72,9.08,H,1.172,0xc9c8be);
  const lower=tiles.stairs(0,landing,12.726,H,11,.486,.241);
  for(let j of [-1,0,1]){
   const x=5.381*j;
   brace(s,[x,H+.983,-landing+.112],[x,lower+1.023,-42.036],.047,0xbabdb7,9);
   for(let i of [0,5,10]){
    let z=-landing-i*.486;
    s.f.post(...s.v(x,lerp(H,lower,i/11)+.485,z),.045,1.055,0xbdc1bd)
   }
   for(let z of [-36.089,-42.429]){
    const h=z< -39?lower:H;
    rail(s,x,h+.946,z,.091,.087,1.419,0xc4c7c2);
    s.f.post(...s.v(x,h+.73,z+(z<-39?-.652:.652)),.045,.458,0xbdc1bd)
   }
  }
  const panes=new Batch(),doorBack=-31.309;
  for(let d of [-1,1]){
   const x=d*20.71;
   // The two low halls stop short of the glass lobby.
   s.block(x,-29.108,22.714,25.029,-3.41,15.369,0,0xb6b8b5,0xc6c6be);
   for(let i=0;i<6;i++){
    const y=.99+i*1.978;
    rail(s,x,y,-41.734,22.713,1.979,.212,i===5||i%2===0?0x9da3a4:0xbabbb6);
    rail(s,x,y-.932,-41.842,22.72,.045,.063,0x828887);
    rail(s,d*9.291,y,-32.816,.16,1.974,17.862,i%2===0?0x8b9292:0x9ca19b)
   }
   rail(s,x,12.029,-41.676,22.96,.21,.542,trim);
   for(let k=-4;k<5;k++)rail(s,x+2.53*k,6.736,-41.866,.022,10.744,.019,0x8d908c);
   const title=d<0?'EA  AUDITORIUM':'LT7A';
   sign(s,title,d*(d<0?14.96:12.304),11.037,-41.913,d<0?9.611:3.971,1.278,null,'#323d40');
   for(let i=0;i<7;i++)rail(s,x+2.672*(i-3),12.112,-33.121,.117,.186,14.896,0xe3e0d8);
   rail(s,d*11.996,4.106,-41.873,2.638,6.111,.078,0x737c7b);
   rail(s,d*11.98,4.078,-41.928,1.961,5.467,.078,0x616f70);
   s.box(8.001*d,H+1.136,-34.041,1.302,2.278,.441,0x627079);
   sign(s,d>0?'VISION':'MISSION',d*8.001,H+1.144,-34.306,2.029,.558,null,'#d8d9d7',-PI/2);
   planter(s,d*7.821,lower,-38.971,2.664,5.54,2.139,0xb0b4ae,0x506039,50);
   SlopeGarden.bed(s,d*7.821,-41.489,d*7.821,-36.368,2.315,1.117,1,lower+2.256);
   for(let q=0;q<5;q++){
    const z=-37.154-q*.785,y=lower+2.381+.097*Math.cos(q*d);
    rail(s,d*7.889,y,z,2.41,.398,.861,0x374b2b);
    for(let k=0;k<5;k++)rail(s,d*(6.88+.446*k),y+.174,z+.131*Math.sin(q*6+k),.481,.26+.28*Math.sin(k*2+q)**2,.651,(k+q)%2?0x536c38:0x456137)
   }
   // A dry upper walk with a narrow glazed rail and deep supports.
   deckSlab(s,d*5.872,-23.249,6.879,9.07,H+1.055,.351,0xb4b8b1);
   for(let k=0;k<11;k++){
    rail(s,5.889*d,8.364,-18.948-.837*k,6.933,.457,.835,0xe4ddd2);
    rail(s,2.581*d,9.113,-18.95-.839*k,.08,1.117,.06,0x9f998a)
   }
   for(let k=0;k<9;k++)s.post((4.965+k%2*3.569)*d,H+4.539,-18.552-k*1.663,.307,9.385,0x59666a);
   rail(s,d*2.564,9.642,-23.159,.111,.098,9.228,0xcec4ad)
  }
  for(let k=-6;k<=6;k++){
   const x=1.356*k;
   rail(s,x,6.899,doorBack,.086,7.811,.096,0x475560);
   if(k!==-1&&k!==0&&k<6)screen(s,panes,x,H,1.354,6.171,0x3d5961,doorBack-.064);
   if(k!==-1&&k!==0&&k<6)s.box(x+.678,H+1.493,doorBack+.113,1.35,2.981,.123,0x3e5658);
   if(k<6){
    rail(s,x+.678,H+3.484,doorBack,1.361,.142,.285,gasket);
    if(Math.abs(x+.678)<1.337)screen(s,panes,x,H+3.61,1.354,3.743,0x5a7979,doorBack-.052)
   }
  }
  glassPanelMesh(panes,'EA · 门厅侧窗',.421);
  rail(s,0,H+4.318,doorBack-.351,11.381,1.254,.384,0x706f66);
  sign(s,'NUS ENGINEERING',0,H+4.284,doorBack-.555,9.026,1.039,null,'#fffaef');
  // Through passage, set on the same terrain as the covered walkway.
  const strip=(x,z)=>s.v(x,height(...s.pt(x,z))-s.base+.074,z);
  for(let i=0;i<49;i++){
   const z=-27.841+i*.688,w=z< -16.71?2.43:2.617;
   s.tops.quad(strip(-w,z),strip(w,z),strip(w,z+.688),strip(-w,z+.688),i%4?0xb9b8ae:0xa8a89e,1,1,s.i)
  }
  for(let j=0;j<8;j++){
   const z=-21.449+j*1.493;
   rail(s,0,12.652,z,48.371,.325,.298,0x767971)
  }
 }
 function rear(s){
  const w=[[-24.72,-13.31],[-4.941,-13.31],[-4.941,4.51],[-7.103,19.68],[-7.015,43.11],[3.094,53.59],[-9.391,65.94],[-24.455,51.081]];
  const e=[[4.519,-13.3],[23.59,-12.91],[23.59,5.94],[22.318,13.938],[45.747,33.286],[33.886,45.72],[6.884,19.43],[4.519,19.43]];
  for(let p of [w,e]){
   s.mass(p,-.136,8.376,0,0xa7a399,0x9c9e97);
   s.mass(p,8.203,27.121,7,0xbcc8c8,0xc5c4be,2);
   for(let j=0;j<p.length;j++){
    const [a,b]=p[j],[x,z]=p[(j+1)%p.length];
    const d=Math.hypot(x-a,z-b),q=atEA(s,(x+a)*.5,(z+b)*.5,Math.atan2(z-b,x-a));
    for(let n=0;n<7;n++){
     rail(q,0,8.985+n*3.874,0,d+.339,1.594,.921,stone);
     rail(q,0,11.526+n*3.874,0,d+.281,1.021,.869,stone);
     rail(q,0,9.726+n*3.874,0,d+.312,.145,1.018,trim)
    }
    rail(q,0,35.381,0,d+.23,.439,.911,stone);
    for(let i=0;i<=Math.round(d/5.49);i++)rail(q,i*d/Math.max(1,Math.round(d/5.49))-d/2,21.775,0,.109,27.23,.795,trim)
   }
  }
  s.block(0,-4.173,11.373,18.341,13.914,21.407,5,0xe4e7e6,stone,2);
  for(let side of [-1,1]){
   s.box(4.568*side,10.446,.009,.664,9.445,.713,0xa4acab);
   s.box(4.528*side,10.108,-10.421,.724,9.396,.737,0xa4acab)
  }
  for(let x of [-18.416,14.372])for(let j=0;j<3;j++)roofUnit(s,x,j*9.321-4.978,35.441)
 }
 function helix(s){
  // Two swept sections rise from a stone cylinder in the drop-off
  // garden, intertwine, and continue into one open-ended curl.
  const x=.763,z=-66.351,b=height(...s.pt(x,z))-s.base;
  const p=atEA(s,x,z);
  for(let [r,a,h,c]of [[4.133,-.84,.687,0xa1a39e],[4.21,.633,.724,0xcac5b7],[4.017,.729,.915,0x486339],[2.031,.797,2.111,0xb9b6af],[2.06,2.073,2.139,0xd6d3c2]]){
   p.band(0,0,r,r,b+a,b+h,c,48);
   p.cap(p.ring(0,0,r,48),b+h,c)
  }
  recordPrism(p,p.ring(0,0,4.057,26),b-.592,b+.975);
  recordPrism(p,p.ring(0,0,2.048,26),b+.9,b+2.143);
  for(let i=0;i<71;i++){
   const a=tau*i/71;
   SlopeGarden.tuft(p,3.44*Math.cos(a),b+.912,3.44*Math.sin(a),.91,.613+.055*Math.sin(i),i%3===0?0:1);
   rail(p,3.378*Math.cos(a),b+.986+.044*Math.cos(i*3.91),3.378*Math.sin(a),.362,.32,.396,i%4?0x698146:0x526c39)
  }
  p.box(0,b+1.683,-2.04,.81,.504,.033,0x655d49);
  p.box(0,b+1.683,-2.064,.762,.45,.021,0x494943);
  for(let j=0;j<5;j++)rail(p,0,b+1.816-.064*j,-2.077,j<4?.48:.28,.013,.009,0xaaa17c);
  const geo=new T.BufferGeometry(),xyz=[],idx=[],col=new T.Color(0x3e4642),h=2.14;
  for(let side of [-1,1]){
   const spine=[];
   for(let j=0;j<=141;j++){
    let t=j/141,a=Math.PI*(.053+1.287*t+3.163*t*t),r=.471+1.077*(1-t)**5;
    spine.push(new V(side*r*Math.cos(a),t*6.713,side*r*Math.sin(a)*(1-.464*t**14)))
   }
   if(side>0)spine.push(new V(-.315,6.824,.167),new V(-.462,6.915,.082),new V(-.277,7.088,-.135),new V(.148,7.431,-.191),new V(.289,7.935,-.189),new V(-.196,8.487,-.21),new V(-1.051,8.904,-.161),new V(-1.738,9.071,-.211));
   else spine.push(new V(.334,6.832,-.161),new V(.584,7.118,-.056),new V(.737,7.657,.112),new V(.489,8.293,.142),new V(-.094,8.812,.102),new V(-1.012,9.246,-.059),new V(-1.739,9.331,-.101));
   const path=new T.CatmullRomCurve3(spine),N=144,J=10;
   const frames=path.computeFrenetFrames(N,false);
   let base=xyz.length/3;
   for(let i=0;i<=N;i++){
    const t=i/N,v=path.getPointAt(t),u=frames.normals[i],w=frames.binormals[i];
    let width=.226+.083*Math.sin(t*PI)-.074*Math.pow(t,8);
    if(i===N)width=.043;
    for(let j=0;j<J;j++){
     const a=j*tau/J;
     const q=v.clone().addScaledVector(u,width*Math.cos(a)).addScaledVector(w,width*.764*Math.sin(a));
     xyz.push(...p.v(q.x,b+h+q.y,q.z));
     if(i<N){
      const k=base+i*J+j,l=base+i*J+(j+1)%J;
      idx.push(k,l,l+J,l+J,k+J,k)
     }
    }
   }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(idx);geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({color:col,metalness:.662,roughness:.45,side:T.DoubleSide,envMapIntensity:.933});
  mesh(geo,mat,true,true).name='EA · 螺旋雕塑';
  recordPrism(p,p.ring(0,0,.727,12),b+2.139,b+11.263)
 }
 function grounds(s){
  const at=(x,z,h=.068)=>s.v(x,height(...s.pt(x,z))-s.base+h,z);
  for(let i=-10;i<10;i++)for(let k=0;k<13;k++){
   const x=.5+i*.913,z=-76.514+k*1.316;
   const aux=(a,b)=>at(x+a,z+b);
   s.tops.quad(aux(0,0),aux(.908,0),aux(.908,1.309),aux(0,1.309),(i+k)%6===0?0xbfb9aa:0xccc5b3,1,1,s.i)
  }
  for(let j=0;j<3;j++){
   const x=.764,z=-66.352,l=4.42+j*1.614;
   for(let k=0;k<64;k++){
    let a=tau*k/64,b=tau*(k+1)/64;
    const A=(v,q)=>at(x+Math.cos(v)*q,z+Math.sin(v)*q,.107);
    s.tops.quad(A(a,l),A(b,l),A(b,l+.169),A(a,l+.169),j===0?0x8f8369:0xa3a39b,1,1,s.i)
   }
  }
  for(let side of [-1,1]){
   for(let [X,Z,sz] of [[30,-43.58,109],[21,-47.135,103]]){
    let [x,z]=s.pt(side*Math.abs(X),Z);
    planted.push([x,z,sz,1,height(x,z)])
   }
   for(let j=0;j<3;j++){
    const x=.75+side*(7.966+3.08*j),z=-61.512-1.97*j;
    SlopeGarden.bed(s,x-1.329,z,x+1.331,z,1.727,.743,1);
    SlopeGarden.bed(s,x-1.247,z+1.814,x+1.251,z+1.814,1.43,.637,j%3)
   }
   SlopeGarden.bed(s,side*17.775,-46.217,side*27.779,-46.217,2.04,1.233,2)
  }
  helix(s)
 }
 function build(s){
  s.base=10.411;
  s.b.zh='工程学院 EA · 礼堂';
  s.b.sourceUrl='https://cde.nus.edu.sg/about-us/artincde/';
  s.b.sourceLabel='空间网架参考学院的 EA Entrance 资料';
  s.b.alias='EA Engineering Auditorium LT7A EA礼堂 工程学院主楼 螺旋雕塑';
  faculty(s);rear(s);court(s);spaceFrame(s);grounds(s)
 }
 return {build,clear}
})();
