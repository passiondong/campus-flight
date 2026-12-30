'use strict';
// The helmet is a transparent instrument layer. It never steers, moves the
// pointer, creates a WebGL context or adds a second renderer to the scene.
const VectorVisor=(()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(pointer:coarse)');
 const cyan='#7af8ff',ice='#edffff',blue='#a3e5fb',mint='#72ffd5',amber='#ffbf68',ink='#052032';
 const forward=new V(),projected=new V(),dir=new V(),ray=new V();
 const {cos,sin,tan,hypot,round,floor,abs,min,max,atan2}=Math;
 let active=false,lite=false,screen,ctx,glass,helmet,pin,compact;
 let W=0,H=0,cx=0,cy=0,unit=1,pixel=1,focal=1,narrow=false,short=false,action=false;
 let points=[],target=null,lock=null,nextPick=0,last=-1,alert='',expires=0;
 let signature='',lastYaw=0,lastPitch=0,turn=0;
 const directions=['N','NE','E','SE','S','SW','W','NW'];
 const heading=a=>((round(a)%360)+360)%360;
 const dist=d=>d>=1000?(d/1000).toFixed(2)+' km':round(d)+' m';
 function init(api){
  screen=document.createElement('div');screen.id='visor';screen.hidden=true;screen.setAttribute('aria-hidden','true');
  glass=document.createElement('canvas');screen.append(glass);
  document.querySelector('.hud').before(screen);
  const option=(name,key,icon,fn)=>{
   const b=document.createElement('button');b.type='button';b.id=name;b.setAttribute('aria-keyshortcuts',key);
   b.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+icon+'</svg><span></span><kbd>'+key+'</kbd>';
   b.onclick=()=>{if(api.active){b.blur();fn()}};
   api.dock.el.append(b);return b
  };
  helmet=option('visorSwitch','X','<path d="M3 15V9l3-5h12l3 5v6l-3 3h-3l-1 2h-4l-1-2H6z"/><path d="M3 9h18l-3 5h-3l-3-2-3 2H6z"/>',()=>toggle(api));
  pin=option('visorPin','N','<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M12 7l5 5-5 5-5-5z"/>',toggleLock);
  compact=option('visorDetail','Z','<path d="M4 17h4M16 17h4M4 12h6M14 12h6M4 7h4M16 7h4"/>',detail);
  labels()
 }
 function describe(b,short,label,state){
  b.querySelector('span').textContent=short;
  b.title=label+' ('+b.getAttribute('aria-keyshortcuts')+')';
  b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(state))
 }
 function labels(){
  describe(helmet,active?'外视':'头盔',active?'返回外部视角':'第一人称头盔',active);
  describe(compact,lite?'完整':'精简',lite?'恢复完整仪表':'精简仪表并稳定镜头',lite);
  describe(pin,lock?'释放':'锁定',lock?'释放地标':'锁定地标',!!lock)
 }
 function toggle(api){api.jetView(api.jet.cam===2?api.outerView||0:2)}
 function detail(){
  lite=!lite;document.body.classList.toggle('visor-lite',lite);last=-1;labels();
  notice(lite?'精简仪表　·　镜头稳定':'完整仪表')
 }
 function toggleLock(){
  if(!showLabels){notice('请先在设置中显示地标名称');return}
  if(lock){lock=target=null;nextPick=0;notice('已解除地标锁定')}
  else{
   // In reduced mode the automatic name is hidden. Still let the pilot
   // make a deliberate selection without first reopening all instruments.
   if(lite||!target){nextPick=0;acquire(camera,performance.now(),true)}
   if(!target){notice('转向可见的地标再锁定');return}
   lock=target;turn=0;notice('已锁定　'+lock.name)
  }
  labels();last=-1
 }
 function input(e,api){
  const code=e.code;
  if(code!=='KeyX'&&!(active&&(code==='KeyZ'||code==='KeyN')))return false;
  e.preventDefault();
  if(!e.repeat){if(code==='KeyX')toggle(api);else if(code==='KeyN')toggleLock();else detail()}
  return true
 }
 function close(){
  if(!active)return;
  screen.hidden=true;active=false;
  document.body.classList.remove('visor-on','visor-lite');
  lock=target=null;points=[];labels();
  // Drop the backing store on exit, particularly on high-DPI phones.
  glass.width=glass.height=1;signature=''
 }
 function open(){
  active=true;last=-1;traceAt=-1;nextPick=expires=0;alert='';lock=target=null;
  document.body.classList.add('visor-on');document.body.classList.toggle('visor-lite',lite);
  labels();ctx??=glass.getContext('2d',{alpha:true});
  points=pins.map(({b,v})=>({name:b.textContent,v}));
  if(D.k==='seu'&&D.valley){
   points=points.filter(t=>!/无线谷/.test(t.name));
   for(const [id,name] of [['pml','紫金山实验室'],['links','CENI 大厦'],['n2','北侧联合楼'],['row-0-1','无线谷 A5 楼'],['row-3-1','无线谷 A1 楼'],['pair0','无线谷双塔'],['east-0-1','未来网络科技中心'],['n3','悠湖人才公寓']]){
    const b=D.b.find(v=>v.id==='wv-'+id);
    if(b)points.push({name,v:new V(b.x,b.y+4.5,b.z)})
   }
  }
 }

 // Acquisition uses the same occlusion test as campus labels. A locked point
 // remains a navigation bearing even if the pilot turns away or flies past it.
 function acquire(cam,now,request=false){
  if(!showLabels){if(lock){lock=null;labels()}target=null;return}
  if(lock){target=lock;return}
  if(lite&&!request){target=null;return}
  if(now<nextPick)return;
  nextPick=now+148;
  const eye=cam.position,above=max(9,eye.y-height(eye.x,eye.z));
  cam.getWorldDirection(forward);
  let best=.81,win=null;
  for(const t of points){
   dir.subVectors(t.v,eye);
   const d=dir.length();
   if(d<23||d>min(1150,above*10+288))continue;
   const score=dir.dot(forward)/d-d*.000089+(target===t?.052:0);
   if(score<best)continue;
   projected.copy(t.v).project(cam);
   if(projected.z>1||abs(projected.x)>.68||abs(projected.y)>.56)continue;
   if(!pinVisible(t,eye,d,max(above,(d-109)*.126)))continue;
   best=score;win=t
  }
  target=win
 }
 // The pilot reacts to a potential collision before the physics has to
 // slow the suit down. Sample the same ~2 m cells as the flight controller,
 // then narrow down the first crossing, in metres, along horizontal travel.
 let obstruction=-1;
 function warning(j,now){
  const {v,x,y,z,world:w,agl,speed}=j;
  let cue='';obstruction=-1;
  if(y>w.ceiling-4&&v.y>=0)cue='高度上限';
  else if(max(abs(x+v.x),abs(z+v.z))>=w.radius-.5)cue='接近边界';
  else if(v.y< -1&&agl< -v.y*.76+1.4)cue='接近地面';
  else if(speed>4){
   const range=speed*1.1,steps=Math.ceil(range/1.94);
   const margin=agl>2.4?1.5:.12;
   const block=d=>{
    const dt=d/speed;
    const X=x+v.x*dt,Z=z+v.z*dt;
    if(max(abs(X),abs(Z))>=w.radius)return true;
    return y+v.y*dt-w.floor(X,Z)<margin
   };
   for(let i=1;i<=steps;i++){
    let right=range*i/steps;
    if(!block(right))continue;
    let left=range*(i-1)/steps;
    for(let n=0;n<3;n++){
     const mid=(left+right)*.5;
     if(block(mid))right=mid;else left=mid
    }
    obstruction=right;
    cue='前方障碍　'+max(1,round(right))+' m';break
   }
   if(!cue&&agl<2.3&&speed>11)cue='低空飞行'
  }
  if(cue){alert=cue;expires=now+228}
  else if(now>expires)alert=''
 }
 function line(points,color,width=1,fill=null){
  ctx.beginPath();ctx.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
  if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
  if(color){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
 }
 function stroke(color,width=1){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function ring(x,y,r,a,b,color,width=1){
  ctx.beginPath();ctx.arc(x,y,r,a,b);stroke(color,width)
 }
 function label(s,x,y,size,color=ice,weight=600,align='center',mono=false){
  ctx.font=weight+' '+size+'px '+(mono?'"Consolas","SFMono-Regular",monospace':'"Segoe UI","Microsoft YaHei UI",sans-serif');
  ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(s,x,y)
 }
 function shade(v=3){
  ctx.shadowColor='#001222ed';ctx.shadowOffsetY=v?.9:0;ctx.shadowBlur=v*pixel
 }
 function setup(){
  const w=innerWidth,h=innerHeight;
  const id=w+'x'+h+'/'+devicePixelRatio;
  if(signature===id&&!ctx.isContextLost?.())return;
  signature=id;W=w;H=h;cx=w*.5;cy=h*.5;
  pixel=min(max(1.25,devicePixelRatio||1),2,Math.sqrt(3300000/(W*H)));
  glass.width=round(w*pixel);glass.height=round(h*pixel);
  ctx.setTransform(glass.width/w,0,0,glass.height/h,0,0);
  ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineCap='round';
  narrow=w<730;short=h<555;
  unit=clamp(min(h/810,w/1330),.82,1.22)
 }
 // A narrow peripheral frame leaves the optical centre entirely transparent.
 function shell(j){
  const w=cx,h=cy,u=unit,k=j.throttle;
  ctx.save();ctx.translate(cx,cy);
  for(const s of [-1,1]){
   ctx.save();ctx.scale(s,1);
   const t=narrow?4:11*u,a=w*.49;
   line([0,-h,a,-h+t,a+22,-h+t+6,w*.86,-h+t+6,w,-h+t+34,w,-h],null,0,'#0319298a');
   line([a*.85,-h+t,a,-h+t,a+23,-h+t+6,w*.86,-h+t+6,w,-h+t+34],'#91eafa91',1);
   line([a+24,-h+t+9,a+65,-h+t+9],cyan,1.6);
   if(!short){
    const edge=narrow?5:15*u;
    const b=h*.56,m=h*.34;
    line([w,-b-35,w-edge,-m,w-edge,m,w,b+35],null,0,'#00253972');
    line([w,-b-29,w-edge-2,-m,w-edge-2,m,w,b+29],'#84ebfc75',1);
    for(const e of [-1,1]){
     ctx.save();ctx.scale(1,e);
     line([w-edge-5,m*.61,w-edge-5,m,w-edge-1,m+19],'#adfcffad',1.25);
     for(let i=0;i<4;i++)line([w-edge,m*(.4-i*.08),w-edge+5,m*(.4-i*.08)+3],i===0?cyan:'#b5fcff88',1.5);
     ctx.restore()
    }
   }
   const foot=short?5:13*u;
   line([0,h,w*.64,h-foot,w*.68,h-foot*1.92,w*.91,h-foot*1.92,w,h-foot*3.6,w,h],null,0,'#062137ae');
   line([w*.51,h-foot,w*.64,h-foot,w*.68,h-foot*1.92,w*.91,h-foot*1.92,w,h-foot*3.6],'#89efff9c',1);
   if(!short&&!narrow){
    for(let i=0;i<19;i++){
     const x=w*.69+i*min(8,w*.011);
     line([x,h-foot*1.5,x+3,h-foot*1.5+5],i<round(19*k)?cyan:'#aedef84d',3.3)
    }
   }
   ctx.restore()
  }
  ctx.restore()
 }

 function compass(j){
  const h=j.h/rad,k=heading(h);
  const micro=short||W<905,slim=micro||lite;
  const y=narrow&&!short?min(max(153,H*.2),181):short?30:W<1110?37:43;
  const span=slim?min(cx*.48,short?max(46,cx-250):135):min(266*unit,cx*.38);
  const cap=slim?33:43;
  const names=directions;
  ctx.save();ctx.translate(cx,y);
  const wash=ctx.createLinearGradient(-span,0,span,0);
  wash.addColorStop(0,'#00233400');wash.addColorStop(.25,'#00233464');wash.addColorStop(.5,'#002334b8');wash.addColorStop(.75,'#00233464');wash.addColorStop(1,'#00233400');
  ctx.fillStyle=wash;ctx.fillRect(-span,-19,span*2,38);
  shade(2);
  const dx=slim?3.55:5.02*unit;
  for(let t=floor((h-span/dx)/5)*5;t<h+span/dx;t+=5){
   const x=(t-h)*dx,f=abs(x)/span;if(f>=1||abs(x)<cap+3)continue;
   const y0=11+f*f*4,large=t%15===0;
   ctx.globalAlpha=min(1,(1-f)*3.5);
   line([x,y0,x,y0-(large?9:4)],large?ice:blue,large?1.6:1);
   if(large&&abs(x)>cap+15){
    const card=t%45===0;
    label(card?names[heading(t)/45]:String(heading(t)).padStart(3,'0'),x,y0-18,card?13:11,card?cyan:ice,650)
   }
  }
  ctx.globalAlpha=1;
  line([-cap-5,-16,cap+5,-16,cap-3,14,8,14,0,20,-8,14,3-cap,14],'#94e6f9b4',1,'#031e31d6');
  line([-11,14,-7,14,0,19,7,14,11,14],cyan,1.55);
  label(names[round(k/45)%8],-cap*.57,0,slim?10:12,cyan,750);
  label(String(k).padStart(3,'0')+'°',cap*.26,0,slim?16:20,ice,650,'center',true);
  if(lock&&!action){
   // Clamp to either end of the tape when the target is behind, keeping
   // a stable direction through the 180 degree ambiguity.
   const x=turn/rad*dx,edge=span-7;
   ctx.translate(clamp(x,-edge,edge),26);
   if(abs(x)>edge)ctx.rotate(Math.sign(x)*PI/2);
   line([-9,5,0,-5,9,5,0,2,-9,5],ink,1.4,amber)
  }
  ctx.restore()
 }
 function dial(j,side){
  // Both arcs have independent, physical scales: true speed and clearance.
  const left=side<0,value=left?j.v.length():max(0,j.agl);
  const fast=left&&j.boost&&value>24,low=!left&&(alert||value<3);
  const tone=low||fast?amber:cyan;
  const ratio=clamp(value/(left?hypot(j.world.speed,24):100),0,1);
  ctx.save();
  const tiny=short||narrow||lite||W<905;
  const s=unit,edge=(tiny?clamp(.075*W,43,81):clamp(W*.114,108,219));
  const ym=short?clamp(H*.43,141,H*.515):narrow?H*.467:cy;
  ctx.translate(cx+side*(cx-edge),ym);
  if(tiny){
   const t=narrow?35:41;
   const x=side*t;
   line([-x,-28,x-6*side,-28,x,-22,x,20,x-6*side,26,-x,26,-x-5*side,20,-x-5*side,-21],null,0,'#01233da6');
   line([-x,-21,-x-5*side,-16,-x-5*side,15,-x,20],tone,1.7);
   shade(2);
   label(left?'速度 m/s':'净高 m',0,-15,10.5,tone,600);
   label(value<10?value.toFixed(1):round(value),0,7,23,ice,650,'center',true);
   if(!left&&abs(j.v.y)>.55&&!short)label((j.v.y>0?'↑ ':'↓ ')+abs(j.v.y).toFixed(1),0,40,13,ice);
   ctx.restore();return
  }
  ctx.scale(s,s);ctx.save();ctx.scale(-side,1);
  const r=160,o= -75,a=.856,b=2*a*ratio;
  ctx.beginPath();ctx.arc(o,0,r+10,-a,a);ctx.lineTo(-37,96);ctx.lineTo(-62,71);
  ctx.lineTo(-62,-71);ctx.lineTo(-37,-96);ctx.closePath();
  const wash=ctx.createLinearGradient(-64,0,99,0);
  wash.addColorStop(0,'#051d3400');wash.addColorStop(.6,'#00152773');wash.addColorStop(1,'#01203246');ctx.fillStyle=wash;ctx.fill();
  ring(o,0,r+7,-a,a,'#a9ecffab');
  ring(o,0,r+13,-a,-a+.26,cyan,1.6);ring(o,0,r+13,a-.26,a,cyan,1.6);
  ring(o,0,r-7,-a,a,'#02213f99',6);
  if(ratio>.002)ring(o,0,r-7,a-b,a,tone,3.7);
  ctx.beginPath();
  for(let i=0;i<=40;i++){
   const t=a-2*a*i/40,m=cos(t),n=sin(t),q=r+(i%4?3:11);
   ctx.moveTo(o+r*m,r*n);ctx.lineTo(o+q*m,q*n)
  }
  stroke('#bdecffd9',1.2);
  const angle=a-b;
  ctx.save();ctx.translate(o,0);ctx.rotate(angle);
  line([r+6,0,r+18,-4,r+18,4],null,0,tone);ctx.restore();
  line([-50,-28,44,-28,61,-12,61,12,45,28,-50,28,-57,21,-57,-21],'#bffbff5e',1,'#011c32bd');
  line([-50,-28,-57,-21,-57,20,-50,28],tone,1.9);
  line([15,-28,44,-28,60,-12],tone,1.4);
  line([15,28,44,28,60,12],tone,1.4);
  ctx.restore();shade(3);
  const val=value<100?value.toFixed(1):String(round(value));
  label(val,0,1,val.length<=4?40:33,ice,650,'center',true);
  label(left?'速度   m/s':'净高   m',0,-47,14,tone,700);
  const vy=abs(j.v.y)<.08?0:j.v.y;
  const extra=left?(j.boost?'增推':value<.36?'悬停':j.speed<.36?vy>0?'爬升':'下降':'巡航'):
   (vy>0?'↑  ':vy<0?'↓  ':'—  ')+abs(vy).toFixed(1)+' m/s';
  label(extra,0,47,15,low||fast?tone:ice,650);
  ctx.restore()
 }

 function attitude(j,cam){
  const narrowRig=narrow||short;
  const small=narrowRig||lite;
  ctx.save();ctx.translate(cx,cy);
  const f=focal,roll=cam.rotation.z;
  if(!lite&&!action){
   ctx.save();ctx.rotate(roll);
   const theta=cam.rotation.x;
   // Perspective projection of the horizon and constant pitch marks.
   const width=narrowRig?min(W*.21,81):min(cx*.26,132*unit),range=min(cy*.45,cx*.43);
   for(let i=-90;i<=90;i+=10){
    const d=theta-i*rad;
    if(abs(d)>1.25)continue;
    const y=f*tan(d);
    if(abs(y)>range||abs(y)<14&&i!==0)continue;
    const strong=i===0,a=width*(strong?.28:.48),b=width*(strong?1:.84);
    ctx.globalAlpha=(strong?.88:.64)*min(1,(range-abs(y))/32);
    for(const s of [-1,1]){
     ctx.save();ctx.scale(s,1);
     if(i<0)ctx.setLineDash([6,5]);
     const shape=[a,y,b,y,b,y+(i>0?6:-6)];
     line(shape,'#08273793',3);line(shape,strong?ice:cyan,strong?1.6:1);
     ctx.restore()
    }
    if(!narrowRig||i%20===0){
     shade(2);
     const value=i>0?'+'+i:i<0?'−'+abs(i):'0';
     label(value,-b-18,y,12,ice,600,'center',true);
     label(value,b+18,y,12,ice,600,'center',true);shade(0)
    }
   }
   ctx.restore()
  }
  if(!action){
   const n=small?.74:unit;
   ctx.save();ctx.scale(n,n);
   shade(3);
   for(const s of [-1,1]){
    line([s*24,0,s*12,0,s*7,5,s*3,1],'#04283d9e',4.2);
    line([s*24,0,s*12,0,s*7,5,s*3,1],ice,2.1)
   }
   ring(0,-1,1.5,0,tau,amber,1.8);ctx.restore();
   // Project velocity directly, independent of where the pilot is looking.
   if(!lite&&j.v.lengthSq()>2.25){
    ray.copy(j.v).transformDirection(cam.matrixWorldInverse);
    const px=ray.x*f/max(.001,-ray.z),py=-ray.y*f/max(.001,-ray.z);
    if(ray.z<0&&abs(px)<cx*.64&&abs(py)<cy*.64){
     ctx.save();ctx.translate(px,py);shade(2);
     const r=hypot(px,py)<20?12:8;
     ring(0,0,r,0,tau,mint,1.8);line([-r-9,0,-r,0],mint,2);line([r,0,r+9,0],mint,2);
     line([0,-r,0,-r-7],mint,2);ctx.restore()
    }
   }
  }
  ctx.restore()
 }
 function sight(cam){
  if(!target||action||!showLabels)return;
  const p=target.v,color=lock?amber:cyan;
  const d=cam.position.distanceTo(p);
  projected.copy(p).project(cam);
  const front=projected.z>0&&projected.z<1,px=cx*projected.x,py=-cy*projected.y;
  const visible=front&&abs(px)<cx*(narrow?.51:.67)&&abs(py)<cy*.6;
  if(!lock&&!visible)return;
  const slim=short||narrow;
  ctx.save();
  const dx=slim?70:112,dy=slim?31:42;
  let x=px,y=py;
  if(!visible){
   dir.subVectors(p,cam.position).transformDirection(cam.matrixWorldInverse);
   // A point in the rear hemisphere needs a horizontal turn. A plain
   // perspective projection would flip its arrow over the origin.
   const behind=dir.z>0,delta=behind?min(1,abs(turn)*.82):0;
   const a=atan2(-dir.y*(1.-delta*.78),behind?Math.sign(turn)*max(delta,abs(dir.x)):dir.x);
   x=cos(a)*cx*(narrow?.414:.599);y=sin(a)*cy*(short?.426:.517);
   ctx.save();ctx.translate(cx+x,cy+y);ctx.rotate(a);shade(3);
   line([-5,-7,6,0,-5,7,-1,0],null,0,color);
   ctx.restore()
  }
  ctx.translate(cx,cy);
  const s=x>cx*.09?-1:1,oy=y< -cy*.28?dy:-dy;
  const r=slim?5:7;
  const width=slim?min(127,W*.42):168;
  const tx=clamp(x+dx*s,-cx*.68+width*.42,cx*.68-width*.42);
  const ty=clamp(y+oy,(narrow&&!short?198:short?67:111)-cy,cy-(short?105:narrow?165:161));
  const name=target.name.replace(/^东南大学[ ·]*/,'');
  const text=name.length>11?name.slice(0,10)+'…':name;
  shade(2);ctx.font='600 '+(slim?12:14)+'px "Segoe UI","Microsoft YaHei UI",sans-serif';
  const course=lock&&!visible?(abs(turn)>rad*2?(turn<0?'左':'右')+round(abs(turn)/rad)+'°':''):'';
  const info=course?course+' · '+dist(d):(lock?'● ':'')+dist(d);
  const w=min(width,max(ctx.measureText(text).width+20,info.length*7.1+17))*.5;
  if(visible){
   const R=hypot(x,y)<24?r+10:r;
   line([x-R,y,x,y-R,x+R,y,x,y+R,x-R,y],color,1.7);
   if(lock&&!lite&&!slim)for(let i=0;i<4;i++){
    const a=(i+.5)*PI/2;
    ring(x,y,R+5,a-.33,a+.33,color,1.5)
   }
  }
  line([x+2*s,y+Math.sign(oy)*(r+3),x+s*min(26,abs(tx-x)*.54),ty,tx,ty],color,1.2);
  shade(0);
  line([tx-w,ty-24,tx+w-6,ty-24,tx+w,ty-18,tx+w,ty+18,tx-w+6,ty+18,tx-w,ty+12],null,0,'#021d31bf');
  line([tx-w,ty-24,tx+w-6,ty-24,tx+w,ty-18],color,1.1);
  ctx.font='600 '+(slim?12:14)+'px "Segoe UI","Microsoft YaHei UI",sans-serif';ctx.fillStyle=ice;ctx.textAlign='center';
  ctx.fillText(text,tx,ty-11,2*w-13);
  label(info,tx,ty+8,12,color,600,'center',!course);
  ctx.restore()
 }
 function power(j){
  const low=short||narrow,span=low?85:144*unit;
  const val=j.dual?j.throttle:min(1,j.throttle*.88+max(0,j.v.y)*.044);
  const level=round(val*100);
  ctx.save();
  ctx.translate(cx,H-(short?85:narrow?98:118));
  if(alert){
   const w=alert.length>6?85:57;
   line([-w,-15,w,-15,w+7,0,w,15,-w,15,-w-7,0],amber,1,'#391f09df');
   label(alert,0,0,low?12:14,amber,700)
  }else if(!lite&&!action){
   const s=low?.86:1;
   ctx.scale(s,s);
   const w=low?47:72;
   const color=j.boost?amber:cyan;
   line([-w-14,-13,w+14,-13,w,13,-w,13],'#99edff7a',1,'#02192bbd');
   label((low?'增推 ':j.dual?'背囊增推  ':'矢量增推  ')+level+'%',0,0,13,j.boost?amber:ice,650);
   for(const side of [-1,1]){
    ctx.save();ctx.scale(side,1);
    const n=low?(W<420?0:7):12;
    for(let i=0;i<n;i++){
     const x=w+17+(span-w)*i/n;
     line([x,5,x+5,-5],i<round(n*val)?color:'#d3faff6e',low?2.5:3)
    }
    ctx.restore()
   }
  }
  ctx.restore()
 }
 // Cross-section in the direction of travel. Reuse cached collision columns,
 // throttle the terrain probes, and keep the mobile controls clear of it.
 const trace=new Float32Array(41);
 let traceAt=-1;
 function profile(j,now){
  if(lite||action||W<1120||H<650||touch.matches)return;
  const moving=j.speed>2,span=120;
  if(traceAt<0||now-traceAt>140){
   const dx=moving?j.v.x/j.speed:sin(j.h),dz=moving?j.v.z/j.speed:-cos(j.h);
   for(let i=0;i<trace.length;i++){
    const x=j.x+i*dx*3,z=j.z+i*dz*3;
    trace[i]=max(abs(x),abs(z))>j.world.radius?NaN:j.world.floor(x,z)
   }
   traceAt=now
  }
  ctx.save();ctx.translate(W-222,H-99);
  const warn=!!alert,col=warn?amber:cyan;
  line([-4,-42,9,-55,180,-55,190,-45,190,46,180,56,4,56,-4,48],null,0,'#00182e9f');
  line([-4,-38,-4,-42,9,-55,83,-55],col,1.15);
  line([132,56,180,56,190,46,190,38],col,1.15);
  label(moving?'航迹剖面':'前方剖面',12,-34,12,ice,600,'left');
  label(span+' m',174,-34,12,cyan,600,'right',true);
  const top=-18,bottom=42,middle=4,step=3.74,x0=22;
  const scale=clamp(33/max(31,j.agl),.04,1.05);
  const alt=a=>clamp(middle+(j.y-a)*scale,top,bottom-1);
  ctx.save();
  for(let i=0;i<=4;i++){
   const x=x0+i*step*10;
   line([x,top,x,bottom],'#9ee8ff42');
   line([x,bottom-2,x,bottom+2],'#9ee8ffaa')
  }
  const path=[x0,alt(trace[0])];
  for(let i=1;i<trace.length&&Number.isFinite(trace[i]);i++){
   const x=x0+step*i;
   path.push(x,path[path.length-1],x,alt(trace[i]))
  }
  const end=path[path.length-2];
  line([...path,end,bottom,x0,bottom],null,0,'#51d3e449');
  line(path,'#b2f8f6c2',1.2);
  ctx.setLineDash([4,4]);
  line([x0,middle,end,middle],col,1.2);
  if(moving&&abs(j.v.y)>.34){
   const d=min(50,j.speed*1.5);
   line([x0,middle,x0+step*d/3,alt(j.y+d*j.v.y/j.speed)],amber,1.6)
  }
  ctx.restore();
  if(obstruction>=0){
   const x=x0+step*obstruction/3,y=alt(j.y+obstruction*j.v.y/max(.1,j.speed));
   line([x,top,x,bottom],'#fcbe699e',1.3);
   line([x-4,y,x,y-4,x+4,y,x,y+4,x-4,y],ink,1,amber)
  }
  line([7,middle-5,22,middle,7,middle+5,10,middle],null,0,col);
  ctx.restore()
 }

 function sync(j,cam){
  if(j.cam!==2){close();return}
  if(!active)open();
  const hidden=!!which||mapOpen||!$('info').hidden||document.body.classList.contains('clean')||CampusLens.active;
  if(screen.hidden!==hidden)screen.hidden=hidden;
  if(hidden){last=-1;return}
  const now=performance.now();
  const idle=j.v.lengthSq()<.004&&j.throttle<.01&&abs(cam.rotation.z)<.0006
   &&lastPitch===cam.rotation.x&&lastYaw===j.h&&cam.fov<82;
  if(last>=0&&now-last<(idle?64:quality?15:29)&&W===innerWidth&&H===innerHeight)return;
  lastYaw=j.h;lastPitch=cam.rotation.x;
  last=now;setup();focal=cy/tan(cam.fov*rad*.5);action=!!window.CampusAction?.playable;
  acquire(cam,now);warning(j,now);
  if(lock){
   const a=atan2(lock.v.x-j.x,j.z-lock.v.z)-j.h,angle=atan2(sin(a),cos(a));
   turn=abs(angle)>3.096&&abs(turn)>3.094?Math.sign(turn)*abs(angle):angle
  }
  ctx.clearRect(0,0,W,H);
  if(!lite)shell(j);
  compass(j);attitude(j,cam);sight(cam);
  dial(j,-1);dial(j,1);power(j);profile(j,now)
 }
 return {init,sync,close,key:input,get active(){return active},get steady(){return lite||calm.matches}}
})();
