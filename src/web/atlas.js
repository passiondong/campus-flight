'use strict';
const atlas={x:0,z:0,s:1,min:.1,max:6,points:new Map(),labels:[],drag:null};
function mapHome(){
 const m=$('map'),p=D.border.flat(2);
 if(D.valley)p.push(...D.valley.outline,[943,2014]);
 const xs=p.map(v=>v[0]),zs=p.map(v=>v[1]);
 let a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...zs),d=Math.max(...zs);
 atlas.x=(a+b)/2;atlas.z=(c+d)/2;
 atlas.min=m.clientWidth/(D.r*2);
 atlas.s=clamp(Math.min(m.clientWidth/(b-a),m.clientHeight/(d-c))*.84,atlas.min,atlas.max);
 atlas.points.clear();atlas.drag=null;
 drawMap()
}
function zoomMap(k,px,pz){
 const w=$('map').clientWidth,h=$('map').clientHeight;
 let x=(px??w/2)-w/2,z=(pz??h/2)-h/2,prev=atlas.s;
 atlas.s=clamp(prev*k,atlas.min,atlas.max);
 atlas.x+=x*(1/prev-1/atlas.s);atlas.z+=z*(1/prev-1/atlas.s);drawMap()
}
function toggleMap(){
 hideMetric();mapOpen=!mapOpen;
 document.body.classList.toggle('streetMap',mapOpen);
 if(!mapOpen)Journey.pickGoal=false;
 $('map').parentElement.classList.toggle('large',mapOpen);
 $('expand').innerHTML=icon(mapOpen?'close':'expand');
 $('expand').title=mapOpen?'收起地图 (M)':'展开地图 (M)';
 $('map').title=mapOpen?'滚轮或双指缩放，拖动地图，点按飞往目的地':'点击地图定位，按 M 展开';
 closePanel();hideInfo();
 if(!mapOpen){sketch.editing=false;updateSketch(false)}
 if(mapOpen)mapHome();else drawMap()
}
function placeMapLabels(c,w,h,x,z,s){
 const occupied=[[0,42,59,128],[w-52,0,w,55],[w-51,h-189,w,h],[0,0,48,51],[0,h-54,w,h]];
 const bar=sketch.editing?132:66;
 occupied.push([w/2-bar,0,w/2+bar,50]);
 let p=camera.position,u=w/2+(p.x-x)*s,v=h/2+(p.z-z)*s;
 occupied.push([u-14,v-14,u+14,v+14]);
 const pts=school.poi.map((item,i)=>({name:item[0],x:(item[1]-x)*s+w*.5,z:(item[2]-z)*s+h*.5,p:item,i}));
 const visible=pts.filter(t=>t.x>4&&t.z>4&&t.x<w-4&&t.z<h-4);
 const font=w<470?11.5:13;
 c.font='600 '+font+'px "Microsoft YaHei", sans-serif';c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';
 const overlap=([l,t,r,b])=>l<5||r>w-5||t<5||b>h-5||occupied.some(([L,T,R,B])=>l<R&&r>L&&t<B&&b>T);
 let drawn=[];
 atlas.labels=[];
 for(let q of visible){
  let width=c.measureText(q.name).width+15,X=q.x,Y=q.z;
  const active=tour&&q.i===tourIndex;
  const candidates=[[0,-21],[0,21],[width*.5+10,0],[-width*.5-10,0],[width*.5+9,-27],[-width*.5-9,-27],[width*.5+9,27],[-width*.5-9,27],[0,-45],[0,45]];
  
  for(let [a,b] of candidates){
   const l=X+a-width/2,t=Y+b-11,r=l+width,B=t+22;
   if(overlap([l-2,t-2,r+2,B+2])||visible.some(k=>k.x>l-3&&k.x<r+3&&k.z>t-3&&k.z<B+3))continue;
   occupied.push([l,t,r,B]);drawn.push({l,t,r,B,X,Y,width,q,active});
   atlas.labels.push({l,t,r,b:B,stop:q.p});break
  }
  atlas.labels.push({l:X-7,t:Y-7,r:X+7,b:Y+7,stop:q.p})
 }
 for(let a of drawn){
  const px=clamp(a.X,a.l+4,a.r-4),py=clamp(a.Y,a.t+3,a.B-3);
  c.strokeStyle='#183b40';c.lineWidth=1.8;c.beginPath();c.moveTo(a.X,a.Y);c.lineTo(px,py);c.stroke()
 }
 for(let q of visible){
  c.fillStyle=q.i===tourIndex&&tour?'#ffdf91':'#6ff6cf';c.strokeStyle='#18363a';c.lineWidth=1.8;
  c.beginPath();c.arc(q.x,q.z,4.1,0,tau);c.fill();c.stroke()
 }
 for(let {l,t,width,q,active} of drawn){
  c.beginPath();c.roundRect(l,t,width,22,7);c.fillStyle=active?'#ffde8d':'#112c33e8';c.fill();
  c.strokeStyle='#f5fff959';c.lineWidth=.8;c.stroke();
  c.fillStyle=active?'#26363b':'#f5fffb';c.fillText(q.name,l+width*.5,t+11)
 }
 streetLabels(c,w,h,x,z,s,occupied)
}
function drawMap(){
 const m=$('map'),w=m.clientWidth,h=m.clientHeight;
 if(!w||!h||!mapImg)return;
 const c=m.getContext('2d'),pos=Journey.pos,s=mapOpen?atlas.s:w/(Journey.driving?302:walking?236:1160);
 if(m.width!==w*2||m.height!==h*2){m.width=w*2;m.height=h*2}
 c.setTransform(2,0,0,2,0,0);c.fillStyle='#203b3d';c.fillRect(0,0,w,h);
 if(walking&&!mapOpen&&Venues.current?.naturalHistory)return MuseumMap.plan(c,w,h,Venues.current);
 if(walking&&!mapOpen&&Venues.library&&Venues.current===Venues.library)return LibraryGame.floorMap(c,w,h);
 if(walking&&!mapOpen&&Venues.pool&&Venues.current===Venues.pool)return Aquatics.floorMap(c,w,h);
 if(walking&&!mapOpen&&Venues.arena&&Venues.current===Venues.arena)return Hoops.floorMap(c,w,h);
 if(walking&&!mapOpen&&Venues.current instanceof JuYuanHall)return Venues.current.floorMap(c,w,h);
 if(walking&&!mapOpen&&Venues.canteen&&Venues.current===Venues.canteen)return Mealtime.floorMap(c,w,h);
 let x=mapOpen?atlas.x:pos.x,z=mapOpen?atlas.z:pos.z;
 if(mapOpen){
  const lim=Math.max(0,D.r-w/(2*s)),lz=Math.max(0,D.r-h/(2*s));
  x=atlas.x=clamp(atlas.x,-lim,lim);z=atlas.z=clamp(atlas.z,-lz,lz)
 }
 c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-x,-z);
 if(satelliteMap&&orbital?.naturalWidth){
  c.drawImage(winter&&frostOrbit?.naturalWidth?frostOrbit:orbital,-2900,-2900,5800,5800);
  for(let p of D.border)poly(c,p,null,'#ffedb9',1.5/s)
 }else{
  c.drawImage(mapImg,-D.r,-D.r,D.r*2,D.r*2);
  if(mapOpen&&!metric&&s>.75){
   const pad=w*.5/s+250;
   for(let b of D.b)if(!b.retired&&Math.abs(x-b.x)<pad&&Math.abs(z-b.z)<pad)poly(c,b.p,'#f9f4e6','#747f74',.91/s)
  }
 }
 if(mapOpen&&metric)drawMetric(c,w,h,x,z,s);
 c.restore();
 if(mapOpen){
  if(metric)atlas.labels=[];else placeMapLabels(c,w,h,x,z,s);
  let n=[5,10,20,50,100,200,500].filter(n=>n*s<86).at(-1)||5;
  c.save();c.translate(16,h-49);
  c.strokeStyle='#14333b';c.fillStyle='#17343a';c.lineWidth=3;
  c.beginPath();c.roundRect(-6,-21,n*s+12,29,6);c.fill();
  c.strokeStyle='#c8f3e1';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-3);c.lineTo(0,1);c.lineTo(n*s,1);c.lineTo(n*s,-3);c.stroke();
  c.font='600 10px sans-serif';c.fillStyle='#fafffa';c.textAlign='center';c.fillText(n+' m',n*s*.5,-10);c.restore();
  $('zoomIn').disabled=s>=atlas.max-.001;$('zoomOut').disabled=s<=atlas.min+.001;
 }
 drawRouteOn(c,w,h,x,z,s);showOrbit(c,w,h,x,z,s);
 Journey.drawRoadMap(c,w,h,x,z,s);
 c.save();c.translate((pos.x-x)*s+w/2,(pos.z-z)*s+h/2);c.rotate(Journey.driving?Journey.car.h:yaw);
 c.fillStyle='#08383760';c.beginPath();c.moveTo(0,0);c.arc(0,0,mapOpen?42:27,-PI*.67,-PI*.33);c.closePath();c.fill();
 poly(c,[[[0,-13],[9,10],[0,6],[-9,10]]],'#01e8c2','#153945',2);
 c.restore();
 $('scale').textContent=mapOpen&&sketch.editing?routeHint():mapOpen&&metric?(w<395?'楼高参考 · 米':'点选建筑 · 模型高度单位为米'):mapOpen?(satelliteMap?'Sentinel-2 · '+(winter&&D.winterSatDate||D.satDate||'2021'):'缩放或拖动 · 点按飞往目的地'):'M　展开地图'
 if(Journey.driving||Journey.pickGoal)$('scale').textContent=mapOpen?'点按选择导航目的地':Journey.road?.e.name||'校内道路'
}
function atlasSetup(){
 routeMapSetup();metricSetup();
 const m=$('map');
 $('mobileMap').onclick=$('expand').onclick=toggleMap;
 $('zoomIn').onclick=()=>zoomMap(1.58);
 $('zoomOut').onclick=()=>zoomMap(1/1.58);
 $('mapHome').onclick=mapHome;
 $('myPos').onclick=()=>{atlas.x=camera.position.x;atlas.z=camera.position.z;atlas.s=Math.max(atlas.s,m.clientWidth/730);drawMap()};
 m.onwheel=e=>{
  e.preventDefault();if(!mapOpen){toggleMap();return}
  zoomMap(Math.exp(-clamp(e.deltaY,-180,180)*.0034),e.offsetX,e.offsetY)
 };
 const pair=()=>{
  const [a,b]=[...atlas.points.values()];
  return {x:(a.x+b.x)*.5,z:(a.z+b.z)*.5,d:Math.max(1,Math.hypot(b.x-a.x,b.z-a.z))}
 };
 m.onpointerdown=e=>{
  m.setPointerCapture(e.pointerId);
  atlas.points.set(e.pointerId,{x:e.offsetX,z:e.offsetY});
  if(atlas.points.size===1)atlas.drag={x:e.offsetX,z:e.offsetY,baseX:atlas.x,baseZ:atlas.z,m:0};
  if(atlas.points.size===2)atlas.drag={pair:pair(),m:100};
  m.classList.add('moving')
 };
 m.onpointermove=e=>{
  if(!atlas.points.has(e.pointerId)||!atlas.drag)return;
  atlas.points.set(e.pointerId,{x:e.offsetX,z:e.offsetY});
  const a=atlas.drag;
  if(atlas.points.size===2&&a.pair&&mapOpen){
   const b=pair();atlas.x-=(b.x-a.pair.x)/atlas.s;atlas.z-=(b.z-a.pair.z)/atlas.s;
   zoomMap(b.d/a.pair.d,b.x,b.z);a.pair=b
  }else if(atlas.points.size===1&&!a.pair){
   let dx=e.offsetX-a.x,dz=e.offsetY-a.z;
   a.m=Math.max(a.m,Math.hypot(dx,dz));
   if(mapOpen&&a.m>4){atlas.x=a.baseX-dx/atlas.s;atlas.z=a.baseZ-dz/atlas.s;drawMap()}
  }
 };
 function end(e,cancel){
  const a=atlas.drag;atlas.points.delete(e.pointerId);
  if(atlas.points.size)return;
  m.classList.remove('moving');atlas.drag=null;
  if(cancel||!a||a.m>5)return;
  const u=e.offsetX,v=e.offsetY,p=Journey.pos;
  if(!mapOpen&&walking&&Venues.current?.naturalHistory){MuseumNotes.book();return}
  if(!mapOpen&&(Journey.driving||walking)){toggleMap();return}
  if(mapOpen&&(Journey.driving||Journey.pickGoal)){
   let hit=atlas.labels.find(t=>t.stop&&u>=t.l&&u<=t.r&&v>=t.t&&v<=t.b);
   if(hit)Journey.navigate(...hit.stop.slice(0,3));
   else Journey.navigate('地图选点',atlas.x+(u-m.clientWidth*.5)/atlas.s,atlas.z+(v-m.clientHeight*.5)/atlas.s);
   return
  }
  if(mapOpen){
   let hit=atlas.labels.find(t=>u>=t.l&&u<=t.r&&v>=t.t&&v<=t.b);
   if(hit){
    if(hit.street){openStreet(hit.street);return}
    if(sketch.editing)pushPoint(hit.stop[1],hit.stop[2]);
    else select(...hit.stop.slice(0,3));
    return
   }
  }
  let s=mapOpen?atlas.s:m.clientWidth/1160,x=(mapOpen?atlas.x:p.x)+(u-m.clientWidth*.5)/s,z=(mapOpen?atlas.z:p.z)+(v-m.clientHeight*.5)/s;
  if(mapOpen&&sketch.editing){pushPoint(x,z);return}
  if(mapOpen&&metric){const b=metricHit(x,z);if(b){select(b.n||b.zh,b.x,b.z,b);return}}
  if(Math.max(Math.abs(x),Math.abs(z))<D.r)locate(x,z)
 }
 m.onpointerup=e=>end(e,false);m.onpointercancel=e=>end(e,true)
}
