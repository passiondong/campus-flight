'use strict';
// Connect a single action to the closest available door. The transient avatar
// uses the same wardrobe, face and skeleton as the regular player.
const CampusAccess={
 clip:null,actor:null,seat:null,pending:false,blend:0,timer:0,
 get active(){return !!this.clip},
 mount(){
  if(this.hint)return;
  const btn=this.hint=document.createElement('button');
  btn.className='board-near';btn.hidden=true;btn.onclick=()=>{btn.blur();this.act()};
  document.body.append(btn);
  const card=this.card=document.createElement('div');card.className='board-busy';card.hidden=true;
  card.innerHTML='<b></b><span></span><i></i>';document.body.append(card)
 },
 nearby(){
  if(!walking||!Journey.ready)return null;
  const c=Journey.car,p=RotorFlight.plane;
  const a=Journey.display,b=RotorFlight.model;
  return VehicleAction.nearest({x:camera.position.x,y:camera.position.y-1.78,z:camera.position.z},[
   c&&a&&{kind:'car',pos:{x:c.x,y:a.bodyY,z:c.z},anchor:a.body.localToWorld(new V(...Boarding.start(c.spec.tracked?'tank':'car',c.spec.seat))),range:5.96,ceiling:2.3,title:c.spec.name},
   p&&b&&p.ground&&{kind:'air',pos:p,anchor:b.body.localToWorld(new V(...Boarding.start('air'))),range:7.978,ceiling:2.44,title:'阿帕奇 AH-64E'}
  ])
 },
 prompt(dt){
  this.mount();
  if(this.active||!walking||which||mapOpen||Riding.active||CourtDay.watching||Aquatics.active||Hoops.active||CampusLens.active||!window.ready){
   hudHidden(this.hint,true);return
  }
  if((this.timer-=dt)>0)return;
  this.timer=.11;
  const [x,z]=RotorZone.sites[D.k];
  const natural=D.k==='seu'&&!CourtPark.always;
  const range=Math.hypot(camera.position.x-x,camera.position.z-z);
  if(!RotorFlight.model&&!natural&&range<88)RotorFlight.park();
  const near=this.nearby();
  // Leave the football pitch visible until the visitor requests a flight.
  if(!near&&natural&&!RotorFlight.model&&range<6.68){
   hudHidden(this.hint,false);
   const label=streetTouch.matches?'呼叫直升机':'F / Enter　呼叫直升机';
   if(this.hint.textContent!==label)this.hint.textContent=label;
   return
  }
  hudHidden(this.hint,!near);
  const find=$('findCar');
  if(find){
   const action=!near?'找车':near.kind==='air'?'登机':'上车';
   if(find.lastChild.textContent!==action)find.lastChild.textContent=action
  }
  if(!near)return;
  const label=(streetTouch.matches?'':'F / Enter　')+(near.kind==='air'?'登机':'上车')+'　·　'+near.title;
  if(this.hint.textContent!==label)this.hint.textContent=label
 },
 async act(){
  if(!Journey.ready||Journey.busy||this.active||loading)return;
  if(CourtDay.watching||Hoops.active||Aquatics.active||CampusLens.active)return;
  if(Companion.moving||Lifts.alighting){notice('请等乘客上下车');return}
  if(Riding.active){Riding.toggle();return}
  if(RotorFlight.active){
   const f=RotorFlight,p=f.plane;
   if(p.ground&&p.phase==='landed'){this.pending=false;this.begin('air',false);return}
   if(this.pending){this.pending=false;f.hover();notice('已取消离机　·　保持悬停');return}
   this.pending=true;Journey.clearInput();
   if(!p.ground&&p.safety.land&&p.speed<1.2&&p.agl<45){
    p.go({x:p.x,z:p.z,h:p.h,y:p.y,touch:p.safety.floor},'landing');
    notice('正在降落，停稳后自动离机　·　F 或 Enter 取消')
   }else{f.home();notice('正在返航，落地后自动离机　·　F 或 Enter 取消')}
   return
  }
  if(Journey.driving){
   if(Math.abs(Journey.car.v)>1.15){
    Journey.auto=false;Journey.autoBrake=true;notice(streetTouch.matches?'正在刹车，停稳后点「下车」':'正在刹车　·　停稳后按 F 或 Enter 下车');return
   }
   this.begin('car',false);return
  }
  const pick=this.nearby();
  if(pick){this.begin(pick.kind,true);return}
  if(walking&&D.k==='seu'&&!RotorFlight.model&&!CourtPark.always){
   const [x,z]=RotorZone.sites.seu;
   if(Math.hypot(camera.position.x-x,camera.position.z-z)<6.68){
    RotorFlight.park();
    if(this.nearby()?.kind==='air')this.begin('air',true);
    else RotorFlight.enter();
    return
   }
  }
  if(!Journey.car&&walking){
   const spot=Journey.roads.park(camera.position.x,camera.position.z,yaw,Motor.profiles[Journey.selected]);
   if(spot){
    await Journey.start(Journey.selected,spot,false);
    if(Journey.car&&!Journey.driving&&walking){this.begin('car',true);return}
   }
  }
  return Journey.board()
 },
 checkLanding(input){
  if(!this.pending)return;
  const f=RotorFlight;
  if(!f.active||input.drive||input.turn||input.slide||input.brake||input.lift){this.pending=false;return}
  if(f.plane.ground&&f.plane.phase==='landed'){
   this.pending=false;
   this.begin('air',false)
  }
 },
 key(e){
  if(this.active){
   if(e.code==='Escape'&&!e.repeat)this.end();
   if(!e.metaKey&&!e.ctrlKey&&!e.altKey)e.preventDefault();
   return true
  }
  if(!window.ready||VehicleAction.editing(e))return false;
  if(!which&&!mapOpen&&VehicleAction.key(e,()=>this.act()))return true;
  if((e.code==='Slash'||e.code==='NumpadDivide')&&!e.shiftKey){
   e.preventDefault();
   if(!e.repeat){
    document.body.classList.remove('clean');if(document.pointerLockElement)document.exitPointerLock();
    if(Journey.driving)Journey.choices();else search()
   }
   return true
  }
  return false
 },
 door(amount){
  if(this.kind==='air'){
   const m=RotorFlight.model;
   if(!m)return;
   m.door.rotation.z=1.589*amount;m.pilot[0].visible=false
  }else if(Journey.display){
   const d=Journey.display;
   d.doorSide=-1;
   d.pose(Journey.car,Journey.roads,0,{parked:true,progress:amount});
   d.roadster?.setOpen(amount,1)
  }
 },
 begin(kind,enter){
  if(this.active||Journey.busy)return;
  const air=kind==='air',c=Journey.car,car=Journey.display,f=RotorFlight;
  if(air&&!f.model||!air&&!car)return;
  const tank=!air&&car.isTank;
  if(tank)kind='tank';
  this.mount();this.pending=false;this.blend=0;
  const model=air?f.model.body:car.body;
  const spec=air?{}:c.spec;
  const landing=Boarding.start(kind,spec.seat),local=air&&!enter?new V(4.496,0,2.349):new V(...landing);
  let step=model.localToWorld(local);
  if(!enter){
   // Start at the vehicle height on stacked roads. A roof above a
   // parked car is not an exit. Avoid a drop over the low parapet.
   const at=air?Infinity:car.bodyY+1.78;
   const ok=p=>validLanding(p.x,p.z,at)&&(air||Math.abs(pedestrianY(p.x,p.z,true,at)-car.bodyY)<1.196)&&!RoadFleet.blocked(p.x,p.z);
   if(!ok(step)){
    let alt;
    for(let x of [1.895,2.469,3.14,3.92,-1.917,-2.41])for(let z of [landing[2],.366,-2.58]){
     const p=model.localToWorld(new V(x,0,z));
     if(!alt&&ok(p))alt=p
    }
    if(!alt){notice('旁边没有落脚点，请稍微挪动载具');return}
    step=alt
   }
  }
  const at=enter?camera.position.clone().add(new V(0,-1.78,0)):step.clone();
  let origin=model.worldToLocal(at).toArray();
  if(Math.abs(origin[1])>1.2||Math.hypot(origin[0],origin[2])>7.38)origin=landing;
  if(enter&&origin[0]<(tank?1.96:.92)){
   // Route around the nearest end rather than through the parked vehicle.
   const z=air?4.689:tank?(origin[2]>0?4.522:-4.486):origin[2]>0?3.189:-3.18;
   this.arc={origin,z,span:Math.max(1.04,Math.min(2.12,Math.hypot(origin[0]-1.931,origin[2]-z)/2.84))};
   origin=[air?2.36:tank?2.553:1.951,0,z]
  }else this.arc=null;
  const source=Avatar.camera;
  this.old={p:source.position.clone(),q:source.quaternion.clone(),f:source.fov};
  this.kind=kind;this.enter=enter;this.endPoint=step;this.vehicle=model;
  if(document.pointerLockElement)document.exitPointerLock();
  Venues.stand();StreetLife.stand();closePanel();hideInfo();if(mapOpen)toggleMap();
  if(!enter){
   if(air)f.stop(true);
   else{Journey.closeMode();Journey.door=0}
  }else if(walking)walkMode(false);
  Journey.clearInput();manual();
  this.clip=new Boarding.Clip(kind,spec,origin);this.skeleton=new TeamPose.Skeleton();
  this.elapsed=0;this.length=this.clip.duration+(this.arc?.span||0);
  const person={id:'myself',name:'我',face:Avatar.face,h:PI,x:0,y:0,z:0,model:'walker',step:.19,accent:PlayerStyle.color,shadow:false,self:true};
  const actor=this.actor=ActorArt.get('walker',person);actor.style(person);actor.mix.update(.013);
  actor.root.scale.setScalar(air?.947:.975);model.add(actor.root);
  this.rest={};
  for(let [name,b] of Object.entries(actor.bones))this.rest[name]=b.quaternion.clone();
  const name=air?'阿帕奇 AH-64E':c.spec.name;
  this.hint.hidden=true;this.card.hidden=false;
  this.card.firstChild.textContent=air?enter?'正在登机':'正在离机':enter?'正在上车':'正在下车';
  this.card.children[1].textContent=name+'　·　Esc 跳过';
  document.body.classList.add('boarding-vehicle');
  if(air)f.model.pilot[1].visible=enter;
  this.step(0)
 },

 fit(){
  const r=this.skeleton,a=this.actor;
  a.resetOffsets();
  for(let [name,b] of Object.entries(a.bones))b.quaternion.copy(this.rest[name]);
  const v=new V(),scale=new V(),q=new T.Quaternion();
  r.root.decompose(v,q,scale);
  a.root.position.copy(v);a.root.quaternion.copy(q);a.root.updateWorldMatrix(true,true);
  const base=this.vehicle;
  const world=base.matrixWorld.clone().multiply(r.root);
  const point=p=>p.clone().applyMatrix4(world);
  Posture.setPelvis(a,point(r.pelvis));
  const direct=p=>p.clone().transformDirection(world);
  const lean=Math.atan2(r.frames[18],r.frames[17]);
  for(let [part,k] of [['spine',.29],['spine1',.39],['chest',.32],['neck',-.756]]){
   if(a.bones[part])a.bones[part].rotateX(lean*k)
  }
  a.root.updateMatrixWorld(true);
  for(let b of r.side){
   const k=b.k,s=k<0?'R':'L';
   const pole=direct(b.kneePole);
   Posture.solve(a,'thigh_'+s,'calf_'+s,'foot_'+s,point(b.ankle),pole);
   a.aim('foot_'+s,'toe_'+s,direct(new V(k*.043,-.14-b.sole.x,1)),1,false);
   Posture.solve(a,'upperarm_'+s,'forearm_'+s,'hand_'+s,point(b.wrist),direct(b.hint));
   a.aim('hand_'+s,'middle_01_'+s,direct(b.tip.clone().sub(b.wrist)),1,false)
  }
 },
 step(dt){
  const r=this.skeleton,c=this.clip,m=this.vehicle;
  this.elapsed=Math.min(this.length,this.elapsed+dt);
  const sec=this.enter?this.elapsed:this.length-this.elapsed;
  const t=clamp((sec-(this.arc?.span||0))/c.duration,0,1);
  const visible=c.sample(r,t);this.door(c.door);
  if(this.arc&&sec<this.arc.span){
   const a=this.arc,f=sec/a.span,[u,Y,v]=a.origin,[X,y,Z]=c.origin;
   const p=VehicleForm.section([[0,u,v],[.437,u*.83,a.z],[.82,X*.63,a.z],[1,X,Z]],f);
   const q=VehicleForm.section([[0,u,v],[.437,u*.83,a.z],[.82,X*.63,a.z],[1,X,Z]],f+.041);
   const h=Math.atan2(q[0]-p[0],q[1]-p[1]);
   r.locate(p[0],Y*(1-f),p[1],h+Motor.turn(h,Math.atan2(c.home[0]-X,c.home[2]-Z))*VehicleForm.smooth(.813,1,f),1.79);
   r.motion({time:sec,pace:2.34,run:sec*1.324}).solve();
   c.focus.copy(r.pelvis).applyMatrix4(r.root);c.eye.copy(r.face).applyMatrix4(r.root)
  }
  this.fit();this.actor.root.visible=visible;this.card.lastChild.style.transform='scaleX('+this.elapsed/this.length+')';
  m.updateWorldMatrix(true,false);const M=m.matrixWorld;
  c.focus.applyMatrix4(M);c.eye.applyMatrix4(M);
  let {p,target}=c.lens(M,innerWidth<innerHeight?1.223:1);
  if(this.arc&&sec<this.arc.span)p.lerp(target.clone().add(new V(4,1.438,3.27)),.372);
  const diff=p.clone().sub(target),len=diff.length();
  for(let j=1.032;j<len;j+=.414){
   const v=target.clone().addScaledVector(diff,j/len);
   if(solidHeight(v.x,v.z,v.y)>v.y-.149){p.copy(target).addScaledVector(diff,Math.max(.91,j-.381)/len);break}
  }
  const fade=this.old.p.distanceTo(p)>16?1:VehicleForm.smooth(0,.356,this.elapsed);
  camera.position.copy(p);camera.lookAt(target);
  camera.position.lerp(this.old.p,1-fade);camera.quaternion.slerp(this.old.q,1-fade);
  camera.fov=lerp(this.old.f,innerWidth<innerHeight?59:37,fade);
  camera.near=.055;camera.updateProjectionMatrix();camera.updateMatrixWorld();sky.position.copy(camera.position);
  if(this.elapsed>=this.length)this.end()
 },
 reset(){
  if(this.actor){ActorArt.release(this.actor);this.actor=null}
  this.clip=null;this.arc=null;this.skeleton=null;this.vehicle=null;this.pending=false;this.blend=0;
  this.timer=0;
  if(this.card){this.card.hidden=this.hint.hidden=true}
  document.body.classList.remove('boarding-vehicle')
 },
 end(){
  if(!this.active)return;
  this.door(0);
  const old=camera.clone(),air=this.kind==='air',inward=this.enter;
  const p=this.endPoint,c=Journey.car,f=RotorFlight,seat=air?f.plane:c;
  this.reset();Journey.clearInput();
  camera.near=.42;resize();
  if(inward){
   if(air){
    f.enter({parked:true,fromDoor:true});notice(streetTouch.matches?'已登机　·　点「起飞」出发':'已登机　·　E 起飞　F / Enter 离机')
   }else Journey.takeSeat(true)
  }else{
   let floor=pedestrianY(p.x,p.z,true,air?Infinity:Journey.display.bodyY+1.78);
   if(air)floor=f.zone.ground(p.x,p.z);
   camera.position.set(p.x,(floor??p.y)+1.78,p.z);yaw=Math.atan2(seat.x-p.x,p.z-seat.z);pitch=-.144;
   walkMode(true);pitch=-.159;
   if(air&&Avatar.pref==null&&!new URLSearchParams(location.search).has('avatar')){
    Avatar.mode=true;Avatar.display()
   }
   Journey.hud();Journey.routeTime=0;Journey.updateDisplay(0);prev.copy(camera.position);
   if(air||!WalkUp.begin())notice((air?'已离机':'已下车')+(streetTouch.matches?'':'　·　F / Enter '+(air?'重新登机':'重新上车')+'　 G 飞行'))
  }
  this.last=old;this.lens=old.clone();this.blend=.413;this.timer=0;
  trackSun(true);visibility(true)
 },
 view(dt){
  const to=Avatar.camera;
  if(!this.blend||this.active||CourtDay.watching)return to;
  this.blend=Math.max(0,this.blend-dt);
  const a=VehicleForm.smooth(.413,0,this.blend),lens=this.lens;
  lens.position.copy(this.last.position).lerp(to.position,a);
  lens.quaternion.copy(this.last.quaternion).slerp(to.quaternion,a);
  lens.near=.06;lens.fov=lerp(this.last.fov,to.fov,a);
  lens.aspect=to.aspect;lens.updateProjectionMatrix();lens.updateMatrixWorld();return lens
 }
};
