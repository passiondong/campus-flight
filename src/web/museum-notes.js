'use strict';
// These stories belong to the game. Exhibit positions and the reef
// animation are interpretive. Save only discovery codes on this device.
const MuseumNotes=(()=>{
 const chapters=[
  ['lkdino','三具长颈恐龙','jurassic','先在石台上找最小的一具 Twinky，再沿着另外两具的脊柱向上看。Prince、Apollonia 和 Twinky 都来自美国怀俄明州。','在玻璃围栏旁抬头，看看哪条尾巴伸得最高。'],
  ['lkcast','一圈圈长大的壳','fossil','顺着菊石中心的螺旋往外找。最外面这一圈最宽，突起的一道道肋纹也分得更开。','从支架的另一侧看壳口。'],
  ['lkbloom','雨林里的大王花','bloom','数一数红色大花的裂片，再走近一点看浅色的斑点。这里放大了花心，站在展台边就能看见中央的小孔。','在柜壁上找一片对称的蕨叶。'],
  ['lkwhale','Jubi Lee 的下颌','pec','这具骨架来自 2015 年在新加坡海域发现的雌性抹香鲸，身长 10.6 米。细长下颌上的牙齿是一眼就能认出的特征。','鲸骨区按翻修前的陈列设计，实际开放情况以馆方为准。'],
  ['lkreef','礁石之间','reef','观察两种鱼游过珊瑚时的转向。它们在不同的高度绕圈，偶尔会在玻璃前交会。这组活动模型是游戏里的想象展项。','沿展柜右侧的长楼梯可以上夹层。'],
  ['lkturtle','来自西格拉普的棱皮龟','shell','这件馆藏的记录可以追溯到 1883 年的新加坡西格拉普。绕到模型的背面，几条隆起的长棱从颈后一直延伸到尾部。','在展台侧后方，更容易看清背上的七道棱。'],
  ['lkdrawer','抽屉里的颜色','wings','这只抽屉放了三列蝴蝶模型。伸出两侧的翅膀便于对比花纹，左右成对的小斑点也更容易分辨。','点下方的收起按钮关上抽屉，离开时也会自动合上。']
 ];
 const key='campusFlight.lk.notes.1',marks=new Set();
 let saved=false;
 try{
  const v=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(v))for(const [code]of chapters)if(v.includes(code))marks.add(code);
  saved=true
 }catch(_){}
 function record(code){
  if(marks.has(code))return;
  marks.add(code);
  try{localStorage.setItem(key,JSON.stringify([...marks]));saved=true}catch(_){saved=false}
 }
 function node(parent,tag,text,cls){
  const el=document.createElement(tag);if(cls)el.className=cls;
  if(text)el.textContent=text;parent.append(el);return el
 }
 function page(title){
  if(which==='lkNotes')closePanel();
  openPanel('lkNotes',title,true);
  return node(panel,'section','','lkNotes')
 }
 function progress(el){
  const bar=node(el,'div','','lkStamps');
  bar.setAttribute('aria-label','观察进度 '+marks.size+' / '+chapters.length);
  chapters.forEach(([k,name],j)=>{
   const b=node(bar,'button',String(j+1).padStart(2,'0'),marks.has(k)?'seen':'');
   b.setAttribute('aria-label',(marks.has(k)?'重读':'前往')+' · '+name);
   b.title=name;b.onclick=()=>marks.has(k)?story(j,true):WalkIn.go(k)
  })
 }
 function illustration(el,kind,label){
  const ctx=canvas(512,256);MuseumPrint.draw(ctx,kind);
  ctx.canvas.className='lkPlate';ctx.canvas.setAttribute('role','img');ctx.canvas.setAttribute('aria-label',label);el.append(ctx.canvas)
 }
 function jump(el,code,label,sub='',primary=false){
  button(el,label,()=>WalkIn.go(code),primary?'row streetActive':'row',sub)
 }
 function badge(el){
  const c=canvas(960,1280),art=kind=>{const plate=canvas(512,256);MuseumPrint.draw(plate,kind);return plate.canvas};
  c.fillStyle='#193638';c.fillRect(0,0,960,1280);
  c.fillStyle='#f5e8cc';c.fillRect(30,30,900,1220);
  c.fillStyle='#a0492c';c.font='600 22px Georgia';c.fillText('C A M P U S   F L I G H T      /      N U S',68,98);
  c.font='bold 60px Georgia';c.fillStyle='#223d38';c.fillText('Notes from Kent Ridge',64,178);
  c.font='bold 28px sans-serif';c.fillText('李光前自然历史博物馆    ·    七组观察记录',68,239);
  c.drawImage(art('jurassic'),68,277,824,357);
  for(let i=1;i<=6;i++)c.drawImage(art(chapters[i][2]),68+(i-1)%2*421,651+Math.floor((i-1)/2)*172,403,157);
  c.fillStyle='#7c422b';c.font='italic 23px Georgia';c.fillText('Virtual visit     /     Singapore                                          07   of   07',69,1205);
  const a=node(el,'a','保存观察明信片 ↓','lkDownload');a.download='Kent-Ridge-Field-Notes.png';a.href=c.canvas.toDataURL('image/png')
 }
 function book(){
  const el=page('博物馆观察手册');
  MuseumMap.sheet(el);
  node(el,'p',marks.size===chapters.length?'集齐 7 枚印章 · 纪念明信片已解锁':'点图上编号直达展品。阅读展签，集齐 7 枚印章可保存明信片。','streetText');
  progress(el);
  if(marks.size===chapters.length)badge(el);
  chapters.forEach(([k,name],i)=>{
   const read=marks.has(k);
   button(el,(read?'✓  ':'0'+(i+1)+'  ')+name,()=>read?story(i,true):WalkIn.go(k),'row',read?'重读笔记':i<5?'前往一层':'前往夹层 1M')
  });
  node(el,'p',saved?'进度保留在此浏览器。':'浏览器限制了存储，进度只在本次游戏中保留。','streetTag');
  jump(el,'lkwalk','从入口步行参观');jump(el,'lkheritage','夹层 · 切换展厅灯光');
  jump(el,'lkback','带路回馆前广场')
 }
 function story(i,review=false){
  const [code,title,art,desc,tip]=chapters[i],fresh=!marks.has(code);
  if(!review)record(code);
  const el=page(title);
  node(el,'p',(fresh?'新印章  ·  ':'观察记录  ·  ')+marks.size+' / 7　│　'+(i<5?'01  生物多样性展厅':'1M  自然史展廊'),'streetTag');
  illustration(el,art,title);
  node(el,'p',desc,'streetText');node(el,'p',tip,'lkTip');
  progress(el);
  if(!review&&i===6)button(el,'收起标本抽屉',()=>{HistoryGallery.live().archive.open=false;closePanel()},'row');
  if(!review&&i===0)button(el,'更换恐龙展厅灯光',lights,'row');
  if(marks.size===chapters.length)badge(el);
  else{
   let j=(i+1)%chapters.length;
   while(marks.has(chapters[j][0]))j=(j+1)%chapters.length;
   jump(el,chapters[j][0],'下一站 · '+chapters[j][1],'直接前往展台',true)
  }
  button(el,'查看观察手册',book,'row');
  if(review)jump(el,code,'回到这件展品旁');
  if(i===3)jump(el,'lkribs','换到鲸骨侧面');
  if(i===4)jump(el,'lkbridgewalk','走长楼梯到夹层');
  if(i===0){jump(el,'lkseawalk','步行去看抹香鲸');jump(el,'lkloftwalk','沿旋梯寻找标本抽屉')}
  button(el,'继续看展',closePanel,'row')
 }
 const names=['自动轮换','深海蓝','紫罗兰','琥珀红','月光白'];
 function lights(){
  const r=HistoryGallery.live();if(!r)return;
  const el=page('恐龙展厅灯光');
  node(el,'p','沿蓝色展墙，看长颈和尾椎的投影。选择一种灯光，或每 28 秒自动换色。','streetText');
  names.forEach((name,j)=>{
   const b=button(el,(r.lkMood===j?'✓   ':'')+name,()=>{
    r.lkMood=j;closePanel();notice('展厅灯光 · '+name)
   },r.lkMood===j?'row streetActive':'row');
   const dot=node(b,'i');dot.style.background=['linear-gradient(120deg,#639afe,#ea4867)','#598af8','#ce88ff','#fa7041','#bedfff'][j]
  });
  jump(el,'lkbalcony','换到侧廊看投影');button(el,'观察手册',book,'row');jump(el,'lkbridgeback','沿长楼梯回一层')
 }
 function build(r,H){
  const bookButton=button(document.querySelector('.hud'),'馆内图  ↗',book,'glass lkOpen');
  bookButton.hidden=true;bookButton.title='打开馆内图与观察手册';
  const hidden=r.onHidden?.bind(r),remove=r.beforeRemove?.bind(r);
  r.onHidden=()=>{bookButton.hidden=true;hidden?.()};
  r.beforeRemove=()=>{bookButton.remove();remove?.()};
  r.bookButton=bookButton;
  const at=(x,y,z,d,s,f,extra=.618)=>r.action(x,y,z,d,s,f,0,extra);
  at(-27.036,0,-.426,3.756,'博物馆观察手册',book);
  at(-24.377,0,7.155,2.283,'博物馆观察手册',book);
  at(-26.706,0,10.549,1.638,'博物馆观察手册',book);
  for(let [x,z,i,d]of [
   [5.472,3.416,0,3.56],[-1.989,-.826,0,3.257],[-2.091,1.191,0,3.178],[15.609,-.931,0,3.215],
   [6.384,-5.102,0,2.852],[11.595,3.267,0,3.296],[-10.964,.834,1,3.398],[-11.348,-7.34,2,4.513],
   [20.703,-6.597,3,3.668],[24.297,-5.018,3,4.637],[28.841,-5.608,3,3.627],[26.378,-8.934,3,3.421],
   [24.144,4.667,4,3.381],[-11.67,-3.771,5,4.479]
  ])at(x,i===5?H:0,z,d,'观察 · '+chapters[i][1],()=>story(i),1.017);
  at(1.814,0,-12.698,3.148,'蝴蝶图版',()=>{
   const el=page('昆虫 · 蝴蝶');illustration(el,'wings','蝴蝶标本');
   node(el,'p','在鳞翅目图版上找一只蓝色蝴蝶，去夹层拉开抽屉，看看能否找到同样颜色的标本。','streetText');
   jump(el,'lkdrawer','去看抽屉里的蝴蝶','1M  自然史展廊',true);button(el,'观察手册',book,'row')
  });
  at(-15.728,H,4.692,2.826,'拉开标本抽屉',()=>{
   if(r.archive.open){r.archive.open=false;return}
   r.archive.open=true;story(6)
  });r.archive.trigger=r.actions.at(-1);
  for(let [x,z]of [[12.448,6.829],[7.698,6.807],[19.798,.571],[-6.485,1.823]])at(x,H,z,2.434,'恐龙展厅灯光',lights,1.256)
 }
 return {book,lights,build,seen:code=>marks.has(code)}
})();
