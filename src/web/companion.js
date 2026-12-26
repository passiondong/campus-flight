'use strict';
// Campus companions board the front passenger seat and follow the player's
// route on foot. No account or location service is used.
window.Companion={
 active:false,state:'',seat:null,who:null,trace:[],duration:0,spoken:new Set(),
 get moving(){return this.active&&['approach','door','enter','exit'].includes(this.state)},
 reset(){
  const p=this.who;
  if(p){p.aboard=false;p.companion=false;p.pace=0;p.wait=false;p.inTalk=false}
  this.releaseSeat();
  this.who=null;this.state='';this.active=false;this.field=false;
  this.trace=[];this.spoken.clear();this.display=null;this.mode=false;this.targets=[];
  this.arrival=null;this.timer=0;this.duration=0;this.leg=null;this.ready=false;
  if($('aside'))$('aside').hidden=true;
  document.body.classList.remove('boarding')
 },
 end(){
  const p=this.who;if(!p)return;
  closePanel();if(Journey.driving&&this.seat)this.kerb(p);
  this.reset();notice('与'+p.name+'道别　·　可以随时继续探索')
 },
 releaseSeat(){this.seat?.dispose();this.seat=this.motion=null},
 begin(field=null,pickup=null){
  if(Journey.driving&&Journey.display?.isTank){notice('请先换用有副驾的车辆');return}
  if(this.active)return;
  const p=pickup||StreetLife.extras.find(n=>n.id===(D.k==='seu'?'lin':'host'));
  if(!p||!StreetLife.active)return;
  this.reset();closePanel();hideInfo();
  this.who=p;this.active=true;p.companion=true;p.wait=false;p.inTalk=false;
  this.still=0;this.sideOffset=0;
  p.greeted=true;p.rig&&(p.rig.waving=0);
  this.original={x:p.x,z:p.z,y:p.y,h:p.h};
  this.state='follow';this.ready=false;
  if(pickup){this.field=false}
  else if(field||D.k!=='seu')FieldNotes.route(field||FieldNotes.next,true);
  else if(LibraryGame.card.task!=='done')LibraryGame.accept();
  else Journey.navigate('九龙湖游泳馆',664,-86);
  manual();Journey.clearInput();
  if(Journey.driving)this.rendezvous();
  else this.say('好呀！我跟你走，按 F 或 Enter 就能一起上车。')
 },
 local(r,f){
  const [x,z]=Journey.car.local(r,f);
  return {x,z}
 },
 say(text,time=4.38){
  this.duration=time;
  if(this.who)this.who.speech=SpeechCue.line(text,Math.min(.181*text.length,time*.86));
  let el=$('aside');
  if(!el){
   el=document.createElement('div');el.id='aside';el.setAttribute('role','status');
   el.innerHTML='<i></i><b></b><span></span>';document.querySelector('.hud').append(el)
  }
  el.querySelector('b').textContent=this.who?.name||'同伴';
  el.lastChild.textContent=text;el.hidden=false
 },
 once(label,words){
  if(this.duration>.02||this.spoken.has(label))return false;
  this.spoken.add(label);this.say(words);return true
 },
 dialog(say,bye){
  if(this.field||D.k!=='seu')return FieldNotes.dialog(say,bye);
  const inRoom=Venues.current,complete=LibraryGame.card.task==='done';
  const option=Journey.driving?['就按路线开吧',()=>{if(!Journey.route)LibraryGame.missionRoute();if(!Journey.auto)Journey.toggleAuto()}]:
   ['找个地方坐坐',()=>inRoom===Venues.canteen?Mealtime.guide(Mealtime.next()):inRoom===Venues.arena?Hoops.guide('side'):inRoom===Venues.pool?Aquatics.guide('gallery'):LibraryGame.go('table')];
  const pool=['去游泳馆看看',()=>inRoom===Venues.pool?Aquatics.guide('lane'):Journey.navigate('九龙湖游泳馆',664,-86)];
  const card=['看看影集的归还记录',()=>LibraryGame.badge()];
  const returnBook=['我们去还影集',()=>LibraryGame.missionRoute()];
  const end=['我想自己逛一会儿',()=>this.end()];
  const message=complete?'扉页那张照片是我拍的。还记得吗？灯一开，泳馆的拱顶刚好在水里映成一个圆。':
   inRoom===Venues.library?'还书机就在门厅两侧。等还完书，一起上楼看看自习室吧。':
   Journey.driving?'出发吧。图书馆北门有自助借还机，我们从三江东路的停车点走过去就好。':'我跟着你。影集在包里，记得去北门那边的借还机。';
  say(message,complete?[pool,card,option,end,bye]:[returnBook,option,pool,end,bye])
 },
 rendezvous(){
  const d=Journey.display,t=Journey.car,p=this.who;
  if(!Journey.driving||!t||!p)return;
  if(this.seat&&this.display===d)return;
  if(this.seat&&this.display!==d){
   this.releaseSeat();this.display=d;this.sit();return
  }
  this.display=d;this.timer=0;this.targets=[];
  this.channel='approach';this.state='approach';this.trace=[];
  const {lat,fwd}=StreetLife.carBounds(t,p.x,p.z,t.h);
  const side=fwd>-.86?1:-1;
  if(Math.hypot(lat,fwd)>16){
   // A garage relocation can move to another street. Bring the party together.
   this.sit();return
  }
  const end=t.spec.end+.84;
  if(lat<-.94||lat<.93&&Math.abs(fwd)>t.spec.end){
   if(Math.abs(fwd)<end-.23)this.targets.push(this.local(-1.76,side*end));
   this.targets.push(this.local(1.791,side*end))
  }
  this.targets.push(this.local(1.711,-.532));
  const free=this.targets.every(q=>validLanding(q.x,q.z));
  if(!free){this.sit();return}
  Journey.door=0;d.doorSide=1;
  document.body.classList.add('boarding');
  this.say('等我一下，我坐副驾。',3.29)
 },
 sit(){
  const p=this.who;
  if(!this.seat){
   this.display=Journey.display;this.seat=new SeatedDriver(this.display,Journey.car,true)
  }
  p.pace=0;p.aboard=true;if(p.rig)StreetLife.hide(p);
  this.state='ride';this.timer=0;this.motion=null;
  document.body.classList.remove('boarding')
 },
 kerb(p){
  const car=Journey.car;if(!car)return;
  let best,dist=Infinity;
  for(let side of [1,-1])for(let u of [1.71,2.26,3.2,4.2])for(let v of [-.41,-1.58,1.23,2.91,-3.22]){
   const pt=this.local(side*u,v),{x,z}=pt;
   const away=Math.hypot(x-camera.position.x,z-camera.position.z);
   if(away<1.11||!validLanding(x,z)||RoadFleet.blocked(x,z))continue;
   const y=pedestrianY(x,z,true);
   if(y===null||Math.abs(y-Journey.display.bodyY)>1.03)continue;
   const value=u+Math.abs(v+.41)*.65+(side<0?4.8:0)+Math.max(0,1.67-away);
   if(value<dist){dist=value;best={x,y:y+.035,z,h:car.h+side*1.21,unloadSide:side}}
  }
  if(best)Object.assign(p,best);
  else Object.assign(p,{x:camera.position.x,y:camera.position.y-1.78,z:camera.position.z,h:yaw,unloadSide:1})
 },
 // Move between a standing and seated pose on the same fitted skeleton.
 // Each bone keeps its length. The hand, head and knees lead the change.
 transition(enter){
  const d=Journey.display,p=this.who;
  this.display=d;
  const mesh=d.body;
  if(!enter){
   this.kerb(p);d.doorSide=p.unloadSide;
   if(p.unloadSide!==1||Math.hypot(p.x-Journey.car.x,p.z-Journey.car.z)>2.7){
    this.onFoot();return
   }
  }
  const standing=StreetLife.show(p);
  p.pace=0;p.h=Journey.car.h+1.476;standing.heading=p.h;
  standing.waving=0;standing.frame(.03,p);
  standing.root.updateMatrixWorld(true);
  if(enter){this.seat=new SeatedDriver(d,Journey.car,true)}
  const seated=this.seat.person;
  const basis=mesh.getWorldQuaternion(new T.Quaternion()).invert();
  const motion=this.motion={
   start:mesh.worldToLocal(standing.root.getWorldPosition(new V())),
   angle:basis.multiply(standing.root.getWorldQuaternion(new T.Quaternion())),
   goal:seated.root.quaternion.clone(),bones:[],
   down:seated.bones.hips.position.clone(),up:standing.bones.hips.position.clone()
  };
  for(const [name,bone] of Object.entries(seated.bones)){
   if(!standing.bones[name])continue;
   motion.bones.push([bone,standing.bones[name].quaternion.clone(),bone.quaternion.clone()])
  }
  StreetLife.hide(p);p.aboard=true;
  this.state=enter?'enter':'exit';this.timer=0;
  this.shift(enter?0:1)
 },
 shift(t){
  const a=this.seat.person,b=this.motion,fit=Footwork.smooth;
  this.seat.belt.mesh.visible=false;
  const f=fit(t),k=fit((t-.17)/.765);
  a.root.position.copy(b.start).multiplyScalar(1-k);
  a.root.position.y-=Math.sin(PI*t)*.087;
  a.root.quaternion.copy(b.angle).slerp(b.goal,fit((t-.333)*1.56));
  a.root.scale.setScalar(lerp(1,.96,f));
  a.bones.hips.position.copy(b.up).lerp(b.down,k);
  for(const [bone,first,last] of b.bones){
   const leg=/^(calf|thigh|foot)/.test(bone.name);
   const ratio=leg?fit((t-(bone.name.endsWith('_R')?.196:.061))*1.29):f;
   bone.quaternion.copy(first).slerp(last,ratio)
  }
  const arch=Math.sin(PI*t);
  a.bones.chest.rotateX(.255*arch);
  a.bones.neck.rotateX(.27*arch);
  a.bones.head.rotateY(-.237*arch);
  a.root.updateMatrixWorld(true)
 },
 onFoot(){
  const p=this.who;
  this.releaseSeat();p.aboard=false;p.pace=0;p.wait=false;
  this.state='follow';this.timer=0;this.trace=[];
  document.body.classList.remove('boarding')
 },
 advance(p,target,speed,dt,guard=false){
  const dx=target.x-p.x,dz=target.z-p.z,d=Math.hypot(dx,dz);
  if(d<.104||dt<=0){p.pace=0;return d<.104}
  const step=Math.min(d,dt*speed),h=Math.atan2(dx,-dz);
  const move=(u,v)=>{
   const x=p.x+u,z=p.z+v;
   const at=pedestrianY(x,z,true,p.y+1.78);
   if(at===null||Math.abs(p.y-at)>.663)return false;
   if(guard){
    const car=Journey.car;
    if(car&&Math.abs(Journey.display.bodyY-at)<1.63){
     const box=StreetLife.carBounds(car,x,z,car.h);
     if(Math.abs(box.lat)<car.spec.w+.165&&Math.abs(box.fwd)<car.spec.end+.14)return false
    }
    if(solidHeight(x,z,at+1.78)>at+.425||Venues.contact(x,z,at+1.78)||RoadFleet.blocked(x,z))return false
   }
   p.x=x;p.z=z;p.y=at+.018;p.h=Math.atan2(u,-v);p.pace=Math.hypot(u,v)/dt;
   return true
  };
  const x=step*dx/d,z=step*dz/d;
  if(move(x,z))return d-step<.105;
  for(let a of [-.48,.48,-.883,.883,-1.213,1.213])if(move(Math.sin(h+a)*step,-Math.cos(h+a)*step))return false;
  p.pace=0;return false
 },
 join(dt){
  const p=this.who,car=Journey.car,d=Journey.display;
  if(!car||!d)return;
  this.timer+=dt;
  if(this.state==='approach'){
   if(this.advance(p,this.targets[0],2.24,dt,false))this.targets.shift();
   if(this.timer>10.8){this.sit();return}
   if(!this.targets.length){
    this.timer=0;this.state='door';p.h=car.h+1.45;p.pace=0;d.doorSide=1;Journey.door=1.618
   }
  }else if(this.state==='door'){
   p.h=car.h+1.45;
   if(this.timer>.409)this.transition(true)
  }else if(this.state==='enter'||this.state==='exit'){
   const enter=this.state==='enter';
   const t=clamp((this.timer-(enter?0:.247))/.964,0,1);
   this.shift(enter?t:1-t);
   if(t>=1){
    if(enter){
     this.sit();Journey.door=.114;this.say('坐好了。想看风景的话，按 K 就能沿导航巡航。')
    }else{
     this.onFoot();Journey.door=.08;
     this.say('我们一起走。你带路吧。')
    }
   }
  }
 },
 follow(dt){
  const p=this.who,q=camera.position,r=Venues.current;
  if(!walking||Venues.seat||Hoops.active||Aquatics.active||p.inTalk){p.pace=0;return}
  const here={x:q.x,y:q.y-1.78,z:q.z};
  const back=this.trace.at(-1),gap=back?Math.hypot(back.x-here.x,back.z-here.z):0;
  if(!back||gap>.32){
   const angle=back?Math.atan2(here.x-back.x,back.z-here.z):yaw;
   // Share a path in single file at doors. On open walks follow on the left,
   // outside the shoulder camera. Recheck at the moment of movement below.
   const offset=(u)=>({x:here.x+u*Math.cos(angle),y:here.y,z:here.z+u*Math.sin(angle)});
   const free=(t)=>{
    const y=pedestrianY(t.x,t.z,true,here.y+1.78);
    return y!==null&&Math.abs(y-here.y)<.087&&solidHeight(t.x,t.z,y+1.75)<y+.25&&
     !Venues.contact(t.x,t.z,y+1.78)&&!StreetLife.blocked(t.x,t.z,y+1.78)
   };
   const wide=!back||gap>2.13?false:free(offset(-.51))&&free(offset(-1.02));
   this.sideOffset=wide?Math.max(-.967,(this.sideOffset||0)-.174):0;
   here.side=offset(this.sideOffset);this.trace.push(here)
  }
  if(this.trace.length>192)this.trace.shift();
  let target=this.trace[0],d=Math.hypot(q.x-p.x,q.z-p.z);
  // Rejoin after a fast travel, without leaving an NPC stuck on another floor.
  if(gap>5.9||d>41||this.still>5.73&&d>7.5){
   let spot=this.trace.slice(-14,-3).find(t=>Math.hypot(q.x-t.x,q.z-t.z)>1.57&&Math.hypot(q.x-t.x,q.z-t.z)<8);
   for(const a of [0,1,-1,1.57,-1.57,2.27,-2.27,PI]){
    if(spot)break;
    const x=q.x-1.78*Math.sin(yaw+a),z=q.z+1.78*Math.cos(yaw+a);
    const y=pedestrianY(x,z,true,q.y);
    if(y!==null&&Math.abs(y-here.y)<.447&&solidHeight(x,z,y+1.78)<y+.35&&!StreetLife.blocked(x,z,q.y))spot={x,y,z}
   }
   if(spot){p.x=spot.x;p.y=spot.y+.017;p.z=spot.z}
   this.trace=[here];this.still=0;
   target=here;d=Math.hypot(q.x-p.x,q.z-p.z)
  }
  p.indoor=Venues.rooms.some(room=>room.contains(Venues.local(room.site,{x:p.x,y:p.y+1.54,z:p.z})));
  if(d<1.464&&Math.abs(p.y-here.y)<1.1&&this.trace.length<9){
   p.pace=0;p.h=Math.atan2(q.x-p.x,p.z-q.z);
   if(this.trace.length>3)this.trace.shift();
   return
  }
  const speed=d>7.6?6.26:d>4.41?3.46:Math.min(2.48,.76+Math.max(0,d-.845)*.918);
  if(this.still>.294)target.side=null;
  const point=target.side||target;
  const passed=this.advance(p,point,speed,dt,true);
  if((passed||p.pace<.01&&this.still>.53&&Math.hypot(p.x-target.x,p.z-target.z)<1.26)&&this.trace.length>1)this.trace.shift();
  this.still=p.pace<.27?(this.still||0)+dt:0;
  if(p.lift)return;
  if(r&&r===Venues.library){
   if(LibraryGame.card.task==='done')this.once('thank','归还成功。谢谢你载我过来！下次去泳馆拍拱顶吧。');
   else this.once('return','借还机在大厅两边，靠近后按 X 就可以还书。')
  }else if(r&&r===Venues.pool){
   this.once('swim','我想去二楼看看。站在玻璃边，十条泳道都能拍进去。')
  }
 },
 seated(dt){
  const seat=this.seat,b=Journey.car;
  if(!seat)return;
  this.timer+=dt;
  seat.car=b.visual();seat.update(dt,Journey.cam===1,Journey.aim);
  seat.person.elapsed+=dt;Expressions.frame(seat.person,this.who,dt,true);
  const nod=.047*Math.sin(this.timer*1.82);
  const turn=this.who.inTalk?.923:this.duration>0?.513:.176*Math.sin(this.timer*.483);
  this.look=Motor.blend(this.look||0,turn,3.15,dt);
  Posture.swivel(seat.person,this.look+nod,b.roll*.34+nod*.44);
  seat.person.bones.head.rotateX(.021*Math.sin(this.timer*1.261)+.034*Math.cos(this.timer*1.195));
  if(this.timer<6||this.duration>0||which)return;
  if(this.who.lift){Lifts.comment();return}
  if(this.field||D.k!=='seu'){FieldNotes.comment();return}
  const lib=Journey.objective?.name==='图书馆北门';
  if(lib&&Journey.turn?.left<32)this.once('arrive','到了。F / Enter 下车，穿过北门，沿绿色指引进大厅。');
  else if(lib&&Journey.turn?.left<470)this.once('park','北边的车道离图书馆有一小段路。停好车我们一起走。');
  else if(b.mileage>185&&b.mileage<460)this.once('photos','相机里还缺一张泳馆全景。下次一起去拍吧。');
  else if(b.mileage>45&&b.mileage<157)this.once('plan','右边那排红色拱顶就是游泳馆，晚上会亮灯。');
  else if(b.mileage>15&&b.mileage<42)this.once('lens','按 C 可以坐进驾驶位，拖动鼠标就能向两边看。')
 },
 frame(dt){
  if(!this.active)return;
  const p=this.who,d=Journey.display;
  if(!StreetLife.active||!p){this.reset();return}
  if(Lifts.alighting){Lifts.dismount(dt);return}
  if(this.duration>0){
   this.duration=Math.max(0,this.duration-dt);
   if($('aside'))$('aside').hidden=!this.duration||!!which||mapOpen
  }
  if(Journey.driving){
   if(this.display!==d||this.state==='follow'||this.state==='exit'){
    if(this.state==='exit'){this.releaseSeat();this.sit()}
    else if(this.seat&&this.display!==d)this.rendezvous();
    else {p.aboard=false;this.rendezvous()}
   }
   if(this.state==='ride')this.seated(dt);
   else this.join(dt)
  }else if(!walking){
   if(this.seat)this.kerb(p);
   this.reset()
  }else if(this.state==='ride'){
   this.state='exit';this.timer=0;Journey.door=1.521;
   d.doorSide=1;this.transition(false)
  }else if(this.state==='exit')this.join(dt);
  else{
   if(this.state!=='follow'){
    if(this.seat)this.kerb(p);this.onFoot()
   }
   this.follow(dt)
  }
 }
};
