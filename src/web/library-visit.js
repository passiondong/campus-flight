'use strict';
// Each copy of the game has a fictional library card. No identity, accounts or services.
const LibraryGame={
 titles:[
  ['九龙湖畔','摄影随笔','有人喜欢在南门的台阶上数路灯，我更愿意把镜头朝向北门。雨停后的第一辆自行车驶过，树影便在地上碎开。'],
  ['与建筑相遇','空间笔记','最能说明一座建筑的，或许是它的入口。沿北门走上二楼，再从南门离开。人还没走远，眼前的风景就换了。'],
  ['四季的路','校园手记','夏天沿湖绕一圈，风藏在桥下。冬天再来，落雪让树冠变得很轻，石阶却显得更宽。']
 ],
 destinations:{
  welcome:['一楼北门',0,.18,-43],kiosk:['一楼借还机',5.28,.18,-31.35],
  books:['东区书架',9.94,.18,-29.8],desk:['二楼服务台',-4.68,4.7,25.44],
  upper:['二楼借还机',5.32,4.7,31.2],table:['东区自习桌',12.51,4.7,19.92],
  south:['二楼南门',0,4.7,44],north:['北门出口',0,.18,-46.5]
 },
 logKey:'jlh.library.v1',
 load(){
  if(this.card)return;
  this.card={loan:-1,returns:0,task:'',stamp:false};
  try{const j=JSON.parse(localStorage.getItem(this.logKey));
   if(j&&Number.isInteger(j.loan)&&j.loan>=-1&&j.loan<3){
    this.card={loan:j.loan,returns:Math.max(0,Math.floor(+j.returns)||0),task:['accepted','done'].includes(j.task)?j.task:'',stamp:!!j.stamp}
   }
  }catch{}
 },
 save(){
  try{localStorage.setItem(this.logKey,JSON.stringify(this.card))}catch{}
 },
 modal(title,note,body){
  closePanel();openPanel('reading',title);
  const sub=document.createElement('div');sub.className='visitCard';panel.append(sub);
  for(const [tag,str] of [['small',note],['p',body]]){
   const e=document.createElement(tag);e.textContent=str;sub.append(e)
  }
 },
 option(name,fn,sub='',primary=false){return button(panel,name,fn,'row'+(primary?' streetActive':''),sub)},
 browse(area){
  this.load();
  const current=this.card.loan;
  this.modal('校园书架','李文正图书馆  /  '+area,current===-1?'挑一本读读，也可以把它带到楼下的借还机。':'手上有一本《'+this.titles[current][0]+'》。每次可以借阅一本。');
  for(let i=0;i<this.titles.length;i++){
   const [title,kind]=this.titles[i];
   this.option('《'+title+'》',()=>this.read(i),kind+(current===i?' · 借阅中':''),current===i)
  }
  if(current>=0)this.option('去自助借还机',()=>this.nearestKiosk())
 },
 read(i){
  const [title,kind,text]=this.titles[i];
  this.modal('《'+title+'》',kind+'  /  试读',text);
  if(this.card.loan<0)this.option('借阅这本书',()=>this.borrow(i),'保存到此浏览器的模拟借阅卡',true);
  if(this.card.loan===i)this.option('去自助还书',()=>this.nearestKiosk(),'在地图上标出借还机');
  this.option('换一本书',()=>this.browse('荐读区'))
 },
 borrow(i){
  this.card.loan=i;this.save();
  this.modal('已借阅','借阅卡  /  SEU   01902','《'+this.titles[i][0]+'》已在你的借阅卡上。你可以坐到靠灯的桌边读一会儿。');
  this.option('带我去自习桌',()=>this.go('table'),'二楼东区',true);
  this.option('去还书',()=>this.nearestKiosk());
  this.option('继续参观',closePanel)
 },
 machine(){
  this.load();
  const j=this.card,mission=j.task==='accepted';
  this.modal('自助借还','模拟借阅卡  /  SEU   01902',mission?'手里还有同学托你归还的影集。':j.loan>=0?'已借《'+this.titles[j.loan][0]+'》。':'今天想读哪一本？这里可以查看书单，也可以还书。');
  if(mission)this.option('归还同学的影集',()=>this.complete(),'完成「迟到的影集」',true);
  if(j.loan>=0)this.option('归还《'+this.titles[j.loan][0]+'》',()=>{
   j.returns++;j.loan=-1;this.save();
   this.modal('还书成功','归还记录  /  '+j.returns+' 本','书已归还。下次想换个地方看书，可以到二楼东侧坐坐。');
   this.option('再借一本',()=>this.browse('自助借阅'));this.option('结束',closePanel)
  },'借阅卡已在本机保存',true);
  this.option('打开校园书架',()=>this.browse('自助荐读'));
  this.option('楼层指引',()=>this.info())
 },
 info(){
  this.load();this.modal('李文正图书馆','馆内导览  /  模拟开放区域','从北门进入一楼，沿中厅楼梯上二楼。南门通往大台阶。东侧是 A 区，西侧是 B 区。');
  this.option('自助借还',()=>this.nearestKiosk(),'去这一层的借还机',true);
  this.option('二楼服务台',()=>this.go('desk'),'南门内侧');
  this.option('找一个自习位',()=>this.go('table'),'二楼东区 · 靠近后按 X 入座');
  this.option('一楼北门',()=>this.go('north'),'三江东路');
  this.option('二楼南门',()=>this.go('south'),'南广场');
  this.option('查看借阅卡',()=>this.pocket())
 },
 nearestKiosk(){
  const l=Venues.library,p=Venues.local(l.site,camera.position);
  this.go(Venues.current===l&&p.y>5?'upper':'kiosk')
 },
 pocket(){
  this.load();let j=this.card;
  this.modal('我的借阅卡','SEU   01902   /   本机记录','归还 '+j.returns+' 本　·　'+(j.loan>=0?'在借《'+this.titles[j.loan][0]+'》':'没有在借的书'));
  if(j.loan>=0)this.option('翻开《'+this.titles[j.loan][0]+'》',()=>this.read(j.loan),'已借阅',true);
  if(j.task==='accepted')this.option('迟到的影集',()=>this.missionRoute(),'替同学把影集送回自助借还机',true);
  if(j.stamp)this.option('已获得 · 九龙湖读者章',()=>this.badge(),'迟到的影集');
  this.option('去图书馆',()=>this.missionRoute(),'一楼自助借还区');
  if(Venues.current===Venues.library&&Venues.library)this.option('馆内指引',()=>this.info())
 },
 accept(){
  this.load();
  this.card.task='accepted';this.save();this.missionRoute();
  notice('已接下「迟到的影集」　·　前往图书馆还书')
 },
 missionRoute(){
  if(Venues.current===Venues.library){this.nearestKiosk();return}
  Journey.navigate('图书馆北门',-145,-128);
  Journey.objective.after='kiosk'
 },
 complete(){
  this.card.task='done';this.card.stamp=true;this.save();
  Journey.abortRoute(true);this.badge(true)
 },
 badge(done=false){
  this.modal(done?'影集已归还':'九龙湖读者章','校园故事  /  迟到的影集','扉页里夹着一张便签。「下回在东门遇到，换我请你在湖边看落日。」');
  panel.insertAdjacentHTML('beforeend','<div class="readerBadge"><span>九 龙 湖</span><strong>读 者</strong><small>SEU · 1902</small></div>');
  this.option('沿楼梯去二楼',()=>this.go('desk'),'南侧总服务台');this.option('收好印章',closePanel)
 },
 go(id){
  const r=Venues.library;if(!r)return;
  Venues.stand();const [name,x,y,z]=this.destinations[id];
  if(!walking||Venues.current!==r){
   const p=Journey.pos;
   const upper=!Journey.driving&&Venues.local(r.site,p).z>0;
   if(upper)Journey.navigate('图书馆南门',-138,-10);
   else Journey.navigate('图书馆北门',-145,-128);
   Journey.objective.after=id;return
  }
  const goal=r.v(x,y,z);
  Journey.navigate(name,goal.x,goal.z,true);
  const obj=Journey.objective;
  obj.inside=id;obj.y=goal.y;
  obj.course=new LibraryRoute(r,x,y,z);
  Journey.updateRoute();drawMap();notice(name+'　·　跟随地面指引')
 },
 visit(id='north'){
  const r=Venues.library;if(!r)return;
  const [x,y,z,a]=({
   south:[0,6.48,53.81,0],desk:[-.3,6.48,39,0],hall:[0,1.96,-42,PI],
   reader:[11.28,6.48,19.74,1.02],north:[0,1.91,-56.66,PI]
  })[id]||[0,1.91,-56.66,PI];
  Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const p=r.v(x,y,z);
  goto(view(p.x,p.y,p.z,p.x,p.z-10,p.y),0);
  yaw=r.site.angle+a;walkMode(true);
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  notice('李文正图书馆　·　WASD 漫步，X 互动，N 指引')
 }
};

// Two navigation layers over the actual furniture bounds. The only inter-level join is
// at the top of the atrium staircase. Diagonal moves may not cross a blocked corner.
class LibraryRoute{
 constructor(room,x,y,z){
  this.room=room;this.goal={x,y,z};
  this.plan=room.plan||(room.plan=LibraryRoute.makePlan(room));
  this.prepare(x,y,z)
 }
 static makePlan(r){
  const width=89,depth=201,count=width*depth;
  const toId=(u,v,level)=>Math.round(u*2)+44+width*(100+Math.round(v*2))+level*count;
  const at=id=>[(id%width-44)*.5,(Math.floor(id%count/width)-100)*.5,Math.floor(id/count)];
  const free=new Uint8Array(count*2);
  const levelAt=(x,z,f)=>f?4.7:Math.abs(x)<2.71&&z>=-8.48&&z<=4?.18+4.52*(z+8.48)/12.48:.18;
  for(let id=0;id<free.length;id++){
   const [x,z,l]=at(id);
   if(Math.abs(x)>20.19||z< -46.7||z>(l?46.7:12.94))continue;
   if(l&&Math.abs(x)<5.99&&z<4&&z>-17.32)continue;
   if(!l&&z>4&&z<4.5&&Math.abs(x)<2.8)continue;
   free[id]=1
  }
  for(const [x,z,w,d,y,h] of r.collision){
   for(let a=Math.ceil((x-w/2-.345)*2);a<=Math.floor((x+w/2+.345)*2);a++)
    for(let b=Math.ceil((z-d/2-.345)*2);b<=Math.floor((z+d/2+.345)*2);b++){
     if(Math.abs(a)>42||Math.abs(b)>98)continue;
     for(const level of [0,1]){
      let g=levelAt(a/2,b/2,level);
      if(g+.12<y+h&&g+1.93>y)free[toId(a/2,b/2,level)]=0
     }
    }
  }
  const links=new Map();
  for(let x=-2;x<=2;x+=.5){
   const u=toId(x,4,0),v=toId(x,4.5,1);
   links.set(u,v);links.set(v,u);
   free[toId(x,4,1)]=0
  }
  const dirs=[1,-1,width,-width,width+1,width-1,-width+1,-width-1];
  const graph=new Array(free.length);
  for(let id=0;id<free.length;id++){
   if(!free[id])continue;
   const neighbors=graph[id]=[];
   for(const k of dirs){
    const n=id+k;
    if(!free[n])continue;
    const diag=Math.abs(k)!==1&&Math.abs(k)!==width;
    if(diag){
     let a=k>0?width:-width;
     if(!free[id+a]||!free[n-a])continue
    }
    // The surface of the stair in the lower layer is taller than adjacent floor.
    if(id<count&&id>=toId(-21,-9,0)&&id<=toId(21,5,0)){
     if(Math.abs(levelAt(...at(id))-levelAt(...at(n)))>.41)continue
    }
    neighbors.push(n)
   }
   if(links.has(id))neighbors.push(links.get(id))
  }
  return {toId,free,graph,width,depth,at,levelAt,count}
 }
 snap(x,y,z,active=false){
  const plan=this.plan;
  let layer=y>=3&&!(Math.abs(x)<=2.8&&z>=-8.48&&z<=4.23)?1:0;
  let u=clamp(x,-20,20),v=clamp(z,-46.5,layer?46.5:12.5);
  if(plan.grid)[u,v,layer]=plan.grid(x,y,z);
  let best=Infinity,pt;
  const mid=plan.toId(u,v,layer);
  if(plan.free[mid]&&(!active||this.dist[mid]<65535))return mid;
  for(let i=0;i<plan.free.length;i++){
   if(!plan.free[i]||(active&&this.dist[i]===65535))continue;
   const [X,Z,l]=plan.at(i);
   const cost=(X-u)**2+(Z-v)**2+Math.pow((plan.levelAt(X,Z,l)-y)*1.95,2);
   if(cost<best){best=cost;pt=i}
  }
  return pt
 }
 prepare(x,y,z){
  const {graph,free,width}=this.plan;
  const dist=this.dist=new Uint16Array(free.length).fill(65535);
  const next=this.next=new Uint32Array(free.length);
  const root=this.root=this.snap(x,y,z),queue=[[root]];
  dist[root]=0;
  for(let d=0;d<queue.length;d++){
   if(!queue[d])continue;
   for(const n of queue[d]){
    if(dist[n]!==d)continue;
    for(const q of graph[n]){
     const len=Math.abs(n-q),cost=d+(len===width||len===1?10:14)+(graph[q].length<8?4:0);
     if(dist[q]<=cost)continue;
     next[q]=n;dist[q]=cost;
     (queue[cost]||(queue[cost]=[])).push(q)
    }
   }
  }
 }
 guide(pos){
  const l=Venues.local(this.room.site,pos),P=this.plan,R=this.room;
  let id=this.snap(l.x,l.y-1.78,l.z,true);
  const path=[];
  for(let n=id;n&&path.length<580;n=this.next[n]){
   const [x,z,j]=P.at(n);
   path.push(R.v(x,P.levelAt(x,z,j),z))
  }
  this.path=path;
  const pt=path[Math.min(path.length-1,5)]||R.v(this.goal.x,this.goal.y,this.goal.z);
  let d=Math.hypot(pt.x-pos.x,pt.z-pos.z);
  const remaining=(this.dist[id]||0)/20+Math.hypot((path[0]?.x??pos.x)-pos.x,(path[0]?.z??pos.z)-pos.z);
  const y=l.y-1.78,otherFloor=Math.abs(this.goal.y-y)>1.41;
  return {az:Math.atan2(pt.x-pos.x,pos.z-pt.z),to:pt,left:remaining,distance:remaining,
   label:R===Venues.canteen?(otherFloor?(this.goal.y>y?'沿楼梯上二楼':'沿楼梯下一楼'):'餐厅内步行'):R===Venues.arena?(otherFloor?(this.goal.y>y?'沿台阶上行':'下到球场'):'体育馆内步行'):otherFloor?(this.goal.y>y?'沿楼梯上二楼':'沿楼梯下一楼'):'馆内步行'}
 }
}

Object.assign(LibraryGame,{
 markers(){
  const r=Venues.library;if(!r)return;
  if(!r.wayline){
   const g=new T.RingGeometry(.059,.12,12);
   g.rotateX(-PI/2);
   const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x21eeb5,transparent:true,opacity:.9,depthWrite:false}),39);
   world.add(o);o.frustumCulled=false;o.visible=false;r.wayline=o;
   o.name='Navigation · interactive';o.userData.live=true
  }
  const o=r.wayline,pts=Journey.objective?.course?.path;
  o.visible=false;
  if(!pts?.length||Journey.objective.course.approach||!walking||Journey.driving||Venues.seat||which||mapOpen||document.body.classList.contains('clean'))return;
  const m=new T.Matrix4(),h=new T.Color();let total=0;
  for(let i=1;i<pts.length&&total<o.instanceMatrix.count;i+=2){
   const p=pts[i],next=pts[i+1]||p;
   const pos=Venues.local(r.site,p);
   const pool=Journey.objective.course.room===Venues.pool;
   if([Venues.arena,Venues.canteen].includes(Journey.objective.course.room)){
    m.makeTranslation(p.x,p.y+.127,p.z);o.setMatrixAt(total,m);total++;
    continue
   }
   const start=pool?Venues.local(Venues.pool.site,p):pos;
   const up=pool?start.y>.44&&start.y<4.91&&start.z>4.31&&start.z<12.8:pos.y>.24&&pos.y<4.74&&pos.z>=-8.7&&pos.z<4.4;
   m.makeRotationX(up?pool?-.494:-.347:0).setPosition(p.x,p.y+(up?.178:.067),p.z);
   o.setMatrixAt(total,m);total++
  }
  o.count=total;o.visible=total>0;o.instanceMatrix.needsUpdate=true
 },
 floorMap(c,w,h){
  const R=Venues.library,p=Venues.local(R.site,camera.position);
  const level=p.y>4.5?1:0,s=w/48;
  c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-p.x,-p.z);
  c.fillStyle='#eceddb';c.fillRect(-21,-47,42,level?94:60);
  c.fillStyle='#60797a';
  if(level)c.fillRect(-5.7,-17,11.4,21);
  for(const [x,z,a,b,y,ht] of R.collision){
   const ground=R.floors[level];if(ground+1.84<y||ground+.1>y+ht)continue;
   c.fillStyle=ht>1.94?'#788687':ht>1.6?'#177a72':'#bd986d';c.fillRect(x-a/2,z-b/2,a,b)
  }
  c.fillStyle='#ffffff';c.fillRect(-2.7,-8.5,5.4,12.5);
  c.fillStyle='#97aba6';for(let i=-8.5;i<4;i+=.81)c.fillRect(-2.7,i,5.4,.28);
  const pts=Journey.objective?.course?.path;
  if(pts?.length)road(c,pts.map(q=>{let a=Venues.local(R.site,q);return [a.x,a.z]}),.83,'#009c85');
  for(const [id,t] of Object.entries(this.destinations)){
   const [nm,x,y,z]=t;
   if(Math.abs(y-R.floors[level])>.3||id==='north'||id==='welcome'||id==='south')continue;
   c.fillStyle='#0e4447';c.beginPath();c.arc(x,z,1.12,0,tau);c.fill();
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 1.55px sans-serif';c.fillText(({books:'书',desk:'i',upper:'借',kiosk:'借',table:'座'})[id],x,z+.55)
  }
  c.restore();
  c.save();c.translate(w/2,h/2);c.rotate(yaw-R.site.angle);
  poly(c,[[[0,-13],[9,10],[0,6],[-9,10]]],'#01e8c2','#153945',2);
  c.restore();$('scale').textContent='图书馆  '+(level+1)+'F  ·  M 校园'
 }
});
