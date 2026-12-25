'use strict';
// A nearby pedestrian has an individual skeleton & playback state. Distant crowds
// stay on the low-cost mass animation layer. The source meshes remain shared.
const ActorArt={
 data:new Map(),pool:new Map(),wait:null,
 types:['walker','dog-walker','hiker','cyclist'],
 async load(){
  if(!this.wait)this.wait=Promise.all(this.types.map(async id=>{
   // A single canonical motion rig is shared by the fitted silhouettes.
   const item=await FleetArt.model(CFAssets[id+'.glb']?id:'walker');
   this.data.set(id,item);this.pool.set(id,[])
  }));
  await Promise.all([this.wait,Portraits.load()]);
  await Wardrobe.load().catch(e=>console.warn('Basic wardrobe',String(e)));
  if(Wardrobe.ready)for(let face of Wardrobe.models.keys())this.pool.set(face,this.pool.get(face)||[])
 },
 get(code,person=null){
  const face=Wardrobe.ready&&person?Portraits.pick(person):null;
  const id=face?Wardrobe.models.get(face).type:this.data.has(code)?code:'walker';
  const a=this.pool.get(face||id);
  return a?.pop()||new CampusRig(id,this.data.get(id),face)
 },
 release(pawn){
  if(!pawn)return;
  pawn.root.removeFromParent();pawn.stop();
  const list=this.pool.get(pawn.fit||pawn.type);
  if(list.length<11)list.push(pawn);else pawn.dispose()
 }
};

class CampusRig{
 constructor(type,asset,face){
  this.type=type;this.root=new T.Group();
  this.fit=face;
  const fitted=face&&Wardrobe.build(this,asset,face);
  this.body=fitted?fitted.body:CFLoad.SkeletonUtils.clone(asset.scene);
  this.root.add(this.body);this.mix=new T.AnimationMixer(this.body);
  this.shadow=FleetArt.shadow(.99,.74,.58);this.root.add(this.shadow);
  this.materials=[];this.skeletons=new Set();this.bones={};this.before=[];
  this.clothing={value:new T.Color(0xffffff)};
  this.interior={value:0};this.uniform=new T.Color();
  if(fitted)Expressions.setup(this);
  this.body.traverse(o=>{
   if(o.isBone)this.bones[o.name]=o;
   if(!o.isMesh)return;
   if(o.skeleton){this.skeletons.add(o.skeleton);if(!this.fit&&Portraits.ready)Portraits.truncate(this.type,o)}
   o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true;
   const m=o.material=o.material.clone();
   this.materials.push(m);
   if(fitted){Wardrobe.shade(this,m);return}
   m.roughness=Math.max(.74,m.roughness);m.envMapIntensity=.39;
   m.customProgramCacheKey=()=> 'walkers-swatch-04';
   m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{clothing:this.clothing,insideLight:this.interior});
    s.vertexShader='varying vec3 bindV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbindV=vec3(position.x,(position.y+1.)*.89,position.z);');
    s.fragmentShader='varying vec3 bindV; uniform vec3 clothing;uniform float insideLight;\n'+s.fragmentShader
     .replace('#include <map_fragment>',[
      '#include <map_fragment>',
      'float hoodie=smoothstep(.874,.925,bindV.y)*(1.-smoothstep(1.41,1.522,bindV.y));',
      'float earth=dot(diffuseColor.rgb,vec3(.32,.52,.16));',
      'float skin=step(.017,diffuseColor.r-diffuseColor.g)*step(.007,diffuseColor.g-diffuseColor.b);',
      'float area=hoodie*(1.-skin)*step(-.22,bindV.z);',
      'vec3 fabric=mix(diffuseColor.rgb,clothing*(.039+2.31*earth),.76);',
      'diffuseColor.rgb=mix(diffuseColor.rgb,fabric,area);'
     ].join('\n'))
     .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*insideLight*vec3(.58,.53,.47);\n#include <opaque_fragment>')
   }
  });
  ActorDetail.bind(this);
  this.clips={};
  for(const clip of fitted?fitted.clips:asset.animations)this.clips[clip.name.toLowerCase()]=this.mix.clipAction(clip);
  this.hipHeight=this.bones.hips.position.y;
  this.root.updateMatrixWorld(true);
  this.strideBase={};
  for(const name of ['hips','spine','spine1','chest','neck','head','shoulder_L','shoulder_R','upperarm_L','upperarm_R','forearm_L','forearm_R','hand_L','hand_R','thigh_L','thigh_R','calf_L','calf_R','foot_L','foot_R','toe_L','toe_R']){
   const b=this.bones[name];if(!b)continue;
   this.strideBase[name]={q:b.quaternion.clone(),orientation:b.getWorldQuaternion(new T.Quaternion()),last:new T.Quaternion()}
  }
  this.jointOrigin=Posture.pos(this,'hips');
  this.lastHip=new V();
  this.footLevel=Posture.pos(this,'foot_L').y;
  const dist=(i,j)=>Posture.pos(this,i+'_L').distanceTo(Posture.pos(this,j+'_L'));
  this.armScale=(dist('upperarm','forearm')+dist('forearm','hand'))/.645;
  this.legScale=(dist('thigh','calf')+dist('calf','foot'))/.95;
  MotionBank.install(this);
  if(!fitted)this.body.scale.set(.942,1,.99);
  this.stop()
 }
 style(person){
  ActorDetail.choose(this);
  if(!this.fit)Portraits.wear(this,person);this.owner=person;this.root.name=person.name||person.id||this.type;
  this.dress();
  StudentGear.dress(this,person,!!this.cold);
  MealProps.dress(this,person);
  this.clothing.value.set(person.accent||0x668b93);
  if(this.kit)TeamKit.set(this,person);
  this.interior.value=person.indoor?1:0;
  this.root.scale.setScalar(person.s||1);
  this.shadow.visible=person.shadow!==false;this.root.visible=true;
  this.root.rotation.order='YXZ';
  this.root.rotation.set(0,PI-person.h,0);
  this.root.position.set(person.x,person.y,person.z);
  this.heading=person.h;this.elapsed=person.step||0;this.gaze=0;
  this.talk=0;this.waving=0;this.seed=person.step||0;
  this.note=null;if(this.mood)this.mood.value.set(0,0,.08,0);
  this.set(person.pose||'idle');
  this.current.time=this.seed%this.current.getClip().duration;
  this.mix.update(.001)
 }
 dress(){
  if(!this.layers)return;
  const cold=!!(snowAmount.value&&!this.owner?.indoor);
  if(cold===this.cold)return;
  this.cold=cold;
  if(this.gear&&this.owner)StudentGear.dress(this,this.owner,cold);
  for(const {obj,warm} of this.layers)obj.visible=warm===cold
 }
 resetOffsets(){
  if(this.posed){
   for(const n in this.strideBase)this.bones[n].quaternion.copy(this.strideBase[n].last);
   this.bones.hips.position.copy(this.lastHip);this.posed=false
  }
  for(const [b,q] of this.before)b.quaternion.copy(q);
  this.before.length=0
 }
 stop(){
  MealProps.restoreHead(this);
  this.resetOffsets();this.mix.stopAllAction();Parasols.hide(this);
  this.owner=null;this.current=null;this.motion='';
  this.body.position.set(0,0,0);this.body.rotation.set(0,0,0);this.body.visible=true;
  this.root.rotation.set(0,0,0);this.root.scale.setScalar(1);
  this.root.position.set(0,0,0);
  this.waving=0;this.elapsed=0
 }
 set(name){
  if(name===this.motion)return;
  let dest=this.clips[name]||this.clips.idle;
  if(this.current===dest)return;
  const old=this.current;
  this.current=dest;this.motion=name;dest.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).play();
  if(old){
   const transition=name==='wave'?.21:.32;
   old.fadeOut(transition);dest.fadeIn(transition)
  }
 }
 wave(){
  this.waving=3.48;
  this.set('wave');this.current.time=.013
 }
 offset(bone,dx=0,dy=0,dz=0){
  const b=this.bones[bone];if(!b)return;
  this.before.push([b,b.quaternion.clone()]);
  b.rotateX(dx);b.rotateY(dy);b.rotateZ(dz)
 }
 aim(bone,end,dir,k=1,remember=true){
  const b=this.bones[bone],t=this.bones[end];if(!b||!t)return;
  const current=t.getWorldPosition(new V()).sub(b.getWorldPosition(new V())).normalize();
  const base=b.parent.getWorldQuaternion(new T.Quaternion()).invert();
  const correction=new T.Quaternion().setFromUnitVectors(current.applyQuaternion(base),dir.clone().normalize().applyQuaternion(base));
  if(remember)this.before.push([b,b.quaternion.clone()]);
  if(k<1)correction.slerp(new T.Quaternion(),1-k);
  b.quaternion.premultiply(correction);b.updateMatrixWorld(true)
 }
 greetPalm(){
  // Retain the shoulder, sweep and elbow from the clip. Rotate only the
  // raised wrist so the palm faces the other person and fan the fingers.
  if(!this.bones.pinky_01_R)return;
  this.root.updateMatrixWorld(true);
  const h=Posture.pos(this,'head').y;
  for(const side of ['R','L']){
   const name='hand_'+side,wrist=this.bones[name],pt=Posture.pos(this,name);
   const k=clamp((pt.y-h+.309)*4.83,0,1);
   if(k<.02)continue;
   const forearm=pt.sub(Posture.pos(this,'forearm_'+side)).normalize();
   const dir=Posture.pos(this,'middle_01_'+side).sub(Posture.pos(this,name)).normalize();
   dir.lerp(forearm,.52).normalize();
   this.aim(name,'middle_01_'+side,dir,k*.84);
   const row=Posture.pos(this,'index_01_'+side).sub(Posture.pos(this,'pinky_01_'+side));
   const outward=new V(side==='R'?1:-1,.01,.057).applyQuaternion(this.root.quaternion);
   const align=v=>v.addScaledVector(dir,-dir.dot(v)).normalize();
   const target=align(outward),from=align(row);
   const cr=from.clone().cross(target);
   const spin=Math.atan2(dir.dot(cr),from.dot(target));
   const axis=dir.clone().applyQuaternion(wrist.getWorldQuaternion(new T.Quaternion()).invert());
   this.before.push([wrist,wrist.quaternion.clone()]);
   wrist.rotateOnAxis(axis,clamp(spin,-1.39,1.39)*k*.94);wrist.updateMatrixWorld(true);
   const forward=new V(0,0,1).applyQuaternion(this.root.quaternion);
   const names=['index','middle','ring','pinky'];
   for(let j=0;j<4;j++){
    const v=dir.clone().addScaledVector(target,[.237,.053,-.104,-.31][j]).addScaledVector(forward,.036);
    const digit=names[j]+'_0';
    this.aim(digit+'1_'+side,digit+'2_'+side,v,.89*k);
    this.aim(digit+'2_'+side,digit+'3_'+side,v.addScaledVector(forward,.198),.73*k)
   }
  }
 }
 relax(side,sign,walking){
  const b=this.bones,wrist='hand_'+side;
  if(!b[wrist])return;
  const dir=b[wrist].getWorldPosition(new V()).sub(b['forearm_'+side].getWorldPosition(new V())).normalize();
  dir.y-=walking?.33:.62;
  this.aim(wrist,'middle_01_'+side,dir,.86);
  const inward=new V(-sign,-.41,-.08).applyQuaternion(this.root.quaternion);
  for(let digit of ['index','middle','ring','pinky']){
   const curl=({index:.13,middle:.23,ring:.27,pinky:.31})[digit];
   this.aim(digit+'_01_'+side,digit+'_02_'+side,dir.clone().addScaledVector(inward,curl),.75);
   this.aim(digit+'_02_'+side,digit+'_03_'+side,dir.clone().addScaledVector(inward,1.53+2.7*curl),.76)
  }
 }
 frame(dt,p){
  this.dress();
  this.root.position.set(p.x,p.y,p.z);
  let heading=p.h,walking=!!p.pace&&!p.wait;
  ActorDetail.update(this,p);
  if(p.self&&walking&&p.pace>.58)this.waving=0;
  const near=p.inTalk||p.glance||p.waveAt>StreetLife.clock;
  if(near&&!walking&&!p.seated)heading=Math.atan2(camera.position.x-p.x,p.z-camera.position.z);
  this.heading+=Motor.turn(this.heading,heading)*(1-Math.exp(-dt*(walking?13:5.7)));
  this.root.rotation.y=PI-this.heading;
  this.waving=Math.max(0,this.waving-dt);
  const gait=p.pace>4.42?'sprint':p.pace>2.14?'jog':'walk';
  const next=p.seated?(p.inTalk?'seatedTalk':'reading'):this.waving?'wave':walking?gait:p.inTalk?'talk':near?'idle':p.pose||'idle';
  this.set(next);
  this.current.timeScale=walking?clamp((p.pace||1.34)*this.current.getClip().duration/(gait==='sprint'?3.68:gait==='jog'?2.52:1.43),.71,1.36):1;
  this.resetOffsets();
  this.mix.update(dt);this.elapsed+=dt;
  const gaze=near?clamp(Motor.turn(this.heading,Math.atan2(camera.position.x-p.x,p.z-camera.position.z)),-.68,.68):(p.headTurn||0);
  this.gaze=Motor.blend(this.gaze,gaze,7,dt);
  const nod=p.inTalk?.052*Math.sin(5.88*this.elapsed)*Math.sin(2.18*this.elapsed):.009*Math.sin(this.elapsed*2);
  this.offset('head',nod,-this.gaze,.018*Math.sin(this.elapsed*.8));
  Expressions.frame(this,p,dt);
  Footwork.solve(this,p);
  if(this.waving&&this.fit&&!p.seated&&Math.hypot(camera.position.x-p.x,camera.position.z-p.z)<18)this.greetPalm();
  if(!this.waving&&!(this.posed&&p.strength>.02)&&Math.hypot(camera.position.x-p.x,camera.position.z-p.z)<22){
   this.relax('L',1,walking);this.relax('R',-1,walking)
  }
  const room=p.indoor||false;
  this.interior.value=room?1:lights==='night'?.39:0;
  this.shadow.position.y=p.shadowHeight||(p.self&&!p.indoor?.094:.036);
  this.shadow.material.opacity=lights==='night'?.31:room?.41:.51;
  Parasols.frame(this,p)
 }
 dispose(){
  this.stop();this.root.removeFromParent();this.mix.uncacheRoot(this.body);
  this.skeletons.forEach(s=>s.dispose());this.materials.forEach(m=>m.dispose());this.shadow.material.dispose();this.shadow.geometry.dispose()
 }
}
