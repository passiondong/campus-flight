'use strict';
// A short table football match in The Box Office. Fixed substeps keep a
// fast kick from skipping a rod on low frame-rate GPUs. No network data.
const CollegeKickers=(()=>{
 const rows=[[289,1],[253,2],[215,3],[173,3],[136,2],[98,1]];
 const gold=0xf5b437,ink=0x1d2226;
 function table(r,x,y,z,room='The Box Office'){
  r.wood(x,y+.754,z,1.522,.208,.811,0x3a2d29);
  r.box(x,y+.865,z,1.418,.028,.747,0x527452);
  r.hit(x,y,z,1.592,.969,1.085);
  for(let j of [-1,1]){
   for(let i of [-1,1]){
    r.wood(x+j*.542,y+.351,z+i*.317,.101,.704,.097,0x463737);
    r.wood(x+j*.743,y+.911,z+i*.25,.098,.193,.276,0xc2ab7f)
   }
   r.wood(x,y+.941,z+j*.391,1.533,.223,.071,0xd1b894);
   r.wood(x,y+1.062,z+j*.391,1.581,.033,.093,0x39342d);
   r.wood(x+j*.747,y+1.035,z,.098,.053,.826,0x33322d);
   r.box(x,y+.885,z+j*.331,1.331,.007,.009,white);
   for(let i of [0,1])r.box(x+j*(.506+i*.177),y+.885,z,.009,.007,.386,white);
   for(let i=0;i<8;i++)r.part('soft',x+j*.754,y+1.116,z+(i-3.5)*.028,.018,.04,.014,i<4?gold:0x262422)
  }
  r.box(x,y+.885,z,.009,.007,.664,white);
  for(let i=0;i<8;i++){
   const u=x+(i-3.5)*.172,n=[1,2,3,5,5,3,2,1][i],s=[1,1,-1,1,-1,1,-1,-1][i];
   r.beam([u,y+.966,z-.55],[u,y+.966,z+.55],.01,0xd8d8d5,'rod');
   r.beam([u,y+.966,z+.486*s],[u,y+.966,z+.607*s],.022,0x242323,'rod');
   for(let j=0;j<n;j++){
    const v=z+(j-(n-1)/2)*.651/(n+.617),k=s>0?gold:ink;
    r.box(u,y+.977,v,.037,.073,.037,k);
    r.part('soft',u,y+1.031,v,.022,.026,.023,k);
    r.box(u+.007*s,y+.921,v,.021,.044,.025,k)
   }
  }
  r.part('soft',x+.095,y+.915,z-.076,.032,.032,.032,white);
  for(let k of [-1,1])r.action(x,y,z+.833*k,1.598,'桌上足球 · 和同学来一局',()=>open(room),-.154,.39)
 }
 const white=0xfbf5de;
 function open(room='The Box Office'){
  if(!openPanel('collegeBall','桌上足球　·　'+room,true))return;
  Journey.clearInput();
  const top=document.createElement('p'),canvas=document.createElement('canvas'),note=document.createElement('p'),controls=document.createElement('div');
  top.setAttribute('role','status');top.style.cssText='display:flex;justify-content:center;font-weight:650;color:#f9dda0;font-variant-numeric:tabular-nums';
  canvas.id='collegeTable';canvas.setAttribute('aria-label','控制下方黄队左右移动，球靠近时点射门');canvas.tabIndex=0;
  canvas.width=520;canvas.height=780;
  canvas.style.cssText='display:block;margin:8px auto 4px;width:clamp(133px,min(94%,39vh,calc(66vh - 193px)),271px);height:auto;touch-action:none;border:2px solid #f4bd6780;border-radius:13px;cursor:crosshair';
  note.style.cssText='min-height:2.1em;line-height:1.48';
  controls.style.cssText='display:grid;grid-template-columns:1fr 1.45fr 1fr;gap:6px;margin:8px 0';
  panel.append(top,canvas,controls,note);
  const g=canvas.getContext('2d');g.scale(2,2);
  let aim=130,home=130,cpu=130,key=0,cv=0,l=0,r=0,finish=false,age=0,phase=.54,burst=0;
  const b={x:130,y:195,u:57,v:106};
  const players=rows.map(([y,n],i)=>({y:y<194?y-47:y+47,n,home:i<3}));
  const xj=(p,j)=>(p.home?home:cpu)+(j-(p.n-1)*.5)*53;
  const set=text=>{top.textContent='你　'+l+'　∶　'+r+'　同学';note.textContent=text};
  const hint='你是黄队。拖动或按 ← → 控球，点射门或按空格，先得 3 分获胜。';
  set(hint);
  function goal(us){
   if(us)l++;else r++;
   if(l===3||r===3){
    finish=true;set(l===3?'你赢了！换个角度再试一次。':'这局同学获胜。再试试把球打向边线。');return
   }
   Object.assign(b,{x:130,y:195,u:(l+r)%2?64:-83,v:us?119:-119});
   phase=.974;set(us?'黄队得分！准备接发球。':'同学得分。移动门将保护中路。')
  }
  function tick(dt){
   if(finish)return;
   if(key)aim=clamp(aim+key*238*dt,69,191);
   const prev=home;home+=clamp((aim-home)*16,-294,294)*dt;cv=(home-prev)/dt;
   age+=dt;burst=Math.max(0,burst-dt);
   if(phase>0){phase-=dt;if(phase<=0)set(hint);return}
   const target=clamp(b.x+26*Math.sin(age*3.657)+14*Math.sin(age*5.64),69,191);
   cpu+=clamp((target-cpu)*3.65,-96,96)*dt;
   b.x+=b.u*dt;b.y+=b.v*dt;
   if(b.x<14||b.x>246){b.u=-b.u;b.x=clamp(b.x,14,246)}
   if(b.y<15||b.y>375){
    if(Math.abs(b.x-130)<40){goal(b.y<15);return}
    b.y=clamp(b.y,15,375);b.v*=-1
   }
   for(const p of players){
    if(Math.abs(b.y-p.y)>16.25)continue;
    for(let j=0;j<p.n;j++){
     let x=xj(p,j),dx=b.x-x;
     if(Math.abs(dx)>16.7)continue;
     const hit=p.home?burst>0||b.v>0:b.v<0;
     if(!hit)continue;
     const dir=p.home?-1:1,kick=p.home&&burst>0;
     b.y=p.y+dir*16.62;
     b.v=dir*(kick?288:152+13*Math.sin(age));
     b.u=clamp(7.6*dx+cv*(p.home?.496:0)+Math.sin(age*3)*41,-214,214);
     if(kick)burst=0;
     return
    }
   }
  }
  function render(){
   g.fillStyle='#102f33';g.fillRect(0,0,260,390);
   for(let i=0;i<10;i++){g.fillStyle=i%2?'#356c58':'#376f5c';g.fillRect(8,8+37.4*i,244,37.5)}
   g.strokeStyle='#cee1cb';g.lineWidth=1.11;
   g.strokeRect(13,15,234,360);g.strokeRect(13,195,234,0);
   g.beginPath();g.arc(130,195,33,0,tau);g.stroke();
   for(let z of [15,375]){
    g.strokeRect(69,z,122,z<250?42:-42);
    g.fillStyle='#0a2029';g.fillRect(90,z-7,80,14);
    g.fillStyle='#fff3d1';for(let x of [87,170])g.fillRect(x,z-7,3,14)
   }
   const rect=(x,y,w,h,c,r=3)=>{g.fillStyle=c;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fill()};
   for(let p of players){
    const y=p.y;
    rect(130,y+3,260,4,'#13252380');rect(130,y,260,3,'#abc6c3');
    for(let j=0;j<p.n;j++){
     let x=xj(p,j);
     rect(x,y+3,18,21,'#0e192a75');
     rect(x,y+(p.home?-7:7),11,p.home&&burst>0?21:12,'#e1ddd5');
     rect(x,y,19,16,p.home?'#ffbf4a':'#282d40',4);
     rect(x,y,9,11,p.home?'#ffdf88':'#65687d',4)
    }
   }
   rect(b.x,b.y+2,15,13,'#142e28a8',7);rect(b.x,b.y,13,13,'#fff9ea',7);
   rect(b.x+1,b.y-1,5,5,'#81584b',2);
   if(finish){rect(130,195,157,44,'#0c192bf0',10);g.fillStyle='#ffda82';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText(l===3?'黄队胜出':'同学获胜',130,201)}
  }
  const align=e=>{const a=canvas.getBoundingClientRect();aim=clamp(260*(e.clientX-a.left)/a.width,69,191)};
  const strike=()=>{if(!finish)burst=.32};
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});align(e);strike()};
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))align(e)};
  const handle=e=>{
   if(!canvas.isConnected)return;
   let d=['ArrowLeft','KeyA'].includes(e.code)?-1:['ArrowRight','KeyD'].includes(e.code)?1:0;
   if(!d&&e.code!=='Space')return;
   e.stopImmediatePropagation();e.preventDefault();
   if(e.type==='keydown'){if(d)key=d;else strike()}else if(key===d)key=0
  };
  const ctl=new AbortController(),reset=()=>{key=0;phase=Math.max(phase,.46)};
  for(let id of ['keydown','keyup'])window.addEventListener(id,handle,{capture:true,signal:ctl.signal});
  window.addEventListener('blur',reset,{signal:ctl.signal});
  for(let i of [-1,0,1]){
   const e=button(controls,i?i<0?'◀':'▶':'射门',()=>{if(!i)strike()},'');
   e.style.cssText='background:'+(i?'#396061':'#ecc075')+';color:'+(i?'white':'#193039')+';border:0;border-radius:9px;min-height:45px;font-weight:bold;font-size:17px;touch-action:none';
   e.onpointerdown=t=>{e.setPointerCapture(t.pointerId);key=i;if(!i)strike()};
   e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>{if(key===i)key=0}
  }
  button(panel,'重新开局',()=>{closePanel();open(room)});
  button(panel,room==='The Box Office'?'回到放映室':'回到活动室',()=>closePanel());
  let clock=performance.now();
  function loop(t){
   if(!canvas.isConnected||which!=='collegeBall'){ctl.abort();return}
   let step=Math.min(.07,(t-clock)*.001);clock=t;
   if(document.hasFocus()&&!document.hidden)while(step>.00001){let dt=Math.min(.008,step);tick(dt);step-=dt}
   render();requestAnimationFrame(loop)
  }
  render();requestAnimationFrame(loop)
 }
 return {table,open}
})();
