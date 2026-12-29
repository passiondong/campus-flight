'use strict';
// Real rolling wheels and paint/glass/trim in two draws per nearby car. The parked
// and distant models share the same bays and lane positions at every detail level.
const StreetCoach=(()=>{
 const cache=new Map(),names=['hatchback','suv','estate-car'];
 // At a distance the tyre bevels and panel folds are smaller than a
 // pixel. Keep a shared intermediate shell for each traffic type. Axles
 // stay isolated from the body, including where a tyre meets the wing.
 // Neighbouring paint and trim use the same position but keep separate
 // material, normals and brake-light attributes at the shared edge.
 const pitch=.045;
 function streetShell(full,parts){
  const attrs=full.attributes,p=attrs.position.array,n=attrs.position.count;
  const cells=new Map(),anchors=new Uint32Array(n),error=new Float32Array(n);
  const cellOf=new Uint32Array(n),ids=new Uint32Array(n),pick=[];
  const indices=[],ix=full.index.array;
  let head=0;
  for(const [end,wheel,light] of parts){
   const size=light?.014:wheel?.035:pitch;
   for(let j=head;j<end;j++){
    const x=p[3*j]/size,y=p[3*j+1]/size,z=p[3*j+2]/size;
    const a=Math.round(x),b=Math.round(y),c=Math.round(z);
    const key=(((light?6:wheel)*512+a)*512+b)*512+c;
    let i=cells.get(key);
    const cost=(x-a)**2+(y-b)**2+(z-c)**2;
    if(i===undefined){i=cells.size;cells.set(key,i);anchors[i]=j;error[i]=cost}
    else if(cost<error[i]){anchors[i]=j;error[i]=cost}
    cellOf[j]=i
   }
   head=end
  }
  const group=new Map(),normal=attrs.normal.array;
  head=0;
  for(const [end] of parts){
   group.clear();
   for(let j=head;j<end;j++){
    const base=j*3;
    const axis=(Math.round(normal[base])+1)*9+(Math.round(normal[base+1])+1)*3+Math.round(normal[base+2])+1;
    const key=cellOf[j]*27+axis;
    let i=group.get(key);
    if(i===undefined){i=pick.length;group.set(key,i);pick.push(j)}
    ids[j]=i
   }
   head=end
  }
  for(let j=0;j<ix.length;j+=3){
   const a=ix[j],b=ix[j+1],c=ix[j+2];
   if(cellOf[a]===cellOf[b]||cellOf[b]===cellOf[c]||cellOf[c]===cellOf[a])continue;
   indices.push(ids[a],ids[b],ids[c])
  }
  const out=new T.BufferGeometry();
  for(const key of Object.keys(attrs)){
   const old=attrs[key].array,arr=new Float32Array(pick.length*3);
   for(let j=0;j<pick.length;j++){
    const i=3*(key==='position'?anchors[cellOf[pick[j]]]:pick[j]);
    arr[3*j]=old[i];arr[3*j+1]=old[i+1];arr[3*j+2]=old[i+2]
   }
   out.setAttribute(key,new T.BufferAttribute(arr,3))
  }
  out.setIndex(indices);out.boundingSphere=full.boundingSphere;
  return out
 }
 async function load(name){
  const data=await FleetArt.model(name),o=data.scene;
  o.updateMatrixWorld(true);
  const parts=[],axes=new Map(),hull={p:[],n:[],i:[],t:[],a:[],c:[]},windowPane={p:[],n:[],i:[]};
  const v=new V(),norm=new T.Matrix3(),color=new T.Color(),pivot=new V();
  o.traverse(m=>{
   if(!m.isMesh)return;
   const mat=m.material,key=mat.name,glass=key==='glass',paint=key.startsWith('paint');
   const geo=m.geometry,position=geo.attributes.position,normal=geo.attributes.normal;
   const bucket=glass?windowPane:hull,start=bucket.p.length/3;
   norm.getNormalMatrix(m.matrixWorld);
   const axis=(()=>{for(let a=m;a;a=a.parent)if(/^wheel_(FL|FR|RL|RR)$/.test(a.name))return a})();
   const kind=paint?1:/^(light_rear|lamp_red)/.test(key)?2:/^(light_front|projector)/.test(key)?3:0;
   color.copy(mat.color);
   if(key==='tire')color.set(0x282b2e);
   if(key==='interior')color.set(0x323d43);
   if(key==='leather')color.set(0x353638);
   if(key==='rim_machined')color.set(0xe3e7eb);
   if(kind===2)color.set(0xbc181a);
   if(kind===3)color.set(0xe0e8e5);
   if(axis)axis.getWorldPosition(pivot);
   else pivot.set(0,0,0);
   if(!glass){
    if(axis&&!axes.has(axis))axes.set(axis,axes.size+1);
    parts.push([start+position.count,axes.get(axis)||0,kind>1||/^(reflector|lens)/.test(key)])
   }
   for(let j=0;j<position.count;j++){
    v.fromBufferAttribute(position,j).applyMatrix4(m.matrixWorld);bucket.p.push(v.x,v.y,v.z);
    v.fromBufferAttribute(normal,j).applyMatrix3(norm).normalize();bucket.n.push(v.x,v.y,v.z);
    if(!glass){
     bucket.a.push(pivot.x,pivot.y,pivot.z);
     bucket.t.push(kind,paint?.62:mat.metalness,paint?.228:mat.roughness);
     bucket.c.push(color.r,color.g,color.b)
    }
   }
   for(let j=0;j<(geo.index?.count||position.count);j++)bucket.i.push(start+(geo.index?geo.index.getX(j):j))
  });
  function combine(bucket){
   const out=new T.BufferGeometry();
   for(let [key,arr] of [['position',bucket.p],['normal',bucket.n],['axle',bucket.a],['finish',bucket.t],['color',bucket.c]]){
    if(arr)out.setAttribute(key,new T.Float32BufferAttribute(arr,3))
   }
   out.setIndex(bucket.i);out.computeBoundingSphere();return out
  }
  const frame=combine(hull);
  return {frame,street:streetShell(frame,parts),glass:combine(windowPane)}
 }
 async function prepare(){
  for(const name of names)if(!cache.has(name))cache.set(name,load(name));
  return Promise.all(names.map(k=>cache.get(k)))
 }
 function material(u){
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.4});
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,u);
   s.vertexShader=`attribute vec3 axle,finish;
    uniform float angle,lock;
    varying vec3 vFinish;
    vec3 articulate(vec3 v){
     if(axle.y==0.)return v;
     float a=cos(angle),b=sin(angle);
     v.yz=mat2(a,b,-b,a)*v.yz;
     if(axle.z>0.){
      float c=cos(lock),d=sin(lock);
      v.xz=mat2(c,d,-d,c)*v.xz;
     }
     return v;
    }
    `+s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
     objectNormal=articulate(objectNormal);`).replace('#include <begin_vertex>',`#include <begin_vertex>
     transformed=articulate(transformed-axle)+axle;
     vFinish=finish;`);
   s.fragmentShader=`uniform vec3 coat;
    uniform vec2 lamps;
    varying vec3 vFinish;
    `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     if(abs(vFinish.x-1.)<.1)diffuseColor.rgb=coat;
     if(abs(vFinish.x-2.)<.1)totalEmissiveRadiance+=vec3(1.,.024,.003)*lamps.y;
     if(abs(vFinish.x-3.)<.1)totalEmissiveRadiance+=vec3(1.,.96,.81)*lamps.x;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=max(.08,vFinish.z);')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=vFinish.y;')
  };
  return m
 }
 class DetailedCar{
  constructor(record,library,parent){
   const idx=(record.id+Math.floor(record.color/257))%3;
   const obj=this.model=library[idx];this.name=names[idx];
   const root=this.root=new T.Group();root.matrixAutoUpdate=false;
   root.name='Street · '+this.name;
   const body=this.body=new T.Group();
   body.rotation.y=PI*.5;root.add(body);parent.add(root);
   this.u={coat:{value:new T.Color(record.color)},lamps:{value:new T.Vector2()},angle:{value:0},lock:{value:0}};
   this.hull=new T.Mesh(obj.frame,material(this.u));
   this.glass=new T.Mesh(obj.glass,new T.MeshStandardMaterial({color:0x293e49,transparent:true,opacity:.55,
    metalness:.62,roughness:.16,depthWrite:false}));
   this.glass.renderOrder=3;this.hull.receiveShadow=this.glass.receiveShadow=true;
   body.add(this.hull,this.glass);
   if(record.parked){
    const shade=this.shade=FleetArt.shadow(3.49,6.79,.85);body.add(shade)
   }
  }
  display(t,d){
   this.root.matrix.copy(t.matrix);this.root.matrixWorldNeedsUpdate=true;
   const body=this.model;
   const scale=Math.abs(camera.projectionMatrix.elements[5])*renderer.domElement.height*.5;
   const threshold=Math.max(27,scale*.053)+(this.hull.geometry===body.street?0:4);
   this.hull.geometry=FramePace.adaptive&&!CampusLens.active&&!SocialView.active&&d>threshold*threshold?body.street:body.frame;
   this.u.angle.value=t.spin||0;
   this.u.lock.value=Motor.blend(this.u.lock.value,t.lock||0,.44,1);
   const nc=night.value,k=t.parked?0:1;
   this.u.lamps.value.set(k*(.14+nc*2.55),k*(t.braking||t.v<.3?2.25:.066+nc*.56));
   const dim=lights==='night'?.12:lights==='gold'?.54:winter?.51:.78;
   this.hull.material.envMapIntensity=dim;this.glass.material.envMapIntensity=dim*1.37;
   if(t.parked)return;
   const near=d<[17,31,38][quality]**2;
   if(near&&!this.pilot){
    this.root.updateMatrixWorld(true);
    this.pilot=new SeatedDriver(this,{type:this.name==='suv'?'suv':'sedan',steer:0,roll:0});
    this.glass.material.opacity=.38
   }
   if(this.pilot){
    if(d>51**2){this.pilot.dispose();this.pilot=null;this.glass.material.opacity=.55}
    else{this.pilot.car.steer=t.lock;this.pilot.update(0,false)}
   }
  }
  clear(){
   this.pilot?.dispose();this.root.removeFromParent();
   SurfaceStream.retire(this.hull.material);SurfaceStream.retire(this.glass.material);
   if(this.shade){SurfaceStream.retire(this.shade.material);this.shade.geometry.dispose()}
  }
 }
 return {prepare,DetailedCar}
})();

// SAT for oriented footprints in east/south metres. All callers pass the forward
// unit vector (dx,dz). A positive margin expands both axes by that much.
function overlapCars(ax,az,u,v,l,w,b,extra=0){
 const x=b.x-ax,z=b.z-az;
 if(Math.abs(x)>l+b.l+3+extra||Math.abs(z)>l+b.l+3+extra)return false;
 const c=Math.abs(u*b.dx+v*b.dz),s=Math.abs(u*b.dz-v*b.dx);
 return Math.abs(x*u+z*v)<l+b.l*c+b.w*s+extra&&
 Math.abs(z*u-x*v)<w+b.w*c+b.l*s+extra&&
 Math.abs(x*b.dx+z*b.dz)<b.l+l*c+w*s+extra&&
 Math.abs(z*b.dx-x*b.dz)<b.w+w*c+l*s+extra
}
window.RoadFleet={
 blank:new T.Matrix4().makeScale(0,0,0),active:false,nearby:[],shown:new Set(),
 // The existing circuits mostly skirt the east entrance. Close a short loop via
 // the mapped Nangaodong junction and the south arm of the east roundabout.
 spawn(){
  if(D.k!=='seu')return;
  const ring=D.roads[227][2];
  if(!ring||ring.length!==27||ring[0][0]!==751.7)return;
  const pts=[[756.9,1.04],[862.3,-4.56],[865,-4.04],[865.7,-2.91],[866.03,-1.27],[868.1,49.4],[868,51.1],[866.98,52.4],[865,53.2],
    [734.4,60.74],[732.3,60.3],[731.73,59.1],[731.6,57.4],[732.3,27.3],[733.33,24.64],...ring.slice(20,25),[753.87,2.65],[755.22,1.47],[756.9,1.04]];
  const route=loopSampler(pts);
  for(const [d,speed,color] of [[16,6.4,0xc3cbd0],[route.total*.52,6.8,0x8e3428]])
   traffic.push({d,route,speed,shuttle:false,color})
 },
 async init(roads,group){
  this.roads=roads;this.layer=new T.Group();this.layer.name='Traffic detail';
  group.add(this.layer);this.library=await StreetCoach.prepare();this.active=true;
  this.nearby=[];this.shown=new Set();this.clock=0
 },
 dispose(){
  for(const t of this.shown)this.demote(t);
  this.nearby=[];this.active=false;this.layer?.removeFromParent();this.layer=null
 },
 promote(t){
  if(t.proxy)return;
  t.proxy=new StreetCoach.DetailedCar(t,this.library,this.layer);this.shown.add(t);
  if(t.parked)for(const {o,i} of t.parts){o.setMatrixAt(i,this.blank);o.instanceMatrix.needsUpdate=true}
  else for(let j=0;j<3;j++)t.layer[j].setMatrixAt(t.ix,this.blank)
 },
 demote(t){
  if(!t.proxy)return;
  t.proxy.clear();t.proxy=null;this.shown.delete(t);
  if(t.parked)for(const {o,i} of t.parts){o.setMatrixAt(i,t.matrix);o.instanceMatrix.needsUpdate=true}
  else if(!t.hidden)for(let j=0;j<3;j++){t.layer[j].setMatrixAt(t.ix,t.matrix);t.layer[j].instanceMatrix.needsUpdate=true}
 },
 step(dt){
  if(!this.active)return;
  const eye=camera.position,range=[42,69,95][quality],limit=[5,10,15][quality];
  const choices=[];
  const add=t=>{
   const dy=t.y-eye.y;
   const d=(t.x-eye.x)**2+(t.z-eye.z)**2+dy*dy;
   if(d>(range+(t.proxy?9:0))**2||Math.abs(dy)>41)return;
   choices.push([t,d,(t.proxy?.84:1)*(t.parked?1.64:1)*d])
  };
  if(activity)for(const t of traffic)if(!t.shuttle&&!t.hidden)add(t);
  for(const t of garageRows)add(t);
  choices.sort((a,b)=>a[2]-b[2]);
  const next=new Set();
  for(const [t,d] of choices){
   if(next.size>=limit&&d>14**2)break;
   next.add(t);this.promote(t);t.proxy.display(t,d)
  }
  for(const t of this.shown)if(!next.has(t))this.demote(t)
 },
 spawnArea(car){
  // If a user materialises a new car via the garage, relocate traffic under
  // that spawn to the next free position. Do not allow a locked overlap.
  for(let t of traffic){
   if(!overlapCars(car.x,car.z,Math.sin(car.h),-Math.cos(car.h),car.spec.end,car.spec.w,t,.22))continue;
   t.hidden=true;t.d=(t.d+Math.min(t.route.total*.45,126))%t.route.total;t.v=t.speed;t.bias=0
  }
 },
 before(dt){
  if(!this.active||!dt)return;
  this.clock+=dt;
  const car=Journey.car;
  const actor=walking?camera.position:null;
  const origin=Journey.driving&&car?car:camera.position;
  const me=car?{x:car.x,z:car.z,l:car.spec.end,w:car.spec.w,dx:Math.sin(car.h),dz:-Math.cos(car.h),v:car.v}:null;
  const nearby=this.nearby=[];
  for(let t of traffic){
   const d=(origin.x-t.x)**2+(origin.z-t.z)**2;
   if(t.hidden&&d>39**2)t.hidden=false;
   if(d<126**2&&!t.hidden)nearby.push(t);
   else{
    t.v=Motor.blend(t.v,t.speed,2.6,dt);t.bias=0;t.braking=false
   }
  }
  for(let t of nearby){
   let goal=t.speed*(snowAmount.value?.86:rainAmount.value?.92:1),bypass=0;
   const x=t.x,z=t.z,u=t.dx,v=t.dz;
   // A long shuttle sweeping into a narrow arc can physically block both lanes.
   // At a standstill, check the space behind the turning vehicle, let it back out
   // of the junction, and leave the other driver a short window to finish the turn.
   const stuck=Journey.auto&&me&&Math.abs(me.v)<.18&&Math.abs(t.v)<.15&&
    Math.hypot(x-me.x,z-me.z)<(t.shuttle?12.6:9.2)&&me.dx*u+me.dz*v<.55&&
    (x-me.x)*me.dx+(z-me.z)*me.dz>.15;
   t.waited=stuck?(t.waited||0)+dt:0;
   if(t.waited>1.14&&!t.yieldUntil){
    t.back=t.shuttle?5.9:4.95;t.yieldUntil=this.clock+9.68;t.waited=0
   }
   if(t.yieldUntil){
    if(this.clock>t.yieldUntil||!Journey.auto||!me||Math.hypot(x-me.x,z-me.z)>23)t.yieldUntil=0;
    else{
     const behind=p=>p!==t&&!p.indoor&&(x-p.x)*u+(z-p.z)*v>0&&
      Math.abs((z-p.z)*u-(x-p.x)*v)<t.w+(p.w||.44)+.32&&
      (x-p.x)*u+(z-p.z)*v<t.l+(p.l||.42)+1.1;
     const blocked=nearby.some(behind)||StreetLife.people.some(behind)||behind(me);
     const reverse=t.back>0&&!blocked;
     t.v=reverse?Math.max(-2.23,t.v-4.8*dt,-Math.sqrt(7*t.back)):0;
     t.braking=true;t.back+=t.v*dt;continue
    }
   }
   const next=t.route.point(t.d+6.5),dist=Math.hypot(next[0]-x,next[1]-z);
   const bend=Math.abs(u*(next[1]-z)-v*(next[0]-x))/Math.max(1,dist);
   goal*=Math.max(.43,1-bend*1.13);
   const stopAt=(d,extra=0)=>{
    const max=Math.sqrt(Math.max(0,d)*6+extra*extra);
    goal=Math.min(goal,max,d<=0?extra:max)
   };
   const priority=Journey.auto&&t.priorityUntil>this.clock;
   if(priority&&t.role==='yield')stopAt(t.line);
   const body=(b,player)=>{
    if(!b||t===b)return;
    const X=b.x-x,Z=b.z-z;
    if(X*X+Z*Z>34**2)return;
    const along=X*u+Z*v,side=Z*u-X*v;
    if(along<-1)return;
    const dot=b.dx*u+b.dz*v,cross=u*b.dz-v*b.dx;
    if(Math.abs(dot)>.85){
     const gap=along-t.l-b.l;
     if(Math.abs(side)>t.w+b.w+.12)return;
     if(dot<0&&along<22&&Math.abs(side)>.7){
      const e=this.roads.near(t.x,t.z),space=(e?.e.r||0)-t.w-.19;
      const extra=Math.min(.79,Math.max(0,space-(e?.d||0)+Math.abs(t.bias||0)));
      bypass=(side<0?1:-1)*Math.min(extra,Math.max(0,t.w+b.w+.38-Math.abs(side)+Math.abs(t.bias||0)));
      if(Math.abs(side)>t.w+b.w-.04)return
     }
     if(player&&dot<0&&b.v<.5&&along<12&&this.canPass(t,b))return;
     stopAt(gap-1.92,Math.max(0,b.v*dot));
    }else{
     if(Math.abs(side)>13||along<.4)return;
     const closing=-side*cross>0;
     if(!closing&&Math.abs(side)>b.l+t.w+.38)return;
     if(!player&&t.id<b.id&&Math.abs(side)>b.l+t.w+.3)return;
     if(player&&b.v<.5&&along<13&&this.canPass(t,b))return;
     const time=closing?Math.max(0,-side/cross/Math.max(.2,b.v)):0;
     const when=Math.max(0,along/Math.max(1.3,t.v));
     if(Math.abs(side)<b.l+t.w+.87||Math.abs(time-when)<1.7&&time<3.8)
      stopAt(along-t.l-(Math.abs(dot)*b.l+Math.abs(cross)*b.w)-1.47)
    }
   };
   if(!priority||t.role!=='pass')body(me,true);
   for(let other of nearby)body(other,false);
   const pedestrian=p=>{
    if(!p||p.indoor||Math.abs(p.x-x)>23||Math.abs(p.z-z)>23)return;
    const f=(p.x-x)*u+(p.z-z)*v,r=(p.z-z)*u-(p.x-x)*v;
    if(f>0&&Math.abs(r)<t.w+.86)stopAt(f-t.l-1.64)
   };
   pedestrian(actor);
   for(const p of StreetLife.people)pedestrian(p);
   goal=Crossings.cap(x,z,u,v,t.l,goal);
   t.bias=Motor.blend(t.bias||0,bypass,3,dt);
   t.braking=goal<t.v-.27;
   t.v=clamp(goal,t.v-6.7*dt,t.v+2.11*dt);
   if(me&&(me.x-x)*u+(me.z-z)*v>0&&overlapCars(x+t.v*dt*u,z+t.v*dt*v,u,v,t.l,t.w,me,priority&&t.role==='pass'&&me.v<.14?-.018:.075))t.v=0;
   if(t.v<.045)t.v=0
  }
 },
 canPass(t,b){
  for(let i=.25;i<=11.7;i+=.53){
   const [x,z]=t.route.point(t.d+i),[a,c]=t.route.point(t.d+i+1.3);
   const d=Math.hypot(a-x,c-z)||1;
   if(overlapCars(x,z,(a-x)/d,(c-z)/d,t.l,t.w,b,.12))return false
  }
  return true
 },
 contact(x,z,h,car){
  if(!this.active||!activity)return '';
  const u=Math.sin(h),v=-Math.cos(h);
  for(const t of this.nearby){
   if(t.hidden||!overlapCars(x,z,u,v,car.spec.end,car.spec.w,t,-.03))continue;
   if((x-t.x)**2+(z-t.z)**2>(car.x-t.x)**2+(car.z-t.z)**2)continue;
   return t.shuttle?'校车':'车辆'
  }
  return ''
 },
 blocked(x,z,eye=null){
  if(!this.active||!activity)return false;
  for(const t of this.nearby){
   const dx=x-t.x,dz=z-t.z;
   if(eye!==null&&(eye<t.y-.04||eye-1.78>t.y+(t.shuttle?3.1:1.95)))continue;
   if(!t.hidden&&Math.abs(dx*t.dx+dz*t.dz)<t.l+.2&&Math.abs(dz*t.dx-dx*t.dz)<t.w+.2)return true
  }
  return false
 },
 reserve(a,b,path,t){
  const gap=Math.hypot(a.x-b.x,a.z-b.z);
  if(gap>37||gap<.7||t>=path.length-1)return -1;
  const dot=Math.sin(b.h)*a.dx-Math.cos(b.h)*a.dz;
  if(dot>.68)return -1;
  if((a.x-b.x)*Math.sin(b.h)-(a.z-b.z)*Math.cos(b.h)<-1)return -1;
  // Test the two upcoming centre lines, including the turning arcs. A short
  // reservation makes exactly one vehicle yield before their paths intersect.
  const horizon=clamp(a.v*3+8,12,30),raster=[];
  for(let j=0;j<horizon;j+=1.1)raster.push(a.route.point(a.d+j));
  const clear=(b.spec.w+a.w+.76)**2;
  let mine=Infinity,theirs=Infinity;
  for(let i=0;i<32&&t+i<path.length;i+=1.1){
   const p=path.at(t+i);
   for(let j=0;j<raster.length;j++){
    const q=raster[j],d=(p[0]-q[0])**2+(p[1]-q[1])**2;
    if(d>=clear)continue;
    const next=path.at(Math.min(t+i+1.3,path.length)),p1=raster[j+1]||a.route.point(a.d+(j+1)*1.1);
    const delta=Math.abs(Math.sin(Math.atan2(next[1]-p[1],next[0]-p[0])-Math.atan2(p1[1]-q[1],p1[0]-q[0])));
    if(delta<.145&&d>=(b.spec.w+a.w+.19)**2)continue;
    mine=Math.min(mine,i);theirs=Math.min(theirs,j*1.1)
   }
  }
  if(!Number.isFinite(mine))return -1;
  const old=a.priorityUntil>this.clock;
  const lead=mine-b.spec.end,other=theirs-a.l;
  const goFirst=old?a.role==='yield':lead<1.8&&other>2||dot>-.6&&other>3.5&&other/Math.max(a.v,1.5)>lead/Math.max(b.v,1.5)+.47;
  a.role=goFirst?'yield':'pass';a.priorityUntil=this.clock+.22;
  if(goFirst){a.line=Math.max(0,other-2.75);return -1}
  return Math.sqrt(Math.max(0,lead-2.96)*5.91)
 },
 // Preview the driving ribbon at metre intervals before applying throttle. Yield
 // to a vehicle already inside a junction and follow cars in our lane.
 cruise(b,r,t,speed){
  if(!this.active)return speed;
  let limit=speed;
  const car=(x,z,l,w,dx,dz,pace)=>{
   if(Math.abs(b.x-x)>33||Math.abs(b.z-z)>33)return;
   const along=(x-b.x)*Math.sin(b.h)-(z-b.z)*Math.cos(b.h);
   if(along<-.44)return;
   const dot=dx*Math.sin(b.h)-dz*Math.cos(b.h);
   const obj={x,z,l,w,dx,dz};
   let p=r.at(Math.min(t,r.length));
   for(let i=1;i<27;i++){
    const q=r.at(Math.min(t+i,r.length)),n=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(n<.01)break;
    if(overlapCars(p[0],p[1],(q[0]-p[0])/n,(q[1]-p[1])/n,b.spec.end,b.spec.w,obj,dot<-.84?.045:.29)){
     const follow=dot>.82?Math.max(0,dot*pace):0;
     limit=Math.min(limit,Math.sqrt(Math.max(0,i-3.6)*5.86+follow**2));
     break
    }
    p=q
   }
  };
  if(activity)for(let a of this.nearby)if(!a.hidden){
   const approach=a.yieldUntil?-1:this.reserve(a,b,r,t);
   if(a.v<.16&&b.v<.16&&!a.hidden&&Math.hypot(a.x-b.x,a.z-b.z)<16&&this.canPass(a,{x:b.x,z:b.z,l:b.spec.end,w:b.spec.w,dx:Math.sin(b.h),dz:-Math.cos(b.h)})){
    a.role='pass';a.priorityUntil=this.clock+2.8
   }
   if(approach>=0)limit=Math.min(limit,approach);
   car(a.x,a.z,a.l,a.w,a.dx,a.dz,a.v);
   if(a.yieldUntil||Math.hypot(a.x-b.x,a.z-b.z)>28||a.v<1.7||a.dx*Math.sin(b.h)-a.dz*Math.cos(b.h)>-.56)continue;
   // Look through the bend, not just at the other car's current location.
   // Reserve the opposing lane until the nose and rear have passed the turn.
   for(let q=.45;q<2.4;q+=.42){
    const [x,z]=a.route.point(a.d+a.v*q),[u,v]=a.route.point(a.d+a.v*q+1.28);
    const len=Math.max(.1,Math.hypot(u-x,v-z)),dot=(u-x)*Math.sin(b.h)-(v-z)*Math.cos(b.h);
    if(dot>-.35)continue;
    const when=(x-b.x)*Math.sin(b.h)-(z-b.z)*Math.cos(b.h);
    if(when<=a.l||when>5+Math.max(1,b.v)*(q+1.35))continue;
    car(x,z,a.l,a.w,(u-x)/len,(v-z)/len,0)
   }
  }
  for(let p of StreetLife.people)if(!p.indoor)car(p.x,p.z,.36,.36,0,1,0);
  return Crossings.cap(b.x,b.z,Math.sin(b.h),-Math.cos(b.h),b.spec.end,limit,true)
 }
};
