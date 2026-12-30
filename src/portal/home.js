'use strict';
(()=>{
 const get=id=>document.getElementById(id);
 const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
 const root='CampusFlight.html',asset='gallery/';
 const schools={
  seu:['东南大学','九龙湖校区','南京','NANJING','南工路 · 东门','从东门开上南工路，穿过树荫，去环岛旁的体育馆。','林夏','court','gate','东南大学'],
  xdu:['西安电子科技大学','南校区','西安','XI’AN','内环南路','沿梧桐大道寻找钟塔，跟黎阳去图书馆拍一组照片。','黎阳','library','zhong','西安电子科技大学'],
  nwpu:['西北工业大学','长安校区','西安','XI’AN','东门 · 启真湖','沿着何尊广场走到启真湖，进图书馆找个靠窗的座位。傍晚去启翔湖看黑天鹅和远处的秦岭。','秦晓','sail','nwpu','西北工业大学'],
  nus:['新加坡国立大学','肯特岗校区','新加坡','SINGAPORE','Kent Ridge Crescent','穿过 E4 的庭院，搭电梯去七层，或去大学城看一场日落。','Priya','library','utown','新加坡国立大学'],
  ntu:['南洋理工大学','云南园校区','新加坡','SINGAPORE','Nanyang Drive','从南洋大道出发，和 Ryan 一起找蜂巢的天井。','Ryan','hive','hive','南洋理工大学']
 };
 const cards=[
  ['ball','体育馆','罚球线前','按住空格，指针到绿色区域时松手。投完十球，看看个人纪录。','visit=hoops&avatar=1'],
  ['pool','游泳馆','第五泳道','按 X 下水，W 向前游。留一点体力给最后十米的冲刺。','visit=lane&avatar=1'],
  ['meals','梅园食堂','六号桌的午餐','找师傅点餐，跟着绿点端到六号桌，饭后记得回收餐盘。','visit=lunch&avatar=1'],
  ['desks','李文正图书馆','迟到的影集','从东门接上林夏，跟她交谈，再一起把影集送回图书馆。','drive=sedan&dest=library&friend=lin'],
  ['cycle','南工路','骑车去兜风','用 W 踩踏，按住 Shift 加速。想停下来走走时，按 Y 还车。','ride=bike&avatar=1'],
  ['car','第一人称','坐进驾驶位','留意仪表、导航和实时后视镜。停稳后按住 S，试试倒车。','drive=sedan&camera=cockpit&dest=library'],
  ['rain','雨夜','夜行南工路','下雨时提前松开油门，用 U 在自动、快速和关闭雨刷之间切换。','drive=sedan&season=rain&light=night&camera=cockpit&dest=arena'],
  ['frost','冬季','雪落九龙湖','开着山岚 SUV 驶入黄昏，沿导航去看看图书馆前的雪。','drive=suv&season=winter&light=gold&dest=library']
 ];
 const places=Object.keys(schools);
 const controls=['vehicle','cameraMode','season','light','quality','roleChoice','lookChoice','tintChoice','studioChoice'];
 let active='seu',lastImage='seu-sl63-summer-day';
 /*EXTRA*/
 const remember='campus.departure.v1';
 try{
  const snap=JSON.parse(localStorage.getItem(remember)||'{}');
  if(places.includes(snap.key))active=snap.key;
  for(const id of controls)if([...get(id).options].some(o=>o.value===snap[id]))get(id).value=snap[id]
 }catch{}
 // The old landing page persisted "standard" even on first visit.
 // Migrate that default once. Keep explicit settings made in the game.
 function syncGraphics(){
  try{
   const q=localStorage.getItem('cf.graphics');
   if(['auto','0','1','2'].includes(q))get('quality').value=q;
   else if(get('quality').value==='1')get('quality').value='auto'
  }catch{}
 }
 syncGraphics();
 if(places.includes(location.hash.slice(1)))active=location.hash.slice(1);
 for(const key of places){
  const [name,district,city,en,,,,,cover,label]=schools[key];
  const b=document.createElement('button');
  b.className='station';b.id='choose-'+key;b.type='button';b.setAttribute('aria-label',name+' '+district);
  b.innerHTML='<img alt="" src="'+asset+cover+'.webp"><span><em>'+key.toUpperCase()+'　/　'+city+'</em><b>'+label+'</b></span><i>'+icon('check')+'</i>';
  b.onclick=()=>{
   active=key;
   if(location.hash!=='#'+key)try{history.replaceState(null,'','#'+key)}catch{}
   refresh()
  };
  get('campuses').append(b)
 }
 addEventListener('hashchange',()=>{
  const key=location.hash.slice(1);
  if(places.includes(key)&&active!==key){active=key;refresh()}
 });
 for(let i=0;i<cards.length;i++){
  const [art,kicker,title,text,query]=cards[i],a=document.createElement('a');
  a.className='take';a.id='pick-'+art;
  a.innerHTML='<div><img alt="" loading="lazy" src="'+asset+art+'.webp"><em>0'+(i+2)+'　/　'+kicker+'</em></div>'+
   '<div><div><h3>'+title+'</h3>'+icon('rightarrow')+'</div><p>'+text+'</p></div>';
  get('picks').append(a)
 }
 function refresh(){
  const [title,district,city,en,street,teaser,friend,frame]=schools[active];
  const state=Object.fromEntries(controls.map(k=>[k,get(k).value]));
  const {quality:q,vehicle:drive,cameraMode,season,light}=state;
  try{localStorage.setItem(remember,JSON.stringify({key:active,...state}))}catch{}
  for(const key of places)get('choose-'+key).setAttribute('aria-pressed',String(active===key));
  const seu=active==='seu',tropic=['ntu','nus'].includes(active);
  const cover=[active,drive,season,light].join('-');
  for(const link of document.querySelectorAll('a[href*="atlas.html"]'))
   link.hash=active+(season==='winter'?'-winter':'');
  const image=get('scene');
  if(lastImage!==cover){
   lastImage=cover;
   image.onload=()=>{image.classList.remove('flash');void image.offsetHeight;image.classList.add('flash')};
   image.src=asset+'garage/'+cover+'.webp'
  }
  image.alt=title+district+'的游戏街景示例';
  get('school').textContent=title;get('district').textContent=district;
  get('school').parentElement.classList.toggle('long',title.length>5);
  get('place').textContent=city+'　/　'+active.toUpperCase()+'　·　'+en;
  get('teaser').textContent=teaser;
  get('street').textContent=street;
  get('num').textContent='0'+(places.indexOf(active)+1);
  get('season').querySelector('[value=winter]').textContent=tropic?'雨季':'冬雪';
  get('compare').lastChild.textContent=tropic?'晴雨对照':'夏冬对照';
  const launch=(params,key=active)=>root+'?'+new URLSearchParams({...roleParam(),...params})+'#'+key;
  const start={q,season,light,drive,...(cameraMode?{camera:cameraMode}:{})};
  get('drive').href=launch(seu?{...start,dest:'arena'}:start);
  get('fly').href=launch({q,season,light});
  setupDepartures(q,season,light,launch);
  get('meet').textContent='找'+friend+'合影 ';
  get('meet').insertAdjacentHTML('beforeend',icon('rightarrow'));
  get('meet').href=launch({q,season,light,meet:1,avatar:1});
  get('shoot').textContent='跟'+friend+'采风';
  get('shoot').insertAdjacentHTML('afterbegin',icon('camera'));
  get('shoot').href=launch({...start,friend:'host',frame});
  get('shuttle').href=launch({...start,drive:'sedan',ride:'shuttle'},'seu');
  for(const [art,,,,query] of cards){
   const args=Object.fromEntries(new URLSearchParams(query));
   get('pick-'+art).href=launch({q,season,light,...args},'seu')
  }
 }
 for(const id of controls)get(id).onchange=refresh;
 get('quality').onchange=()=>{
  try{localStorage.setItem('cf.graphics',get('quality').value)}catch{}
  refresh()
 };
 const comparison=get('seasons'),divider=get('divide');
 const positions={xdu:1,seu:2,nus:14,ntu:1,nwpu:1};
 let comparisonMode=0;
 function split(){
  const n=+divider.value;
  get('split').style.setProperty('--seam',n+'%');
  divider.setAttribute('aria-valuetext',get('nearView').dataset.name+' '+n+'%，'+get('farView').dataset.name+' '+(100-n)+'%')
 }
 function compare(index){
  comparisonMode=index;
  const air=index===1,dayNight=index===2,tropical=['nus','ntu'].includes(active);
  const [name,campus]=schools[active];
  get('compareTitle').textContent=name+' · '+(dayNight?'昼夜对照':tropical?'晴雨对照':'夏冬对照');
  ['streetMode','airMode','nightMode'].forEach((id,i)=>get(id).setAttribute('aria-pressed',String(i===index)));
  get('split').classList.toggle('sky',air);
  const vehicle=get('vehicle').value,camera=get('cameraMode').value;
  const q=get('quality').value;
  const left=dayNight?'白天':tropical?'晴日':'夏日';
  const right=dayNight?'夜晚':tropical?'雨季':'冬雪';
  const climate=dayNight?get('season').value:'summer';
  const sun=dayNight||air?'day':get('light').value;
  const set=(place,label,season,light)=>{
   const scene=get(place+'View');
   scene.dataset.name=label;
   const img=new Image();
   img.alt=name+campus+' · '+label;
   img.src=air?asset.replace(/gallery\/$/,'preview/')+active+'-'+season+'.jpg':
      asset+'garage/'+[active,vehicle,season,light].join('-')+'.webp';
   scene.replaceChildren(img);
   const args={...roleParam(),q,season,light};
   if(air)args.stop=positions[active];
   else{
    args.drive=vehicle;if(camera)args.camera=camera;
    if(active==='seu')args.dest='arena'
   }
   const link=get(place==='near'?'startNear':'startFar');
   link.href=root+'?'+new URLSearchParams(args)+'#'+active;
   link.innerHTML=label+(air?'飞行':'驾驶')+icon('go')
  };
  set('near',left,climate,sun);
  set('far',right,dayNight?climate:'winter',dayNight?'night':sun);
  get('compareText').textContent=campus+'　·　'+(air?'地标视角':get('vehicle').selectedOptions[0].textContent)+
    (tropical&&!dayNight?'。新加坡的冬季选项展示雨季。':'。左右为同一机位的游戏画面。');
  split()
 }
 get('compare').onclick=()=>{
  divider.value=50;compare(comparisonMode);comparison.showModal();divider.focus({preventScroll:true})
 };
 divider.oninput=split;
 ['streetMode','airMode','nightMode'].forEach((key,i)=>get(key).onclick=()=>compare(i));
 get('compClose').onclick=()=>comparison.close();
 comparison.onclick=e=>{if(e.target===comparison)comparison.close()};
 const box=get('cinema'),movie=box.querySelector('video');
 get('watch').onclick=()=>{box.showModal();movie.play().catch(()=>{})};
 get('close').onclick=()=>box.close();
 box.onclose=()=>movie.pause();
 box.onclick=e=>{if(e.target===box)box.close()};
 window.addEventListener('pageshow',refresh);
 refresh()
})();
