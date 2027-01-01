'use strict';
const schools={
 nwpu:NWPU.school,
 xdu:{title:'西安电子科技大学',sub:'南校区',city:'西安',en:'XDU',home:[656,208,623,121,21,13]},
 seu:{title:'东南大学',sub:'九龙湖校区',city:'南京',en:'SEU',home:[130,274,543,-135,10]},
 nus:{title:'新加坡国立大学',sub:'肯特岗校区',city:'新加坡',en:'NUS',home:[301,302,645,-129,-28]},
 ntu:{title:'南洋理工大学',sub:'云南园校区',city:'新加坡',en:'NTU',home:[463,241,898,-42,390]}
};
for(let [code,poi] of Object.entries(itineraries))schools[code].poi=poi;
const renderer=FramePace.create();
renderer.toneMapping=T.CustomToneMapping;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.65,5600);
camera.rotation.order='YXZ';
const sun=new T.DirectionalLight(0xfff3db,2.05),skyLight=new T.HemisphereLight(0xe0f2ff,0xffe8d5,1.75);
sun.castShadow=true;sun.shadow.mapSize.setScalar(FramePace.adaptive?2048:4096);
Object.assign(sun.shadow.camera,{left:-880,right:880,top:880,bottom:-880,near:1,far:3500});
sun.shadow.bias=-.00012;sun.shadow.normalBias=.48;
// Allocate one fixed lighting slot from the first frame. Moving to the
// car must not invalidate the shader programs of every campus material.
const roadLamp=new T.SpotLight(0xfff4dc,0,48,.57,.62,1.47);
scene.add(sun,sun.target,skyLight,roadLamp,roadLamp.target);
scene.fog=new T.FogExp2(0xd8ecf0,.00075);
const sky=new T.Mesh(new T.SphereGeometry(4500,48,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{zen:{value:new T.Color(0x5eafe3)},horizon:{value:new T.Color(0xd8ecf0)},lightDir:{value:new V()}},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;uniform vec3 zen,horizon,lightDir;
 void main(){vec3 d=normalize(dir);float a=clamp(d.y,0.,1.);float s=max(dot(d,lightDir),0.);vec3 color=mix(horizon,zen,pow(a,.48));color+=vec3(1.,.82,.58)*(.33*pow(s,20.)+.58*pow(s,380.)+smoothstep(.9997,.9999,s));gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=999;scene.add(sky);
atmosphere();
const key=new Set(),velocity=new V(),joy={x:0,y:0},clock=new T.Clock();
let yaw=0,pitch=0,school,travel=null,tour=false,tourTime=0,tourIndex=0,quality=FramePace.base(),winter=false,snowOverride=false,shower=false,lights='day',manualTime=0,activeId=-1,loading=false;
function resize(){
 const w=innerWidth,h=innerHeight;camera.aspect=w/h;camera.fov=(w<h?73:58)+[-13,0,13][sight];camera.updateProjectionMatrix();
 FramePace.size(w,h)
}
window.addEventListener('resize',resize);resize();
function weather(){
 const snow=winter&&!shower&&(!tropic||snowOverride),rain=shower||winter&&!snow;
 seasons(snow,rain);
 sun.target.position.set(0,0,0);
 const warm=lights==='gold';lampLights.visible=warm;
 scene.fog.color.set(warm?0xf5ccb2:winter?0xd8e1eb:0xc6dfef);
 scene.fog.density=winter?.00105:.00069;
 sky.material.uniforms.zen.value.set(warm?0x948faf:winter?0x8297af:0x459ee0);
 sky.material.uniforms.horizon.value.copy(scene.fog.color);
 sun.position.set(-820,warm?175.5:1080,560);sun.color.set(warm?0xffac62:winter?0xfff7ed:0xffefd5);
 sun.intensity=warm?4.26:winter?.95:2.03;skyLight.intensity=warm?1.186:1.83;
 sky.material.uniforms.lightDir.value.copy(sun.position).normalize();
 roofMat.color.set(snow?0xffffff:rain?0xabb5c3:0xffffff);
 foliage.material.color.set(snow?0xe6e2d6:0xffffff);renderer.shadowMap.needsUpdate=true;
 adjustLight();RainDrive.light(rain);Hinterland.weather();lightAxis.copy(sun.position);trackSun(true);
 $('summer').classList.toggle('active',!winter);$('winter').classList.toggle('active',winter)
}
function view(x,y,z,tx,tz,ty=0){
 return {p:new V(x,y,z),yaw:Math.atan2(tx-x,z-tz),pitch:Math.atan2(ty-y,Math.hypot(tx-x,tz-z))}
}
function goto(v,duration=1.6){
 if(QuickTravel.active)QuickTravel.leave();
 if(RotorFlight.active)RotorFlight.dismiss();
 if(Journey.driving)Journey.closeMode();
 velocity.set(0,0,0);tiltBank=0;if(walking)walkMode(false);
 if(!duration){camera.position.copy(v.p);yaw=v.yaw;pitch=v.pitch;travel=null;return}
 travel=planTravel(v,duration)
}
function focusAt(x,z,dist=150,h=12,direction=.4){
 const y=height(x,z);goto(view(x+Math.sin(direction)*dist,y+dist*.58+h,z+Math.cos(direction)*dist,x,z,y+h*.65),1.65)
}
function reset(animate=true){stopTour();closePanel();hideInfo();goto(view(...school.home),animate?1.6:0)}
function stopTour(){if(tour){tour=false;updateTour()}travel=null}
function startTour(){
 if(tour){stopTour();return}
 closePanel();if(mapOpen)toggleMap();hideInfo();tour=true;tourIndex=0;nextStop();updateTour()
}
function nextStop(){
 let v=cameraAtStop(school.poi[tourIndex]);tourTime=0;
 goto(v,clamp(v.p.distanceTo(camera.position)/138+1.35,2,5.5));routeStatus()
}
function manual(){
 stopTour();manualTime=performance.now();$('tips').classList.toggle('away',true)
}
function step(dt){
 if(CampusAccess.active){CampusAccess.step(dt);return}
 if(CourtDay.watching){CourtDay.camera(dt);return}
 if(QuickTravel.active){QuickTravel.step(dt);return}
 if(RotorFlight.active){RotorFlight.step(dt);return}
 if(Journey.driving){Journey.step(dt);return}
 const pos=camera.position;
 if(tour&&!travel){
  tourTime+=dt;
  goto(cameraAtStop(school.poi[tourIndex],clamp(tourTime/9.5,0,1)),0);
  if(tourTime>9.5){tourIndex=(tourIndex+1)%school.poi.length;nextStop()}
 }
 if(travel){
  let f=travel,t=clamp(f.t+=filmAdvance(f,dt),0,1),k=t*t*(3-2*t);
  const v=f.sample(lerp(t,k,.56));pos.copy(v.p);yaw=v.yaw;pitch=v.pitch;
  if(t===1&&!f.paused){
   travel=null;
   if(f.land){let desired=pitch;walkMode(true);pitch=desired}
   f.next?.()
  }
 }else{
  const has=c=>Number(key.has(c));
  let u=has('KeyD')-has('KeyA')+joy.x+stick.x,v=has('KeyW')-has('KeyS')-joy.y+stick.z,h=has('KeyE')-has('KeyQ')+has('Space')-has('ControlLeft')+stick.lift;
  let turn=has('ArrowRight')-has('ArrowLeft')+stick.turn,tilt=has('ArrowUp')-has('ArrowDown')+stick.tilt;
  if(u||v||h||turn||tilt)manual();
  yaw+=turn*dt*1.3;pitch=clamp(pitch+tilt*dt,-1.54,1.4);
  pilotStep(dt,u,v,h,turn)
 }
 const lim=D.r-60;pos.x=clamp(pos.x,-lim,lim);pos.z=clamp(pos.z,-lim,lim);
 if(!Venues.seat&&!window.Aquatics?.active)pos.y=clamp(pos.y,EngineSection.ground(pos.x,pos.z,pos.y)+(walking?1.78:1.85),1050);
 camera.rotation.set(pitch+(walking?Math.sin(walkPhase)*.003:0),-yaw,tiltBank,'YXZ');camera.updateMatrixWorld();sky.position.copy(pos)
}
let lastFrame=0,prev=new V(),speed=0,contextLost=false,surfacesBuilt=false;
renderer.domElement.addEventListener('webglcontextlost',event=>{
 event.preventDefault();contextLost=true;WaterSight.reset(true);
 WarmView.clear();
 $('loading').hidden=false;$('loading').textContent='正在恢复 3D 图形，如长时间未恢复可刷新网页。';
 retireLostContext()
});
renderer.domElement.addEventListener('webglcontextrestored',()=>{
 contextLost=false;resize();
 // The device may return between the world and the actor setup.
 if(surfacesBuilt)WarmView.surfaces();
 if(window.ready){renderer.shadowMap.needsUpdate=true;visibility(true);weather();$('loading').hidden=true}
});
function frame(now){
 requestAnimationFrame(frame);
 // The loss event can arrive one task after WebGL starts returning null.
 if(loading||contextLost||!window.ready||renderer.getContext().isContextLost())return;
 SurfaceStream.prime();
 const dt=Math.min(clock.getDelta(),.08);
 QuickTravel.dock.update();
 if(QuickTravel.dock.open||Lookbook.open){FramePace.suspend();return}
 if(QuickTravel.active&&(walking||Journey.driving||RotorFlight.active||tour||travel||CourtDay.watching))QuickTravel.leave();
 if(CampusLens.active){FramePace.suspend();CampusLens.update(now,dt);return}
 if(!CampusAccess.active)pollGamepad();
 if(RotorFlight.active&&(travel||tour))RotorFlight.dismiss();
 if(Journey.driving&&(travel||tour))Journey.closeMode();
 if((travel||tour)&&[...key].some(k=>/^Key[WASDQE]$|^Arrow|^Space/.test(k)))manual();
 phase.value=now*.001;step(dt);followTraces();visibility();trackSun();if(activity)drive(dt);stroll(dt);speed=lerp(speed,prev.distanceTo(camera.position)/Math.max(.001,dt),.2);prev.copy(camera.position);
 Journey.onFrame(dt);CourtDay.draw(dt);CampusAccess.prompt(dt);
 if(now-lastFrame>40){refreshDial();display();audioFrame();lastFrame=now}
 const continuous=window.CampusAction?.frame(dt)||QuickTravel.active||CampusAccess.active||CampusAccess.blend||CourtDay.watching||CourtDay.nearby||RotorFlight.active||Journey.driving||Journey.door>0||walking||speed>.05||manualTime>now-300||tour||travel||winter;
 if(continuous||now-(window.lastRender||0)>95||(renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate)){
  FramePace.sample(now,continuous);
  reflectWater(now);drawScene(CampusAccess.view(dt));DriverCab.dash?.parking?.show();window.lastRender=now
 }
}
async function load(k,direct=false){
 if(loading)return;loading=true;window.ready=false;
 if(window.cfStream){
  const from=D?.k;
  $('loading').hidden=false;$('loading').textContent='正在载入'+schools[k].title+'的地图…';
  try{await cfStream.loadMap(k)}
  catch(err){
   loading=false;
   if(!from)throw err;
   window.ready=true;$('loading').hidden=true;
   history.replaceState(null,'','#'+from);
   notice('地图载入失败，已保留当前校园。请联网后重试');return
  }
 }
 window.CampusAction?.stop();
 if(CampusLens.active)CampusLens.leave();
 surfacesBuilt=false;WarmView.clear();FramePace.reset();resize();
 const resumeAir=RotorFlight.active,resumeJet=QuickTravel.active,helmet=VectorVisor.active;
 QuickTravel.drop();
 CampusAccess.reset();CourtDay.clear();RotorFlight.destroy();
 Journey.resetWorld();
 key.clear();joy.x=joy.y=0;drag=null;zeroStick();
 stopTour();closePanel();if(mapOpen)toggleMap();hideInfo();$('loading').hidden=false;
 school=schools[k];D=maps[k];NWPU.prepare(D);location.hash=k;
 // Start the canvas worker before the long construction passes.
 CampusPrint.start();SurfaceBake.start(k);
 $('loading').textContent='正在构建'+school.title+' · '+school.sub+'…';
 let img=new Image();img.src=D.sat;
 const terrain=Promise.all([img.decode(),Grove.prepare()]);
 // Decode road textures and vehicles independently while we place buildings.
 window.StreetFX?.preload();
 StreetCoach.prepare().catch(()=>{});
 const actors=window.StreetLife?.preload();
 await terrain;
 Arrival.stage(1);
 if(direct)await Arrival.pause();
 if(world)destroyWorld();
 WarmView.begin();
 const token=WarmView.ticket;
 if(direct&&WarmView.early){
  await Promise.all([actors,StreetFX.preload()]);
  WarmView.actors(token)
 }
 try{await makeWorld(img)}finally{SurfaceBake.stop()}
 indexBuildings();indexSurfaces();setPeople();reset(false);CampusSun.configure();weather();setupUI();prev.copy(camera.position);
 surfacesBuilt=true;await StreetFX.prepare();WarmView.surfaces();Arrival.stage(2);
 if(direct)await Arrival.pause();
 await Journey.setup(k);CourtDay.setup();SurfaceStream.prepare();
 step(0);visibility(true);
 if(!direct){
  // Resolve the first aerial view before the first colour pass, exactly as
  // during flight. Hidden room atlases must never all upload on a map change.
  Venues.step(0);reflectWater(performance.now(),true);drawScene();display()
 }
 $('loading').hidden=true;loading=false;window.ready=true;
 if(!direct)WarmView.launch();
 if(resumeAir)RotorFlight.enter({height:39});
 else if(resumeJet){
  const [x,z,h]=RotorZone.sites[D.k];
  await QuickTravel.pick('jet',{x,y:height(x,z)+.15,z,h});
  if(helmet)QuickTravel.jetView(2)
 }
}
