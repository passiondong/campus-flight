'use strict';
// In-game kerbs and visitor approaches. A building's centre can be on a
// different storey or across a lake from the public entrance.
const WalkUp=(()=>{
 const stops={
  nus:{e4:[-393,-12],yih:[-74,-112]},
  ntu:{heritage:[117,536]},
  xdu:{east:[618,168],tower:[199,-210]},
  nwpu:{library:[151,-265],qizhen:[73,-143]}
 };
 function park(objective,key){
  const at=stops[D.k]?.[key];
  if(at)objective.stop={x:at[0],z:at[1]};
  objective.walkKey=key
 }
 // Waypoints are in game space. Keep sharp turns at real ramp landings
 // and bridge ends. A route may start on a different level from its goal.
 const paths={
  seu:{
   arena:[[700,3.46,'走到广场'],[686.06,3.46],[681,4.95,'绕过旗杆'],[645.77,7.2,'直行上台阶'],[606.76,9.7,'进入主馆']],
   pool:[[667.71,-103.8,'过街'],[655.61,-106.32,'沿步道右转'],[655.36,-112.58,'进入游泳馆']],
   library:[[-143.45,-194.18,'走到桥头'],[-142.83,-183.91,'过桥'],[-142.33,-166],[-143.57,-158.44],[-145.37,-130.69,'朝北门直行'],[-144.6,-119.6,'进入图书馆']]
  },
  xdu:{
   library:[[-100.6,-93.5,'沿路向东'],[-93.64,-90.25],[-61.52,-75.25,'左转进广场'],[-60.68,-79.46],[-53.64,-91.1,'环窗圆厅']],
   east:[[621.51,170.92,'沿步道左转'],[618.19,167.1,'看校名石']],
   tower:[[183.58,-182.55,'沿广场边缘走'],[186.76,-182.23],[187.84,-182.76,'左转到广场'],[190,-186.57],[190,-187.96],[189.48,-188.75],[189.48,-190.65],[194.45,-193.3,'沿看台外侧走'],[194.45,-211],[193.9,-222.3],[187.62,-239.6,'直行到旗台'],[190,-253,'向左看钟塔']]
  },
  nwpu:{
   library:[[211.2,-265.76,'走上长桥'],[202.1,-267.12],[172.41,-268.64,'过桥'],[124.52,-270.5],[109.1,-268.8,'向右转'],[110.2,-290.2,'图书馆门厅']],
   qizhen:[[74.72,-113.12,'沿湖边步道走'],[73.7,-142.9,'启真楼南步道']],
   qixiang:[[-165.7,491.85,'走向湖畔'],[-153,482.4,'右转上步道'],[-149,482.4],[-130.6,483.4],[-121.6,483.7,'亲水平台']]
  },
  nus:{
   yih:[[-77.8,-120.9,'走到连廊'],[-85.9,-121.4],[-99.1,-117,'沿步道左转'],[-109.1,-96.7,'左转上楼'],[-104.07,-84.46],[-99.3,-74.3,'上到平台'],[-98,-72.91],[-93.7,-68.7],[-90.19,-54.76,'向前走'],[-84.1,-41.69,'上楼到露台']],
   green:[[-333.8,-840.41,'离开车道'],[-333.8,-833.2],[-323.7,-814.1,'走向林荫道'],[-320.2,-809.8],[-308.08,-803.15,'穿过步道'],[-276.02,-765.51],[-275.66,-764,'大草坪']]
  },
  ntu:{
   falls:[[252.26,521.16,'走到栈道'],[246.8,519.5],[245.5,521.5,'左转上坡'],[244.9,524],[245.1,528.3,'右转上木桥'],[225.4,535.67,'瀑布观景台']],
   hive:[[-17.27,610.08,'沿路向前'],[-27.73,598.93,'从外廊进入'],[-29.12,591.26],[-32.2,585.4,'采光中庭']],
   heritage:[[77.43,581.35,'走到林荫道'],[83.01,577.17],[86.1,574.8,'穿过树林'],[118.7,548.2,'沿镜水广场走'],[122.71,544.91],[129,539.8,'左转上台阶'],[122.8,532.5],[119.2,529.4],[116.81,525.46,'华裔馆门廊']]
  }
 };
 function preview(key){
  return D.k==='nus'&&key==='e4'?EngineeringWalk.fromDrop():paths[D.k]?.[key]
 }
 // The same kerb can be approached in either direction. Test the short
 // links around the four corners of the parked car only on dismount.
 // Do not take a shortcut through the bonnet, a wall, a tree or water.
 function connect(start,first,car){
  const {w,end}=car.spec;
  const length=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
  function clear(a,b){
   let y=a.y;
   const n=Math.ceil(length(a,b)/.215);
   for(let i=1;i<=n;i++){
    const x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n);
    const box=StreetLife.carBounds(car,x,z,car.h);
    if(Math.abs(box.lat)<w+.21&&Math.abs(box.fwd)<end+.2)return false;
    const h=pedestrianY(x,z,true,y+1.78);
    if(h===null||Math.abs(h-y)>.625||solidHeight(x,z,h+1.78)>=h+.42||Promenade.blocked(x,z,h+1.78))return false;
    y=h
   }
   b.y=y;return true
  }
  const goal={x:first[0],z:first[1],label:first[2],cost:Infinity};
  if(clear(start,goal))return [start,goal];
  const queue=[goal];start.cost=0;
  for(let u of [-1,1])for(let v of [-1,1]){
   const [x,z]=car.local(u*(w+.64),v*(end+.74));
   queue.push({x,z,cost:Infinity})
  }
  for(let a=start;a;){
   for(let b of queue){
    const cost=a.cost+length(a,b);
    if(cost>=b.cost||!clear(a,b))continue;
    b.cost=cost;b.via=a
   }
   a=queue.reduce((best,b)=>b.cost<(best?.cost??Infinity)?b:best,null);
   if(a===goal){
    const line=[];
    for(;a;a=a.via)line.push({x:a.x,z:a.z,y:a.y,label:a.label});
    return line.reverse()
   }
   if(a)queue.splice(queue.indexOf(a),1)
  }
 }
 function project(p,route,car){
  // If the front of a longer vehicle covers the first marker, allow
  // entering at the second marker only when that whole link is clear.
  for(let i=0;i<2;i++){
   const pt=route[i],d=Math.hypot(pt[0]-p.x,pt[1]-p.z);
   if(d<.3||d>17)continue;
   const line=connect({x:p.x,z:p.z,y:p.y-1.78},pt,car);
   if(!line)continue;
   for(let [x,z,label] of route.slice(i+1)){
    // Follow the active storey up stairs. Sampling the destination in
    // isolation could pick the road below or the roof overhead.
    const a=line.at(-1),n=Math.ceil(Math.hypot(x-a.x,z-a.z)/1.14);
    let y=a.y;
    for(let j=1;j<=n;j++){
     const u=lerp(a.x,x,j/n),v=lerp(a.z,z,j/n);
     y=pedestrianY(u,v,false,y+1.78)??y;
     if(j===n||Math.abs(y-line.at(-1).y)>.44)line.push({x:u,y,z:v,label:j===n?label:null})
    }
   }
   return line
  }
 }
 const holders=new WeakMap();
 // Optional pace assist. Travel through the ordinary pedestrian collider,
 // including doors and passing traffic. Never advance the cursor through a
 // blocked segment. Losing focus or switching activity releases control.
 let follow=null;
 function eligible(){
  const a=Journey.objective?.course;
  return walking&&!Journey.driving&&!tour&&!travel&&!mapOpen&&!which&&!Venues.seat&&
   !CampusAccess.active&&!Riding.active&&!Venues.lift?.moving&&!CampusLens.active&&
   (a?.approach||a?.cde&&a.stage==='office')?a:null
 }
 function cancel(){
  if(!follow)return;
  follow=null;velocity.set(0,0,0);Journey.navClock=0
 }
 function label(){
  const a=eligible();
  if(!a||a.length-a.progress<1.3&&!follow)return '';
  return streetTouch.matches?(follow?'点此停步':'点此跟走'):(follow?'K 停步':'K 跟走')
 }
 function toggle(){
  if(follow){cancel();notice('已停步');return}
  const a=eligible();if(!a)return;
  const p=camera.position,[off,at]=a.nearest(p),q=a.here(at);
  if(off>1.62||Math.abs(p.y-q.y-1.78)>.85){
   notice('请先走近青色箭头');return
  }
  if(a.length-at<.16)return;
  follow={a,at,speed:0,blocked:0,heading:yaw,look:0};
  Journey.navClock=0;manual();
  notice(streetTouch.matches?'沿路线跟走　·　拖动摇杆可接管':'沿路线跟走　·　WASD 接管，K 停步')
 }
 function step(dt,manualInput){
  if(!follow)return false;
  const f=follow,a=f.a;
  if(manualInput||a!==eligible()){cancel();return false}
  if(dt<=0)return true;
  const p=camera.position,q=a.here(f.at),left=a.length-f.at;
  const far=a.here(f.at+1.4),bend=clamp(q.u*far.u+q.v*far.v,0,1);
  const speed=Math.min(Venues.current?1.69:campusWalkPace?1.44:2.54,
   Math.sqrt(Math.max(.1,left*5.6)),1.36+1.19*bend);
  f.speed=Motor.blend(f.speed,speed,6,dt);
  const max=f.speed*dt;
  const off=Math.hypot(q.x-p.x,q.z-p.z);
  const to=Math.min(a.length,f.at+Math.max(0,max-off));
  const target=a.here(to),dx=target.x-p.x,dz=target.z-p.z;
  const t=Math.min(1,max/Math.max(1e-6,Math.hypot(dx,dz)));
  const x=p.x,z=p.z;
  collide(p,new V(dx*t,0,dz*t));
  const travelled=Math.hypot(p.x-x,p.z-z);
  velocity.set((p.x-x)/dt,0,(p.z-z)/dt);
  walkPhase+=travelled*2.8;
  if(Math.hypot(p.x-target.x,p.z-target.z)<.007)f.at=to;
  f.blocked=travelled<max*.2?f.blocked+dt:0;
  if(f.blocked>2.2){cancel();notice('前方有障碍　·　请绕行后继续跟走');return true}
  if(a.length-f.at<.012){cancel();return true}
  // Trail the next bend. A free look temporarily overrides the chase yaw.
  if(Math.abs(yaw-f.heading)>.002||drag)f.look=2.1;
  f.look-=dt;
  if(f.look<=0){
   const view=a.here(f.at+1.14),turn=Motor.turn(yaw,Math.atan2(view.x-p.x,p.z-view.z));
   yaw+=clamp(turn*(1-Math.exp(-6.1*dt)),-2.55*dt,2.55*dt)
  }
  f.heading=yaw;return true
 }
 window.addEventListener('blur',cancel);
 function frame(){
  if(follow&&follow.a!==eligible())cancel();
  holders.get(world)?.cde?.draw()
 }
 function begin(){
  const goal=Journey.objective,key=goal?.walkKey;
  if(!key||!walking||!Journey.car)return false;
  const route=preview(key);
  if(!route)return false;
  const p=camera.position,points=project(p,route,Journey.car);
  if(!points)return false;
  if(!holders.has(world))holders.set(world,{});
  const e4=D.k==='nus'&&key==='e4';
  const name=e4?'E4 电梯 · 选 7 层':goal.name;
  const course=EngineeringWalk.approach(holders.get(world),{name,e4,points,spacing:e4?1.24:1.63});
  const {x,y,z}=course.goal;
  Journey.objective={...goal,name,driveGoal:goal,x,y:y+1.53,z,inside:'approach',course};
  if(D.k==='seu'&&key==='library')Journey.objective.after='kiosk';
  yaw=Math.atan2(points[1].x-p.x,p.z-points[1].z);pitch=-.155;
  // A rapid change of seats may precede the first venue tick.
  Venues.step(0);
  Journey.lastArrival=null;Journey.updateRoute();drawMap();
  notice('沿青色箭头步行　·　'+name);
  return true
 }
 return {park,begin,frame,preview,label,toggle,step,cancel}
})();
