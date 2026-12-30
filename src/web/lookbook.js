'use strict';
// Shared in-game dressing room. The portrait camera never changes the world
// camera. No frame callbacks, movement or firing while the dialog is open.
const Lookbook={
 styles:['full','face','run','walk','wave','pose'],
 get open(){return !!this.box?.open},
 labels:['轻装出发','漫步街巷','越野跑者','骑行爱好者','校园向导','户外摄影','游泳运动员 · 26 岁','体能教练 · 31 岁','创作歌手','外线射手','全能前锋','银幕演员'],
 setup(){
  const box=this.box=document.createElement('dialog');
  box.className='closet';box.setAttribute('aria-labelledby','castTitle');
  box.innerHTML=`<div class="closet-inner"><section class="cast-studio"><div class="cast-figure"><img alt="" hidden></div>
   <div class="cast-mark"><small>LOOK　/　<b>01</b></small><h2></h2><span></span></div>
   <div class="pose-nav"><button type="button">全身</button><button type="button">近景</button><button type="button">跑步</button><button type="button">步行</button><button type="button">挥手</button><button type="button" title="自动轮换拍照姿势，可暂停和旋转">摆拍</button></div>
   <div class="cast-time"><button type="button" aria-label="慢速播放">慢放</button><button type="button" aria-label="暂停动作">暂停</button></div>
   <div class="cast-session" role="group" aria-label="近景表情">
    <button type="button" data-facecue="rest">自然</button>
    <button type="button" data-facecue="smile">微笑</button>
    <button type="button" data-facecue="talk" title="按文字节奏演示口型，无配音">说话</button>
   </div>
   <div class="cast-loupe">
    <button type="button" aria-label="放大人像" title="放大人像" aria-pressed="false">
     <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/><path d="M8 3v5H3m14 0h-5V3M3 12h5v5m4 0v-5h5"/></svg>
     <span>大图</span>
    </button>
   </div>
   <div class="cast-prev-next" role="group" aria-label="切换人物">
    <button type="button" aria-label="上一位">‹</button><button type="button" aria-label="下一位">›</button>
   </div>
   <div class="cast-drag">拖动旋转　·　滚轮缩放</div>
   <button type="button" class="cast-share" aria-expanded="false" aria-controls="outfitShare">分享造型</button>
   <div id="outfitShare" hidden>
    <div><span></span><button type="button" aria-label="收起链接">×</button></div>
    <div><input type="text" readonly aria-label="可分享的造型链接"><button type="button">复制链接</button></div>
   </div>
  </section>
  <section class="cast-edit"><header><div><small>CAST　/　12</small><h2 id="castTitle">选择角色</h2></div><button type="button" class="cast-close" aria-label="关闭角色选择">`+MobilityDock.icon('cross',20)+`</button></header>
   <div class="cast-scroll"><div class="cast-tiles"></div>
    <div class="cast-line" role="group" aria-label="服装系列"><button type="button" data-range="new">潮流新款</button><button type="button" data-range="core">经典常穿</button><small></small></div>
    <div class="cast-wear" role="group" aria-label="服装"></div><p class="cast-color"></p><div class="cast-finish"></div><div class="cast-gear"><span>飞行装备</span><button data-unit="vector">手脚喷射</button><button data-unit="pack">双喷背囊</button></div></div>
   <button type="button" class="cast-ok"></button>
  </section></div>`;
  document.body.append(box);
  const get=(s)=>box.querySelector(s);
  this.stage=get('.cast-figure');this.img=get('.cast-figure img');this.mark=get('.cast-mark');
  this.note=get('.cast-color');this.ok=get('.cast-ok');
  const tiles=get('.cast-tiles'),palette=get('.cast-finish');
  this.people=PlayerStyle.ids.map((name,i)=>{
   const b=document.createElement('button');b.className='cast-card';b.type='button';b.dataset.look=name;
   const img=document.createElement('img');img.src=PlayerCards[name];img.alt='';img.draggable=false;
   const tag=document.createElement('span');tag.textContent=PlayerStyle.names[i];b.append(img,tag);tiles.append(b);
   b.onclick=()=>this.pick(i);return b
  });
  this.colors=PlayerStyle.tints.map((name,i)=>{
   const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',name);b.title=name;
   b.style.setProperty('--dye','#'+PlayerStyle.colors[i].toString(16).padStart(6,'0'));palette.append(b);
   b.onclick=()=>{this.tint=i;this.change()};return b
  });
  const wear=get('.cast-wear');
  this.suits=Atelier.names.map((name,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=name;
   b.dataset.outfit=Atelier.ids[i];
   if(!i)b.title='自动搭配角色招牌造型，雪天室外换冬装';
   b.onclick=()=>{this.outfit=i;this.change()};wear.append(b);return b
  });
  this.ranges=[...box.querySelectorAll('.cast-line button')];
  this.line=get('.cast-line small');
  this.ranges.forEach(b=>b.onclick=()=>this.range(b.dataset.range));
  this.send=get('.cast-share');this.flyout=get('#outfitShare');this.caption=get('#outfitShare span');
  this.link=get('#outfitShare input');this.copied=get('#outfitShare div:last-child button');
  this.send.onclick=()=>this.share(this.flyout.hidden);this.copied.onclick=()=>this.copy();
  this.link.onclick=()=>this.link.select();
  get('#outfitShare div:first-child button').onclick=()=>{this.share(false);this.send.focus()};
  this.cues=[...box.querySelectorAll('[data-facecue]')];
  this.cues.forEach((b,i)=>b.onclick=()=>this.cue(i));
  this.magnify=get('.cast-loupe button');
  this.magnify.onclick=()=>this.enlarge(!this.enlarged);
  this.steps=[...box.querySelectorAll('.cast-prev-next button')];
  this.steps.forEach((b,i)=>b.onclick=()=>this.pick((this.id+(i?1:-1)+this.people.length)%this.people.length));
  this.poses=[...box.querySelectorAll('.pose-nav button')];
  this.poses.forEach((b,i)=>b.onclick=()=>this.setPose(i));
  this.times=[...box.querySelectorAll('.cast-time button')];
  this.times[0].onclick=()=>{this.slow=!this.slow;this.updateTime()};
  this.times[1].onclick=()=>{this.hold=!this.hold;this.updateTime()};
  this.gear=[...box.querySelectorAll('.cast-gear button')];
  this.gear.forEach((b,i)=>b.onclick=()=>{this.dual=!!i;this.change()});
  this.ok.onclick=()=>{this.hide();RocketPilot.equip(this.dual);PlayerStyle.apply(this.id,this.tint,this.outfit)};
  get('.cast-close').onclick=()=>this.hide();
  box.oncancel=e=>{e.preventDefault();this.hide()};
  box.onpointerdown=e=>{if(e.target===box)this.hide()};
  this.setupStage();
  this.draw=this.draw.bind(this);
  try{this.build()}catch(e){console.warn('Still preview',e);this.still=true}
 },
 setupStage(){
  const el=this.stage,points=new Map();
  this.pointers=points;
  const dist=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
  const put=e=>points.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const base=()=>{
   if(points.size!==2)return;
   this.pinch=dist();this.initial=this.zoom
  };
  el.onpointerdown=e=>{
   e.preventDefault();el.setPointerCapture(e.pointerId);put(e);base()
  };
  el.onpointermove=e=>{
   const point=points.get(e.pointerId);if(!point)return;
   put(e);
   if(points.size===1){
    this.angle+=(e.clientX-point.x)*(this.pose===1?3.19:5.79)/el.clientWidth;
    if(this.pose===1&&this.zoom<=1.004)this.tilt=clamp((this.tilt||0)+(e.clientY-point.y)*3.6/el.clientHeight,-1.32,1.61);
    if(this.zoom>1.004)this.pan=clamp(this.pan+(e.clientY-point.y)*1.42/el.clientHeight/this.zoom,-.58,.58)
   }else if(points.size===2&&this.pinch>5)this.zoom=clamp(this.initial*dist()/this.pinch,1,2.25)
  };
  el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{points.delete(e.pointerId);base()};
  el.onwheel=e=>{
   e.preventDefault();e.stopPropagation();
   this.zoom=clamp(this.zoom*Math.exp(-clamp(e.deltaY,-174,174)*.00212),1,2.25);
   if(this.zoom===1)this.pan=0
  };
  el.ondblclick=()=>{if(this.pose!==1)this.setPose(1);else this.reframe()};
  el.setAttribute('title','拖动转动视角，双击人像回到初始角度')
 },
 shareLink(){
  // Share a reproducible public viewpoint. Never include private paths,
  // coordinates, unrelated URL parameters or local session information.
  const u=location.protocol==='file:'?new URL('https://passiondong.github.io/campus-flight/CampusFlight.html'):new URL(location.pathname,location.origin);
  const spots=Object.entries(WalkIn.points[D.k]);
  const d=([code,[name,x,z]])=>Math.hypot(x-camera.position.x,z-camera.position.z);
  const fallback={seu:'library',nus:'green',ntu:'hive',xdu:'tower',nwpu:'qizhen'}[D.k];
  const pick=walking?spots.sort((a,b)=>d(a)-d(b))[0][0]:fallback;
  const params={walk:pick,avatar:'on',player:PlayerStyle.ids[this.id],outfit:this.suits[this.outfit].dataset.outfit,
   tint:this.tint,studio:this.styles[this.pose]};
  if(this.pose===1&&this.expression)params.expression=this.cues[this.expression].dataset.facecue;
  if(this.pose===1&&this.enlarged)params.portrait='large';
  if(this.pose===1){
   const turn=Math.atan2(Math.sin(this.angle),Math.cos(this.angle));
   const arc=v=>Math.round(v*1e4)/1e4;
   if(Math.abs(turn-PortraitStudio.angle(this.id))>.00009||this.tilt||this.zoom>1.0001)
    params.orbit=[turn,this.tilt||0,this.zoom,this.pan||0].map(arc).join(',')
  }
  if(winter)params.season=snowOverride?'snow':'winter';
  if(shower)params.weather='rain';
  if(lights!=='day')params.light=lights;
  u.search=new URLSearchParams(params).toString();u.hash=D.k;
  this.caption.textContent=school.title+' · '+WalkIn.points[D.k][pick][0];
  this.link.value=u.href;
  this.copied.textContent='复制链接'
 },
 share(show){
  this.flyout.hidden=!show;this.send.setAttribute('aria-expanded',String(show));
  if(show){
   this.shareLink();this.copied.focus({preventScroll:true})
  }
 },
 async copy(){
  const address=this.link.value;
  try{
   await navigator.clipboard.writeText(address);
   if(address===this.link.value)this.copied.textContent='已复制'
  }catch{
   this.link.focus();this.link.select();
   let copied=false;
   try{copied=document.execCommand('copy')}catch{}
   this.copied.textContent=copied?'已复制':'手动复制'
  }
 },
 build(){
  const r=this.r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  this.stage.append(r.domElement);r.domElement.setAttribute('aria-label','人物三维预览，左右拖动可旋转');
  this.cam=new T.PerspectiveCamera(27,1,.09,18);
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();this.still=true;this.img.hidden=false;r.domElement.hidden=true});
  r.domElement.addEventListener('webglcontextrestored',()=>{this.still=false;this.img.hidden=true;r.domElement.hidden=false;if(this.open){this.change();this.draw(performance.now())}});
  const scene=this.scene=new T.Scene();
  PortraitStudio.lights(scene);
  const disc=new T.Mesh(new T.PlaneGeometry(1.25,.82),new T.MeshBasicMaterial({color:0x18343d,transparent:true,depthWrite:false}));
  disc.material.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 groundUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundUV=uv;');
   s.fragmentShader='varying vec2 groundUV;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a=.44*pow(1.-smoothstep(.0,.46,length(groundUV-.5)),2.4);\n#include <opaque_fragment>')
  };
  disc.rotation.x=-Math.PI*.5;disc.position.z=.052;scene.add(disc)
 },
 pick(i){
  const id=PlayerStyle.ids[i];
  if(!this.outfit&&Object.hasOwn(GuestIdentity.tint,id))this.tint=GuestIdentity.tint[id];
  this.id=i;
  if(this.pose===1)this.reframe();
  this.change()
 },
 range(group){
  this.group=group;
  const fresh=group==='new';
  this.ranges.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.range===group)));
  this.suits.forEach((b,i)=>b.hidden=!!i&&(i>8)!==fresh);
  this.line.textContent=fresh?'01　/　02':'02　/　02';
 },
 change(){
  if(!this.flyout.hidden)this.shareLink();
  const id=this.id,tint=this.tint,who=PlayerStyle.ids[id],name=PlayerStyle.names[id];
  this.people.forEach((b,i)=>b.setAttribute('aria-pressed',i===id?'true':'false'));
  this.colors.forEach((b,i)=>b.setAttribute('aria-pressed',i===tint?'true':'false'));
  this.suits.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===this.outfit)));
  this.gear.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===this.dual)));
  const m=this.mark;m.querySelector('b').textContent=String(id+1).padStart(2,'0');m.querySelector('h2').textContent=name;
  m.querySelector('span').textContent=this.labels[id];
  const sets=[
   ['#e5f7ea','#699399'],['#fff1e4','#b19779'],['#eff2ec','#6c889e'],['#e6f8f6','#71999a'],
   ['#fff7e6','#778c94'],['#fff0ef','#a98f87'],['#dff6ec','#5c9392'],['#fee6d9','#9e897d'],
   ['#f2f6ed','#6b8390'],['#faead8','#928e79'],['#f9f4eb','#9a8068'],['#fff1e6','#a1878b']
  ];
  const [key,fall]=sets[id];this.box.style.setProperty('--cast-key',key);this.box.style.setProperty('--cast-fall',fall);
  const female=FaceStudio.female(GuestIdentity.resolve(who));
  this.suits[9].textContent=female?'学院百褶':'学院西服';
  this.suits[14].textContent=who==='fei'?'缎面礼裙':'礼服西装';
  this.suits[11].textContent=female?'比基尼':'海滩短裤';
  this.suits[1].textContent=id===6?'竞泳风':id===7?'教练服':'日常';
  const worn=Atelier.where(this.outfit,walking&&!!Venues.current,who);
  const label=this.suits[worn].textContent;
  this.note.textContent=(this.outfit?'':'随季　/　')+label+'配色　·　'+PlayerStyle.tints[tint];
  this.ok.textContent='使用 '+name;
  this.img.src=PlayerCards[who];this.img.hidden=!this.still;
  if(!this.still&&Wardrobe.models.has(who)){
   const color=PlayerStyle.colors[tint];
   PortraitStudio.select(this,who,color)
  }
 },
 updateTime(){
  this.times[0].setAttribute('aria-pressed',String(!!this.slow));
  this.times[1].setAttribute('aria-pressed',String(!!this.hold));
  this.times[1].textContent=this.hold?'继续':'暂停';
  this.times[1].setAttribute('aria-label',this.hold?'继续动作':'暂停动作')
 },
 cue(i,play=true){
  this.expression=i;
  this.cues.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(this.person)this.person.speech=null;
  if(play){this.hold=false;this.updateTime();this.share(false)}
 },
 reframe(){
  this.zoom=1;this.pan=this.tilt=0;this.pointers.clear();
  this.angle=this.pose===1?PortraitStudio.angle(this.id):[.294,.174,1.022,.794,.18,.139][this.pose];
  this.center=null
 },
 enlarge(on){
  this.enlarged=!!on&&this.pose===1;
  this.box.classList.toggle('cast-big',this.enlarged);
  this.magnify.setAttribute('aria-pressed',String(this.enlarged));
  const label=this.enlarged?'返回换装':'放大人像';
  this.magnify.setAttribute('aria-label',label);this.magnify.title=label;
  this.magnify.querySelector('span').textContent=this.enlarged?'返回换装':'大图';
  this.box.setAttribute('aria-labelledby',this.enlarged?'portraitTitle':'castTitle');
  this.mark.querySelector('h2').id='portraitTitle';
  this.mark.setAttribute('aria-live','polite');
  this.center=null;this.share(false);
  if(this.enlarged)this.magnify.focus({preventScroll:true})
 },
 setPose(i){
  this.pose=i;this.reframe();this.share(false);
  if(i!==1&&this.enlarged)this.enlarge(false);
  this.nextWave=0;this.galleryTime=i===5?.462:0;
  this.box.classList.toggle('detail',i===1);
  this.hold=false;this.updateTime();
  this.poses.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 },
 show(start=0,query=null){
  if(this.open)return;
  if(document.pointerLockElement)document.exitPointerLock();
  if(!this.box)this.setup();
  this.id=PlayerStyle.face;this.tint=PlayerStyle.tint;this.outfit=PlayerStyle.outfit;this.dual=RocketPilot.dual;
  this.range(this.outfit&&this.outfit<9?'core':'new');
  this.box.showModal();this.box.querySelector('.cast-scroll').scrollTop=0;
  this.center=null;this.slow=false;
  this.cue(Math.max(0,this.cues.findIndex(b=>b.dataset.facecue===query?.get('expression'))),false);
  this.setPose(start);
  if(this.pose===1&&query?.has('orbit')){
   const raw=query.get('orbit').split(',');
   if((raw.length===1||raw.length===4)&&raw.every(s=>s.length<16&&/^-?\d+(?:\.\d+)?$/.test(s))){
    const [turn,pitch=0,mag=1,pan=0]=raw.map(Number);
    this.angle=clamp(turn,-PI,PI);this.tilt=clamp(pitch,-1.32,1.61);
    this.zoom=clamp(mag,1,2.25);this.pan=this.zoom>1?clamp(pan,-.58,.58):0
   }
  }
  this.change();
  this.enlarge(query?.get('portrait')==='large');
  if(!this.enlarged)this.people[this.id].focus({preventScroll:true});
  this.last=0;this.startTime=performance.now();this.draw(this.startTime)
 },
 hide(){
  cancelAnimationFrame(this.frame);this.enlarge(false);this.box.close();PortraitStudio.release(this);
  this.r?.renderLists.dispose();
  Journey.clearInput()
 },
 keys(e){
  if(!this.open)return;
  e.stopImmediatePropagation();
  if(!this.flyout.hidden&&e.key==='Escape'){e.preventDefault();this.share(false);this.send.focus();return}
  if(e.target===this.link)return;
  if(this.enlarged&&e.key==='Escape'){e.preventDefault();if(!e.repeat)this.enlarge(false);return}
  if(this.cues.includes(e.target)||this.steps.includes(e.target)||e.target===this.magnify){
   if(e.key==='Enter'||e.key===' ')return
  }
  if(e.key==='Escape'||e.code==='F2'){e.preventDefault();if(!e.repeat)this.hide()}
  else if(e.key.startsWith('Arrow')){
   e.preventDefault();
   const n=this.people.length,columns=this.enlarged?1:getComputedStyle(this.people[0].parentNode).gridTemplateColumns.split(' ').length;
   this.pick((this.id+n+({ArrowRight:1,ArrowLeft:-1,ArrowUp:-columns,ArrowDown:columns}[e.key]||0))%n);
   if(!this.enlarged)this.people[this.id].focus({preventScroll:true})
  }else if(e.key==='Enter'&&e.target!==this.send&&!this.flyout.contains(e.target)&&!this.gear.includes(e.target)&&!e.target.classList.contains('cast-close')&&!this.poses.includes(e.target)&&!this.times.includes(e.target)&&!this.suits.includes(e.target)&&!this.ranges.includes(e.target)&&!this.colors.includes(e.target)){e.preventDefault();if(!e.repeat)this.ok.click()}
 },
 draw(now){
  if(!this.open||this.still)return;
  this.frame=requestAnimationFrame(this.draw);
  if(now-this.last<15)return;
  const dt=clamp((now-this.last)*.001,.002,.06);this.last=now;
  const w=this.stage.clientWidth,h=this.stage.clientHeight;
  if(!w||!h)return;
  const r=this.r,c=this.cam;
  if(this.w!==w||this.h!==h){
   this.w=w;this.h=h;
   const nav=this.poses[0].parentElement;
   this.reserve=clamp((h-(this.enlarged?this.cues[0].parentElement:nav).offsetTop+4)/h,.066,.36);
   r.setPixelRatio(Math.min(2.13,Math.max(devicePixelRatio,1.48)));this.center=null;r.setSize(w,h,false);
   c.aspect=w/h;c.updateProjectionMatrix()
  }
  PortraitStudio.view(this,dt)
 }
};
addEventListener('keydown',e=>Lookbook.keys(e),true);
