'use strict';
// Local, resampled joint tracks from Quaternius Universal Animation Library (CC0).
// The same small stream is shared by all characters. Hips use each rig's own bind height.
const MotionBank={
 prepare(){
  if(this.clips||!CFAssets['motions.bin'])return;
  const b=FleetArt.unpack('motions.bin'),count=new DataView(b).getUint32(0,true);
  const {bones,clips}=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,count)));
  this.clips=new Map();
  const block=bones.length*4+3;
  for(const [name,[offset,n]] of Object.entries(clips)){
   const arr=new Int16Array(b,4+count+offset,n*block);
   const times=new Float32Array(n).map((v,i)=>i/30);
   const read=(t,k)=>new Float32Array(n*k).map((_,j)=>arr[Math.floor(j/k)*block+t+j%k]/30000);
   const rotation=bones.map((id,j)=>new T.QuaternionKeyframeTrack(id+'.quaternion',times,read(3+j*4,4)));
   this.clips.set(name,{times,rotation,shift:read(0,3)})
  }
 },
 install(a){
  this.prepare();if(!this.clips)return;
  for(const [name,clip] of this.clips){
   const center=a.bones.hips.position,values=clip.shift.slice();
   const seat=name==='reading'||name==='seatedTalk';
   const y=seat?.907:center.y;
   for(let i=0;i<values.length;i+=3){
    values[i]+=center.x;values[i+1]+=y;values[i+2]+=center.z
   }
   const root=new T.VectorKeyframeTrack('hips.position',clip.times,values);
   a.clips[name]=a.mix.clipAction(new T.AnimationClip(name,-1,[...clip.rotation,root]))
  }
 }
};
// camera.position is the walker's eye for collision checks, room triggers and pathfinding.
// Gameplay never depends on how far the follow lens has had to retract behind the player.
window.Avatar={
 mode:false,rig:null,pref:null,seat:false,clock:0,lens:null,range:0,face:'ning',
 get active(){return !window.Aquatics?.active&&(this.mode||Mealtime.busy)&&walking&&!Journey.driving&&!tour&&!travel},
 pick(){
  const u=new URLSearchParams(location.search).get('avatar');
  return this.pref??(u?u!=='off'&&u!=='0':!!Journey.car)
 },
 toggle(){
  if(window.Hoops?.active){Hoops.switchView();return}
  if(Riding.active){Riding.switchView();return}
  if(window.Aquatics?.active){Aquatics.toggle();return}
  this.pref=this.mode=!this.mode;this.range=0;
  if(Mealtime.seated){
   const seat=Venues.seat;
   yaw=seat.facing+(this.mode?(seat.dir<0?1:-1)*1.873:0);pitch=this.mode?-.291:-.698
  }else if(Mealtime.carrying){pitch=this.mode?-.147:-.428}
  this.display();
  notice(this.mode?'第三人称　·　Shift 冲刺　Ctrl 慢走　C 换视角':'第一人称　·　C 切换跟随视角')
 },
 display(){
  const b=$('walkLens');
  if(b){b.classList.toggle('lit',this.mode);b.setAttribute('aria-pressed',String(this.mode))}
 },
 start(){
  this.mode=this.pick();this.display();this.range=0;this.last=null;
  this.findFloor=null;this.clock=0;this.teleport=true;this.seat=false
 },
 clear(){
  if(window.Hoops?.active)Hoops.exit(true);
  if(Riding.active)Riding.stop();
  if(this.rig)ActorArt.release(this.rig);
  this.rig=null;this.p=null;this.last=null;this.range=0;this.ready=false
 },
 get camera(){
  if(typeof SocialView!=='undefined'&&SocialView.active&&which==='talk')return SocialView.lens;
  if(window.Hoops?.active&&Hoops.lens)return Hoops.lens;
  if(window.Aquatics?.active&&Aquatics.lens)return Aquatics.lens;
  return this.active&&this.ready?this.lens:camera
 },
 prepare(){
  const b=camera.position;
  this.p={id:'myself',face:this.face,name:'我',model:'walker',x:b.x,y:b.y-1.78,z:b.z,
   h:yaw,pose:'idle',self:true,step:.19,accent:PlayerStyle.color};
  this.rig=ActorArt.get('walker',this.p);this.rig.style(this.p);
  StreetLife.group.add(this.rig.root);
  this.lens=camera.clone();this.last=b.clone();this.clock=0
 },
 frame(dt){
  if(!this.active||!StreetLife.active){
   if(this.rig)this.clear();return
  }
  if(!this.rig)this.prepare();
  MealProps.restoreHead(this.rig);
  if(window.Hoops?.active){Hoops.pose(dt);return}
  if(Riding.active){Riding.poseRider(dt);return}
  this.clock+=dt;
  const pawn=this.p,actor=this.rig,pos=camera.position,seat=Venues.seat;
  const dx=pos.x-this.last.x,dz=pos.z-this.last.z,delta=Math.hypot(dx,dz);
  const reset=delta>2.2||this.teleport||this.seat!==!!seat;
  this.teleport=false;this.last.copy(pos);
  if(reset){actor.heading=seat?seat.facing:yaw;this.range=0}
  const pace=reset||!dt||seat?0:clamp(delta/dt,0,7.5);
  pawn.pace=Motor.blend(pawn.pace||0,pace,24,dt);
  if(pawn.pace<.27||seat)pawn.pace=0;
  if(pace>.21)pawn.h=Math.atan2(dx,-dz);
  else if(!pawn.pace&&Math.abs(Motor.turn(actor.heading,yaw))>1.37||which==='talk'||reset)pawn.h=yaw;
  if(window.CampusAction?.aiming&&!seat)pawn.h=yaw;
  this.seat=!!seat;
  pawn.x=pos.x;pawn.y=pos.y-(seat?1.247:1.78);pawn.z=pos.z;pawn.sofa=seat?.sofa;
  pawn.indoor=!!Venues.current;pawn.seated=!!seat;
  if(seat)pawn.h=seat.facing;
  else if(!this.mode&&Mealtime.busy)actor.heading=pawn.h=yaw;
  pawn.pose=seat?'reading':'idle';
  if(reset){pawn.pace=0;actor.set(pawn.pose)}
  pawn.frameScale=clamp(actor.legScale,.81,1.14);
  const onFoot=!seat&&pace>.06&&!reset,rate=dt>0&&onFoot?delta/dt:0;
  pawn.gaitSpeed=reset?0:Motor.blend(pawn.gaitSpeed||0,rate,19,dt);
  const length=Stride.distance(pawn.gaitSpeed,1.84*pawn.frameScale);
  pawn.cycle=reset?0:(pawn.cycle||0)+(onFoot?delta/length:0);
  pawn.strength=reset?0:Motor.blend(pawn.strength||0,onFoot?1:0,onFoot?23:14,dt);
  const drift=Motor.turn(actor.heading,pawn.h);
  pawn.tilt=Motor.blend(pawn.tilt||0,onFoot?clamp(drift,-.372,.372):0,11,dt);
  pawn.strafe=onFoot?-Math.sin(drift):0;pawn.front=onFoot?Math.cos(drift):1;
  actor.frame(dt,pawn);
  const swivel=seat?.dining?0:clamp(Motor.turn(actor.heading,yaw),-.77,.77);
  actor.offset('neck',clamp(-pitch*.46,-.34,.43),-swivel*.69,0);
  if(Mealtime.busy)MealProps.pose(actor);
  if(!this.mode&&Mealtime.busy){MealProps.eyes(this);return}
  this.follow(dt,reset)
 },
 clearAt(x,y,z){
  if(solidHeight(x,z,y) > y-.18||ceilingAt(x,z,y)<y+.2)return false;
  const plane=RotorFlight.plane;
  if(plane?.ground&&Math.abs(plane.x-x)<11&&Math.abs(plane.z-z)<11&&y-plane.y<4.16){
   const b=StreetLife.carBounds(plane,x,z,plane.h);
   const width=b.fwd< -3.6?1.41:b.fwd>2.6?1.36:3.42;
   if(b.fwd> -8.86&&b.fwd<6.37&&Math.abs(b.lat)<width)return false
  }
  const props=Journey.roads.at(Journey.roads.blockers,x,z);
  if(props&&y-height(x,z)<4.75)for(let p of props){
   if(p.label==='座椅'&&y-height(x,z)>1.28)continue;
   if((p.x-x)**2+(p.z-z)**2<(p.r+.146)**2)return false
  }
  const c=Journey.car;
  if(c&&y-Journey.display.bodyY<c.spec.view+.61){
   const k=StreetLife.carBounds(c,x,z,c.h);
   if(Math.abs(k.fwd)<c.spec.end+.18&&Math.abs(k.lat)<c.spec.w+.16)return false
  }
  return true
 },
 follow(dt,reset=false){
  const lens=this.lens,pos=camera.position,inside=!!Venues.current;
  const low=this.seat,chat=which==='talk';
  const dining=!!Venues.seat?.dining;
  const distance=dining?1.689:chat?2.38:inside?low?2.36:3.02:3.81;
  const lean=dining?-.126:chat?.74:low?.32:inside?.365:.482;
  const tilt=clamp(pitch-(low?.205:chat?.035:.134),-1.31,.79);
  const c=Math.cos(yaw),s=Math.sin(yaw),f=Math.cos(tilt);
  const dx=-s*f+c*lean/distance,dz=c*f+s*lean/distance,dy=-Math.sin(tilt);
  const target=pos.y-(dining?.263:low?.097:chat?.184:.495);
  let free=distance;
  const test=(d,offset)=>this.clearAt(pos.x+dx*d+c*offset,target+dy*d,pos.z+dz*d+s*offset);
  for(let d=low?.531:.28;d<=distance+.13;d+=.118){
   if(test(d,0)&&test(d,.132)&&test(d,-.132))continue;
   free=Math.max(0,d-.24);break
  }
  if(!this.range||reset)this.range=free;
  this.range=Math.min(free,Motor.blend(this.range,free,6.9,dt));
  const show=this.range>(this.wasClose?1.02:.775);
  this.wasClose=!show;this.rig.root.visible=show;
  this.ready=show;if(!show)return;
  const far=this.range;
  lens.position.set(pos.x+dx*far,target+dy*far,pos.z+dz*far);
  lens.rotation.set(tilt,-yaw,0,'YXZ');lens.aspect=camera.aspect;
  lens.fov=dining?48:clamp(camera.fov+6+(this.p.pace>4?3:0),55,82);
  lens.near=.086;lens.far=camera.far;lens.updateProjectionMatrix();lens.updateMatrixWorld(true)
 }
};

// Apply the same distance-locked walk and run as on the courts, retargeted
// onto each high detail character. Blend down to imported idle poses at rest.
// The same two-bone solver as the cockpit preserves each character's bone lengths.
const Footwork={
 smooth(x){return (x=clamp(x,0,1))*x*(3-2*x)},
 solve(rig,p){
  if(p.seated){this.read(rig,p);return}
  if((!p.self&&!p.responding)||p.cycle==null||rig.waving||p.strength<.003)return;
  const time=rig.elapsed,root=rig.root,weight=this.smooth(p.strength);
  const r=this.rig??=new TeamPose.Skeleton();
  const height=1.84*p.frameScale;
  r.motion({time,run:p.cycle,pace:p.gaitSpeed,height,turn:p.tilt,side:p.strafe,front:p.front}).solve();
  const base=rig.strideBase,body=rig.bones,k=p.frameScale;
  // Preserve the mixer's state so a constant animation track cannot keep
  // residual IK on the next frame. Clip blending resumes cleanly at rest.
  rig.posed=true;rig.lastHip.copy(body.hips.position);
  for(const n in base)base[n].last.copy(body[n].quaternion);
  root.updateMatrixWorld(true);
  const rot=root.getWorldQuaternion(new T.Quaternion());
  const h=rig.jointOrigin,hip=Posture.pos(rig,'hips');
  const animated=new V(r.pelvis.x*k,h.y+(r.pelvis.y-1.024)*k,r.pelvis.z*k);
  Posture.setPelvis(rig,hip.lerp(root.localToWorld(animated),weight));
  // Retarget in the character's reference frame. Imported bone axes are
  // not aligned with world axes and may differ on the left and right.
  const e=new T.Euler(0,0,0,'YXZ'),q=new T.Quaternion(),inv=new T.Quaternion();
  const pose=(name,x,y,z)=>{
   const bone=body[name],ref=base[name];if(!ref)return;
   q.setFromEuler(e.set(x,y,z)).multiply(ref.orientation).premultiply(rot);
   q.premultiply(bone.parent.getWorldQuaternion(inv).invert());
   bone.quaternion.slerp(q,weight);bone.updateMatrix()
  };
  const {lean,twist,sway,pelvisYaw,pelvisRoll}=r;
  pose('hips',lean*.22,pelvisYaw,pelvisRoll);
  pose('spine',lean*.47,pelvisYaw*.49+twist*.51,pelvisRoll*.47+sway*.53);
  pose('spine1',lean*.83,twist*.79,sway);
  pose('chest',lean,twist,sway);
  pose('neck',lean*.41,twist*.51,sway*.61);
  pose('head',.021+lean*.115,twist*.15,sway*.156);
  const run=this.smooth((p.gaitSpeed/k-1.6)/1.63);
  for(const b of r.side){
   const kSign=b.k,s=kSign>0?'L':'R';
   const suffix='_'+s;
   pose('shoulder'+suffix,lean,twist*1.07,sway-.024*kSign*run);
   // Use the same roll reference for the two segments before solving
   // the elbow. Otherwise the locomotion clip twists a fixed wrist target.
   for(const n of ['thigh','calf','foot','toe'])pose(n+suffix,0,0,0);
   for(const n of ['upperarm','forearm','hand'])pose(n+suffix,0,twist*.43,0);
   const heel=Posture.pos(rig,'foot_'+s);
   const foot=b.ankle.clone().multiplyScalar(k);
   foot.y+=rig.footLevel-.09*k;
   const from=Posture.pos(rig,'thigh_'+s);
   const delta=root.localToWorld(foot).sub(from);
   // Ease into full extension over the last few centimetres. A rigid
   // clamp here makes the knee pop when a shoe leaves the pavement.
   const reach=delta.length()/(.95*rig.legScale);
   if(reach>.946)delta.multiplyScalar((.946+.049*Math.tanh((reach-.946)/.049))/reach);
   heel.lerp(delta.add(from),weight);
   const knee=b.kneePole.clone().applyQuaternion(rot);
   Posture.solve(rig,'thigh_'+s,'calf_'+s,'foot_'+s,heel,knee);
   rig.aim('foot_'+s,'toe_'+s,new V(b.sole.y,Math.sin(-b.sole.x-.236),Math.cos(b.sole.x+.236)).applyQuaternion(rot),weight,false);
   const arm=root.worldToLocal(Posture.pos(rig,'upperarm_'+s));
   const wrist=root.worldToLocal(Posture.pos(rig,'hand_'+s));
   const target=arm.addScaledVector(b.wrist.clone().sub(b.shoulder),rig.armScale);
   const grasp=b.grab.clone();
   Posture.arm(rig,root,kSign,wrist.lerp(target,weight),b.hint.clone(),grasp);
   if(body['thumb_01'+suffix]){
    const thumb=new V(-kSign*.51,.48,.71).applyQuaternion(rot);
    rig.aim('thumb_01'+suffix,'thumb_02'+suffix,thumb,weight*.64);
   }
   // Soft fingers, folded further on the faster half of a run.
   const along=b.grab.clone().normalize().applyQuaternion(rot);
   const palm=new V(-kSign,-.11,.01).applyQuaternion(rot);
   palm.addScaledVector(along,-palm.dot(along)).normalize();
   for(const [i,digit] of ['index','middle','ring','pinky'].entries()){
    const curl=.227+.064*i+run*.457;
    const stem=digit+'_0';
    rig.aim(stem+'1'+suffix,stem+'2'+suffix,along.clone().multiplyScalar(Math.cos(curl)).addScaledVector(palm,Math.sin(curl)),weight);
    const bend=.984+run*1.272+i*.073;
    rig.aim(stem+'2'+suffix,stem+'3'+suffix,along.clone().multiplyScalar(Math.cos(bend)).addScaledVector(palm,Math.sin(bend)),weight)
   }
  }
 },
 read(rig,p){
  const root=rig.root,offset=rig.elapsed;
  rig.bones.hips.position.y=.568;
  root.updateMatrixWorld(true);
  const q=root.getWorldQuaternion(new T.Quaternion());
  for(let i of [-1,1]){
   const s=i<0?'R':'L';
   Posture.solve(rig,'thigh_'+s,'calf_'+s,'foot_'+s,root.localToWorld(new V(i*.132,.094,.423+i*.074)),new V(i*.107,.64,1).applyQuaternion(q));
   rig.aim('foot_'+s,'toe_'+s,new V(i*.13,-.39,1).applyQuaternion(q),1,false);
   const x=.186*i+Math.sin(offset*1.63)*.012;
   const wrist=p.sofa?new V(.208*i,.687,.207):new V(x,.858+.013*Math.cos(offset*1.17),.376);
   Posture.arm(rig,root,i,wrist,new V(.63*i,-1,-.53),new V(-.61*i,-.16,.94))
  }
  if(!p.inTalk)rig.offset('head',.142+.062*Math.sin(offset*.83),.087*Math.cos(offset),-.031)
 }
};
