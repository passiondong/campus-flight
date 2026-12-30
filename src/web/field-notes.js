'use strict';
// All student characters and their conversations are fictional. The array keys
// refer to in-game landmark views and road targets in local campus coordinates.
const FieldNotes={
 students:{
  seu:['林夏','摄影社同学','lin',0x197d82,'社刊的跨页还差一组照片。我想从环岛出发，再去泳馆，天黑前到图书馆。'],
  xdu:['黎阳','志愿者','ye',0x8c4864,'来南校区拍几张建筑照吧。先去图书馆热热身，再试试钟塔的长焦和体育馆的广角。'],
  nus:['Priya','校园向导','maya',0x9d581e,'Hi！肯特岗的路有不少坡。我想从高处看看中央图书馆，再到 University Hall 和医学区。'],
  ntu:['Ryan','校园向导','jay',0x324977,'想看看南大的建筑吗？先找 The Hive 的天井，然后看看木结构长廊和湖边的风景。']
 },
 trips:{
  seu:[
   ['court',14,'东门的弧线','把环岛的绿篱放在前景，主馆银色外墙就像从树冠里探出来。',709.08,3.8],
   ['pool',15,'拱顶与泳道','往西边绕一点，把连续的弧形屋面留在光里。',664,-86],
   ['library',0,'风吹过书页','试试让广场中轴对准取景框的中线。到了黄昏，湖面也会入镜。',-143.9,-202.8]
  ],
  xdu:[
   ['library',2,'圆与直线','你从这边能看到图书馆的弧形立面。转动取景框，让它跟后面的长楼错开。'],
   ['clock',0,'广场尽头','塔钟会按北京时间走。拉远些，试着把两侧树列也留进照片里。'],
   ['arena',4,'两道天光','从侧上方看过去，能同时看到屋顶的采光带和旁边的训练馆。']
  ],
  nus:[
   ['library',0,'山坡上的书架','肯特岗的山路藏在树荫里。用一点俯角，可以把坡道和图书馆同时拍进去。'],
   ['hall',3,'廊下的微风','从屋顶往下看，走廊和树荫把建筑围出了好几块小天地。'],
   ['medicine',5,'校园东侧','这组楼从近处很难拍全。拉高一点，把后排的塔楼也带进来。']
  ],
  ntu:[
   ['hive',0,'天井之上','喜欢 The Hive 吗？它的圆塔围着一个天井。把视角抬高就能看清。'],
   ['gaia',1,'两片木色','两条弧线中间有一条很高的内廊。把镜头转到楼的一端试试。'],
   ['lake',6,'南大湖畔','湖边可以看到水面的倒影。逆着光拍，试着让一圈绿树留在画面下方。']
  ]
 },
 shots:new Map(),init:false,
 catalog(schoolKey=D.k){
  return this.trips[schoolKey].map(([code,i,title,tip,x,z],j)=>{
   const stop=itineraries[schoolKey][i];
   return {code,i,j,title,tip,stop,name:stop[0],campus:schoolKey,key:schoolKey+'-'+code,x:x??stop[1],z:z??stop[2]}
  })
 },
 get count(){return this.catalog().reduce((n,t)=>n+Number(this.shots.has(t.key)),0)},
 get target(){return Journey.objective?.field},
 get next(){const a=this.catalog();return a.find(t=>!this.shots.has(t.key))||a[0]},
 start(o,type){
  const spec=Motor.profiles[type],base=Journey.baseSlot(spec);
  if(!base)return null;
  const route=Journey.roads.route(base,{x:o.x,z:o.z});
  const first=route?.edges[0];if(!first)return base;
  const h=Math.atan2(first.c,-first.s);
  if(Math.hypot(base.x-first.x,base.z-first.z)>5.2||Journey.roads.obstacle(first.x,first.z,h,{spec}))return base;
  return {x:first.x,z:first.z,h}
 },
 restore(){
  if(this.init)return;
  this.init=true;
  for(const k of Object.keys(this.trips))for(const o of this.catalog(k)){
   try{
    const card=JSON.parse(localStorage.getItem('cloud.campus.frame.1.'+o.key));
    if(card?.url?.startsWith('data:image/jpeg;base64,')&&typeof card.when==='string')this.shots.set(o.key,card)
   }catch{}
  }
 },
 save(o,card){
  this.shots.set(o.key,card);
  try{
   localStorage.setItem('cloud.campus.frame.1.'+o.key,JSON.stringify(card));return true
  }catch{return false}
 },
 route(o=this.next,silent=false){
  if(!o||D.k!==o.campus)return;
  if(Companion.active)Companion.field=true;
  Journey.navigate('采风 · '+o.name,o.x,o.z,true);
  const target=Journey.objective;
  target.field=o;
  const place=Journey.route?.dest;
  if(place){
   target.stop={x:o.x,z:o.z};
   target.x=place.x;target.z=place.z
  }
  Journey.lastArrival=null;Journey.updateRoute(true);drawMap();
  if(!silent)notice(o.title+'　·　'+(Journey.driving?'K 巡航，到达后 F / Enter 下车':'靠近拍摄区后按 X'))
 },
 near(o=this.target){
  if(!o||o.campus!==D.k||!walking||Venues.current||Riding.active)return false;
  const at=camera.position,t=Journey.objective;
  const distance=(x,z)=>Math.hypot(x-at.x,z-at.z);
  return !!(distance(o.stop[1],o.stop[2])<72||distance(o.x,o.z)<31||t?.field?.key===o.key&&distance(t.x,t.z)<31)
 },
 action(){
  const o=this.target;
  if(!o||!this.near(o)||Companion.moving)return null;
  return {name:'航拍 · '+o.title,run:()=>CampusLens.enter(o)}
 },
 host(person,say,bye){
  const next=this.next,label=next.name;
  const choices=[['一起出发，你坐副驾',()=>Companion.begin(next)],['把'+label+'标在地图上',()=>this.route(next)],['看看采风册',()=>this.album()],bye];
  if(!Journey.driving)choices[0][0]='一起去'+label;
  say(this.students[D.k][4],choices)
 },
 dialog(say,bye){
  const o=this.target||this.next;
  const press=Journey.driving?
   ['按路线开过去',()=>{if(!this.target)this.route(o);if(!Journey.auto)Journey.toggleAuto()}]:
   this.near(o)?['就在这里起飞',()=>CampusLens.enter(o)]:['带我去拍照',()=>this.route(o)];
  const opts=[press,['选另一个拍摄地点',()=>this.album()],['我想自己逛一会儿',()=>Companion.end()],bye];
  if(D.k==='seu')opts.splice(2,0,['回到摄影社的影集',()=>{Companion.field=false;LibraryGame.missionRoute()}]);
  const text=this.count===3?'这组三张都收齐了！如果想换一张，可以回到拍摄地点重新取景。':
   this.target?o.tip:'下一站去'+o.name+'吧。'+o.tip;
  say(text,opts)
 },
 comment(){
  const o=this.target,t=Journey.turn;
  if(!o||!t)return;
  if(t.left<34)Companion.once(o.key+'exit','快到啦。停稳后按 F / Enter 下车，再按 X 进入航拍。');
  else if(t.progress>31&&t.left<550)Companion.once(o.key+'view',o.tip);
  else if(t.progress>16)Companion.once('side',tropic?'这边靠左行驶，注意坡顶的来车。按 C 可以换视角。':'路口慢一点，沿右侧车道走吧。按 C 可以换视角。')
 },
 album(tab=D.k){
  if(!Journey.ready)return;
  if(document.pointerLockElement)document.exitPointerLock();
  if(Journey.driving){Journey.auto=false;Journey.autoBrake=true}
  if(which==='journal')closePanel();
  if(!openPanel('journal','校园采风册'))return;
  this.restore();
  const menu=document.createElement('div');menu.className='journalTabs';panel.append(menu);
  for(const k of ['seu','xdu','nus','ntu','nwpu'])button(menu,schools[k].en,()=>this.album(k),k===tab?'selected':'');
  const own=tab===D.k;
  const subtitle=document.createElement('p');subtitle.className='streetTag';panel.append(subtitle);
  subtitle.textContent=schools[tab].sub+'　·　已收集 '+this.shots.size+' / 15';
  const prompt=document.createElement('p');prompt.className='noteLead';panel.append(prompt);
  prompt.textContent=own?'导航到拍摄区，步行时按 X 航拍。按 Z 可以随时打开本册。':'切换到这个校区后，就能从当地出发采风。';
  if(own&&!Companion.active&&StreetLife.active){
   const p=StreetLife.extras.find(v=>v.id===(D.k==='seu'?'lin':'host'));
   if(p)button(panel,'邀请'+p.name+'同行',()=>{
    Companion.begin(this.target||this.next)
   },'row streetActive',Journey.driving?'坐副驾，路上听介绍':'一起步行，按 F 或 Enter 可一起上车')
  }
  PairPhoto.entry(tab);
  for(const o of this.catalog(tab)){
   const card=this.shots.get(o.key);
   const group=document.createElement('section');group.className='noteEntry';panel.append(group);
   if(card){
    const prev=document.createElement('button');prev.className='notePaper';
    const img=document.createElement('img');img.src=card.url;img.alt=o.title;prev.append(img);
    prev.onclick=()=>this.page(o);group.append(prev)
   }
   const mode=own&&this.near(o)?'取景':'导航';
   button(group,(card?'✓ ':'0'+(o.j+1)+'  ')+o.title,()=>{
    if(!own){
     if(card)this.page(o);else notice('请在左上角切换至'+schools[tab].title);
     return
    }
    if(this.near(o))CampusLens.enter(o);else this.route(o)
   },'row',o.name+' · '+(own?(card?'重新':'')+mode:card?'查看卡片':'待拍摄'))
  }
 },
 page(o){
  const data=this.shots.get(o.key);if(!data)return;
  closePanel();openPanel('viewCard',o.title);
  const el=document.createElement('img');el.className='savedCard';el.src=data.url;el.alt=o.name;panel.append(el);
  const q=document.createElement('p');q.className='noteLead';q.textContent=o.tip;panel.append(q);
  button(panel,'下载这张明信片',()=>CampusLens.download(o,data.url),'row','浏览器中保存的预览图');
  if(o.campus===D.k)button(panel,'回到这个拍摄区',()=>this.route(o),'row');
  button(panel,'返回采风册',()=>this.album(o.campus),'row')
 }
};
