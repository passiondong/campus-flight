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
  if(Venues.seat?.booth)this.boothView();
  else if(Venues.seat?.lecture)this.lectureView();
  else if(Venues.seat?.bridge)Jiuqu.viewSeat();
  else if(Venues.seat?.terrace)SEUFields.viewSeat();
  else if(Venues.seat?.office)Venues.seat.office.seatView()
  else if(Venues.seat?.juyuan)Venues.seat.juyuan.seatView();
  else if(Mealtime.seated){
   const seat=Venues.seat;
   yaw=seat.facing+(this.mode?(seat.dir<0?1:-1)*1.873:0);pitch=this.mode?-.291:-.698
  }else if(Mealtime.carrying){pitch=this.mode?-.147:-.428}
  this.display();
  notice(this.mode?'第三人称　·　Shift 冲刺　Ctrl 慢走　C 换视角':'第一人称　·　C 切换跟随视角')
 },
 lectureView(){
  // Look down the rake of the benches toward the centre of the slide.
  // On the window side the view over the inside shoulder clears the pier.
  const seat=Venues.seat,t=seat.lecture;
  yaw=this.mode&&t.side?seat.facing+1.949*t.dSign:t.a;pitch=this.mode?-.158:t.h;this.range=0
 },
 boothView(){
  const seat=Venues.seat;
  // A tall pod wraps behind the seated avatar. Start at its open side
  // and aim at the desk on a return to the walker's own view.
  yaw=seat.facing+(this.mode?seat.booth*1.804:0);
  pitch=this.mode?-.198:seat.terminal?-.214:-.655;this.range=0
 },
 display(){
  const b=$('walkLens');
  if(b){b.classList.toggle('lit',this.mode);b.setAttribute('aria-pressed',String(this.mode))}
 },
 start(){
  // A second walk-in can re-use the current rig before the next frame.
  this.mode=this.pick();this.display();this.range=0;this.last=this.rig?camera.position.clone():null;this.eyeLift=0;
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
  if(this.active&&this.ready)return this.lens;
  if(walking&&Venues.seat?.lecture&&!window.CampusLens?.active){
   const t=Venues.seat.lecture,lens=this.classLens??=camera.clone();
   lens.copy(camera,false);
   lens.fov=clamp(360/PI*Math.atan(t.wide/lens.aspect),camera.fov,105);
   lens.updateProjectionMatrix();lens.updateMatrixWorld(true);return lens
  }
  if(walking&&Venues.current&&Venues.current===Venues.engineering&&!window.CampusLens?.active){
   const lens=this.roomLens??=camera.clone();
   lens.copy(camera,false);lens.position.y+=this.eyeLift||0;lens.near=.058;lens.updateProjectionMatrix();lens.updateMatrixWorld(true);return lens
  }
  if(this.eyeLift&&walking&&!this.mode&&!this.active&&!window.CampusLens?.active){
   const lens=this.walkLens??=camera.clone();
   lens.copy(camera,false);lens.position.y+=this.eyeLift;
   lens.updateMatrixWorld(true);return lens
  }
  return camera
 },
 prepare(){
  const b=camera.position;
  this.p={id:'myself',face:this.face,name:'我',model:'walker',x:b.x,y:b.y-1.78,z:b.z,
   h:yaw,pose:'idle',self:true,step:.19,accent:PlayerStyle.color};
  this.rig=ActorArt.get('walker',this.p);this.rig.style(this.p);
  StreetLife.group.add(this.rig.root);
  this.lens=camera.clone();this.last=b.clone();this.clock=0
 },
 // A greeting catches the eyes before the head turns. Only the pose
 // changes. The orbit, collision capsule and travel heading stay untouched.
 attend(p,rig,reset){
  const now=this.clock;
  if(reset||p.seated||p.indoor||which||mapOpen||Mealtime.busy||!this.mode||
     p.pace>2.36||Math.abs(pitch)>.58||Math.abs(Motor.turn(rig.heading,yaw))>.61||
     window.CampusAction?.aiming||window.CampusAction?.active){
   p.watch=null;p.headTurn=p.fixation=0;p.nextLook=now+.22;
   if(reset)rig.gaze=0;
   return
  }
  if(!p.watch&&now>=(p.nextLook||0)){
   p.nextLook=now+.203;
   let best=7.45;
   for(const q of StreetLife.people){
    if(!q.rig||q.indoor||q.seated||q.aboard||q.responding||q.bike||q.inTalk||
       !q.rig.waving&&!q.glance||Math.abs(q.y-p.y)>1.16)continue;
    const x=q.x-p.x,z=q.z-p.z,d=x*x+z*z,hello=q.rig.waving>0;
    if(d<(hello?.7:1.3)||d>(hello?38:14.8))continue;
    const a=Motor.turn(rig.heading,Math.atan2(x,-z));
    if(Math.abs(a)>(hello?1.04:.77))continue;
    const rank=Math.sqrt(d)+2.81*Math.abs(a)-(hello?4.3:0);
    if(rank>=best||!PlayerStyle.inSight(camera.position,q))continue;
    p.watch=q;best=rank;
    p.holdUntil=now+(hello?1.42:.68);
    p.nextLook=now+(hello?4.56:2.74)
   }
  }
  const q=p.watch;
  p.headTurn=p.fixation=0;
  if(!q)return;
  const a=Motor.turn(rig.heading,Math.atan2(q.x-p.x,p.z-q.z));
  if(!q.rig||q.responding||now>=p.holdUntil||Math.abs(a)>1.29||
     (q.x-p.x)**2+(q.z-p.z)**2>43||!StreetLife.people.includes(q)){
   p.watch=null;return
  }
  const intent=clamp((p.holdUntil-now)/.198,0,1);
  const weight=(1-.49*clamp(p.pace/2.36,0,1))*intent*intent*(3-2*intent);
  p.headTurn=weight*clamp(a*.596,-.51,.51);
  p.fixation=clamp(a*weight-rig.gaze*1.32,-.36,.36)
 },
 frame(dt){
  this.eyeLift=0;
  if(!this.active||!StreetLife.active){
   if(this.rig)this.clear();
   // The collider still steps on each tread. Use the continuous stair
   // centre line only for the view, including in first person.
   if(walking&&!this.mode&&!Venues.seat&&!tour&&!travel&&!Journey.driving&&
      !Riding.active&&!window.Aquatics?.active&&!window.Hoops?.active&&!window.CampusAccess?.active){
    const pos=camera.position,p=this.probe??={gaitSpeed:0};
    p.x=pos.x;p.y=pos.y-1.78;p.z=pos.z;p.h=yaw;
    SmartFeet.ground(p,0);
    if(p.flight)this.eyeLift=clamp(p.y-(pos.y-1.78),-.196,.196)
   }
   return
  }
  if(!this.rig)this.prepare();
  MealProps.restoreHead(this.rig);
  if(window.Hoops?.active){Hoops.pose(dt);return}
  if(Riding.active){Riding.poseRider(dt);return}
  this.clock+=dt;
  const pawn=this.p,actor=this.rig,pos=camera.position,seat=Venues.seat;
  // Only the motion relative to a moving floor advances the foot cycle.
  const belt=Venues.current?.belt;
  const dx=pos.x-this.last.x-(belt?.x||0),dz=pos.z-this.last.z-(belt?.z||0),delta=Math.hypot(dx,dz);
  const reset=delta>2.2||this.teleport||this.seat!==!!seat;
  this.teleport=false;this.last.copy(pos);
  if(reset){actor.heading=seat?seat.facing:yaw;actor.turnVelocity=0;actor.treads=null;actor.pads=null;this.range=0}
  const pace=reset||!dt||seat?0:clamp(delta/dt,0,7.5);
  pawn.pace=Motor.blend(pawn.pace||0,pace,24,dt);
  if(pawn.pace<.27||seat)pawn.pace=0;
  if(pace>.21)pawn.h=Math.atan2(dx,-dz);
  else if(!pawn.pace&&Math.abs(Motor.turn(actor.heading,yaw))>1.37||which==='talk'||reset)pawn.h=yaw;
  if(window.CampusAction?.aiming&&!seat)pawn.h=yaw;
  this.seat=!!seat;
  pawn.x=pos.x;pawn.y=pos.y-(seat?1.247:1.78);pawn.z=pos.z;pawn.sofa=seat?.sofa;
  pawn.desk=seat&&!seat.dining&&!seat.juyuan&&!seat.sofa?seat.desk||'book':null;
  pawn.deskTop=seat?.deskTop;pawn.bookZ=seat?.bookZ;
  pawn.indoor=!!Venues.current;pawn.seated=!!seat;
  if(seat)pawn.h=seat.facing;
  else if(!this.mode&&Mealtime.busy)actor.heading=pawn.h=yaw;
  pawn.pose=seat?'reading':'idle';
  if(reset){pawn.pace=0;actor.set(pawn.pose)}
  pawn.frameScale=clamp(actor.legScale,.81,1.14);
  Kinesthetics.advance(pawn,seat?0:delta,dt,Motor.turn(actor.heading,pawn.h),reset);
  this.attend(pawn,actor,reset);
  actor.frame(dt,pawn);
  const swivel=seat?.dining||seat?.juyuan||seat?.terminal?0:clamp(Motor.turn(actor.heading,yaw),-.77,.77);
  actor.offset('neck',clamp(-pitch*.46,-.34,.43),-swivel*.69,0);
  if(Mealtime.busy)MealProps.pose(actor);
  else Venues.current?.poseMeal?.(actor);
  if(!this.mode&&Mealtime.busy){MealProps.eyes(this);return}
  if(Venues.lift?.moving){actor.root.visible=false;this.ready=false;return}
  this.follow(dt,reset)
 },
 clearAt(x,y,z,sweep=null){
  if(Venues.engineering&&Venues.current===Venues.engineering&&E4Visit.obscured(x,y,z))return false;
  if(solidHeight(x,z,y,sweep)>y-.18||!sweep&&ceilingAt(x,z,y)<y+.2)return false;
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
  const dining=!!(Venues.seat?.dining||Venues.seat?.juyuan),booth=!!Venues.seat?.booth;
  const narrow=clamp((.984-camera.aspect)*1.994,0,1);
  const lecture=Venues.seat?.lecture;
  const distance=lecture?1.876+.185*narrow:Venues.seat?.bridge?2.57:Venues.seat?.terrace?2.24:booth?1.717+.278*narrow:dining?1.695+.257*narrow:chat?2.38:inside?low?2.36:3.02:3.81;
  // A phone's narrower frame should include the working hands and the
  // screen. Keep the optical centre between the seat and its keyboard
  // as the camera orbits, instead of shifting both out of the left edge.
  const office=low&&Venues.seat?.office;
  const desk=office&&Venues.seat.desk==='laptop';
  const framing=desk?-.382*Math.sin(yaw-Venues.seat.facing):office?.066:.32;
  // Frame the actual direction of the table on either side of the
  // aisle. The target lies between the eyes, the spoon and the tray.
  const lean=lecture?-(lecture.side?.286:.251)*lecture.dSign:booth?-.313*Math.sin(yaw-Venues.seat.facing):dining?-.344*Math.sin(yaw-Venues.seat.facing):chat?.74:low?framing:inside?.365:.482;
  const grade=this.p.flight;
  const down=grade?Math.max(0,-grade.s*Math.sin(yaw)-grade.c*Math.cos(yaw))*this.p.lookDown:0;
  const tilt=clamp(pitch-(low?.205:chat?.035:.134)-.208*down,-1.31,.79);
  const c=Math.cos(yaw),s=Math.sin(yaw),f=Math.cos(tilt);
  const dx=-s*f+c*lean/distance,dz=c*f+s*lean/distance,dy=-Math.sin(tilt);
  const target=(grade?this.p.y+1.78:pos.y)-(lecture?.032:dining?.187:low?.097:chat?.184:.495);
  let free=distance;
  const sweep=ChaseBounds(pos.x,target,pos.z,dx,dy,dz,distance+.13);
  const test=(d,offset)=>this.clearAt(pos.x+dx*d+c*offset,target+dy*d,pos.z+dz*d+s*offset,sweep);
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
  lens.fov=lecture?56+29*narrow:booth?49+22*narrow:dining?48+19*narrow:clamp(camera.fov+6+3*Footwork.smooth((this.p.pace-3.42)/2.38),55,82);
  lens.near=.086;lens.far=camera.far;lens.updateProjectionMatrix();lens.updateMatrixWorld(true)
 }
};

// Start with the shared distance-locked stride. Campus locomotion adapts
// it to the character's legs, shoe geometry and available support.
// The same two-bone solver as the cockpit preserves each character's bone lengths.
const Footwork={
 smooth(x){return (x=clamp(x,0,1))*x*(3-2*x)},
 solve(rig,p,dt=1/60){
  if(p.seated){this.read(rig,p);return}
  if(!rig.fit)return;
  const time=rig.elapsed,root=rig.root,weight=1,k=p.frameScale??clamp(rig.legScale,.81,1.14);
  const r=this.rig??=new TeamPose.Skeleton();
  const height=1.84*k,speed=p.gaitSpeed||0;
  const move=this.smooth(p.strength||0);
  const run=(p.jog??this.smooth((speed/k-1.63)/1.42))*move;
  r.motion({time,run:p.cycle||0,pace:speed,jog:p.jog,height,grade:p.slope,span:p.flight?p.span/k:0,turn:p.tilt,side:p.strafe,front:p.front});
  Kinesthetics.blend(rig,p,r,move,run,dt).solve();
  const base=rig.strideBase,body=rig.bones;
  // Preserve the mixer's state so a constant animation track cannot keep
  // residual IK on the next frame. Clip blending resumes cleanly at rest.
  rig.posed=true;rig.lastHip.copy(body.hips.position);
  for(const n in base)base[n].last.copy(body[n].quaternion);
  const rot=root.getWorldQuaternion(new T.Quaternion());
  const h=rig.jointOrigin,hip=Posture.pos(rig,'hips');
  const animated=new V(r.pelvis.x*k,h.y+(r.pelvis.y-1.024)*k,r.pelvis.z*k);
  SmartFeet.legs(rig,p,r,animated,move,dt);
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
  pose('chest',lean-.009*r.breathe,twist,sway);
  pose('neck',lean*.41,twist*.51-rig.gaze*.33,sway*.61);
  pose('head',r.headPitch+lean*.115,twist*.15+r.headYaw-rig.gaze,sway*.156+r.headBank);
  for(const b of r.side){
   const kSign=b.k,s=kSign>0?'L':'R';
   const suffix='_'+s;
   pose('shoulder'+suffix,lean,twist*1.07+b.clavicle,sway-.024*kSign*run+b.shrug);
   // Use the same roll reference for the two segments before solving
   // the elbow. Otherwise the locomotion clip twists a fixed wrist target.
   for(const n of ['thigh','calf','foot','toe'])pose(n+suffix,0,0,0);
   for(const n of ['upperarm','forearm','hand'])pose(n+suffix,0,twist*.43+b.sleeve,0);
   const heel=Posture.pos(rig,'foot_'+s);
   const foot=b.contact.clone();
   const from=Posture.pos(rig,'thigh_'+s);
   const delta=root.localToWorld(foot).sub(from);
   // Ease into full extension over the last few centimetres. A rigid
   // clamp here makes the knee pop when a shoe leaves the pavement.
   const reach=delta.length()/(b.strideLength*root.scale.x);
   const phase=(b.phase-b.stance)/(1-b.stance);
   const air=b.loaded?0:this.smooth(Math.min(phase/.161,(1-phase)/(.108-.069*run)))*move;
   const land=this.smooth((phase-.768)/.149)*this.smooth((1-phase)/.041)*run;
   const onset=.991-(.021+.02*run)*air-.034*land,limit=.998-(.007+.0045*run)*air;
   const entry=lerp(onset,.9968,r.level),ceiling=lerp(limit,.9993,r.level);
   if(reach>entry)delta.multiplyScalar((entry+(ceiling-entry)*Math.tanh((reach-entry)/(ceiling-entry)))/reach);
   heel.lerp(delta.add(from),weight);
   const knee=b.kneePole.clone().applyQuaternion(rot);
   Posture.solve(rig,'thigh_'+s,'calf_'+s,'foot_'+s,heel,knee);
   pose('foot'+suffix,b.sole.x,b.sole.y,b.sole.z);
   pose('toe'+suffix,b.toeAngle,b.sole.y,b.sole.z);
   const arm=root.worldToLocal(Posture.pos(rig,'upperarm_'+s));
   const wrist=root.worldToLocal(Posture.pos(rig,'hand_'+s));
   const target=arm.addScaledVector(b.wrist.clone().sub(b.shoulder),rig.armScale);
   const grasp=b.grab.clone();
   Kinesthetics.restHand(rig,b,r,root,target,grasp);
   Posture.arm(rig,root,kSign,wrist.lerp(target,weight),b.hint.clone(),grasp);
   const amount=this.smooth(rig.gestureWeight||0);
   if(amount>0){
    for(const stem of ['shoulder','upperarm','forearm','hand']){
     const name=stem+suffix;
     body[name].quaternion.slerp(base[name].last,amount)
    }
    body['shoulder'+suffix].updateMatrixWorld(true)
   }
   if(amount<1)Gesture.palm(rig,b,rot,1-amount,run,time,1-move);

  }
 },
 read(rig,p){
  const root=rig.root,offset=rig.elapsed;
  const sofa=!!p.sofa,working=!!p.desk,keys=p.desk==='laptop';
  const seated=!!(rig.fit&&(working||sofa));
  if(seated){
   rig.posed=true;rig.lastHip.copy(rig.bones.hips.position);
   for(const n in rig.strideBase)rig.strideBase[n].last.copy(rig.bones[n].quaternion)
  }
  rig.bones.hips.position.y=seated?(keys?.642:sofa?.586:.616):.568;
  const q=root.getWorldQuaternion(new T.Quaternion());
  const converse=this.smooth(rig.gestureWeight||0),rest=1-converse;
  const tilt=Math.sin(1.724*offset+.4);
  const pose=(name,x,y,z=0)=>{
   const b=rig.bones[name],goal=new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
   goal.multiply(rig.strideBase[name].orientation).premultiply(q);
   b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(goal));
   b.updateWorldMatrix(false,false)
  };
  if(seated){
   // A chair uses a relaxed upright spine, distinct from the lean over a
   // page. Counter-rotate at the neck rather than inheriting the clip's nod.
   const lean=lerp(sofa?-.057:keys?.073:.147,.032,converse)+.009*tilt;
   const spin=.021*Math.sin(.763*offset)+.13*converse*(-rig.gaze);
   pose('spine',lean*.57,spin*.39);
   pose('spine1',lean*.81,spin*.73);
   pose('chest',lean,spin)
  }
  for(let i of [-1,1]){
   const s=i<0?'R':'L';
   const reach=.416*clamp(rig.legScale||1,.843,1.07)+i*.062;
   const ankle=seated?SmartFeet.envelope(Wardrobe.models.get(rig.fit),i).lut[60]:.093;
   const spread=sofa?.153:.132;
   Posture.solve(rig,'thigh_'+s,'calf_'+s,'foot_'+s,root.localToWorld(new V(i*spread,ankle,reach)),new V(i*.107,.64,1).applyQuaternion(q));
   if(seated){
    pose('foot_'+s,0,.133*i);pose('toe_'+s,0,.133*i);
    pose('shoulder_'+s,0,sofa?.035*i:-.084*i,(sofa?.008:.142)*i)
   }else rig.aim('foot_'+s,'toe_'+s,new V(i*.13,-.39,1).applyQuaternion(q),1,false);
   if(working&&rig.fit){
    const scan=Math.sin(offset*.96+i*.88);
    const stride=clamp((rig.armScale-.705)/.115,0,1);
    const tap=keys?(.5+.5*Math.sin(offset*10.6+2.813*i))*rest:0;
    const contact=keys?(p.deskTop??.8515):(p.deskTop??.832);
    const lift=keys?.048+.011*stride:.043+.011*stride;
    const side=keys?(.113*i-.009+.009*scan*rest):i*(.128+.014*scan*rest);
    const depth=clamp((p.bookZ??.483)-.143-.02*stride,.303,.419)+.009*tilt*rest;
    const height=contact+lift+.002*tilt+.002*tap;
    const wrist=new V(side,height,depth);
    const pole=new V((keys?.682:.54)*i,-.639,-.271);
    Posture.arm(rig,root,i,wrist,pole,new V(keys?-.142*i:-.313*i,keys?-.086:-.124,1));
    Gesture.table(rig,q,i,p.desk,offset,rest);
    Gesture.seatContact(rig,i,contact+(keys?.002+.0019*tap:.0008),pole);
    continue
   }
   if(sofa&&rig.fit){
    const span=clamp((rig.armScale-.712)/.106,0,1);
    const skirt=rig.outfit===6&&FaceStudio.female(rig.fit);
    const padding=skirt?.015:rig.outfit>=5?0:-.019+.014*span;
    const wrist=new V(.155*i,.652+.026*span+.003*tilt+padding,.224+.017*i);
    Posture.arm(rig,root,i,wrist,new V(.71*i,-1,-.37),new V(-.248*i,-.28+.128*span,.938));
    Gesture.table(rig,q,i,'rest',offset,rest);
    continue
   }
   const x=.186*i+Math.sin(offset*1.63)*.012;
   const wrist=sofa?new V(.208*i,.687,.207):new V(x,.858+.013*Math.cos(offset*1.17),.376);
   Posture.arm(rig,root,i,wrist,new V(.63*i,-1,-.53),new V(-.61*i,-.16,.94))
  }
  if(seated){
   const scan=Math.sin(offset*.778);
   const down=sofa?-.028+.021*scan:keys?.083+.109*this.smooth((scan-.419)*1.72):.403+.045*scan;
   const look=lerp((sofa?.187:.067)*Math.sin((sofa?.533:.956)*offset),-rig.gaze,converse);
   const pitch=lerp(down,-.048+.023*Math.sin(offset*3.864),converse);
   const roll=(sofa?.034:.021)*Math.cos(.862*offset);
   pose('neck',pitch*.54,look*.54,roll*.54);
   pose('head',pitch,look,roll)
  }else if(!p.inTalk)rig.offset('head',.142+.062*Math.sin(offset*.83),.087*Math.cos(offset),-.031)
 }
};
