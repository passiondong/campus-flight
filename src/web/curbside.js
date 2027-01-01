'use strict';
// Street-scale details follow the existing centre lines and share the same
// clipped, weather-aware geometry as the pavements. No external textures.
const Curbside=(()=>{
 const chalk=0xe3e2d6,gold=0xe8ac32,slate=0x323638;
 const roads=new Map(),crossings=new Set();
 const marked={
  nus:[[68,322],[76,3287],[142,1395],[233,567],[234,2317],[235,558],[266,2174]],
  ntu:[[1,1856],[24,1979],[131,1514],[139,1735],[159,766],[201,1367],[209,3193]]
 };
 // A few open-map centre lines graze modelled facades. Keep the same
 // junctions, direction and navigation nodes and fit the intermediate bends
 // to the measured clear space between the two rows of buildings.
 const bends=new Set([322,1080,3284]);
 function line(i,otherwise){
  if(D.k==='nus'&&i===2154&&otherwise)return [D.roads[i][2][0],...otherwise.slice(1)];
  return D.k==='nus'&&bends.has(i)?D.roads[i][2]:otherwise
 }
 function prepare(){
  if(D.k==='nus'){
   // Room for the rear axle and the swept corners of the CLB shuttle.
   for(const i of [3286,1400,3284,3285])D.roads[i][1]=3.9;
   D.roads[544][1]=5.32;
   D.roads[322][2]=[[-579.9,-119.3],[-572.5,-131.4],[-567.7,-135.1],[-565,-136.2],
    [-561.4,-137.6],[-553.4,-137.9],[-546,-135.5],[-540.1,-131.2],[-534.1,-125.6],
    [-525.8,-101.52],[-520.03,-89.08],[-499.28,-45.87],[-496.57,-40.64],[-490.8,-31.6]];
   D.roads[1080][2]=[[-326.1,113.4],[-315.4,99.5],[-306.8,88.52],[-298.46,82.2],
    [-292.39,73.05],[-287.46,61.86],[-283,45.1]];
   D.roads[3284][2]=[[-366.9,182.5],[-373.26,183.67],[-383.68,185.37],[-389.32,187.26]];
   D.roads[3285][2][0]=D.roads[2154][2][0]=D.roads[3284][2].at(-1)
  }
  // Leave clearance for the coach's outer corners on the new 1080 bend
  // and the car's right side by the projecting Xidian entrance. Keep both
  // endpoints and ease the lane shift along the neighbouring straight.
  if(D.k==='nus'){
   const loop=streetData.nus.drives[1][2];
   if(loop.length===99&&loop[3][0]===-301.48)loop.splice(3,3,
    [-308.916,90.959],[-304.69,86.38],[-300.257,82.104],[-291.69,68.784],[-290.276,65.54],[-289.234,62.667])
  }
  if(D.k==='xdu'){
   const loop=streetData.xdu.drives[10][2];
   if(loop.length===22&&loop[9][0]===225.15)loop.splice(10,0,
    [159.655,-194.249],[127.613,-210.667],[94.013,-228.417],[74.771,-239.091])
   const east=streetData.xdu.drives[23][2];
   if(east.length===21&&east[19][0]===67.37)east.splice(20,0,
    [93,-226.557],[129,-207.482],[155.4,-193.767])
  }
  roads.clear();crossings.clear();
  function use(i){
   const [kind,w,ps,flag,name]=D.roads[i];
   if(!roads.has(ps))roads.set(ps,{i,w,ps,name,path:segments(ps),cross:[]});
   return roads.get(ps)
  }
  if(D.k==='ntu'){
   for(const id of [1733,1734])use(id).circle=true;
   crossings.add(198)
  }
  if(D.k==='seu')for(const i of [79,87,522])use(i).jog=true;
  if(D.k==='xdu')for(const i of [0,2,21,25])use(i).ring=true;
  if(D.k==='nus'){
   for(const i of [1400,3284,3285,3286]){
    const rd=use(i);rd.bus=true;rd.red=i!==3285
   }
  }
  for(const [id,index] of marked[D.k]||[]){
   const [type,x,z]=D.markers[id],r=use(index);
   if(type!=='cross')continue;
   let dist=id===68?2.38:1.65,t;
   for(const e of r.path.out){
    const u=clamp((x-e.x)*e.c+(z-e.z)*e.s,0,e.l);
    const d=Math.hypot(e.x+u*e.c-x,e.z+u*e.s-z);
    if(d<dist){dist=d;t=e.t+u}
   }
   if(t===undefined||t<2.12||t>r.path.length-2.12)continue;
   r.cross.push(t);crossings.add(id)
  }
 }
 // Interpolate the actual two triangles of every road strip. A planar paint
 // box would tunnel into a steep hill or hover above the downhill lane.
 function surface(road,pts,batch){
  const {w,ps,path}=road,half=w*.5,y0=road.jog?.026:.057,span=[];
  let length=0;
  const edge=(p,d)=>{
   const x=p.x+p.nx*d,z=p.z+p.nz*d;
   return [x,height(x,z)+y0,z]
  };
  for(const [j,p] of pts.entries()){
   if(j)length+=Math.hypot(p.x-pts[j-1].x,p.z-pts[j-1].z);
   span.push({t:length,a:edge(p,-half),b:edge(p,half)})
  }
  function cell(t){
   let l=0,h=span.length-1;
   while(l+1<h){const j=(l+h)>>1;if(span[j].t<=t)l=j;else h=j}
   return l
  }
  function point(t,d,h=.014){
   const i=cell(t),a=span[i],b=span[i+1];
   const v=clamp((t-a.t)/Math.max(.0001,b.t-a.t),0,1),u=d/w+.5;
   if(u<0||u>1){
    const side=u<0?'a':'b',x=lerp(a[side][0],b[side][0],v),z=lerp(a[side][2],b[side][2],v);
    const p=pts[i],q=pts[i+1],off=d-Math.sign(d)*half;
    return [x+off*lerp(p.nx,q.nx,v),lerp(a[side][1],b[side][1],v)+h,z+off*lerp(p.nz,q.nz,v)]
   }
   const f=k=>v<u?(1-u)*a.a[k]+(u-v)*a.b[k]+v*b.b[k]:(1-v)*a.a[k]+u*b.b[k]+(v-u)*b.a[k];
   return [f(0),f(1)+h,f(2)]
  }
  function band(l,r,u,v,c,h=.014,wall=false){
   l=Math.max(l,0);r=Math.min(r,length);
   for(let i=cell(l);i<span.length-1&&l<r-.001;i++){
    const b=Math.min(r,span[i+1].t),a=point(l,u,h),e=point(b,u,h);
    batch.quad(a,point(l,v,h),point(b,v,h),e,c);
    if(wall){
     batch.quad(a,e,point(b,u,-.06),point(l,u,-.06),c);
     batch.quad(point(l,v,h),point(l,v,-.06),point(b,v,-.06),point(b,v,h),c)
    }
    l=b
   }
  }
  const open=(t,m=0,pad=0)=>{
   const [x,z]=path.at(t,m);return !motorRoad(x,z,ps,pad)
  };
  return {road,half,batch,point,band,open,length}
 }
 function arrow(s,t,d,sign){
  const {band,point,batch}=s;
  const p=(x,z)=>point(t+sign*x,d+z,.022);
  band(t-(sign>0?1.61:.31),t+(sign<0?1.61:.31),d-.104,d+.104,chalk,.021);
  for(const side of [-1,1])batch.quad(p(0,0),p(-.228,.509*side),p(.107,.507*side),p(1.53,0),chalk)
 }
 // Four road-paint stencils in vehicle coordinates. Singapore keeps left.
 function slow(s,t,d,sign){
  const {batch,point}=s;
  const p=(x,z)=>point(t+sign*z*1.19,d+sign*.822*x,.024);
  function stroke(a,b,x,z){
   const l=Math.hypot(x-a,z-b),r=.051*(z-b)/l,u=.094*(x-a)/l;
   const dx=.034*(x-a)/l,dz=.06*(z-b)/l;
   batch.quad(p(a+r-dx,b-u-dz),p(a-r-dx,b+u-dz),p(x-r+dx,z+u+dz),p(x+r+dx,z-u+dz),chalk)
  }
  const paths=[
   [[.18,.73],[.18,.91],[-.16,.91],[-.16,.02],[.18,.02],[.18,-.92],[-.16,-.92],[-.16,-.68]],
   [[-.16,.91],[-.16,-.92],[.17,-.92]],
   [[-.16,-.93],[-.16,.91],[.16,.91],[.16,-.93],[-.16,-.93]],
   [[-.21,.91],[-.132,-.92],[0,.146],[.132,-.92],[.226,.91]]
  ];
  for(const [j,path]of paths.entries()){
   const offset=(j-1.5)*.552;
   for(let i=1;i<path.length;i++)stroke(path[i-1][0]+offset,path[i-1][1],path[i][0]+offset,path[i][1])
  }
 }
 function crossing(s,t){
  const {road,half,band,length,open}=s;
  const w=road.w,c=half-.13,n=Math.max(4,Math.round(w/.83)),span=2*c/n;
  // The long dimension runs parallel to the traffic flow.
  for(let j=0;j<n;j++)band(t-1.624,t+1.624,-c+(j+.203)*span,-c+(j+.797)*span,0xf2f0df,.023);
  for(const sign of [-1,1]){
   const side=-sign,d=side*half*.478;
   const along=(l,r)=>[t+(sign>0?-r:l),t+(sign>0?-l:r)];
   if(w>=5&&t-sign*3.3>0&&t-sign*3.3<length)
    band(...along(2.94,3.222),side*.102,side*(half-.222),chalk,.024);
   if(w>=5.88&&t-sign*11.2>0&&t-sign*11.2<length&&open(t-sign*9.3,d,1.48)){
    slow(s,t-sign*9.3,d,sign);
    for(let j=0;j<3;j++){
     const a=side*(half-.545),b=side*(half-.311);
     const p=(u,v)=>s.point(t-sign*(4.34+j*2.13+u),v,.025);
     s.batch.quad(p(0,a),p(0,a+.083),p(1.035,b+.083),p(1.035,b),chalk);
     s.batch.quad(p(1.035,b),p(1.035,b+.083),p(2.13,a+.083),p(2.13,a),chalk)
    }
   }
   if(w>=6.5){
    for(let j=0;j<6;j++)band(t-1.455+j*.485,t-1.002+j*.485,side*(half+.16),side*(half+.691),0xd1b168,.10);
    for(let j=-11;j<11;j++){
     if(j>=-2&&j<2)continue;
     const u=t+j*.976,v=u+.971;
     if(u<0||v>length||!open(u+.48,side*half,.5))continue;
     band(u,v,side*(half-.019),side*(half+.157),j%2?chalk:slate,.095,true)
    }
   }
  }
 }
 function ring(s){
  const {road,half,length,band,open}=s;
  const solid=road.i===2;
  for(let i=0;i<length;i+=5.85){
   const b=Math.min(i+5.85,length);
   if(!open((i+b)*.5,0,1.65))continue;
   band(i,solid?b:i+2.963,-.053,.053,gold,.014);
   for(const side of [-1,1]){
    const x=side*(half-.242);
    if(open((i+b)*.5,x,.881))band(i,b,x-.04,x+.04,chalk)
   }
  }
  for(let t=26;t<length-14;t+=78)for(const side of [-1,1]){
   const a=t+4.68*side,d=side*half*.502;
   if(open(a,d,2.12))arrow(s,a,d,side)
  }
 }
 function bay(s){
  const {road,half,length,band,open}=s;
  // Median to the right of the one-way bus lane. Keep the platform edge
  // and ramp unobstructed on the left hand side.
  for(let t=0,j=0;t<length;t+=.942,j++){
   const end=Math.min(t+.937,length);
   if(road.i===3285&&t>length-1.18)continue;
   band(t,end,half-.015,half+.193,j%2?slate:chalk,.096,true)
  }
  if(road.i===3285)return;
  for(let i=.25;i<length-.2;i+=2.62){
   if(!open(i+.59,-half,.25))continue;
   band(i,i+1.13,-half+.125,-half+.223,chalk,.017)
  }
  if(road.i===1400||road.i===3284){
   band(.02,length-.02,half-.308,half-.199,gold,.018);
   arrow(s,road.i===1400?9.8:14,0,1)
  }
 }
 function jog(s){
  const {half,length,band,road,open}=s;
  for(const sign of [-1,1]){
   let j=0;
   for(let t=0;t<length-.03;t+=2.347,j++){
    const u=sign*(half-.016),v=sign*(half+.137);
    const end=Math.min(t+2.331,length);
    if(!open(t+1,u,1.15))continue;
    const [x,z]=road.path.at(t+1.17,v);
    if(roadsideClear&&!roadsideClear([x,z],.081))continue;
    band(t,end,u,v,j%3?0xd7d0bd:0xc9c3b6,.031,true)
   }
  }
 }
 function pave(ps,pts,mk){
  const rd=roads.get(ps);if(!rd)return;
  if(rd.bus){
   const chain=[3286,1400,3284,3285],k=chain.indexOf(rd.i);
   const join=(p,u,v)=>{
    const d=Math.max(1+u.c*v.c+u.s*v.s,.89);
    p.nx=-(u.s+v.s)/d;p.nz=(u.c+v.c)/d
   };
   const out=j=>roads.get(D.roads[chain[j]][2]).path.out;
   if(k)join(pts[0],out(k-1).at(-1),out(k)[0]);
   if(k<3)join(pts.at(-1),out(k).at(-1),out(k+1)[0])
  }
  const s=surface(rd,pts,mk('curb'));
  if(rd.circle)NanyangCorner.pave(s,slow,arrow);
  if(rd.ring)ring(s);
  if(rd.jog)jog(s);
  if(rd.bus)bay(s);
  for(const t of rd.cross)crossing(s,t)
 }
 function paint(ps,x,z){
  const r=roads.get(ps);
  if(r?.red)return 0xffbfcc;
  if(r?.i===21&&x>79&&x<205&&z< -160)return 0xd5f9ff;
  return 0xffffff
 }
 function beacon(f,g,r,t,side){
  const offset=side*(r.w*.5+.384),base=t+side*2.495;
  const [x,z,a]=r.path.at(base,offset);
  if(motorRoad(x,z,null,.18)||localHits(x,z).some(q=>q.top>height(x,z)+.36&&q.bot<height(x,z)+3))return;
  const y=height(x,z);
  f.post(x,y+1.493,z,.052,2.964,0x1e2427);
  f.post(x,y+.237,z,.096,.443,slate);
  for(let i=0;i<4;i++)f.post(x,y+.537+i*.605,z,.054,.268,0xf5f0d7);
  f.post(x,y+2.942,z,.106,.14,slate);
  for(let i=-2;i<=2;i++)f.post(x,y+3.18+i*.071,z,.197-i*i*.017,.075,0xffb11b);
  const c=Math.cos(a),b=Math.sin(a);
  const point=(u,v,h)=>[x+b*u+c*h*side,y+2.37+v,z+c*u-b*h*side];
  const rect=(x,z,w,d,h,col)=>g.quad(point(x-w/2,z-d/2,h),point(x+w/2,z-d/2,h),point(x+w/2,z+d/2,h),point(x-w/2,z+d/2,h),col);
  rect(0,0,.744,.744,.053,0xe9edf0);
  rect(0,0,.694,.694,.059,0x1c4f8b);
  g.tri(point(-.312,-.226,.067),point(.312,-.226,.067),point(0,.309,.067),0xf6f6ef);
  const limb=(x,z,u,v,w)=>{
   const a=Math.atan2(v-z,u-x),dx=Math.sin(a)*w,dz=-Math.cos(a)*w;
   g.quad(point(x+dx,z+dz,.074),point(x-dx,z-dz,.074),point(u-dx,v-dz,.074),point(u+dx,v+dz,.074),0x18202a)
  };
  rect(-.032,.104,.059,.065,.074,slate);
  limb(-.016,.056,.027,-.069,.032);limb(.023,-.06,-.094,-.171,.017);
  limb(.02,-.062,.103,-.166,.019);limb(.048,.005,.104,-.031,.014);limb(-.006,.017,-.098,-.052,.013);
  for(let j=-2;j<=2;j++)rect(.093*j,-.196,.064,.017,.074,0x242930)
 }
 // Retain the same terrain, road graph, colour slots and seed stream.
 // The extra rows are designed from views, not a survey of individual trees.
 let trees=[],bikes=[];
 function avenues(f){
  trees=[];bikes=[];
  if(!['seu','xdu'].includes(D.k))return;
  const lake=D.k==='seu';
  const clear=roadsideClear||manualPlantingClear(true);
  const ponds=D.areas.filter(r=>r[0]==='water'||r[0]==='pitch').map(r=>r[1]);
  const banks=new Map();
  const code=(x,z)=>Math.floor(x/6)*4096+Math.floor(z/6);
  function claim(x,z){
   const j=code(x,z);if(!banks.has(j))banks.set(j,[]);
   banks.get(j).push([x,z])
  }
  for(const [x,z] of D.trees)claim(x,z);
  for(const [x,z] of planted)claim(x,z);
  function occupied(x,z,r){
   const i=code(x,z);
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const near=banks.get(i+a*4096+b);
    if(near&&near.some(([u,v])=>(x-u)**2+(z-v)**2<r*r))return true
   }
   return false
  }
  const safe=(x,z,pad=.52)=>{
   if(!clear([x,z],pad)||ponds.some(p=>inside(x,z,p)))return false;
   if(localHits(x,z).some(p=>p.top>height(x,z)+.29&&p.bot<height(x,z)+5))return false;
   if(D.b.some(b=>Math.abs(b.x-x)<180&&Math.abs(b.z-z)<180&&inside(x,z,b.p)))return false;
   for(let i=0;i<lamps.length;i+=3){
    const p=lampFeet[i];
    if((x-(p?.x??lamps[i]))**2+(z-(p?.z??lamps[i+2]))**2<.91)return false
   }
   return true
  };
  const paths=new SEUHedges(),site={v:(x,y,z)=>[x,y,z],floor:height};
  paths.step=lake?2.16:3.12;
  function park(path,t,side,n){
   const rows=[],off=side*3.88;
   const [u,v,a]=path.at(t,off);
   for(let j=0;j<n;j++){
    const d=t+(j-(n-1)*.5)*.811;
    const [x,z]=path.at(d,off+Math.sin(1.411*d)*.101);
    if(!safe(x,z,1.119)||occupied(x,z,1.22))return;
    rows.push([x,z,d])
   }
   const y=height(u,v);
   f.box(u,y+.007,v,n*.813+.36,.117,2.29,0xb8b3a5,a);
   for(const [x,z,d]of rows){
    const h=.94+Math.sin(d)*.044;
    bikes.push([x,y+.067,z,h,h,h,d%6<1?0xedad24:d%3<1?0x367fbd:0x47bdd7,a-side*1.19+Math.sin(d*4.4)*.084]);
    claim(x,z)
   }
   const [x,z]=path.at(t,off+side*.693);
   f.box(x,y+.266,z,n*.818,.069,.081,0x586062,a);
   for(const i of [-1,1]){
    const [X,Z]=path.at(t+i*n*.371,off+side*.693);
    f.box(X,y+.177,Z,.092,.38,.099,0x676e70,a)
   }
  }
  for(const r of roads.values()){
   const {i,path,w}=r,L=path.length,half=w*.5;
   if(!lake&&i!==21&&i!==2)continue;
   const valid=t=>lake?i!==87||t>38:i===21?t<447||t>636&&t<903:t<253;
   if(i===21){
    for(const d of [63,238,273,324,352,406,713,796]){
     for(const off of [0,8,-8,16,-16]){
      const n=bikes.length;park(path,d+off,-1,6);
      if(bikes.length>n)break
     }
    }
   }
   if(lake){
    for(let t=16.45;t<L-2;t+=22.8){
     const [x,z,a]=path.at(t,half+1.241);
     if(!valid(t)||occupied(x,z,1.62)||!safe(x,z))continue;
     const y=height(x,z);
     f.post(x,y+1.942,z,.054,3.976,0x515957);
     f.post(x,y+.265,z,.102,.692,0x384644);
     f.post(x,y+3.693,z,.128,.158,0x43514d);
     f.post(x,y+3.922,z,.188,.338,0xffefd3);
     f.post(x,y+4.128,z,.231,.083,0x334342);
     f.post(x,y+4.19,z,.127,.082,0x526059);
     lamps.push(x,y+3.924,z)
    }
   }
   for(const side of [-1,1]){
    const step=lake?8.36:i===2?9.77:7.83;
    for(let t=5.23+(side===1?step*.416:0);t<L-3;t+=step){
     if(!valid(t))continue;
     const off=side*(half+(lake?1.793+.693*Math.sin(t*.67):1.782));
     const [x,z]=path.at(t,off);
     if(!safe(x,z,.86)||occupied(x,z,lake?4.318:4.091))continue;
     trees.push([x,z,Math.round((lake?99:119)+9*Math.sin(t*5.1)),1]);claim(x,z)
    }
    if(lake&&i!==79||!lake&&i!==21)continue;
    const off=side*(half+(lake?2.679:side<0?3.413:.691));
    let strip=[];
    function finish(){
     if(strip.length>=3){
      const tone=lake?side>0?0x567939:0x67923e:side>0?0x5b803d:0x5d7b3f;
      paths.line(site,strip,lake?.913:.817,lake?.41:side>0?.792:.58,tone)
     }
     strip=[]
    }
    for(let t=9;t<L-3;t+=2.16){
     const [x,z]=path.at(t,off);
     if(!valid(t)||!safe(x,z,lake?.528:.459)||lake&&(t+side*5.311)%24.2<12.43||
        !lake&&t%56.2<4.5)finish();
     else strip.push([x,z])
    }
    finish()
   }
  }
  paths.finish()
 }
 function plant(add){
  if(!trees.length)return;
  const saved=seed;
  for(const [x,z,size,form]of trees){
   let free=true;
   // Trees and the other custom garden calls already went through their
   // local exclusions. Keep at least a crown's width between new trunks.
   for(const q of visibleTrees)if((q[0]-x)**2+(q[1]-z)**2<12.56){free=false;break}
   if(free)add(x,z,size,form,undefined,true)
  }
  trees=[];seed=saved
 }
 function parked(){
  if(bikes.length)tileRows(bikes,people.cycle.geometry,people.cycle.material,{max:60,span:85,cast:false});
  bikes=[]
 }
 function lime(mat,detail){
  if(D.k!=='xdu')return mat;
  const original=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>detail?'xdu-avenue-bark':'xdu-avenue-pole';
  mat.onBeforeCompile=(s,r)=>{
   original.call(mat,s,r);
   s.vertexShader='varying float vBase;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvBase=instanceColor.b<.012?(position.y+.4375)*length(instanceMatrix[1].xyz):5.;');
   s.fragmentShader='varying float vBase;\n'+s.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.564,.542,.509)+.261*diffuseColor.rgb,smoothstep(.051,.308,vBase)*(1.-smoothstep(1.138,1.173,vBase)));')
  };
  return mat
 }
 function fixtures(f,g){
  avenues(f);
  if(D.k==='ntu')NanyangCorner.verge(f,g,trees);
  if(tropic)for(const r of roads.values()){
   if(r.w<6.5)continue;
   for(const t of r.cross)for(const side of [1,-1])beacon(f,g,r,t,side)
  }
 }
 return {prepare,paint,pave,fixtures,crossings,line,plant,parked,lime}
})();
