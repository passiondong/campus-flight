'use strict';
// One persistent mode rail shared across campuses. F/Enter still operates the nearest door.
class MobilityDock{
 static names={walk:'漫步',car:'驾驶',air:'直升机',jet:'矢量飞行',fly:'自由飞行'};
 static icons={
  more:'<circle cx="5" cy="12" r="1.25"/><circle cx="12" cy="12" r="1.25"/><circle cx="19" cy="12" r="1.25"/>',
  person:'<circle cx="12" cy="7.3" r="4.1"/><path d="M4 21v-1a7.5 6 0 0 1 16 0v1Z"/>',
  walk:'<circle cx="14" cy="4.25" r="2.14"/><path d="m6 13 2-4 5-2 2 5 4 1m-7-5-2 7 4 2 1.5 5M10 15l-1 3-4 3"/>',
  tank:'<path d="M6 14h12a3.5 3.5 0 0 1 0 7H6a3.5 3.5 0 0 1 0-7ZM2 14h20l-2-3H5l-3 3Zm5-3 1.5-5h5l2.5 5m-1.7-4 8-3m-16 13.5v.1m5.7-.1v.1m5.8-.1v.1"/>',
  car:'<path d="m4 10 2-5h12l2 5m-16 0h16l2 3v6h-4v-2H6v2H2v-6l2-3Zm1 3 3 1m11-1-3 1M2 9h2m16 0h2"/>',
  air:'<path d="M4 4h16m-8 0v4M4 18h14a4 4 0 0 0 3-6l-3-3a3 3 0 0 0-2-1h-5a4 4 0 0 0-4 4L2 9v4l5 2 1 3m3 0v3m6-3v3m-9 0h12m-5-13v5h6"/>',
  jet:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M9 6H6L2 16l5-2 2-4m6-4h3l4 10-5-2-2-4M9 17l-1 3m7-3 1 3m-4-2v4"/>',
  fly:'<path d="m3 10 18-7-7 18-3-8zM11 13 21 3"/>',
  lens:'<rect x="2" y="6.5" width="14" height="11.5" rx="2.5"/><path d="m16 10 6-3v11l-6-3Z"/>',
  arrow:'<path d="m7 10 5 5 5-5"/>',cross:'<path d="m6 6 12 12M6 18 18 6"/>',
  go:'<path d="m5 12 5 5 9-10"/>'
 };
 static icon(key,n=24){
  return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.77" stroke-linejoin="round" stroke-linecap="round" fill="none">'+this.icons[key]+'</svg>'
 }
 constructor(api){
  this.api=api;
  const icon=(s,n)=>MobilityDock.icon(s,n);
  this.items=['walk','car','air','jet','fly'];
  this.labels={walk:'第三人称或第一人称',car:'就近驶入可通行道路',air:'阿帕奇 AH-64E',jet:'双掌与脚底喷射升空',fly:'无载具，鸟瞰全景'};
  const el=this.el=document.createElement('nav');
  el.className='mobility';el.hidden=true;el.setAttribute('aria-label','交通和视角');
  el.innerHTML='<button type="button" aria-label="交通方式" class="mode-open" aria-expanded="false" aria-controls="modeList"><i></i><span>交通</span>'+icon('arrow',16)+'</button>'+
   '<button type="button" aria-label="切换视角" title="切换视角 (C)" class="mode-cam">'+icon('lens',20)+'<span>视角</span></button>';
  this.trigger=el.firstChild;this.cam=el.lastChild;
  const rail=this.rail=document.createElement('nav');
  rail.className='mode-rail';rail.setAttribute('aria-label','切换交通方式');rail.hidden=true;
  this.trigger.innerHTML=icon('more',20)+'<span>更多</span>';
  this.trigger.title='更多操作 (Shift + J)';this.trigger.setAttribute('aria-label','更多操作');
  this.trigger.onclick=()=>this.toggle();
  this.cam.onclick=()=>{this.cam.blur();api.cycle();this.refresh()};
  const curtain=this.curtain=document.createElement('div');
  curtain.className='mode-backdrop';curtain.hidden=true;
  const card=this.card=document.createElement('section');
  card.className='mode-list';card.id='modeList';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');card.setAttribute('aria-labelledby','modeHeading');
  curtain.append(card);
  card.innerHTML='<header><div><small>TRAVEL　/　CAMPUS</small><h2 id="modeHeading">更多操作</h2></div><button type="button" aria-label="关闭交通菜单">'+icon('cross',22)+'</button></header><div class="mode-options"></div><footer></footer>';
  this.footer=card.lastChild;this.footer.textContent=matchMedia('(pointer:coarse)').matches?'点底部按钮换交通方式，点镜头图标换视角。':'靠近载具按 F 或 Enter 上下。按 C 切换视角。';
  this.list=card.querySelector('.mode-options');
  const btn=card.querySelector('header button');btn.onclick=()=>this.close();
  curtain.onpointerdown=e=>{if(e.target===curtain){e.preventDefault();this.close()}};
  this.buttons=this.items.map((id,i)=>{
   const b=document.createElement('button');b.type='button';b.dataset.travel=id;
   b.innerHTML=icon(id,21)+'<span>'+MobilityDock.names[id]+'</span><kbd>'+(i+1)+'</kbd>';
   b.setAttribute('aria-keyshortcuts',String(i+1));b.title=MobilityDock.names[id]+' · '+this.labels[id]+' ('+(i+1)+')';
   b.onclick=()=>{b.blur();this.choose(id)};rail.append(b);return b
  });
  rail.append(this.trigger);document.body.append(el,rail,curtain);
  this.card.classList.add('more-tools');
  if(matchMedia('(pointer:coarse)').matches)this.footer.textContent='点底栏切换移动方式，拖动画面环顾四周。';
  addEventListener('keydown',e=>this.keys(e),true);
  this.busy=false;this.update()
 }
 person(show){
  const b=document.createElement('button');b.type='button';b.className='mode-person';
  b.title='选择角色 (F2)';b.setAttribute('aria-label','选择角色');
  b.innerHTML=MobilityDock.icon('person',19)+'<span>角色</span>';
  b.onclick=()=>{b.blur();show()};
  this.el.append(b)
 }
 get open(){return !this.curtain.hidden}
 refresh(){
  const now=this.api.mode();
  if(now!==this.current){
   this.current=now;this.rail.dataset.mode=now;
   this.buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(this.items[i]===now)))
  }
  if(this.dual!==RocketPilot.dual){
   this.dual=RocketPilot.dual;
   const option=this.buttons[3];
   option.querySelector('span').textContent=this.dual?'火箭背囊':'矢量飞行';
   option.title=this.dual?'火箭飞行兵 · 展开背囊 (4)':'矢量飞行 · 双掌与脚底喷射 (4)'
  }
  const focus=this.api.view();
  if(focus!==this.focus){
   this.focus=focus;this.cam.title='视角 · '+focus+' (C)';this.cam.setAttribute('aria-label','切换视角，当前'+focus);
   this.cam.lastChild.textContent=focus||'视角'
  }
 }
 update(){
  const hidden=this.api.hide();
  if(this.el.hidden!==!!hidden){
   this.el.hidden=this.rail.hidden=!!hidden;
   document.body.classList.toggle('with-rail',!hidden)
  }
  if(hidden){if(this.open)this.close();return}
  this.refresh()
 }
 tools(){
  const id=this.current;
  const rows=[
   ...({
    walk:[['findCar','找车','car'],['pedalNow','骑行','walk'],['walkNav','导航','fly'],['walkCard','借阅卡','person']],
    car:[['parkNow','下车','walk'],['roadButton','导航','fly'],['cruise','辅助巡航','car'],['laneReturn','回正','go'],['carOptions','车库','car'],['softTop','开合车顶','more']],
    air:[['airTake','起降','air'],['airTour','环校巡航','fly'],['airReturn','返航','go'],['airExit','离机','walk'],['airOptions','机库','air']]
   }[id]||[]),
   ...(['jet','fly'].includes(id)?[['home','全景','fly'],['tour','自动漫游','go']]:[]),
   ['poi','地标','fly'],['help','操作指南','more']
  ];
  this.list.replaceChildren();
  // Keep the five bottom modes stable. Surface the tracked vehicle next
  // to Free Play, including from on foot or in flight.
  const heavy=typeof Journey!=='undefined'&&Journey.driving&&Journey.display?.isTank;
  const option=document.createElement('button');
  option.type='button';option.dataset.tool=heavy?'roadster':'tank';
  option.innerHTML=MobilityDock.icon(heavy?'car':'tank',21)+'<strong>'+(heavy?'换跑车':'坦克 X7')+'</strong>';
  option.onclick=()=>this.choose(heavy?'roadster':'tank');
  this.list.append(option);
  for(const [key,title,kind] of rows){
   const action=document.getElementById(key);
   if(!action||action.disabled||action.hidden&&['airExit','softTop'].includes(key))continue;
   const b=document.createElement('button');b.type='button';b.dataset.tool=key;
   const s=['airTake','airTour','pedalNow','cruise'].includes(key)?action.querySelector('span')?.textContent:key==='parkNow'?action.lastChild.textContent:null;
   b.innerHTML=MobilityDock.icon(kind,19)+'<strong></strong>';
   b.lastChild.textContent=s||title;
   b.onclick=()=>{this.close();action.click()};this.list.append(b)
  }
  this.card.querySelector('small').textContent='CAMPUS  /  '+MobilityDock.names[id]
 }
 toggle(){
  if(this.busy||this.el.hidden)return;
  if(this.open){this.close();return}
  if(document.pointerLockElement)document.exitPointerLock();
  this.api.release();this.refresh();this.tools();this.curtain.hidden=false;
  this.trigger.setAttribute('aria-expanded','true');document.body.classList.add('mode-picking');
  (this.list.firstChild||this.card.querySelector('header button')).focus({preventScroll:true})
 }
 close(){
  document.body.classList.remove('mode-picking');this.curtain.hidden=true;this.trigger.setAttribute('aria-expanded','false');
  if(this.card.contains(document.activeElement)||document.activeElement===this.trigger)document.activeElement.blur();
  this.api.release()
 }
 async choose(id){
  if(this.busy||!this.items.includes(id)&&id!=='tank'&&id!=='roadster')return;
  this.close();
  if(id===this.api.mode()){this.api.same?.(id);return}
  this.busy=true;this.rail.setAttribute('aria-busy','true');this.el.classList.add('switching');
  try{await this.api.pick(id)}
  finally{this.busy=false;this.rail.removeAttribute('aria-busy');this.el.classList.remove('switching');this.current=null;this.update()}
 }
 keys(e){
  if(e.isComposing||e.keyCode===229||e.altKey||e.metaKey||e.ctrlKey)return;
  const index=Number(/^(Digit|Numpad)([1-5])$/.exec(e.code)?.[2]||0)-1;
  if(this.open){
   e.stopImmediatePropagation();
   const list=[...this.list.children,...this.footer.querySelectorAll("button"),this.card.querySelector('header button')];
   const i=list.indexOf(document.activeElement),b=list[i];
   if(e.key==='Escape'){e.preventDefault();this.close()}
   else if(e.key==='Tab'||e.key.startsWith('Arrow')){
    e.preventDefault();const dir=e.shiftKey||['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
    list[(i+dir+list.length)%list.length].focus()
   }else if(index>=0){e.preventDefault();if(!e.repeat)this.choose(this.items[index])}
   else if(e.key==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat)b?.click()}
   return
  }
  if(this.el.hidden||this.api.hide()||VehicleAction.editing(e)||e.repeat)return;
  if(index>=0||e.code==='KeyJ'&&e.shiftKey){
   e.preventDefault();e.stopImmediatePropagation();
   if(index>=0)this.choose(this.items[index]);else this.toggle()
  }
 }
}
