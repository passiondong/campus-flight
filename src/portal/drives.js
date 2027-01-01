'use strict';
// OSM-derived basemap. The hero pictures are in-game captures, independent
// of the selected weather and vehicle. Only the active school's three load.
(()=>{
 const data=/*DRIVE_MAPS*/;
 const $=id=>document.getElementById(id);
 const schools={
  seu:['东南大学','东大','南京 · 九龙湖校区','南工路 · 东门'],
  xdu:['西安电子科技大学','西电','西安 · 南校区','内环南路'],
  nwpu:['西北工业大学','西工大','西安 · 长安校区','东门 · 启真湖'],
  nus:['新加坡国立大学','新国大','新加坡 · 肯特岗校区','Kent Ridge Crescent'],
  ntu:['南洋理工大学','南大','新加坡 · 云南园校区','Nanyang Drive']
 };
 const guide={
  seu:{
   arena:['30 秒','环岛边的球馆','lantern','在东门环岛下车，沿广场走向圆顶体育馆，穿过门厅去主馆投篮。'],
   pool:['1 分钟','泳池外的七道拱门','poolfront','从南侧人行道看红色拱顶。走进游泳馆，在池边挑一条泳道。'],
   library:['4 分钟','月牙湾的倒影','reflection','从北门进李文正图书馆借书，再走到南面，看看月牙湾里的倒影。']
  },
  xdu:{
   library:['30 秒','弧形玻璃外廊','rotunda','沿自行车停放区走到圆厅，在馆内找找老式打字机和 3D 打印机。'],
   east:['2 分钟','石刻校名','east','顺着内环南路开到东门。下车近看校名石上的刻字，转身就能望见校园。'],
   tower:['3 分钟','钟塔广场','tower','在内环北路下车，步行至广场，沿台阶抬头看钟面和旗杆。']
  },
  nwpu:{
   library:['30 秒','启真湖畔','qizhen','沿启真湖走到玻璃幕墙下，穿过柱廊，进图书馆找个靠窗的座位。'],
   qizhen:['1 分钟','启真楼南步道','qzl','从湖畔往启真楼走，沿步道看楼前立柱，再从东桥回望图书馆。'],
   qixiang:['3 分钟','黑天鹅与秦岭','qixiang','开到校园南侧，在亲水平台找黑天鹅。选日落出发，湖对面能看到秦岭的轮廓。']
  },
  nus:{
   e4:['2 分钟','ENGINEERING 4','e4','从 E5 落客处上台阶，经连廊进入 E4。乘电梯到七楼，沿箭头左转进 E4‑07‑06 办公室。'],
   yih:['40 秒','YUSOF ISHAK HOUSE','yihroad','沿街角连廊进楼。走上采光楼梯，看看天窗下两侧的绿植。'],
   green:['5 分钟','UNIVERSITY TOWN','green','坐车穿过肯特岗，到大学城下车，去大草坪看街头弹唱和教育资源中心的玻璃转角。']
  },
  ntu:{
   falls:['45 秒','云南园 · 水岸','waterfall','从云南园沿木栈道缓坡上行，在观景台看瀑布越过两层岩台，汇入南洋湖。'],
   hive:['1 分钟','THE HIVE','hive','找到一组圆形塔楼，穿过首层进入中庭，抬头看层层弧廊围出的天井。'],
   heritage:['45 秒','CHINESE HERITAGE CENTRE','heritage','在云南园旁下车，沿棕榈步道走到镜水广场，穿过门廊进华裔馆。']
  }
 };
 const options=['vehicle','season','light','quality','cameraMode'];
 const url=new URL(location.href),saved='campus.departure.v1';
 let memo={};
 try{memo=JSON.parse(localStorage.getItem(saved)||'{}')||{}}catch{}
 const params={vehicle:'drive',quality:'q',cameraMode:'camera',light:'light',season:'season'};
 for(const name of options){
  const el=$(name),t=url.searchParams.get(params[name])??memo[name];
  if([...el.options].some(o=>o.value===t))el.value=t;
  el.onchange=links
 }
 function selectText(id,text){$(id).textContent=text}
 function length(m){return m>=1000?(m/1000).toFixed(2)+' km':m+' m'}
 let campus,ride,frame=0,serial=0;
 let onFoot=false;
 const last={},map=$('map'),ctx=map.getContext('2d');
 function links(){
  const cfg=Object.fromEntries(options.map(k=>[k,$(k).value]));
  const {vehicle:drive,quality:q,season,light,cameraMode:camera}=cfg;
  try{localStorage.setItem(saved,JSON.stringify({...memo,...cfg,key:campus}))}catch{}
  const base={q,season,light},trip={drive,cruise:ride,...base};
  if(camera)trip.camera=camera;
  $('go').href='CampusFlight.html?'+new URLSearchParams(trip)+'#'+campus;
  $('walk').href='CampusFlight.html?'+new URLSearchParams({walk:guide[campus][ride][2],avatar:1,...base})+'#'+campus;
  const home=new URL('index.html',location.href);home.hash=campus;
  document.querySelector('.brand').href=home.href;
  $('season').querySelector('option[value="winter"]').textContent=['nus','ntu'].includes(campus)?'冬季':'冬雪';
  $('receipt').hidden=true;serial++;
  try{history.replaceState(null,'','?'+new URLSearchParams({...base,drive,camera})+'#'+campus+'/'+ride)}catch{}
 }
 const playLabel=label=>$('trace').lastChild.textContent=label;
 function stop(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;playLabel('预览路线')
 }
 function routeMap(play=false){
  stop();
  if(!campus)return;
  const box=map.getBoundingClientRect(),w=box.width,h=box.height;
  if(!w||!h)return;
  const size=Math.min(2,window.devicePixelRatio||1);
  map.width=Math.round(w*size);map.height=Math.round(h*size);
  ctx.setTransform(size,0,0,size,0,0);
  const item=data[campus],r=item.journeys[ride],flat=r.points,goal=r.goal;
  const line=onFoot?r.foot:flat.concat(r.foot.slice(2));
  const ax=line.filter((_,i)=>i%2===0),az=line.filter((_,i)=>i%2===1);
  ax.push(goal[0]);az.push(goal[1]);
  const xmin=Math.min(...ax),xmax=Math.max(...ax),zmin=Math.min(...az),zmax=Math.max(...az);
  const min=onFoot?13:85;
  // A portrait map can use the gap between the inset controls.
  let sx=Math.min((w-51)/Math.max(min*1.3,xmax-xmin),(h-70)/Math.max(min,zmax-zmin));
  const crowded=ax.some((u,i)=>w*.5+sx*(u-(xmax+xmin)*.5)<138&&h*.5+sx*(az[i]-(zmax+zmin)*.5)<70);
  if(crowded)sx=Math.min(sx,(h-109)/Math.max(min,zmax-zmin));
  const dx=w*.5-sx*(xmax+xmin)*.5,dz=h*.5-(crowded?0:17)-sx*(zmax+zmin)*.5;
  const button=$('lastLeg');
  button.setAttribute('aria-pressed',String(onFoot));
  button.querySelector('span').textContent=onFoot?'返回全程':'步行约 '+r.walkMetres+' m';
  button.title=onFoot?'显示完整路线':'放大步行路线';
  map.setAttribute('aria-label',schools[campus][0]+' · '+$('title').textContent+(onFoot?'从停车点步行约 '+r.walkMetres+' 米':'行车与步行路线'));
  const x=u=>dx+u*sx,z=v=>dz+v*sx;
  ctx.lineCap='round';ctx.lineJoin='round';
  function path(list,close=false){
   ctx.moveTo(x(list[0]),z(list[1]));
   for(let i=2;i<list.length;i+=2)ctx.lineTo(x(list[i]),z(list[i+1]));
   if(close)ctx.closePath()
  }
  ctx.beginPath();
  for(const line of item.ponds)path(line,true);
  ctx.fillStyle='#143437';ctx.fill();
  ctx.beginPath();
  for(const line of item.blocks)path(line,true);
  ctx.fillStyle='#1b3030';ctx.fill();ctx.lineWidth=.7;ctx.strokeStyle='#28413c';ctx.stroke();
  ctx.beginPath();
  for(const line of item.roads)path(line);
  ctx.lineWidth=Math.max(1.7,6*sx);ctx.strokeStyle='#2c4544';ctx.stroke();
  const x0=x(flat[0]),z0=z(flat[1]),xp=x(flat.at(-2)),zp=z(flat.at(-1)),x1=x(goal[0]),z1=z(goal[1]);
  const walk=onFoot||Math.hypot(xp-x1,zp-z1)>15;
  $('footnote').hidden=!walk;
  if(walk){
   ctx.beginPath();path(r.foot);
   ctx.lineWidth=onFoot?6:3.8;ctx.strokeStyle='#091f1d';ctx.stroke();
   ctx.setLineDash(onFoot?[4,5]:[2,4]);
   ctx.lineWidth=onFoot?3.4:2.1;ctx.strokeStyle=onFoot?'#86f9db':'#e5ece5';ctx.stroke();ctx.setLineDash([]);
   ctx.save();ctx.translate(x1,z1);ctx.rotate(Math.PI*.25);
   ctx.fillStyle='#0e1c1a';ctx.fillRect(-6,-6,12,12);ctx.fillStyle='#fff';ctx.fillRect(-4,-4,8,8);ctx.restore()
  }
  const gradient=ctx.createLinearGradient(x0,z0,xp,zp);
  gradient.addColorStop(0,'#88efd3');gradient.addColorStop(.52,'#a4ead6');gradient.addColorStop(1,'#ffcb83');
  ctx.save();if(onFoot)ctx.globalAlpha=.24;
  ctx.beginPath();path(flat);ctx.strokeStyle='#051c19';ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle=gradient;ctx.lineWidth=3.7;ctx.stroke();
  function circle(a,b,v,col){ctx.beginPath();ctx.arc(a,b,v,0,2*Math.PI);ctx.fillStyle=col;ctx.fill()}
  circle(x0,z0,9,'#0d1918');circle(x0,z0,6.4,'#98eed3');circle(x0,z0,2.9,'#0e3730');
  ctx.restore();
  ctx.fillStyle='#0e191a';ctx.fillRect(xp-8,zp-8,16,16);
  ctx.fillStyle='#ffcb83';ctx.fillRect(xp-6,zp-6,12,12);
  if(!play)return;
  // Replay once. Only the marker moves. The background never needs a
  // network request, a WebGL context, or another pass through the map.
  const plate=document.createElement('canvas');plate.width=map.width;plate.height=map.height;
  plate.getContext('2d').drawImage(map,0,0);
  const travel=onFoot?r.foot:flat;
  const lengths=[0];
  for(let i=2;i<travel.length;i+=2)lengths.push(lengths.at(-1)+Math.hypot(travel[i]-travel[i-2],travel[i+1]-travel[i-1]));
  const t0=performance.now(),duration=onFoot?Math.min(5200,1900+17*r.walkMetres):Math.min(6900,2700+r.metres*1.85);
  playLabel('停止预览');
  const draw=t=>{
   const s=Math.max(0,(t-t0)/duration);
   if(s>=1){routeMap();return}
   const d=s*lengths.at(-1),i=Math.max(1,lengths.findIndex(v=>v>d)),j=i*2;
   const u=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
   const a=travel[j]-travel[j-2],b=travel[j+1]-travel[j-1];
   ctx.clearRect(0,0,w,h);ctx.drawImage(plate,0,0,w,h);
   ctx.save();ctx.translate(x(travel[j-2]+u*a),z(travel[j-1]+u*b));ctx.rotate(Math.atan2(b,a));
   ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-8,8);ctx.lineTo(-4,0);ctx.lineTo(-8,-8);ctx.closePath();
   ctx.lineWidth=4;ctx.strokeStyle='#102f2f';ctx.stroke();ctx.fillStyle='#fff';ctx.fill();ctx.restore();
   frame=requestAnimationFrame(draw)
  };
  frame=requestAnimationFrame(draw)
 }
 function show(k,id){
  const [title,,locationName,start]=schools[k];
  const list=CampusRides[k];
  const choice=list.find(([a])=>a===id)||list.find(([a])=>a===last[k])||list[0];
  const [key,label]=choice;
  if(k!==campus){
   $('routes').replaceChildren();
   for(const [a,name] of list){
    const link=document.createElement('button'),meta=document.createElement('span');
    const art=new Image(),km=document.createElement('small');
    link.type='button';link.dataset.id=a;art.src='gallery/drives/'+k+'-'+a+'.webp';art.alt='';
    km.textContent=length(data[k].journeys[a].metres).replace(' ','')+' · '+guide[k][a][0].replace(' ','');
    meta.append(name,km);link.append(art,meta);
    link.onclick=()=>show(k,a);$('routes').append(link)
   }
  }
  campus=k;ride=key;last[k]=key;onFoot=false;
  for(const btn of $('campuses').children)btn.setAttribute('aria-pressed',String(btn.dataset.id===k));
  for(const btn of $('routes').children)btn.setAttribute('aria-pressed',String(btn.dataset.id===key));
  const [time,scene,,text]=guide[k][key];
  selectText('title',label);selectText('scene',scene);selectText('place',locationName);
  selectText('description',text);selectText('start',start);
  selectText('length',length(data[k].journeys[key].metres));selectText('time','约 '+time);
  const cover=$('cover');
  cover.onload=()=>{cover.classList.remove('appear');void cover.offsetWidth;cover.classList.add('appear')};
  cover.src='gallery/drives/'+k+'-'+key+'.webp';cover.alt=title+' · '+label+'游戏画面';
  document.title=title+' · '+label+'｜五校自驾';
  links();routeMap()
 }
 for(const [k,[name,short]] of Object.entries(schools)){
  const btn=document.createElement('button'),code=document.createElement('b'),txt=document.createElement('span');
  btn.type='button';btn.dataset.id=k;btn.setAttribute('aria-label',name);
  code.textContent=k.toUpperCase();txt.textContent=short;
  btn.append(code,txt);btn.onclick=()=>show(k);$('campuses').append(btn)
 }
 const width=matchMedia('(min-width:761px)');
 function titles(){for(const b of $('campuses').children)b.lastChild.textContent=schools[b.dataset.id][width.matches?0:1]}
 titles();width.addEventListener('change',titles);
 function openLink(){
  const [region,key]=location.hash.slice(1).split('/');
  const target=Object.hasOwn(schools,region)?region:Object.hasOwn(schools,memo.key)?memo.key:'seu';
  show(target,key)
 }
 $('lastLeg').onclick=()=>{onFoot=!onFoot;routeMap()};
 $('trace').onclick=()=>routeMap(!frame);
 $('send').onclick=async()=>{
  const href=$('go').href,n=++serial;let copied=false;
  try{await navigator.clipboard.writeText(href);copied=true}catch{}
  if(n!==serial)return;
  $('link').value=href;$('receipt').hidden=false;
  selectText('message',copied?'已复制游戏链接':'请复制选中的链接');
  if(!copied){$('link').focus();$('link').select()}
 };
 $('link').onclick=()=>$('link').select();
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame)routeMap()});
 window.addEventListener('hashchange',openLink);
 openLink();
 new ResizeObserver(()=>routeMap()).observe(map)
})();
