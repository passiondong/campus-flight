'use strict';
// A winding stream east of the library. The original path network already
// crosses the channel on three short bridges (484, 486 and 488).
const SEUStream=(()=>{
 const galleryID=934913057,angle=-.044;
 const rim=[
  [-67.8,-174.16],[-62.68,-175.26],[-51.275,-172.773],[-38.194,-167.225],[-24.956,-160.968],
  [-14.918,-153.636],[-9.126,-145.491],[-7.115,-136.642],[-6.025,-132.47],[-4.361,-126.357],
  [-2.186,-121.56],[1.81,-116.936],[9.701,-111.749],[14.998,-109.266],[26.98,-105.502],
  [37.639,-101.707],[44.713,-97.177],[49.072,-91.192],[51.979,-84.288],[52.035,-78.62],
  [50.041,-71.183],[47.288,-62.644],[46.358,-57.128],[43.583,-49.866],[41.576,-46.165],
  [40.065,-42.24],[39.748,-37.875],[40.844,-31.535],[42.282,-27.314],[43.149,-17.544],
  [43.212,-7.06],[43.863,3.437],[44.391,12.229],[45.034,19.198],[44.767,23.846],
  [42.175,25.16],[39.482,23.541],[37.36,15.617],[34.094,7.305],[29.578,.314],
  [24.767,-4.32],[20.687,-10.427],[16.378,-15.946],[14.603,-21.76],[14.645,-27.886],
  [15.866,-33.715],[18.256,-39.468],[21.679,-44.681],[26.673,-48.28],[31.122,-50.598],
  [35.278,-54.489],[38.795,-61.874],[40.413,-70.326],[41.688,-76.149],[41.084,-80.476],
  [38.55,-85.031],[34.224,-89.113],[27.117,-94.419],[18.1,-99.938],[8.971,-105.044],
  [5.022,-107.051],[.481,-109.845],[-4.878,-113.404],[-9.368,-119.136],[-11.704,-125.268],
  [-12.877,-132.87],[-14.086,-140.719],[-18.034,-148.213],[-24.051,-154.386],[-34.754,-160.412],
  [-47.04,-165.883],[-59.543,-168.473],[-67.143,-169.416]
 ];
 function prepare(d,paths){
  const b=d.b.find(b=>b.id===galleryID);
  if(d.k!=='seu'||!b||b.stream)return;
  Object.assign(b,{n:'图书馆东侧水廊',alias:'中心湖区 东岸 灰砖长廊 漏窗',stream:true,h:4.086,
   sourceUrl:'https://zwc.seu.edu.cn/2018/1022/c60881a243520/pagem.htm',
   sourceLabel:'东南大学总务处 · 2018 中心湖区改造 · 廊柱间距和水面轮廓推定'});
  const area=rim.reduce((sum,[x,z],i)=>{const [u,v]=rim[(i+1)%rim.length];return sum+x*v-u*z},0);
  d.areas.push(['water',[rim],'',[],'图书馆东侧水系',Math.abs(area)/2]);
  for(const i of [83,483,485,487,499,500,501,502]){
   const road=d.roads[i];if(road?.[0]==='walk')paths.set(road[2],'seuStone')
  }
 }
 // The four short cycle bridges behind the library sit on the same
 // curved reach. Share end vertices with the existing lake and stream.
 function north(d,paths){
  if(d.k!=='seu'||d.roads[480]?.[2]?.[0]?.[0]!==-228.3||
   d.areas.some(a=>a[4]==='图书馆北侧水道'))return;
  const c=Math.cos(-.064),s=Math.sin(-.064);
  const at=([x,z])=>[-141.9+c*x-s*z,-76.6+s*x+c*z];
  const curve=[
   [-235.4,-163.8],[-235.4,-170.1],
   ...[[-83.56,-98.266],[-80.25,-98.62],[-76.924,-99.344],[-62.716,-104.305],
    [-48.296,-108.436],[-35.245,-111.196],[-20.446,-112.929],[-10.724,-113.621],
    [-2.186,-113.426],[6.051,-112.769],[20.113,-111.252],[34.61,-109.166],
    [47.327,-106.794],[61.52,-103.338],[71.962,-100.328],[75.873,-99.339]].map(at),
   rim[0],rim.at(-1),
   ...[[76.732,-94.297],[74.572,-94.87],[70.318,-95.426],[61.834,-97.936],
    [49.476,-100.867],[35.935,-103.379],[20.54,-106.039],[6.029,-107.334],
    [-2.312,-107.955],[-10.738,-108.276],[-20.354,-107.632],[-34.76,-105.947],
    [-47.136,-103.135],[-61.733,-99.115],[-75.29,-94.491],[-80.18,-92.994],[-84.225,-92.41]].map(at)
  ];
  const area=curve.reduce((a,[x,z],i)=>{const [u,v]=curve[(i+1)%curve.length];return a+x*v-z*u},0);
  d.areas.push(['water',[curve],'',[],'图书馆北侧水道',Math.abs(area)*.5]);
  // Keep both ends and both lateral connections. At the centre
  // pass in front of, rather than through, the rear pairs of piers.
  const lane=d.roads[453],p=lane[2];
  lane[2]=[p[0],d.roads[455][2].at(-1),at([-19.754,-56.432]),
   at([19.745,-56.41]),d.roads[454][2].at(-1),p.at(-1)];
  for(let i of [233,237,297,364,365,367,368,453,454,455,475,477,479,481])
   paths.set(d.roads[i][2],'seuStone');
  // A narrow walk skirts the lake below the west pavilion.
  const walk=[d.roads[233][2][2],...[
   [-125.683,-28.459],[-132.221,-25.182],[-136.457,-19.995],[-138.737,-14.12],
   [-139.337,-5.34],[-138.031,6.314],[-135.623,17.321],[-132.19,31.041],
   [-130.057,39.09],[-128.494,50.532],[-127.292,58.113],[-125.036,65.507],
   [-120.38,71.573],[-114.606,75.721],[-105.137,79.338],[-94.07,81.742],
   [-89.058,81.959]].map(at)];
  d.roads.push(['walk',2.185,walk,0,'','footway']);paths.set(walk,'seuJog')
 }
 function crossing(i){return D.k==='seu'&&(i===476||i===478||i===480||i===482||i===484||i===486||i===488||D.roads[i]?.[2]?.[0]?.[0]===888)}
 function rail(left,right,y,v){
  const [x,z]=left,[a,b]=right,dx=a-x,dz=b-z,L=Math.hypot(dx,dz);
  if(L<.001)return;
  const r=dz*.091/L,h=-dx*.091/L;
  addShape([[x+r,z+h],[x-r,z-h],[a-r,b-h],[a+r,b+h]],Math.min(y,v)-.382,Math.max(y,v)+1.17)
 }
 const stone=0xd0d0c7,pale=0xe0e0d7,slab=0xb2b4ae,ash=0x949899,joint=0x727a80;
 function pier(g,x,z,end=false){
  const w=end?.692:.527,d=end?.642:.542;
  g.box(x,1.925,z,w,3.605,d,ash);
  g.box(x,.184,z,w+.127,.48,d+.128,stone);
  g.box(x,3.267,z,w+.13,.153,d+.13,stone);
  g.box(x,3.399,z,w+.232,.119,d+.23,pale);
  for(let j=0;j<22;j++){
   const y=.482+j*.128;
   g.box(x,y,z,w+.016,.018,d+.016,joint);
   if(j%2)g.box(x,y-.061,z,d*.032,.115,w+.014,joint)
  }
 }
 function beam(g,x,z,w,d){
  g.box(x,3.512,z,w,.388,d,slab);
  g.box(x,3.692,z,w+.061,.153,d+.057,stone)
 }
 function low(g,x,z,w,d){
  g.box(x,.277,z,w,.468,d,ash);
  g.box(x,.541,z,w+.1,.119,d+.094,pale);
  recordPrism(g,rectangle(x,z,w,d),-.158,.583)
 }
 // Real holes with front/rear faces and a shaded inner reveal. The two
 // perforated courses are deliberately see-through, even very close up.
 function lattice(g,X,z0,z1){
  const s=setAxis(g,X,0,-PI/2),w=z1-z0,x=-(z1+z0)/2,thick=.286;
  const n=5,dx=(w-.626)/n,row=.855;
  for(let q of [-1,1])s.box(x+q*(w/2-.156),2.083,0,.313,1.754,.287,pale);
  const quad=(p,q,r,t,c)=>s.tops.quad(s.v(...p),s.v(...q),s.v(...r),s.v(...t),c,1,1,s.i);
  s.box(x,.68,0,w-.329,1.257,.393,stone);
  s.box(x,1.21,0,w,.134,.559,pale);
  s.box(x,3.114,0,w,.413,.422,stone);
  s.box(x,2.957,0,w,.125,.517,pale);
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){
   const u=x-w*.5+.313+(i+.5)*dx,y=1.235+row*(.5+j);
   const point=(a,r,h)=>{
    const c=Math.cos(a),s=Math.sin(a);
    return r?[u+c*r,y+s*r,h]:[u+dx*.5*c/Math.max(Math.abs(c),Math.abs(s)),y+row*.5*s/Math.max(Math.abs(c),Math.abs(s)),h]
   };
   for(let k=0;k<16;k++){
    const a=tau*k/16,b=tau*(k+1)/16;
    for(let q of [-1,1]){
     const d=q*thick/2;
     quad(point(a,.327,d),point(b,.327,d),point(b,0,d),point(a,0,d),pale);
     quad(point(a,.327,d),point(b,.327,d),point(b,.301,d*.745),point(a,.301,d*.745),0xbdbfb8)
    }
    quad(point(a,.301,.11),point(b,.301,.11),point(b,.301,-.11),point(a,.301,-.11),ash)
   }
  }
  recordPrism(s,rectangle(x,0,w,.416),-.192,3.442)
 }
 function gallery(s){
  const floor=(x,z,w,d)=>{
   deckSlab(s,x,z,w,d,.072,.545,0xbdbdb5);
   const n=Math.ceil(w/.884),m=Math.ceil(d/.902);
   for(let j=0;j<=m;j++)s.box(x,.096,z+d*(j/m-.5),w,.011,.017,ash);
   for(let j=0;j<=n;j++)s.box(x+w*(j/n-.5),.096,z,.016,.011,d,ash)
  };
  const roof=(x,z,w,d)=>{
   s.box(x,3.834,z,w,.38,d,slab);
   s.box(x,3.936,z,w+.108,.237,d+.107,0xd1d2cd);
   s.box(x,4.065,z,w+.16,.083,d+.152,0xa1a7a6)
  };
  floor(-.722,13.865,4.961,23.63);
  roof(-.722,13.845,4.935,23.642);
  // View towards the library across the pond on the open west side.
  const z=[2.373,7.206,11.93,15.671,20.377,25.215];
  for(let i=0;i<z.length;i++){
   for(let x of [-2.748,1.278])pier(s,x,z[i],i===0||i===z.length-1);
   beam(s,-.721,z[i],4.577,.446);
   if(!i)continue;
   low(s,-2.748,(z[i]+z[i-1])/2,.433,z[i]-z[i-1]);
   // Align the side entrance with the original curving path 502.
   if(i!==3)lattice(s,1.218,z[i-1],z[i])
  }
  for(let n of [0,1]){
   const a=n?15.671:2.373,b=n?25.215:11.93;
   for(let i=0;i<8;i++){
    const z=lerp(a,b,(i+.5)/8);
    s.box(1.416,.677,z,.014,1.046,.018,0xbcbdb4)
   }
  }
  for(let x of [-2.748,1.278])beam(s,x,13.746,.536,23.623);
  low(s,-.743,25.212,4.015,.41);
  // The north end turns twice and has an open square courtyard.
  for(const p of [[-1.521,-11.382,19.494,4.554],[-.564,-7.216,17.573,3.785],
    [-.668,-1.557,4.918,7.734],[5.978,-1.527,4.542,7.752], [3.221,.137,3.15,4.526]]){
   floor(...p);roof(...p)
  }
  for(let z of [-13.268,-9.274,-5.721]){
   const xs=z< -9?[-10.877,-6.24,-2.746,3.187,7.725]:[-8.82,-2.746,1.298,4.201,7.725];
   for(let x of xs)pier(s,x,z,z===-13.268);
   beam(s,(xs[0]+7.725)/2,z,8.064-xs[0],.451);
   if(z===-13.268){
    low(s,-1.682,z,18.278,.414);
    for(let x of xs)beam(s,x,-11.237,.478,4.127)
   }
  }
  for(let x of [-2.746,1.283,4.192,7.715]){
   beam(s,x,-1.794,.493,8.698);
   if(x>3)pier(s,x,2.36)
  }
  for(let x of [-2.746,1.283,4.192])pier(s,x,-2.462);
  // The east path 501 meets the north return between two pillars.
  low(s,-2.746,-1.66,.41,7.961);
  low(s,-5.748,-5.721,6.103,.478);
  low(s,-8.835,-7.34,.464,3.977);
  low(s,7.726,-1.605,.417,8.063);
  low(s,4.499,2.352,6.535,.446);
  for(let x of [-10.868,7.724])beam(s,x,-11.172,.448,4.341);
  beam(s,4.527,2.352,6.843,.481);
  // Recessed courtyard, frame and grating on the short wing.
  const e=setAxis(s,7.71,-.774,-PI/2);
  e.box(0,.913,0,4.132,1.514,.383,stone);
  e.box(0,3.017,0,4.132,.677,.393,stone);
  for(let q of [-1,1]){
   e.box(q*1.654,2.059,0,.796,1.747,.398,stone);
   e.box(q*1.288,2.151,0,.112,1.174,.549,pale);
   e.box(0,2.17+q*.58,0,2.681,.136,.548,pale)
  }
  for(let i=-3;i<=3;i++)e.box(.312*i,2.162,0,.051,1.119,.126,joint);
  return true
 }
 function shade(add){
  // Stored separately from the random roadside trees so this planting does
  // not perturb pedestrians or vehicle traffic elsewhere on the campus.
  for(let [x,z,h]of [[-60.681,-163.25,81],[-46.357,-175.133,99],[-35.852,-168.91,85],
    [-17.22,-144.147,77],[-3.491,-139.531,87],[-9.185,-112.014,96],[1.248,-101.11,72],
    [19.714,-95.929,78],[28.327,-89.331,90],[49.758,-94.284,83],[35.992,-75.96,74],
    [53.357,-68.599,97],[51.517,-62.721,75],[49.64,-49.289,75],[31.644,-57.339,86],
    [11.429,-29.727,94],[10.529,-16.638,79],[52.241,3.643,77],[45.294,-17.561,103],
    [46.371,-4.487,86],[63.143,-16.538,91],[69.199,-7.815,79],[66.133,-26.274,83],
    [23.602,4.232,67],[51.84,18.741,78],[64.768,12.218,74],[32.24,17.582,83],
    [-16.381,-79.82,77],[-9.81,-66.218,81],[-4.916,-67.541,69],[1.671,-71.776,89],
    [-9.68,-83.816,74],[-5.88,-78.944,97],[5.019,-63.626,77],[7.748,-69.457,68]])add(x,z,h,1)
 }
 // Short, uneven bands on the northern stream. Sample both banks
 // separately and keep the landing clear on all four bridges.
 function bankGarden(k){
  const water=D.areas.find(a=>a[4]==='图书馆北侧水道');
  if(!water)return;
  const ring=water[1][0],inks=[0x819d52,0x708e40,0x659443,0x6e8b37,0x8f9a47];
  for(const [start,end]of [[3,16],[21,35]]){
   for(let i=start;i<end;i++){
    const [x,z]=ring[i],[u,v]=ring[i+1],d=Math.hypot(x-u,z-v),a=Math.atan2(v-z,u-x);
    const s=k.site(x,z,a);
    for(let j=0;j<d/1.729;j++){
     const m=103*i+17*j,b=1.729*j+.498+.141*Math.sin(m*13);
     const [X,Z]=s.pt(b,-.14);
     if(b>d||m%13<4||[-228.041,-159.747,-142.906,-73.732].some(t=>Math.abs(X-t)<3.247))continue;
     const t=1.215+.337*Math.sin(2*m),h=.328+.158*Math.sin(m*3.717);
     k.garden.bed(s,b,-.141,t,.541+(m%5)*.078,h,'sedge',inks);
     if(m%8===2||m%7<2){
      k.garden.bed(s,b-.149,.173,.991,.708,h+.184,'sedge',inks);
      k.garden.bed(s,b+.152,-.414,.838,.541,h*.66,'sedge',inks)
     }
    }
   }
  }
 }
 function planting(k){
  bankGarden(k);SEURim.planting(k);
  const s=k.site(54.4,-25.2,angle);
  k.garden.bed(s,2.946,-3.728,1.654,2.387,.579,'sedge',[0x507d39,0x587441]);
  for(let z of [7.059,21.612])k.garden.bed(s,2.001,z,.558,7.654,.356,'sedge',[0x718a43,0x657e40]);
  // A narrower band of square pavers along the left edge of the walk.
  const path=segments(D.roads[502][2]);
  for(let d=0;d<path.length-.24;d+=.252){
   const [x,z]=path.at(d,.878),[u,v]=path.at(d+.245,.878);
   const t=k.site((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x));
   for(let j=-1;j<=1;j++){
    const y=k.y(t,0,j*.221);
    t.box(0,y+.033,j*.221,.238,.046,.207,(Math.round(d*4)+j)%2?0x989891:0xa6a8a0)
   }
  }
  // Broken groups of rushes on the gently curved edge leave sight lines
  // between the stone seating and the library.
  for(let i=0;i<rim.length;i++){
   const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length],L=Math.hypot(x-u,z-v);
   if(i%4===0||z< -161||i>24&&i<31||[5,6,7,11,12,21,22,51,52,59,60,65,66].includes(i))continue;
   const a=Math.atan2(v-z,u-x),t=k.site((x+u)/2,(z+v)/2,a);
   k.garden.bed(t,0,-.284,L*.62,.682+i%3*.215,.341+.104*(i%3),'sedge',[0x668143,0x959e5b,0x547340])
  }
 }
 return {prepare,north,gallery,crossing,rail,shade,planting,angle}
})();
