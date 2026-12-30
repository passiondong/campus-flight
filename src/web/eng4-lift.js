'use strict';
// The same cabin serves all eight landings. Book a floor at the call
// panel. The avatar walks into the car, turns, rides and steps out in
// world coordinates. Stairs remain usable independently of the lift.
class E4Lift{
 constructor(room){
  this.r=room;this.slot=[];this.moving=null;
  const r=room,frame=0x6d7f82,ivory=0xe3e3dd,l=10.993;
  const m=canvas(192,256),g=m.createLinearGradient(0,0,192,0);
  for(let [t,v] of [[0,'#646c70'],[.04,'#a2a8a5'],[.22,'#d6d7cb'],[.45,'#b4b9b6'],[.88,'#9da4a5'],[.976,'#b3b6b1'],[.99,'#596365']])g.addColorStop(t,v);
  m.fillStyle=g;m.fillRect(0,0,192,256);
  for(let k=0;k<470;k++){
   m.fillStyle=k%2?'#0f29410d':'#ffffff11';m.fillRect(r.rand()*192,0,1,256)
  }
  const mat=new T.MeshBasicMaterial({map:texture(m)});
  this.doors=new T.InstancedMesh(new T.BoxGeometry(1.092,2.532,.087),mat,16);
  this.doors.name='E4 · paired lift doors';this.doors.frustumCulled=false;
  r.root.add(this.doors);
  this.matrix=new T.Matrix4();
  for(let n=1;n<=8;n++){
   const h=r.level(n);
   this.slot[n]=-1;this.open(n,0);
   for(let i of [-1,1]){
    r.box(-12+i*1.812,h+1.804,l,1.342,3.608,.421,ivory);
    r.box(-12+i*1.147,h+1.291,l+.202,.144,2.582,.113,frame);
    r.hit(-12+i*1.835,h,l,1.352,3.56,.53);
    r.box(-12+i*1.612,h+.096,l+.216,.773,.194,.066,0x9c9d95)
   }
   r.box(-12,h+3.086,l,2.291,1.074,.397,ivory);
   r.box(-12,h+2.534,l+.202,2.436,.148,.113,frame);
   r.box(-12,h+.032,l+.092,2.278,.058,.416,frame);
   r.box(-10.474,h+1.28,l+.244,.221,.591,.063,frame);
   r.lamp(-10.474,h+1.34,l+.282,.093,.094,.029,0x8aead4);
   r.box(-10.474,h+1.173,l+.282,.093,.094,.029,0xcfd9d3);
   r.print.sign('0'+n+'   /   E4',-12,h+2.888,l+.209,1.041,.319,0,'#16232a','#fecc75');
   r.print.sign('LIFT   A',-13.606,h+1.633,l+.263,.709,.236,0,'#1a3748','#f4fbf8');
   r.box(-9.48,h+1.644,11.196,.95,.438,.069,0x143148);
   r.shade(-12,h,11.27,5.064,.123,.47,.204)
  }
  // Structural shaft is a hollow volume. Collision at its front follows
  // the boarding animation instead of an invisible multi-floor wall.
  for(let side of [-1,1]){
   const x=-12+side*2.274;
   r.box(x,15.526-3*r.H,7.87,.221,31.738,6.011,ivory);
   r.hit(x,.1-3*r.H,7.87,.224,31.26,6.13)
  }
  r.wall(-14.44,-9.52,4.99,-3*r.H,31.496,.228,frame);
  const cab=this.cab=new T.Group();cab.name='E4 · lift A';cab.visible=false;cab.userData.live=true;r.root.add(cab);
  cab.position.set(-12,r.level(1),9.038);
  this.panels=[];this.inner=[];
  const box=(x,y,z,w,h,d,c)=>{
   const part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));part.position.set(x,y,z);cab.add(part);return part
  };
  for(let side of [-1,1]){
   this.panels.push(box(side*1.52,1.389,0,.176,2.941,3.686,0x758182));
   box(side*1.411,.946,0,.065,.066,3.496,0xd1d6d2);
   box(side*1.434,1.64,.002,.075,1.09,3.438,0x37494f);
   // The car doors slide behind the fixed jambs. Their clearance
   // is shared with the corresponding pair at the landing.
   const door=box(side*.555,1.067,1.511,1.116,2.198,.06,0x849092);
   this.inner.push(door);this.panels.push(door);
   const strip=box(0,0,0,.017,2.198,.067,0x24363f);
   door.add(strip);strip.position.x=-side*.55;
   this.panels.push(box(side*1.292,1.103,1.439,.405,2.28,.067,0x899395));
   box(side*.556,2.698,-.022,.363,.038,2.621,0xfff6de)
  }
  this.panels.push(box(0,1.386,-1.795,3.19,2.915,.074,0x5c6e74));
  box(0,2.436,1.447,3.11,.597,.113,0x546368);
  box(0,2.135,1.386,2.215,.017,.035,0xffe7b8);
  box(0,-.052,0,3.137,.111,3.648,0x4a595f);box(0,2.756,0,3.122,.077,3.649,0x879697);
  box(0,1.517,-1.749,2.011,1.33,.071,0x214355);
  box(0,1.623,-1.708,1.891,.034,.03,0xdc9646);
  const sign=this.screen=canvas(640,360);this.map=texture(sign);
  this.cabinLevel={value:1};
  const display=new T.MeshBasicMaterial({map:this.map,toneMapped:false});
  display.customProgramCacheKey=()=>'e4-position';
  display.onBeforeCompile=s=>{
   s.uniforms.cabinLevel=this.cabinLevel;
   s.fragmentShader='uniform float cabinLevel;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 at=vMapUv*vec2(512.,288.)-vec2(39.+62.*(cabinLevel-1.),57.);
    float d=length(at);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,1.,.859),1.-smoothstep(5.1,6.6,d));
    diffuseColor.rgb+=vec3(.042,.291,.207)*exp(-d*d*.0056);`)
  };
  for(let i of [-1,1]){
   const scale=i>0?.515:1;
   const o=new T.Mesh(new T.PlaneGeometry(1.731*scale,.966*scale),display);
   o.position.set(0,i>0?2.431:1.628,i>0?1.355:-1.648);o.rotation.y=i>0?PI:0;
   cab.add(o);
   if(i>0){
    this.frontLabel=o;
    const frame=box(0,0,0,.929,.532,.029,0x11222b);
    o.add(frame);frame.position.set(0,0,-.016)
   }
  }
  this.screenAt(1);
 }
 open(n,f){
  if(this.slot[n]===f)return;
  this.slot[n]=f;
  for(let i of [-1,1]){
   this.matrix.makeTranslation(-12+i*(.55+1.094*f),this.r.level(n)+1.256,11.028);
   this.doors.setMatrixAt((n-1)*2+(i+1)/2,this.matrix)
  }
  this.doors.instanceMatrix.needsUpdate=true
 }
 screenAt(n){
  const to=this.moving?.to||n,from=this.moving?.from||n;
  if(this.last===n&&this.shownTo===to&&this.shownFrom===from)return;
  this.last=n;this.shownTo=to;this.shownFrom=from;
  const m=this.screen;
  m.save();m.scale(1.25,1.25);
  const g=m.createLinearGradient(0,0,204,292);
  g.addColorStop(0,'#203947');g.addColorStop(.48,'#112732');g.addColorStop(1,'#0c1e2d');
  m.fillStyle=g;m.fillRect(0,0,512,288);
  m.fillStyle='#456572';m.fillRect(29,57,454,1);
  const amber='#ffbd67',ink='#f7f7ee',mint='#91e9da';
  m.textBaseline='middle';
  const type=(v,x,y,size,colour=ink,weight=600,align='left')=>{
   m.font=weight+' '+size+'px Arial';m.fillStyle=colour;m.textAlign=align;m.fillText(v,x,y)
  };
  type('ENGINEERING  4',30,32,19,ink);
  type('LIFT   A',482,32,18,amber,600,'right');
  m.shadowColor='#baf8ff24';m.shadowBlur=9;
  type('0'+n,27,149,150,ink,700);
  m.shadowBlur=0;
  const delta=to>from?-1:1;
  type(n===to?'ARRIVING':'TO  LEVEL  0'+to,289,110,17,amber,700);
  type(to===7?'E4-07-06':to===4?'Courtyard':'Level  0'+to,288,153,31);
  type(to===7?'Exit to left':to===4?'Way out':'Engineering 4',290,188,18,mint,500);
  m.lineCap=m.lineJoin='round';m.strokeStyle=mint;m.lineWidth=6;
  m.beginPath();
  if(n!==to||to!==7){
   m.moveTo(224,151-20*delta);m.lineTo(224,151+20*delta);
   m.moveTo(210,151+5*delta);m.lineTo(224,151+20*delta);m.lineTo(238,151+5*delta)
  }else{
   m.moveTo(240,151);m.lineTo(208,151);
   m.moveTo(222,137);m.lineTo(208,151);m.lineTo(222,165)
  }
  m.stroke();
  m.fillStyle='#46636c';m.fillRect(39,230,434,2);
  for(let i=1;i<=8;i++){
   const x=39+62*(i-1);
   m.beginPath();m.arc(x,231,i===to?6:3,0,PI*2);m.fillStyle=i===to?amber:'#6c8b94';m.fill();
   type(i,x,260,17,i===n?ink:i===to?amber:'#9ab0bc',600,'center')
  }
  const glare=m.createLinearGradient(82,0,341,287);
  glare.addColorStop(0,'#b3e6ff0d');glare.addColorStop(.48,'#b3e6ff00');glare.addColorStop(.5,'#a6dcff0c');glare.addColorStop(.9,'#b5e5ff00');
  m.fillStyle=glare;m.fillRect(0,0,512,288);
  m.restore();this.map.needsUpdate=true
 }
 finishCab(){
  if(this.finished)return;
  this.finished=true;
  // The brushed finish and the soft light around the ceiling are baked
  // once on boarding. The moving car doesn't require a second scene pass.
  const metal=canvas(512),g=metal.createLinearGradient(0,0,512,0);
  const shade=(t,col)=>g.addColorStop(t,col);
  for(const [t,col] of [[0,'#43515a'],[.08,'#91a1a7'],[.25,'#c5c9c6'],[.34,'#b1bcbd'],
   [.53,'#84989e'],[.78,'#d1cec4'],[.85,'#c3bfb3'],[1,'#465763']])shade(t,col);
  metal.fillStyle=g;metal.fillRect(0,0,512,512);
  for(let i=0;i<512;i++){
   metal.fillStyle='rgba(30,50,57,'+(.058+.043*Math.sin(i*206.9)+.028*Math.cos(i*107.38))+')';
   metal.fillRect(i,0,1,512)
  }
  const light=metal.createLinearGradient(0,0,0,512);
  for(const [t,col] of [[0,'#243037d9'],[.046,'#ffefd1e3'],[.159,'#ffebc538'],
    [.36,'#f8d3960a'],[.68,'#21354157'],[.69,'#ffffff18'],[1,'#0a1c2c94']])light.addColorStop(t,col);
  metal.fillStyle=light;metal.fillRect(0,0,512,512);
  for(const x of [63,447]){
   metal.fillStyle='#243941';metal.fillRect(x,0,2,512);
   metal.fillStyle='#fff4d991';metal.fillRect(x+2,0,1,512)
  }
  metal.fillStyle='#253438';metal.fillRect(0,473,512,39);
  metal.fillStyle='#cad0ca';metal.fillRect(0,475,512,2);
  const finish=texture(metal);
  for(const o of this.panels){
   o.material.map=finish;o.material.color.set(0xffffff);o.material.needsUpdate=true
  }
 }
 menu(){
  const p=Venues.local(this.r.site,camera.position),n=this.r.floor(p);
  if(this.moving||!walking||!openPanel('engineeringLift','E4 电梯 · 当前 '+n+' 层',true))return;
  const prompt=document.createElement('p');prompt.className='streetTag';prompt.textContent='选择楼层，角色会自己走进电梯。';panel.append(prompt);
  for(let j of [7,4,1,2,3,5,6,8]){
   if(j===n)continue;
   const cap=j===7?'7 层 · E4-07-06':j===4?'4 层 · 草坪与自习区':j+' 层';
   const b=button(panel,cap,()=>this.board(j),j===7||j===4?'row streetActive':'row',j===7?'到站后沿走廊直行，左边是办公室':j===4?'面包店、社团墙、E-Cubes':j<4?'下层内廊 · 楼梯间':'开放式走廊 · 楼梯间');
   b.dataset.e4Floor=j
  }
 }
 near(p){
  return p.z>10.831&&p.z<17.988&&Math.abs(p.x+12)<(p.z>13.1?3.1:2.91)&&Math.abs(p.y-1.78-this.r.level(this.r.floor(p)))<.526
 }
 board(to){
  const p=Venues.local(this.r.site,camera.position),from=this.r.floor(p);
  if(!walking||this.moving||Venues.seat||!this.near(p)||to===from||to<1||to>8)return;
  const onward=to===7&&Journey.objective?.course?.cde;
  closePanel();manual();Journey.clearInput();Journey.abortRoute(true);
  const walkIn=clamp(Math.hypot(p.x+12,p.z-9)/2.25,1.31,3.82);
  this.moving={from,to,onward,p,elapsed:0,dir:yaw,pitch,walkIn,ride:1.451+.339*Math.abs(to-from)};
  this.finishCab();this.cabinLevel.value=from;
  this.cab.visible=true;this.cab.position.y=this.r.level(from);this.screenAt(from);
  this.step(0);notice('进入电梯　·　前往 '+to+' 层')
 }
 step(dt){
  const m=this.moving;if(!m)return;
  const {from,to,p,walkIn,ride}=m,r=this.r;
  const t=m.elapsed+=dt,close=walkIn+.43,go=close+.71,arrive=go+ride,end=arrive+3.47;
  const ease=(a,b)=>{const q=clamp((t-a)/(b-a),0,1);return q*q*(3-2*q)};
  const f=ease(.285,close),a=ease(go,arrive),g=ease(arrive+.43,end-.166);
  this.open(from,ease(.002,.629)*(1-ease(close,go-.02)));
  this.open(to,ease(arrive,arrive+.692)*(1-ease(end-.91,end)));
  const y=lerp(r.level(from),r.level(to),a);
  this.cab.position.y=y;
  const slide=.555+1.098*Math.max(this.slot[from],this.slot[to]);
  this.inner[0].position.x=-slide;this.inner[1].position.x=slide;
  this.cabinLevel.value=lerp(from,to,a);
  this.screenAt(Math.round(this.cabinLevel.value));
  const z=lerp(p.z,9.092,f)+g*6.204;
  // Converge on the door before crossing its threshold. Slow travel is
  // continuous, so sprint keys or low frame rates cannot skip a storey.
  const x=lerp(p.x,-12,ease(0,.255+walkIn*.622));
  const pos=r.v(x,y+1.78,z);
  walkPhase+=Math.hypot(camera.position.x-pos.x,camera.position.z-pos.z)*2.8;
  camera.position.copy(pos);velocity.set(0,0,0);
  const north=r.site.angle,turn=Motor.turn(m.dir,north);
  yaw=m.dir+turn*ease(0,.573)+PI*ease(close-.203,go+.581)-(to===7?PI*.5:0)*ease(end-1.118,end-.055);
  const look=ease(close+.15,go+.82)*(1.-ease(arrive-.39,arrive+.42));
  pitch=lerp(m.pitch,-.034,ease(0,.625))-.06*ease(end-.91,end)+.262*look;
  if(t>=end){
   this.stop();Journey.clearInput();Avatar.range=0;
   if(m.onward)EngineeringWalk.start('office');
   notice(to===7?'到达 7 层　·　沿箭头直走，左侧是 E4-07-06':to===4?'到达 4 层　·　前方是庭院，右转前往自习区':'到达 '+to+' 层　·　X 再次选层')
  }
 }
 update(){
  if(this.moving&&(!walking||Journey.driving||tour||travel))this.stop()
 }
 abort(){
  if(!this.moving)return;
  const r=this.r,n=this.last||this.moving.from;
  this.stop();camera.position.copy(r.v(-12,r.level(n)+1.78,14.98));
  yaw=r.site.angle+(n===7?PI/2:PI);pitch=-.055;
  velocity.set(0,0,0);Journey.clearInput();Avatar.teleport=true;
  notice('已在 '+n+' 层离开电梯')
 }
 stop(){
  if(this.moving){this.open(this.moving.to,0);this.open(this.moving.from,0)}
  this.moving=null;this.cab.visible=false
 }
}

const E4Visit={
 get house(){return Venues.engineering},
 get moving(){return this.house?.lift?.moving},
 stop(){if(this.pill)this.pill.hidden=true;this.house?.lift?.stop()},
 inspect(){
  const r=this.house;
  if(!r||!openPanel('e4Visit','Engineering 4',true))return;
  const p=Venues.local(r.site,camera.position),near=r.contains(p),n=r.floor(p);
  const tag=document.createElement('p');tag.className='streetTag';
  tag.textContent=near?'你在 E4 · 第 '+n+' 层':'Engineering Drive 3 · E4';
  panel.append(tag);
  if(r.lift.near(p))button(panel,'电梯 · 选择楼层',()=>r.lift.menu(),'row streetActive');
  button(panel,'从 E4 庭院出发',()=>WalkIn.go('e4'),'row streetActive','庭院与四层相连。正对门厅进楼，按 X 或点电梯选 7 层，也可以走左侧楼梯。');
  button(panel,'从七层走廊出发',()=>WalkIn.go('e40706'),'row','沿地砖箭头向前，靠近 E4-07-06 门牌即可开门。');
  button(panel,'进入 E4-07-06',()=>WalkIn.go('office'),'row','坐下办公或到窗边看一看。按 X 或点屏幕上的互动键。');
  button(panel,'从 E2 步行到办公室',()=>WalkIn.go('cdetour'),'row','从连桥出发，沿青色箭头经过 E3 和面包店，再到 E4 坐电梯。');
  button(panel,'四层 · E-Cubes',()=>WalkIn.go('ecubes'),'row','从长窗旁的移门进去。对准教室后侧的开关，按 X 收放隔墙。');
  button(panel,'E5 下客点',()=>WalkIn.go('e5drop'),'row','沿黄色顶棚下的坡道走回 E4。');
  const desc=document.createElement('p');desc.className='e4desc';
  desc.textContent='立面参考 AR43，四层公共区参考 NUS 学院导览。楼梯、电梯、房间位置和办公室陈设为游戏设计。';panel.append(desc)
 },
 get hint(){
  const r=this.house;
  if(!r||!walking||Venues.seat||this.moving||Riding.active)return null;
  const p=Venues.local(r.site,camera.position);
  if(r.lift.near(p)&&(r.floor(p)!==7||Math.sin(yaw-r.site.angle)<.925||p.z<14.2))return {name:'电梯 · 选层',run:()=>r.lift.menu()};
  if(!r.contains(p))return null;
  return r.office.action?.(p)
 },
 obscured(x,y,z){
  const r=this.house,p=Venues.local(r.site,{x,y,z});
  if(p.z>18.1&&p.y>3.7&&p.x>-30.59&&p.x<38.449)return true;
  return r.office.block(p)
 },
 block(x,z,eye){
  const r=this.house;
  if(!r||!walking||Math.abs(x-r.site.x)>47||Math.abs(z-r.site.z)>42)return false;
  const p=Venues.local(r.site,{x,y:eye,z});
  if(Math.abs(p.x+12)<1.332&&p.z<11.429&&p.z>10.63&&!this.moving&&p.y<E4Block.top)return true;
  return !!r.office.block?.(p)
 },
 place(k){
  const r=this.house;if(!r)return null;
  const pts={
   e4:[-12,46,-12,17.041,7.68],
   e4shade:[-12.558,14.56,-6.72,18.81,1.39],
   e40706:[-10.374,15.957,4.05,14.307,1.655],
   office:[3.162,12.41,3.676,6.868,1.337]
  };
  if(!Object.hasOwn(pts,k))return null;
  this.stop();
  const [x,z,X,Z,H]=pts[k],g=k==='e4',h=g?0:r.officeY;
  const a=r.v(x,h+1.78,z),b=r.v(X,h+H,Z);
  if(g)a.y=(pedestrianY(a.x,a.z,true)??height(a.x,a.z))+1.78;
  if(k==='office')r.office.openNow?.();
  return view(a.x,a.y,a.z,b.x,b.z,b.y)
 },
 update(r,p,inside){
  const show=walking&&!Riding.active&&!Journey.driving&&!mapOpen&&!which&&!tour&&!travel&&!window.CampusLens?.active&&(inside||p.x>-23&&p.x<-.56&&p.z>18&&p.z<54);
  if(!show){if(this.pill)this.pill.hidden=true;return}
  if(!this.pill){
   const el=this.pill=document.createElement('button');el.id='e4guide';el.type='button';
   el.innerHTML='<b>E4</b><span></span><i>›</i>';el.title='E4 楼层导览';
   el.addEventListener('click',()=>{if(!this.moving)this.inspect()});
   document.body.append(el)
  }
  let n=r.floor(p),caption='4 层庭院 · 直行乘梯至 7 层';
  const riding=!!this.moving;
  if(riding){caption='电梯  '+String(r.lift.last).padStart(2,'0')+'  →  '+this.moving.to+' 层'}
  else if(inside){
   if(r.office.contains?.(p))caption=Venues.seat?'E4-07-06 · 已入座':'E4-07-06 · 办公室';
   else if(p.x<-17&&p.z<13.85)caption='楼梯 · '+n+' 层';
   else if(n===4&&p.x>-6.852&&p.x<15.771&&p.z<13.71)caption='E-Cube '+(1+Math.floor((p.x+6.865)/7.545))+' · 研讨室';
   else if(n===7){
    const dx=3.165-p.x;
    if(Math.abs(dx)<1.56)caption='E4-07-06 · 靠近开门';
    else{
     const right=Math.cos(yaw-r.site.angle)*dx>0;
     const ahead=Math.sin(yaw-r.site.angle)*dx>0;
     const a=Math.abs(Math.sin(yaw-r.site.angle))>.614?(ahead?'↑':'↶'):(right?'→':'←');
     caption=a+'   E4-07-06  ·  '+Math.ceil(Math.abs(dx))+' m'
    }
   }else if(r.lift.near(p))caption=matchMedia('(pointer:coarse)').matches?'点电梯选 7 层':'按 X 选 7 层';
   else caption=n+' 层 · 电梯与楼梯'
  }
  const el=this.pill;
  if(this.last!==caption){el.querySelector('span').textContent=caption;this.last=caption}
  el.hidden=false;el.disabled=riding
 }
};
