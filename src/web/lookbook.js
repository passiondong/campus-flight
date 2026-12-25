'use strict';
// Shared in-game dressing room. The portrait camera never changes the world
// camera. No frame callbacks, movement or firing while the dialog is open.
const Lookbook={
 get open(){return !!this.box?.open},
 labels:['轻装出发','漫步街巷','越野跑者','骑行爱好者','校园向导','户外摄影','游泳运动员 · 26 岁','体能教练 · 31 岁'],
 setup(){
  const box=this.box=document.createElement('dialog');
  box.className='closet';box.setAttribute('aria-labelledby','castTitle');
  box.innerHTML=`<div class="closet-inner"><section class="cast-studio"><div class="cast-figure"><img alt="" hidden></div>
   <div class="cast-mark"><small>LOOK　/　<b>01</b></small><h2></h2><span></span></div>
   <div class="pose-nav"><button type="button">全身</button><button type="button">近景</button><button type="button">跑步</button></div>
   <div class="cast-drag">↔　拖动旋转</div>
  </section>
  <section class="cast-edit"><header><div><small>CAST　/　08</small><h2 id="castTitle">选择角色</h2></div><button type="button" class="cast-close" aria-label="关闭角色选择">`+MobilityDock.icon('cross',20)+`</button></header>
   <div class="cast-scroll"><div class="cast-tiles"></div>
    <p class="cast-color"></p><div class="cast-finish"></div><div class="cast-gear"><span>飞行装备</span><button data-unit="vector">手脚喷射</button><button data-unit="pack">双喷背囊</button></div></div>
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
   b.onclick=()=>{this.id=i;this.change()};return b
  });
  this.colors=PlayerStyle.tints.map((name,i)=>{
   const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',name);b.title=name;
   b.style.setProperty('--dye','#'+PlayerStyle.colors[i].toString(16).padStart(6,'0'));palette.append(b);
   b.onclick=()=>{this.tint=i;this.change()};return b
  });
  this.poses=[...box.querySelectorAll('.pose-nav button')];
  this.poses.forEach((b,i)=>b.onclick=()=>this.setPose(i));
  this.gear=[...box.querySelectorAll('.cast-gear button')];
  this.gear.forEach((b,i)=>b.onclick=()=>{this.dual=!!i;this.change()});
  this.ok.onclick=()=>{this.hide();RocketPilot.equip(this.dual);PlayerStyle.apply(this.id,this.tint)};
  get('.cast-close').onclick=()=>this.hide();
  box.oncancel=e=>{e.preventDefault();this.hide()};
  box.onpointerdown=e=>{if(e.target===box)this.hide()};
  const el=this.stage;
  el.onpointerdown=e=>{e.preventDefault();this.start=e.clientX;this.roll=this.angle;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))this.angle=this.roll+(e.clientX-this.start)*5.79/el.clientWidth};
  el.ondblclick=()=>this.setPose(this.pose===1?0:1);
  this.draw=this.draw.bind(this);
  try{this.build()}catch(e){console.warn('Still preview',e);this.still=true}
 },
 build(){
  const r=this.r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  this.stage.append(r.domElement);r.domElement.setAttribute('aria-label','人物三维预览，左右拖动可旋转');
  this.cam=new T.PerspectiveCamera(27,1,.09,18);
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();this.still=true;this.img.hidden=false;r.domElement.hidden=true});
  r.domElement.addEventListener('webglcontextrestored',()=>{this.still=false;this.img.hidden=true;r.domElement.hidden=false;if(this.open){this.change();this.draw(performance.now())}});
  const scene=this.scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xfffbf6,0xd6e8ed,1.543));
  const main=new T.DirectionalLight(0xffebe0,2.41),rim=new T.DirectionalLight(0xc4f4ff,2.67);
  main.position.set(3.5,5,4);rim.position.set(-2,3,-2);scene.add(main,rim);
  this.rig=new TeamPose.Skeleton();
  const disc=new T.Mesh(new T.PlaneGeometry(1.25,.82),new T.MeshBasicMaterial({color:0x18343d,transparent:true,depthWrite:false}));
  disc.material.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 groundUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundUV=uv;');
   s.fragmentShader='varying vec2 groundUV;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a=.44*pow(1.-smoothstep(.0,.46,length(groundUV-.5)),2.4);\n#include <opaque_fragment>')
  };
  disc.rotation.x=-Math.PI*.5;disc.position.z=.052;scene.add(disc)
 },
 change(){
  const id=this.id,tint=this.tint,who=PlayerStyle.ids[id],name=PlayerStyle.names[id];
  this.people.forEach((b,i)=>b.setAttribute('aria-pressed',i===id?'true':'false'));
  this.colors.forEach((b,i)=>b.setAttribute('aria-pressed',i===tint?'true':'false'));
  this.gear.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===this.dual)));
  const m=this.mark;m.querySelector('b').textContent='0'+(id+1);m.querySelector('h2').textContent=name;
  m.querySelector('span').textContent=this.labels[id];
  this.note.textContent=(id===6?'比基尼':id===7?'背心':'上衣')+'配色　·　'+PlayerStyle.tints[tint];
  this.ok.textContent='使用 '+name;
  this.img.src=PlayerCards[who];this.img.hidden=!this.still;
  if(!this.still&&Wardrobe.models.has(who)){
   const color=PlayerStyle.colors[tint];
   this.model=this.model?this.model.set(who,color):new ActionLook(this.scene,who,color)
  }
 },
 setPose(i){
  this.pose=i;this.angle=[.24,.13,.946][i];
  this.poses.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 },
 show(){
  if(this.open)return;
  if(document.pointerLockElement)document.exitPointerLock();
  if(!this.box)this.setup();
  this.id=PlayerStyle.face;this.tint=PlayerStyle.tint;this.dual=RocketPilot.dual;
  this.box.showModal();this.box.querySelector('.cast-scroll').scrollTop=0;
  this.setPose(0);this.change();this.people[this.id].focus({preventScroll:true});
  this.last=0;this.startTime=performance.now();this.draw(this.startTime)
 },
 hide(){
  cancelAnimationFrame(this.frame);this.box.close();this.model?.dispose();this.model=null;
  Journey.clearInput()
 },
 keys(e){
  if(!this.open)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'||e.code==='F2'){e.preventDefault();if(!e.repeat)this.hide()}
  else if(e.key.startsWith('Arrow')){
   e.preventDefault();this.id=(this.id+({ArrowRight:1,ArrowLeft:7,ArrowUp:4,ArrowDown:4}[e.key]||0))%8;
   this.change();this.people[this.id].focus()
  }else if(e.key==='Enter'){e.preventDefault();if(!e.repeat)this.ok.click()}
 },
 draw(now){
  if(!this.open||this.still)return;
  this.frame=requestAnimationFrame(this.draw);
  if(now-this.last<28)return;
  const t=(now-this.startTime)*.001,dt=clamp((now-this.last)*.001,.002,.06);this.last=now;
  const w=this.stage.clientWidth,h=this.stage.clientHeight;
  if(!w||!h)return;
  const r=this.r,c=this.cam;
  if(this.w!==w||this.h!==h){
   this.w=w;this.h=h;
   r.setPixelRatio(Math.min(devicePixelRatio,1.7));r.setSize(w,h,false);
   c.aspect=w/h;c.updateProjectionMatrix()
  }
  const run=this.pose===2,near=this.pose===1,k=this.rig;
  k.locate(0,0,0,this.angle);
  k.motion({pace:run?4.06:0,time:t,run:run?t*4.06/Stride.distance(4.06):0,twist:run?0:.082*Math.sin(t*.711),
   pitch:run?0:-.046,look:run?0:.057*Math.sin(.92*t)}).solve();
  this.model.draw(k,dt);
  this.model.mood.value.z=near?.623:.426;
  const span=near?.89:run?2.446:2.365,focus=near?1.618:.99;
  const distance=span*.5/Math.tan(13.5*Math.PI/180)*Math.max(1,(near?.545:run?.721:.42)/c.aspect);
  c.position.set(0,focus+(near?.038:.148),distance);c.lookAt(0,focus,0);
  r.render(this.scene,c)
 }
};
addEventListener('keydown',e=>Lookbook.keys(e),true);
