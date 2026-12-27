'use strict';
// A continuous visit. The tray, seats, cutlery and cast live in the same room
// as the walking camera. The only saved data for this visit is the dish log.
window.Mealtime={
 status:'none',clock:0,steps:0,eating:0,orderId:-1,
 get hall(){return this.lunchRoom||Venues.canteen},
 get level(){return this.hall&&Venues.local(this.hall.site,camera.position).y>4.356?1:0},
 get seated(){return !!Venues.seat?.dining},
 get busy(){return this.status!=='none'},
 get carrying(){return this.busy&&!this.seated},
 get stamps(){
  try{return (Number(localStorage.getItem('campus.mei.v1'))||this.localStamps||0)&15}catch{return this.localStamps||0}
 },
 get tasted(){return this.dishes.filter((d,i)=>this.stamps&(1<<i)).length},
 dishes:['番茄牛腩饭','黑椒牛排配时蔬','青菜香菇双拼饭','鲜奶和桂花糕'],
 points:{
  counter:['百变厨房',0,.18,-7.65,'1F　·　罗师傅，选米饭或牛排'],
  upper:['自选快餐',0,4.38,-7.65,'2F　·　兰姐的青菜香菇双拼饭'],
  tea:['鲜奶吧',9.91,4.38,-7.65,'2F　·　鲜奶和桂花糕'],
  desk:['一楼六号桌',2.85,.18,1.012,'取餐后可以在这里吃饭'],
  seat:['二楼六号桌',2.85,4.38,1.012,'取餐后可以在这里吃饭'],
  back:['一楼回收台',4.54,.18,9.536,'南门内侧的回收台'],
  collect:['二楼回收台',4.54,4.38,8.099,'楼上自选区回收台'],
  south:['食堂南门',0,.18,19.281,'门厅和南侧小路'],
  east:['食堂东门',34.747,.18,13.674,'去路边停车点']
 },
 info(){
  closePanel();openPanel('mealGuide','梅园食堂');
  const p=document.createElement('p');
  p.textContent='尝过的餐点　'+this.tasted+' / 4　·　'+(this.busy?this.status==='empty'?'请归还餐具':this.dishes[this.orderId]:'室内场景、菜品和人物为游戏设计。');panel.append(p);
  for(const [id,[name,x,y,z,caption]] of Object.entries(this.points))
   button(panel,name,()=>{Venues.stand();this.guide(id)},'row '+(id===this.next()?'streetActive':''),caption)
 },
 next(){
  return this.status==='empty'?(this.level?'collect':'back'):this.busy?(this.level?'seat':'desk'):this.level?'upper':'counter'
 },
 guide(id,silent=false){
  const r=this.hall;if(!r||!this.points[id])return;
  const [name,x,y,z]=this.points[id],p=r.v(x,y,z);
  Journey.navigate(name,p.x,p.z,true);
  const o=Journey.objective;o.inside=id;o.y=p.y;r.plan??=meiPlan(r);
  o.course=new LibraryRoute(r,x,y,z);Journey.updateRoute();drawMap();
  if(!silent)notice(name+'　·　沿绿色圆点步行')
 },
 visit(id='canteen'){
  const r=this.hall;if(!r)return;
  const [x,y,z,a]=({
   canteen:[-1.35,1.883,33.22,.043],eastmeal:[45.18,1.484,13.661,-PI/2],
   lunch:[0,2.023,-7.416,0],snack:[9.91,6.172,-7.451,0],
   stairs:[-6.43,1.952,13.821,0],dine:[1.74,2.022,1.214,PI/2]
  })[id];
  Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const p=r.v(x,y,z);goto(view(p.x,p.y,p.z,p.x,p.z-13,p.y),0);
  yaw=r.site.angle+a;walkMode(true);pitch=id==='canteen'?.087:id==='dine'?-.19:id==='stairs'?.153:-.042;
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  if(id==='canteen'||id==='eastmeal'){
   Journey.navigate('梅园食堂',582.48,337.421,true);
   notice('梅园食堂　·　W 走进门厅，沿绿色圆点取餐')
  }else notice('梅园食堂　·　X 互动　N 楼层导览')
 },
 order(windowId){
  const p=StreetLife.people.find(p=>p.id==='meal-'+['cook','lan','tea'][windowId]);
  if(p)return StreetLife.talk(p);
  this.choose([0,2,3][windowId])
 },
 chat(p,say,bye){
  const k=p.id.slice(5),vendor=p.vendor;
  const go=(id,t)=>[t,()=>this.guide(id)];
  const home=go('south','怎么从正门出去？'),tip=go(this.next(),this.status==='empty'?'回收台在哪儿？':this.busy?'帮我找个座位':'附近有什么好吃的？');
  const order=d=>[this.dishes[d],()=>this.choose(d)];
  if(vendor&&this.busy){say(this.status==='empty'?'吃好了吗？走之前，把托盘和餐具一起放到回收台吧。':'慢慢吃，先把手上的这份吃完吧。',[tip,home,bye]);return}
  if(k==='cook')say('想吃点什么？番茄牛腩是早上开始炖的。刚煎好的牛排也来得及，配西兰花和小土豆。',[order(0),order(1),go('tea','想去二楼的鲜奶吧'),bye]);
  else if(k==='lan')say('今天的香菇烧得很入味。配一份炒青菜、一碗饭？',[order(2),go('tea','先去隔壁买点心'),bye]);
  else if(k==='tea')say('新一盘桂花糕刚切好，还热着。来一份配鲜奶吗？',[order(3),go('upper','先去吃饭'),bye]);
  else if(k==='fan')say('欢迎来梅园。正前方是百变厨房。左手边的楼梯上去是自选快餐和鲜奶吧，餐盘就近回收。',[tip,go('upper','带我去二楼看看'),go('tea','鲜奶吧怎么走？'),bye]);
  else if(k==='gui')say('光从天窗落到南门的地上，拍张照应该很好看。吃完饭要去东门环岛取景吗？',[tip,home,['一起看采风册',()=>FieldNotes.album()],bye]);
  else if(k==='jing')say('我在等读书会的同学。每次去图书馆前，我们都在这儿集合。',[tip,go('tea','鲜奶吧在哪边？'),home,bye]);
  else if(k==='hao')say('我刚游完五十米，饿得能吃两份。你也从泳馆过来的吗？',[tip,go('tea','想喝点东西'),bye]);
  else say(p.floor?'这里坐着能看见门厅的天窗。今天的桂花糕不错，你试过吗？':'那边还有空桌。坐下来聊会儿吧，今天从哪座校门进来的？',[tip,home,bye])
 },
 choose(id){
  if(this.busy){this.guide(this.next());return}
  this.orderId=id;this.status='food';this.clock=0;this.steps=0;this.eating=0;
  if(!Avatar.mode)pitch=-.428;
  MealProps.prepare(this.hall);MealProps.setDish(id);
  this.guide(this.next(),true);
  notice(this.dishes[id]+'　·　端好餐盘，跟着圆点走到六号桌按 X')
 },
 table(b,dir){
  if(b.taken.includes(dir))dir*=-1;
  if(b.taken.includes(dir)){notice('这张桌子坐满了，请选附近的空位');return}
  const r=this.hall;
  const pos=Venues.local(r.site,camera.position);
  const slot=pos.x>b.x?1:-1,x=b.x+.462*slot;
  const chair=r.v(x,b.y+1.255,b.z+.748*dir);
  Venues.sit(chair,r.site.angle+(dir<0?PI:0));
  Object.assign(Venues.seat,{dining:true,dir,b,x});
  this.clock=0;this.eating=0;pitch=Avatar.mode?-.291:-.698;
  if(Avatar.mode)yaw=Venues.seat.facing+(dir<0?1:-1)*1.873;
  if(Journey.objective?.course?.room===r)Journey.abortRoute(true);
  if(this.status==='food')notice('已放好餐盘　·　X 吃一口，移动键起身');
  else notice(this.status==='empty'?'吃饱了　·　X 起身去回收台':'在餐厅休息　·　X 或移动键起身')
 },
 seatAction(){
  if(this.status==='food')return {name:this.eating>0?'品尝中…':'吃一口　'+this.steps+' / 3',run:()=>this.bite()};
  return {name:'起身',run:()=>Venues.stand()}
 },
 bite(){
  if(!this.seated||this.status!=='food'||this.eating>0)return;
  this.eating=1.31;this.clock=0
 },
 finishBite(){
  this.steps++;
  if(this.steps>=3){
   this.status='empty';
   if(this.lunchRoom){notice('吃好了　·　起身后请把托盘放到绿色回收台');return}
   const record=this.stamps|(1<<this.orderId);
   this.localStamps=record;
   try{localStorage.setItem('campus.mei.v1',String(record))}catch{}
   notice('吃好了　·　X 起身，餐具送回回收台')
  }
 },
 stand(){
  if(!this.busy)return;
  this.eating=0;
  if(this.lunchRoom&&SeaWalk.next(this.lunchRoom,'stand'))return;
  if(this.lunchRoom){notice(this.status==='empty'?'请把餐具送到绿色回收台':'可以换个座位继续吃');return}
  this.guide(this.next(),true)
 },
 returnDish(j){
  if(!this.busy){notice('餐具回收台　·　N 查看取餐窗口');return}
  if(this.status!=='empty'){this.guide(j?'seat':'desk');notice('先找张空桌坐下吃饭吧');return}
  const dish=this.dishes[this.orderId];
  this.reset();
  if(Journey.objective?.course?.room===this.hall)Journey.abortRoute(true);
  notice('已归还餐盘　·　'+dish+'　·　已尝过 '+this.tasted+' / 4 份餐点')
  const stamps=document.createElement('p');stamps.className='mealStamps';stamps.textContent=this.dishes.map((d,i)=>((this.stamps&(1<<i))?'✓ ':'○ ')+d).join('　');panel.append(stamps);
 },
 reset(){
  if(typeof MealProps!=='undefined')MealProps.clear();
  if(this.lunchRoom)SeaWalk.next(this.lunchRoom,'reset');
  this.lunchRoom=null;this.special=null;
  this.steps=0;this.status='none';this.orderId=-1;this.eating=0;this.clock=0
 },
 frame(dt,p,inside){
  if(this.busy&&(!walking||(this.lunchRoom?!inside:p.y<-.53||Math.abs(p.x)>39||p.z>26.8||p.z< -24))){
   this.reset();notice('离开餐厅　·　餐具已自动归还')
  }
  if(!inside||!StreetLife.active)return;
  this.clock+=dt;
  if(this.eating>0&&this.seated){
   this.eating=Math.max(0,this.eating-dt);
   if(!this.eating)this.finishBite()
  }
  if(typeof MealProps!=='undefined')MealProps.update(p,dt)
 }
};

// Tile graph at 50 cm per cell. The stairs belong to the lower layer until
// the final tread, so a route crosses levels at exactly one landing.
function meiPlan(r){
 const width=151,depth=87,count=width*depth;
 const toId=(u,v,l)=>Math.round(u*2)+75+width*(31+Math.round(v*2))+count*l;
 const at=id=>[(id%width-75)*.5,(Math.floor(id%count/width)-31)*.5,Math.floor(id/count)];
 const free=new Uint8Array(count*2);
 const inSteps=(u,v)=>u>=-8.11&&u<=-4.71&&v>=0&&v<=10.799;
 const levelAt=(u,v,l)=>l?4.38:inSteps(u,v)?r.stepY(v):.18;
 const grid=(x,y,z)=>[clamp(x,-34.5,35),clamp(z,-9,23.5),y>2.82&&(!inSteps(x,z)||z>9.21||z<.125)?1:0];
 for(let id=0;id<free.length;id++){
  const [x,z,l]=at(id);
  if(Math.abs(x)>34.925||z< -9||z>23.5)continue;
  if(l&&(Math.abs(x)<12.35&&z>15.13||x< -4.35&&x> -8.55&&z>0&&z<9.343))continue;
  if(!l&&inSteps(x,z)&&z===0)continue;
  free[id]=1
 }
 for(const [x,z,w,d,y,h] of r.collision){
  for(let a=Math.ceil((x-w/2-.334)*2);a<=Math.floor((x+w/2+.334)*2);a++){
   if(Math.abs(a)>71)continue;
   for(let b=Math.ceil((z-d/2-.332)*2);b<=Math.floor((z+d/2+.332)*2);b++){
    if(b< -20||b>48)continue;
    for(const l of [0,1]){
     let g=levelAt(a/2,b/2,l);
     if(g+.11<y+h&&g+1.896>y)free[toId(a/2,b/2,l)]=0
    }
   }
  }
 }
 for(const p of r.npc){
  const a=Venues.local(r.site,p),l=a.y>3?1:0;
  for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
   const n=toId(a.x+x/2,a.z+z/2,l),[u,v]=at(n);
   if(Math.hypot(u-a.x,v-a.z)<.645)free[n]=0
  }
 }
 const graph=new Array(free.length),links=new Map();
 for(let x=-7.5;x<=-5.5;x+=.5){
  const low=toId(x,.5,0),high=toId(x,0,1);
  if(free[low]&&free[high]){links.set(low,high);links.set(high,low)}
 }
 for(let id=0;id<free.length;id++){
  if(!free[id])continue;
  const ns=graph[id]=[],y=levelAt(...at(id));
  for(const k of [1,-1,width,-width,width-1,width+1,-width-1,-width+1]){
   const n=id+k;if(!free[n])continue;
   if(Math.abs(k)!==1&&Math.abs(k)!==width){
    const a=k>0?width:-width;
    if(!free[id+a]||!free[n-a])continue
   }
   if(Math.abs(levelAt(...at(n))-y)>.41)continue;
   ns.push(n)
  }
  if(links.has(id))ns.push(links.get(id))
 }
 return {toId,at,levelAt,grid,width,depth,count,graph,free}
}
Mealtime.floorMap=function(c,w,h){
 const r=this.hall,p=Venues.local(r.site,camera.position),l=this.level,s=w/42;
 c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-p.x,-p.z);
 c.fillStyle='#e7e6d9';c.fillRect(-35.6,-10.04,71.2,34.3);
 if(l){c.fillStyle='#4b6560';c.fillRect(-12.32,15.68,24.51,8.61)}
 for(const [x,z,a,b,y,ht] of r.collision){
  const ground=r.floors[l];if(ground+1.85<y||ground+.1>y+ht)continue;
  c.fillStyle=ht>2.9?'#577b77':ht>1?'#bd6c42':'#c4a077';c.fillRect(x-a/2,z-b/2,a,b)
 }
 c.fillStyle='#fff9ef';c.fillRect(-8.11,.5,3.49,10.46);
 c.fillStyle='#8b9185';for(let j=0;j<13;j++)c.fillRect(-8.11,.5+.772*j,3.445,.342);
 const path=Journey.objective?.course?.path;
 if(path?.length)road(c,path.map(point=>{const v=Venues.local(r.site,point);return [v.x,v.z]}),.675,'#00a687');
 for(const [id,[name,x,y,z]] of Object.entries(this.points)){
  if((y>3?1:0)!==l)continue;
  c.fillStyle='#17434b';c.beginPath();c.arc(x,z,1.413,0,tau);c.fill();
  c.fillStyle='#fff';c.textAlign='center';c.font='bold 1.834px sans-serif';
  c.fillText(({counter:'取',upper:'取',tea:'奶',desk:'餐',seat:'餐',back:'还',collect:'还',south:'南',east:'东'})[id],x,z+.659)
 }
 c.restore();c.save();c.translate(w/2,h/2);c.rotate(yaw-r.site.angle);
 poly(c,[[[0,-13],[9,10],[0,6],[-9,10]]],'#01e8c2','#153945',2);
 c.restore();$('scale').textContent='梅园　·　'+(l+1)+'F　N 导览'
};
