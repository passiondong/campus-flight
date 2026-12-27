'use strict';
// A live Singapore clock and two original, reversible visual comparisons.
// The physical screen shares its canvas with the touch/keyboard viewer.
const ArtsPodium=(()=>{
 const iron=0x343236,black=0x1d1e20,gold=0xcc9255,oak=0xa7713b,seat=0x863341;
 function desk(r){
  // Whiteboard behind the lowered projection surface.
  r.box(-.521,2.266,.339,8.951,2.193,.101,0xd5d7c5);
  r.wood(-.521,1.117,.42,9.275,.12,.164,oak);
  for(let j=0;j<4;j++)r.box(-4.714+j*.137,1.218,.517,.11,.079,.116,[0x541e26,iron,0x324758,0x59675e][j]);
  r.box(-.532,3.612,.493,6.518,3.616,.128,black);
  r.box(-.53,1.811,.558,6.659,.038,.06,iron);
  r.box(-.533,5.522,.498,6.647,.172,.361,0x91897c);
  r.shade(-.507,0,2.492,5.833,.932,.71,.546);
  r.wood(-.811,.448,2.419,4.946,.868,.776,gold);
  r.wood(-.81,.047,2.42,4.794,.094,.707,oak);
  r.wood(-.799,.883,2.443,5.073,.078,.873,0xc7985e);
  r.wood(-.779,.92,2.816,5.064,.155,.079,0xc48a4c);
  r.hit(-.791,0,2.416,5.136,.978,.865);
  for(let x of [-2.389,-1.338,-.288]){
   r.wood(x,.442,2.838,.019,.662,.013,oak);
   r.part('mould',x,.801,1.441,.587,.574,1,seat,PI);
   r.box(x,.508,1.71,.533,.136,.412,seat);
   r.round(x,.234,1.716,.052,.434,iron);
   r.part('disk',x,.049,1.758,.249,.056,.249,0x343537);
   r.hit(x,0,1.711,.557,1.063,.53)
  }
  r.wood(1.984,.555,2.214,1.379,1.081,.963,0xb78147);
  r.box(1.966,1.115,2.207,1.465,.061,1.077,black);
  r.hit(1.962,0,2.217,1.438,1.134,1.017);
  r.box(2.073,1.429,2.379,.851,.497,.067,iron);
  r.round(2.08,1.218,2.372,.039,.207,0x65615a);
  r.lamp(2.074,1.426,2.337,.799,.427,.013,0x95b5c2);
  r.box(2.104,1.17,2.041,.59,.044,.235,0x3e4144);
  for(let x of [.889,1.611]){
   r.box(x,1.121,2.681,.16,.057,.179,iron);
   r.beam([x,1.141,2.681],[x-.054,1.479,2.349],.019,iron);
   r.beam([x-.054,1.479,2.349],[x-.072,1.493,2.217],.033,black)
  }
  r.npcAt('tenlecturer',3.063,0,1.443,PI,'walker','Rae','视觉实验主持人','idle')
 }
 function face(r,w,h,x,y,z,a,b,name){
  const c=canvas(w,h),map=texture(c);
  const mesh=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.name=name;mesh.position.set(x,y,z);r.root.add(mesh);
  return {c,map}
 }
 function paint(c,t,state){
  const light=state===2;
  c.setLineDash([]);c.textBaseline='alphabetic';c.textAlign='left';
  if(!state){
   const bg=c.createLinearGradient(0,0,0,512);
   bg.addColorStop(0,'#98928f');bg.addColorStop(1,'#d2d1ca');
   c.fillStyle=bg;c.fillRect(0,0,1024,512);return
  }
  c.fillStyle='#f2ede5';c.fillRect(0,0,1024,512);
  c.fillStyle='#10284a';c.fillRect(0,0,1024,94);
  c.fillStyle='#f8f5ed';c.font='bold 36px Arial';
  c.fillText(t?'Which line is longer?':'Which square is brighter?',38,61);
  c.font='bold 21px Arial';c.textAlign='right';c.fillStyle='#f3ba5d';c.fillText('LT 10   /   0'+(t+1),988,55);
  c.textAlign='center';c.fillStyle='#24435c';c.font='bold 23px Arial';
  if(!t){
   for(let k of [-1,1]){
    const x=512+208*k;
    c.fillStyle=light?'#d9d3c8':k<0?'#272727':'#ffffff';
    c.fillRect(x-208,128,416,277);
    c.fillStyle='#858585';
    c.fillRect(x-74,192,148,148);
    if(light)c.fillRect(x-210,262,420,8)
   }
  }else{
   c.strokeStyle='#c13c27';c.lineWidth=11;c.lineCap='round';
   for(let k of [-1,1]){
    const z=253+k*72;
    c.beginPath();c.moveTo(293,z);c.lineTo(731,z);c.stroke();
    if(!light)for(let i of [-1,1]){
     const u=512+219*i,v=u+62*i*k;
     c.beginPath();c.moveTo(v,z-46);c.lineTo(u,z);c.lineTo(v,z+46);c.stroke()
    }
   }
   if(light){
    c.setLineDash([9,7]);c.strokeStyle='#1e3a49';c.lineWidth=3;
    for(let x of [293,731]){c.beginPath();c.moveTo(x,144);c.lineTo(x,369);c.stroke()}
   }
  }
  c.fillStyle='#1b3344';
  c.fillText(light?(t?'Equal lengths  /  438 px':'Equal shades  /  RGB 133'):'PERCEPTION     •     TAKE A SECOND LOOK',512,465)
 }
 function make(r){
  desk(r);
  const screen=face(r,1024,512,-.532,3.608,.562,6.479,3.551,'LT 10 · projection');
  const clock=face(r,256,80,6.255,3.351,.476,1.296,.403,'LT 10 · Singapore time');
  let minute=-1;
  function time(){
   const m=(Math.floor(Date.now()/60000)+480)%1440;
   if(minute===m)return;
   minute=m;
   const f=n=>String(n).padStart(2,'0'),c=clock.c;
   c.fillStyle='#170f13';c.fillRect(0,0,256,80);c.font='bold 71px Consolas,monospace';c.textAlign='center';
   c.fillStyle='#ff9168';c.shadowBlur=9;c.shadowColor='#FF3211';c.fillText(f(Math.floor(m/60))+':'+f(m%60),128,62);clock.map.needsUpdate=true
  }
  let test=0;
  const draw=()=>{paint(screen.c,test,r.activeSlide);screen.map.needsUpdate=true};
  time();draw();
  function view(){
   if(!openPanel('perception','LT 10　·　知觉实验',true))return;
   Journey.clearInput();
   const copy=document.createElement('canvas');
   copy.width=1024;copy.height=512;
   copy.style.cssText='display:block;width:100%;margin:12px 0;border-radius:8px';
   const hint=document.createElement('p');panel.append(copy,hint);
   const refresh=n=>{
    r.activeSlide=n;draw();
    copy.getContext('2d').drawImage(screen.c.canvas,0,0);
    hint.textContent=n===1?(test?'上面和下面两条红线，哪条看起来更长？':'左右两块灰色方块，哪块看起来更亮？'):(test?'拿掉箭头，两条红线的端点刚好对齐。这是缪勒-莱尔错觉。':'两块灰色的亮度完全相同。暗背景常常让同一块灰色显得更亮。');
    toggle.textContent=n===1?'显示对照':'重看原图'
   };
   const toggle=button(panel,'显示对照',()=>refresh(r.activeSlide===1?2:1),'row','对照');
   button(panel,'换一个实验',()=>{test=1-test;refresh(1)},'row','LT10');
   button(panel,'关掉投影',()=>{r.activeSlide=0;draw();closePanel()},'row','关闭');
   button(panel,'回到讲堂',()=>closePanel(),'row','继续投影');
   refresh(r.activeSlide||1)
  }
  const key=button($('talkKey').parentElement,'看投影',view,'');
  key.hidden=true;key.id='ltTenProject';
  key.style.cssText='position:absolute;right:var(--pad);top:max(115px,28%);height:42px;padding:0 15px;color:#fffbed;background:#152c46ef;border:1px solid #effaf68c;pointer-events:auto;font-size:14px;border-radius:12px;z-index:3';
  r.action(.2,0,3.249,1.832,'控制讲台投影',view,-.21,.233);
  r.screen={view,update(inside,p){
   const show=!!(inside&&walking&&!mapOpen&&!which&&(Venues.seat?.theatre||p.z<3.51));
   if(inside)time();
   if(key.hidden===show)key.hidden=!show
  },remove(){
   key.remove();if(which==='perception')closePanel()
  }};
  r.zoom=key
 }
 return {make}
})();
