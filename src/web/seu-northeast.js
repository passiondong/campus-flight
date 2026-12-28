'use strict';
// The northeast pedestrian entrance and the cycle parking sit inside the
// bend of Nangao North Road. The centre is the existing gate marker.
// Local +x points south and +z faces the campus (west).
const NortheastGate=(()=>{
 const x0=888,z0=-743,A=Math.PI*.5+.01076;
 const green=0x5d7168,metal=0x858e8d,alloy=0xa5acad,white=0xe2e1db,stone=0xd2d1cb;
 const source='https://www.thepaper.cn/newsDetail_forward_28489733';
 function prepare(d,paths){
  if(d.k!=='seu'||d.b.some(b=>b.id==='seu-ne'))return;
  const p=d.roads[582],q=d.roads[583];
  if(p?.[2]?.[1]?.[0]!==888||q?.[2]?.[0]?.[0]!==905.1)return;
  const s=new Site({x:x0,z:z0,h:0,y:0},-1,null,null,null,A);
  p[1]=5.928;paths.set(p[2],'seuStone');
  q[1]=4.692;paths.set(q[2],'seuStone');
  d.roads.push(['walk',5.18,[p[2][1],q[2][0]],1,'','footway']);
  // Limit the landscape to the photographed corner of the moat.
  const ps=[[802,-776.8],[850,-780.34],[873.22,-781.91],[887.66,-781.508],[895.117,-778.662],
   [899.617,-774.174],[901.313,-769.848],[902.029,-762.274],[902.724,-740.167],
   [903.551,-703.773],[903.872,-683.195],[901.732,-655.567],[899.137,-683.193],
   [894.986,-702.529],[892.942,-732.439],[892.031,-756.621],[890.838,-764.219],
   [888.28,-768.826],[884.636,-770.907],[879.617,-771.63],[850.784,-770.23],[812.867,-769.089],[796.244,-773.176]];
  const a=ps.reduce((v,[x,z],i)=>{const [u,w]=ps[(i+1)%ps.length];return v+x*w-u*z},0);
  d.areas.push(['water',[ps],'',[],'东北门外水道',Math.abs(a)*.5]);
  d.trees=d.trees.filter(([x,z])=>x<818||x>910||z> -689||z< -784||
   !(z< -769&&z> -782||x>850&&z> -768&&z< -713||x>884&&z> -729));
  const points=[[-12.84,-.552],[-4.318,-.553],[-4.318,-1.181],[4.318,-1.182],[4.318,-.552],
   [12.841,-.552],[12.841,.508],[4.317,.508],[4.317,1.116],[-4.311,1.116],[-4.311,.509],[-12.842,.509]];
  d.b.push({id:'seu-ne',x:x0,z:z0,h:6.62,l:1,s:0,k:'cover',i:1,n:'东北门',zh:'',alias:'东北门步行通道 地铁站方向',a:40,
   p:[points.map(p=>s.pt(...p))],sourceLabel:'东北门启用实拍 · 闸机动作及通行尺度示意',sourceUrl:source})
 }
 function dome(s,x){
  const tint=0xe7e2d0,R=.852;
  for(let i=0;i<9;i++){
   const a=i*PI/18,b=(i+1)*PI/18;
   s.band(x,0,Math.cos(a)*R,Math.cos(b)*R,5.742+.885*Math.sin(a),5.742+.885*Math.sin(b),tint,28)
  }
 }
 function pier(s,q){
  const x=q*3.736;
  s.box(x,2.391,0,1.636,5.988,1.843,stone);
  for(let [w,y,h,t]of [[1.982,.143,.483,0xb8bab4],[1.912,.482,.177,white],[1.853,1.034,.958,stone],
    [1.958,1.595,.193,white],[1.816,4.033,.151,0xb2b3ac],[1.958,4.73,1.225,white],
    [2.014,5.337,.137,stone],[2.153,5.523,.257,white],[2.056,5.694,.111,stone]])
   s.box(x,y,0,w,h,w+.064,t);
  for(let side of [-1,1]){
   for(let j=0;j<3;j++){
    s.box(x+.432*(j-1),2.855,side*.939,.383,2.284,.085,0xddddda);
    s.box(x+side*.843,2.855,.491*(j-1),.093,2.274,.416,0xdadbd8)
   }
   for(let j of [-1,1]){
    s.box(x+j*.771,2.876,side*.956,.154,2.366,.167,white);
    s.box(x+j*.909,4.772,side*1.01,.133,1.093,.095,stone)
   }
   for(let j of [4.299,5.136])s.box(x,j,side*1.013,1.804,.034,.072,stone)
  }
  dome(s,x);
  const g=setAxis(s,9.582*q,0,0);
  g.box(0,1.493,0,.562,3.649,1.024,white);
  const top=g.ring(0,0,.41,32,1.296);
  for(let i=0;i<8;i++){
   const a=i*PI/16,b=(i+1)*PI/16;
   const pts=t=>top.map(([X,Z])=>[X*Math.cos(t),Z*Math.cos(t)]);
   g.belt(pts(a),pts(b),3.291+.569*Math.sin(a),3.291+.569*Math.sin(b),stone)
  }
 }
 function rail(s,x,X,h=1.291,z=0){
  const n=Math.ceil(Math.abs(x-X)/.182),l=Math.abs(x-X);
  for(let i=0;i<=n;i++){
   const u=lerp(x,X,i/n);
   s.box(u,h*.5,z,.035,h,.046,i%4?metal:alloy)
  }
  for(let y of [.194,h-.159,h])s.box((x+X)/2,y,z,l,.054,.063,metal);
  recordPrism(s,rectangle((x+X)/2,z,l,.081),-.11,h)
 }
 function rotor(s,q){
  // A moving three-armed turnstile. One shared mesh per post, close up.
  const post=q*.982;
  s.post(post,1.367,0,.084,2.616,metal);
  recordPrism(s,rectangle(post,0,.217,.249),-.324,2.814);
  const count=14,m=new T.InstancedMesh(new T.CylinderGeometry(.024,.024,1.278,7),
   new T.MeshStandardMaterial({color:0x8d999d,roughness:.389,metalness:.287}),3*count);
  const b=new T.Object3D();
  for(let i=0;i<3;i++){
   const a=i*tau/3,dir=new V(Math.cos(a),0,Math.sin(a));
   b.quaternion.setFromUnitVectors(new V(0,1,0),dir);
   for(let j=0;j<count;j++){
    b.position.set(dir.x*.636,.278+.162*j,dir.z*.636);b.updateMatrix();
    m.setMatrixAt(i*count+j,b.matrix)
   }
  }
  m.position.set(...s.v(post,0,0));m.name='东北门 · 转闸';m.receiveShadow=true;
  m.computeBoundingSphere();world.add(m);
  return m
 }
 function build(s){
  const turns=[];
  for(let q of [-1,1]){
   pier(s,q);
   rail(s,4.67*q,9.402*q,1.188);
   rail(s,9.661*q,12.477*q);
   for(let x of [4.819,6.917,9.012,11.61,12.42])s.post(x*q,1.396,0,.053,2.882,alloy);
   for(let y of [2.379,2.853])s.box(8.515*q,y,0,7.854,.064,.082,metal);
   s.box(q*2.743,1.448,0,.141,2.774,1.907,metal);
   for(let i=0;i<7;i++){
    const t=(i-3)*.191;
    s.post(q*(2.597-.961*(1-Math.cos(t))),1.412,1.731*Math.sin(t),.027,2.605,metal)
   }
   for(let y of [.203,2.417,2.658])s.box(q*2.591,y,0,.14,.084,1.885,metal);
   recordPrism(s,rectangle(q*2.677,0,.224,1.919),-.272,2.813);
   turns.push(rotor(s,q))
  }
  rail(s,-.828,.828,2.694,0);
  for(let j=0;j<12;j++)s.box(0,.432+j*.178,0,1.716,.033,.034,metal);
  s.box(0,2.811,0,5.813,.273,2.201,alloy);
  s.box(0,2.992,0,5.721,.091,2.087,0xc3cac5);
  for(let i=-3;i<=3;i++)s.box(i*.854,2.833,1.121,.081,.074,.095,0x364747);
  s.box(0,3.719,0,5.933,.097,.111,alloy);
  for(let x of [-2.849,0,2.849])s.box(x,4.377,0,.082,x?1.292:1.481,.123,metal);
  for(let j=0;j<2;j++){
   const at=t=>[t,4.612+j*.599-t*t*(j?.081:.104),.036];
   for(let i=0;i<22;i++)brace(s,at(-2.962+i*.269),at(-2.962+(i+1)*.269),.057,alloy,7)
  }
  const axis={x:s.x,z:s.z,s:s.s,c:s.c,base:s.base};
  world.userData.turnstiles=p=>{
   const {x,y,z}=Venues.local(axis,p);
   const close=Math.abs(z)<62&&Math.abs(x)<57&&y<33;
   for(let i=0;i<2;i++){
    const m=turns[i];m.visible=close;if(!close)continue;
    const q=i?1:-1;
    const t=Math.abs(x-1.754*q)<1.538&&y<3.3?clamp((1.58-z)/3.16,0,1):0;
    m.rotation.y=-A+(i?0:PI)+q*(t-.5)*tau/3+q*PI/3
   }
  };
  return true
 }
 function parking(k,s,cycles,x,z,count,a=0){
  const g=k.siteAt(s,x,z,a);
  const w=count*.781+.511,d=2.187;
  k.pavement(g,0,0,w+.09,d+.257,0x908e82,.079);
  for(let r of [-1,1])k.pavement(g,0,r*d*.5,w,.079,0xeee8d9,.097);
  k.shadow.add(g,0,0,w-.56,1.071,.33,.48);
  const colors=[0x49abcd,0xe4aa21,0x79c2ba,0x2f829c,0xadb7b2,0x556267];
  for(let j=0;j<count;j++){
   if(j%7===1)continue;
   const u=.781*(j-(count-1)/2),v=.071*Math.sin(.217+j*1.112),r=.923+.037*(j%3);
   const [X,Z]=g.pt(u,v);
   cycles.push([X,height(X,Z)+.119,Z,r,r,r,colors[(j+count)%colors.length],-g.angle-PI/2+.077*Math.cos(j+.313*x)]);
   addShape(rectangle(u,v,.532,1.746).map(t=>g.pt(...t)),height(X,Z)-.113,height(X,Z)+1.042)
  }
 }
 function fixtures(k,cycles){
  const s=k.site(x0,z0,A);
  const pad=(x,z,w,d,col,h=.057)=>{
   k.ink(s,x,z,w,d,'#bfbcae');k.pavement(s,x,z,w,d,col,h,1.711)
  };
  // Asphalt forecourt left and right of the pale central walk. Avoid
  // touching the running lane at the end of the bend on the south side.
  pad(-10.61,12.767,15.251,24.814,0x777c7c);
  pad(-14.313,29.162,7.91,8.693,0x797e80);
  pad(7.881,5.859,10.115,11.553,0x777e81);
  pad(3.933,17.272,2.988,10.633,0x7e8180);
  pad(0,1.417,6.342,3.423,0xb8b9b2,.091);
  pad(0,18.089,5.431,32.668,0xddd8c5,.069);
  for(let q of [-1,1]){
   const stop=q>0?20.47:31.66;
   pad(q*3.254,(stop+1.36)/2,.918,stop-1.36,0x9f8a59,.063);
   for(let side of [-1,1])pad(q*(3.239+.441*side),(stop+1.36)/2,.106,stop-1.36,0xd1ccc1,.156);
   for(let z of [3.45,14.921]){
    const x=q*3.504,y=k.y(s,x,z),h=7.373;
    s.post(x,y+h*.5,z,.081,h,0xcbcac3);
    s.post(x,y+.726,z,.112,1.453,0x174d94);
    s.box(x,y+.063,z,.377,.251,.386,metal);
    const [u,v]=s.pt(x,z);
    addShape(rectangle(x,z,.256,.253).map(t=>s.pt(...t)),height(u,v)-.1,height(u,v)+h);
    for(let i=0;i<10;i++)s.box(x-q*.134*i,y+6.688+i*.036,z,.151,.068,.083,alloy);
    for(let i=0;i<7;i++)s.box(x-q*.121*i,y+6.321+i*.083,z,.145,.047,.052,metal);
    s.box(x-q*1.59,y+7.048,z,.859,.152,.388,0x484e4e);
    s.box(x-q*1.602,y+6.968,z,.662,.043,.31,0xffefd3);
    k.strip(s,x-q*1.62,y+6.948,z,.614,.035,0xffe0a6,.267)
   }
  }
  for(let q of [-1,1]){
   const x=4.417*q,z=2.21,y=k.y(s,x,z);
   s.post(x,y+2.181,z,.081,4.538,0xb7c0bf);
   s.box(x,y+4.346,z,.845,.091,.12,white);
   for(let a of [-.261,.26]){
    s.box(x+a,y+4.457,z,.19,.162,.262,white);
    s.box(x+a,y+4.453,z+.144,.119,.098,.043,0x425052)
   }
  }
  for(let i=0;i<3;i++)parking(k,s,cycles,-6.067-i*4.472,12.618,21-i,-PI/2);
  parking(k,s,cycles,8.289,4.687,9);
  parking(k,s,cycles,7.316,8.048,7);
  const line=(x,z,X,Z)=>{
   const count=Math.ceil(Math.hypot(X-x,Z-z)/2.136),a=Math.atan2(Z-z,X-x),d=Math.hypot(X-x,Z-z)/count;
   const t=k.siteAt(s,x,z,a);
   for(let j=0;j<count;j++){
    const u=d*(j+.5),y=k.y(t,u,0);
    for(let w of [.237,1.465])t.box(u,y+w,0,d+.05,.072,.092,green);
    t.box(u,y+.167,0,d+.051,.361,.202,0x878980);
    for(let i=-5;i<=5;i++)t.box(u+i*d/11,y+.859,0,.042,1.3,.049,green);
    t.post(j*d,y+.854,0,.072,1.795,green);
    addShape(rectangle(u,0,d+.046,.146).map(p=>t.pt(...p)),t.base+y-.311,t.base+y+1.563)
   }
  };
  line(-12.29,0,-19.81,.372);line(-19.81,.372,-21.474,17.91);line(-21.474,17.91,-19.11,44);
  line(12.286,0,22.317,-.791);line(22.317,-.791,33.319,-2.114);
  for(let q of [-1,1]){
   for(let i=0;i<4;i++){
    k.garden.bed(s,q*(5.419+i*3.418),-1.876,3.288,1.56,.813,'hedge',[0x66813e,0x788b43])
   }
   s.box(q*8.04,.148,-1.126,8.547,.182,.157,0xbcbeb5)
  }
 }
 function shade(add){
  for(let [x,z,h]of [[867,-767.115,95],[876,-767.39,92],[883,-765.487,82],[887.82,-762.93,106],
    [890.1,-753.91,82],[904.817,-765.525,101],[905.614,-756.298,115],[906.406,-750.714,94],
    [907.133,-735.64,99],[905.69,-726.7,142],[905.796,-719.42,98],[889,-727.23,84],
    [890.153,-721.831,117],[891.651,-713.678,88],[891.865,-704.857,103],[851.26,-766.251,93],
    [913.187,-776.829,91],[912.68,-761.54,110],[913.792,-735.259,89],[913.293,-752.986,112]])add(x,z,h,1)
 }
 return {prepare,build,fixtures,cycleRow:parking,shade,angle:A}
})();
