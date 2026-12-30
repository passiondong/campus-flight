'use strict';
// A temporary photographic lens. Pause the player's motion and preserve the
// location of the car, pedestrians, companion, route and sun while composing.
const CampusLens={
 active:false,developed:false,controls:new Set(),aperture:1,
 focus(change=false){
  if(change)this.aperture=(this.aperture+1)%3;
  const btn=$('focusBtn');
  btn.hidden=!(this.spot?.pair&&quality>0&&!this.developed&&!screenInfo.failed);
  btn.firstChild.textContent=['全清晰','人像','浅景深'][this.aperture]+' '
 },
 ui(){
  if($('campusLens'))return;
  const root=document.createElement('div');root.id='campusLens';root.hidden=true;
  root.setAttribute('role','dialog');root.setAttribute('aria-label','校园取景器');
  root.innerHTML=`
   <div id="lensFrame"><div></div><i></i><i></i><i></i><i></i><em></em></div>
   <div class="lensTop">
    <div><span id="lensSerial"></span><b id="lensName"></b><small id="lensAim"></small></div>
    <span class="lensOptions"><button id="focusBtn" hidden title="切换背景景深">人像 <kbd>F</kbd></button><button id="lensClose" aria-label="关闭取景器">退出 <kbd>Esc</kbd></button></span>
   </div>
   <div id="lensStage"></div>
   <div class="lensBottom" id="lensControls">
    <div id="lensTip"></div>
    <div class="lensBar">
     <button id="angleBtn">换角度 <kbd>C</kbd></button>
     <button id="moreZoom" aria-label="拉近">＋</button>
     <button id="exposeBtn" aria-label="拍摄明信片"><i></i><span>拍摄 X</span></button>
     <button id="lessZoom" aria-label="拉远">−</button>
     <button id="sunBtn">光线 <kbd>L</kbd></button>
    </div>
    <small>拖动或 A D 环绕　 ·　W S 拉近拉远　 ·　Q E 升降　 ·　R 复位</small>
   </div>
   <div class="lensBottom" id="proofControls" hidden>
    <div id="proofText" role="status"></div>
    <div class="lensBar">
     <button id="redoBtn">重拍</button><button id="downloadBtn">保存大图 <kbd>P</kbd></button><button id="resumeBtn">返回校园 <kbd>X</kbd></button>
    </div>
   </div>`;
  document.body.append(root);
  $('lensClose').onclick=()=>this.leave();
  $('focusBtn').onclick=()=>this.focus(true);
  $('angleBtn').onclick=()=>this.home((this.preset+1)%3);
  $('moreZoom').onclick=()=>this.zoom(.857);
  $('lessZoom').onclick=()=>this.zoom(1.167);
  $('sunBtn').onclick=()=>this.switchSun();
  $('exposeBtn').onclick=()=>this.take();
  $('downloadBtn').onclick=()=>this.download(this.spot,this.large);
  $('redoBtn').onclick=()=>this.review(false);
  $('resumeBtn').onclick=()=>this.leave();
  root.addEventListener('wheel',e=>{e.preventDefault();if(!this.developed)this.zoom(Math.exp(clamp(e.deltaY,-132,132)*.0014))},{passive:false});
  root.onpointerdown=e=>{
   if(this.developed||e.target.closest('button'))return;
   root.setPointerCapture(e.pointerId);
   this.move={x:e.clientX,y:e.clientY,id:e.pointerId}
  };
  root.onpointermove=e=>{
   const a=this.move;if(!a||a.id!==e.pointerId||this.developed)return;
   this.bearing-=(e.clientX-a.x)*.005;
   this.slope=clamp(this.slope+(e.clientY-a.y)*.004,.04,1.375);
   this.move={...a,x:e.clientX,y:e.clientY}
  };
  root.onlostpointercapture=root.onpointercancel=root.onpointerup=()=>{this.move=null}
 },
 enter(spot){
  if(this.active||!spot||(!spot.pair&&!FieldNotes.near(spot)))return;
  if(document.pointerLockElement)document.exitPointerLock();
  this.ui();this.spot=spot;
  closePanel();hideInfo();if(mapOpen)toggleMap();stopTour();Journey.clearInput();
  this.start={pos:camera.position.clone(),rotation:camera.quaternion.clone(),near:camera.near,fov:camera.fov,lights};
  DriverCab.dash?.refreshPanel?.();
  this.active=true;this.success=false;this.controls.clear();this.move=null;
  $('lensName').textContent=spot.title;
  $('lensSerial').textContent=school.en+(spot.pair?'   /   FRIENDS':'   /   0'+(spot.j+1));
  $('angleBtn').firstChild.textContent=spot.pair?'换动作 ':'换角度 ';
  $('campusLens').setAttribute('aria-label',spot.pair?'校园合影':'校园取景器');
  $('lensTip').textContent=spot.tip;
  this.review(false);$('campusLens').hidden=false;
  document.body.classList.add('usingLens');
  this.home(0);this.snapFrame=true;this.last=-1;
  this.update(performance.now(),0)
 },
 home(n){
  if(this.spot.pair){PairPhoto.home(this,n);return}
  const [name,x,z,d,b,alt,focus]=this.spot.stop;
  this.preset=n;
  this.bearing=(b+[0,37,-47][n])*rad;
  this.dist=clamp(Math.hypot(d,alt-focus)*[1,.773,1.52][n],27,580);
  this.slope=clamp(Math.atan2(alt-focus,d)+[0,.176,.342][n],.099,1.312);
  this.move=null;this.snapFrame=true
 },
 switchSun(){
  lights=lights==='day'?'gold':lights==='gold'?'night':'day';
  weather();StreetFX.refresh();this.snapFrame=true
 },
 zoom(factor){this.dist=this.spot.pair?clamp(this.dist*factor,.858,3.95):clamp(this.dist*factor,26,665);this.snapFrame=true},
 key(e){
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key==='Tab')return;
  if(e.code==='Enter'&&e.target.closest?.('button'))return;
  e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  if(e.code==='Escape'){this.leave();return}
  if(this.developed){
   if(e.code==='KeyP')this.download(this.spot,this.large);
   if(e.code==='KeyR')this.review(false);
   if(['KeyX','Space','Enter'].includes(e.code))this.leave();
   return
  }
  if(['KeyX','KeyP','Space','Enter'].includes(e.code)){this.take();return}
  if(e.code==='KeyR'){this.home(0);return}
  if(e.code==='KeyC'){this.home((this.preset+1)%3);return}
  if(e.code==='KeyL'){this.switchSun();return}
  if(e.code==='KeyF'&&this.spot.pair&&quality>0){this.focus(true);return}
  this.controls.add(e.code)
 },
 layout(){
  const w=Math.min(innerWidth*.922,innerHeight*.645*16/9);
  const h=w*9/16;
  const a=$('lensFrame');
  if(w!==this.frameWidth){
   a.style.width=w+'px';a.style.height=h+'px';this.frameWidth=w
  }
  camera.fov=2*Math.atan(Math.tan(25*rad)*innerHeight/h)/rad;
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 },
 update(now,dt){
  if(!this.active||this.developed)return;
  const hold=(v,c)=>Number(this.controls.has('Key'+v)||this.controls.has('Arrow'+c));
  const lift=Number(this.controls.has('KeyE'))-Number(this.controls.has('KeyQ'));
  const zoom=hold('S','Down')-hold('W','Up'),orbit=hold('D','Right')-hold('A','Left');
  if(zoom)this.zoom(Math.exp(zoom*.741*dt));
  this.bearing+=orbit*.814*dt;
  this.slope=clamp(this.slope+lift*.481*dt,.04,1.375);
  if(this.spot.pair){PairPhoto.update(this,now,dt);return}
  const changed=this.lastBearing!==this.bearing||this.lastSlope!==this.slope||this.lastW!==innerWidth||this.lastH!==innerHeight;
  if(!this.snapFrame&&!changed&&now-this.last<(winter||shower?39:91))return;
  this.last=now;
  this.lastBearing=this.bearing;this.lastSlope=this.slope;
  this.lastW=innerWidth;this.lastH=innerHeight;
  const [label,x,z,d,az,alt,focus]=this.spot.stop;
  const dist=this.dist*Math.cos(this.slope);
  const a=x+dist*Math.sin(this.bearing),b=z+dist*Math.cos(this.bearing);
  const y=height(x,z)+focus,to=y+this.dist*Math.sin(this.slope);
  const h=Math.max(height(a,b)+11,safeTop(a,b)+6,to);
  this.layout();
  camera.position.set(a,h,b);camera.near=.52;
  camera.lookAt(x,y,z);camera.updateMatrixWorld();camera.updateProjectionMatrix();
  sky.position.copy(camera.position);phase.value=now*.001;
  const time=lights==='day'?'日间':lights==='gold'?'黄昏':'夜间';
  const readout=label+'　·　'+time+'　·　离地 '+Math.round(h-height(a,b))+' m';
  if($('lensAim').textContent!==readout)$('lensAim').textContent=readout;
  visibility(this.snapFrame);trackSun(this.snapFrame);
  reflectWater(now,this.snapFrame);drawScene(camera);this.snapFrame=false
 },
 review(show){
  this.developed=show;this.controls.clear();this.move=null;
  this.focus();
  $('lensControls').hidden=$('lensFrame').hidden=show;
  $('proofControls').hidden=$('lensStage').hidden=!show;
  if(!show){$('lensStage').replaceChildren();this.large=null;this.snapFrame=true}
 },
 capture(){
  // Fixed output size across high-DPI and laptop displays. No network fetch
  // or browser screenshot service. Read only the game's own WebGL canvas.
  const base=document.createElement('canvas');
  base.width=1920;base.height=1310;
  const c=base.getContext('2d',{alpha:false});
  c.fillStyle='#fffdf5';c.fillRect(0,0,1920,1310);
  try{
   renderer.setPixelRatio(1);renderer.setSize(1792,1008,false);
   camera.aspect=16/9;camera.fov=50;camera.updateProjectionMatrix();
   reflectWater(performance.now(),true);drawScene(camera);
   c.drawImage(renderer.domElement,64,64,1792,1008)
  }finally{resize();this.layout()}
  this.letter(c);
  return base
 },
 letter(c){
  const o=this.spot;
  const colors={seu:'#0b6356',ntu:'#34497e',nus:'#b04d25',xdu:'#934337',nwpu:'#155779'},ink=colors[D.k];
  const write=(txt,size,weight,color,x,y,max=1850,align='left',ff='"Microsoft YaHei UI", "PingFang SC", sans-serif')=>{
   c.fillStyle=color;c.font=weight+' '+size+'px '+ff;c.textAlign=align;c.textBaseline='middle';
   c.fillText(txt,x,y,max)
  };
  const n=(['seu','xdu','nus','ntu','nwpu'].indexOf(D.k))*3+o.j+1;
  c.fillStyle=ink;c.fillRect(64,1110,11,136);
  write(o.title,69,780,'#102b2e',104,1147,757);
  write(school.title+'   /   '+school.sub+'   ·   '+o.name,29,490,'#475a59',106,1224,930);
  const clock=lights==='day'?'日间':lights==='night'?'夜晚':'黄昏';
  const weather=snowAmount.value?'冬雪':rainAmount.value?'阵雨':'晴朗';
  const info=(winter?'冬季':'夏季')+'   ·   '+weather+'   ·   '+clock;
  write(info,33,690,ink,1568,1151,448,'right');
  write('CAMPUS FLIGHT     /     '+(o.pair?'FRIENDS':String(n).padStart(2,'0')+'    OF    15'),21,740,'#667372',1568,1215,465,'right','Arial');
  c.save();c.translate(1746,1159);c.rotate(-.154);c.strokeStyle=ink;c.globalAlpha=.895;
  for(let r of [113,106,73]){
   c.lineWidth=r===113?5:2.3;
   c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
  }
  for(let i=0;i<56;i++){
   const a=i*tau/56;
   c.beginPath();c.moveTo(97*Math.sin(a),97*Math.cos(a));c.lineTo(102*Math.sin(a),102*Math.cos(a));c.stroke()
  }
  c.fillStyle=ink;c.beginPath();c.moveTo(-22,-28);c.lineTo(0,-58);c.lineTo(22,-28);c.lineTo(0,-36);c.fill();
  write(school.en,42,850,ink,0,1.5,126,'center','Arial');
  write(school.city,21,700,ink,0,40,92,'center');
  c.restore();
  c.save();c.translate(64,1072);c.fillStyle='rgba(16,33,36,.68)';c.fillRect(0,-30,854,30);
  write('© OpenStreetMap contributors  ·  Overture Maps  ·  ESA WorldCover  ·  Mapzen  ·  Sentinel-2    /    校园模拟',17,500,'#f3f9f6',11,-14,831);
  c.restore()
 },
 take(){
  if(!this.active||this.developed)return;
  try{
   const img=this.capture();
   this.large=img.toDataURL('image/jpeg',.955);
   const copy=document.createElement('canvas');copy.width=672;copy.height=459;
   const c=copy.getContext('2d',{alpha:false});
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.drawImage(img,0,0,copy.width,copy.height);
   const saved=(this.spot.pair?PairPhoto:FieldNotes).save(this.spot,{url:copy.toDataURL('image/jpeg',.86),when:new Date().toISOString()});
   $('lensStage').replaceChildren(img);
   $('proofText').textContent=(saved?'已收入采风册':'当前会话预览，请保存大图')+'　·　'+school.en+'  '+FieldNotes.count+' / 3　　五校  '+FieldNotes.shots.size+' / 15';
   if(this.spot.pair)$('proofText').textContent=(saved?'已收入采风册':'当前会话预览')+'　·　按 P 保存这张大图';
   this.success=true;this.review(true)
  }catch(e){
   $('lensTip').textContent='暂时无法生成照片。可以按 R 复位后重试。';
   console.warn('Photo output unavailable',e)
  }
 },
 download(o,url){
  if(!url)return;
  const a=document.createElement('a');
  a.download='CampusFlight-'+o.key+'-'+Date.now()+'.jpg';a.href=url;a.click()
 },
 leave(){
  if(!this.active)return;
  const s=this.start,spot=this.spot,ok=this.success;
  this.active=false;this.success=false;
  if(spot.pair)PairPhoto.clear();
  this.review(false);$('campusLens').hidden=true;document.body.classList.remove('usingLens');
  Journey.clearInput();drag=null;
  camera.position.copy(s.pos);camera.quaternion.copy(s.rotation);camera.near=s.near;camera.fov=s.fov;
  camera.updateMatrixWorld();sky.position.copy(camera.position);prev.copy(camera.position);resize();
  lights=s.lights;weather();StreetFX.refresh();visibility(true);trackSun(true);
  walking&&Venues.step(0);
  reflectWater(performance.now(),true);clock.getDelta();manualTime=performance.now();
  if(ok&&spot.pair)notice('合影已完成　·　Z 看采风册');
  if(ok&&!spot.pair){
   if(FieldNotes.target?.key===spot.key)Journey.abortRoute(true);
   if(Companion.active)Companion.say(FieldNotes.count===3?'三张集齐了！按 Z 就能重看这一组。':'这张我喜欢。打开采风册，下一站你来挑。');
   notice('已拍摄「'+spot.title+'」　·　Z 看采风册')
  }
  Journey.updateInteraction()
 }
};
