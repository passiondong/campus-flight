'use strict';
Object.assign(StreetLife,{
 closest(){
  if(!this.active||window.Hoops?.active||window.Aquatics?.active||Venues.seat||mapOpen||(!walking&&!Journey.driving))return null;
  const atWheel=Journey.driving,origin=Journey.pos;
  if(atWheel&&Math.abs(origin.v)>.43)return null;
  if(Companion.moving)return null;
  if(atWheel&&Companion.state==='ride')return Companion.who;
  if(atWheel&&Lifts.active&&Lifts.near&&Lifts.status==='wait'&&Lifts.waiting)return Lifts.waiting;
  let target=null,best=Infinity;
  for(const p of this.people){
   if(p.cross?.active)continue;
   if(p.responding||atWheel&&(p.walker||p.indoor))continue;
   const dx=p.x-origin.x,dz=p.z-origin.z,d=Math.hypot(dx,dz);
   if(d>(atWheel?9.67:p.walker?3.9:5.18)||Math.abs(camera.position.y-p.y-1.7)>(atWheel?2.15:1.75))continue;
   const face=(dx*Math.sin(yaw)-dz*Math.cos(yaw))/(d+.001);
   if(p.companion&&!atWheel&&face<-.125&&d>1.01)continue;
   if(face<-.25&&d>1.74&&!atWheel)continue;
   let valid=true;
   if(!atWheel){
    for(let j=1;j<5;j++){
     const x=origin.x+dx*j/5,z=origin.z+dz*j/5;
     if(solidHeight(x,z,origin.y)>origin.y-.18){valid=false;break}
    }
   }
   if(!valid)continue;
   const intent=!atWheel&&p.station?.index===0?Promenade.arrival(p,origin,face):0;
   const score=d+(1-face)*2.45-intent+(p.habit==='singer'&&face>.876?-.667:p.habit==='fan'?.304:0)+(p.walker?.27:0)+(p.companion?1.34:p.id==='lin'?-.4:0);
   if(score<best){target=p;best=score}
  }
  return target
 },
 highlight(){
  let tag=$('personTag');
  if(!tag){
   tag=document.createElement('div');tag.id='personTag';tag.hidden=true;
   document.querySelector('.hud').append(tag)
  }
  const p=this.hold||this.closest();
  if(!p||mapOpen||which&&which!=='talk'||this.hold||!p.rig)return hudHidden(tag,true);
  const a=new V(p.x,p.y+2.06*(p.s||1),p.z).project(Avatar.camera);
  const x=(a.x+1)*innerWidth*.5,y=(1-a.y)*innerHeight*.5;
  if(a.z<0||a.z>1||x<63||x>innerWidth-63||y<82||y>innerHeight-118)return hudHidden(tag,true);
  hudHidden(tag,false);tag.style.left=x+'px';tag.style.top=y+'px';
  const mission=p.id==='lin'&&LibraryGame.card.task!=='done'||p.id==='host'&&FieldNotes.count<3;
  tag.classList.toggle('story',mission);
  const value=mission?'◇  '+p.name:p.name;
  if(tag.textContent!==value)tag.textContent=value
 },
 interaction(){
  const p=this.closest();if(!p)return null;
  return {name:'和'+p.name+'交谈',run:()=>this.talk(p)}
 },
 tell(p,line,options){
  closePanel();openPanel('talk',p.name);
  this.hold=p;p.wait=p.inTalk=true;
  p.speech=SpeechCue.line(line);
  const note=document.createElement('div');note.className='chatRole';note.textContent=p.job+(p.indoor?'　/　'+(D.k==='nus'?KentTalk.place(p):p.id?.startsWith('arena-')?'九龙湖体育馆':p.id?.startsWith('pool-')?'九龙湖游泳馆':p.meal?'梅园食堂':'李文正图书馆'):'　/　'+school.sub);
  panel.append(note);
  const message=document.createElement('p');message.className='chatLine';message.textContent=line;panel.append(message);
  const choices=document.createElement('div');choices.className='chatReplies';panel.append(choices);
  if(PairPhoto.available(p)&&options.length<6){
   options=options.slice();
   const idx=options.at(-1)?.[1]?options.length:options.length-1;
   options.splice(Math.max(0,idx),0,['一起合张照吧',()=>PairPhoto.start(p)])
  }
  for(const [i,[text,fn]] of options.entries()){
   const btn=button(choices,text,()=>{closePanel();fn?.()},'chatChoice');
   const num=document.createElement('kbd');num.textContent=String(i+1);btn.prepend(num)
  }
 },
 talk(p){
  if(!p||!this.active)return;
  if(document.pointerLockElement)document.exitPointerLock();
  Journey.clearInput();if(Journey.driving){Journey.auto=false;Journey.autoBrake=true}
  else{
   const x=p.x-camera.position.x,z=p.z-camera.position.z;
   yaw=Math.atan2(x,-z);pitch=Math.atan2(p.y+1.49-camera.position.y,Math.hypot(x,z));
   manual()
  }
  this.conversations++;if(!p.bike&&!p.vendor&&!p.seated&&!p.site)p.rig?.wave();
  const say=(t,r)=>this.tell(p,t,r);
  const bye=['回头见',null];
  const photo=['附近哪里适合拍照？',()=>this.photoTip(p)];
  const greetings=['打声招呼',()=>{
   p.rig?.wave();p.greeting=2.9;
   say(winter?'天冷了，慢慢逛。图书馆里有座位可以歇会儿。':'嗨！你也来逛校园呀。进楼时别忘了看看两层之间的中庭。',[photo,bye])
  }];
  const route=['帮我标一下图书馆',()=>Journey.navigate('图书馆北门',-145,-128)];
  if(p.graduate){ZhishanShow.chat(p.graduate,say,photo,bye);return}
  if(D.k==='xdu'&&XidianArchive.chat(p,say,bye))return;
  if(D.k==='nwpu'&&NWPU.libraryChat(p,say,bye))return;
  if(p.habit&&Promenade.request(p,say,bye))return;
  if(p.lift){Lifts.talk(p,say,bye);return}
  if(p.id==='host'){
   if(Companion.active)Companion.dialog(say,bye);
   else FieldNotes.host(p,say,bye);
   return
  }
  if(p.id==='lin'){
   if(Companion.active){Companion.dialog(say,bye);return}
   const card=LibraryGame.card;
   const ride=[card.task==='done'?'一起去游泳馆吧':'一起去还书吧，你坐副驾',()=>Companion.begin()];
   if(card.task==='done'){
    say('影集的归还提醒收到了，谢谢你！我打算去游泳馆拍拱顶，一起去吗？',[['看看纪念章',()=>LibraryGame.badge()],ride,photo,['看看借阅卡',()=>LibraryGame.pocket()],bye]);
   }else if(card.task==='accepted'){
    say('麻烦你啦。图书馆北门进去，两边都有自助借还机。要是找不到路，我再帮你标一次。',[['重新标出目的地',()=>LibraryGame.missionRoute()],ride,['看看借阅卡',()=>LibraryGame.pocket()],photo,bye])
   }else say('同学，你去图书馆吗？我得赶去拍社团合照，能帮我把这本影集还到北门里的自助机吗？',[
    ['好，我顺路带过去',()=>LibraryGame.accept()],ride,['怎么去？',()=>say('从东门沿南工路开到环岛，走南工北路，在两江东路转向南边。也可以直接按 K，让车沿导航慢慢开。',[['接下影集',()=>LibraryGame.accept()],route,bye])],photo,bye
   ]);
   return
  }
  if(p.id?.startsWith('arena-')){Hoops.chat(p,say,bye);return}
  if(p.meal){Mealtime.chat(p,say,bye);return}
  if(p.id?.startsWith('pool-')){Aquatics.chat(p,say,bye);return}
  if(p.id==='librarian'){
   say('你好，这里是二楼服务台。身后的楼梯通往一楼，南门边也有自助机。想先找一本书，还是找个地方坐？',[
    ['看看推荐书目',()=>LibraryGame.browse('馆员推荐')],['找个自习位',()=>LibraryGame.go('table')],['楼层指引',()=>LibraryGame.info()],bye
   ]);return
  }
  if(p.seated&&/^hive[0-9]$/.test(p.id)&&D.k==='ntu'){
   const [line,key]=[
    ["我刚才想画下这间教室，才发现根本找不到直角。你上去过吗？从高处看，走廊也全是弧线。","hivesky"],
    ["我们把圆桌挪了挪，坐一圈刚好能看见彼此。我想趁休息去楼下吹吹风。","hiveread"],
    ["这里有两扇门，出门沿着栏杆往左走就是电梯。进来的时候我还以为自己在一楼。","hivelift"],
    ["我在做建筑速写。你要是想看另一种曲面，去艺术学院那边看看，草坡一直连到屋顶。","adm"],
    ["我在等同学。我们说好坐电梯上 B4，在弧形教室里碰头。","hiveclass"],
    ["你看地上的石条，顺着不同方向拐弯。去上面一层靠着栏杆看会更清楚。","hivelounge"],
    ["第一次来我也绕了两圈。这里临街这层叫 B5，往上坐五层电梯才是 L1。","hivelift"],
    ["刚把作业发出去，准备去云南园散步。石桥那头就能看见建校纪念碑。","gardenpath"],
    ["我们要做一个关于旧南大图书馆的展示。现在那栋楼是华裔馆，正门上方有块黑底金字的匾。","heritage"],
    ["楼上有一圈天井，阳光好的时候，一直能照到下面的桌上。","hivesky"]
   ][Number(p.id.at(-1))];
   const visit=k=>['去 '+WalkIn.points.ntu[k][0],()=>WalkIn.go(k)];
   say(line,[visit(key),visit(key==='hiveclass'?'hivecourt':'hiveclass'),photo,bye]);return
  }
  if(p.seated&&/^gaiastudy[0-7]$/.test(p.id)&&D.k==='ntu'){
   const i=Number(p.id.slice(-1));
   const visit=k=>['去 '+WalkIn.points.ntu[k][0],()=>WalkIn.go(k)];
   const lines=[
    '我喜欢这里的天窗。过了午后，光会从一排木梁慢慢挪到下一排。',
    '认路有个窍门，找有树的天井。两边长廊的弧度站在楼上最容易看出来。',
    '玻璃顶下面是自习区。你可以试试木格旁边那几张桌子，转身就能看见天井。',
    '东坡的入口比这里低几米，站到雨棚旁边，整面外墙的木格子就连起来了。'
   ];
   say(lines[i%4],[visit(i%2?'gaiaeast':'gaia'),visit(i%2?'garden':'hivecourt'),photo,bye]);return
  }
  if(p.seated&&/^riady[0-5]$/.test(p.id)&&D.k==='nus'){
   const [line,key]=[
    ['我在算一件事。太阳从圆顶斜照下来的时候，要过几分钟，影子才会越过这张桌子？','oculus'],
    ['刚从楼上下来。站在泳池边看过去，刚好能看到草坪对面那几层白色的露台。','riadypool'],
    ['来这边坐吧，楼上跑步机旁边能看见这儿。刚才我还隔着玻璃跟室友打了个招呼。','riadygym'],
    ['小组作业就差一张封面了。我们想从草坪那边拍，把整个圆顶都装进去。','riady'],
    ['沿着弧形走廊绕半圈，可以从上面看清楚天窗投在地上的格子。','riadygallery'],
    ['吃过饭再去看书吧。我喜欢教育资源中心靠草坪的几张桌子，风特别好。','terrace']
   ][Number(p.id.at(-1))];
   const visit=tag=>['去 '+WalkIn.points.nus[tag][0],()=>WalkIn.go(tag)];
   say(line,[visit(key),visit(key==='riadypool'?'green':'riadypool'),photo,bye]);return
  }
  if(p.seated&&/^ut[0-5]$/.test(p.id)&&D.k==='nus'){
   const pick=[
    ['我在剪一个校园短片。等到天快黑的时候，对面玻璃上的晚霞特别好看。','green'],
    ['我看书喜欢坐外面。想找个更安静的角落，可以去中央图书馆。','books'],
    ['我在画楼梯旁边的那棵树。你从草坪那边看，后面就是学习中心弯弯的屋檐。','green'],
    ['准备去广场和同学碰面。你也去吗？我们约在白色的屋架下面。','plaza'],
    ['刚写完报告。和我一起去看一眼中央图书馆门口的书墙吗？','central'],
    ['我在挑相册的封面。你觉得行政楼门前的草坪怎么样？','hall']
   ][Number(p.id[2])];
   const spot=code=>['去 '+WalkIn.points.nus[code][0],()=>WalkIn.go(code)];
   say(pick[0],[spot(pick[1]),spot(pick[1]==='green'?'plaza':'green'),photo,bye]);
   return
  }
  if(p.indoor&&D.k==='nus'){KentTalk.speak(p,say,photo,bye);return}
  if(p.indoor){
   const words=['我在找一本介绍校园建筑的书。要一起去书架看看吗？','沿着走廊往南走就是二楼大厅，靠墙的桌子比较安静。','我刚从自助机还完书。旁边有张书单，里面的摄影集不错。','我想去北门的窗边看看风景。你是来借书的吗？'];
   say(words[Number(p.id.at(-1))%4||0],[['一起看看书单',()=>LibraryGame.browse('同学推荐')],['带我去借还机',()=>LibraryGame.nearestKiosk()],['找个座位',()=>LibraryGame.go('table')],bye]);return
  }
  p.visits=(p.visits||0)+1;
  const near=list=>list.slice().sort((a,b)=>Math.hypot(a[1]-p.x,a[2]-p.z)-Math.hypot(b[1]-p.x,b[2]-p.z));
  const pin=([name,x,z])=>['去'+name,()=>{p.suggested=name;Journey.navigate(name,x,z)}];
  const again=p.visits===1?'':p.suggested?'又见面啦！去'+p.suggested+'的路找到了吗？':'又碰上了，逛得怎么样？';
  const scene=shower?'雨好像还没停，找个地方躲躲吧。':winter&&!tropic?'地上有雪，慢点走。':
   lights==='night'?'天都黑了，你还在外面呀。':lights==='gold'?'这一会儿光线正好，拍张照吗？':'你好呀，想去哪儿转转？';
  if(D.k==='seu'){
   if(p.id==='arrive'||p.id==='arrive2'){
    say(again||(p.id==='arrive'?'北门进去就是一楼，想还书就看门边的机器。':'从南广场上来就是二楼了。找服务台的话，穿过玻璃门就能看到。'),
     [['看看楼层图',()=>LibraryGame.info()],photo,greetings,bye]);return
   }
   const all=Journey.hints(),venues=near(all.slice(0,5));
   const friends={
    'crosswalk-0':['我在给校报拍东门的车流。站在这儿，能把斑马线和远处的体育馆一起拍进去。',3],
    'crosswalk-1':['我想画游泳馆的屋顶。站在楼上的看台，可以看清拱顶下面的结构。',2],
    'crosswalk-2':['我们刚比完十球罚篮。你也去试试？从体育馆东门进去，下到场地就到了。',3],
    xu:['刚跑完一圈，打算去游个五十米。第五泳道可以计时，你想试试吗？',2],
    gate:['沿南工路走就能看见体育馆。去罚球线的话，我给你指指路。',3],
    roadside:['上次在图书馆南边拍照，等到太阳快落山才按下快门。你也喜欢摄影吗？',1]
   };
   const passers=[
    ['我常去梅园一楼吃饭。端上餐盘先找六号桌，吃完别忘了把盘子送回去。',4],
    ['今天拿了本摄影集，刚从北门那台机器上借的。想去翻翻吗？',0],
    ['我跟室友约了比罚篮。上次第十个球在篮圈上转了半天，最后还是掉进去了。',3],
    ['你试过五十米计时没？我最近学会把冲刺留到后半程了。',2],
    ['走累了就去图书馆坐一会儿。南门进去是二楼，窗边有自习位。',1],
    ['我正想去梅园二楼买点喝的。一楼也能点餐，你饿不饿？',4],
    ['我最喜欢在二楼看泳池，水面会把光映到旁边的墙上。',2],
    ['体育馆能练罚球。刚才那个没投中的球，我看了三遍慢动作才知道松手太迟。',3]
   ];
   const [line,id]=friends[p.id]||passers[(Number(p.id.slice(4))||0)%passers.length];
   const alternate=venues.find(q=>q[0]!==all[id][0]&&q[0]!==p.suggested);
   const local=['附近还能去哪儿？',()=>say(scene,venues.slice(0,3).map(pin).concat([photo,bye]))];
   const text=again||(p.cross?.thanked?'刚才谢谢你停车让我先走。':'')+((shower||winter||lights==='night')&&p.walker?scene:'')+line;
   say(text,[pin(all[id]),pin(alternate),local,photo,bye]);return
  }
  const places=near(school.poi).slice(0,3);
  const local=places[0];
  const hint=local?'离这里最近的地标是'+local[0]+'，直线大约 '+Math.max(1,Math.round(Math.hypot(local[1]-p.x,local[2]-p.z)))+' 米。':'';
  say(again||scene+hint,[...places.map(pin),['看看附近的取景点',()=>FieldNotes.album()],bye])
 },
 photoTip(p){
  if(D.k!=='seu')return FieldNotes.album();
  this.tell(p,'南广场上看图书馆正门最完整。切到黄昏，走到大台阶下，按 P 就能保存一张没有界面的照片。',[
   ['一起去航拍吧',()=>Companion.active?FieldNotes.route():Companion.begin(FieldNotes.next)],
   ['标出图书馆南门',()=>Journey.navigate('图书馆南门',-138,-10)],
   ['切到黄昏',()=>{lights='gold';weather();window.StreetFX?.refresh();notice('已切到黄昏')}],
   ['谢谢',null]
  ])
 }
});
