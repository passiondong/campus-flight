'use strict';
window.StreetLife={
 active:false,actors:new Set(),people:[],extras:[],hold:null,clock:0,actorsSeen:[],conversations:0,
 preload(){
  if(!this.pending){
   if(!ActorArt.wait){
    PackedMesh.prime();
    if(typeof GuestCast!=='undefined')GuestCast.prime().catch(()=>{});
    // Decode the costume sheets while the skeleton and heads are built.
    // FleetArt.image shares the task with all later garment constructors.
    for(const k of Object.keys(CFAssets))if(/^(?:casual-|cast-|look-study).*\.webp$/.test(k))
     FleetArt.image(k).catch(()=>{})
   }
   this.pending=Promise.all([ActorArt.load(),StageKit.prepare()]);
   // init() joins this promise and reports any load failure.
   this.pending.catch(()=>{})
  }
  return this.pending
 },
 async init(roads){
  this.roads=roads;
  try{await this.preload()}finally{this.pending=null}
  this.clock=0;this.nextGreeting=1.15;this.actors=new Set();this.people=[];this.hold=null;this.extras=[];
  this.ambientCount=0;this.group=new T.Group();this.group.name='Campus life';
  scene.add(this.group);
  this.place();
  Promenade.install();
  FieldNotes.restore();
  LibraryGame.load();
  this.active=true;
  await window.RoadFleet?.init(roads,this.group)
 },
 dispose(){
  RoadReaction.clear();SocialView.clear();Promenade.close();
  window.Companion?.reset();
  this.active=false;this.hold=null;
  for(const p of this.actors)this.hide(p);
  this.unseat();this.extras=[];this.people=[];this.actorsSeen=[];
  this.group?.removeFromParent();this.group=null;
  this.roads=null;window.RoadFleet?.dispose()
 },
 show(p){
  Promenade.day(p);
  if(p.rig)return p.rig;
  const a=p.rig=ActorArt.get(p.model,p);
  a.style(p);this.group.add(a.root);this.actors.add(p);
  if(p.bike&&a.fit)a.cycle=new CyclePose(a,p);
  return a
 },
 hide(p){
  if(p.rig&&typeof StreetPose!=='undefined')StreetPose.release(p.rig);
  p.rig?.cycle?.unseat();ActorArt.release(p.rig);p.rig=null;this.actors.delete(p)
 },
 place(){
  const right=PI/2;
  const add=(id,name,job,model,x,z,h,accent,pose='idle')=>{
   let y=pedestrianY(x,z,false,height(x,z)+1.78);
   if(y===null)y=height(x,z);
   let p={id,name,job,model,x,y:y+.047,z,h,accent,pose,step:this.extras.length*.848};
   this.extras.push(p);return p
  };
  Crossings.setup(add);
  if(D.k==='nus')TownGreen.study(add);
  for(let [n,pt] of Venues.rooms.flatMap(room=>D.k==='nus'?room.npc.map(p=>({...p,homeHall:room.title})):room.npc).entries()){
   const p=Object.assign({},pt,{indoor:true,step:n*1.508,accent:pt.style||[0x22455c,0x84332d,0x387463,0x774389,0xb27742][n%5]});
   this.extras.push(p)
  }
  if(D.k==='seu'){
   add('lin','林夏','摄影社同学','hiker',829.17,.71,1.06,0x197d82);
   add('xu','许宁','跑步社同学','walker',819.68,-9.07,2.67,0x475978,'look_around');
   add('gate','顾楠','志愿者','dog-walker',747.3,-28.08,-2.47,0x567453);
   const r=Venues.library;
   const guest=(id,name,job,m,x,y,z,angle,accent)=>{
    const v=r.v(x,y,z);
    const p=add(id,name,job,m,v.x,v.z,r.site.angle+angle,accent);
    p.y=v.y+.013;return p
   };
   guest('arrive','许星','志愿者','walker',4.1,.18,-53,0,0x771f36);
   guest('arrive2','李向南','校友','dog-walker',2.512,4.7,53.714,PI,0x3c6d68);
   const [x,z]=r.pt(-2.6,-113.2);
   add('roadside','高岚','摄影社同学','hiker',x,z,.4,0x7e383a);
   ZhishanShow.audience(add);
  }else{
   if(D.k==='nus')Riady.readers(add);
   const [name,label,face,color]=FieldNotes.students[D.k];
   const slot=Journey.baseSlot(Motor.profiles.sedan);
   if(slot){
    const car=new Motor.Car('sedan',slot.x,slot.z,slot.h);
    const path=this.roads.near(slot.x,slot.z);
    const curb=(path?.e.r||3.5)+1.27;
    for(let side of [this.roads.side,-this.roads.side]){
     for(let d of [4.07,5.97,7.15,9.4,2.21,12.75,14.7]){
      const [x,z]=car.local(side*curb-(path?.u||0),d);
      if(!validLanding(x,z)||this.roads.near(x,z)?.d<curb-.95)continue;
      const p=add('host',name,label,face==='jay'?'walker':'hiker',x,z,Math.atan2(slot.x-x,z-slot.z),color);
      p.face=face;return
     }
    }
   }
  }
 },
 assign(t,id){
  t.id='walk'+id;
  const names=tropic?['Ian','Li Wei','Amir','Alicia','Jia','Vera','Anuj','Zara']:['小吴','方程','阿澄','小雅','何欣','周周','陈杨','江禾'];
  t.name=names[id%names.length];t.job='路过的同学';
  t.model=['walker','dog-walker','walker','hiker','cyclist','hiker','dog-walker','hiker'][id%8];
  t.pose='idle';t.walker=true
 },
 begin(dt){
  if(!this.active)return;
  window.CampusAction?.crowd?.begin(dt);
  RoadReaction.begin();Promenade.prepare();
  this.ambientCount=0;this.dt=dt;this.actorsSeen=[];
  for(const p of this.actors)if(p.walker)p.present=false
 },
 walk(t,i,x,y,z,c,v){
  if(!this.active||t.bike&&!Wardrobe.ready)return false;
  const cam=camera.position;
  const d=(x-cam.x)**2+(y-cam.y)**2+(z-cam.z)**2;
  const pressure=FramePace.outdoor;
  const radius=[30,46,69][quality]-pressure*14;
  const projected=RoadReaction.items.has(t)||RoadReaction.nearby(x,y,z)||window.CampusAction?.crowd?.states.has(t);
  if(!projected&&d>Math.pow(radius+(t.rig?5:0),2))return false;
  if(!projected&&window.ready&&d>32**2&&!t.inTalk&&!t.wait&&!t.greeting&&!SocialView.active&&!crowdInView(x,y,z,11.8))return false;
  if(!projected&&this.ambientCount>=[7,15,24][quality]-pressure*6&&d>14**2&&!t.inTalk)return false;
  this.ambientCount++;
  if(!t.name)this.assign(t,i);
  Promenade.day(t);
  t.x=x;t.y=y;t.z=z;t.h=Math.atan2(c,-v);t.present=true;
  if(d<21**2||t.wait||t.inTalk||t.greeting>0||t.biasWalk)PedestrianSpace.move(t,x,y,z,c,v,this.dt);
  else t.wait=t.glance=false;
  this.actorsSeen.push(t);return true
 },
 carBounds(car,x,z,h){
  const a=x-car.x,b=z-car.z,c=Math.cos(h),s=Math.sin(h);
  return {lat:a*c+b*s,fwd:a*s-b*c}
 },
 // Paths, reactions, audio, captions and collisions stay on the live clock.
 // A pedestrian well beyond the picture can defer a bone pass. Keep applying
 // root translation, then consume the accumulated time before re-entry.
 beginLens(){
  const car=Journey.driving;
  // Keep both sides of the car live in the cabin and reversing mirror.
  if(!FramePace.adaptive||quality===2||(!walking&&!car)||SocialView.active||CampusLens.active||
    car&&(Journey.cam===1||DriverCab.dash?.parking?.on)||
    CourtDay.watching||Venues.seat||window.CampusAction?.active)return null;
  const lens=!car&&Avatar.active&&Avatar.ready?Avatar.lens:camera;
  lens.updateMatrixWorld();
  const f=this.poseFrustum??=new T.Frustum(),m=this.projection??=new T.Matrix4();
  f.setFromProjectionMatrix(m.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse));
  return f
 },
 poseDue(actor,p,dt,frustum){
  const elapsed=(actor.pendingPose||0)+dt;
  actor.pendingPose=0;actor.deferred=false;
  if(!frustum||!actor.posedOnce||!actor.fit||p.inTalk||p.companion||p.responding||p.aboard||p.inCar||p.greeting>0||
     p.glance||actor.waving||actor.cycle||elapsed>=.079)return elapsed;
  const ball=this.poseBounds??=new T.Sphere();
  ball.center.set(p.x,p.y+.92,p.z);ball.radius=Journey.driving?4.5:p.site?2.74:2.31;
  if(frustum.intersectsSphere(ball))return elapsed;
  actor.root.position.set(p.x,p.y,p.z);actor.deferred=true;actor.pendingPose=elapsed;
  return 0
 },
 step(dt){
  if(!this.active)return;
  this.clock+=dt;Portraits.illumination();
  if(which!=='talk'&&this.hold){
   this.hold.inTalk=this.hold.wait=false;this.hold.greeting=.42;this.hold=null
  }
  Lifts.frame(dt);
  PlayerStyle.respond(dt);
  Companion.frame(dt);
  Crossings.step(dt);
  this.people.length=0;
  const pos=camera.position;
  for(const p of this.actors)if(p.walker&&(!p.present||!activity))this.hide(p);
  for(const p of this.extras){
   if(p.aboard||(p.cross||p.site)&&!activity||p.graduate&&!(lights==='night'&&world.userData.graduation?.active)&&!p.inTalk){if(p.rig)this.hide(p);continue}
   const d=(pos.x-p.x)**2+(pos.z-p.z)**2+(pos.y-p.y)**2;
   // Passers-by outside a facade need not animate every floor behind it.
   // Keep the current room, nearby windows, companions and interactions live.
   const outside=p.indoor&&!p.inTalk&&!p.companion&&!CampusLens.active&&!SocialView.active&&
    (!Venues.current||p.homeHall&&p.homeHall!==Venues.current.title);
   const indoorRadius=outside&&FramePace.budget>=2?21:outside&&FramePace.choice===3?31:55;
   const pressure=FramePace.outdoor;
   const range=p.site?[22,35,47][quality]-pressure*12+(p.rig?3:0):p.indoor?indoorRadius+(p.rig&&indoorRadius<55?3:0):[38,61,89][quality]-pressure*19;
   const keep=RoadReaction.items.has(p)||RoadReaction.nearby(p.x,p.y,p.z)||window.CampusAction?.crowd?.states.has(p)&&d<99**2;
   if(!keep&&(p.site&&d>(p.rig?23:19)**2&&window.ready&&!p.inTalk&&!crowdInView(p.x,p.y,p.z,p.rig?8:5)||p.meal&&(Math.abs(p.y-pos.y+1.63)>3.36||d>[18.6,25.7,35.4][quality]**2)||d>range*range||p.indoor&&Math.abs(p.y-pos.y)>8&&!Venues.current)){
    if(p.rig)this.hide(p);
    continue
   }
   const rig=this.show(p);
   const nearby=!p.site&&!p.cross?.active&&d<(p.graduate?2.79:6.25)**2&&Math.abs(p.y-pos.y+1.65)<1.37&&
    (walking||Journey.driving)&&(!p.indoor||!!Venues.current);
   // At a group, let a single greeter wave. Others glance over briefly
   // then return to their original activity, even if the visitor stays.
   if(!nearby){p.lookStart=0;p.glance=false}
   else{
    if(!p.lookStart)p.lookStart=this.clock+.16+.142*Math.cos((p.step||0)*7.18);
    const focus=this.clock-p.lookStart;
    p.glance=!!(rig.waving||focus>=0&&focus<(p.seated?.65:1.63)+.28*Math.sin(p.step||0))
   }
   if(p.glance&&d<4.78**2&&!p.greeted&&!p.cross&&this.clock>1.15&&!p.vendor&&!p.seated&&p.job!=='读者'){
    if(this.clock>=this.nextGreeting&&!p.inTalk&&!p.responding&&PlayerStyle.inSight(pos,p)){
     rig.wave();this.nextGreeting=this.clock+4.17
    }
    p.greeted=true
   }else if(d>13**2)p.greeted=false;
   this.people.push(p)
  }
  if(activity)for(const t of this.actorsSeen)this.people.push(t);
  RoadReaction.step(dt,this.people);
  window.CampusAction?.crowd?.street(dt,this.people);
  const frustum=this.beginLens();
  for(const p of this.people){
   const actor=this.show(p);actor.deferred=false;
   if(window.CampusAction?.crowd?.draw(p,actor,dt)||RoadReaction.draw(p,actor,dt))continue;
   if(actor.cycle)actor.cycle.step(dt,p);
   else{
    const next=this.poseDue(actor,p,dt,frustum);
    // The clock starts at zero. Newly leased rigs must already have a
    // position, outfit and pose before their first colour or shadow pass.
    if(next||!actor.posedOnce){actor.frame(next,p);actor.posedOnce=true}
   }
  }
  Promenade.frame(dt);
  window.RoadFleet?.step(dt);
  StreetLamps.tick();
  window.DriverCab?.frame(dt);
  SocialView.frame(dt);
  this.highlight()
 },
 stand(){Venues.stand();this.speaker=null},
 board(display,car){window.DriverCab?.attach(display,car)},
 unseat(){window.DriverCab?.clear()},
 contact(x,z,h,car){
  if(!this.active)return '';
  if(Journey.auto)for(const t of this.people){
   if(t.indoor||Math.abs(x-t.x)>3.64||Math.abs(z-t.z)>3.64)continue;
   const box=this.carBounds({x,z},t.x,t.z,h);
   if(Math.abs(box.lat)<car.spec.w+.38&&Math.abs(box.fwd)<car.spec.end+.49)return '行人'
  }
  return window.RoadFleet?.contact(x,z,h,car)||''
 },
 blocked(x,z,y){
  if(!this.active||!walking)return false;
  if(Promenade.blocked(x,z,y)||window.RoadFleet?.blocked(x,z,y))return true;
  const b=Journey.car;
  if(b&&Math.abs(y-Journey.display.bodyY-1.63)<1.64){
   const box=this.carBounds(b,x,z,b.h);
   if(Math.abs(box.lat)<b.spec.w+.08&&Math.abs(box.fwd)<b.spec.end+.04)return true
  }
  for(const p of this.people)if(!p.responding&&!p.walker&&!p.companion&&Math.abs(p.y-y+1.78)<1&&
   (p.x-x)**2+(p.z-z)**2<.39**2)return true;
  return false
 },
 drawMap(c,point,s){
  if(!this.active||!walking&&!Journey.driving)return;
  for(const p of this.people){
   if(p.walker||p.indoor)continue;
   const [x,z]=point(p.x,p.z);
   const guide=p.id==='lin'||p.id==='host';
   c.beginPath();c.arc(x,z,guide?4.3:2.85,0,tau);
   c.fillStyle=guide?'#f6c059':'#fff7dc';c.fill();c.strokeStyle='#155259';c.lineWidth=1.71;c.stroke()
  }
 }
};
