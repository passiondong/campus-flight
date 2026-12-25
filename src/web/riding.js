'use strict';
// Cycling shares the footpath and building collision model. The controller updates
// horizontal momentum in metres per second, even with an irregular frame interval.
window.Riding={
 active:false,speed:0,lean:0,metres:0,
 trip(){
  if(!StreetLife.active||!Wardrobe.ready)return;
  if(D.k==='seu'){
   const x=821.1,z=.384;
   camera.position.set(x,height(x,z)+1.83,z);yaw=-1.6238
  }else{
   const s=Journey.baseSlot(Motor.profiles.sedan);
   if(!s)return;
   camera.position.set(s.x,height(s.x,s.z)+1.83,s.z);yaw=s.h
  }
  walkMode(true);this.start();manual();trackSun(true);visibility(true)
 },
 toggle(){if(this.active)this.stop(true);else this.start()},
 start(){
  if(!walking||!StreetLife.active||!Wardrobe.ready||Journey.driving||Aquatics.active)return;
  if(Venues.current||Venues.seat){notice('请到楼外骑车');return}
  closePanel();hideInfo();Journey.clearInput();
  const pos=camera.position;
  if(!validLanding(pos.x,pos.z,pos.y))return;
  this.previous=Avatar.mode;Avatar.mode=true;Avatar.range=0;
  this.active=true;this.first=false;this.speed=this.lean=this.metres=this.steer=0;
  this.course=yaw;this.lastYaw=yaw;this.heading=yaw;this.look=0;this.alert=0;
  pitch=-.114;this.controls();Avatar.display();
  notice('骑行　W 踩踏　S / 空格刹车　A D 转向　Shift 加速　Y 下车')
 },
 controls(){
  document.body.classList.toggle('riding',this.active);
  if(!$('pedalNow'))return;
  $('pedalNow').classList.toggle('lit',this.active);
  $('pedalNow').lastChild.textContent=this.active?'还车':'骑行';
  $('cycleReadout').hidden=!this.active;
  if(this.active)this.display()
 },
 switchView(){
  this.first=!this.first;Avatar.range=0;
  pitch=this.first?-.323:-.114;
  notice(this.first?'骑行第一视角　·　按住 Q 回看':'骑行跟随视角')
 },
 display(){
  writeDial('rideRate',String(Math.round(this.speed*3.6)));
  writeDial('rideRange',this.metres>999?(this.metres/1000).toFixed(2)+' km':Math.floor(this.metres)+' m')
 },
 release(){
  const a=Avatar.rig;
  if(!a?.cycle)return;
  a.cycle.unseat();
  if(a.portrait)a.portrait.visible=true;
  for(let m of this.face||[])m.visible=true;
  this.face=null;a.root.visible=true;
  a.body.rotation.set(0,0,0);
  a.root.rotation.set(0,PI-yaw,0);
  Avatar.p.pace=0;Avatar.p.wait=false;
  this.pose=null
 },
 stop(message=false){
  if(!this.active)return;
  this.release();this.active=false;this.speed=this.lean=0;this.controls();
  Avatar.mode=this.previous;Avatar.range=0;Avatar.teleport=true;Avatar.display();
  key.delete('Space');velocity.set(0,0,0);
  if(message)notice('已还车　·　Y 可以重新骑行')
 },
 tick(dt,u,v,h){
  if(!walking||Venues.current||Venues.seat||Aquatics.active){this.stop();return}
  if(key.has('KeyE')){this.stop();walkMode(false);return}
  const locked=!!(which||mapOpen);
  const braking=locked||key.has('Space')||v<-.012;
  const sprint=stick.turbo||key.has('ShiftLeft')||key.has('ShiftRight');
  const amount=locked||braking?0:clamp(v,0,1);
  const pos=camera.position,front=Math.sin(this.course),north=Math.cos(this.course);
  const slope=(height(pos.x+front*.7,pos.z-north*.7)-height(pos.x-front*.7,pos.z+north*.7))/1.4;
  const drag=.367+.021*this.speed*this.speed+clamp(slope,-.25,.25)*5.78;
  const speed0=this.speed;
  const cap=sprint?9.67:6.71;
  const force=braking?-(key.has('Space')?9.81:6.22):amount*(sprint?4.46:3.45)*clamp((cap-this.speed)*.69,0,1);
  this.speed=clamp(this.speed+dt*(force-drag),0,10.7);
  if(this.speed<.122&&!amount)this.speed=0;
  const step=(speed0+this.speed)*.5*dt;
  this.steer=Motor.blend(this.steer,locked?0:clamp(u,-1,1),7.65,dt);
  // Reorient a stationary bicycle with A / D as well as by dragging the scene.
  const desired=Motor.turn(this.lastYaw,yaw);
  this.heading+=desired+this.steer*dt*(1.63-.064*this.speed);
  this.course+=clamp(Motor.turn(this.course,this.heading),-dt*2.49,dt*2.49);
  const lateral=Math.atan(this.steer*Math.min(4.87,this.speed*.742)/9.81);
  this.lean=Motor.blend(this.lean,lateral,5.98,dt);
  yaw=this.lastYaw=this.heading;
  const x=Math.sin(this.course),z=-Math.cos(this.course);
  const start=pos.clone(),delta=new V(step*x,0,step*z);
  if(step>0){
   let danger=false;
   const posX=pos.x+x*(step+.592),posZ=pos.z+z*(step+.592);
   const top=pedestrianY(posX,posZ,true,pos.y);
   if(top===null||Math.abs(top+1.78-pos.y)>.436||solidHeight(posX,posZ,pos.y)>top+.353||StreetLife.blocked(posX,posZ,pos.y))danger=true;
   const fixtures=Journey.roads.at(Journey.roads.blockers,posX,posZ);
   if(fixtures)for(const v of fixtures){
    if((v.x-posX)**2+(v.z-posZ)**2<(v.r+.237)**2){danger=true;break}
   }
   if(!danger)for(const p of StreetLife.people){
    if(p.companion||Math.abs(p.y+1.78-pos.y)>1.1)continue;
    let d=(p.x-pos.x)*x+(p.z-pos.z)*z;
    if(d>.19&&d<step+.81&&Math.abs((p.x-pos.x)*z-(p.z-pos.z)*x)<(p.bike?.64:.481)){danger=true;break}
   }
   if(danger||collide(pos,delta)){this.speed=0;
    if(this.alert<=0){notice('前方有障碍　·　转向绕行或 Y 还车');this.alert=2.1}
   }
  }
  this.alert-=dt;
  velocity.set(x*this.speed,0,z*this.speed);
  this.metres+=Math.hypot(pos.x-start.x,pos.z-start.z);
  if(Companion.active&&this.speed>6.25)this.speed=6.25;
  this.display()
 },
 poseRider(dt){
  const a=Avatar.rig,p=Avatar.p,pos=camera.position;
  Object.assign(p,{x:pos.x,y:pos.y-1.78,z:pos.z,h:this.course,pace:this.speed,wait:this.speed<.24,indoor:false,seated:false});
  if(!a.cycle){
   a.style(p);a.cycle=new CyclePose(a,p);
   this.face=[];
   a.body.traverse(o=>{if(o.isSkinnedMesh&&o.name.endsWith('-skin'))this.face.push(o)})
  }
  a.cycle.step(dt,p);
  a.cycle.bank=this.lean;
  a.root.rotation.z=this.lean;
  const gradient=a.root.rotation.x;
  a.root.position.y=pos.y-1.767;a.root.updateMatrixWorld(true);
  Avatar.last.copy(pos);Avatar.teleport=false;
  const behind=key.has('KeyQ');
  if(!this.first){
   const save=yaw;
   if(behind)yaw+=PI;
   Avatar.follow(dt,false);yaw=save
  }else{
   const lens=Avatar.lens;
   const at=a.root.localToWorld(new V(.006,1.584,-.154));
   lens.position.copy(at);
   lens.rotation.set(clamp(pitch+gradient*.31,-1.13,.59),-yaw+(behind?PI:0),this.lean*.33,'YXZ');
   lens.near=.299;lens.far=camera.far;lens.fov=84;lens.aspect=camera.aspect;
   lens.updateProjectionMatrix();lens.updateMatrixWorld(true);
   a.root.visible=!behind;Avatar.ready=true
  }
  if(a.portrait)a.portrait.visible=!this.first;
  for(let m of this.face)m.visible=!this.first
 }
};
