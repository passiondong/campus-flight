'use strict';
// In the marked lane local X runs west to east. The race is measured from
// wall to wall. The hip anchor stays inset so extended limbs touch the ends.
window.Aquatics={
 active:false,racers:[],player:null,lens:null,marker:-1,lastSplit:null,record:null,
 get basin(){return Venues.lapPool||Venues.pool},
 get best(){
  if(this.record===null){
   try{const t=+localStorage.getItem('campusFlight.pool50');this.record=Number.isFinite(t)&&t>15&&t<36000?t:0}
   catch{this.record=0}
  }
  return this.record
 },
 time(t){
  const n=Math.round(t*100),part=v=>String(v).padStart(2,'0');
  return part(Math.floor(n/6000))+':'+part(Math.floor(n/100)%60)+'.'+part(n%100)
 },
 // In a passing car the SEU pool is behind a second glazed facade.
 // Keep the lane marks, water shader and tiled shell, then restore the
 // swimmers and their planar reflection at the doors. NUS is outdoors.
 passing(r,p){
  return r===Venues.pool&&FramePace.adaptive&&quality<2&&Journey.driving&&
   !this.active&&!CampusLens.active&&(Math.abs(p.x)>47||Math.abs(p.z)>24)
 },
 frame(r,dt,p,inside){
  for(const sign of r.clearSigns||[]){
   const at=sign.position;
   sign.visible=!Avatar.active||Math.hypot(p.x-at.x,p.z-at.z,p.y-at.y)>3.96
  }
  if(!Wardrobe.ready||!StreetLife.active||!r.waterUniforms)return;
  const near=this.active||p.x>-39&&p.x<69&&Math.abs(p.z)<38&&p.y<32&&!this.passing(r,p);
  const wakes=r.waterUniforms.swimmers.value;
  if(!near){
   if(this.visible){
    for(const a of this.racers)a.rig.a.root.visible=false;
    for(const u of wakes)u.w=0;
    this.visible=false
   }
   return
  }
  if(!this.racers.length){
   for(const [lane,name,col,v,at] of r.rivals||[
    [2,'jay',0x279fa7,1.34,.25],[4,'shen',0xe67c24,1.42,.961],
    [7,'ye',0xf2b626,1.64,.535],[9,'maya',0xf16458,1.52,1.31]
   ]){
    if(!Wardrobe.models.has(name))continue;
    const rig=new PoolAthlete(r,name,col);
    rig.a.current.time=(lane*.478)%rig.a.current.getClip().duration;
    this.racers.push({z:(lane-(r.middleLane||5.5))*2.5,rig,v,phase:at*(48/v+1.34)})
   }
  }
  this.visible=true;
  for(const [j,a] of this.racers.entries()){
   const part=48/a.v;
   const tick=a.phase+=dt,L=part+1.34,t=tick%L;
   const forward=tick%(L*2)<L,side=forward?1:-1;
   const turn=Footwork.smooth((t-part-.17)/.97);
   const pace=t<part?Math.min(t*3.7+.25,(part-t)*2.45+.18,1):0;
   const h=(forward?PI/2:-PI/2)-side*PI*turn;
   const x=a.x=12.3+side*clamp(t*a.v-24,-24,24);
   a.rig.a.root.visible=true;
   a.rig.update(dt,x,a.z,h,pace*a.v,t<part);
   wakes[j].set(x-12.3,a.z,side*(turn>.5?-1:1),.16+.81*pace)
  }
  const u=wakes[5];
  if(!this.active){u.w=0;return}
  this.player.update(dt,this.x,this.z,this.facing,this.pace,this.pace>.221);
  this.player.a.root.visible=this.third;
  u.set(this.x-12.3,this.z,this.dir,.26+.79*clamp(this.pace/1.68,0,1));
  if(this.elapsed-this.marker>=.16||this.marker<0){
   this.marker=this.elapsed;if(r.board)paintLaneBoard(r,this.time(this.elapsed))
  }
  this.camera(r);this.meters()
 },
 reset(){
  if(this.active)this.cancel();
  for(const a of this.racers)a.rig.dispose();
  this.racers.length=0;this.player?.dispose();
  this.player=null;this.visible=false;this.lens=null;this.held=this.fast=false
 },
 register(r){
  for(const dir of [1,-1]){
   const x=dir===1?-14.64:39.22;
   r.action(x,.42,-1.25,2.94,'第五道 · 50 米计时',()=>this.start(dir),-.18)
  }
  for(let x of [-7,17,32])for(let sign of [-1,1])
   r.action(x,.42,sign*13.46,2.38,'去第五道练习',()=>this.start(x>12?-1:1))
 },
 start(dir=1){
  const r=this.basin;
  if(!r||this.active||!walking||!Wardrobe.ready||!StreetLife.active)return;
  if(document.pointerLockElement)document.exitPointerLock();
  manual();closePanel();hideInfo();Venues.stand();Journey.clearInput();
  if(mapOpen)toggleMap();
  Journey.abortRoute(true);
  this.active=true;this.elapsed=0;this.dist=0;this.energy=1;this.fast=false;this.dir=dir;
  this.marker=-1;this.pace=0;this.z=r.trainingZ??-1.25;this.side=0;this.facing=dir*PI*.5;
  if(this.player&&this.playerFace!==Avatar.face){
   this.player.a.root.removeFromParent();this.player.dispose();this.player=null
  }
  this.playerFace=Avatar.face;this.player??=new PoolAthlete(r,Avatar.face,0x4bccdc,true);
  this.player.a.root.visible=true;this.player.floating=1;
  this.third=true;this.timeAtHalf=null;this.sprint=false;this.held=false;
  this.lens=camera.clone();
  yaw=r.site.angle+dir*PI/2;pitch=-.073;
  this.createHUD();
  document.body.classList.add('swimming');this.step(0,0,0);
  this.camera(r);prev.copy(camera.position);this.meters();Journey.updateInteraction();
  notice(matchMedia('(pointer:coarse)').matches?'第五道　·　按住划水出发，轻点视角切换':'第五道　·　按住 W 出发，Shift 冲刺，C 换视角')
 },
 step(dt,u,v){
  const r=this.basin;
  const swim=clamp(this.held?1:v,0,1);
  const sprint=this.fast||stick.turbo||key.has('ShiftLeft')||key.has('ShiftRight')||key.has('Space');
  // Allow a brief explosive effort, with fatigue and recovery unlinked from FPS.
  this.sprint=sprint&&swim>.7&&(this.energy>.042&&this.sprint||this.energy>.27&&!this.rest);
  if(this.energy<=.042)this.rest=true;
  if(!sprint||this.energy>.93)this.rest=false;
  this.energy=clamp(this.energy+dt*(this.sprint?-.139:swim>.25?.049:.193),0,1);
  const aim=swim*(this.sprint?2.19:1.378);
  const speed=Motor.blend(this.pace,aim,swim?3.44:2.38,dt);
  const speed0=this.pace;
  this.pace=speed<.017?0:speed;
  const rate=(speed0+this.pace)*.5;
  const move=rate*dt;
  if(this.elapsed||swim>0)this.elapsed+=dt;
  if(this.dist<25&&this.dist+move>=25)this.timeAtHalf=this.elapsed-(this.dist+move-25)/Math.max(rate,.01);
  this.dist+=move;
  this.side=Motor.blend(this.side,clamp(u,-1,1)*.66,6,dt);
  const centre=r.trainingZ??-1.25;
  this.z=clamp(this.z+this.dir*this.side*dt,centre-.563,centre+.563);
  this.x=12.3+this.dir*(clamp(this.dist,0,50)*.96-24);
  this.facing=this.dir*PI*.5-this.side*.274;
  if(this.dist>=50){
   this.elapsed-=(this.dist-50)/Math.max(.01,rate);this.dist=50;
   this.finish(true);return
  }
  const head=.11+.54*clamp(this.pace/1.03,0,1);
  const lift=.615+.019*Math.sin(phase.value*4.85);
  camera.position.copy(r.v(this.x+this.dir*head,lift,this.z));
  this.camera(r)
 },
 camera(r){
  const c=this.lens;
  if(!this.active||!c)return;
  if(!this.third){
   c.position.copy(camera.position);c.rotation.set(clamp(pitch,-.89,.87),-yaw,0,'YXZ')
  }else{
   const wall=1-Footwork.smooth((Math.min(this.x+12.7,37.3-this.x)-.77)/2.75);
   const tilt=clamp(pitch-.375-.48*wall,-1.21,-.18-.644*wall),reach=4.16,aim=r.v(this.x,.593,this.z);
   const h=reach*Math.cos(tilt);
   c.position.set(aim.x-h*Math.sin(yaw),aim.y-reach*Math.sin(tilt),aim.z+h*Math.cos(yaw));
   c.rotation.set(tilt+.056,-yaw,0,'YXZ')
  }
  c.near=.044;c.far=camera.far;c.aspect=camera.aspect;c.fov=clamp(camera.fov+6,57,78);
  c.updateProjectionMatrix();c.updateMatrixWorld()
 },
 toggle(){
  this.third=!this.third;this.camera(this.basin);this.player.a.root.visible=this.third;
  this.meters()
 },
 cancel(){
  this.active=false;this.lens=null;this.held=this.rest=this.fast=false;
  if(this.player)this.player.a.root.visible=false;
  document.body.classList.remove('swimming');Journey.clearInput()
 },
 finish(done=false,silent=false){
  if(!this.active)return;
  const r=this.basin;
  this.cancel();if(!r)return;
  const east=this.x>12.3;
  camera.position.copy(r.v(east?39.325:-14.835,2.2,r.trainingZ??-1.25));
  yaw=r.site.angle+(east?-1:1)*PI*.5;pitch=-.054;
  Avatar.teleport=true;prev.copy(camera.position);
  r.waterUniforms.swimmers.value[5].w=0;
  if(r.board)paintLaneBoard(r,done?this.time(this.elapsed):null);
  Journey.updateInteraction();
  if(silent)return;
  if(!done){notice('已回到池边　·　X 可再试一次');return}
  const better=this.best?this.elapsed<this.best:true;
  if(better){
   this.record=this.elapsed;
   try{localStorage.setItem('campusFlight.pool50',String(this.record))}catch{}
  }
  this.lastSplit=this.elapsed;
  if(document.pointerLockElement)document.exitPointerLock();
  closePanel();
  openPanel('result',better?'50 米 · 个人最佳':'50 米 · 到边');
  const card=document.createElement('p');card.className='heatResult';
  card.textContent=this.time(this.elapsed);panel.append(card);
  const sub=document.createElement('p');
  sub.textContent='25 米分段 '+this.time(this.timeAtHalf)+' ／ '+this.time(this.elapsed-this.timeAtHalf)+'　·　个人最佳 '+this.time(this.best);
  panel.append(sub);
  button(panel,'反向再游 50 米',()=>this.start(-this.dir),'row','掉头，从刚刚到达的这一端出发');
  button(panel,'留在池边',()=>closePanel(),'row')
 }
};

Object.assign(Aquatics,{
 createHUD(){
  if($('laneHUD'))return;
  const hud=document.createElement('div');hud.id='laneHUD';
  hud.innerHTML='<div id="laneLine"><span>05</span><b id="laneClock"></b><strong id="laneMetres"></strong></div><div id="laneTrack"><i></i></div><div id="effort"><i></i></div><div class="laneBtns"><button id="laneGo"><kbd>W</kbd> 划水</button><button id="lanePush"><kbd>Shift</kbd> 冲刺</button><button id="laneLook"><kbd>C</kbd><span></span></button></div>';
  document.querySelector('.hud').append(hud);
  for(let [id,k] of [['laneGo','held'],['lanePush','fast']]){
   const b=$(id);
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this[k]=true;manual()};
   b.onlostpointercapture=b.onpointercancel=()=>{this[k]=false}
  }
  $('laneLook').onclick=()=>this.toggle();
  window.addEventListener('blur',()=>{this.held=this.fast=false})
 },
 meters(){
  writeDial('laneClock',this.time(this.elapsed));writeDial('laneMetres',this.dist.toFixed(1)+' / 50 m');
  const label=this.third?'水面视角':'跟随视角';
  if($('laneLook').lastChild.textContent!==label)$('laneLook').lastChild.textContent=label;
  $('laneGo').classList.toggle('lit',this.pace>.15);
  $('lanePush').classList.toggle('lit',!!this.sprint);
  $('laneTrack').firstChild.style.transform='scaleX('+this.dist/50+')';
  $('effort').firstChild.style.transform='scaleX('+this.energy+')'
 },
 visit(id='pool'){
  const r=Venues.pool;if(!r)return;
  const [x,y,z,a]=({
   lane:[-15.16,2.2,-1.25,PI/2],water:[-15.16,2.2,-1.25,PI/2],
   gallery:[-20.45,6.67,.641,PI/2],east:[49.4,2.2,14.54,-PI/2],
   pool:[-50.12,2.2,-.14,PI/2],coach:[-12.4,2.2,16.74,.824]
  })[id];
  Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const p=r.v(x,y,z);goto(view(p.x,p.y,p.z,p.x,p.z-10,p.y),0);
  yaw=r.site.angle+a;walkMode(true);
  pitch=id==='gallery'?-.104:id==='pool'?.012:-.034;
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  if(id==='water')this.start();
  else notice('九龙湖游泳馆　·　WASD 漫步，靠近第五道按 X 下水')
 },
 chat(p,say,bye){
  const start=['参加 50 米计时',()=>this.start(p.id==='pool-runner'?-1:1)];
  const help=['怎么游？',()=>say('按住 W 开始计时，松开就踩水。用 Shift 冲刺，留意黄色体力条。按 C 试试贴近水面，想休息随时按 X 上岸。',[start,bye])];
  const line={
   'pool-host':'直走就是泳池大厅。右边的楼梯通往二楼，能从看台看各道出发。想试试第五道吗？',
   'pool-guest':'我在等泳队训练。第五道空着，程教练可以帮你计时。',
   'pool-coach':'今天练一个 50 米。先找节奏，最后十米再冲刺。要不要我帮你计一次？',
   'pool-runner':'我刚从第五道游过来。你可以从这边游回去，站在出发台后面就能下水。',
   'pool-watcher':'你看，拱顶在水面上连成了一排波浪。旁边有座位，可以坐下来看看他们训练。',
   'pool-tutor':'练习时先放松，后半程再提速。下楼出走廊，转到第五道就能开始。'
  }[p.id];
  const best=this.best?' 你的最好成绩是 '+this.time(this.best)+'。':'';
  const steps=['去看台',()=>this.guide('gallery')];
  const lane=['标出第五道',()=>this.guide('lane')];
  say(line+(p.id==='pool-coach'?best:''),p.id==='pool-coach'||p.id==='pool-runner'?[start,help,lane,bye]:[lane,steps,start,bye])
 }
});
