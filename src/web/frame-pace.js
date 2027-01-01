'use strict';
// Explicit links override the device preference for this visit. Store choices
// only after a settings click. Never re-create a WebGL context mid-drive.
const FramePace=(()=>{
 const query=new URLSearchParams(location.search);
 const read=(k,d)=>{try{return localStorage.getItem('cf.'+k)??d}catch{return d}};
 const write=(k,v)=>{try{localStorage.setItem('cf.'+k,String(v))}catch{}};
 function replace(k,v){
  if(!query.has(k))return;
  try{
   const url=new URL(location.href);url.searchParams.set(k,String(v));history.replaceState(history.state,'',url.href)
  }catch{}
 }
 const option=query.get('q')??read('graphics','auto');
 let choice=['0','1','2'].includes(option)?Number(option):3;
 let meter=(query.get('meter')??read('fps','0'))==='1';
 const touch=matchMedia('(pointer:coarse)').matches;
 const base=()=>choice===3?(touch?0:1):choice;
 let level=0,credit=0,last=0,start=0,work=0,n=0,slow=0,until=0,paused=false,fps=0;
 const label=document.getElementById('frameMeter');
 function show(v,remember=true){
  meter=!!v;if(remember){write('fps',+meter);replace('meter',+meter)}
  label.hidden=!meter;if(meter)label.textContent=paused?'待机':'测量中'
 }
 show(meter,false);
 const automatic=()=>choice===3||choice===0;
 // This game needs WebGL 2 (integer skinning attributes and shader texture
 // sizes). A transient device failure must not silently select WebGL 1.
 let graphics=null;
 function context(fallback=false){
  if(graphics)return graphics;
  const canvas=document.getElementById('view'),aa=query.get('aa');
  const antialias=!fallback&&(aa==='1'||aa!=='0'&&!automatic());
  const opts={canvas,antialias,powerPreference:antialias?'high-performance':'default',preserveDrawingBuffer:false};
  try{
   const gl=canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,
    antialias,powerPreference:opts.powerPreference,preserveDrawingBuffer:false});
   if(gl&&!gl.isContextLost())graphics=opts
  }catch{}
  return graphics
 }
 async function prepare(){
  if(context())return;
  for(const wait of [125,375]){
   await new Promise(r=>setTimeout(r,wait));
   if(context(true))return
  }
  throw Error('WebGL 2 unavailable')
 }
 function create(){
  const opts=context()||context(true);
  if(!opts)throw Error('WebGL 2 unavailable');
  return new T.WebGLRenderer(opts)
 }
 function ratio(w,h){
  const dpr=devicePixelRatio||1;
  if(!automatic()||quality===2)return Math.min(dpr,quality===2?2:quality===1?1.4:1)*(quality===0?.8:1);
  // Limit the cost of high-DPI displays without touching the CSS viewport,
  // pointer coordinates, text, the map, or the dedicated photo buffer.
  const pixels=w*h,compact=Math.min(w,h)<600;
  const ceiling=compact&&choice===3?Math.min(dpr,1.24):Math.min(dpr,quality?1.32:1)*(quality?1:.87);
  const native=Math.min(ceiling,Math.sqrt((quality?1520000:1040000)/pixels));
  const floor=Math.min(native,Math.max(Math.sqrt((compact?245000:485000)/pixels),compact?.78:.55));
  const ideal=Math.max(floor,native*[1,.898,.8,.712,.606][level]);
  // With nearest sampling on a dense display, a near-integer ratio can
  // cause alternating 3- and 4-pixel stripes on diagonals. Snap only when
  // the closest integer ratio is within the current pixel budget.
  if(simple&&nearest&&dpr>=1.5){
   const exact=dpr/Math.max(1,Math.round(dpr/ideal));
   if(exact>=floor*.971&&exact>=ideal*.965&&exact<=ideal*1.042)return exact
  }
  return ideal
 }
 function size(w,h){
  const r=ratio(w,h);
  if(renderer.domElement.width!==Math.floor(w*r)||renderer.domElement.height!==Math.floor(h*r)||
    Math.abs(renderer.getPixelRatio()-r)>.0001)renderer.setDrawingBufferSize(w,h,r)
 }
 // At high pixel density some compositors spend most of the frame
 // resampling the canvas and repainting large blurred HUD shadows. Test
 // actual delivered cadence, not the platform name. Never shrink controls.
 const nearest=window.CSS?.supports?.('image-rendering','crisp-edges');
 let simple=false,recovered=0,launch=0;
 function hudMode(on){
  if(simple===on)return;
  simple=on;recovered=0;
  document.body.classList.toggle('economyHud',on)
 }
 function clear(){
  start=last=n=slow=work=0
 }
 function reset(){
  clear();level=credit=until=launch=0;paused=false;fps=0;hudMode(false);
  if(meter)label.textContent='测量中'
 }
 function select(index){
  write('graphics',index===3?'auto':index);
  replace('q',index===3?'auto':index);
  if(index===choice)return;
  choice=index;
  const before=quality;quality=base();reset();resize();
  CampusSun.configure();
  if(quality!==before)weather();
  else trackSun(true);
  visibility(true)
 }
 function drift(next,now){
  if(next===level)return;
  const prior=level;level=next;
  size(innerWidth,innerHeight);
  // Resize only after sustained load, with longer hysteresis on recovery.
  until=now+(level>prior?1950:4500);credit=0
 }
 function suspend(){
  if(paused)return;paused=true;clear();credit=0;
  if(meter)label.textContent='待机'
 }
 function sample(now,moving){
  if(!moving||document.hidden||mapOpen||SocialView.active||CampusLens.active){suspend();return}
  paused=false;
  if(!last||now-last>650||now<=last){clear();last=start=now;return}
  const dt=now-last;last=now;
  work+=Math.min(dt,68);n++;if(dt>32)slow++;
  const elapsed=now-start;
  // A dense driving start can miss an entire second of input before the
  // first normal meter sample. React to a string of slow frames, never to
  // the single upload on first paint. Keep the regular recovery hysteresis.
  if(!launch)launch=now;
  if(automatic()&&quality!==2&&!loading&&level<4&&now>=until&&
     now-launch<3800&&n>=7&&elapsed>=259&&elapsed<1130){
   const ms=work/n,late=slow/n;
   if(ms>29&&late>.43||level>=2&&ms>25&&late>.18){
    drift(Math.min(4,level+(ms>33||late>.58?2:1)),now);
    until=now+545;n=slow=work=0;start=now;
    return
   }
  }
  if(elapsed<1130||n<5)return;
  const ms=work/n,late=slow/n;
  fps=Math.round(n*1000/elapsed);
  if(meter){
   label.textContent=fps+' FPS  ·  '+renderer.domElement.width+' × '+renderer.domElement.height;
   label.dataset.load=fps<27?'busy':'ok'
  }
  n=slow=work=0;start=now;
  if(!automatic()||quality===2||loading)return;
  const dense=(devicePixelRatio||1)>=1.5&&innerWidth*innerHeight>235000;
  if(simple){
   recovered=ms<24?recovered+1:0;
   if(!dense||level<2||recovered>=5){hudMode(false);size(innerWidth,innerHeight)}
  }else if(dense&&level>=2&&fps<23&&late>.45){
   hudMode(true);size(innerWidth,innerHeight)
  }
  if(now<until)return;
  if(ms>22.15||late>.18){
   drift(Math.min(4,level+(ms>30||late>.45?2:1)),now);credit=0
  }else if(ms<18.65&&late<.04){
   if(++credit>=5&&level>0)drift(level-1,now)
  }else credit=0
 }
 const info=()=>({choice,level,fps,meter,simple,width:renderer.domElement.width,height:renderer.domElement.height});
 return {base,prepare,create,size,select,reset,sample,suspend,info,show,
  get outdoor(){return automatic()&&quality===1?Math.min(1,level*.334):0},
  get adaptive(){return automatic()},get meter(){return meter},get choice(){return choice},get level(){return level},
  get budget(){return (automatic()?level:0)+(quality===0?2:0)}
 };
})();
