'use strict';
const RotorHUD={
 init(){
  if($('airStart'))return;
  const symbol='<svg viewBox="0 0 28 24" width="23" height="21" fill="none" stroke="currentColor" stroke-width="1.74" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
   '<path d="M7 4h17m-8 0v4M3 6l2 7 6 1c1 2 2 3 6 3h6c2.7 0 3.6-2.5 1.5-5l-3.1-3.2a3 3 0 0 0-2-.8h-5c-1.7 0-2.8 1.1-3.6 2.5L5 11m13-3v5h7M15 17l-1 3m7-3 1 3m-11 0h13"/></svg>';
  $('atWheel').insertAdjacentHTML('afterend','<button id="airStart" title="登上阿帕奇直升机 (6)" aria-label="直升机">'+symbol+'<span>直升机</span></button>');
  document.querySelector('.hud').insertAdjacentHTML('beforeend',`
   <section class="glass" id="airDial" hidden aria-label="飞行数据">
    <div id="airTop"><b>AH-64E</b><span id="airMode"></span></div>
    <div id="airNumbers"><div><small>地速 km/h</small><b id="airSpeed">0</b></div>
    <svg id="airLevel" viewBox="-30 -30 60 60" aria-hidden="true">
     <defs><clipPath id="dialMask"><circle r="26"/></clipPath></defs>
     <circle r="27" fill="#497079" stroke="#95b4ad" stroke-width=".9"/>
     <g clip-path="url(#dialMask)"><g id="airAttitude"><path d="M-40 0H40v65h-80Z" fill="#786146"/>
      <path d="M-38 0H38m-5-1m-41-8H8M-8 9H8M-4-16H4M-4 16H4" stroke="#f4fffc" stroke-width="1.35" fill="none"/></g></g>
     <path d="M-18 0h11l7 5 7-5h11" fill="none" stroke="#ffd07d" stroke-width="2.8" stroke-linejoin="round"/>
     <path d="M-2-24h4l-2 4Z" fill="#fff"/></svg>
    <div><small>离地 m</small><b id="airAbove">0</b></div></div>
    <div id="airPower"><span id="airVertical"></span><span id="airDistance"></span></div>
    <div id="airRPM"><i></i></div>
   </section>
   <div id="airGuide" hidden></div><div class="glass" id="airTools" hidden>
    <button id="airTake" title="起飞、悬停或就地降落 (O)"><kbd>O</kbd><span>起飞</span></button>
    <button id="airView" title="切换机位 (C)"><kbd>C</kbd><span>尾随</span></button>
    <button id="airTour" title="环校巡航 (K)"><kbd>K</kbd>巡航</button>
    <button id="airReturn" title="回到起降坪 (R)"><kbd>R</kbd>返航</button>
    <button id="airExit" title="离机 (F / Enter)" hidden><kbd>F</kbd>离机</button>
    <button id="airOptions" title="停机坪和载具 (I)"><kbd>I</kbd>机库</button>
   </div>`);
  const f=RotorFlight;
  const handlers={
   airStart:()=>f.enter(),airTake:()=>f.toggle(),airTour:()=>f.tour(),airExit:()=>CampusAccess.act(),
   airReturn:()=>f.home(),airView:()=>f.cycle(),airOptions:()=>this.menu()
  };
  for(let [id,fn] of Object.entries(handlers))$(id).onclick=fn;
  $('help').onclick=()=>f.active?this.help():help()
 },
 show(on){
  if(!$('airDial'))return;
  $('airDial').hidden=$('airTools').hidden=$('airGuide').hidden=!on;
  if(!on)$('airGuide').textContent=''
 },
 draw(){
  const f=RotorFlight,p=f.plane;
  if(!p||!f.active)return;
  const stopped=p.phase==='landed',auto=p.phase==='tour',rtb=p.phase==='return'||p.phase==='landing';
  const cn=stopped?'已停稳':p.ground?'旋翼加速':({
   hold:p.speed<.66?'悬停':'手动飞行',depart:'起飞',return:'返航',landing:'降落',tour:'环校巡航'
  })[p.phase];
  const offer=p.phase==='hold'&&p.speed<.16&&p.safety.land;
  writeDial('airMode',cn);writeDial('airSpeed',String(Math.round(p.speed*3.6)));
  writeDial('airAbove',String(Math.round(p.agl)));writeDial('airDistance','H  '+Math.round(p.distance)+' m');
  writeDial('airVertical',(p.vy>.14?'↑ ':p.vy<-.14?'↓ ':'↕ ')+Math.abs(p.vy).toFixed(1)+' m/s');
  $('airAttitude').setAttribute('transform','rotate('+(-p.roll/rad).toFixed(2)+') translate(0 '+(-p.pitch*35).toFixed(2)+')');
  $('airRPM').firstChild.style.transform='scaleX('+p.rpm.toFixed(3)+')';
  $('airTake').lastElementChild.textContent=stopped?'起飞':offer?'降落':'悬停';
  $('airView').lastElementChild.textContent=f.labels[f.cam];
  $('airReturn').hidden=stopped;$('airExit').hidden=!stopped;
  $('airTour').classList.toggle('live',auto);$('airReturn').classList.toggle('live',rtb);
  document.body.classList.toggle('inAirCab',f.cam===1||f.cam===2);
  const touch=matchMedia('(pointer:coarse)').matches;
  const s=p.caution||(
   stopped?(touch?'点按起飞或离机':'E 起飞　·　F / Enter 离机　·　I 换载具'):
   f.cue>0?(touch?'摇杆控制飞行　＋ / − 升降　拖动环视':'W S 前后　 A D 转向　 Q E 升降　 空格悬停'):
   p.ground?'正在启动旋翼':p.phase==='landing'?'正在降落　·　保持净空':''
  );
  $('airGuide').hidden=!s;$('airGuide').classList.toggle('warn',!!p.caution);writeDial('airGuide',s)
 },
 menu(){
  if(!openPanel('hangar','阿帕奇 · 机库'))return;
  const f=RotorFlight;
  const choice=(text,fn,tip,active=false)=>button(panel,text,()=>{closePanel();fn()},active?'row streetActive':'row',tip);
  choice(f.zone.home.name+'　·　返回起降坪',()=>f.home(),'R · 自动爬升和降落，手动操作可随时接管');
  choice(f.lamp?'关闭着陆灯':'开启着陆灯',()=>{f.lamp=!f.lamp},'B · 机腹灯',f.lamp);
  panel.insertAdjacentHTML('beforeend','<p>机身涂装</p><div class="streetPicks"></div>');
  const picks=panel.lastChild;
  for(let [i,color] of Apache.color.entries()){
   const b=button(picks,'',()=>{
    f.color=i;f.model.tint(i);
    for(const o of picks.children)o.classList.toggle('active',o===b)
   },i===f.color?'active':'');
   b.title=Apache.livery[i];b.style.background='#'+color.toString(16).padStart(6,'0');b.setAttribute('aria-label',b.title)
  }
  choice('奔驰 AMG SL 63　·　敞篷跑车',()=>Journey.start('sl63',Journey.baseSlot(Motor.profiles.sl63)),'从校内主路开始驾驶');
  choice('其他汽车　·　车库',()=>Journey.garage(),'选择轿车、跑车或 SUV');
  choice('自由飞行',()=>f.dismiss(),'G · 切换到自由相机');
  choice('操作说明',()=>this.help(),'H · 键盘、触控和手柄')
 },
 help(){
  if(!openPanel('airhelp','阿帕奇 · 飞行指南',true))return;
  panel.insertAdjacentHTML('beforeend',`<p>W / S 前后，A / D 转向，← / → 侧移，E 上升，Q 下降。按住 Shift 加速。拖动环视，滚轮调节跟随距离。</p>
   <p>空格制动悬停。停稳后在合适的空地按 O 降落，也可以按 R 自动返航。按 F 或 Enter 上下机，空中按下会在落地后离机。数字 6 呼叫。</p>
   <p>C 切换尾随、驾驶员、前排观察和俯瞰视角。K 环校巡航，I 打开机库，Tab 隐藏界面，P 拍照。G 返回自由飞行。</p>
   <p>触屏用左摇杆转向和前进，右侧 ＋ / − 升降。手柄用左摇杆平移，右摇杆转向，扳机升降，A 悬停，B 返航，X 切换视角，Y 离机。</p>
   <p>停机坪和飞行路线为游戏虚构。飞行仪表显示模拟数据。</p>`);
  button(panel,'返回飞行',closePanel,'row')
 }
};
