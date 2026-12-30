'use strict';
// Narrow channels inside the four road corridors at Jiulonghu. Each
// control point is [x, z, half-width] in the SEU terrain frame. Their
// courses follow the imagery. Leave a break at every bridge and culvert.
// In particular, the water *between* the Jiyin carriageways is distinct.
const SEURim=(()=>{
 const plans=new WeakMap();
 const reaches=[
  ['南高西路南段水道',[
   [-840.65,232,1.81],[-836.7,262,4.49],[-834.95,275,4.517],[-816.74,406.82,4.123],
   [-802.28,461,4.322],[-755.25,629.86,4.792],[-725.13,744.263,4.885],
   [-721.139,754.722,5.113],[-712.623,764.176,5.082],[-700.148,773.284,5.14],
   [-692.334,778.009,5.072],[-681.225,780.275,5.076],[-665.38,779.64,5.013],
   [-573.947,767.825,4.88],[-411.607,742.925,4.797],[-248.663,720.292,4.806],
   [-208.621,714.024,4.87],[-178.418,709.806,4.991],[-166.38,702.894,5.152],
   [-156.001,691.464,5.325],[-143.163,684.873,5.557],[-137.441,683.99,4.796]]],
  ['南高南路东段水道',[
   [-57.083,672.243,5.013],[-46.625,676.35,5.292],[-35.76,686.447,4.842],
   [-30.124,689.04,5.183],[-23.438,689.664,5.131],[120.646,669.742,5.201],
   [255.45,650.668,5.153],[304.246,646.227,5.167],[482.586,636.902,5.113],
   [761.989,625.978,5.243],[886.255,621.36,5.088],[899.487,620.763,5.293],
   [908.869,617.993,4.803],[915.478,612.33,4.734],[918.867,604,4.619],
   [919.102,584,4.152],[916.818,568.27,4.203],[911.05,555.178,4.021],
   [902.631,545.25,4.013],[898.485,535.439,4.041],[899.781,526.29,4.073],
   [903.682,516.02,4.23],[911.226,505.426,4.231],[914.72,493.041,4.328],
   [914.821,455,4.427],[911.998,255,4.674],[907.821,76,4.56],
   [906.866,52.474,4.073],[906.212,20.561,3.376],[906.113,4.118,3.453]]],
  ['南高东路北段水道',[
   [906.963,-25.818,3.342],[906.964,-34.113,3.281],[906.641,-69.253,4.135],[905.98,-232.95,4.214],
   [905.14,-361.38,4.124],[903.283,-542.172,4.25],[901.764,-642.173,4],
   [901.81,-654.74,2.197]]],
  ['南高北路东段水道',[
   [795.975,-773.827,2.715],[784.443,-772.813,4.841],[725.006,-767.057,4.727],
   [613.824,-756.415,4.808],[473.208,-744.33,5.072],[352.302,-732.362,4.906],
   [264.992,-725.922,4.626],[256.518,-725.402,3.684],[250.129,-724.9,3.027]]],
  ['南高北路西段水道',[
   [225.061,-722.935,4.079],[217.62,-722.316,4.161],[136.23,-715.839,4.117],[-16.058,-703.824,4.613],
   [-172.529,-690.121,4.512],[-347.854,-675.699,4.713],[-451.21,-666.92,4.738],
   [-516.427,-661.446,4.809],[-525.833,-660.117,4.421]]],
  ['西北角水道',[
   [-573.47,-656.386,3.68],[-586.419,-655.937,4.19],[-616.804,-652.043,4.699],[-732.853,-642.361,4.68],
   [-884.697,-629.405,4.643],[-899.735,-628.364,4.526],[-906.678,-626.469,4.494],
   [-912.052,-622.389,4.419],[-916.443,-615.682,4.625],[-918.217,-607.073,4.44],
   [-918.012,-590.168,4.406],[-913.972,-521.452,4.288]]],
  ['南高西路北段水道',[
   [-913.316,-511.746,4.415],[-904.179,-381.433,4.635],[-892.57,-221.682,4.346],
   [-887.236,-140.725,4.202],[-885.996,-60.72,3.951],[-885.392,-31.846,1.712]]]
 ];
 // Between the two directions of Jiyin: a narrower, distinct canal.
 // The jogs alongside the islands and the mouth of the larger lake
 // follow waterways 545, 469 and 471 and the banks in the aerial.
 const canals=[
  ['吉印大道西段分隔渠',[[-931.574,-681.976,3.654],[-914.42,-683.218,3.793],
   [-790.458,-693.768,3.522],[-606.814,-709.387,3.792],[-558.042,-713.547,3.648]]],
  ['吉印大道湖东分隔渠',[[-520.874,-717.297,3.573],[-512.7,-718.1,3.851],[-310.6,-736.1,3.793],[-225.424,-742.932,3.716]]],
  ['吉印大道中西段分隔渠',[[-180.16,-746.625,3.806],[-54.113,-756.681,3.921],[-3.203,-760.747,3.714]]],
  ['吉印大道中东段分隔渠',[[1.503,-761.151,3.706],[79.342,-767.438,3.645],[202.923,-777.211,3.729]]],
  ['吉印大道北门东分隔渠',[[243.221,-780.577,3.644],[263,-782.2,3.729],[486.5,-804.8,3.658],
   [644.784,-817.244,3.659]]],
  ['吉印大道东段分隔渠',[[649.513,-817.651,3.659],[734.1,-824.3,3.676],[898.537,-838.58,3.578]]]
 ];
 // East of Shuanglong, way #146 is a second watercourse. Its
 // industrial driveways and the two Jiyin decks interrupt the banks.
 // These are open reaches only. There is no water across a driveway.
 const eastSide=[
  ['双龙大道东渠 · 北段',[[953.6,-1439.62,3.578],[957.543,-1294.03,3.674],[959.982,-1208.731,3.622]]],
  ['双龙大道东渠 · 地铁站东',[[960.394,-1193.647,3.694],[963.772,-1071.58,3.95],[965.361,-1001.41,3.946],
   [966.94,-923.3,3.852],[967.581,-874.71,3.566]]],
  ['双龙大道东渠 · 东北段',[[967.777,-808.358,3.412],[968.221,-699.09,3.491],[968.448,-638.13,3.668],[968.483,-570.132,3.841]]],
  ['双龙大道东渠 · 北操场外',[[968.536,-548.888,3.852],[968.9,-393.4,3.815],[969.87,-348.963,3.71]]],
  ['双龙大道东渠 · 东北球场外',[[970.164,-336.877,3.676],[971.523,-272.31,3.719],[972.805,-212.321,3.706]]],
  ['双龙大道东渠 · 燕湖路北',[[973.239,-190.461,3.842],[975.867,-69.852,3.832],[976.698,-34.071,3.588],
   [976.817,-30.849,2.958]]],
  ['吉印大道东延段分隔渠 · 西',[[963.184,-844.203,3.394],[1038.672,-850.501,3.746],[1121,-857.4,3.58],
   [1163.912,-861.26,3.602]]],
  ['吉印大道东延段分隔渠 · 东',[[1201.306,-864.622,3.593],[1279.481,-871.489,3.659],
   [1393.4,-881.9,3.697],[1439.714,-885.7,3.419]]]
 ];
 // x, z, width along the channel, start/end of the paved approach.
 const crossings=[[960.188,-1201.189,15.084,935.374,997.147],
  [968.51,-559.51,21.244,950.69,1015.417],
  [970.017,-342.92,12.086,956.084,985.131],
  [973.022,-201.391,21.86,959.724,1007.738]];
 function access(x,z,r=0){
  if(x<918-r||x>1207+r||z> -184+r||z< -1213-r)return false;
  if(Math.abs(x-1182.709)<20.184+r&&Math.abs(z+862.931)<30.982+r)return true;
  return crossings.some(([,Z,w,a,b])=>x>=a-r&&x<=b+r&&Math.abs(z-Z)<w*.5+r)
 }
 const tangent=(p,q)=>{
  const x=q[0]-p[0],z=q[1]-p[1],l=Math.hypot(x,z);return [x/l,z/l]
 };
 function survey(points){
  const nodes=points.map(([x,z,w],i)=>{
   const a=points[i?i-1:0],b=points[i],c=points[Math.min(points.length-1,i+1)];
   const [u,v]=i?tangent(a,b):tangent(b,c),[s,t]=i===points.length-1?[u,v]:tangent(b,c);
   // Use the angle bisector at a turn so the two banks meet exactly.
   const scale=1/(1+s*u+t*v);
   return {x,z,w,nx:-(v+t)*scale,nz:(u+s)*scale}
  });
  const bank=q=>nodes.map(({x,z,w,nx,nz})=>[x+q*w*nx,z+q*w*nz]);
  // Stop on, but do not overlap, the original lake polygon. Both
  // sides meet its existing vertices west of the Jiyin bridges.
  const east=bank(-1),west=bank(1);
  if(points===reaches[5][1]){
   east[0]=[-571.7,-654.1];west[0]=[-564,-659]
  }
  if(points===reaches[4][1]){
   east[east.length-1]=[-525.035,-655.01];
   west[west.length-1]=[-528.06,-663.16]
  }
  const ring=east.concat(west.slice().reverse());
  let A=0;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++)A+=ring[j][0]*ring[i][1]-ring[j][1]*ring[i][0];
  return {nodes,ring,A:Math.abs(A)*.5,shores:[east,west]}
 }
 // Yanhu starts across from the east gate. The municipal 24 m
 // dimension covers both carriageway and roadside space. Keep 10 m
 // free for through traffic. Two narrower strips take parallel parking.
 const bays=[
  [1,1001.4,'1101101'],[1,1069.2,'101110'],[1,1105.69,'110111101111111101'],
  [1,1208.4,'111110'],[-1,1119.287,'1100101001'],[-1,1180.7,'0110010'],
  [-1,1232.41,'1000001'],[-1,1340.1,'010001001']
 ];
 function yanhu(d,info){
  const [,,ps,,name]=d.roads[35];
  if(name!=='燕湖路'||ps.length!==5)return [];
  info.set(ps,{...info.get(ps),i:35,yanhu:true,active:false,asphalt:'seuTwo'});
  const arms=ps.slice(1).map(([u,v],i)=>{
   const [x,z]=ps[i],a=Math.atan2(v-z,u-x),c=Math.cos(a),s=Math.sin(a);
   return {x,z,u,a,c,s,at:(X,b)=>[X-b*s,z+(X-x)*s/c+b*c]}
  });
  if(typeof streetData==='undefined'||!streetData.seu)return arms;
  const cars=streetData.seu.parking;
  if(!cars.some(p=>p[4]==='yanhu'))for(const [side,first,used]of bays){
   for(let j=0;j<used.length;j++){
    const x=first+5.689*j,p=arms.find(q=>q.u>=x);
    cars.push([...p.at(x,side*6.462),p.a,Number(used[j]),'yanhu'])
   }
  }
  return arms
 }
 function byYanhu(x,z,b=0){
  if(x<970||x>1446||z< -83||z>5)return false;
  const p=plans.get(D)?.yan.find(q=>q.u>=x);
  return p&&Math.abs((x-p.x)*p.s-(z-p.z)*p.c)<10.573+b
 }
 // Along the field the water is on the left of the westbound line.
 // Keep both through lanes intact. A separate strip behind each group
 // of parked vehicles connects to the existing brick footway at its ends.
 const pockets=[
  [-602,-573,[-590,-582.8,-576.7]],
  [-560,-548,[-556.8,-550.9]],
  [-539,-514,[-535.9,-529.7,-523.5,-517.3]],
  [-505,-480,[-501.7,-495.6,-483.5]],
  [-470,-446,[-465.3,-453.3]],
  [-435,-412,[-430.6]],
  [-401,-379,[-385.4]]
 ];
 function setback(x){
  for(const [a,b] of pockets)if(x>a-3.46&&x<b+3.46)return 2.487*Math.min(1,1+(x-a)/3.46,1+(b-x)/3.46);
  return 0
 }
 function trackBank(d,info){
  const road=d.roads[362];
  if(road?.[4]!=='南高南路'||road[2][7]?.[0]!==-565.7)return;
  const ps=road[2],meta=info.get(ps);
  if(!meta)return;
  meta.trackBank=true;
  if(typeof streetData==='undefined')return;
  const cars=streetData.seu.parking;
  if(cars.some(q=>q[4]==='ju-river'))return;
  for(const [,,row]of pockets)for(const x of row){
   const j=x<ps[7][0]?7:6,[a,b]=ps[j],[u,v]=ps[j+1],angle=Math.atan2(b-v,a-u);
   const z=b+(x-a)*(v-b)/(u-a);
   cars.push([x,z+4.732/Math.cos(angle),angle,1,'ju-river'])
  }
 }
 function bankEdge(pts,asphalt){
  const out=pts.map(p=>{
   const s=p.z>690?setback(p.x):0;
   return {...p,x:p.x-s*p.nx,z:p.z-s*p.nz,shift:s}
  });
  const corner=(p,d)=>{const x=p.x-p.nx*d,z=p.z-p.nz*d;return [x,height(x,z)+.049,z]};
  let t=0;
  for(let i=1;i<out.length;i++){
   const a=pts[i-1],b=pts[i],A=out[i-1],B=out[i];
   if(!A.shift&&!B.shift)continue;
   const t1=t+Math.hypot(b.x-a.x,b.z-a.z)/6;
   const p=corner(a,3.47),q=corner(b,3.47),c=corner(A,3.501),d=corner(B,3.501);
   asphalt.tri(c,p,q,0xf4f1ea,[0,t,1,t,1,t1]);
   asphalt.tri(c,q,d,0xf4f1ea,[0,t,1,t1,0,t1]);
   t=t1
  }
  return out
 }
 function bankTree(x,z){
  if(x< -606||x> -375||z<717||z>767)return;
  const grade=x< -565.7?-12/109:-33.5/228.4,h=Math.hypot(1,grade);
  const edge=(z-751.9-grade*(x+565.7))/h;
  if(edge<5.99||edge>7.36||!setback(x))return;
  const d=8.088-edge;
  return [x-grade*d/h,z+d/h]
 }
 function prepare(d,info){
  if(d.k!=='seu'||plans.has(d)||d.roads[89]?.[4]!=='南高西路')return;
  trackBank(d,info);
  const strips=[],plots=[],bounds=new Map();
  for(const [name,ps]of reaches.concat(canals,eastSide)){
   const {nodes,ring,A,shores}=survey(ps);
   const poly=[ring],boxes=[];
   d.areas.push(['water',poly,'',[],name,A]);
   bounds.set(poly,boxes);
   plots.push({nodes,shores});
   for(let i=1;i<nodes.length;i++){
    const pair=shores.flatMap(b=>[b[i-1],b[i]]);
    const xs=pair.map(p=>p[0]),zs=pair.map(p=>p[1]);
    boxes.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
   }
   for(let i=1;i<nodes.length;i++){
    const p=nodes[i-1],q=nodes[i],u=q.x-p.x,v=q.z-p.z;
    const m=Math.max(p.w,q.w)+.891;
    strips.push({p,q,u,v,k:1/(u*u+v*v),x:Math.min(p.x,q.x)-m,X:Math.max(p.x,q.x)+m,
     z:Math.min(p.z,q.z)-m,Z:Math.max(p.z,q.z)+m})
   }
  }
  // Trim the trees by the planted strip, not along the middle of the
  // footway. Retain the avenue outside it. Bridge 274 is raised above
  // the water and is not present in the surface-road lamp index.
  const walks=[],bridge=[];
  for(const [i,[kind,w,ps,,name]]of d.roads.entries()){
   if(kind!=='road'||i!==274&&!name?.startsWith('南高'))continue;
   for(let j=1;j<ps.length;j++){
    const [x,z]=ps[j-1],[u,v]=ps[j],l=Math.hypot(u-x,v-z);
    if(l<.01)continue;
    (i===274?bridge:walks).push({x,z,c:(u-x)/l,s:(v-z)/l,l,r:w*.5})
   }
  }
  const channelLines=new Set([144,146,515,516,545,469,470,471,472,473,474].map(i=>d.roads[i][2]));
  plans.set(d,{strips,plots,bounds,walks,bridge,channelLines,yan:yanhu(d,info)});
  for(const [x,z,c]of [[-.862,-760.94,.105],[647.151,-817.45,.081]]){
   // The two narrow crossings have paths across the grass between the
   // carriageways, plus shorter spans with guardrails over the water.
   const line=m=>[x+c*m,z+m],w=3.067;
   const walk=(a,b,k)=>d.roads.push(['walk',w,[line(a),line(b)],k,'','footway']);
   walk(-15.72,-6.384,0);walk(-6.384,6.279,1);walk(6.279,17.013,0)
  }
  SEUEastBank.prepare(d);
  d.trees=d.trees.filter(([x,z])=>!inside(d,x,z))
 }
 function inside(d,x,z){
  if(z> -635&&z<614&&x> -704&&x<864)return false;
  if(access(x,z,1.02))return true;
  const data=plans.get(d);
  if(data)for(const e of data.strips){
   if(z<e.z||z>e.Z||x<e.x||x>e.X)continue;
   const {p,q,u,v,k}=e,t=Math.max(0,Math.min(1,((x-p.x)*u+(z-p.z)*v)*k));
   if((x-p.x-u*t)**2+(z-p.z-v*t)**2<(p.w+(q.w-p.w)*t+.806)**2)return true
  }
  return false
 }
 function near(x,z,edges,margin){
  for(const p of edges||[]){
   const u=x-p.x,v=z-p.z,d=Math.max(0,Math.min(p.l,u*p.c+v*p.s));
   if((u-p.c*d)**2+(v-p.s*d)**2<(p.r+margin)**2)return true
  }
  return false
 }
 function contains(x,z){
  if(D.k!=='seu')return false;
  return byYanhu(x,z,.278)||inside(D,x,z)||near(x,z,plans.get(D)?.walks,1.846)||near(x,z,plans.get(D)?.bridge,.778)
 }
 function noLamp(x,z){
  return D.k==='seu'&&(inside(D,x,z)||near(x,z,plans.get(D)?.bridge,1.063))
 }
 // A bank must not cut across a terrain triangle. Subdivide at the
 // terrain grid and its diagonals, just as for the water surface itself.
 function edge(f){
  const plan=plans.get(D);if(!plan)return;
  cars();
  const sheet=new Batch(),dx=D.r*2/(D.g-1);
  const point=([x,z],y)=>[x,height(x,z)+y,z];
  const grass=[0x586744,0x626d4b,0x59674a,0x5f7150];
  const masonry=[0xb1a793,0xa6a297,0xb1aea2,0xb2ab9d];
  const cuts=(a,b)=>{
   const ts=[0,1];
   function grid(x,u){
    const lo=Math.min(x,u),hi=Math.max(x,u);
    for(let k=Math.floor(lo/dx)+1;k*dx<hi;k++)ts.push((k*dx-x)/(u-x))
   }
   grid(a[0],b[0]);grid(a[1],b[1]);grid(a[0]+a[1],b[0]+b[1]);
   return ts.sort((p,q)=>p-q)
  };
  function tuft(x,z,l,t,k){
   const y=height(x,z),c=grass[k%4],scale=.43+.22*Math.cos(k*343.37);
   for(let j=0;j<7;j++){
    const u=.153*Math.sin(j*1.47+k),v=(j-3)*.128;
    const X=x+u*l-v*t,Z=z+v*l+u*t;
    const h=scale*(.86+.22*Math.sin(3*j+k));
    sheet.tri([X-.036,y-.022,Z+.03],[X+.044,y-.022,Z-.038],[X+u*.86,y+h,Z+v*.31],j%3?c:0x899550)
   }
  }
  // A low curb returns along the deck and meets the water's edge.
  // Conform each landing to the existing terrain. Do not bend the
  // longitudinal carriageway or insert a new shortcut in the road graph.
  for(const [x,z,w,start,end]of crossings){
   const q=w*.5,top=.16;
   groundPatch(sheet,(start+end)*.5,z,end-start,w-.024,0,top,0xc1bcae);
   groundPatch(sheet,(start+end)*.5,z,end-start-.114,w-.998,0,top+.009,0xb0a999);
   for(let side of [-1,1]){
    const Z=z+(q-.181)*side;
    for(let j=-4;j<=4;j++){
     const X=x+j*1.274,H=height(X,Z);
     f.box(X,H+.272,Z,1.273,.469,.361,0x95938b,0);
     f.box(X,H+.529,Z,1.249,.084,.413,0xdad3bd,0)
    }
    for(const X of [x-5.551,x+5.551]){
     const H=height(X,Z);
     f.box(X,H+.411,Z,.428,.782,.489,0xa4a39d,0);
     f.box(X,H+.799,Z,.498,.108,.558,0xdfd6c3,0)
    }
   }
   for(const X of [x-4.515,x+4.515])groundPatch(sheet,X,z,.125,w-1.045,0,.175,0x777568)
  }
  // Crossing of the eastern extension of Jiyin. The bridge is wide
  // and nearly square to the channel, aligned with the approach road.
  groundPatch(sheet,1182.709,-862.931,37.472,40.475,-.042,.052,0x838483);
  for(const m of [-1,1])for(let j=-4;j<=4;j++){
   const X=1182.709+m*18.516+.048*j,Z=-862.931-m*.691+1.382*j,H=height(X,Z);
   f.box(X,H+.244,Z,.443,.524,1.389,0x97958e,.031);
   f.box(X,H+.523,Z,.478,.113,1.351,0xd8d1bb,.031)
  }
  let counter=0;
  for(const {nodes,shores} of plan.plots){
   for(const [j,bank] of shores.entries()){
    const q=j?1:-1;
    for(let i=1;i<bank.length;i++){
     const a=bank[i-1],b=bank[i],p=nodes[i-1],r=nodes[i];
     const w=cuts(a,b),vec=(t,d)=>[lerp(a[0],b[0],t)+lerp(p.nx,r.nx,t)*d*q,
       lerp(a[1],b[1],t)+lerp(p.nz,r.nz,t)*d*q];
     for(let k=1;k<w.length;k++){
      const t=w[k-1],u=w[k];if(u-t<1e-6)continue;
      const A=vec(t,-.053),B=vec(u,-.053),C=vec(t,.246),E=vec(u,.246);
      const soft=A[0]>891&&A[0]<948&&A[1]> -644&&A[1]<558;
      const P=point(A,soft?.037:.189),Q=point(B,soft?.037:.189),R=point(E,soft?.074:.173),S=point(C,soft?.074:.173);
      const id=(counter++*353+21)%5791;
      sheet.quad(point(A,-.024),point(B,-.024),Q,P,0x625f53);
      sheet.quad(P,Q,R,S,soft?0x82944c:masonry[id%4]);
      sheet.quad(S,R,point(vec(u,.975),-.021),point(vec(t,.975),-.021),soft?0x8a9b56:grass[id%4]);
      if(id%5===1&&Math.hypot(A[0]-B[0],A[1]-B[1])>1.55){
       const [x,z]=vec((u+t)*.5,.587);
       tuft(x,z,q*p.nx,q*p.nz,id)
      }
     }
    }
   }
  }
  SEUEastBank.draw(f,sheet);
  const mat=seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving');
  const obj=sheet.build(mat,false,false);obj.name='Jiulonghu · perimeter channels';partition(obj,203,462)
 }
 // The east watercourse has a grass berm, mixed-height marginal
 // reeds and occasional clusters in the channel. Keep the culverts,
 // paths and the two approaches to the east gate free of vegetation.
 function planting(k){
  const plan=plans.get(D);if(!plan)return;
  const tint=[0x558537,0x588338,0x6e9949,0x778f36,0x8da849];
  for(const {nodes,shores}of plan.plots){
   for(let i=0;i+1<nodes.length;i++){
    const p=nodes[i],r=nodes[i+1];
    if(p.x<891||r.x<891||p.z< -660||r.z>601||p.x>942)continue;
    for(const side of [0,1]){
     const bank=shores[side],[u,v]=bank[i],[x,z]=bank[i+1],d=Math.hypot(x-u,z-v);
     const t=k.site(u,v,Math.atan2(z-v,x-u)),sign=side?1:-1;
     const lo=Math.max(2,Math.round(d/5.61));
     for(let j=0;j<lo;j++){
      const b=d*(j+.5)/lo,[X,Z]=t.pt(b,0),m=Math.round(Math.abs(Z*2.31))+i*3+side;
      if(Z< -631||Z>563||Z> -44&&Z<36||m%7<=1||motorRoad(X,Z,null,2.771))continue;
      const a=Math.min(4.789,d/lo)*(.491+.061*(m%9)),h=.328+.051*(m%7);
      k.garden.bed(t,b,.248*sign,a,.982,h,'sedge',tint,.038);
      if(m%5>2)k.garden.bed(t,b+.438,-.412*sign,a*.725,.77,h+.136,'sedge',tint);
      if(!side&&m%11===1&&Z<475){
       k.garden.bed(t,b,-sign*(p.w-.309),2.774,1.616,.987,'sedge',tint);
       k.garden.bed(t,b+.721,-sign*(p.w-.837),2.146,1.673,.728,'sedge',tint)
      }
     }
    }
   }
  }
 }
 // Give the contact grid separate bounds for each bend instead of
 // indexing a long L-shaped river in thousands of unrelated cells.
 function bounds(poly,visit){
  const strips=plans.get(D)?.bounds.get(poly);
  if(!strips)return false;
  for(const [x,z,u,v]of strips)visit(x,z,u,v);
  return true
 }
 // The strip of trees is denser on the industrial bank than at
 // the foot of the kerb. Leave the four entrances and the stop open.
 function eastGrove(add){
  const plan=plans.get(D);if(!plan)return;
  const plant=(x,z,n)=>{
   if(access(x,z,3.18)||contains(x,z)||motorRoad(x,z,null,3.234)||SEUAvenues.reserve(x,z))return;
   if(visibleTrees.some(([u,v])=>Math.abs(u-x)<4.1&&Math.abs(v-z)<4.1))return;
   add(x,z,n,1)
  };
  for(const [,ps]of eastSide.slice(0,6)){
   for(let j=1;j<ps.length;j++){
    const [x,z,w]=ps[j-1],[X,Z,W]=ps[j],N=Math.max(1,Math.round((Z-z)/6.143));
    for(let i=0;i<N;i++){
     const t=(i+.583)/N,u=lerp(x,X,t)+lerp(w,W,t),v=lerp(z,Z,t);
     const m=Math.abs(Math.round(v*5.383))%19;
     plant(u+2.225+.057*m,v,79+m);
     if(m%4!==1)plant(u+8.449-.93*Math.cos(v),v+2.46,86+m)
    }
   }
  }
  for(const p of plan.yan.slice(1)){
   for(let x=p.x+4.763,i=0;x<p.u;x+=9.172,i++){
    if(x<990||Math.abs(x-1101)<14||Math.abs(x-1312)<10||Math.abs(x-1215)<8)continue;
    plant(...p.at(x,-12.174),78+(i*17)%18);
    if(x<1380)plant(...p.at(x,11.867),64+(i*7)%18)
   }
  }
 }
 function cars(){
  if(!plans.get(D)?.yan.length)return;
  for(const [x,z,a,occupied,lot]of streetData.seu.parking){
   if(!occupied||lot!=='yanhu'&&lot!=='east-bank'&&lot!=='ju-river')continue;
   const c=Math.cos(a),s=Math.sin(a),h=height(x,z);
   const poly=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+2.247*c*u-.923*s*v,z+2.247*s*u+.923*c*v]);
   addShape(poly,h-.137,h+1.38)
  }
 }
 const replaced=ps=>!!plans.get(D)?.channelLines.has(ps);
 return {prepare,contains,edge,bounds,bankEdge,bankTree,eastGrove,noLamp,replaced,planting}
})();
