'use strict';
(async()=>{
 const el=id=>document.getElementById(id),by=s=>Array.from(document.querySelectorAll(s));
 const query=new URLSearchParams(location.search);
 const safe=query.get('safe')==='1';
 const view=el('view'),frame=el('stage'),status=el('status');
 const clamp=(k,a,b)=>Math.max(a,Math.min(b,k)),smooth=(a,b,rate,t)=>a+(b-a)*(1-Math.exp(-rate*t));
 const use=(id,v)=>el(id).setAttribute('aria-pressed',String(!!v));
 const actions={sl63:{color:0,top:0,door:0,lit:false},apache:{color:0,top:0,door:0,lit:false}};
 let probe=null,started=false;
 let id='sl63',air=false,model,stage,settings,bright=false,door=0,inside=false;
 let az=39,tilt=14,goal=39,pitch=14,zoom=1,spin=false,dirty=true,time=0;
 let w=0,h=0,down=new Map(),last=0;
 function options(){
  for(const k of ['weather','campus','quality']){
   const key=k==='quality'?'q':k;
   const a=el(k);
   if(Array.from(a.options).some(o=>o.value===query.get(key)))a.value=query.get(key);
   a.onchange=link
  }
 }
 function link(){
  const qp=new URLSearchParams({q:el('quality').value,paint:settings.color});
  const weather=el('weather').value;
  if(['gold','day','night'].includes(weather))qp.set('light',weather);else qp.set('season',weather);
  if(air){qp.set('air','apache');qp.set('state',settings.door?'pad':'hover')}
  else{
   qp.set('drive','sl63');qp.set('roof',settings.top?'closed':'open');
   if(el('campus').value==='seu')qp.set('dest','arena')
  }
  if(inside)qp.set('camera','cockpit');
  el('start').href='CampusFlight.html?'+qp+'#'+el('campus').value
 }
 function drawColors(){
  const names=air?Apache.livery:SLRoadster.names,colors=air?Apache.color:SLRoadster.paints;
  el('paints').replaceChildren();
  colors.forEach((c,i)=>{
   const b=document.createElement('button');b.type='button';b.title=names[i];
   b.style.setProperty('--paint','#'+c.toString(16).padStart(6,'0'));
   b.setAttribute('aria-label',names[i]);b.setAttribute('aria-pressed',String(settings.color===i));
   if(i===settings.color)el('tint').textContent=names[i];
   b.onclick=()=>{
    settings.color=i;
    if(air)model?.tint(i);else model?.changeColor(i);
    el('tint').textContent=names[i];for(const o of el('paints').children)o.setAttribute('aria-pressed',String(o===b));
    dirty=true;link()
   };
   el('paints').appendChild(b)
  })
 }
 function apply(){
  const {top,door:d,lit}=settings;
  use('motion',top);use('side',d);use('beam',lit);
  el('motion').textContent=air?(top?'停止旋翼':'启动旋翼'):(top?'收起软顶':'升起软顶');
  el('side').textContent=air?(d?'从地面起飞':'从空中出发'):(d?'关闭车门':'打开车门');
  el('side').title=air?'切换游戏的出发方式':'开合两侧车门';
  el('beam').textContent=air?'着陆灯':'车灯';
  el('start').firstElementChild.textContent=air?(d?'前往停机坪':'进入飞行'):'进入驾驶';
  if(model){
   model.target=top;
   if(air)model.updateLights(lit);
   else model.light({parked:!lit,beams:lit,brake:lit});
   dirty=true
  }
  link()
 }
 function mode(n,snap=false){
  inside=n===3;spin=false;use('auto',false);zoom=1;
  const a=air?[44,90,-139,0]:[39,90,-145,0];
  goal=a[n];pitch=[12,5,14,0][n];
  if(snap||inside){az=goal;tilt=pitch}
  by('.angle').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.view)===n)));
  if(air)model?.interior(inside?1:0);
  if(!air&&model)model.glass.opacity=inside?.072:.247;
  if(stage)stage.dirty=true;
  dirty=true;link()
 }
 function select(next){
  id=next;air=id==='apache';settings=actions[id];
  el('line').textContent=air?'APACHE  /  LONGBOW':'MERCEDES-AMG';
  el('title').textContent=el('edition').textContent=air?'AH-64E':'SL 63';
  el('sub').textContent=air?'阿帕奇 · 双座观光飞行':'奔驰 · V8 软顶敞篷跑车';
  el('pt').textContent=air?'机身涂装':'车漆';
  status.textContent='模型含动画。选择流畅档可导出轻量版。';
  el('measure').textContent=air?'四叶主旋翼  /  双座舱':'可折叠软顶  /  双门';
  by('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(id===b.dataset.kind)));
  drawColors();model?.form.release();model=null;door=settings.door;
  if(stage){
   const opts={color:settings.color,low:safe||matchMedia('(max-width: 560px)').matches,closed:!!settings.top};
   model=air?new Apache(opts):new SLRoadster(opts);
   if(!air){model.setOpen(door);model.previewWheels(0,-.129)}
   stage.subject(model,air);started=false
  }
  apply();mode(0,true);
  document.title=el('title').textContent+' · 云游校园'
 }
 function resize(){
  if(!stage)return;
  w=frame.clientWidth;h=frame.clientHeight;
  stage.size(w,h);dirty=true
 }
 function pose(dt){
  const cam=stage.camera;
  if(inside){
   cam.position.fromArray(air?Apache.eye:[.37,1.109,-.531]);
   cam.rotation.set((air?-.174:-.139)+tilt*Math.PI/180,Math.PI+az*Math.PI/180,0,'YXZ');
   cam.near=air?.075:.117;
   cam.fov=clamp((air?76:72)/zoom,54,95)+(w<h?5:0);cam.updateProjectionMatrix()
  }else{
   const aspect=w/h,k=1/Math.max(.51,aspect),side=Math.abs(Math.sin(az*Math.PI/180));
   const span=air?Math.max(24.73,36.855*k):Math.max(7.412,(8.407+3.85*side)*k);
   const extra=air?0:Math.sin(model.roof*Math.PI)*.27;
   const facing=Math.cos(az*Math.PI/180);
   const focus=air?[0,1.798,-1.546+.379*facing]:[0,.55+extra,.348*facing];
   const distance=span*zoom*(air?1:1+.095*door+.062*extra);
   cam.near=.036;
   stage.view(az,tilt,distance,focus,air?27.5:27)
  }
 }
 function render(now){
  requestAnimationFrame(render);
  if(!stage||stage.renderer.getContext().isContextLost())return;
  const dt=Math.min(.054,(now-(last||now))*.001);last=now;
  let move=false;
  if(model&&stage&&!document.hidden){
   if(spin&&!inside)goal+=dt*15;
   const delta=(goal-az)%360;
   const yaw=Math.abs(delta)>180?delta-360*Math.sign(delta):delta;
   if(Math.abs(yaw)>.012||Math.abs(pitch-tilt)>.012){
    az=smooth(az,az+yaw,10,dt);tilt=smooth(tilt,pitch,10,dt);dirty=true
   }
   if(air){
    if(model.target||model.rpm>0){
     model.animate(dt,{lamp:settings.lit});move=true;time+=dt;
     if(time>.097){time=0;model.readouts({rpm:model.rpm,mode:'STANDBY'})}
    }
   }else{
    if(model.moveRoof(dt))move=true;
    if(Math.abs(door-settings.door)>.00048){
     door=smooth(door,settings.door,5.89,dt);model.setOpen(door);move=true
    }
    if(door>.005)for(const w of model.quarters)w.front.visible=false;
    else if(!move&&model.roof===1)for(const w of model.quarters)w.front.visible=true
   }
   if(dirty||move){
    pose(dt);
    try{
     stage.draw(move&&(!air||model.rpm<.48||time===0));dirty=false;
     if(!started&&!stage.renderer.getContext().isContextLost()){
      started=true;el('center').hidden=true
     }
    }catch(err){
     if(stage?.renderer.getContext().isContextLost())return;
     dirty=false;model=null;
     recover('设备无法显示这个模型。仍可直接进入校园或下载模型。');
     console.error(err)
    }
   }
  }
 }
 function rotate(x,y){
  spin=false;use('auto',false);goal-=x*.317;
  pitch=clamp(pitch+y*.24,inside?-53:.5,inside?48:78);
  if(inside)goal=clamp(goal,-92,92);
  else by('.angle').forEach(b=>b.setAttribute('aria-pressed','false'))
 }
 function scale(r){zoom=clamp(zoom*r,inside?.741:.426,1.84);dirty=true}
 function recover(message){
  const info=el('center'),go=document.createElement('a');
  info.textContent=message;info.hidden=false;info.className='retry';
  go.textContent=safe?'重新载入展厅':'以低负载模式重开';
  go.href='?'+new URLSearchParams({vehicle:id,safe:1,q:el('quality').value,campus:el('campus').value,weather:el('weather').value});
  info.appendChild(go)
 }
 function mount(){
  stage=new VehicleStage(view,{bright,probe,shadow:safe?512:innerWidth>1000?2048:1024,dpr:safe?.76:Math.min(1.75,devicePixelRatio),safe});
  resize()
 }
 function bind(){
  by('[data-kind]').forEach(b=>b.onclick=()=>{if(id!==b.dataset.kind)select(b.dataset.kind)});
  by('.angle').forEach(b=>b.onclick=()=>mode(Number(b.dataset.view)));
  el('auto').onclick=()=>{
   if(inside)mode(0,true);spin=!spin;use('auto',spin)
  };
  el('motion').onclick=()=>{
   if(!air&&inside)mode(2);
   settings.top=1-settings.top;apply()
  };
  el('beam').onclick=()=>{settings.lit=!settings.lit;apply()};
  el('side').onclick=()=>{settings.door=1-settings.door;if(!air&&inside)mode(0);apply()};
  el('lamp').onclick=()=>{bright=!bright;stage?.theme(bright);use('lamp',bright);dirty=true};
  if(!document.fullscreenEnabled)el('full').style.display='none';
  el('full').onclick=async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await frame.requestFullscreen()}catch{status.textContent='浏览器未启用全屏。'}
  };
  view.onpointerdown=e=>{
   view.setPointerCapture(e.pointerId);down.set(e.pointerId,[e.clientX,e.clientY])
  };
  view.onpointermove=e=>{
   const p=down.get(e.pointerId);if(!p)return;
   const x=e.clientX,y=e.clientY;
   const o=[...down.keys()].find(i=>i!==e.pointerId);
   if(o!==undefined){
    const q=down.get(o);
    const d=Math.hypot(x-q[0],y-q[1]),old=Math.hypot(p[0]-q[0],p[1]-q[1]);
    if(d>5&&old>5)scale(old/d)
   }else rotate(x-p[0],y-p[1]);
   down.set(e.pointerId,[x,y])
  };
  view.onlostpointercapture=e=>down.delete(e.pointerId);
  view.onwheel=e=>{e.preventDefault();scale(Math.exp(clamp(e.deltaY,-131,131)*.00127))};
  view.onkeydown=e=>{
   const action={ArrowLeft:()=>rotate(-25,0),ArrowRight:()=>rotate(25,0),ArrowDown:()=>rotate(0,-20),ArrowUp:()=>rotate(0,20),
    Space:()=>el('motion').click(),Equal:()=>scale(.91),Minus:()=>scale(1.11),Home:()=>mode(0)}[e.code];
   if(action){e.preventDefault();if(e.code!=='Space'||!e.repeat)action()}
  };
  el('save').onclick=()=>{
   const b=el('save');b.disabled=true;status.textContent='正在写入模型、材质和动作…';
   requestAnimationFrame(()=>{
    try{
     const n=VehicleGLB.download(id,settings.color,el('quality').value==='0');
     status.textContent='已生成 '+VehicleGLB.filenames[id]+' · '+(n/1e6).toFixed(2)+' MB'
    }catch(e){status.textContent='无法导出。请在 Chrome 或 Edge 中重试。';console.error(e)}
    finally{b.disabled=false}
   })
  };
  const observer=new ResizeObserver(resize);
  observer.observe(frame);
  view.addEventListener('webglcontextlost',e=>{
   e.preventDefault();
   // Retire the GPU resources while their original context is lost.
   // Do not run cleanup for the old environment in the restored context.
   const a=model,s=stage;stage=null;model=null;
   try{a?.form.release();s?.dispose()}finally{
    recover('3D 图形暂时中断，正在等待浏览器恢复。也可以直接进入校园或下载模型。')
   }
  });
  view.addEventListener('webglcontextrestored',()=>{
   try{mount();select(id);dirty=true}catch(e){recover('当前浏览器无法恢复 3D 预览。可选择低负载模式重新载入。')}
  })
 }
 options();select(query.get('vehicle')==='apache'?'apache':'sl63');bind();
 try{probe=await studioProbe()}catch(e){console.warn('Studio probe unavailable',e)}
 try{mount();select(id)}catch(e){
  console.warn('3D preview unavailable',e);
  recover('当前浏览器未启用 WebGL。仍可选择载具、校区或下载模型。')
 }
 requestAnimationFrame(render)
})();
