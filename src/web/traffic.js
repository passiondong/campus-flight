'use strict';
const paints=[0xe8eceb,0xe1e3df,0x526778,0x95999c,0x293640,0x2b4a66,0xf8f2e8,0x94989c,0xddd2bf,0xb54233,0x426868];
const shuttleLivery={nwpu:0x316884,xdu:0x326c9e,seu:0xffffff,ntu:0x1564be,nus:0xf77f19};
function laneLevel(x,z,hint){
 const high=SeaDrive.level(x,z,hint);
 if(high!==null)return high-.057;
 const h0=Liangjiang.grade(x,z)??SEUAvenues.grade(x,z);if(h0!==null)return h0;
 let h=height(x,z),grid=surfaceCells.get(cellAt(x,z));
 if(!grid)return h;
 for(let e of grid.paths){
  if(!e.raised||e.viaduct||e.lift<.052)continue;
  let u=x-e.x,v=z-e.z,t=e.c*u+e.s*v;
  if(t>=0&&t<=e.l&&Math.abs(e.c*v-e.s*u)<e.r+.43)return h+roadLift(t+e.t,e.length,e.lake)
 }
 return h
}
function vehiclePose(m,x,z,dx,dz,y,size=1){
 // Align axles and wheel contact patches with the terrain even on Kent Ridge.
 const a=Math.atan2(dx,-dz);
 const pitch=Math.atan2(laneLevel(x+dx,z+dz,a)-laneLevel(x-dx,z-dz,a),2);
 const roll=Math.atan2(height(x+dz,z-dx)-height(x-dz,z+dx),2);
 m.position.set(x,y,z);m.rotation.set(roll,-Math.atan2(dz,dx),pitch,'YZX');
 m.scale.setScalar(size);m.updateMatrix();return m.matrix
}
let fleet=[],runningLights=[],garageRows=[];
function parkedCars(data){
 const lines=new Batch(),rows=[];
 for(let [x,z,a,occupied,lot] of data.parking){
  let c=Math.cos(a),s=Math.sin(a);
  const at=(u,v)=>{
   const X=x+u*c-v*s,Z=z+u*s+v*c;
   return [X,height(X,Z)+.052,Z]
  };
  // Cars by the Juyuan track and canal stand parallel to the kerb, without
  // the U-shaped markings used in the off-street parking courts.
  if(lot!=='ju-track'&&lot!=='ju-river'){
   for(let v of [-1.36,1.36])lines.quad(at(-2.42,v-.05),at(2.42,v-.05),at(2.42,v+.05),at(-2.42,v+.05),0xe6e2cc);
   lines.quad(at(-2.42,-1.36),at(-2.42,1.36),at(-2.32,1.36),at(-2.32,-1.36),0xe6e2cc);
  }
  if(!occupied)continue;
  const added=D.k==='seu'&&(lot==='xinghua'||lot==='nangong'||lot==='no23'||lot==='yanhu'||lot==='wv-lab'||lot==='east-bank'||lot==='hall-solar'||lot==='ju-track'||lot==='ju-river');
  let shade=added?paints[Math.abs(Math.round(x*17+z))%paints.length]:pick(paints);
  let A=a+(added?(Math.cos(x)>.1?PI:0):(rand()<.43?PI:0)+(rand()-.5)*.065),h=height(x,z)+.066;
  const row=[x,h,z,1,1,1,shade,-A];
  row.detail={x,y:h,z,color:shade,id:garageRows.length,parked:true,parts:[]};
  garageRows.push(row.detail);rows.push(row)
 }
 if(D.k==='seu')jiaoParking(rows);
 if(D.k==='nus')ScienceArrival.parking(rows);
 const painted=lines.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),false,false);
 if(painted)partition(painted,435,378);
 if(!rows.length)return;
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const simple=vehicleModel(false,true);
 for(let type of ['body','trim']){
  // Bin stationary cars by lot. Each bin needs only two draw calls.
  let groups=new Map(),m=new T.Object3D();
  for(let row of rows){
   let key=Math.floor(row[0]/385)*1000+Math.floor(row[2]/385);
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(row)
  }
  for(let group of groups.values()){
   let o=instances(group,simple[type],mat,false);
   let white=new T.Color(0xffffff);
   for(let [i,[x,y,z,,,,,a]] of group.entries()){
    const record=group[i].detail;
    record.matrix=vehiclePose(m,x,z,Math.cos(a),-Math.sin(a),y,1).clone();
    record.parts.push({o,i});o.setMatrixAt(i,record.matrix);
    if(type==='trim')o.setColorAt(i,white)
   }
   o.computeBoundingSphere();sectors.push({o,center:o.boundingSphere.center,limit:528,radius:o.boundingSphere.radius})
  }
 }
}
function loopSampler(pts){
 let path=segments(pts),edges=path.out,total=path.length;
 // Each walker or car keeps an independent cursor on this loop. In the
 // common case the centre and both steering probes lie on the same edge.
 // Retain binary search for arbitrary seeks, reversals and wraparound.
 function point(d,cursor,out){
  d=(d+total)%total;
  let lo=cursor?.sampleEdge||0;
  if(lo>=edges.length||edges[lo].t>d||lo+1<edges.length&&edges[lo+1].t<=d){
   let hi=edges.length;lo=0;
   while(lo+1<hi){
    let i=(lo+hi)>>1;
    if(edges[i].t>d)hi=i;else lo=i
   }
  }
  if(cursor)cursor.sampleEdge=lo;
  const v=edges[lo],p=out||[0,0],u=d-v.t;
  p[0]=v.x+v.c*u;p[1]=v.z+v.s*u;return p
 }
 return {point,total,edges}
}
// The same circular route is shared by several vehicles. Gather the
// heading change across the wheelbase at ~1 m intervals. A pair of
// squared-speed passes brakes before the corner and eases off afterwards,
// including when the bend crosses the index seam.
function trafficRoute(pts){
 const route=loopSampler(pts),s=route.total;
 if(s<1){route.limit=()=>1;return route}
 const n=Math.ceil(s),step=s/n,caps=new Float32Array(n);
 const edges=route.edges;
 let last=edges.at(-1);
 for(const e of edges){
  const turn=Math.abs(Math.atan2(e.s*last.c-e.c*last.s,e.c*last.c+e.s*last.s));
  if(turn>.003){
   const end=Math.floor((e.t+2.39)/step);
   for(let j=Math.ceil((e.t-2.39)/step);j<=end;j++)caps[(n*4+j)%n]+=turn
  }
  last=e
 }
 for(let j=0;j<n;j++)caps[j]=caps[j]>.065?Math.max(4.41,Math.min(81,9.8/caps[j])):81;
 for(let j=2*n-1;j>=0;j--){
  const i=j%n;caps[i]=Math.min(caps[i],caps[(i+1)%n]+step*4.64)
 }
 for(let j=0;j<2*n;j++){
  const i=j%n;caps[i]=Math.min(caps[i],caps[(i+n-1)%n]+step*3.42)
 }
 for(let j=0;j<n;j++)caps[j]=Math.sqrt(caps[j]);
 route.limit=d=>{
  const t=d/step,v=Math.floor(t),a=(v%n+n)%n;
  return caps[a]+(caps[a+1===n?0:a+1]-caps[a])*(t-v)
 };
 return route
}
function cars(){
 let saved=seed;seed=8837;
 fleet=[];runningLights=[];garageRows=[];
 const data=streetData[D.k];
 parkedCars(data);
 for(let [length,major,pts] of data.drives){
  const route=trafficRoute(pts),offset=route.total*rand(),speed=(major>.59?7:4.75)+1.67*rand();
  const count=Math.max(1,Math.round(length/(tropic?195:299)));
  for(let i=0;i<count;i++){
   let shuttle=i===0&&length>881&&major>.63;
   const d=(offset+((i+rand()*.41)/count)*route.total)%route.total;
   traffic.push({d,route,speed,shuttle,color:shuttle?shuttleLivery[D.k]:pick(paints)})
  }
 }
 if(D.k==='nus')traffic.push(CampusShuttle.loop());
 window.RoadFleet?.spawn();
 for(let [id,t] of traffic.entries())Object.assign(t,{id,v:t.v??Math.min(t.speed,t.route.limit(t.d)),spin:0,w:t.shuttle?1.15:.94,l:t.shuttle?4.51:2.23,matrix:new T.Matrix4()});
 for(let shuttle of [false,true]){
  const rows=traffic.filter(v=>v.shuttle===shuttle);
  if(!rows.length)continue;
  const coach=shuttle&&D.k==='seu',copies=coach?rows.concat({color:0xffffff}):rows;
  const local=shuttle&&(D.k==='ntu'||D.k==='nus');
  const geo=coach?SEUCoach.model():local?CampusShuttle.model():vehicleModel(shuttle);
  const layer=[];
  for(let key of ['body','trim','light']){
   let mat=key==='light'?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
   let o=instances(copies.map(v=>[0,0,0,1,1,1,key==='body'?v.color:0xffffff,0]),geo[key],mat,false);
   if(coach)SEUCoach.parked(o,rows.length);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);
   o.frustumCulled=false;trafficGroups.push([o]);layer.push(o)
  }
  if(coach||local){
   const panel=coach?SEUCoach.panel():CampusShuttle.panel();
   const o=instances(copies.map(()=>[0,0,0,1,1,1,0xffffff,0]),panel.geo,panel.mat,false);
   if(coach)SEUCoach.parked(o,rows.length);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;
   trafficGroups.push([o]);layer.push(o)
  }
  for(let beam of [false,true]){
   const {geo,mat}=lightPatch(shuttle,beam);
   const o=instances((coach&&!beam?copies:rows).map(v=>[0,0,0,1,1,1,0xffffff,0]),geo,mat,false);
   if(coach&&!beam)SEUCoach.parked(o,rows.length);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;
   trafficGroups.push([o]);layer.push(o);
   if(beam)runningLights.push(o)
  }
  fleet.push({rows,layer});
 }
 seed=saved;drive(0)
}
const carTransform=new T.Object3D(),tyreProbe=[0,0];
function drive(dt){
 window.RoadFleet?.before(dt);
 for(let o of runningLights){o.visible=night.value>.05;o.material.opacity=.54*night.value}
 for(let {rows,layer} of fleet){
  for(let [i,t] of rows.entries()){
   const {point,total}=t.route;
   if(t.stop!==undefined)CampusShuttle.approach(t,dt);
   t.d=(t.d+t.v*dt)%total;
   t.spin=(t.spin+t.v*dt/.336)%tau;
   let d=t.d,look=t.shuttle?2.6:1.36;
   const [a,b]=point(d-look,t,tyreProbe),[u,v]=point(d+look,t,tyreProbe),[X,Z]=point(d,t,tyreProbe);
   const L=Math.max(.01,Math.hypot(u-a,v-b)),dx=(u-a)/L,dz=(v-b)/L;
   const x=lerp(X,(u+a)/2,.62)-dz*(t.bias||0),z=lerp(Z,(b+v)/2,.62)+dx*(t.bias||0);
   const dir=Math.atan2(dx,-dz),y=(laneLevel(a,b,dir)+laneLevel(u,v,dir))*.5+.066;
   const h=dir,matrix=vehiclePose(carTransform,x,z,dx,dz,y);
   t.lock=t.h===undefined?0:clamp(Motor.turn(t.h,h)*2.65/Math.max(.01,dt*t.v),-.55,.55);
   t.x=x;t.y=y;t.z=z;t.dx=dx;t.dz=dz;t.h=h;t.matrix.copy(matrix);
   t.layer=layer;t.ix=i;
   for(let j=0;j<layer.length;j++)layer[j].setMatrixAt(i,t.hidden||t.proxy&&j<3?RoadFleet.blank:matrix)
  }
  for(let obj of layer)obj.instanceMatrix.needsUpdate=true
 }
}
