'use strict';
// In-world route guidance. Route endpoints store an independent walk-up destination,
// so a road trip can end at the kerb without putting a car in the building.
Object.assign(Journey,{
 hints(){
  return D.k==='seu'?[
   ['图书馆北门',-145,-128,'三江东路下车，步行去一楼'],
   ['图书馆南门',-138,-10,'沿南广场步行到二楼服务台'],
   ['九龙湖游泳馆',664,-86,'南工北路 · 馆前步道'],
   ['九龙湖体育馆',709.08,3.8,'东门环岛下车 · 进主馆投篮'],
   ['梅园食堂',582.48,337.421,'东门下车 · 百变厨房和楼上自选餐厅'],
   ['东门环岛',816,-4,'南工路 · 体育馆东侧'],
   ['南门',-115,616,'中央大道南段'],
   ['人文社科综合楼',-393,-357,'湖边的空中连廊'],
   ['橘园食堂',-644.228,447.642,'东侧下车 · 沿弧廊进入两层餐厅'],
   ['江宁无线谷',96,1926,'东大南侧 · 秣周东路 9 号 · 南广场'],
   ['悠湖公园',550,1968,'无线谷东侧 · 沿湖步道'],
   ['西门内侧',-816,97,'南工路西端 · 沿步道到门楼'],
   ['北门人行廊',243.51,-728.178,'门卫室旁 · 行人通道'],
   ['桃园看台',775.58,-357.41,'田径场西侧 · 步行上看台'],
   ['梅园跑道',788.361,400.299,'田径场 · 西侧直道'],
   ['橘园跑道',-554.446,678.939,'田径场 · 西侧直道'],
   ['钟山书院',-719.79,-288.384,'由南侧步行过门厅'],
   ['至善亭',-161.493,-361.666,'南侧台阶旁'],
   ['西区花园',-142,1734.261,'无线谷 · 柱廊与交错步道']
  ]:[]
 },
 choices(){
  if(!openPanel('roadNav',this.driving?'行车导航':'步行目的地'))return;
  button(panel,'校园采风册 (Z)',()=>FieldNotes.album(),'row streetActive',FieldNotes.count+' / 3 · 和'+FieldNotes.students[D.k][0]+'一起采风');
  if(D.k==='nus'&&walking&&Venues.engineering)button(panel,'E4 · 七层办公室',()=>E4Visit.inspect(),'row streetActive','工程四号楼 · 电梯、楼梯、E4-07-06');
  if(D.k==='nus'&&walking&&Venues.engineering){
   button(panel,'E4 → 中文图书馆',()=>WalkIn.go('librarywalk'),'row','穿过 E5，走天桥，沿楼梯进入中文馆。');
   button(panel,'中文图书馆 → E4',()=>WalkIn.go('e4return'),'row','从图书馆门口出发，过天桥到 E4 电梯。');
  }
  if(D.k==='nus'&&walking&&Venues.engineering)button(panel,'工程区导览 · 从 E2 到 E4',()=>WalkIn.go('cdetour'),'row','从连桥出发，沿地面箭头到 E4-07-06。');
  if(D.k==='seu'&&this.driving)button(panel,'九龙湖顺风车 (J)',()=>Lifts.menu(),'row streetActive','接送四位同学 · 查看乘车评价');
  if(D.k==='seu'&&walking){
   if(Venues.current===Venues.pool)button(panel,'游泳馆 · 楼层导览',()=>Aquatics.info(),'row streetActive','第五泳道、教练、看台和出口');
   if(Venues.current===Venues.arena)button(panel,'体育馆 · 馆内导览',()=>Hoops.info(),'row streetActive','十球训练、教练、场边座席和出口');
   if(Venues.current instanceof JuYuanHall)button(panel,'橘园食堂 · 楼层导览',()=>Venues.current?.info?.(),'row streetActive','两层餐厅、楼梯、窗口、座位和回收台');
   if(Venues.current===Venues.canteen)button(panel,'梅园食堂 · 楼层导览',()=>Mealtime.info(),'row streetActive','点餐、入座、回收餐具和出口');
   if(Venues.current===Venues.library)button(panel,'图书馆 · 楼层导览',()=>LibraryGame.info(),'row streetActive','自习、借还、服务台和出口');
   button(panel,'我的借阅卡',()=>LibraryGame.pocket(),'row','借阅记录与校园故事')
  }
  if(this.objective){
   const to=this.objective;
   panel.insertAdjacentHTML('beforeend','<p class="streetTag">目的地</p>');
   button(panel,to.name,()=>{closePanel();if(!mapOpen)toggleMap()},'row streetActive','在地图上查看');
   if(this.driving)button(panel,this.auto?'接管驾驶':streetTouch.matches?'辅助巡航':'辅助巡航 (K)',()=>{closePanel();this.toggleAuto()},'row',this.auto?'恢复手动驾驶':'按路线低速行驶，遇障碍会停车');
   button(panel,'结束导航',()=>{this.abortRoute();closePanel()},'row')
  }
  button(panel,'在地图上选点',()=>{
   closePanel();this.pickGoal=true;if(!mapOpen)toggleMap()
  },'row','选择地标或点一下地图上的空白处');
  if(walking&&this.car)button(panel,'停车位置',()=>this.navigate('停车位置',this.car.x,this.car.z),'row');
  if(this.hints().length)panel.insertAdjacentHTML('beforeend','<p>推荐地点</p>');
  for(const [name,x,z,note] of this.hints())button(panel,name,()=>this.navigate(name,x,z),'row',note);
  panel.insertAdjacentHTML('beforeend','<p>校内地标</p>');
  for(const [name,x,z] of school.poi)button(panel,name,()=>this.navigate(name,x,z),'row',Math.round(Math.hypot(this.pos.x-x,this.pos.z-z))+' m · 直线距离')
 },
 navigate(name,x,z,silent=false){
  if(mapOpen)toggleMap();closePanel();hideInfo();this.auto=false;
  this.objective={name,x,z};
  if(D.k==='seu'&&name==='橘园食堂')this.objective={name,x:-644.228,z:447.642};
  if(D.k==='seu'&&name==='梅园食堂'&&Venues.canteen){
   const r=Venues.canteen,q=Venues.local(r.site,this.pos);
   const east=this.driving||q.x>19.19;
   const p=east?r.v(34.269,.18,13.661):r.v(0,.18,16.07);
   this.objective={name,x:p.x,z:p.z,stop:{x:582.48,z:337.421},mealGoal:'counter'}
  }
  if(D.k==='seu'&&name==='九龙湖体育馆'&&Venues.arena){
   const r=Venues.arena,p=Venues.local(r.site,this.pos);
   const dir=this.driving||p.x>=0?1:-1;
   const target=r.v(81.34*dir,.14,0);
   this.objective={name,x:target.x,z:target.z,stop:{x:709.08,z:3.8},courtGoal:'throws',dir,stage:0}
  }
  if(D.k==='seu'&&name==='九龙湖游泳馆'&&Venues.pool){
   const p=Venues.pool.v(natSouth,.42,18.23);this.objective={name,x:p.x,z:p.z,stop:{x,z},poolGoal:'lane'}
  }
  if(D.k==='seu'&&Math.hypot(x+145,z+128)<6)this.objective.stop={x:-143.9,z:-202.8};
  if(D.k==='seu'&&Math.hypot(x+138,z+10)<8)this.objective.stop={x:120,z:64};
  if(this.driving){
   const key=CampusRides[D.k]?.find(([id,short,long])=>(long||short)===name)?.[0];
   if(key)WalkUp.park(this.objective,key)
  }
  this.routeTime=0;this.route=null;
  this.lastArrival=null;
  this.updateRoute(true);drawMap();
  if(!silent)notice('导航至 '+name+(this.driving?streetTouch.matches?'　·　点「巡航」出发':'　·　K 辅助巡航':''))
 },
 abortRoute(silent=false){
  WalkUp.cancel();
  this.objective=null;this.turn=null;this.route=null;this.auto=false;this.pickGoal=false;
  this.track=null;
  $('nextTurn').hidden=$('navPin').hidden=true;
  if(!silent){drawMap();notice('已结束导航')}
 },
 routeGuide(){
  const p=this.pos,obj=this.objective,now=performance.now();
  const d=Math.hypot(p.x-obj.x,p.z-obj.z);
  if(!this.driving&&obj.course)return obj.course.guide(p);
  if(!this.driving)return {distance:d,az:Math.atan2(obj.x-p.x,p.z-obj.z),to:obj,label:'步行 · 直线距离',left:d};
  if(!this.route||this.routeTime===0){
   this.route=this.roads.route(p,obj.stop||obj);this.routeTime=now+1700;
   if(obj.field&&this.route?.dest){obj.stop={x:obj.field.x,z:obj.field.z};obj.x=this.route.dest.x;obj.z=this.route.dest.z}
  }
  const r=this.route;
  if(!r)return {distance:d,az:Math.atan2(obj.x-p.x,p.z-obj.z),to:obj,label:'附近道路',left:d};
  let t=0,dist=Infinity;
  for(const e of r.edges){
   const u=p.x-e.x,v=p.z-e.z;
   const a=clamp(e.c*u+e.s*v,0,e.l),b=(u-a*e.c)**2+(v-a*e.s)**2;
   if(b<dist){dist=b;t=e.t+a}
  }
  if(dist>9**2&&now>=this.routeTime)this.routeTime=0;
  r.progress=t;
  const remaining=r.length-t;
  if(dist>8**2||remaining<10||!r.edges.length){
   const to=r.dest,near=Math.hypot(to.x-p.x,to.z-p.z);
   return {distance:near,az:Math.atan2(to.x-p.x,p.z-to.z),to,label:remaining<10?'停车后步行':'驶向道路',left:near,progress:t}
  }
  let guiding=r.edges.at(-1),facing=null,inDist=remaining;
  const address=r.edges.find(v=>v.t+v.l>t);
  const bearing=e=>Math.atan2(e.c,-e.s);
  for(let i=1;i<r.edges.length;i++){
   const a=r.edges[i-1],b=r.edges[i];
   if(b.t<t+2)continue;
   let future=b;
   for(let j=i+1;j<r.edges.length&&r.edges[j].t-b.t<5.3;j++)future=r.edges[j];
   const diff=Motor.turn(bearing(a),bearing(future));
   if(Math.abs(diff)>.62||b.name!==a.name&&Math.abs(diff)>.28){
    guiding=future;facing=diff;inDist=b.t-t;break
   }
  }
  const A=r.at(clamp(t+Math.max(17,Math.abs(p.v)*2.5),0,r.length));
  let az=Math.atan2(A[0]-p.x,p.z-A[1]);
  let label='直行',distance=inDist;
  if(Math.abs(Motor.turn(p.h,az))>2.36){label='掉头';distance=0}
  else if(facing!==null&&inDist<115)label=facing>0?'右转':'左转';
  const target=facing!==null&&inDist<115?guiding.name:address?.name;
  const signal=facing!==null&&inDist<clamp(7+Math.abs(p.v)*2.46,12,31)?Math.sign(facing):0;
  const icon=label==='掉头'?'uTurn':label==='左转'?'leftTurn':label==='右转'?'rightTurn':null;
  return {distance,az,signal,icon,to:r.dest,label:label+' · '+(target||'校内道路'),left:remaining,progress:t}
 },
 updateRoute(){
  if(!this.objective)return;
  const goal=this.objective;
  if(!this.driving&&goal.courtGoal&&Venues.arena){
   if(Venues.current===Venues.arena){Hoops.guide(goal.courtGoal);return}
   const p=Venues.local(Venues.arena.site,camera.position);
   if(!goal.stage&&p.x*goal.dir<84.17&&Math.abs(p.z)<6.37){
    const q=Venues.arena.v(goal.dir*42.25,6.55,0);
    Object.assign(goal,{stage:1,x:q.x,z:q.z,y:q.y+1.53,name:'主馆 · '+(goal.dir===1?'东门':'西门')});
    this.lastArrival=null
   }
  }
  const guide=this.turn=this.routeGuide();
  const to=this.objective,driving=this.driving;
  const arrive=guide.left<(driving?(this.auto?3.35:7.4):to.field?31:to.inside?1.35:3.55);
  const label=arrive?(driving?'靠边停车':'已到达'):guide.distance<1?guide.label:Math.round(guide.distance)+' m　'+guide.label;
  writeDial('turnName',label);
  const extra=arrive&&driving?(to.lift?' · X '+(to.lift==='wait'?'接人':'送达'):streetTouch.matches?' · 点下车':' · F / Enter 下车'):arrive&&to.field?' · X 航拍':to.inside?'':' · '+Math.round(guide.left)+' m';
  const follow=driving?'':WalkUp.label();
  writeDial('turnSub',follow?(to.name.length>9?Math.round(guide.left)+' m':to.name)+' · '+follow:to.name+extra);
  // The preview arrow and the written instruction describe the same bend.
  // On foot, keep the continuous bearing to the destination instead.
  const arrow=$('turnIcon'),icon=arrive?(driving?'park':'check'):guide.icon||'north';
  if(arrow.dataset.shape!==icon){
   arrow.dataset.shape=icon;
   arrow.innerHTML=streetIcon(icon,27)
  }
  if(icon==='north')arrow.firstChild.style.transform='rotate('+(guide.az-(driving?this.car.h:yaw))+'rad)';
  hudHidden($('nextTurn'),false);
  if(arrive&&this.lastArrival!==(driving?'car':'walk')){
   this.lastArrival=driving?'car':'walk';
   if(this.auto){this.auto=false;this.autoBrake=true}
   notice((driving?(to.lift?'停稳后按 X 交谈':streetTouch.matches?'到达停车点，点「下车」步行':'到达停车点，按 F / Enter 下车'):'已到达')+' · '+to.name)
  }
  if(!driving&&to.mealGoal&&Venues.current===Venues.canteen){Mealtime.guide(to.mealGoal);return}
  if(!driving&&to.poolGoal&&Venues.current===Venues.pool){Aquatics.guide(to.poolGoal);return}
  if(!driving&&D.k==='seu'&&to.after&&Venues.current===Venues.library){
   LibraryGame.go(to.after);return
  }
  const place=driving?guide.to:to;
  const show=!to.inside&&guide.left<340&&!mapOpen&&!which;
  const tag=$('navPin');
  if(show){
   const v=new V(place.x,place.y??height(place.x,place.z)+3.65,place.z).project(Avatar.camera);
   const x=innerWidth*(1+v.x)*.5,y=innerHeight*(1-v.y)*.5;
   if(v.z<1&&v.z>0&&x>95&&x<innerWidth-95&&y>116&&y<innerHeight-94){
    const value=(driving?'停车点':to.name)+' · '+Math.round(guide.left)+' m';
    if(tag.firstChild.textContent!==value)tag.firstChild.textContent=value;
    tag.style.left=x+'px';tag.style.top=y+'px';hudHidden(tag,false);return
   }
  }
  hudHidden(tag,true)
 },
 drawRoadMap(c,w,h,x,z,s){
  if(!(walking||this.driving)||sketch.editing)return;
  const p=this.pos;
  c.save();c.translate(w/2,h/2);
  const point=(px,pz)=>[(px-x)*s,(pz-z)*s];
  if(this.objective){
   const dest=this.objective;
   const pts=!this.driving&&dest.course?.line2?dest.course.line2(p):this.driving&&this.route?[[p.x,p.z],...this.route.points.slice(Math.max(0,this.route.edges.findIndex(e=>e.t+e.l>(this.route.progress||0))+1))]:[[p.x,p.z],[dest.x,dest.z]];
   c.save();c.lineCap=c.lineJoin='round';
   if(!this.driving)c.setLineDash([4,5]);
   const line=pts.map(v=>point(...v));
   road(c,line,7,'#063653d9');road(c,line,4,'#3df5d2');c.restore();
   const [u,v]=point(dest.x,dest.z);
   if(this.driving&&this.route){
    c.save();c.setLineDash([4,4]);
    road(c,[point(this.route.dest.x,this.route.dest.z),[u,v]],2.3,'#2c878c');c.restore()
   }
   c.beginPath();c.arc(u,v,6.6,0,tau);c.fillStyle='#062d34';c.fill();c.strokeStyle='#fff';c.lineWidth=1.8;c.stroke();
   c.beginPath();c.arc(u,v,3.7,0,tau);c.fillStyle='#ffa962';c.fill()
  }
  if(!this.driving&&this.car){
   const [u,v]=point(this.car.x,this.car.z);
   c.save();c.translate(u,v);
   c.fillStyle='#125176';c.fillRect(-8,-8,16,16);
   c.font='bold 13px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('P',0,5);c.restore()
  }
  window.StreetLife?.drawMap(c,point,s);
  c.restore()
 },
 startRide(key){
  const stop=CampusRides[D.k]?.find(([id])=>id===key);
  if(!stop||!this.driving||this.car.spec.tracked)return;
  const label=stop[2]||stop[1];
  const goal=this.hints().find(p=>p[0]===label)||school.poi.find(p=>p[0]===label);
  if(!goal){notice('路线暂不可用，可在导航中另选目的地');return}
  this.navigate(label,goal[1],goal[2],true);
  if(!this.route?.edges.length){notice('附近道路暂时不通，已切换为手动驾驶');return}
  this.toggleAuto(true)
 },
 toggleAuto(prepared=false){
  if(!this.driving)return;
  if(this.auto){this.auto=false;notice('已接管驾驶');return}
  if(!this.objective){this.choices();return}
  if(prepared!==true){this.routeTime=0;this.updateRoute()}
  if(!this.route?.edges.length||this.turn.left<3.55){notice('已在停车点附近');return}
  const b=this.car,r=this.route,start=r.edges[0],heading=Motor.turn(b.h,Math.atan2(start.c,-start.s));
  let changed=false;
  if(Math.abs(heading)>1.71){
   if(Math.abs(b.v)>.16){notice(streetTouch.matches?'停车后点「巡航」调头，或手动转向':'停车后按 K 调头，或手动转向导航方向');return}
   const h=Math.atan2(start.c,-start.s);
   if(Math.hypot(start.x-b.x,start.z-b.z)>5.2||this.contact(start.x,start.z,h,b)){
    notice(streetTouch.matches?'暂时无法调头，点「更多」再选「回正」':'车道暂时无法调头，请手动调整或按 R 回正');return
   }
   const m=b.mileage;
   b.setPose(start.x,start.z,h);b.mileage=m;this.head=h;RoadFleet.spawnArea(b);this.updateRoute();changed=true
  }
  this.auto=true;this.autoBrake=false;this.hint=0;
  const tip=streetTouch.matches?'拖动摇杆或点「接管」':'按方向键或 WASD 接管';
  notice((changed?'已调头　·　':'')+(prepared===true?'观光巡航':'辅助巡航')+'　·　'+tip)
 },
 // Build the curvature profile once per route. Consecutive short edges
 // of a round corner contribute to the same lateral acceleration bound.
 cruisePlan(r){
  const corners=[];
  for(let i=1;i<r.edges.length;i++){
   const a=r.edges[i-1],e=r.edges[i],d=Math.abs(Math.atan2(e.c*a.s-e.s*a.c,e.c*a.c+e.s*a.s));
   if(d>.003){
    const list=this.roads.at(this.roads.blockers,e.x,e.z);
    let edge=0;
    if(list)for(const z of list){
     const dx=z.x-e.x,dz=z.z-e.z;
     const dist=dx*dx+dz*dz;
     if(dist<13)edge=Math.max(edge,clamp((3.36+z.r-Math.sqrt(dist))*.91,0,1))
    }
    corners.push({t:e.t,d,edge})
   }
  }
  for(let i=0;i<corners.length;i++){
   const k=corners[i];
   let curve=k.d;
   for(let j=i-1;j>=0&&corners[j].t>k.t-3.4;j--)curve+=corners[j].d;
   for(let j=i+1;j<corners.length&&corners[j].t<k.t+3.4;j++)curve+=corners[j].d;
   k.v2=clamp(15.9/curve,8.7,88)
  }
  return {corners:corners.filter(k=>k.v2<88),accel:0}
 },
 assist(input,dt){
  const b=this.car,r=this.route,g=this.turn;
  if(!r?.edges.length||!g||input.throttle||input.steer||input.hand||key.has('ArrowLeft')||key.has('ArrowRight')){
   this.auto=false;return
  }
  if(b.impact>.12||b.stopReason){this.auto=false;input.hold=true;return}
  const v=Math.abs(b.v),p=b.spec,wet=b.wet;
  const u=r.pilot??=this.cruisePlan(r);
  // The dashboard updates at 60 ms intervals. Travel since the last
  // projection keeps the target moving on faster animation frames.
  if(g!==u.guide){u.guide=g;u.start=b.mileage}
  const t=Math.min(r.length,(g.progress||0)+clamp(b.mileage-u.start,0,1.46));
  const left=Math.max(0,r.length-t);
  // Query only turns in the local braking and acceleration window.
  let lo=0,hi=u.corners.length;
  while(lo<hi){
   const m=(lo+hi)>>1;
   if(u.corners[m].t<t-22)lo=m+1;else hi=m
  }
  let close=0;
  for(let i=lo;i<u.corners.length;i++){
   const k=u.corners[i];if(k.t>t+14)break;
   const d=Math.abs(k.t-t-4.56);if(d<9)close=Math.max(close,k.edge*Math.min(1,(9-d)*.16))
  }
  // Follow a shorter chord near trees, poles and parked vehicles.
  const ahead=Math.min(9.5,3.024+v*.593-close*(.72+v*.045));
  const q=r.at(Math.min(r.length,t+ahead)),trail=p.rear*(.465+.28*close);
  const dx=q[0]-b.x,dz=b.z-q[1],s=Math.sin(b.h),c=Math.cos(b.h),lat=dx*c-dz*s,along=dx*s+dz*c+trail;
  const limit=p.steer/(1+b.v*b.v*.0128);
  const target=Math.atan2(2*(p.front+p.rear)*lat,Math.max(6.76,lat*lat+along*along));
  const angle=u.command??b.steer/limit;
  input.steer=u.command=clamp(angle+clamp(target/limit-angle,-5.1*dt,5.1*dt),-1,1);
  // Work in squared speed. Approach each bend along its deceleration
  // curve and keep its speed limit until the rear has cleared it.
  let wanted=Math.min(81,Math.max(.14,left-2.24)*4);
  for(let i=lo;i<u.corners.length;i++){
   const k=u.corners[i];
   const d=k.t-t;
   if(d< -22)continue;
   if(d>32)break;
   const side=k.v2*(1.-.153*wet);
   wanted=Math.min(wanted,side+Math.max(0,d-4.5)*4.46+Math.max(0,-d-1.25)*5.8)
  }
  wanted=Math.min(Math.sqrt(wanted),9-5.62*Math.abs(input.steer));
  const road=wanted;
  if(window.RoadFleet)wanted=RoadFleet.cruise(b,r,t,wanted);
  // A crossing or cut-in takes precedence over the comfort ramp.
  const emergency=wanted<.04||wanted<road-.1&&v>wanted+.63;
  if(emergency){
   u.accel=-2.55;
   input.throttle=0;input.brake=clamp((v-wanted)*.36,.08,1);
   if(wanted<.03){input.brake=clamp(b.v*.39+.17,.15,1);input.hold=v<.46}
   return
  }
  const desired=clamp((wanted-b.v)*1.6,-3,2.31);
  u.accel+=clamp(desired-u.accel,-6.2*dt,5.3*dt);
  Motor.pedals(b,u.accel,this.display?.pitch||0,input)
 }
});
