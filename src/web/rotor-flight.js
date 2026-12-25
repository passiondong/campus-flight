'use strict';
const RotorFlight=window.RotorFlight={
 active:false,cam:0,color:0,zone:null,plane:null,model:null,fx:null,base:null,
 labels:['尾随','驾驶舱','观察舱','俯瞰'],
 enter(options={}){
  if(!window.ready||!Journey.ready||Journey.busy||loading)return;
  if(this.active){CampusAccess.act();return}
  if(walking&&this.plane?.ground&&!options.new&&!options.fromDoor&&CampusAccess.nearby()?.kind==='air'){CampusAccess.begin('air',true);return}
  if(Companion.moving||Lifts.alighting){notice('请等乘客上下车');return}
  if(QuickTravel.active)QuickTravel.leave();
  if(document.pointerLockElement)document.exitPointerLock();
  if(Hoops.active)Hoops.exit(true);
  if(Aquatics.active)Aquatics.finish(false,true);
  if(Riding.active)Riding.stop();
  if(Journey.driving)Journey.closeMode();
  if(walking)walkMode(false);
  Venues.stand();window.StreetLife?.stand();
  Journey.abortRoute(true);Journey.clearInput();stopTour();closePanel();hideInfo();
  if(mapOpen)toggleMap();manual();
  const resume=this.model&&this.plane.ground&&!options.new;
  if(!resume){
   this.destroy();
   this.zone=new RotorZone();this.base=new RotorBase(this.zone);
   this.fx=new RotorEffects(this.zone);
   this.plane=new RotorMotor.Airframe(this.zone.home,this.zone.limit,
    typeof options.height==='number'?clamp(options.height,0,550):0)
  }
  this.active=true;this.cam=options.cam??0;this.zoom=1;
  this.look=this.cam?0:options.height?-.621:-.454;this.tilt=0;
  this.lookTime=options.height?5.4:3.6;
  this.hudTime=this.refresh=this.routeIndex=this.held=0;this.frameTime=0;
  this.lamp=lights!=='day';this.mode='';this.ticking=0;this.noticeAt=0;
  this.camLift=0;
  if(!resume||this.model.low!==(quality===0))this.rebuild();
  if(!options.height&&!options.parked)this.plane.takeoff(17);
  if(options.tour)this.tour();
  this.model.interior(this.cam===1||this.cam===2?this.cam:0);
  this.cue=options.parked?9:7;
  this.mapPlot=ctx=>this.zone.map(ctx,this.plane);
  this.base.update();this.position(0);this.camera(.001,true);
  document.body.classList.add('rotor');
  Journey.hud();RotorHUD.show(true);RotorHUD.draw();
  prev.copy(camera.position);trackSun(true);visibility(true);drawMap();speed=0;
  renderer.shadowMap.needsUpdate=quality>0
 },
 park(){
  if(this.model||!window.ready||!Journey.ready||this.active||loading)return;
  this.zone=new RotorZone();this.base=new RotorBase(this.zone);
  this.fx=new RotorEffects(this.zone);
  this.plane=new RotorMotor.Airframe(this.zone.home,this.zone.limit,0);
  this.cam=0;this.lamp=false;this.look=0;this.refresh=0;
  this.mapPlot=ctx=>this.zone.map(ctx,this.plane);
  this.rebuild();this.model.pilot.forEach(o=>o.visible=false);
  this.position(0);this.base.update()
 },
 rebuild(){
  this.model?.form.release();
  const m=this.model=new Apache({low:quality===0,color:this.color});
  // Bake no stationary aircraft into the campus sun map. Project its
  // own moving silhouette separately under the landing gear.
  m.body.traverse(o=>{if(o.isMesh)o.castShadow=false});
  m.interior(this.cam===1||this.cam===2?this.cam:0);
  m.angle=0;scene.add(m.body)
 },
 destroy(){
  if(this.active)this.stop(false);
  this.base?.dispose();this.model?.form.release();this.fx?.dispose();
  this.base=this.model=this.fx=this.plane=this.zone=null
 },
 stop(keep=false){
  if(!this.active)return;
  this.active=false;CampusAccess.pending=false;
  if(keep&&this.model){
   this.model.interior(0);this.model.setRotor(0,0);this.model.updateLights(false);
   this.fx.wash.visible=false;this.plane.rpm=0;this.plane.powered=false;
   this.model.pilot.forEach(o=>o.visible=false)
  }
  document.body.classList.remove('rotor','inAirCab');RotorHUD.show(false);
  Journey.clearInput();closePanel();
  if(mapOpen)toggleMap();
  camera.near=.44;resize();Journey.hud();
  if(!keep)this.destroy()
 },
 dismiss(){
  if(!this.active)return;
  const p=this.plane;
  this.stop(p.ground);
  camera.position.set(p.x,p.y+5.9,p.z);yaw=p.h;pitch=-.183;
  camera.rotation.set(pitch,-yaw,0,'YXZ');
  manual();camera.updateMatrixWorld();sky.position.copy(camera.position);prev.copy(camera.position)
 },
 leave(){
  if(!this.active)return;
  const p=this.plane;
  if(!p.ground||p.phase!=='landed'){this.home();return}
  const s=Math.sin(p.h),c=Math.cos(p.h);
  const candidates=[1,-1].map(k=>[p.x-c*4.82*k+s*2.1,p.z-s*4.82*k-c*2.1]);
  const [x,z]=candidates.find(([x,z])=>validLanding(x,z))||candidates[0];
  this.stop(true);
  camera.position.set(x,this.zone.ground(x,z)+1.78,z);
  yaw=Math.atan2(p.x-x,z-p.z);pitch=-.076;
  walkMode(true);prev.copy(camera.position);
  notice('已离开驾驶舱 · F / Enter 重新登机')
 },
 cycle(cam=(this.cam+1)%4){
  if(!this.active)return;
  this.cam=cam;this.look=this.tilt=this.lookTime=0;
  this.model.interior(this.cam===1||this.cam===2?this.cam:0);
  this.camLift=this.refresh=0;
  this.camera(.016,true);prev.copy(camera.position);
  notice(this.labels[this.cam]+'　·　C 切换视角');RotorHUD.draw()
 },
 orbit(dx,dy){
  if(!this.active)return;
  this.look=RotorMotor.turn(this.look+dx*.0043);
  if(this.cam===1||this.cam===2)this.look=clamp(this.look,-1.51,1.51);
  this.tilt=clamp(this.tilt+dy*.00381,-.392,.86);
  this.lookTime=3.35;manualTime=performance.now()
 },
 hover(){
  this.plane.hold();this.cue=0;RotorHUD.draw()
 },
 toggle(){
  const p=this.plane;
  if(p.phase==='landed')p.takeoff(17);
  else if(p.phase==='hold'&&p.speed<.16&&p.safety.land){
   p.go({x:p.x,z:p.z,h:p.h,y:p.y,touch:p.safety.floor},'landing')
  }else this.hover();
  this.cue=0;RotorHUD.draw()
 },
 home(){
  const p=this.plane;
  if(p.ground&&p.phase==='landed'&&p.distance<.32){notice('已在停机坪 · E 起飞 · F / Enter 离机');return}
  p.rtb(this.zone.altitude(p,p.home));
  this.cue=0;this.lookTime=0;
  RotorHUD.draw();notice('自动返航 · WASD 或空格接管')
 },
 tour(){
  const p=this.plane;
  this.cue=0;
  if(p.phase==='tour'){this.hover();return}
  let d=1e9;
  this.zone.tour.forEach(({x,z},i)=>{
   let v=Math.hypot(x-p.x,z-p.z);if(v<d){d=v;this.routeIndex=i}
  });
  this.tourTarget();this.lookTime=1;
  notice('环校巡航 · K 悬停 · R 自动返航')
 },
 tourTarget(){
  const p=this.plane,o=this.zone.tour[this.routeIndex];
  p.go({...o,y:this.zone.altitude(p,o)})
 },
 position(dt){
  const p=this.plane,m=this.model;
  const shake=.0036*Math.sin(p.elapsed*31)*p.rpm;
  m.body.position.set(p.x,p.y+(.016+shake)*clamp(p.agl,0,1),p.z);
  m.body.rotation.set(p.pitch+shake*.246,PI-p.h,p.roll+shake*.416,'YXZ');
  m.animate(dt,{rpm:p.rpm,pitch:p.pitch,bank:p.roll,collective:p.collective,look:this.look,lamp:this.lamp&&p.rpm>.063});
  m.body.updateMatrixWorld(true);
  this.fx.update(dt,p);
  this.refresh-=dt;
  if(this.refresh<=0){
   this.refresh=this.cam===1||this.cam===2?(quality===0?.099:.065):.625;
   m.readouts({yaw:p.h,pitch:p.pitch,bank:p.roll,speed:p.speed,rpm:p.rpm,altitude:p.agl,vertical:p.vy,distance:p.distance,
    name:school.en+'  /  01',mode:({hold:'HOLD',tour:'TOUR',landing:'LAND',return:'HOME',settle:'LAND',depart:'LIFT'})[p.phase]||'PARK',plot:this.mapPlot})
  }
 },
 camera(dt,snap=false){
  const p=this.plane,v=this.cam,inside=v===1||v===2;
  this.lookTime=Math.max(0,this.lookTime-dt);
  if(!drag&&!this.lookTime&&(p.speed>1.65||inside||p.automatic)){
   this.look=RotorMotor.blend(this.look,0,2.196,dt);this.tilt=RotorMotor.blend(this.tilt,0,2.16,dt)
  }
  const opt=([-6,0,8][sight]||0)+(camera.aspect<1?13:0);
  let fov=(inside?75.6:v===3?53:54.6)+opt+Math.min(p.speed*.156,6);
  const near=inside?.072:.324;
  if(inside){
   const point=new V(...(v===1?Apache.eye:Apache.frontEye));
   this.model.body.localToWorld(point);
   camera.position.copy(point);
   yaw=p.h+this.look;pitch=clamp(-.159-this.tilt-p.pitch*.694,-1.327,1.02);
   camera.rotation.set(pitch,-yaw,-p.roll*.894,'YXZ')
  }else{
   const angle=p.cameraYaw+this.look;
   const forward=Math.sin(angle),north=Math.cos(angle);
   const scale=clamp(.874/camera.aspect,1,1.99);
   const distance=scale*this.zoom*(v===3?31.84:20.78+Math.min(3.89,p.speed*.105));
   const elevation=v===3?clamp(1.126+this.tilt,.18,1.48):clamp(.253+this.tilt,-.207,1.164);
   const wanted=distance*Math.cos(elevation),lift=distance*Math.sin(elevation);
   const targetSide=window.CampusAction?.playable?Math.min(4.39,distance*.167):0;
   this.shoulder=snap?targetSide:RotorMotor.blend(this.shoulder||0,targetSide,8.53,dt);
   const x=p.x-forward*wanted+north*this.shoulder,z=p.z+north*wanted+forward*this.shoulder;
   let y=p.y+2.64+lift,minimum=this.zone.ground(x,z)+1.236;
   if(y<this.zone.high+8)for(let j=2;j<=10;j++){
    const k=j/10,u=p.x-forward*wanted*k,w=p.z+north*wanted*k;
    const h=solidHeight(u,w)+.94;
    if(h>lerp(p.y+2,y,k))minimum=Math.max(minimum,Math.min(h+6,p.y+2+(h-p.y-2)/k));
   }
   this.camLift=Math.max(minimum-y,snap?0:RotorMotor.blend(this.camLift,0,4.35,dt));
   y+=this.camLift;
   camera.position.set(x,y,z);yaw=angle;
   pitch=Math.atan2(p.y+(v===3?2.12:1.856)-y,wanted+(v===3?.4:1.257));
   camera.rotation.set(pitch,-yaw,-p.roll*(v===3?.132:.264),'YXZ')
  }
  if(Math.abs(fov-camera.fov)>.062||camera.near!==near){camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()}
  camera.updateMatrixWorld();sky.position.copy(camera.position)
 },
 step(dt){
  const p=this.plane;
  if(!this.active||!p)return;
  if(this.model.low!==(quality===0))this.rebuild();
  const held=k=>Number(key.has(k));
  const axis=x=>clamp(x,-1,1);
  const pause=mapOpen||!!which;
  if(!pause){
   const input={
    drive:axis(held('KeyW')-held('KeyS')-joy.y+stick.z),
    turn:axis(held('KeyD')-held('KeyA')+stick.turn*.76+joy.x),
    slide:axis(held('ArrowRight')-held('ArrowLeft')+stick.x),
    lift:axis(held('KeyE')-held('KeyQ')+held('ArrowUp')-held('ArrowDown')+stick.lift),
    brake:!!held('Space')||!!(gamepadID!==null&&(padButtons&1)),
    boost:stick.turbo||!!(held('ShiftLeft')||held('ShiftRight'))
   };
   if(input.drive||input.turn||input.slide||input.brake||input.lift)this.cue=Math.min(.916,this.cue);
   if(!p.automatic&&p.speed>5&&p.y<this.zone.high&&input.lift<=0){
    const t=.156+p.speed/43;
    const next=this.zone.limit(p.x+p.vx*t,p.z+p.vz*t,p.h);
    if(next.limit>p.y+.487){
     p.warn(next.limit>850?'已到地图边缘':'前方受阻 · E 爬升',.67);
     input.brake=true
    }
   }
   p.advance(dt,input);
   CampusAccess.checkLanding(input);if(!this.active)return;
   if(p.phase==='tour'&&p.arrived){this.routeIndex=(this.routeIndex+1)%this.zone.tour.length;this.tourTarget()}
   this.cue=Math.max(0,this.cue-dt)
  }
  this.position(dt);this.camera(dt);this.hudTime-=dt;
  if(this.hudTime<=0){this.hudTime=.067;RotorHUD.draw();this.base.update()}
 },
 padInput(data,hit){
  if(hit&8){CampusAccess.act();return}
  if(hit&4)this.cycle();
  if(hit&2)this.home();
  if(hit&16)this.tour();
  if(hit&1)this.hover();
  if(hit&(1<<8)){toggleMap();return}
  if(hit&(1<<9)){RotorHUD.menu();return}
  Object.assign(stick,data)
 },
 key(e){
  if((e.code==='Digit6'||e.code==='Numpad6')&&!which){
   if(!e.repeat)this.active?CampusAccess.act():this.enter();
   e.preventDefault();return true
  }
  if(!this.active)return false;
  const controls={
   KeyC:()=>this.cycle(),KeyK:()=>this.tour(),KeyR:()=>this.home(),
   KeyI:()=>RotorHUD.menu(),KeyB:()=>{this.lamp=!this.lamp;RotorHUD.draw()},
   KeyO:()=>this.toggle(),KeyH:()=>RotorHUD.help(),KeyG:()=>this.dismiss(),
   KeyM:()=>{closePanel();toggleMap()},KeyL:()=>lockFlight(),
   KeyP:()=>photo(),Tab:()=>document.body.classList.toggle('clean')
  };
  if(controls[e.code]){e.preventDefault();if(!e.repeat)controls[e.code]();return true}
  if(/^Key[WASDQE]$|^Arrow|^Space|^Shift/.test(e.code)){
   e.preventDefault();
   if(!e.repeat){
    if(which)closePanel();if(mapOpen)toggleMap();key.add(e.code);manual()
   }
  }
  return true
 }
};
