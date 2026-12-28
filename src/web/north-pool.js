'use strict';
// Short six-ball practice rack. Everything is local, including the cloth,
// cue guide and collisions. A strike uses a fixed time step on touch too.
const NorthPool=(()=>{
 const colors=[0xfffbe6,0xf2b52c,0x2f60a3,0xb53e42,0x8065af,0xd76e2d,0x197256];
 function table(r,x,y,z,blue,room){
  const edge=0x4d3227,top=blue?0x2e799a:0x3a7c68;
  r.box(x,y+.648,z,2.646,.277,1.482,edge);
  r.part('fabric',x,y+.796,z,2.492,.041,1.318,top);
  for(let i of [-1,1]){
   r.wood(x+i*1.283,y+.81,z,.113,.141,1.451,edge);
   for(let k of [-1,1]){
    r.wood(x+i*.621,y+.806,z+k*.708,1.233,.15,.107,edge);
    r.box(x+i*1.116,y+.302,z+k*.563,.187,.598,.191,edge);
    r.box(x+i*1.116,y+.037,z+k*.563,.198,.077,.203,0xa3a6a0);
    for(let j=1;j<5;j++)r.part('disc',x+i*j*.254,y+.887,z+k*.704,.012,.011,.013,0xe6c88e)
   }
   for(let k of [-1,0,1])r.part('disc',x+k*1.206,y+.872,z+i*.64,.074,.031,.071,0x13191a)
  }
  let i=0;
  for(let j=0;j<3;j++)for(let k=0;k<=j;k++)r.part('soft',x+.471+.06*j,y+.849,z+.069*(k-j*.5),.033,.033,.033,colors[++i]);
  r.part('soft',x-.593,y+.849,z,.033,.033,.033,colors[0]);
  r.part('rod',x-.319,y+.895,z-.374,.014,1.587,.013,0xcfa25d,.193,0,PI/2);
  r.hit(x,y,z,2.694,.899,1.515);
  for(let k of [-1,1])r.action(x,y,z+k*1.182,1.634,'台球 · 六球练习',()=>open(room,blue),-.094,.406)
 }
 function open(name,blue){
  if(!openPanel('northPool','台球　·　六球练习',true))return;
  Journey.clearInput();
  const el=k=>document.createElement(k),status=el('p'),board=el('canvas'),power=el('input'),pad=el('div'),note=el('p');
  board.width=560;board.height=1040;board.tabIndex=0;board.id='northTable';
  board.setAttribute('aria-label','点球桌瞄准，再按击球。方向键微调，空格击球。');
  board.style.cssText='display:block;margin:6px auto;width:clamp(132px,min(96%,36vh,calc(53vh - 153px)),310px);height:auto;touch-action:none;cursor:crosshair';
  status.setAttribute('role','status');status.style.cssText='text-align:center;color:#ffda93;font-weight:bold;font-variant-numeric:tabular-nums;margin:6px 0';
  power.type='range';power.setAttribute('aria-label','球杆力度');power.min=12;power.max=100;power.value=68;
  power.style.cssText='display:block;width:92%;margin:5px auto;height:24px;accent-color:#ffc679';
  pad.style.cssText='display:grid;grid-template-columns:1fr 2fr 1fr;gap:6px;margin:5px 0';
  note.style.cssText='line-height:1.47;min-height:2.3em;margin:6px 0';
  panel.append(status,board,power,pad,note);
  const r=6.65,W=240,H=480,tone=blue?'#185d78':'#216453',g=board.getContext('2d');
  g.scale(2,2);g.translate(20,20);
  const balls=[],pockets=[];
  for(let x of [0,W])for(let y of [0,H/2,H])pockets.push([x,y]);
  let aim=-PI/2,moving=false,foul=false,shots=0,sum=0,finish=false,drag=false,cue;
  const set=(m='')=>{
   status.textContent='进球   '+sum+' / 6　　 杆数   '+shots;
   note.textContent=m||'点球桌瞄准，滑动调节力度，点「击球」。左右键可微调，空格出杆。';
  };
  function add(x,y){const id=balls.length;balls.push({id,x,y,u:0,v:0,out:false,c:'#'+colors[id].toString(16).padStart(6,'0')})}
  add(120,361);
  for(let i=0;i<3;i++)for(let k=0;k<=i;k++)add(120+(k-i*.5)*13.57,132-11.714*i);
  cue=balls[0];
  function strike(){
   if(moving||finish)return;
   const v=+power.value*8.77;
   cue.u=v*Math.cos(aim);cue.v=v*Math.sin(aim);moving=true;foul=false;shots++;set('滚动中…')
  }
  const correct=delta=>{if(!moving&&!finish)aim+=delta};
  function tick(dt){
   for(let b of balls){
    if(b.out)continue;
    b.x+=b.u*dt;b.y+=b.v*dt;
    if(pockets.some(([x,y])=>(x-b.x)**2+(y-b.y)**2<12.841**2)){
     b.out=true;b.u=b.v=0;
     if(b===cue)foul=true;else sum++;
     continue
    }
    if(b.x<r||b.x>W-r){b.x=clamp(b.x,r,W-r);b.u=(b.x===r?1:-1)*Math.abs(b.u)*.82}
    if(b.y<r||b.y>H-r){b.y=clamp(b.y,r,H-r);b.v=(b.y===r?1:-1)*Math.abs(b.v)*.82}
    const speed=Math.hypot(b.u,b.v),drag=speed<.5?0:Math.max(0,1-dt*(.592+79.22/speed));
    b.u*=drag;b.v*=drag
   }
   for(let i=0;i<balls.length-1;i++){
    const a=balls[i];if(a.out)continue;
    for(let j=i+1;j<balls.length;j++){
     const b=balls[j];if(b.out)continue;
     const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l>=r*2||l<.00001)continue;
     const x=dx/l,y=dy/l,f=(r*2-l)*.5+.001;
     a.x-=x*f;a.y-=y*f;b.x+=x*f;b.y+=y*f;
     const impulse=((a.u-b.u)*x+(a.v-b.v)*y)*.982;
     if(impulse<=0)continue;
     a.u-=x*impulse;a.v-=y*impulse;b.u+=x*impulse;b.v+=y*impulse
    }
   }
   moving=balls.some(p=>!p.out&&p.u*p.u+p.v*p.v>.0025);
   if(moving)return;
   finish=sum===6;
   if(foul){
    for(let j=0;j<=12;j++){
     const x=120+(j%2?1:-1)*Math.ceil(j/2)*16.149;
     if(!balls.some(t=>!t.out&&Math.hypot(x-t.x,361-t.y)<r*2+.441)){
      Object.assign(cue,{x,y:361,u:0,v:0,out:false});break
     }
    }
   }
   set(finish?'清台完成！用了 '+shots+' 杆。':foul?'白球入袋，已放回开球线。':'')
  }
 function guide(){
  // Find the first contact with an object ball or with a rail.
  const c=Math.cos(aim),s=Math.sin(aim),x=cue.x,y=cue.y;
  let d=Math.min(((c>0?W-r:r)-x)/(c||.00001),((s>0?H-r:r)-y)/(s||.00001)),to=null;
  if(!c||!s)d=c?((c>0?W-r:r)-x)/c:((s>0?H-r:r)-y)/s;
  for(let b of balls){
   if(b.out||b===cue)continue;
   const dx=b.x-x,dy=b.y-y,proj=c*dx+s*dy,dist=4*r*r-(s*dx-c*dy)**2;
   if(proj<=0||dist<0)continue;
   const hit=proj-Math.sqrt(dist);
   if(hit<d){d=Math.max(0,hit);to=b}
  }
  const u=x+c*d,v=y+s*d;
  g.setLineDash([4,4]);line(x,y,u,v,1.163,'#f6fff2cb');g.setLineDash([]);
  if(to){
   circle(u,v,r,'#fcf8d164');
   line(to.x,to.y,to.x+3.872*(to.x-u),to.y+3.872*(to.y-v),1.581,'#ffd276')
  }
  line(x-10*c,y-10*s,x-129*c,y-129*s,3.56,'#edc286');
  line(x-10*c,y-10*s,x-14*c,y-14*s,3.2,'#62c3db')
 }
 function line(x,y,u,v,w,k){
  g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function circle(x,y,s,k){g.fillStyle=k;g.beginPath();g.arc(x,y,s,0,6.284);g.fill()}
 function render(){
  g.clearRect(-20,-20,280,520);
  g.fillStyle='#644430';g.beginPath();g.roundRect(-19,-19,W+38,H+38,19);g.fill();
  g.fillStyle=blue?'#2685aa':'#31866d';g.fillRect(-5,-5,W+10,H+10);
  g.fillStyle=tone;g.fillRect(0,0,W,H);
  for(let i=0;i<9;i++)for(let x of [-11,W+11])if(i%4)circle(x,H*i/8,1.256,'#eadda7');
  line(0,361,W,361,.712,'#ffffff38');
  for(let [x,y] of pockets){circle(x,y,12.3,'#bd8d58');circle(x,y,10.958,'#0e1716')}
  g.save();g.beginPath();g.rect(-1,-1,W+2,H+2);g.clip();
  if(!moving&&!finish)guide();
  for(let t of balls)if(!t.out){
   const {x,y,id}=t;
   circle(x+.809,y+2.121,r+.317,'#03181377');circle(x,y,r,t.c);
   if(id){
    circle(x,y,4.101,'#fff4e8');g.font='bold 6.5px Arial';g.textAlign='center';g.fillStyle='#0b1717';g.fillText(id,x,y+2.212)
   }
   circle(x-3.162,y-3.55,1.248,'#ffffffbc')
  }
  g.restore()
 }
 function pointer(t){
  if(!drag||moving||finish)return;
  const b=board.getBoundingClientRect();
  const x=(t.clientX-b.left)*280/b.width-20-cue.x,y=(t.clientY-b.top)*520/b.height-20-cue.y;
  if(x*x+y*y>9)aim=Math.atan2(y,x)
 }
 board.onpointerdown=t=>{if(t.isPrimary===false)return;board.setPointerCapture(t.pointerId);drag=true;pointer(t)};
 board.onpointermove=pointer;
 board.onpointerup=board.onlostpointercapture=board.onpointercancel=()=>{drag=false};
 const ctl=new AbortController();
 const key=e=>{
  if(which!=='northPool'||e.altKey||e.metaKey||e.ctrlKey)return;
  const k=e.code;
  if(!['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k))return;
  e.stopImmediatePropagation();e.preventDefault();
  if(e.type==='keyup')return;
  if(k==='Space'){if(!e.repeat)strike()}
  else if(k==='ArrowUp'||k==='ArrowDown'){power.value=+power.value+(k==='ArrowUp'?4:-4);label()}
  else correct(k==='ArrowLeft'?-.006:.006)
 };
 for(let k of ['keydown','keyup'])window.addEventListener(k,key,{capture:true,signal:ctl.signal});
 let hit;
 const label=()=>{hit.querySelector('span').textContent='击球　'+power.value+'%'};
 for(let k of [-1,0,1]){
  const b=button(pad,k?(k<0?'↶':'↷'):'击球',()=>k?correct(.009*k):strike(),'');
  b.style.cssText='touch-action:manipulation;border:0;border-radius:9px;min-height:43px;font-size:'+(k?21:15)+'px;color:'+(k?'white':'#203030')+';background:'+(k?'#385b58':'#ffd186')+';font-weight:bold';
  if(!k)hit=b;else b.setAttribute('aria-label',k<0?'向左微调':'向右微调')
 }
 power.oninput=label;label();
 button(panel,'重新摆球',()=>{closePanel();open(name,blue)},'row',name);
 button(panel,'收杆离开',()=>closePanel());
 let clock=performance.now(),rest=0,refresh=false;
 function loop(t){
  if(!board.isConnected||which!=='northPool'){ctl.abort();return}
  const dt=Math.min(.096,(t-clock)*.001);clock=t;
  if(!document.hidden&&moving){
   rest+=dt;
   while(moving&&rest>=1/240){tick(1/240);rest-=1/240}
   if(!moving)rest=0;
   refresh=true
  }
  if(refresh||!moving&&last!==aim){render();last=aim;refresh=false}
  requestAnimationFrame(loop)
 }
 let last=null;set();render();requestAnimationFrame(loop)
 }
 return {table,open}
})();
