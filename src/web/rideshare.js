'use strict';
// Four short stories connect the east gate and three stops. Starting a trip is
// optional. All characters, dialogue and records belong to the offline game.
window.Lifts={
 stops:[
  {name:'东门',road:'南工路',x:834.04,z:-6.14,h:-1.62,nameTag:'纪遥',job:'女篮队员',model:'hiker',face:'maya',color:0x324689,
   invite:'我有点紧张，今天第一次打首发。能顺路带我去体育馆吗？在环岛西边放我下车就行。',
   story:'小时候我爸在篮圈上系了根红绳，碰到它就算长高了一点。今年我能摸到篮板了。',
   tip:'前面就到环岛了，绕到体育馆那一侧就好。停稳后按 X。',
   farewell:'我去热身啦！有空来主馆，一起练罚球。'},
  {name:'体育馆',road:'东门环岛',x:709.08,z:3.8,h:-3.02,nameTag:'路远',job:'篮球社摄影',model:'walker',face:'jay',color:0x88432e,
   invite:'帮球队拍了一上午照片，肚子都在响了。你往梅园食堂走吗？',
   story:'刚拍到纪遥投篮的瞬间。球还在半空，她的队友都已经跳起来了。',
   tip:'我从旁边的东门进去。想吃热乎的就跟我去一楼，师傅还在窗口。',
   farewell:'谢啦！我给大伙儿先占张长桌去。'},
  {name:'梅园食堂',road:'东侧路口',x:582.48,z:337.421,h:-3.19,nameTag:'顾苒',job:'校刊编辑',model:'hiker',face:'ye',color:0x863450,
   invite:'师傅给我讲了好多梅园的老故事。我约了人在图书馆一起整理录音，能送我到北边的路口吗？',
   story:'我们准备出一期关于校园声音的校刊。食堂打饭的勺子碰到铁盘，一听就知道到饭点了。',
   tip:'过了前面的路口就快到了。我从三江东路往南走去图书馆。',
   farewell:'谢谢。今天这段车程，我也想写进校刊里。'},
  {name:'图书馆北',road:'三江东路',x:-143.9,z:-202.8,h:-4.72,nameTag:'江老师',job:'校友志愿者',model:'walker',face:'shen',color:0x3e695c,
   invite:'讲座结束了，我还得去东门接两个老同学。方便捎我一程吗？',
   story:'上次我们三个人坐在一辆车里，还是毕业那天。车后排塞满了从宿舍打包的书。',
   tip:'东门那边树多，在门内停就行。我能看见他们了。',
   farewell:'你也来拍张合照吧。祝你以后路上总有好朋友。'}
 ],
 active:false,index:0,status:'',rider:null,passengers:[],departing:[],archive:null,last:null,
 get stop(){return this.stops[this.index]},
 get next(){return this.stops[(this.index+1)%4]},
 get onBoard(){return !!(this.rider&&Companion.active&&this.rider===Companion.who)},
 get alighting(){return this.onBoard&&this.status==='exit'},
 get near(){
  if(!this.active||!Journey.car||!Journey.driving)return false;
  const b=Journey.car;
  if(Math.abs(b.v)>.32||Companion.moving||this.status==='exit')return false;
  const goal=this.status==='trip'?this.next:this.stop;
  const to=Journey.objective?.lift&&Journey.route?.dest;
  return Math.hypot(goal.x-b.x,goal.z-b.z)<8.8||
   !!(to&&Math.hypot(to.x-b.x,to.z-b.z)<6.2)
 },
 read(){
  if(this.archive)return;
  this.archive=Array(4).fill(null);
  try{
   const raw=JSON.parse(localStorage.getItem('campus.lifts.1')||'[]');
   for(let j=0;j<4;j++){
    const o=raw?.[j];if(!o)continue;
    const n=k=>Math.max(0,Math.min(100,Math.round(Number(o[k])||0)));
    this.archive[j]={auto:n('auto'),manual:n('manual'),count:clamp(Math.floor(Number(o.count)||0),1,9999)}
   }
  }catch{}
 },
 record(score,auto){
  this.read();
  const key=auto?'auto':'manual';
  const r=this.archive[this.index]||{manual:0,auto:0,count:0};
  r.count++;r[key]=Math.max(score,r[key]);this.archive[this.index]=r;
  try{localStorage.setItem('campus.lifts.1',JSON.stringify(this.archive))}catch{}
 },
 make(stop){
  // Place on a walkable strip beyond the drivable lane. Don't spawn on a
  // tree, parked bike, bollard or car, even if the stop is picked in reverse.
  let place,best=Infinity;
  const {x,z,h}=stop;
  for(const side of [1,-1])for(const w of [5.1,6.45,7.79,4.53,8.53,9.25])for(const f of [3,1.8,4.5,-.7,-2]){
   const X=x+side*w*Math.cos(h)+f*Math.sin(h),Z=z+side*w*Math.sin(h)-f*Math.cos(h);
   if(!validLanding(X,Z)||RoadFleet.blocked(X,Z))continue;
   const y=pedestrianY(X,Z,true);if(y===null||Math.abs(y-height(x,z))>1.21)continue;
   const q=Journey.roads.near(X,Z);
   const score=Math.abs(w-5.15)+Math.abs(f-3)*.63+(side===1?0:5.63)+(q?Math.max(0,q.e.r-q.d+.6)*4.5:0);
   if(score<best){place={x:X,y:y+.043,z:Z,h:Math.atan2(x-X,Z-z)};best=score}
  }
  if(!place)return null;
  const p={...place,id:'lift-'+this.stops.indexOf(stop),name:stop.nameTag,job:stop.job,model:stop.model,face:stop.face,
   step:.43,pose:'look_around',accent:stop.color,lift:stop};
  StreetLife.extras.push(p);this.passengers.push(p);return p
 },
 forget(p){
  if(!p)return;
  if(p.rig)StreetLife.hide(p);
  for(const a of [this.passengers,StreetLife.extras,StreetLife.people]){
   const j=a.indexOf(p);if(j>=0)a.splice(j,1)
  }
 },
 reset(){
  if(this.onBoard)Companion.reset();
  this.active=false;this.rider=null;this.status='';this.resultTime=0;
  for(const p of this.passengers.slice())this.forget(p);
  this.departing.length=0;this.queued=null;this.waiting=null;this.last=null;
  if($('liftTag'))$('liftTag').hidden=true
 },
 cancel(){
  if(this.alighting)return;
  if(Journey.objective?.lift)Journey.abortRoute(true);
  this.reset();closePanel();notice('接送已结束，之前的乘车记录已保留')
 },
 start(j=0){
  if(D.k!=='seu'||!Journey.driving)return;
  if(Journey.display?.isTank){notice('请换用有副驾的车辆再接送乘客');return}
  if(Companion.active||Companion.moving){notice('先和同行的朋友道别，再来接人吧');return}
  this.reset();this.read();this.active=true;this.index=j;this.status='wait';
  this.waiting=this.make(this.stop);this.completed=0;
  if(!this.waiting){this.cancel();notice('站点暂时被占用');return}
  closePanel();Journey.clearInput();this.navigate();
  if(this.near)notice('同学在路边等你　·　按 X 打个招呼')
 },
 navigate(){
  const passenger=this.status==='trip',to=passenger?this.next:this.stop;
  Journey.navigate(passenger?'送到'+to.name:'接'+this.stop.nameTag,to.x,to.z,true);
  Journey.objective.lift=passenger?'ride':'wait';this.marker=null;
  this.straight=0
 },
 accept(){
  if(!this.near||this.status!=='wait'||Companion.active)return;
  this.status='trip';this.rider=this.waiting;this.waiting=null;this.rider.pose='idle';
  this.queued=this.make(this.next);
  this.duration=0;this.score=100;this.distance=0;this.coast=0;this.auto=false;
  this.bump=this.brake=this.sharp=this.fast=this.off=0;
  this.brakeWait=this.swingWait=this.collisionWait=0;
  this.last=null;this.resultTime=0;this.warning='';this.warnTime=0;
  this.navigate();
  Companion.begin(null,this.rider);
  if(!this.onBoard){this.cancel();return}
 },
 action(){
  if(!this.active||!this.near||!Journey.driving)return null;
  if(this.status==='wait'&&this.waiting)return {name:'接上'+this.waiting.name,run:()=>StreetLife.talk(this.waiting)};
  if(this.status==='trip'&&this.onBoard)return {name:'到站 · 请'+this.rider.name+'下车',run:()=>StreetLife.talk(this.rider)};
  return null
 },
 talk(p,say,bye){
  if(!this.active||!p.lift)return;
  const s=this.stop,d=this.next;
  if(this.rider===p){
   if(this.near&&this.status==='trip'){
    say(s.farewell,[['到了，下车吧',()=>this.drop()],['稍等一下',null]]);return
   }
   const opts=[['说说你的故事吧',()=>say(s.story,[['去'+d.name,()=>this.navigate()],bye])],
    ['继续导航去'+d.name,()=>this.navigate()],['看看这趟的评价',()=>this.menu()],['结束接送',()=>this.cancel()],['我们走吧',null]];
   say((this.score<81?'路上慢一点吧。':'')+s.tip,opts);return
  }
  if(p!==this.waiting||this.status!=='wait'){say('我在这儿等车呢。',[bye]);return}
  if(!this.near){say('车就停在'+s.road+'边吧。等你上车，再招呼我一声。',[['标记上车点',()=>this.navigate()],bye]);return}
  const yes=['上车吧，去'+d.name,()=>this.accept()];
  say(s.invite,[yes,['你今天忙什么呢？',()=>say(s.story,[yes,bye])],['稍等一下',null]])
 },
 drop(){
  if(this.status!=='trip'||!this.near||!this.onBoard||!Journey.driving||Companion.state!=='ride')return;
  closePanel();Journey.clearInput();Journey.auto=false;Journey.autoBrake=true;
  this.status='exit';Companion.state='exit';Companion.timer=0;Companion.duration=0;
  if($('aside'))$('aside').hidden=true;
  Journey.door=1.493;Journey.display.doorSide=1;
  Companion.transition(false)
 },
 dismount(dt){
  if(Companion.state==='exit')Companion.join(dt);
  if(Companion.state!=='follow')return;
  const p=this.rider,at=this.next;
  p.lift=null;Companion.reset();p.greeted=true;
  const loc=Journey.car,side=p.unloadSide||1;
  const t=Companion.local(side*6.36,-2.23);
  const to={x:t.x,z:t.z};
  p.h=Math.atan2(loc.x-p.x,p.z-loc.z);
  this.departing.push({p,to,t:0});
  const score=Math.max(1,Math.round(this.score));
  this.record(score,this.auto);
  this.last={score,route:this.stop.name+' → '+at.name,passenger:p.name,seconds:Math.round(this.duration),m:Math.round(this.distance),
   auto:this.auto,brake:this.brake,sharp:this.sharp,bump:this.bump,fast:Math.round(this.fast),off:Math.round(this.off)};
  this.completed++;this.resultTime=7.37;
  this.index=(this.index+1)%this.stops.length;this.rider=null;
  Journey.abortRoute(true);
  this.waiting=this.queued;this.queued=null;
  this.status='wait';
  if(!this.waiting)this.waiting=this.make(this.stop);
  if(this.waiting)this.navigate();
  else this.status='idle';
  Journey.hint=0;
  notice(this.completed%4===0?'已完成四段接送　·　按 J 查看记录':p.name+'已下车　·　平稳度 '+score+' 分')
 },
 frame(dt){
  if(!this.active)return;
  if(!Journey.driving&&!walking){this.reset();return}
  if(this.rider&&!this.onBoard){this.cancel();return}
  if(!this.rider&&Companion.active){this.reset();return}
  if(!which&&!mapOpen){
   this.resultTime=Math.max(0,(this.resultTime||0)-dt);
   for(let i=this.departing.length-1;i>=0;i--){
    const d=this.departing[i],p=d.p;d.t+=dt;
    if(d.t>.13&&!d.waved&&p.rig){p.rig.wave();d.waved=true}
    if(d.t>1.41&&d.t<8&&!d.rest){
     const away=Companion.advance(p,d.to,1.57,dt,true);
     if(away||p.pace<.03){p.pace=0;d.rest=true}
    }else if(d.t>=8)p.pace=0;
    const q=Journey.pos;
    if(d.t>4&&Math.hypot(p.x-q.x,p.z-q.z)>77){
     this.forget(p);this.departing.splice(i,1)
    }
   }
  }
  this.uiClock=(this.uiClock||0)-dt;
  if(this.uiClock<=0){this.uiClock=.106;this.hud()}
 },
 meter(dt,b){
  if(!this.onBoard||Companion.state!=='ride'||this.status!=='trip'||dt<=0)return;
  const v=Math.abs(b.v),ax=b.speedAx*Math.sign(b.v),curve=Math.abs(b.yawRate*b.v);
  this.duration+=dt;this.distance+=dt*v;
  if(Journey.auto&&v>.2)this.auto=true;
  const wait=k=>{this[k]=Math.max(0,this[k]-dt);return !!this[k]};
  const brake=wait('brakeWait'),swing=wait('swingWait'),collision=wait('collisionWait');
  this.warnTime=Math.max(0,this.warnTime-dt);
  const alert=(msg)=>{
   if(this.warnTime||this.near)return;
   this.warnTime=5.5;this.warning=msg;
   if(!Companion.duration)Companion.say(msg,2.94)
  };
  if(b.impact>.19&&!collision){
   this.collisionWait=2.28;this.bump++;this.score-=14;
   alert('前面有东西，先停一下吧。')
  }else if(!brake&&!collision&&ax< -5.1&&v>2.15){
   this.brakeWait=2.45;this.brake++;this.score-=4;
   alert('有点急了，下个路口我们早点收油。')
  }
  if(!swing&&curve>4.23&&v>4.31){
   this.swingWait=2.69;this.sharp++;this.score-=4;
   alert('弯道有点晃，我扶一下。')
  }
  if(v>11.23){
   this.fast+=dt;this.score-=dt*(1.081+Math.min(2,(v-11.23)*.183));
   if(this.fast>1.17)alert('不赶时间，开慢些吧。')
  }
  if(b.rumble>.72&&v>4){
   this.off+=dt;this.score-=dt*.91;
   if(this.off>1.61)alert('刚才好颠，回到柏油路上吧。')
  }
  this.score=clamp(this.score,1,100)
 },
 comment(){
  if(!this.onBoard||this.status!=='trip'||!Journey.driving)return;
  const {turn,objective}=Journey;
  if(!objective?.lift){Companion.once('change','我们还去'+this.next.name+'吗？按 J 能找到接送路线。');return}
  if(turn?.left<9)Companion.once('off','这里就好，停稳了按 X 和我道别。');
  else if(turn?.left<48)Companion.once('near',this.stop.tip);
  else if(this.distance>17)Companion.once('ride',this.stop.story)
 },
 hud(){
  let t=$('liftTag');
  if(!t){
   t=document.createElement('button');t.id='liftTag';t.className='surface';
   t.innerHTML='<span></span><b></b><i></i>';t.onclick=()=>this.menu();
   t.title='查看顺风车记录 (J)';document.querySelector('.hud').append(t)
  }
  if(t.hidden=!this.active||!Journey.driving||!!which||mapOpen)return;
  const wait=this.status==='wait',done=this.resultTime>0&&this.last;
  const top=done?'乘车评价　/　'+(done.auto?'辅助':'手动'):'顺风车　/　'+(this.index+1)+' / 4';
  const bottom=done?done.passenger+'　'+done.score+' 分':wait?'接 '+this.stop.nameTag:this.stop.nameTag+'　'+Math.round(this.score)+' 分';
  if(t.firstChild.textContent!==top)t.firstChild.textContent=top;
  if(t.children[1].textContent!==bottom)t.children[1].textContent=bottom;
  t.style.setProperty('--rating',Math.round(done?done.score:wait?100:this.score)+'%')
 },
 menu(){
  if(!Journey.driving||D.k!=='seu')return;
  if(which==='rides'){closePanel();return}
  if(Journey.display?.isTank){notice('曜石 X7 为单人载具　·　按 I 打开车库');return}
  if(Companion.moving){notice('乘客正在上下车');return}
  this.read();closePanel();Journey.clearInput();
  if(!openPanel('rides','九龙湖顺风车'))return;
  const para=text=>{const p=document.createElement('p');p.className='streetText';p.textContent=text;panel.append(p)};
  if(this.active){
   const wait=this.status==='wait';
   para(wait?this.stop.nameTag+'在'+this.stop.name+'等车。靠近停车点按 X，和同学聊两句。':this.rider.name+'坐在副驾。送到'+this.next.name+'后，停稳按 X 请乘客下车。');
   if(this.near){
    const a=this.action();if(a)button(panel,a.name,()=>{closePanel();a.run()},'row streetActive')
   }else button(panel,wait?'回到上车点':'继续去'+this.next.name,()=>this.navigate(),'row streetActive','恢复接送导航');
   if(!wait)para('当前平稳度 '+Math.round(this.score)+' 分　·　'+Math.round(this.distance)+' 米');
   if(this.last){
    const o=this.last;
    para('上一程　'+o.route+'　'+o.passenger+'　'+o.score+' 分');
    para((o.auto?'辅助':'手动')+'驾驶 '+o.m+' 米，耗时 '+o.seconds+' 秒。急刹 '+o.brake+' 次，急转 '+o.sharp+' 次，碰撞 '+o.bump+' 次，快速行驶 '+o.fast+' 秒，驶离路面 '+o.off+' 秒。')
   }
   button(panel,'结束接送',()=>this.cancel(),'row','保留已经送达的记录')
  }else if(Companion.active){
   para('副驾上已经有同行的朋友了。先停稳按 X 和朋友道别，再来接人吧。')
  }else para('选一位同学，开到上车点。停稳按 X 交谈，按 1 接人。到站后再按 X 和 1 让同学下车。你可以接着跑下一段。');
  para('四位乘客　·　已送达 '+this.archive.filter(Boolean).length+' / 4');
  for(let i=0;i<4;i++){
   const s=this.stops[i],d=this.stops[(i+1)%4],r=this.archive[i];
   const name=s.name+' → '+d.name+'　·　'+s.nameTag;
   const note=r?'手动 '+(r.manual||'—')+'　辅助 '+(r.auto||'—')+'　共 '+r.count+' 趟':s.job+'　·　'+s.road+'上车';
   if(!this.active&&!Companion.active)button(panel,name,()=>this.start(i),'row',note);
   else para(name+'　'+note)
  }
  para('平稳度从 100 分起，急刹、急转、碰撞、长时间超过 40 km/h 或离开路面都会扣分。按 K 辅助巡航的行程单独记录。游戏评分仅供娱乐。')
 }
};
