'use strict';
const paints=[0xe8eceb,0xe1e3df,0x526778,0x95999c,0x293640,0x2b4a66,0xf8f2e8,0x94989c,0xddd2bf,0xb54233,0x426868];
const shuttleLivery={xdu:0x326c9e,seu:0x186650,ntu:0x943137,nus:0xe77c46};
function laneLevel(x,z){
 let h=height(x,z),grid=surfaceCells.get(cellAt(x,z));
 if(!grid)return h;
 for(let e of grid.paths){
  if(!e.raised||e.lift<.052)continue;
  let u=x-e.x,v=z-e.z,t=e.c*u+e.s*v;
  if(t>=0&&t<=e.l&&Math.abs(e.c*v-e.s*u)<e.r+.43)return h+roadLift(t+e.t,e.length,e.lake)
 }
 return h
}
function vehiclePose(m,x,z,dx,dz,y,size=1){
 // Align axles and wheel contact patches with the terrain even on Kent Ridge.
 const pitch=Math.atan2(laneLevel(x+dx,z+dz)-laneLevel(x-dx,z-dz),2);
 const roll=Math.atan2(height(x+dz,z-dx)-height(x-dz,z+dx),2);
 m.position.set(x,y,z);m.rotation.set(roll,-Math.atan2(dz,dx),pitch,'YZX');
 m.scale.setScalar(size);m.updateMatrix();return m.matrix
}
let fleet=[],runningLights=[];
function parkedCars(data){
 const lines=new Batch(),rows=[];
 for(let [x,z,a,occupied] of data.parking){
  let c=Math.cos(a),s=Math.sin(a);
  const at=(u,v)=>{
   const X=x+u*c-v*s,Z=z+u*s+v*c;
   return [X,height(X,Z)+.052,Z]
  };
  for(let v of [-1.36,1.36])lines.quad(at(-2.42,v-.05),at(2.42,v-.05),at(2.42,v+.05),at(-2.42,v+.05),0xe6e2cc);
  lines.quad(at(-2.42,-1.36),at(-2.42,1.36),at(-2.32,1.36),at(-2.32,-1.36),0xe6e2cc);
  if(!occupied)continue;
  let shade=pick(paints),A=a+(rand()<.43?PI:0)+(rand()-.5)*.065,h=height(x,z)+.066;
  rows.push([x,h,z,1,1,1,shade,-A])
 }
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
    o.setMatrixAt(i,vehiclePose(m,x,z,Math.cos(a),-Math.sin(a),y,1));
    if(type==='trim')o.setColorAt(i,white)
   }
   o.computeBoundingSphere();sectors.push({o,center:o.boundingSphere.center,limit:528,radius:o.boundingSphere.radius})
  }
 }
}
function loopSampler(pts){
 let path=segments(pts),edges=path.out,total=path.length;
 function point(d){
  d=(d+total)%total;
  let lo=0,hi=edges.length;
  while(lo+1<hi){
   let i=(lo+hi)>>1;
   if(edges[i].t>d)hi=i;else lo=i
  }
  let v=edges[lo];return [v.x+v.c*(d-v.t),v.z+v.s*(d-v.t)]
 }
 return {point,total}
}
function cars(){
 let saved=seed;seed=8837;
 fleet=[];runningLights=[];
 const data=streetData[D.k];
 parkedCars(data);
 for(let [length,major,pts] of data.drives){
  const route=loopSampler(pts),offset=route.total*rand(),speed=(major>.59?7:4.75)+1.67*rand();
  const count=Math.max(1,Math.round(length/(tropic?195:299)));
  for(let i=0;i<count;i++){
   let shuttle=i===0&&length>881&&major>.63;
   const d=(offset+((i+rand()*.41)/count)*route.total)%route.total;
   traffic.push({d,route,speed,shuttle,color:shuttle?shuttleLivery[D.k]:pick(paints)})
  }
 }
 for(let shuttle of [false,true]){
  const rows=traffic.filter(v=>v.shuttle===shuttle);
  if(!rows.length)continue;
  const geo=vehicleModel(shuttle);
  const layer=[];
  for(let key of ['body','trim','light']){
   let mat=key==='light'?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
   let o=instances(rows.map(v=>[0,0,0,1,1,1,key==='body'?v.color:0xffffff,0]),geo[key],mat,false);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);
   o.frustumCulled=false;trafficGroups.push([o]);layer.push(o)
  }
  for(let beam of [false,true]){
   const {geo,mat}=lightPatch(shuttle,beam);
   const o=instances(rows.map(v=>[0,0,0,1,1,1,0xffffff,0]),geo,mat,false);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;
   trafficGroups.push([o]);layer.push(o);
   if(beam)runningLights.push(o)
  }
  fleet.push({rows,layer});
 }
 seed=saved;drive(0)
}
const carTransform=new T.Object3D();
function drive(dt){
 for(let o of runningLights){o.visible=night.value>.05;o.material.opacity=.54*night.value}
 for(let {rows,layer} of fleet){
  for(let [i,t] of rows.entries()){
   const {point,total}=t.route;
   t.d=(t.d+t.speed*dt)%total;
   let d=t.d,look=t.shuttle?2.6:1.36;
   const [a,b]=point(d-look),[u,v]=point(d+look),[X,Z]=point(d);
   const L=Math.max(.01,Math.hypot(u-a,v-b)),dx=(u-a)/L,dz=(v-b)/L;
   const x=lerp(X,(u+a)/2,.62),z=lerp(Z,(b+v)/2,.62);
   const y=(laneLevel(a,b)+laneLevel(u,v))*.5+.066;
   const matrix=vehiclePose(carTransform,x,z,dx,dz,y);
   for(let obj of layer)obj.setMatrixAt(i,matrix)
  }
  for(let obj of layer)obj.instanceMatrix.needsUpdate=true
 }
}
