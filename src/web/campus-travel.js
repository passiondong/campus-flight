'use strict';
// Instant changes use the player's position, including from either airborne
// mode. F / Enter still interacts locally with a parked vehicle.
const QuickTravel={
 jet:null,zone:null,dock:null,
 get active(){return !!this.jet?.active},
 mode(){
  return this.active?'jet':RotorFlight.active?'air':Journey.driving?'car':walking?'walk':'fly'
 },
 view(){
  return this.active?RocketPilot.views[this.jet.cam]:
   RotorFlight.active?RotorFlight.labels[RotorFlight.cam]:
   Journey.driving?(Journey.display?.isTank?CampusTank.views:['跟车','驾驶位','引擎盖'])[Journey.cam]:
   walking?Avatar.mode?'第三人称':'第一人称':['长焦','标准','广角'][sight]
 },
 hide(){
  return Lookbook.open||!window.ready||loading||!Journey.ready||!!which||mapOpen||!$('info').hidden||
   CampusLens.active||CampusAccess.active||CourtDay.watching||!!document.body.classList.contains('film-on')
 },
 init(){
  this.dock=new MobilityDock({mode:()=>this.mode(),view:()=>this.view(),hide:()=>this.hide(),
   release:()=>Journey.clearInput(),pick:id=>this.pick(id),cycle:()=>this.cycle(),
   same:id=>{if(id==='walk'&&(Riding.active||Aquatics.active||Hoops.active))this.pick('walk')}});
  this.dock.person(()=>PlayerStyle.menu());
  VectorVisor.init(this);
  const tip=document.createElement('div');tip.className='rocket-tip';
  tip.innerHTML='<strong>矢量飞行　·　手脚喷射</strong><span>X 第一人称　 C 切换视角　 空格悬停</span><span>WASD 移动　 E 上升　 Q 下降　 Shift 加速</span>';
  document.body.append(tip);
  const button=document.createElement('button');button.id='jetBoost';button.textContent='加速';button.dataset.key='ShiftLeft';
  $('vertical').prepend(button)
 },
 jetView(index){
  const j=this.jet;
  if(!j?.active)return;
  if(j.cam!==2)this.outerView=j.cam;
  j.cam=index;
  j.camera(camera,pitch,0);VectorVisor.sync(j,camera);
  this.dock.refresh();
  const touch=matchMedia('(pointer:coarse)').matches;
  notice(index===2?(touch?'头盔视角　·　点外视返回':'第一人称　·　X 返回　 Z 精简'):
   RocketPilot.views[index]+(touch?'　·　点相机换视角':'　·　C 换视角'))
 },
 cycle(){
  if(this.active){
   this.jetView((this.jet.cam+1)%RocketPilot.views.length)
  }else if(RotorFlight.active)RotorFlight.cycle();
  else if(Journey.driving)Journey.cycle();
  else if(walking)Avatar.toggle();
  else{sight=(sight+1)%3;resize();manual();notice(this.view()+'　·　C 换视角')}
 },
 input(e){
  if(VehicleAction.editing(e)||which||mapOpen)return false;
  if(e.code==='KeyC'&&(!walking||this.active)){
   e.preventDefault();if(!e.repeat)this.cycle();return true
  }
  if(!this.active)return false;
  if(VectorVisor.key(e,this))return true;
  if(VehicleAction.key(e,()=>this.dock.choose('walk')))return true;
  if(e.code==='KeyG'||e.code==='KeyK'||e.code==='KeyO'){
   e.preventDefault();
   if(!e.repeat){
    if(e.code==='KeyG')this.dock.choose('fly');
    else if(e.code==='KeyO')this.cycle();
    else{this.jet.apex=-Infinity;this.jet.v.set(0,0,0);Journey.clearInput();notice('悬停')}
   }
   return true
  }
  return false
 },
 leave(){
  if(!this.active)return;
  VectorVisor.close();this.jet.stop();document.body.classList.remove('rocket-on');Journey.clearInput();
  camera.near=.44;resize()
 },
 drop(){
  this.leave();this.jet?.dispose();this.zone=this.jet=null
 },
 adopt(x,y,z,h){
  const j=this.jet??=new RocketPilot(scene,quality===0,{
   floor:(x,z)=>{
    const c=this.zone.column(Math.round(x*.5),Math.round(z*.5));
    return Math.max(c.ground,c.obstacle,height(x,z),solidHeight(x,z))
   },radius:D.r-64,ceiling:689,speed:48
  });
  this.zone??=RotorFlight.zone||new RotorZone();
  if(Wardrobe.ready)j.dress(Avatar.face,PlayerStyle.color);
  this.outerView=0;j.start(x,y,z,h);document.body.classList.add('rocket-on');
  pitch=-.194;yaw=h;j.camera(camera,pitch,0);
  document.querySelector('.rocket-tip strong').textContent=j.dual?'潮隼 S4　·　双喷背囊':'矢量飞行　·　手脚喷射';
  notice((j.dual?'双喷背囊':'矢量飞行')+'　·　点漫步或按 1 落地')
 },
 step(dt){
  const j=this.jet,k=c=>Number(key.has(c));
  const held=!!which||mapOpen;
  pitch=clamp(pitch,-1.364,.94);
  if(!held){
   yaw+=dt*(k('ArrowRight')-k('ArrowLeft')+stick.turn)*1.74;
   pitch=clamp(pitch+dt*(k('ArrowUp')-k('ArrowDown')+stick.tilt),-1.364,.94);
   j.update(dt,{aim:window.CampusAction?.aiming,drive:k('KeyW')-k('KeyS')+stick.z-joy.y,slide:k('KeyD')-k('KeyA')+stick.x+joy.x,
     lift:clamp(k('KeyE')-k('KeyQ')-k('ControlLeft')+stick.lift,-1,1),
     boost:!!(k('ShiftLeft')||k('ShiftRight')||stick.turbo),brake:k('Space')||!!(gamepadID!==null&&(padButtons&1))
    },yaw,pitch)
  }
  j.camera(camera,pitch,dt);VectorVisor.sync(j,camera);sky.position.copy(camera.position)
 },
 origin(){
  const p=this.active?this.jet:RotorFlight.active?RotorFlight.plane:Journey.driving?Journey.car:camera.position;
  return {x:p.x,z:p.z,y:Journey.driving?Journey.display.bodyY:p.y-(walking?1.78:0),h:p.h??yaw}
 },
 landing(x,z,h){
  const car=Journey.car,plane=RotorFlight.plane;
  // Parking can finish asynchronously on first entry. Reserve the stage
  // even before the parked mesh arrives, including space for the lens.
  const [px,pz,ph]=RotorZone.sites[D.k];
  const parked=plane?.ground?plane:{x:px,z:pz,h:ph};
  const tryAt=(x,z)=>{
   if(!validLanding(x,z))return;
   const y=pedestrianY(x,z);
   if(car&&Math.abs(y-Journey.display.bodyY)<2.2){
    const t=StreetLife.carBounds(car,x,z,car.h);
    if(Math.abs(t.lat)<car.spec.w+.45&&Math.abs(t.fwd)<car.spec.end+.43)return
   }
   if(Math.hypot(x-parked.x,z-parked.z)<4.74)return;
   for(let d of [0,1.7,3.7]){
    const p=StreetLife.carBounds(parked,x-d*Math.sin(h),z+d*Math.cos(h),parked.h);
    if(p.fwd>-8.7&&p.fwd<6.8&&Math.abs(p.lat)<(p.fwd< -3.6?1.74:3.77))return
   }
   if(!Avatar.clearAt(x,y+1.71,z))return;
   return {x,y,z}
  };
  const here=tryAt(x,z);
  if(here)return here;
  for(let radius=1.24;radius<338;radius+=radius<9?.79:radius<34?1.79:5.63){
   const count=radius<14?18:32;
   for(let i=0;i<count;i++){
    const a=h-Math.PI*.5+(i%2?i+1:-i)*Math.PI/count;
    const p=tryAt(x+Math.sin(a)*radius,z-Math.cos(a)*radius);if(p)return p
   }
  }
 },
 async pick(id,forced){
  if(!window.ready||loading||!Journey.ready||Journey.busy||CampusAccess.active)return;
  if(Companion.moving||Lifts.alighting){notice('等乘客上下车后即可切换');return}
  const {x,y,z,h}=forced||this.origin();
  const startBeside=id==='jet'&&(Journey.driving||RotorFlight.active&&RotorFlight.plane.ground);
  const type=id==='tank'?'tank':id==='roadster'?'sl63':Journey.car?Journey.selected:'sl63',spec=Motor.profiles[type];
  if(id==='tank'||id==='roadster')id='car';
  if(id==='car'&&type==='tank'&&(Companion.active||Lifts.active)){notice('请先结束同行或接送，再切换单人坦克');return}
  let slot,place;
  if(id==='car'){
   slot=Journey.roads.park(x,z,h,spec)||Journey.baseSlot(spec);
   if(!slot){notice('附近没有可用道路');return}
  }
  if(id==='walk'){
   place=this.landing(x,z,h);
   if(!place){notice('附近没有可落脚的地面');return}
  }
  if(document.pointerLockElement)document.exitPointerLock();
  CampusAccess.reset();if(Hoops.active)Hoops.exit(true);
  if(Aquatics.active)Aquatics.finish(false,true);
  if(Riding.active)Riding.stop();
  this.leave();
  if(RotorFlight.active)RotorFlight.dismiss();
  if(Journey.driving)Journey.closeMode();
  Venues.stand();StreetLife.stand();
  if(walking)walkMode(false);
  Journey.clearInput();Journey.abortRoute(true);manual();closePanel();hideInfo();
  if(mapOpen)toggleMap();
  pitch=-.172;yaw=h;
  if(id==='walk'){
   Avatar.pref=true;
   camera.position.set(place.x,place.y+1.78,place.z);walkMode(true);pitch=-.094;
   notice('步行　·　C 切换视角　·　F / Enter 上车或登机')
  }else if(id==='car'){
   await Journey.start(type,slot,true);
   if(!Journey.driving&&Journey.ready)await Journey.start(type,Journey.baseSlot(spec),true)
  }else if(id==='air'){
   const f=RotorFlight;
   f.enter({new:true,height:25});
   if(f.active){
    const p=f.plane,r=D.r-82;
    p.h=p.cameraYaw=h;p.x=clamp(x,-r,r);p.z=clamp(z,-r,r);
    p.safety=f.zone.limit(p.x,p.z,h);
    p.heightLock=p.startHeight=p.y=Math.max(Math.min(510,y),p.safety.limit+18,p.safety.floor+25);
    p.agl=p.y-p.safety.floor;
    f.look=-.514;f.lookTime=4.21;f.position(0);f.camera(0,true);RotorHUD.draw()
   }
  }else if(id==='jet'){
   const open=startBeside?this.landing(x,z,h):null;
   this.adopt(open?.x??x,open?.y??y,open?.z??z,h)
  }
  else{
   camera.position.set(x,Math.max(y+2.72,solidHeight(x,z)+5,height(x,z)+6.2),z);
   camera.rotation.set(pitch,-yaw,0,'YXZ');notice('自由飞行　·　按 1 落地')
  }
  sky.position.copy(camera.position);prev.copy(camera.position);camera.updateMatrixWorld();
  Journey.hud();this.dock.update();trackSun(true);visibility(true);drawMap();speed=0;
  renderer.shadowMap.needsUpdate=quality>0
 }
};
