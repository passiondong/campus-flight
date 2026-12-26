'use strict';
// Run the MIT Three Procedural Locomotion controller on a light, unskinned
// copy of the bind skeleton. Each pedestrian gets individual timing, but
// navigation, collision response and seating keep the existing campus root.
const NativeStride=(()=>{
 const templates=new Map();
 const leg=s=>({thigh:'thigh_'+s,shin:'calf_'+s,foot:'foot_'+s,toe:'toe_'+s});
 const arm=s=>({shoulder:'shoulder_'+s,upperArm:'upperarm_'+s,forearm:'forearm_'+s,hand:'hand_'+s,
  fingers:Object.fromEntries(['thumb','index','middle','ring','pinky'].map(n=>[n,[1,2,3].map(i=>n+'_0'+i+'_'+s)]))});
 const mapping={hips:'hips',left:leg('L'),right:leg('R'),spine:'spine',chest:'chest',neck:'neck',head:'head',leftArm:arm('L'),rightArm:arm('R')};
 const stage=a=>{
  if(!a.fit||templates.has(a.fit))return;
  const root=new T.Group(),base=new T.Group();
  function bone(b){
   const m=new T.Bone();
   m.name=b.name;m.position.copy(b.position);m.quaternion.copy(b.quaternion);m.scale.copy(b.scale);
   for(const child of b.children)if(child.isBone)m.add(bone(child));
   return m
  }
  a.bones.hips.parent.matrixWorld.decompose(base.position,base.quaternion,base.scale);
  root.add(base);base.add(bone(a.bones.hips));
  root.updateMatrixWorld(true);templates.set(a.fit,root)
 };
 function setup(a,p){
  const model=templates.get(a.fit).clone(true);
  const running=p.habit==='jog';
  const bones={};
  model.traverse(b=>{if(b.isBone)bones[b.name]=b});
  const ground={rise:0,bank:0,castDown(v,max,hit){
   const y=this.rise*v.z+this.bank*v.x;
   if(v.y<y||v.y-y>max)return false;
   hit.point.set(v.x,y,v.z);hit.normal.set(-this.bank,1,-this.rise).normalize();
   hit.distance=v.y-y;
   return true
  }};
  const seed=Math.floor(((p.step||.01)+1)*19333);
  const pilot=CampusLocomotion.createProceduralHuman({
   model,mapping,ground,preset:running?'athletic':undefined,seed,forward:new V(0,0,1),
   config:{acceleration:10.1,deceleration:11.2,armAbduction:running?12:9,
    idleArmAbduction:running?9:8,armSwing:running?28:19,stepHeight:.056}
  });
  return {pilot,bones,model,ground,shift:new V(),seed,running}
 }
 function update(driver,speed,dt){
  const {pilot,shift}=driver;
  pilot.targetSpeed=speed;pilot.update(Math.min(dt,.1));
  shift.copy(pilot.position);shift.y=0;pilot.shiftOrigin(shift.negate())
 }
 function copy(a,driver,upper=true){
  const b=a.bones;
  for(const name in a.strideBase){
   if(!upper&&!/^(hips|thigh|calf|foot|toe)/.test(name))continue;
   b[name].quaternion.copy(driver.bones[name].quaternion)
  }
  b.hips.position.copy(driver.bones.hips.position);
  a.root.updateMatrixWorld(true)
 }
 function frame(a,p,dt){
  if(!a.fit||p.self||p.responding||p.seated||a.cycle||!(p.habit==='friends'||p.habit==='jog'))return false;
  const near=(p.x-camera.position.x)**2+(p.z-camera.position.z)**2;
  // Outside the detailed street, the regular crowd clip is much cheaper.
  if(!a.native&&a.simple&&near>18*18)return false;
  if(a.distant&&near>31*31){a.native=null;return false}
  const speed=p.wait||p.inTalk?0:(p.pace||0)/(p.s||1);
  if(!a.native){
   const n=a.native=setup(a,p);
   n.x=p.x;n.y=p.y;n.z=p.z;n.u=.01;n.weight=0;
   // Pre-roll when a virtual pedestrian enters the full-detail pool.
   for(let j=0;j<6+(n.seed%3);j++)update(n,speed,.06)
  }
  const n=a.native;
  const d=Math.hypot(p.x-n.x,p.z-n.z);
  if(d>.0006&&d<.71){
   const rise=clamp((p.y-n.y)/d,-.128,.128);
   n.ground.rise=Motor.blend(n.ground.rise,rise,9,dt)
  }
  n.x=p.x;n.y=p.y;n.z=p.z;
  n.weight=Math.min(1,n.weight+dt*5.36);
  update(n,speed,dt);
  a.posed=true;a.lastHip.copy(a.bones.hips.position);
  const rate=n.weight,arms=1-clamp(a.gestureWeight||0,0,1);
  for(const name in a.strideBase){
   const b=a.bones[name],ref=a.strideBase[name];
   ref.last.copy(b.quaternion);
   const mix=name.includes('arm')||name.startsWith('shoulder')||name.startsWith('hand')?arms:1;
   b.quaternion.slerp(n.bones[name].quaternion,mix*rate)
  }
  a.bones.hips.position.lerp(n.bones.hips.position,rate);
  const neck=a.bones.neck,head=a.bones.head;
  neck.rotateY(-.27*a.gaze*rate);head.rotateY(-.73*a.gaze*rate);
  head.rotateX((.014*Math.sin(2.14*a.elapsed)+.037*(p.inTalk?1:0))*rate);
  // Do not feed already-curled fingers into the next mixer frame.
  if(!a.simple&&arms>0){
   for(const key of n.digits??=Object.keys(n.bones).filter(k=>k.includes('_0'))){
    const b=a.bones[key];a.before.push([b,b.quaternion.clone()]);
    b.quaternion.slerp(n.bones[key].quaternion,arms*rate)
   }
  }
  a.root.updateMatrixWorld(true);
  return true
 }
 return {stage,setup,update,copy,frame,templates}
})();
