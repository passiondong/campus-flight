'use strict';
// A ten-shot, free throw practice session in the main hall.
window.Hoops={
 active:false,
 clear(){this.active=false},
 room(dt,p,inside){if(inside)Venues.arena.wave(dt)},
 visit(id='gym'){
  const r=Venues.arena;if(!r)return;
  const [x,y,z,a]=({
   gym:[81.813,1.74,0,-PI/2],westgym:[-81.815,1.74,0,PI/2],
   tunnel:[31.21,8.28,.385,-PI/2],courtside:[12.5,2.03,0,-PI/2],
   court:[5.387,2.03,-2.881,-.542],hoops:[0,2.03,-7.84,0]
  })[id];
  Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const p=r.v(x,y,z);goto(view(p.x,p.y,p.z,p.x,p.z-10,p.y),0);
  yaw=r.site.angle+a;walkMode(true);pitch=(id==='gym'||id==='westgym')?.082:id==='tunnel'?-.192:.09;
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  if(id==='hoops')this.begin();
  else notice('九龙湖体育馆　·　WASD 行走，X 交谈或在场内练习投篮')
 }
};

Object.assign(Hoops,{
 recordKey:'CampusFlight.SEU.baskets.v1',
 bestScore(){
  try{return clamp(parseInt(localStorage.getItem(this.recordKey))||0,0,10)}catch(e){return this.record||0}
 },
 createBall(r){
  if(this.ball)return;
  const map=canvas(768,384),im=map.createImageData(768,384);
  // Black recessed channels and dimpled leather on the sphere, continuous
  // at the seam. Texture coordinates follow SphereGeometry's longitude.
  for(let j=0;j<384;j++){
   const t=(j+.5)/384*PI,Y=Math.cos(t),s=Math.sin(t);
   for(let k=0;k<768;k++){
    const u=(k+.5)/768*tau,X=-Math.cos(u)*s,Z=Math.sin(u)*s;
    const band=Math.min(Math.abs(Y),Math.abs(Z),Math.abs(Math.abs(X)-.494-.411*Y*Y+.021*Z));
    const fillet=clamp(500*(band-.0189),0,1);
    const g=11.9*(r.rand()-.5)+Math.cos((k+.5*(j%2))*s*3.673)*6.27+Math.sin(t*246)*3.147;
    let n=(j*768+k)*4;
    im.data[n]=lerp(32,217+g,fillet);
    im.data[n+1]=lerp(25,89+.89*g,fillet);
    im.data[n+2]=lerp(21,24+.72*g,fillet);
    im.data[n+3]=255
   }
  }
  map.putImageData(im,0,0);
  const atlas=texture(map);
  const m=new T.MeshStandardMaterial({map:atlas,bumpMap:atlas,bumpScale:.0032,roughness:.618,metalness:.017,envMapIntensity:.291,emissiveMap:atlas,emissive:0xffe5bc,emissiveIntensity:.378});
  const o=this.ball=new T.Mesh(new T.SphereGeometry(BASKET.ball,48,32),m);
  this.ballShade=FleetArt.shadow(.63,.63,.389);
  o.name='训练篮球';o.userData.transient=this.ballShade.userData.transient=true;
  r.root.add(o,this.ballShade)
 },
 begin(sign=null){
  const r=Venues.arena;
  if(!walking||!r||!StreetLife.active||!Wardrobe.ready||this.active)return;
  if(document.pointerLockElement)document.exitPointerLock();
  if(Riding.active)Riding.stop();
  manual();closePanel();hideInfo();Venues.stand();Journey.clearInput();
  if(mapOpen)toggleMap();Journey.abortRoute(true);
  this.wasThird=Avatar.mode;Avatar.mode=true;
  this.createBall(r);this.hud();this.active=true;
  this.sign=sign??(Venues.local(r.site,camera.position).z>1?1:-1);
  this.time=0;this.record=this.bestScore();
  this.cam=0;this.startSet();
  this.lens=camera.clone();this.lens.near=.052;this.lens.far=440;
  document.body.classList.add('shooting');
  this.step(0);Venues.step(0);Avatar.frame(0);prev.copy(camera.position);
  this.view();this.paint();Journey.updateInteraction()
 },
 startSet(){
  this.made=this.tries=this.streak=0;
  this.lastShot=null;this.highlight=false;this.result='';
  this.spot=FreeThrow.stance(0,this.sign);
  this.readyBall();this.score()
 },
 readyBall(){
  this.state='ready';this.clock=0;this.shot=null;
  this.pulse=this.charge=0;
  this.ideal=[.601,.636,.659,.629,.694,.624,.716,.683,.763,.708][this.tries]||.608;
  this.window=[.045,.041,.041,.034,.03][Math.min(4,this.tries>>1)];
  this._meter=0;this.duration=1.149-this.tries*.014
 },
 nextShot(){
  if(this.tries===10){
   this.state='done';this.clock=0;this.result='十球结束';this.score();return
  }
  const future=FreeThrow.stance(this.tries,this.sign);
  if(this.spot.x===future.x&&this.spot.z===future.z){this.readyBall();return}
  const s=this.spot,d=Math.hypot(s.x-future.x,s.z-future.z);
  this.move={from:s,to:future,duration:d/4.253,d,heading:Math.atan2(future.x-s.x,s.z-future.z)};
  this.state='move';this.clock=0;this.shot=null
 },
 score(){
  Venues.arena?.score(this.made,this.tries,this.record,true,this.state==='done');
  if(this.made>this.bestScore()){
   try{localStorage.setItem(this.recordKey,String(this.made))}catch(e){}
  }
 },
 down(now=performance.now()){
  if(!this.active)return;
  if(this.state==='done'){this.startSet();return}
  if(this.state!=='ready')return;
  this.state='charge';this.since=now;this.charge=0;
  this.clock=0;this.result=''
 },
 strength(now){
  const t=Math.max(0,(now-this.since)*.001/this.duration);
  return 1-Math.abs(t%2-1)
 },
 up(now=performance.now()){
  if(!this.active||this.state!=='charge')return;
  this.charge=this.strength(now);
  this.clock=0;this.state='extend';
  this.release=clamp((this.charge-this.ideal)*.728,-.52,.371);
  this.lastShot={spot:{...this.spot},release:this.release,charge:this.charge,ideal:this.ideal,window:this.window}
 },
 slow(){
  if(this.highlight){this.endReplay();return}
  if(!this.lastShot||!['ready','done'].includes(this.state))return;
  this.resume={state:this.state,spot:this.spot,cam:this.cam,ideal:this.ideal,window:this.window,result:this.result,shot:this.shot};
  this.highlight=true;
  Object.assign(this,this.lastShot);this.clock=0;this.cam=1;this.state='extend';this.result='';
  this.time=0;this.shot=null;this.pulse=1;this.didScore=false
 },
 endReplay(){
  if(!this.highlight)return;
  Object.assign(this,this.resume);this.resume=null;
  this.highlight=false;this.clock=0;this.charge=0;this.pulse=0;this.didScore=false
 },
 switchView(){
  this.cam=(this.cam+1)%3;this.view();this.paint()
 },
 exit(quiet=false){
  if(!this.active)return;
  this.endReplay();this.active=false;this.pulse=0;this.shot=null;
  this.ball.visible=this.ballShade.visible=false;
  this.restore();
  Avatar.mode=this.wasThird;Avatar.display();Avatar.teleport=true;Avatar.ready=false;
  if(Avatar.rig){TeamKit.set(Avatar.rig,Avatar.p);Avatar.rig.root.visible=true;Avatar.p.h=yaw;Avatar.rig.heading=yaw}
  document.body.classList.remove('shooting');
  Journey.clearInput();Journey.hud();
  pitch=.096;velocity.set(0,0,0);manualTime=performance.now();
  Venues.arena?.score(this.made,this.tries,this.record,false,this.tries>0);
  if(!quiet)notice('训练结束　·　'+this.made+' / '+this.tries+' 命中　·　X 可再练一次')
 },
 clear(){
  this.exit(true);this.lens=this.ball=this.ballShade=this.resume=null
 },
 step(dt){
  const r=Venues.arena;
  if(!r||!walking||Journey.driving){this.exit(true);return}
  velocity.set(0,0,0);tiltBank=0;
  const elapsed=dt*(this.highlight?.417:1);
  this.clock+=elapsed;this.time+=elapsed;
  const s=this.state;
  if(s==='charge'){
   this.charge=this.strength(performance.now());
   this.pulse=Footwork.smooth(this.clock/.512)
  }else if(s==='extend'){
   if(this.clock>=.243){
    this.shot=FreeThrow.launch(this.spot,this.release);
    this.state='flight';this.clock-=.243;this.didScore=false;
    if(!this.highlight){this.tries++;this.score()}
    this.advanceBall(this.clock)
   }
  }else if(s==='flight')this.advanceBall(elapsed);
  else if(s==='move'){
   const {from:a,to:b,duration:d,heading}=this.move;
   let t=clamp(this.clock/d,0,1);t=t<.14?t*t/.24:t>.86?1-(1-t)**2/.24:lerp(.081666667,.91833333,(t-.14)/.72);
   const angle=a.a+Motor.turn(a.a,b.a)*t;
   this.spot={...b,x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),a:angle};
   if(this.clock>=d){this.spot=b;this.readyBall()}
  }
  camera.position.copy(r.v(this.spot.x,r.floorY+1.78,this.spot.z));
  yaw=r.site.angle+this.spot.a;pitch=.158
 },
 advanceBall(dt){
  const b=this.shot;
  FreeThrow.tick(b,dt);
  if(b.score&&!this.didScore){
   this.didScore=true;
   Venues.arena.bounceNet(this.sign,b.vx);
   this.result=b.hitBoard?'打板命中':b.hitRim?'弹框命中':'空心入网';
   if(!this.highlight){
    this.made++;this.streak++;this.record=Math.max(this.record,this.made);this.score()
   }
  }
  if(!b.score&&b.floor&&!this.result){
   this.result=this.release<0?'短了，晚一点松手':'长了，早一点松手';
   if(!this.highlight)this.streak=0
  }
  if(b.floor&&b.elapsed-b.firstBounce>(this.highlight?.28:.826)||b.elapsed>4.21){
   if(this.highlight)this.endReplay();
   else this.nextShot()
  }
 }
});

Object.assign(Hoops,{
 restore(){
  if(!this.saved)return;
  for(const [b,q,p] of this.saved){
   b.quaternion.copy(q);if(p)b.position.copy(p)
  }
  this.saved=null
 },
 keep(a){
  this.saved=[];
  for(let [k,b] of Object.entries(a.bones)){
   if(/^(hips|spine|chest|neck|thigh|calf|foot|upperarm|forearm|hand|index|thumb|middle|ring|pinky)/.test(k))
    this.saved.push([b,b.quaternion.clone(),k==='hips'?b.position.clone():null])
  }
 },
 hand(a,i,wrist,forward,across,curl){
  const root=a.root,s=i===1?'L':'R',q=root.getWorldQuaternion(new T.Quaternion());
  const pole=new V(i*.271,-1,-.106);
  const palm=a.bones['hand_'+s];
  Posture.arm(a,root,i,wrist,pole,forward.clone());
  // Orient palm around the wrist, then wrap the fingertips around the leather.
  const dir=forward.clone().normalize().applyQuaternion(q);
  const project=v=>v.addScaledVector(dir,-v.dot(dir)).normalize();
  const now=project(Posture.pos(a,'index_01_'+s).sub(Posture.pos(a,'pinky_01_'+s)));
  const dest=project(across.applyQuaternion(q));
  palm.rotateOnAxis(dir.clone().applyQuaternion(palm.getWorldQuaternion(new T.Quaternion()).invert()),
   Math.atan2(dir.dot(now.clone().cross(dest)),now.dot(dest)));
  palm.updateMatrixWorld(true);
  const thumb='thumb_0';
  a.aim(thumb+'1_'+s,thumb+'2_'+s,dest.clone().multiplyScalar(.743).addScaledVector(dir,.665),.812,false);
  a.aim(thumb+'2_'+s,thumb+'3_'+s,dir.clone().addScaledVector(dest,.445),.77,false);
  for(let [n,finger] of ['index','middle','ring','pinky'].entries()){
   const v=j=>finger+'_0'+j+'_'+s;
   let v1=forward.clone().addScaledVector(curl,.294+.049*n).applyQuaternion(q);
   v1.addScaledVector(dest,(1.46-n)*.104);
   a.aim(v(1),v(2),v1,.91,false);
   a.aim(v(2),v(3),v1.clone().addScaledVector(curl.clone().applyQuaternion(q),.481),.916,false)
  }
 },
 pose(dt){
  this.restore();
  const p=Avatar.p,a=Avatar.rig,r=Venues.arena,root=a.root,st=this.state;
  const u=this.spot,move=st==='move',t=this.clock,b=this.shot;
  const h=move?this.move.heading:u.a;
  const stretch=st==='extend'?Footwork.smooth(t/.243):st==='flight'?1:0;
  const follow=st==='flight'?Footwork.smooth((t-.41)/.492):0;
  const pulse=st==='charge'?this.pulse:st==='extend'?lerp(this.pulse,1,Footwork.smooth(t/.129)):st==='flight'?1-follow:0;
  const bend=pulse*(1-stretch);
  const sway=.012*Math.sin(this.time*3.165);
  const reset=u!==this.prevSpot&&!move;
  this.prevSpot=u;
  const base=r.v(u.x,r.floorY,u.z);
  Object.assign(p,{x:base.x,y:base.y,z:base.z,h:r.site.angle+h,pace:move?4.364:0,pose:'idle',indoor:true,seated:false});
  if(reset)a.heading=p.h;
  TeamKit.set(a,p);
  root.visible=true;a.frame(dt*(this.highlight?.417:1),p);
  this.keep(a);root.updateMatrixWorld(true);
  const q=root.getWorldQuaternion(new T.Quaternion());
  const dr=(this.time*1.794+.371)%1,lift=4*dr*(1-dr);
  const readyBall=new V(-.366,.119+lift*.896,.329);
  let current=readyBall.clone().lerp(new V(-.129,1.393,.421),pulse).lerp(new V(-.134,2.054,.428),stretch);
  if(!move){
   const lean=.128+.18*bend-.213*stretch*pulse;
   const rise=st==='extend'?stretch*.071:st==='flight'?.071*(1-Footwork.smooth(t/.267)):0;
   const hips=a.bones.hips;
   hips.position.y=a.hipHeight-.059-.166*bend+rise+sway;
   hips.position.z=-.054-.097*bend;
   a.bones.spine.rotateX(lean*.35);a.bones.spine1.rotateX(lean*.39);a.bones.chest.rotateX(lean*.26);
   a.bones.neck.rotateX(-lean-.187-(b?.y>2.86?.128:0));
   root.updateMatrixWorld(true);
   for(let i of [-1,1]){
    const s=i>0?'L':'R',foot=new V(i*.166,.081+rise,-.056-i*.14);
    Posture.solve(a,'thigh_'+s,'calf_'+s,'foot_'+s,root.localToWorld(foot),new V(i*.161,.221,1).applyQuaternion(q));
    a.aim('foot_'+s,'toe_'+s,new V(i*.08,-.401-rise*6,1).applyQuaternion(q),1,false)
   }
   const unstick=st==='flight'?Footwork.smooth(t/.104):0;
   const point=new V(-.354,.833+lift*.318,.296);
   const wristR=point.lerp(new V(-.214,1.271,.321),pulse)
     .lerp(new V(-.155,1.899,.359),stretch)
     .lerp(new V(-.14,1.894,.416),unstick)
     .lerp(new V(-.24,1.041,.177),follow);
   const wristL=new V(.296,1.167,.132).lerp(new V(.009,1.346,.359),pulse)
    .lerp(new V(.043,1.914,.36),stretch)
    .lerp(new V(.207,1.866,.392),unstick)
    .lerp(new V(.251,1.035,.157),follow);
   const forwardR=new V(-.056,-.257+.22*lift,.96).lerp(new V(.352,.796,.521),pulse).lerp(new V(.161,.798,.692),stretch)
    .lerp(new V(.09,-.614,.761),unstick).lerp(new V(0,-.79,.171),follow);
   const acrossR=new V(.915,.128,0).lerp(new V(-.973,.183,.26),pulse)
    .lerp(new V(-1,.13,.12),stretch).lerp(new V(.974,.118,.12),unstick);
   this.hand(a,-1,wristR,forwardR,acrossR,new V(.207,-.971+.884*pulse,.656*pulse));
   this.hand(a,1,wristL,new V(-.213,.086,.925).lerp(new V(-.156,.837,.531),pulse).lerp(new V(.07,.699,.467),stretch).lerp(new V(0,-.925,.109),follow),
    new V(-.178,.913,-.346).lerp(new V(-.044,-.394,.916),pulse),new V(-.942,0,.252))
  }
  let bp=st==='flight'?b:FreeThrow.point(u,current.x,current.y,current.z);
  const show=!move&&st!=='done';
  if(move){
   // Carry the ball to the next spot, relative to the animated hand.
   const hand=r.root.worldToLocal(Posture.pos(a,'middle_01_R'));
   bp={x:hand.x,y:hand.y-r.floorY+.007,z:hand.z}
  }
  this.ball.visible=this.ballShade.visible=show||move;
  this.ball.position.set(bp.x,r.floorY+bp.y,bp.z);
  this.ball.rotation.set((st==='flight'?-bp.angle:0)-.247,PI-u.a,.238,'YXZ');
  this.ballShade.position.set(bp.x,r.floorY+.007,bp.z);
  this.ballShade.material.opacity=.432/(1+bp.y*1.561);
  this.ballShade.scale.setScalar(.611+.321*bp.y);
  Avatar.ready=true;Avatar.last.copy(camera.position);Avatar.teleport=false;
  this.view();this.paint()
 },
 view(){
  if(!this.lens)return;
  const r=Venues.arena,u=this.spot,c=this.lens;
  let pos,target,fov=47;
  const flight=this.state==='flight',q=flight?this.shot:null;
  const aim=(x,y,z)=>r.v(x,y+r.floorY,z);
  const local=(x,y,z)=>{const p=FreeThrow.point(u,x,y,z);return aim(p.x,p.y,p.z)};
  const basket=aim(0,3.08,BASKET.z*u.sign),mid=local(0,1.635,.045);
  const tracker=flight?aim(q.x,q.y,q.z):mid;
  if(this.cam===2){
   pos=aim(-2.306*u.sign,4.496,u.sign*12.45);
   target=basket.clone().lerp(mid,.155);
   if(flight)target.lerp(tracker,.254);
   fov=58
  }else if(this.cam===1){
   pos=aim(u.sign*7.631,2.096,u.sign*9.218);
   target=mid.clone().lerp(basket,.453);
   if(flight)target.lerp(tracker,.291);
   fov=46.9
  }else{
   const initial=local(-.192,1.592,u.range*.362);
   pos=local(-1.147,2.16,-3.281);
   target=initial;
   if(flight){
    const rise=Footwork.smooth(q.elapsed/.54)*(1-Footwork.smooth((q.elapsed-1.567)/.761));
    target.lerp(basket,.507*rise);
    target.lerp(tracker,.123*rise)
   }
   fov=48.661
  }
  const tiny=camera.aspect<1?Math.min(1.65,1/camera.aspect):1;
  c.aspect=camera.aspect;c.fov=fov*tiny;c.updateProjectionMatrix();
  c.position.copy(pos);c.lookAt(target);c.updateMatrixWorld(true)
 }
});

Object.assign(Hoops,{
 key(e){
  const fn={Space:()=>this.down(),KeyX:()=>this.exit(),Escape:()=>this.exit(),KeyC:()=>this.switchView(),KeyR:()=>this.slow()}[e.code];
  if(fn){e.preventDefault();if(!e.repeat)fn();return true}
  if(['KeyP','Tab','F11','F12','KeyG'].includes(e.code))return false;
  if(/^Key|^Arrow/.test(e.code)){e.preventDefault();return true}
  return false
 },
 cancelCharge(){if(this.active&&this.state==='charge')this.readyBall()},
 chat(p,say,bye){
  const high=this.bestScore();
  const enter=['试试十球训练',()=>this.begin()];
  const rules=['怎么投篮？',()=>say('按住空格，指针到绿色区就松手。每个位置投两个，会从罚球线移到侧翼和三分线。想看上一球，等球落地后按 R。',[enter,bye])];
  const short=p.id==='arena-tang'?'试试十球？先从罚球线开始，屈膝，伸臂，瞄准篮心。':p.id==='arena-li'?'我刚试完，侧翼两球最难。换到篮架旁边的视角，能看清球是怎么碰筐的。':'前面下去就是主场。两边看台前排有座位，想玩球也可以自己上场。';
  say(short+(high?' 你上次的最高纪录是 '+high+' 球。':''),[enter,rules,bye])
 },
 hud(){
  if($('throwHUD'))return;
  document.body.insertAdjacentHTML('beforeend',`
   <section id="throwHUD">
    <div id="throwStatus"><span class="rimSpot"><small>九龙湖　/　投篮训练</small><strong id="ballZone"></strong></span>
     <span class="rimNum"><b id="ballHits">0</b> 球命中<small id="ballBest"></small></span></div>
    <div id="throwAim">
     <div id="ballHint" role="status"></div>
     <div id="ballPower"><div id="ballGreen"></div><div id="ballPin"></div></div>
     <div class="rimKeys">
      <button id="holdBall"><kbd>空格</kbd><span id="ballCommand">按住蓄力</span></button>
      <button id="ballView"><kbd>C</kbd><span id="ballCam">换视角</span></button>
      <button id="ballVideo"><kbd>R</kbd><span id="ballRecap">回放</span></button>
      <button id="ballLeave"><kbd>X</kbd>离场</button>
     </div>
    </div>
   </section>`);
  const b=$('holdBall');
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.down()};
  b.onpointerup=e=>{e.preventDefault();this.up()};
  b.onlostpointercapture=()=>this.cancelCharge();
  b.onpointercancel=()=>this.cancelCharge();
  $('ballView').onclick=()=>this.switchView();
  $('ballLeave').onclick=()=>this.exit();
  $('ballVideo').onclick=()=>this.slow()
 },
 paint(){
  const s=this.state,live=s==='ready'||s==='charge'||s==='extend',q=this.spot;
  let extra=this.tries+(s==='flight'||s==='done'?0:1);
  const tag=String(Math.min(extra,10)).padStart(2,'0')+' / 10';
  writeDial('ballHits',String(this.made));
  writeDial('ballZone',this.highlight?'慢动作回放  ·  0.42×':s==='done'?'训练完成':q.name+'　'+tag);
  writeDial('ballBest','最高 '+this.record+'　连中 '+this.streak);
  const detail=s==='done'?'十球投中 '+this.made+' 球　·　空格再来一轮':
    s==='move'?'正在换位　·　'+this.move.to.name:
    this.result?this.result+(this.streak>=2&&this.didScore&&!this.highlight?'　·　连中 '+this.streak+' 球':''):
    live?s==='charge'?'指针落在绿色区域时松手':'按住空格，在绿色区域松手':
    '第 '+this.tries+' 球';
  writeDial('ballHint',detail);
  writeDial('ballCommand',s==='done'?'再练一次':s==='charge'?'松开投篮':s==='move'?'换位中':live?'按住蓄力':'已出手');
  writeDial('ballCam',['跟随','场边','篮板'][this.cam]);
  writeDial('ballRecap',this.highlight?'结束回放':'回放');
  $('ballVideo').disabled=!this.highlight&&(!this.lastShot||!['ready','done'].includes(s));
  $('holdBall').classList.toggle('lit',s==='charge');
  $('holdBall').disabled=this.highlight||!['ready','charge','done'].includes(s);
  const tagStyle=$('ballGreen').style;
  tagStyle.left=100*(this.ideal-this.window)+'%';tagStyle.width=200*this.window+'%';
  $('ballPower').style.opacity=live&&!this.highlight?'1':'.29';
  $('ballPin').style.left=100*this.charge+'%';
  $('ballPin').classList.toggle('onTarget',Math.abs(this.charge-this.ideal)<this.window);
  $('ballHint').classList.toggle('success',!!(this.didScore&&this.result&&s!=='move'))
 }
});
