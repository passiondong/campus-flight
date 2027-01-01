'use strict';
const Journey={
 gaze:new Motor.Gaze(),lookMode:1,
 driving:false,busy:false,token:0,car:null,auto:false,display:null,roads:null,cam:0,lightMode:0,selected:'sedan',paint:0,
 hint:0,door:0,lastFree:null,road:null,objective:null,route:null,tile:null,aim:0,tilt:0,glanceTime:0,
 routeTime:0,turn:null,brakeFlash:0,driveStart:0,dist:0,ready:false,navClock:0,
 bases:{
  seu:[834,-7,-1.62,'南工路'],xdu:[-18,16,1.04,'内环南路'],
  nus:[-139,-112,-.51,'Kent Ridge Crescent'],ntu:[234,692,.93,'Nanyang Drive']
 },
 resetWorld(){
  window.Lifts?.reset();
  window.Companion?.reset();
  ContactLight.reset();
  window.Avatar?.clear();
  this.token++;this.busy=false;this.closeMode();
  Venues.clear();
  this.display?.dispose();this.display=null;this.car=null;this.roads=null;
  this.objective=this.route=this.turn=null;
  this.road=this.lastFree=null;this.aim=this.tilt=this.door=this.cam=this.hint=this.dist=0;
  this.auto=false;this.ready=false;this.lightMode=0;
  window.StreetLife?.dispose();
  window.StreetFX?.clear()
 },
 async setup(k){
  this.roads=new StreetCourse();
  window.StreetFX?.refresh();
  Venues.loaded();
  await window.StreetLife?.init(this.roads);
  this.ready=true;this.hud();this.navClock=0;
  $('atWheel').disabled=false
 },
 async start(type=this.selected,slot=null,withDriver=true){
  if(this.busy||!this.roads)return;
  this.auto=false;this.autoBrake=false;
  const spec=Motor.profiles[type]||Motor.profiles.sedan;
  if(spec.tracked&&(Companion.active||Lifts.active)){notice('曜石 X7 为单人载具，请先结束同行或接送');return}
  if(!slot){
   const origin=this.car||camera.position,usingBase=!this.car&&(!walking&&origin.y-height(origin.x,origin.z)>100);
   slot=usingBase?this.baseSlot(spec):this.roads.park(origin.x,origin.z,this.car?.h??yaw,spec);
  }
  if(!slot){notice('这里找不到空旷道路，请先回全景');return}
  if(this.roads.obstacle(slot.x,slot.z,slot.h,{spec})){
   slot=this.roads.park(slot.x,slot.z,slot.h,spec);
   if(!slot){notice('附近道路较窄，换一处再试');return}
  }
  const id=++this.token;
  this.busy=true;$('atWheel').disabled=true;
  try{
   const model=type==='sl63'||spec.tracked?null:await FleetArt.model(spec.model);
   if(id!==this.token)return;
   if(QuickTravel.active)QuickTravel.leave();
   if(RotorFlight.active)RotorFlight.dismiss();
   const car=new Motor.Car(type,slot.x,slot.z,slot.h);
   window.RoadFleet?.spawnArea(car);
   if(this.selected!==type){this.paint=type==='sl63'?clamp(Number(new URLSearchParams(location.search).get('paint'))|0,0,SLRoadster.paints.length-1):type==='sport'?1:type==='suv'?2:0}
   this.display?.dispose();this.selected=type;this.car=car;
   const o=this.display=spec.tracked?new CampusTank(car,this.paint):WarmView.take(car,this.paint)||new PlayerVehicle(model,car,this.paint);
   scene.add(o.root);this.lastFree={x:slot.x,z:slot.z,h:slot.h};
   window.StreetFX?.refresh();
   this.road=this.roads.near(slot.x,slot.z);
   this.cam=0;this.routeTime=0;this.door=0;this.driveStart=performance.now();
   if(withDriver)this.takeSeat(true);else{this.driving=false;this.updateDisplay(0)}
  }finally{
   if(this.token===id){this.busy=false;$('atWheel').disabled=false}
  }
 },
 baseSlot(spec){
  const [x,z,a,n]=this.bases[D.k];
  return this.roads.park(x,z,a,spec,n)
 },
 async board(){
  if(window.Hoops?.active){Hoops.exit();return}
  if(window.Aquatics?.active){Aquatics.finish();return}
  if(!this.ready||this.busy)return;
  if(this.driving){this.leave();return}
  if(this.car&&Math.hypot(this.car.x-camera.position.x,this.car.z-camera.position.z)<6&&walking){CampusAccess.begin('car',true);return}
  if(this.car){
   if(!openPanel('board','我的车'))return;
   const d=Math.round(Math.hypot(this.car.x-camera.position.x,this.car.z-camera.position.z));
   button(panel,'回到驾驶位',()=>this.takeSeat(false),'row',this.car.spec.name+' · 距离 '+d+' m');
   button(panel,'开到附近道路',()=>this.start(this.selected,this.roads.park(camera.position.x,camera.position.z,yaw,this.car.spec)),'row','移动车辆并上车');
   if(walking)button(panel,'步行找车',()=>this.navigate('停车位置',this.car.x,this.car.z),'row');
   button(panel,'车库与外观',()=>this.garage(),'row');return
  }
  await this.start()
 },
 takeSeat(fresh){
  if(!this.car)return;
  Venues.stand();window.StreetLife?.stand();
  if(document.pointerLockElement)document.exitPointerLock();
  stopTour();closePanel();hideInfo();if(mapOpen)toggleMap();
  if(walking)walkMode(false);
  if(this.objective?.driveGoal){
   this.objective=this.objective.driveGoal;this.lastArrival=null;this.route=null
  }
  this.driving=true;this.autoBrake=false;this.clearInput();this.aim=this.tilt=0;this.glanceTime=0;
  this.door=fresh?0:.56;this.hint=7;this.routeTime=0;this.impactLine='';
  this.head=this.car.h;this.eyeLift=this.queueLift=0;this.zoom=1;this.camDistance=7.9;
  this.flashing=this.beacon=0;this.cancels=false;this.beaconTime=this.indicatorTime=0;
  this.ridePitch=0;this.rideBank=0;this.airCam=false;
  this.wantLamps=lights!=='day'||winter||shower;
  this.hud();this.updateDisplay(0);this.camera(.016,true);
  prev.copy(camera.position);manual();trackSun(true);visibility(true);drawMap();
  window.StreetLife?.board(this.display,this.car);
  if(this.display.isTank)notice(window.CampusAction?.active?'曜石 X7　·　拖动瞄准　J 开炮　C 视角':'曜石 X7　·　拖动旋转炮塔　C 视角　更多 → 自由战斗')
 },
 clearInput(){
  key.clear();zeroStick();joy.x=joy.y=0;drag=null;
  tiltBank=0;velocity.set(0,0,0);manualTime=performance.now();
  if($('pad'))$('pad').firstChild.style.transform=''
 },
 closeMode(){
  if(this.driving){this.driving=false;this.auto=false;this.clearInput()}
  if(this.car){
   this.car.sync();
   this.car.v=this.car.lateral=this.car.yawRate=this.car.brake=this.car.gas=0;
   this.car.roll=this.car.dive=this.car.bounce=this.car.suspensionV=this.car.accumulator=0;
   this.car.gear=1;this.car.steer=0;
   this.updateDisplay(0)
  }
  if(window.StreetLife)StreetLife.unseat();
  camera.near=.44;resize();this.hud()
 },
 leave(force=false){
  if(!this.driving||!this.car)return;
  const t=this.car;
  if(Lifts.alighting){notice('请等乘客下车');return}
  if(!force&&['door','enter'].includes(Companion.state)){notice('正在上车，请稍等片刻');return}
  if(!force&&Math.abs(t.v)>1.15){notice('请先停车，再按 F 或 Enter 下车');this.auto=false;this.autoBrake=true;return}
  let point=null;
  const target=this.objective;
  const lateral=target?(target.x-t.x)*Math.cos(t.h)+(target.z-t.z)*Math.sin(t.h):0;
  const preferred=Math.abs(lateral)>1?Math.sign(lateral):this.roads.side;
  for(const r of [1.68,1.91,2.44,3.08,3.74,5.2]){
   for(const side of [preferred,-preferred]){
    for(const v of [0,-1.51,1.85,-3.2,3.55]){
     const [x,z]=t.local(side*r,v);
     const eye=this.display.bodyY+1.78;
     if(!validLanding(x,z,eye)||!validLanding(x+.22,z,eye)||!validLanding(x,z+.22,eye))continue;
     let y=pedestrianY(x,z,true,eye);
     if(y===null||Math.abs(y-this.display.bodyY)>1.58)continue;
     if(RoadFleet.blocked(x,z)||StreetLife.people.some(p=>Math.hypot(p.x-x,p.z-z)<.74))continue;
     this.display.doorSide=side;
     point=new V(x,y+1.78,z);break
    }
    if(point)break
   }
   if(point)break
  }
  if(!point){notice('车旁没有空地，请换个位置');return}
  const h=this.objective?Math.atan2(this.objective.x-point.x,point.z-this.objective.z):t.h;
  this.closeMode();this.door=1.22;
  closePanel();hideInfo();if(mapOpen)toggleMap();
  camera.position.copy(point);yaw=h;pitch=-.055;
  walkMode(true);this.hud();this.routeTime=0;this.updateDisplay(.04);
  prev.copy(camera.position);
  if(!WalkUp.begin())notice(streetTouch.matches?'已停车　·　靠近车辆点「上车」':'已停车　·　F / Enter 上车　X 互动　G 飞行')
 },
 fly(){
  if(!this.car||!this.driving)return;
  const {x,z,h}=this.car;
  this.closeMode();closePanel();if(mapOpen)toggleMap();
  yaw=h;pitch=-.16;camera.position.set(x,height(x,z)+6,z);
  camera.position.y=Math.max(camera.position.y,solidHeight(x,z)+3.5);
  this.abortRoute(true);manual()
 },
 rescue(){
  if(!this.driving||!this.car)return;
  const b=this.car,n=this.roads.near(b.x,b.z,true),p=this.roads.park(b.x,b.z,b.h,b.spec);
  let use=p||this.lastFree||this.baseSlot(b.spec);
  if(!use)return;
  const old=b.mileage;
  b.setPose(use.x,use.z,use.h);b.mileage=old;this.display.ready=false;
  RoadFleet.spawnArea(b);
  this.auto=false;this.autoBrake=false;this.takeSeat(true);
  notice((n?.e.name||'附近道路')+' · 已回到行车道')
 },
 cycle(){
  if(!this.driving)return;
  this.cam=(this.cam+1)%3;this.aim=this.tilt=0;this.glanceTime=0;
  this.camera(.01,true);notice((this.display.isTank?CampusTank.views:['跟车视角','驾驶位','引擎盖视角'])[this.cam]+(streetTouch.matches?'':'　·　C 切换'))
 },
 beams(){
  if(!this.driving)return;
  this.lightMode=this.wantLamps?-1:1;this.wantLamps=!this.wantLamps;
  notice('近光灯已'+(this.wantLamps?'开启':'关闭'))
 },
 orbit(dx,dy){
  this.aim=clamp(this.aim+dx*.005,-PI,PI);this.tilt=clamp(this.tilt-dy*.004,-.34,.74);
  this.glanceTime=1.8;manualTime=performance.now()
 },
 indicate(side){
  this.beacon=this.beacon===side?0:side;this.cancels=false;this.beaconTime=0;
  notice(this.beacon===2?'双闪已开启':this.beacon?(side===1?'右转向灯':'左转向灯'):'转向灯已关闭')
 },
 signal(dt){
  const b=this.car;
  if(!this.driving){this.flashing=this.pulse=0;return}
  if(this.beacon&&this.beacon!==2){
   this.beaconTime+=dt;
   if(b.steer*this.beacon>.136)this.cancels=true;
   if((this.cancels&&b.steer*this.beacon<.045&&this.beaconTime>.53)||this.beaconTime>22)this.beacon=0
  }
  const ask=this.auto&&this.objective?this.turn?.signal:0;
  const s=this.beacon||ask||(Math.abs(b.steer)>.163&&b.gear>0&&Math.abs(b.v)>1.03?Math.sign(b.steer):0);
  this.indicatorTime=s===this.flashing?this.indicatorTime+dt:0;
  this.flashing=s;
  this.pulse=s&&this.indicatorTime%.791<.399?s:0
 },
 updateDisplay(dt){
  this.signal(dt);
  if(!this.display)return;
  this.wantLamps=this.lightMode>0||this.lightMode===0&&(lights!=='day'||winter||shower);
  this.display.pose(this.car.visual(),this.roads,dt,{driving:this.driving,parked:!this.driving,lamps:this.wantLamps,open:this.door>0,inside:this.cam===1&&this.driving})
 },
 // Reserve the sight line to the boot as other vehicles approach the
 // camera. Estimate the near roof edge in projection along the boom, not
 // along the player's heading. Side fades keep adjacent lanes from
 // repeatedly tugging the camera when driving parallel to other cars.
 trafficClearance(t,sn,cs,arm,y){
  const fleet=window.RoadFleet;
  if(!fleet?.active||arm<3.4)return 0;
  const low=this.display.bodyY,tail=Math.min(t.spec.end-.22,arm*.48);
  const blend=T.MathUtils.smoothstep;
  let rise=0;
  const test=v=>{
   if(v.hidden||!Number.isFinite(v.y)||Math.abs(low-v.y)>3.31)return;
   const X=v.x-t.x,Z=v.z-t.z;
   if(X*X+Z*Z>(arm+7.4)**2)return;
   const along=Z*cs-X*sn;
   if(along<1.38)return;
   const dx=v.parked?v.matrix.elements[0]:v.dx,dz=v.parked?v.matrix.elements[2]:v.dz;
   const c=Math.abs(dz*cs-dx*sn),s=Math.abs(dx*cs+dz*sn);
   const coach=!!v.shuttle,w=v.w||.969,l=v.l||2.27;
   const side=Math.abs(X*cs+Z*sn)-w*c-l*s;
   if(side>.91)return;
   // Bonnet and roof have different extents on a passenger car.
   const edge=along-l*c-w*s,roof=edge+(coach?.18:.69)*c;
   if(edge>arm+1.81)return;
   const near=(1.-blend(side,-.18,.91))*(1.-blend(edge,arm-.079,arm+1.81));
   const top=v.y+(coach?3.52:1.789);
   const anchor=low+.452;
   const scale=(arm-tail)/Math.max(.83,roof-tail);
   const target=anchor+(top-anchor)*scale;
   rise=Math.max(rise,near*clamp(target-y,0,coach?3.44:2.51))
  };
  if(activity)for(const v of fleet.nearby)test(v);
  for(const v of fleet.shown)if(v.parked)test(v);
  return rise
 },
 camera(dt,snap=false){
  const t=this.car.visual(),spec=t.spec,mesh=this.display;
  const mix=(v,target,r)=>snap?target:Motor.blend(v,target,r,dt);
  const p=this.cam;
  const stickYaw=stick.turn*.96+(key.has('ArrowRight')-key.has('ArrowLeft'))*1.68;
  const stickTilt=stick.tilt*.83+(key.has('ArrowUp')-key.has('ArrowDown'))*.83;
  if(stickYaw||stickTilt)this.orbit(stickYaw*dt*208,-stickTilt*dt*227);
  this.glanceTime=Math.max(0,this.glanceTime-dt);
  if(mesh.isTank){mesh.lens(this,t,dt,snap);return}
  if(!this.glanceTime&&!drag){this.aim=mix(this.aim,0,3.8);this.tilt=mix(this.tilt,0,3.8)}
  const reverser=key.has('KeyQ')?PI:0;
  const eyes=this.gaze.frame(t,dt,this.lookMode,!!(reverser||this.glanceTime||drag||Math.abs(this.aim)>.068),snap);
  const look=this.lookMode?eyes.speed:0;
  const rotation=Motor.turn(this.head,t.h);
  this.head=snap?t.h:this.head+rotation*(1-Math.exp(-dt*6.8));
  const follow=t.h-clamp(Motor.turn(this.head,t.h),-.28,.28);
  const sway=-.006*Math.sin(t.spin*2)*this.car.rumble*look;
  this.ridePitch=mix(this.ridePitch,mesh.pitch,7.5);
  this.rideBank=mix(this.rideBank,this.lookMode?-mesh.roll*.3+t.roll*.24:0,6.3);
  const vFov=(camera.aspect<1?12:0)+[-6,0,7][sight];
  let fov=55+vFov+look*8,near=.19;
  if(p===0){
   const a=follow+this.aim+reverser;
   const sn=Math.sin(a),cs=Math.cos(a);
   let arm=((spec===Motor.profiles.sl63?6.42:7.64)+look*.78+(spec===Motor.profiles.suv?.38:0))*this.zoom;
   const lift=spec.view*.79+arm*(.243+Math.sin(this.tilt)*.7);
   let y=mesh.bodyY+lift-this.ridePitch*arm;
   const targetLift=this.trafficClearance(t,sn,cs,arm,y);
   this.queueLift=mix(this.queueLift,targetLift,targetLift>this.queueLift?9.5:3.75);
   // Pull the camera in at walls, avoiding terrain and abrupt cuts.
   for(let d=1.7;d<arm;d+=.68){
    const x=t.x-sn*d,z=t.z+cs*d;
    let base=height(x,z),intended=lerp(mesh.bodyY+spec.view,y,d/arm);
    if(solidHeight(x,z,intended)>intended-.21){arm=Math.max(.98,d-.74);break}
   }
   this.camDistance=Math.min(arm,mix(this.camDistance,arm,5));
   const dist=this.camDistance;
   // Swing in on a shallow arc. Simply lifting over a bus roof can
   // still leave half of the roadster hidden by the bus fascia.
   const rise=this.queueLift*T.MathUtils.smoothstep(dist,3.3,5.24);
   const boom=dist-Math.max(0,dist-3.68)*T.MathUtils.smoothstep(rise,1.77,3.44);
   let x=t.x-sn*boom,z=t.z+cs*boom;
   const floor=height(x,z)+.63;
   this.eyeLift=mix(this.eyeLift,Math.max(0,floor-y),8);
   const cap=ceilingAt(x,z,y);
   const base=clamp(y+this.eyeLift+sway,Math.min(floor,cap),cap);
   const cy=Math.min(cap,base+rise);
   const forward=3.35+look*1.2;
   const offset=clamp(this.tilt,-.32,.7);
   const target=mesh.bodyY+spec.view*.86+this.ridePitch*forward+
    Math.max(0,4-dist)*.22+offset*.6;
   camera.position.set(x,cy,z);yaw=a+(reverser?0:eyes.yaw*.476);pitch=Math.atan2(target-cy,dist+forward);
   if(cy>base+.001){
    // Tilt towards the car as the boom lifts. Preserve the tyre margin
    // at the bottom of the frame without jumping in and out of a zoom.
    const back=mesh.bodyY+spec.view*.48;
    const down=Math.atan2(back-cy,boom-1.23)-Math.atan2(back-base,dist-1.23);
    pitch=Math.atan2(target-base,dist+forward)+.927*down;
    fov+=Math.min(4.3,(cy-base)*2.17)
   }
   if(dist<3.8)pitch=Math.max(-.38,pitch)
  }else{
   const cockpit=p===1;
   near=cockpit?.194:.082;
   fov=(cockpit?67.5:65)+vFov+look*3;
   const at=cockpit?spec.seat:[0,spec.view+.08,spec.front+.14];
   const headPosition=new V(...at);
   if(cockpit&&!reverser){headPosition.x+=eyes.dx;headPosition.z+=eyes.dz}
   const origin=mesh.body.localToWorld(headPosition);
   camera.position.copy(origin);yaw=t.h+clamp(this.aim+(reverser?0:eyes.yaw*(cockpit?1:.56)),-1.55,1.55)+reverser;
   pitch=(cockpit?-.132:-.103)+this.ridePitch+(this.lookMode?.38*t.dive:0)+this.tilt*.6+sway;
   if(cockpit&&reverser){camera.position.copy(mesh.body.localToWorld(new V(0,spec.view+.073,-spec.end-.09)));pitch=-.124-this.ridePitch}
  }
  if(Math.abs(fov-camera.fov)>.035||camera.near!==near){
   camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()
  }
  camera.rotation.set(pitch,-yaw,this.rideBank,'YXZ');camera.updateMatrixWorld();sky.position.copy(camera.position)
 },
 step(dt){
  const b=this.car;
  const held=code=>Number(key.has(code));
  const frozen=mapOpen||!!which||document.hidden;
  const throttle=held('KeyW')-held('KeyS')+stick.lift+stick.z-joy.y;
  const steer=held('KeyD')-held('KeyA')+stick.x+joy.x;
  const raw={throttle,steer,digital:!this.auto&&!!(held('KeyD')||held('KeyA'))&&Math.abs(stick.x)+Math.abs(joy.x)<.01,boost:stick.turbo||held('ShiftLeft')||held('ShiftRight'),hand:held('Space')||!!(padButtons&1),hold:this.door>.02};
  if(this.autoBrake){
   if(throttle>0||Math.abs(b.v)<.09)this.autoBrake=false;
   else raw.hold=true
  }
  if(!frozen){
   this.door=Math.max(0,this.door-dt);this.hint=Math.max(0,this.hint-dt);
   const n=this.road=this.roads.near(b.x,b.z);
   let rough=n?clamp((n.d-n.e.r+.2)/1.64,0,1):1;
   const surface={pitch:this.display.pitch,rough,wet:snowAmount.value?.88:rainAmount.value?.591:0,
    bump:Math.sin(b.mileage*3.2)*.019*rough*Math.min(1,Math.abs(b.v)/3)};
   if(this.auto)this.assist(raw,dt);
   if(Companion.moving){raw.hold=true;raw.steer=0;raw.throttle=0}
   b.advance(dt,raw,surface,this.contact);
   if(Lifts.active)Lifts.meter(dt,b);
   this.updateDisplay(dt);this.camera(dt)
  }
 },
 contact(x,z,h,body){
  const reason=Journey.roads.obstacle(x,z,h,body);
  if(reason)return reason;
  return window.StreetLife?.contact(x,z,h,body)||''
 },
 onFrame(dt){
  if(!this.ready)return;
  if(!this.driving&&this.display&&this.door>0){
   this.door=Math.max(0,this.door-dt);
   this.updateDisplay(dt);
   if(!this.door)this.display.pose(this.car,this.roads,1,{parked:true})
  }
  Venues.step(dt);
  if(D.k==='nus')EngineeringWalk.frame();
  WalkUp.frame();
  window.Avatar?.frame(dt);
  window.StreetLife?.step(dt);
  window.StreetFX?.frame(dt);
  if(this.driving||walking||this.door>0){
   this.navClock-=dt;
   if(this.navClock<=0){
    this.navClock=.06;
    this.dials();if(this.objective)this.updateRoute();
    this.updateInteraction();LibraryGame.markers()
   }
  }
 },
 get pos(){return this.driving?this.car:camera.position},
 hud(){
  if(!$('dash'))return;
  document.body.classList.toggle('driving',this.driving);this.roofUI();
  document.body.classList.toggle('cockpit',this.driving&&this.cam===1);
  document.body.classList.toggle('walking',walking);
  $('dash').hidden=$('driverTools').hidden=$('bikePedals').hidden=!this.driving;
  $('gearHint').hidden=$('junctionToast').hidden=$('talkKey').hidden=true;
  $('walkTools').hidden=!walking||this.driving;
  $('walkCard').hidden=D?.k!=='seu';
  $('pedalNow').hidden=!Wardrobe.ready;
  if(!this.driving&&!walking){
   if(Venues.library?.wayline)Venues.library.wayline.visible=false;
   $('nextTurn').hidden=$('navPin').hidden=true
  }
  if(this.driving)this.dials()
 },
 dials(){
  if(!this.driving)return;
  const b=this.car;
  writeDial('kmh',String(Math.round(Math.abs(b.v)*3.6)));
  writeDial('gear',b.gear<0?'R':'D'+b.ratio);
  const turn=String(this.pulse||0);
  if($('dash').dataset.turn!==turn)$('dash').dataset.turn=turn;
  $('dash').toggleAttribute('data-rev',b.gear<0);
  writeDial('paintModel',Crossings.alert?'斑马线 · 礼让行人':b.spec.name+(this.auto?' · 巡航':''));
  writeDial('km',b.mileage<1000?Math.round(b.mileage)+' m':(b.mileage/1000).toFixed(2)+' km');
  $('tacho').style.setProperty('--cut',Math.round(100-Math.min(100,b.rpm/59))+'%');
  $('lightToggle').classList.toggle('active',this.wantLamps);
  document.body.classList.toggle('cockpit',this.cam===1);
  hudHidden($('cruise'),!this.route||!this.objective);
  $('cruise').classList.toggle('piloting',this.auto);
  const exitText=streetTouch.matches&&Math.abs(b.v)>1.15?'停车':'下车';
  const exit=$('parkNow').lastChild;
  if(exit.textContent!==exitText)exit.textContent=exitText;
  const cruiseText=this.auto?'接管':'巡航';
  if($('cruise').lastChild.textContent!==cruiseText)$('cruise').lastChild.textContent=cruiseText;
  hudHidden($('junctionToast'),!b.stopReason);
  if(b.stopReason)writeDial('junctionToast','前后留意'+b.stopReason+(streetTouch.matches?'　·　点「更多」可回正':'　·　换向或按 R 回正'));
  hudHidden($('gearHint'),this.hint<=0||!!b.stopReason)
 },
 updateInteraction(){
  let action=Lifts.action()||FieldNotes.action()||Venues.action()||window.StreetLife?.interaction();
  // At a shared bench, aiming at a person should initiate a chat.
  // Look at the adjoining empty seat to sit there instead.
  if(action?.bySeat&&walking){
   const p=StreetLife.closest();
   if(p?.seated){
    const dot=v=>{
     const x=v.x-camera.position.x,z=v.z-camera.position.z;
     return (x*Math.sin(yaw)-z*Math.cos(yaw))/(Math.hypot(x,z)+.001)
    };
    if(dot(p)>.952&&dot(p)>dot(action)+.057)action=StreetLife.interaction()||action
   }
  }
  if(Venues.current?.naturalHistory&&action&&action.x!=null&&!which){
   const p=StreetLife.closest();
   if(p?.id?.startsWith('lk-')){
    const dx=p.x-camera.position.x,dz=p.z-camera.position.z,d=Math.hypot(dx,dz);
    const forward=(dx*Math.sin(yaw)-dz*Math.cos(yaw))/(d+.001);
    const gap=Math.hypot(action.x-camera.position.x,action.z-camera.position.z);
    if(forward>.962&&d<3.08&&(d<gap+.34||p.id==='lk-host'))action=StreetLife.interaction()||action
   }
  }
  if(Venues.current&&Venues.current===Venues.arena&&action?.penalty>1.1){
   const npc=window.StreetLife?.closest();
   if(npc?.id?.startsWith('arena-')&&Math.hypot(npc.x-camera.position.x,npc.z-camera.position.z)<3.56)
    action=StreetLife.interaction()||action
  }
  // Boarding has its own F / Enter prompt, separate from X interactions.
  if(Riding.active&&Riding.speed>.48)action=null;
  this.action=action;
  hudHidden($('talkKey'),!action||!!which||mapOpen);
  if(action)writeDial('talkCaption',action.name)
 },
 interact(){
  if(mapOpen)return;
  this.updateInteraction();
  if(this.action){this.action.run();return}
  if(this.driving||this.car&&walking&&CampusAccess.nearby()){CampusAccess.act();return}
  if(walking)notice(streetTouch.matches?'走近同学或车辆，点提示按钮互动':'靠近同学或互动点按 X　·　F / Enter 上下载具')
 },
 roof(){
  const sl=this.display?.roadster;
  if(!sl)return;
  sl.target=1-sl.target;
  notice(sl.target?'软顶升起中 · O 可收回':'软顶收纳中 · O 可升起');
  this.roofUI()
 },
 roofUI(){
  const a=this.display?.roadster,b=$('softTop');
  if(!b)return;
  b.hidden=!(a&&this.driving);
  if(a){b.setAttribute('aria-pressed',!!a.target);b.title=a.target?'打开软顶 [O]':'升起软顶 [O]';b.setAttribute('aria-label',b.title)}
 },
 garage(){
  if(Companion.moving){notice('请等乘客上下车');return}
  if(!openPanel('garage','车库'))return;
  if(!RotorFlight.active)button(panel,'AH-64E · 阿帕奇直升机',()=>{closePanel();RotorFlight.enter()},'row','数字 6 登机，C 切换座舱');
  button(panel,'驾驶员　·　'+PlayerStyle.names[PlayerStyle.face],()=>PlayerStyle.menu(),'row','按 F2 换角色或配色');
  for(const [type,p] of Object.entries(Motor.profiles)){
   button(panel,p.name+' · '+p.description,()=>{closePanel();this.start(type)},'row '+(this.selected===type?'streetActive':''),p.tracked?'原地转向　·　F8 自由战斗　·　J 开炮':type==='sl63'?'按 O 开合软顶，八种车漆':type==='sport'?'动力更强，低坐姿':type==='sedan'?'均衡操控，四门座舱':'高视野，平稳起步')
  }
  if(this.display){
   panel.insertAdjacentHTML('beforeend','<p>车身颜色</p><div class="streetPicks"></div>');
   const picks=panel.lastChild;
   const sl=this.display.roadster,names=this.display.isTank?CampusTank.names:sl?SLRoadster.names:['松石绿','琥珀橙','云母白','靛青蓝','枣红','烟灰'];
   for(let [i,color] of (this.display.isTank?CampusTank.colors:sl?SLRoadster.paints:CarFinish).entries()){
    const swatch=button(picks,'',()=>{
     this.paint=i;this.display.color(i);
     for(const b of picks.children)b.classList.toggle('active',b===swatch);
     manualTime=performance.now()
    },i===this.paint?'active':'');
    swatch.style.backgroundColor='#'+color.toString(16).padStart(6,'0');swatch.title=names[i];swatch.setAttribute('aria-label',names[i])
   }
  }
  if(this.display?.roadster)button(panel,this.display.roadster.target?'打开软顶 · O':'升起软顶 · O',()=>{closePanel();this.roof()},'row');
  button(panel,'从校内主路重新出发',()=>{closePanel();this.start(this.selected,this.baseSlot(Motor.profiles[this.selected]))},'row')
 },
 hotkey(e){
  if(!this.ready)return false;
  if(walking&&/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Space|Escape)$/.test(e.code))WalkUp.cancel();
  // Latch manual takeover even when keydown and keyup land between frames.
  if(this.driving&&this.auto&&/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Space)$/.test(e.code)){
   this.auto=false;notice('已接管驾驶')
  }
  if(which==='talk'&&/^(Digit|Numpad)[1-6]$/.test(e.code)){
   e.preventDefault();
   if(!e.repeat)panel.querySelectorAll('.chatChoice')[Number(e.code.at(-1))-1]?.click();
   return true
  }
  const active=this.driving||walking;
  const actions={F2:()=>PlayerStyle.menu(),KeyI:()=>this.garage()};
  if(active){
   actions.KeyX=()=>this.interact();actions.KeyN=()=>this.choices();actions.KeyZ=()=>which==='journal'?closePanel():FieldNotes.album()
  }
  if(walking&&D.k==='seu')actions.KeyJ=()=>LibraryGame.pocket();
  if(this.driving&&D.k==='seu')actions.KeyJ=()=>Lifts.menu();
  if(walking&&e.code==='KeyK'&&WalkUp.label())actions.KeyK=WalkUp.toggle;
  if(walking){actions.KeyU=()=>PlayerStyle.wave();actions.KeyC=()=>Avatar.toggle();actions.KeyY=()=>Riding.toggle()}
  if(this.driving)Object.assign(actions,{KeyC:()=>this.cycle(),KeyB:()=>this.beams(),KeyG:()=>this.fly(),KeyR:()=>this.rescue(),KeyL:()=>this.cycle(),KeyT:()=>this.choices(),KeyO:()=>this.display?.roadster?this.roof():this.cycle(),KeyK:()=>this.toggleAuto()});
  if(this.driving)Object.assign(actions,{BracketLeft:()=>this.indicate(-1),BracketRight:()=>this.indicate(1),Backslash:()=>this.indicate(2)});
  if(this.driving&&rainAmount.value)actions.KeyU=()=>DriverCab.dash?.glass.rotate();
  const action=actions[e.code];
  if(!action)return false;
  e.preventDefault();
  if(document.pointerLockElement)document.exitPointerLock();
  if(!e.repeat)action();
  return true
 }
};
