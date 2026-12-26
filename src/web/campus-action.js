'use strict';
// Optional, reversible free play. No encounter generator, scoring or waves.
// All contacts use the game's existing NPCs including instanced characters.
window.CampusAction=(()=>{
 const dock=QuickTravel.dock,ui=document.createElement('aside');
 ui.className='action-hud';ui.hidden=true;
 ui.innerHTML=`<div class="action-system">
   <button id="aRestore" title="恢复人物和建筑 (Backspace)"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5v6h6M4 10a8 8 0 1 1 1 7M12 8v5l3 2"/></svg>可恢复</button>
   <button id="aBlood" aria-pressed="true">血迹开</button>
   <button id="aClose" title="退出战斗并还原 (F8)">退出</button></div>
   <div id="aCursor" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
   <div class="action-controls"><button id="aFire"><kbd>J</kbd><b></b></button>
   <button id="aToss"><kbd>U</kbd>投掷</button></div>
   <div id="aHint" role="status" hidden></div>`;
 document.body.append(ui);
 const launch=document.createElement('button');
 launch.id='playAction';launch.type='button';
 dock.footer.prepend(launch);
 const fire=$('aFire'),toss=$('aToss'),cursor=$('aCursor'),restore=$('aRestore'),blood=$('aBlood');
 const menuCaption=()=>launch.textContent=game?'退出战斗 · F8':'自由战斗 · F8';
 let game=null,held=false,queued=false,alt=false,paint=true;
 menuCaption();
 const ray=new T.Raycaster(),spot=new T.Vector2();
 const unit=new V(0,1,0),look=new V(),axis=new V();
 const word=(b,s)=>{if(b.textContent!==s)b.textContent=s};
 const enabled=()=>game&&!QuickTravel.hide()&&!dock.open&&!document.hidden&&!travel&&!tour&&
  !Hoops.active&&!Riding.active&&!Aquatics.active&&!Mealtime.busy&&!Venues.seat;
 const aim=()=>!!(game&&!ui.hidden&&(held||queued||game.kick>.009||game.toss||game.brace>0));
 const release=()=>{held=queued=alt=false;fire.classList.remove('held')};
 function say(s,len=1.6){
  if(!game)return;
  word($('aHint'),s);game.tip=game.time+len
 }
 function clear(){
  if(!game)return;
  const g=game;release();g.crowd.clear();RoadReaction.clear();
  g.fx.clear();g.projectiles.length=0;g.decals.length=0;
  g.kick=g.confirm=g.cool=g.toss=g.brace=g.delay=g.mark=0;
  for(const v of g.marks){v.w=-1;v.target=-1}
  g.kit.lob.visible=g.kit.gun.visible=false;g.dirty=false;
  CourtDay.lastPaint=0;renderer.shadowMap.needsUpdate=quality>0;
  say('已恢复所有人物和建筑')
 }
 function stop(){
  if(!game)return;
  clear();
  game.unpatch();game.kit.dispose();game.fx.dispose();
  game.root.removeFromParent();game=null;ui.hidden=true;
  document.body.classList.remove('action-on','action-playing');menuCaption()
 }
 function toggle(){
  if(game){stop();notice('已退出战斗，场景已还原');return}
  if(!window.ready||loading||QuickTravel.hide())return;
  if(Riding.active)Riding.stop();if(Hoops.active)Hoops.exit(true);
  if(Aquatics.active)Aquatics.finish(false,true);
  if(Venues.seat)Venues.stand();
  if(Mealtime.busy){notice('用餐结束后可进入战斗');return}
  manual();Journey.clearInput();
  const g=game={time:0,root:new T.Group(),last:-10,cool:0,tip:0,projectiles:[],decals:[],
    up:unit,ground:(x,z)=>height(x,z)+.051,level:D.k,
    kit:null,toss:0,kick:0,delay:0,brace:0,feedback:0,confirm:0,dirty:false,
    decal(kind,p,n,r){
     this.decals.push({point:p.clone(),normal:n.clone(),kind,r,start:this.time});
     if(this.decals.length>138)this.decals.shift()
    }};
  scene.add(g.root);g.root.name='Free play';
  g.kit=new ArcadeKit(g.root);g.pose=new TeamPose.Skeleton();
  g.fx=new ArcadeFX(scene,g,quality);g.fx.blood=paint;
  g.unpatch=arcadeSurface(g);g.crowd=new CrowdResponse(g);
  menuCaption();ui.hidden=false;document.body.classList.add('action-on');
  const main=Journey.driving&&Journey.display?.isTank?'拖动炮塔　·　J 开炮':RotorFlight.active?'J 开炮':QuickTravel.active?'J 掌心炮':'J 连射　·　U 投掷';
  say(matchMedia('(pointer:coarse)').matches?'拖动环视，轻点画面或长按开火':main+'　·　F8 退出',3.45)
 }
 // Reuse the on-foot fitted skeleton and clip pose. Change upper body only.
 function wield(g,cam){
  const actor=Avatar.rig,walkingNow=walking&&Avatar.ready&&actor?.root.visible;
  g.kit.gun.visible=g.kit.lob.visible=false;
  if(!walking)return;
  const player={armed:true,aim:aim(),pitch:cam.rotation.x,kick:g.kick,toss:g.toss,pace:Avatar.p?.pace||0};
  const pose=g.pose;
  if(!walkingNow){
   const m=new T.Matrix4().makeRotationY(PI);
   g.kit.gun.visible=g.toss<.08;
   const world=new T.Matrix4().makeRotationFromQuaternion(cam.quaternion).multiply(m);
   const pos=new V(.212,-.304,-.438).applyQuaternion(cam.quaternion).add(cam.position);
   world.setPosition(pos);world.decompose(g.kit.gun.position,g.kit.gun.quaternion,g.kit.gun.scale);
   g.kit.muzzle.set(0,.106,.403).applyMatrix4(world);return
  }
  const root=actor.root;
  root.updateMatrixWorld(true);
  const hip=root.worldToLocal(Posture.pos(actor,'hips'));
  const k=clamp(actor.armScale+.022,.73,1.067);
  pose.root.copy(root.matrixWorld).scale(new V(k,k,k));
  pose.center(hip.y/k,.081,-.157,0,hip.z/k,hip.x/k);
  g.kit.mount(pose,player);pose.arms();
  for(const l of pose.side){
   const s=l.k>0?'L':'R',hand='hand_'+s;
   const waist=l.wrist.clone().multiplyScalar(k);
   Posture.arm(actor,root,l.k,waist,l.hint.clone(),l.grab.clone());
   if(l.k<0)g.kit.lob.position.copy(Posture.pos(actor,hand))
  }
 }
 function contact(cam,sample,far){
  ray.setFromCamera(sample,cam);
  const r=ray.ray;ray.far=far;ray.near=.073;
  const surface=ray.intersectObjects(targets,false)[0];
  let d=surface?surface.distance:far;
  let ground=false;
  for(let s=.53;s<d;s+=Math.min(3.6,.31+.052*s)){
   r.at(s,look);
   if(look.y<height(look.x,look.z)+.033){
    let lo=Math.max(.1,s-Math.min(3.61,.36+.054*s)),hi=s;
    for(let j=0;j<9;j++){
     let mid=(lo+hi)/2;r.at(mid,look);
     if(look.y<height(look.x,look.z)+.039)hi=mid;else lo=mid
    }
    d=hi;ground=true;break
   }
  }
  const person=game.crowd.resolve(r,d);
  if(person)return {...person,normal:unit};
  if(ground)return {point:r.at(d,new V()),normal:unit,ground:true};
  if(!surface)return {point:r.at(far,new V()),normal:unit,miss:true};
  const n=surface.face?surface.face.normal.clone().transformDirection(surface.object.matrixWorld):unit.clone();
  if(n.dot(r.direction)>0)n.negate();
  return {point:surface.point,normal:n,object:surface.object}
 }
 function alarm(g,p,r){
  for(const target of g.crowd.visible)g.crowd.danger(target,p,r)
 }
 function blast(g,hit,large=false){
  const {point,normal}=hit;
  if(hit.miss)return;
  const r=large?8.7:5.8;g.dirty=true;
  g.fx.event({type:'blast',point,normal,r});
  if(hit.object){
   const m=g.marks[g.mark++%g.marks.length];m.set(point.x,point.y,point.z,.45);
   m.target=large?5.4:3.35;
   g.fx.sources.push({p:point.clone().addScaledVector(normal,.23),life:42,step:0,k:1.27})
  }
  g.decal('breach',point,normal,large?3.62:1.93);
  alarm(g,point,26);
  for(const p of g.crowd.visible){
   const dist=Math.hypot(p.x-point.x,p.y+.921-point.y,p.z-point.z);
   if(dist>r)continue;
   const weight=1-dist/r;
   g.crowd.hurt(p,22+weight*159,new V(p.x,p.y+.88,p.z),Math.atan2(p.x-point.x,point.z-p.z),2.66+weight*9.34)
  }
 }
 function discharge(cam){
  const g=game;
  if(!g||g.delay>0||g.toss>0)return;
  const tank=Journey.driving&&Journey.display?.isTank?Journey.display:null;
  const aerial=!!tank||RotorFlight.active||QuickTravel.active,jet=QuickTravel.active;
  const hit=contact(cam,spot,aerial||!walking?359:197);
  const {point,normal}=hit;
  const source=tank?tank.shoot(point):jet?QuickTravel.jet.fire():RotorFlight.active?
   RotorFlight.model.body.localToWorld(new V(g.lastHand?2.18:-2.18,1.122,2.2)):
   walking&&g.kit.gun.visible?g.kit.muzzle.clone():cam.position.clone().add(new V(.37,-.32,-.85).applyQuaternion(cam.quaternion));
  g.lastHand=!g.lastHand;
  const dir=point.clone().sub(source).normalize();
  g.kick=1;g.brace=.379;g.last=g.time;g.delay=tank?.954:aerial?.39:.118;
  g.fx.event({type:'flash',point:source,weapon:jet?'jet':aerial?'air':'smg',dir});
  alarm(g,source,14);
  if(aerial){
   g.projectiles.push({kind:'bolt',v:dir.multiplyScalar(128),p:source.clone(),hit,eta:source.distanceTo(point)/128});
   return
  }
  g.fx.event({type:'trace',from:source,to:point});
  if(hit.miss)return;
  alarm(g,point,12.7);g.dirty=true;
  if(hit.person){
   g.crowd.hurt(hit.person,56,point,Math.atan2(dir.x,-dir.z))
  }else{
   g.fx.event({type:'impact',point,normal});
   g.decal('chip',point,normal,.118)
  }
 }
 function throwItem(cam){
  const g=game;
  const origin=walking&&Avatar.rig?.root.visible?g.kit.lob.position.clone():
   cam.position.clone().add(new V(.218,-.168,-.41).applyQuaternion(cam.quaternion));
  const hit=contact(cam,spot,52);
  const end=hit.point.clone();
  if(hit.miss){
   ray.ray.at(16,end);end.y=g.ground(end.x,end.z);
   hit.normal=unit;hit.miss=false
  }
  const d=end.distanceTo(origin),life=clamp(.31+d*.029,.49,1.38);
  const v=end.clone().sub(origin).multiplyScalar(1/life);
  v.y+=6.9*life;
  g.projectiles.push({kind:'grenade',p:origin,v,eta:life,hit});
  g.cool=1.19
 }
 function project(g,dt){
  for(let i=g.projectiles.length-1;i>=0;i--){
   const a=g.projectiles[i],t=Math.min(dt,a.eta);
   const from=a.p.clone();
   a.eta-=dt;a.p.addScaledVector(a.v,t);
   if(a.kind==='grenade'){
    a.p.y-=6.9*t*t;a.v.y-=13.8*t;
    const ground=g.ground(a.p.x,a.p.z);
    if(a.p.y<ground&&a.eta>.03){a.p.y=ground;a.eta=0;a.hit.normal=unit;a.hit.object=null}
   }else g.fx.event({type:'trail',from,to:a.p});
   if(a.eta<=0){
    a.hit.point=a.p;
    blast(g,a.hit,a.kind==='bolt');
    g.projectiles.splice(i,1)
   }
  }
 }

 function frame(dt){
  const g=game;if(!g)return false;
  if(g.level!==D.k){stop();return false}
  const active=enabled();
  ui.hidden=!active;document.body.classList.toggle('action-playing',!!active);
  if(!active){release();g.kit.gun.visible=g.kit.lob.visible=false;return false}
  const cam=Avatar.camera;cam.updateMatrixWorld();
  g.time+=dt;g.cool=Math.max(0,g.cool-dt);g.brace=Math.max(0,g.brace-dt);
  g.delay=Math.max(0,g.delay-dt);g.kick*=Math.exp(-dt*14);g.confirm-=dt;
  const tracked=Journey.driving&&Journey.display?.isTank;
  const aerial=tracked||QuickTravel.active||RotorFlight.active;
  if(alt&&!g.toss&&g.cool<=0&&!aerial){g.toss=.001;g.sent=false}
  alt=false;
  if(aerial)g.toss=0;
  if(g.toss){g.toss+=dt;if(g.toss>.68)g.toss=0}
  wield(g,cam);
  if(g.toss>=.339&&!g.sent){g.sent=true;throwItem(cam)}
  if((held||queued)&&g.delay<=0){discharge(cam);queued=false}
  project(g,dt);
  for(const m of g.marks)if(m.w>0)m.w=lerp(m.w,m.target,1-Math.exp(-12*dt));
  g.fx.update(dt,cam,paint);
  cursor.className=g.confirm>0?'confirmed':'';
  ui.classList.toggle('tracked',!!tracked);
  if(tracked){
   const amount=clamp(1-g.delay/.954,0,1);
   cursor.style.setProperty('--charge',Math.round(360*amount)+'deg');
   const label=amount===1?'主炮开火':'主炮冷却中';
   if(fire.getAttribute('aria-label')!==label)fire.setAttribute('aria-label',label)
  }else if(fire.hasAttribute('aria-label'))fire.removeAttribute('aria-label');
  word(fire.lastChild,QuickTravel.active?'掌心炮':tracked?'主炮':RotorFlight.active?'开炮':'开火');
  toss.hidden=aerial;toss.disabled=!!(g.cool||g.toss);
  $('aHint').hidden=g.time>=g.tip;
  return true
 }
 function press(e,on){
  if(e.button>0)return;
  if(on){
   e.stopPropagation();e.preventDefault();fire.setPointerCapture(e.pointerId);
   spot.set(0,0);held=queued=true;fire.classList.add('held')
  }else{held=false;fire.classList.remove('held')}
 }
 fire.onpointerdown=e=>press(e,true);
 fire.onlostpointercapture=fire.onpointercancel=fire.onpointerup=e=>press(e,false);
 fire.onclick=e=>{if(!e.detail){spot.set(0,0);queued=true}};
 toss.onclick=()=>{spot.set(0,0);alt=true;toss.blur()};
 blood.onclick=()=>{paint=!paint;word(blood,paint?'血迹开':'血迹关');blood.setAttribute('aria-pressed',String(paint));blood.blur()};
 restore.onclick=()=>{clear();restore.blur()};
 $('aClose').onclick=()=>stop();launch.onclick=()=>{dock.close();toggle()};
 // Keep dragging for camera movement. A single tap releases a shot in
 // the same frame without opening campus landmark details underneath it.
 el.addEventListener('pointerdown',e=>{
  if(!enabled()||!joystickLook||e.button!==0)return;
  spot.set(0,0);held=queued=true
 },true);
 el.addEventListener('pointerup',e=>{
  if(!game||!enabled()||e.button!==0)return;
  if(joystickLook){held=false;return}
  if(!drag||drag.id!==e.pointerId||drag.m>=5)return;
  spot.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
  drag=null;queued=true;e.stopImmediatePropagation()
 },true);
 addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||e.metaKey||e.ctrlKey||e.altKey||VehicleAction.editing(e)||dock.open||Lookbook.open)return;
  if(e.code==='F8'){
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle();return
  }
  if(!enabled()||e.shiftKey||!['KeyJ','KeyU','Backspace'].includes(e.code))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.repeat)return;
  spot.set(0,0);
  if(e.code==='KeyJ'){held=queued=true;fire.classList.add('held')}
  if(e.code==='KeyU')alt=true;
  if(e.code==='Backspace')clear()
 },true);
 addEventListener('keyup',e=>{if(e.code==='KeyJ'){held=false;fire.classList.remove('held')}},true);
 addEventListener('blur',release);
 document.addEventListener('visibilitychange',release);
 return {get active(){return !!game},get crowd(){return game?.crowd},get aiming(){return aim()},
  get state(){return game},get playable(){return !!enabled()},clear,stop,toggle,frame}
})();
