'use strict';
// SuYuan, Shuanglong, Jiyin. The two edges of each road are already
// separate directed links. Use their actual separation to fit the median.
// No hidden changes to the driving graph, bus or overpass link numbers.
const SEUAvenues=(()=>{
 const plans=new WeakMap();
 const north=[3,162,169,172,173,178,427,428,429,430,563,564,565,567,569,570];
 const west=[174,461,8,175],east=[32,426,177,2,491,492,493,494];
 const nodes=[
  // x,z,azimuth, x and z half-spans, half crossing width at each arm
  ['east',949.912,-11.174,-.03514,19.61,14.781,14.3,6.921],
  ['west',-904.283,102.675,-.08922,22.52,21.136,17.38,9.796],
  ['southwest',-742.422,818.893,-.13318,23.96,15.379,17.984,8.211],
  ['southeast',956.36,655.398,-.0229,23.028,17.829,14.16,8.074],
  ['northeast',927.158,-838.803,-.0828,23.87,34.615,16.607,26.977],
  ['northwest',-960.311,-675.179,-.0793,23.196,34.688,17.158,25.693],
  ['north',229,-756.5,-.0878,17.567,12.884,15.295,4.817],
  ['wenxin',218.9,-794.6,-.0832,17.271,12.531,15.278,4.825],
  ['cross',-192.8,-723.987,-.0874,21.627,11.829,16.512,4.595],
  ['zhuan',-212.4,-761,-.0874,21.842,11.816,17.674,4.878]
 ].map(([key,x,z,a,u,v,r,t])=>({key,x,z,a,u,v,r,t,c:Math.cos(a),s:Math.sin(a)}));
 const inBox=(p,x,z,b)=>Math.abs((x-p.x)*p.c+(z-p.z)*p.s)<p.u+b&&Math.abs((z-p.z)*p.c-(x-p.x)*p.s)<p.v+b;
 const links=[[223.09,-775.55,31.834,30.821,-.25162],[-202.502,-742.529,33.197,34.218,-.498]]
  .map(([x,z,w,h,a])=>({x,z,w,h,a,u:w*.5,v:h*.5,c:Math.cos(a),s:Math.sin(a)}));
 function apron(x,z,b=0){
  return D.k==='seu'&&plans.has(D)&&(
   SEUApproach.apron(x,z,b)||nodes.some(p=>Math.abs(x-p.x)<40+b&&Math.abs(z-p.z)<43+b&&inBox(p,x,z,b))||
   z< -711&&z> -807&&links.some(p=>inBox(p,x,z,b)))
 }
 function prepare(d,info){
  if(d.k!=='seu'||plans.has(d)||d.roads[32]?.[4]!=='双龙大道'||d.roads[174]?.[4]!=='苏源大道')return;
  // At these crossings the original short links crossed a mapped
  // stream. Street photos and the aerial plan show one level apron
  // spanning the canal, not two parallel guard rails across the road.
  const edges=[],decks=[];
  for(const i of [466,490,492,494])if(d.roads[i][3]===1)d.roads[i][3]=0;
  for(const id of SEUApproach.decks){
   const entry=d.roads[id];if(!entry||entry[3]!==1)continue;
   const [[x,z],[a,b]]=entry[2],l=Math.hypot(a-x,b-z);
   const p={i:id,x,z,l,c:(a-x)/l,s:(b-z)/l,r:entry[1]*.5,mode:info.get(entry[2]).asphalt};
   decks.push(p);edges.push(p)
  }
  for(const id of [...SEUApproach.sy,...SEUApproach.sl]){
   const a=d.roads[id];if(!a||a[3])continue;
   for(let j=1;j<a[2].length;j++){
    const [x,z]=a[2][j-1],[u,v]=a[2][j],l=Math.hypot(u-x,v-z);
    if(l>.1)edges.push({i:id,x,z,l,c:(u-x)/l,s:(v-z)/l,r:a[1]*.5})
   }
  }
  for(const indices of [north,west,east])for(const i of indices){
   const road=d.roads[i];if(road?.[0]!=='road')continue;
   const [,,ps,flag,name]=road;
   const width=indices===north?8.236:indices===west?12.704:11.649;
   road[1]=width;
   const asphalt=indices===north?'seuDivided':indices===west?'seuWide':'seuSix';
   if(!flag)info.set(ps,{i,city:true,one:1,name,asphalt});
   for(let j=1;j<ps.length;j++){
    const [x,z]=ps[j-1],[u,v]=ps[j],l=Math.hypot(u-x,v-z);
    if(l<.01)continue;
    const e={i,x,z,l,c:(u-x)/l,s:(v-z)/l,r:width*.5};
    edges.push(e);
    if(i===428||i===429)decks.push(e)
   }
  }
  // Offset each original stop to its boarding side. Most of the
  // stop symbols are map labels on the verge. Three fell in a lane.
  // [source x,z,road ID, platform x,z,heading]. The local -Z axis
  // faces traffic. Widths and short platforms are estimates.
  const platforms=new Map();
  for(const [x,z,id,u,v,a] of [
   [970.4,557.1,426,972.182,557.084,-1.579698], // 东南大学路
   [936.4,537.1,32,938.248,537.082,1.560816], // 东南大学路
   [963.1,-107.6,426,964.759,-107.641,-1.595475], // 东大东门
   [929,-141,32,929.141,-141.004,1.542942], // 东大东门
   [929.4,-979.5,2,941.976,-979.827,-1.596778], // 双龙大道吉印大道
   [893.6,-969.6,177,905.788,-969.744,1.558961], // 双龙大道吉印大道
   [106.7,-738.1,3,106.554,-739.987,-0.077299], // 东大北门
   [-744.8,-724.7,427,-744.524,-721.429,3.057375], // 吉印大道
   [664.9,-841.5,565,664.845,-842.201,3.062798], // 同仁医院
   [-1159.6,-684.9,176,-1160.144,-690.49,3.0445], // 长安马自达汽车公司南
   [187,-933.8,566,192.941,-935.239,-1.808393], // 同仁客运站 · 南师附中江宁分校
   [189.2,-862.9,574,193.945,-864.05,1.33296], // 同仁客运站 · 南师附中江宁分校
   [682.1,-781.8,567,681.587,-789.055,-0.070573], // 同仁医院
   [1121.8,-819.8,169,1121.256,-826.374,-0.082427], // 殷华街南
   [-703.9,-669.9,430,-703.919,-670.108,-0.090182], // 吉印大道
   [29.7,-790,178,29.929,-787.04,3.064543], // 东大北门
   [246.7,1976.5,623,246.703,1975.841,-3.136291], // 秣周东路·苏源大道(招呼站)
   [823.3,1983.1,623,823.323,1980.876,-3.131384] // 秣周东路·双龙大道
  ]){
   const pt=d.markers.find(p=>p[0]==='bus'&&Math.hypot(p[1]-x,p[2]-z)<.15);
   if(!pt||d.roads[id]?.[0]!=='road')continue;
   const pole=pt[3].includes('招呼站');
   pt[1]=u;pt[2]=v;
   platforms.set(pt,{x:u,z:v,a,id,c:Math.cos(a),s:Math.sin(a),pole})
  }
  plans.set(d,{edges,decks,platforms,stops:d.markers.filter(m=>m[0]==='bus')});
 }
 function nearStop(x,z,m=0){
  if(D.k!=='seu')return false;
  const city=plans.get(D);if(!city)return false;
  for(const p of city.platforms.values()){
   const u=x-p.x,v=z-p.z;
   if(Math.abs(u)>6+m||Math.abs(v)>6+m)continue;
   if(Math.abs(u*p.c+v*p.s)<(p.pole?1.189:4.722)+m&&Math.abs(v*p.c-u*p.s)<(p.pole?.78:1.853)+m)return true
  }
  return false
 }
 // Nanjing Transport, July 2023. Use the city example for construction
 // details only. No advertisements, routes or live timetable are implied.
 // Keep a clear strip between the seats and the kerb; the narrow flag stop
 // at Suyuan is just a panel and two posts.
 function direction(data,marker){
  const p=plans.get(data)?.platforms.get(marker);
  return p?(Math.abs(p.c)>Math.abs(p.s)?p.c>0?'东行':'西行':p.s>0?'南行':'北行'):''
 }
 function platform(f,marker){
  const p=plans.get(D)?.platforms.get(marker);if(!p)return false;
  const {x,z,a,pole}=p,base=height(x,z)+.157,frame=0x41464a,slate=0x30363c,stone=0xbfbdb2;
  const s=new Site({x,z,h:0,y:base},-1,null,null,f,a);
  function solid(u,v,w,d,lo,hi){
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,n])=>s.pt(u+w*m/2,v+d*n/2));
   addShape(corners,base+lo,base+hi)
  }
  if(pole){
   s.box(0,-.145,0,2.714,.31,1.054,stone);
   for(const side of [-1,1])s.post(side*.611,1.159,0,.061,2.968,frame);
   s.box(0,1.474,0,1.22,1.462,.133,slate);
   s.box(0,2.407,0,2.342,.439,.143,slate);
   for(const side of [-1,1]){
    s.box(0,1.474,.073*side,1.112,1.377,.021,0xe8e7dc);
    s.box(0,2.046,.088*side,1.084,.185,.019,0x396393);
    for(let j=0;j<5;j++)s.box(0,1.818-.199*j,.089*side,.957,.071,.02,0x597992)
   }
   solid(0,0,1.346,.153,-.127,2.618);
   queueStreetSign(x,z,-a,marker[3],true,base+2.408);
   Object.assign(streetPlates.at(-1),{width:2.328,compact:true,city:true});
   return true
  }
  // Follow the ground across the boarding strip. Leave the outermost
  // strip of the city paving visible, including the tactile guides.
  for(let j=-4;j<=4;j++){
   const u=j*.986,[X,Z]=s.pt(u,-.473),q=height(X,Z)-base;
   s.box(u,q+.006,-.473,.987,.318,2.779,j%2?0xbab8ad:0xbdbbb0);
   s.box(u,q+.169, .925,.987,.089,.14,0x93928b)
  }
  s.box(0,3.071,-.457,7.97,.117,2.016,frame);
  s.box(0,3.159,-.457,8.019,.061,2.045,0x828687);
  for(let j=-13;j<=13;j++)s.box(j*.288,3.001,-.457,.063,.067,1.957,0x66564b);
  for(const u of [-3.476,-.699,.699,3.476]){
   s.post(u,1.349,0,.093,3.291,slate);
   for(const H of [.214,2.653])s.post(u,H,0,.119,.081,0x878c8d);
   s.post(u,.033,0,.134,.357,frame);
   s.box(u,2.943,-.441,.113,.131,1.919,slate)
  }
  for(let j=-1;j<=1;j++){
   const w=j?2.694:1.198,u=2.074*j;
   s.box(u,1.526,0,w,1.779,.164,frame);
   for(const side of [-1,1]){
    s.box(u,1.536,.091*side,w-.121,1.513,.02,j?0x91abb3:0xd6dbcf);
    s.box(u,2.163,.108*side,w-.129,.191,.016,j?0xb3c6c7:0x286396);
    if(!j)for(let t=0;t<5;t++)s.box(0,1.918-.211*t,.108*side,.85,.062,.016,0x748b96)
   }
   if(j){
    for(const m of [-1,1])s.box(u+m*.79,.18,-.617,.113,.56,.391,frame);
    s.box(u,.431,-.617,1.695,.085,.398,slate);
    for(let k=-1;k<=1;k++)s.box(u,.485,-.617+.12*k,1.617,.045,.105,0xb08455);
    solid(u,-.609,1.708,.405,-.207,.511)
   }
  }
  solid(0,0,7.112,.229,-.217,2.926);
  solid(0,-.457,7.97,2.016,2.926,3.197);
  s.box(0,2.669,0,5.015,.57,.262,slate);
  queueStreetSign(x,z,-a,marker[3],true,base+2.666);
  streetPlates.at(-1).city=true;
  return true
 }
 function onRoad(x,z,margin){
  const a=plans.get(D);if(!a)return false;
  for(const p of a.edges){
   const u=x-p.x,v=z-p.z,l=Math.max(0,Math.min(p.l,u*p.c+v*p.s));
   const dx=u-p.c*l,dz=v-p.s*l;
   // The outside edge carries the pavement, the inside edge does not.
   const r=p.r+(dx*p.s-dz*p.c>0?.398:margin);
   if(dx*dx+dz*dz<r*r)return true
  }
  return false
 }
 function setback(x,z){
  return D.k==='seu'&&(SEUApproach.clear(x,z)||nearStop(x,z,1.26)||(x>823||x< -713||z< -628||z>835)&&(apron(x,z,4.91)||onRoad(x,z,2.867)))
 }
 function gap(x,z){
  if(apron(x,z,1.492))return true;
  // Breaks across the planted strips are visible between the big
  // junctions: a small crossing north of West Gate and the bus stops.
  if(x< -856&&Math.abs(z+280.1)<6.25||x< -862&&Math.abs(z-169.7)<5.91)return true;
  if(x>912&&Math.abs(z-207.6)<5.329)return true;
  return false
 }
 function reserve(x,z){
  if(D.k!=='seu'||!plans.has(D))return false;
  if(apron(x,z,4.375)||nearStop(x,z,.237))return true;
  if(z< -691&&(Math.abs(x+202)<27||Math.abs(x-224)<27))return true;
  if(Math.abs(z+760)<30&&Math.abs(x)<7||Math.abs(z+817)<30&&Math.abs(x-647)<6)return true;
  return SEUApproach.reserve(x,z)||SEUMetro.clear(x,z)||Math.abs(x-238)<24&&z> -805&&z< -731||
   Math.abs(x-908)<8&&Math.abs(z+745)<11||Math.abs(x+96)<16&&z>713&&z<752
 }
 // Split the median on both banks of every crosswalk. Trace each
 // boundary at the same z, allowing the width to vary around the bend.
 function span(i,z){
  const [,,ps]=D.roads[i];
  for(let j=1;j<ps.length;j++){
   const [x,a]=ps[j-1],[u,b]=ps[j],t=(z-a)/(b-a);
   if(t>=0&&t<=1)return [lerp(x,u,t),D.roads[i][1]*.5*Math.hypot((u-x)/(b-a),1)]
  }
 }
 function crossSection(a,b,z){
  const p=span(a,z),q=span(b,z);
  if(!p||!q)return;
  const u=p[0]+p[1],v=q[0]-q[1],x=(u+v)*.5,w=(v-u)*.5;
  if(w<.812||w>7.454||gap(x,z)||motorRoad(x,z,null,.519))return;
  return {x,z,w}
 }
 const medians=[[177,2,-1134.11,-866.43],[32,426,-831.327,783.003],
  [174,461,-651.046,902.41],[8,175,-839.133,-656.1],...SEUApproach.bands];
 function median(b){
  if(!plans.has(D))return;
  const ground=[0x607542,0x637840,0x61763f,0x60753d,0x697e47],pale=0xd3d0c1;
  function build(p,k,blend){
   const {x,z,w}=p,r=Math.max(.19,w-(1-blend)*.37*w),e=r-.207;
   const H=.168+(.327+.048*Math.sin(k*2.47))*blend;
   const at=(u,h)=>[x+u,height(x+u,z)+h,z];
   const y=e*.714;
   return [at(-r,.011),at(-r,.203),at(-e,.203),at(-e,.148),at(-y,.158),at(-y+.13,H),
    at(0,H+.059*blend),at(y-.13,H),at(y,.16),at(e,.156),at(e,.203),at(r,.203),at(r,.011)]
  }
  function cap(p){
   for(let j=0;j<6;j++)b.quad(p[j],p[j+1],p[11-j],p[12-j],j<3?pale:0x536c36)
  }
  for(const [a,c,t,u]of medians){
   const n=Math.ceil((u-t)/1.91);
   const row=k=>k<0||k>n?null:crossSection(a,c,lerp(t,u,k/n));
   let prev;
   for(let j=0;j<=n;j++){
    const p=row(j);
    if(!p){if(prev)cap(prev);prev=null;continue}
    const level=!row(j-1)||!row(j+1)?0:!row(j-2)||!row(j+2)? .72:1;
    const curr=build(p,j,level);
    if(prev){
     for(let k=0;k<12;k++){
      const col=k===1||k===10?pale:k<3||k>=9?0x969891:
       k===3||k===8?0x657c45:k===4||k===7?0x455c32:ground[j%5];
      b.quad(prev[k],curr[k],curr[k+1],prev[k+1],col)
     }
    }else cap(curr);
    prev=curr
   }
   if(prev)cap(prev)
  }
 }

 // The central planting is not a wall. Keep breaks at the stop
 // bars, crossings and bridgeheads. Place trees only on spare soil.
 function shade(add){
  const scene=plans.get(D);if(!scene)return;
  const placed=[];
  function tree(x,z,size){
   if(reserve(x,z)||apron(x,z,8.462)||onRoad(x,z,2.982)||motorRoad(x,z,null,1.482)||SEUMetro.clear(x,z)||SEURim.contains(x,z))return;
   if(placed.some(([a,b])=>(a-x)**2+(b-z)**2<18.4))return;
   if(scene.stops.some(([,a,b])=>(a-x)**2+(b-z)**2<49.81))return;
   if(Math.abs(x+545)<39&&z< -666||Math.abs(x+199)<23&&z< -698)return;
   if(D.b.some(b=>Math.abs(x-b.x)<100&&Math.abs(z-b.z)<93&&inside(x,z,b.p)))return;
   placed.push([x,z]);add(x,z,size,1)
  }
  for(const [a,c,t,u]of medians){
   if(t>782)continue;
   const l=a===32||a===177?8.041:10.741;
   for(let z=t+3.713,k=0;z<u;z+=l,k++){
    const p=crossSection(a,c,z);
    if(!p||p.w<1.7||Math.abs(z+742)<8.098||Math.abs(z+283)<18)continue;
    if((a===174||a===8)&&((z> -461&&z< -358)||z>191&&z<435))continue;
    tree(p.x,z,47+3*((k*23)%7))
   }
  }
  for(const {i,x,z,c,s,l,r}of scene.edges){
   if(Math.abs(x)>1110||z>877&&c*c>.82||l<26)continue;
   const horizontal=north.includes(i);
   for(let j=4.736,k=0;j<l-4;j+=horizontal?10.413:9.384,k++){
    const u=x+c*j,v=z+s*j;
    if(v>822||v< -1095)continue;
    if(i===461&&v<224&&v> -131||i===32&&v> -795&&v< -727)continue;
    const size=(horizontal?72:64)+((k*13+i)%19);
    const m=r+(horizontal?5.013:4.924)+.518*Math.sin(j*2.351);
    tree(u-s*m,v+c*m,size);
    if(horizontal&&Math.abs(u+548)>41&&Math.abs(u-226)>18){
     const off=r+4.718+.698*Math.sin(u*.339);
     tree(u+s*off,v-c*off,size+4)
    }
   }
  }
 }
 // Twin decks across the neck of the lake. Keep the outside tactile
 // walk continuous with the adjoining urban section, with railings on
 // the water side and a separate edge beam at the inside of each road.
 const crown=(p,d)=>.057+.793*Math.sin(Math.PI*d/p.l)**2;
 const at=(p,d,o,h=0)=>{
  const x=p.x+p.c*d-p.s*o,z=p.z+p.s*d+p.c*o;
  return [x,height(x,z)+crown(p,d)+h,z]
 };
 function grade(x,z,foot=false){
  if(!((x>= -578&&x<= -506&&z>= -744&&z<= -679)||
    (z>1448&&z<1604&&(x>921&&x<1019||x> -494&&x< -421))))return null;
  const scene=plans.get(D);if(!scene)return null;
  for(const p of scene.decks){
   const u=x-p.x,v=z-p.z,d=u*p.c+v*p.s,k=v*p.c-u*p.s;
   if(d<0||d>p.l||k< -p.r-.272||k>p.r+2.772)continue;
   return height(x,z)+crown(p,d)+(foot&&k>p.r?.103:0)
  }
  return null
 }
 function deckPaint(mk){
  for(const p of plans.get(D).decks){
   const n=Math.ceil(p.l/1.124);
   for(let j=0;j<n;j++){
    const a=p.l*j/n,b=p.l*(j+1)/n;
    const strip=(g,u,v,rise)=>{
     const U=at(p,a,u,rise),V=at(p,a,v,rise),A=at(p,b,u,rise),B=at(p,b,v,rise);
     g.tri(U,V,B,0xffffff,[0,a/6,1,a/6,1,b/6]);
     g.tri(U,B,A,0xffffff,[0,a/6,1,b/6,0,b/6])
    };
    strip(mk(p.mode||'seuDivided'),-p.r,p.r,0);
    strip(mk('seuCityWalk'),p.r,p.r+2.663,.103)
   }
  }
 }
 // Long outreach arm and slim head. Hardware proportions use the
 // nearest documented poles at the NE footbridge as a visual guide.
 function lamp(f,g,x,z,angle,side,ps){
  if(!SEUWays.road(ps)?.city)return false;
  const y=height(x,z),a=-angle+(side<0?Math.PI:0),s=new Site({x,z,y,h:0},-1,null,g,f,a);
  const grey=0xb5c0c2,dark=0x62727b;
  s.post(0,4.913,0,.107,10.175,grey);
  s.post(0,.64,0,.161,1.562,dark);
  s.post(0,1.41,0,.186,.127,grey);
  s.box(0,.172,0,.451,.452,.456,0x969997);
  brace(s,[0,9.433,0],[0,10.063,-3.62],.073,grey,5);
  brace(s,[0,8.827,0],[0,9.892,-2.643],.047,grey,5);
  s.box(0,10.106,-3.894,.431,.163,1.233,dark);
  s.box(0,10.018,-3.895,.369,.052,1.115,0xfff0cb);
  const [u,v]=s.pt(0,-3.895);
  outreachLamp(x,z,u,y+9.977,v);
  return true
 }
 function structure(f,g,index){
  if(D.k!=='seu'||index!==428&&index!==429&&!SEUApproach.decks.includes(index))return false;
  const p=plans.get(D)?.decks.find(p=>p.i===index);if(!p)return false;
  const n=Math.ceil(p.l/1.798),w=p.r,v=w+2.663,a=-Math.atan2(p.s,p.c);
  for(let j=0;j<n;j++){
   const d=p.l*j/n,t=p.l*(j+1)/n;
   const bar=(x,z,y,h,col)=>{
    const q=(u,k)=>at(p,d,u,k),r=(u,k)=>at(p,t,u,k);
    g.quad(q(x,y),q(x,h),r(x,h),r(x,y),col);
    g.quad(q(z,y),r(z,y),r(z,h),q(z,h),col);
    g.quad(q(x,h),q(z,h),r(z,h),r(x,h),col);
    g.quad(q(x,y),r(x,y),r(z,y),q(z,y),col)
   };
   bar(-w-.375,v+.213,-.609,-.047,0x8c8b86);
   bar(w-.027,w+.167,-.094,.109,0xd4d0c2);
   for(const q of [-1,1]){
    const h=q>0?.103:0,m=q>0?v-.038:-w-.154;
    bar(m-.163,m+.163,-.134,h+.294,0xb6b6af);
    bar(m-.07,m+.07,h+.415,h+.491,0xabb3b1);
    bar(m-.079,m+.079,h+.974,h+1.112,0xe0e0d9);
    for(let i=0;i<6+(j===n-1?1:0);i++){
     const [x,y,z]=at(p,lerp(d,t,i/6),m,h+.656),r=i%6?.043:.094;
     f.box(x,y,z,r,.846,r*1.224,i%6?0xaab7b8:0x828d8e,a)
    }
    const poly=[at(p,d,m-.156),at(p,d,m+.156),at(p,t,m+.156),at(p,t,m-.156)];
    addShape(poly.map(([x,,z])=>[x,z]),Math.min(poly[0][1],poly[2][1])-.142,Math.max(poly[0][1],poly[2][1])+1.156+h)
   }
   if(j%9===6){
    const [x,y,z]=at(p,d,1.11);
    f.box(x,y-.69,z,1.66,.421,p.mode?2*w+1.912:10.912,0x9d9a92,a);
    for(const k of p.mode?[1.11-w*.821,1.11+w*.821]:[-2.62,4.759]){
     const [x,y,z]=at(p,d,k);
     f.post(x,y-1.589,z,.573,2.344,0x9d9e98)
    }
   }
  }
  return true
 }
 function paint(buf){
  if(!plans.has(D))return;
  const white=0xe5e1cf;
  // Short narrow zebras on either side of the two pedestrian bridges.
  for(const [x,z,c]of [[-.862,-760.94,.105],[647.151,-817.45,.081]]){
   const north=x<1?-16.701:-16.256;
   for(const k of [north,x<1?22.914:24.012]){
    for(let j=-5;j<=5;j++){
     const p=k+j*.761;
     groundPatch(buf,x+c*p,z+p,3.143,.359,-Math.atan(c),.144,white)
    }
    const q=k>0?-1:1;
    groundPatch(buf,x+k*c+3.563*q,z+k-c*3.563*q,.264,7.838,-Math.atan(c),.144,white)
   }
  }
  for(const p of links){
   // Separate holding line and pale edge strips between the two causeways.
   groundPatch(buf,p.x,p.z,12.084,.211,p.a,.124,white);
   for(const q of [-1,1])groundPatch(buf,p.x+p.c*q*15.262,p.z+p.s*q*15.262,.332,9.376,p.a,.127,0xd8d3c2)
  }
  for(const p of nodes){
   const {a,c,s,x,z,u,v,r,t,key}=p;
   const wide=key==='northeast'||key==='northwest',top=['north','wenxin','cross','zhuan'].includes(key);
   const point=(w,d)=>[x+c*w-s*d,z+s*w+c*d];
   const rect=(w,d,W,H,col=white,y=.139,angle=0)=>groundPatch(buf,...point(w,d),W,H,a+angle,y,col);
   const zebra=(q,horizontal,w,k,L,thick)=>{
    for(let i=0;i<L;i++){
     const d=((i+.5)/L*2-1)*k;
     if(horizontal)rect(d,q*w,.423,thick);
     else rect(q*w,d,thick,.423)
    }
   };
   for(const q of [-1,1]){
    const N=top?3.677:4.116;
    const z=v-N*.5-.381,X=u-N*.5-.323;
    if(!top||q===(key==='north'?1:-1)&&key!=='cross'){
     zebra(q,true,z,r,Math.round(r*2.359),N);
     const h=top?5.626:r-(key==='west'?4.179:2.576);
     const w=top?3.346:r-.5*h;
     rect(q*w,q*(v+.88),h,.357);
     if(!top){
      for(let j=-1;j<=1;j++)arrow(rect,q*w+j*h/3,q*(v+11.73),q,0,j===-q?-1:0)
     }
    }
    if(key==='southwest'&&q<0)continue;
    if(key==='west'&&q>0)continue;
    if(wide){
     zebra(q,false,X,t,Math.round(t*2.33),N);
     const center=key==='northeast'?21.048:20.223;
     rect(q*(u+.924),-q*center,.352,8.09)
    }else{
     zebra(q,false,X,t,Math.round(t*2.283),N);
     const W=top?7.937:t<7?t:t*.942;
     const center=top?0:-q*t*.519;
     rect(q*(u+.861),center,.311,W)
    }
   }
  }
 }
 function arrow(rect,x,z,q,angle,bend){
  const paint=(u,v,w,d,a=0)=>rect(x+u*q,z+v*q,w,d,0xe2dfd5,.123,a+angle);
  paint(0,.7,.213,4.149);
  for(const side of [-1,1])paint(side*.339,-1.37,.249,2.045,side*.354);
  if(bend){
   paint(.514*bend,.866,1.16,.18);
   for(const dir of [-1,1])paint(.891*bend,.863+dir*.25,1.024,.197,bend*dir*.484)
  }
 }
 function surface(mk){
  if(!plans.has(D))return;
  median(mk('curb'));deckPaint(mk);
  const b=mk('seuEmpty');
  // A shared asphalt plane spans the central island at each junction.
  // Do not cover an adjacent path or let a pavement run through it.
  function fill(p,u,v,w,h,offset=.091,a=0){
   groundPatch(b,p.x+u*p.c-v*p.s,p.z+u*p.s+v*p.c,w,h,p.a+a,offset)
  }
  for(const p of links)fill(p,0,0,p.w,p.h,.0825);
  for(const p of nodes){
   const {key,u,v}=p;
   fill(p,0,0,2*u+.217,2*v+.218);
   if(key==='west')fill(p,24.569,.2,13.276,9.047,.086,.029);
   if(key==='east')fill(p,-24.79,.359,19.941,9.18,.085,-.021);
   if(key==='southwest')fill(p,17.42,-.1,19.482,15.957,.083);
   if(key==='southeast')fill(p,-2.264,0,51.013,15.652,.085)
  }
 }
 return {prepare,apron,reserve,direction,platform,setback,surface,paint,shade,grade,structure,lamp}
})();
