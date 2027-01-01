'use strict';
const streetTouch=matchMedia('(pointer:coarse)');
const streetSymbols={
 leftTurn:'<path d="M18 21v-8a5 5 0 0 0-5-5H4m6-6L4 8l6 6"/>',
 rightTurn:'<path d="M6 21v-8a5 5 0 0 1 5-5h9m-6-6 6 6-6 6"/>',
 uTurn:'<path d="M19 21V9a6 6 0 0 0-12 0v10m-5-5 5 5 5-5"/>',
 wheel:'<circle cx="12" cy="12" r="9.3"/><path d="M3 10q9-3 18 0m-18 1q7 1 8 10m10-10q-7 1-8 10"/><circle cx="12" cy="12" r="1.7"/>',
 car:'<path d="m3 11 2-6q.3-1 2-1h10q1.7 0 2 1l2 6v8h-3v-2H6v2H3zm0 0h18M6 14h2m8 0h2M1 9h2m18 0h2"/>',
 way:'<path d="M12 21v-6a5 5 0 0 1 5-5h3m-3-4 4 4-4 4M12 15a5 5 0 0 0-5-5H3m3-4-4 4 4 4"/>',
 north:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
 park:'<path d="M7 21V3h6a5.5 5.5 0 1 1 0 11H7"/>',
 chat:'<path d="M3 5q0-2 2-2h14q2 0 2 2v10q0 2-2 2h-8l-6 4v-4q-2 0-2-2zM7 8h10M7 12h6"/>',
 door:'<path d="M13 22V2L4 4v16l9 2Zm0-18h6v16h-6M10 12v1"/>',
 view:'<path d="M2 8q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2z"/><circle cx="12" cy="13" r="4"/>',
 steer:'<path d="M20 9h-9l4-4M4 15h9l-4 4"/>',
 target:'<path d="M21 3 3 11l8 2 2 8Z"/>',
 roof:'<path d="m4 12 4-5h8l4 5M2 13l1 5h18l1-5M12 3v11m-3-3 3 3 3-3"/>',
 lamp:'<path d="M11 5Q22 5 22 12T11 19Q8 12 11 5ZM2 7h5m-6 5h5m-4 5h5"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 check:'<path d="m4 13 5 5L21 6"/>',
 exit:'<path d="M12 3H4v18h8M9 12h13m-5-5 5 5-5 5"/>'
};
function streetIcon(name,size=20){
 return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+streetSymbols[name]+'</svg>'
}
function initStreetUI(){
 const group=$('walk').parentElement;
 const button0=document.createElement('button');
 button0.id='atWheel';button0.title='进入驾驶或返回车辆 (F / Enter)';
 button0.innerHTML=streetIcon('wheel')+'<span>驾驶</span>';
 group.insertBefore(button0,$('tour'));
 document.querySelector('.hud').insertAdjacentHTML('beforeend',
 '<div id="dash" class="glass" hidden>'+
  '<div id="odometer"><div id="tacho"></div><div class="dialRow"><span id="gear">D</span><b id="kmh">0</b><span>km/h</span></div>'+
  '<div class="tripRow"><span id="paintModel"></span><span id="km"></span></div></div>'+
  '<div class="dashIcons"><button id="camToggle" title="切换跟车、车内或引擎盖视角 (C)">'+streetIcon("view")+'</button>'+
  '<button id="softTop" hidden aria-pressed="false">'+streetIcon('roof')+'</button><button id="lightToggle" title="切换车灯 (B)">'+streetIcon('lamp')+'</button><button id="carOptions" title="车库与设置 (I)">'+streetIcon('car')+'</button></div></div>'+
 '<div id="driverTools" class="glass" hidden><button id="parkNow" title="停车后下车 (F / Enter)"><kbd>F</kbd>下车</button>'+
 '<button id="roadButton" title="导航 (N)"><kbd>N</kbd>导航</button><button id="cruise" title="开启或关闭辅助巡航 (K)"><kbd>K</kbd><span>巡航</span></button><button id="laneReturn" title="回到附近道路 (R)"><kbd>R</kbd>回正</button>'+
 '<button id="takeSky" title="回到自由飞行 (G)">'+streetIcon('target',17)+'飞行</button></div>'+
 '<button class="glass" hidden id="talkKey"><kbd>X</kbd><span id="talkCaption"></span></button>'+
 '<button class="glass" hidden id="nextTurn"><span id="turnIcon">'+streetIcon('north',27)+'</span><span><strong id="turnName"></strong><small id="turnSub"></small></span><span id="dismissRoute" title="结束导航">×</span></button>'+
 '<div id="gearHint" hidden>W 加速　S 刹车 / 倒车　A D 转向　空格 手刹　C 视角</div>'+
 '<div id="bikePedals" hidden><button data-throttle="KeyS" aria-label="刹车或倒车">刹车</button><button data-throttle="KeyW" aria-label="加速">加速</button></div>'+
 '<div id="junctionToast" hidden></div><button id="navPin" hidden><span></span></button>'+
 '<div class="glass" id="cycleReadout" hidden><i>骑行</i><strong id="rideRate">0</strong><span>km/h</span><small id="rideRange">0 m</small></div>'+
 '<div id="walkTools" class="glass" hidden><button id="findCar" title="找车 / 召唤 (F / Enter)"><kbd>F</kbd>找车</button>'+
 '<button id="pedalNow" title="自行车 / 还车 (Y)"><kbd>Y</kbd><span>骑行</span></button>'+
 '<button id="walkNav" title="导航 (N)"><kbd>N</kbd>导航</button><button id="walkLens" title="切换第一 / 第三人称 (C)"><kbd>C</kbd>视角</button>'+
 '<button id="walkCard" title="借阅卡 (J)"><kbd>J</kbd>借阅卡</button><button id="walkFly" title="恢复飞行 (G)">'+streetIcon('target',16)+'飞行</button></div>');
 $('pedalNow').onclick=()=>Riding.toggle();
 $('walkCard').onclick=()=>LibraryGame.pocket();
 $('walkFly').onclick=()=>walkMode(false);
 $('walkLens').onclick=()=>Avatar.toggle();
 button0.onclick=()=>CampusAccess.act();
 $('parkNow').onclick=()=>CampusAccess.act();
 $('roadButton').onclick=$('walkNav').onclick=()=>Journey.choices();
 $('cruise').onclick=()=>Journey.toggleAuto();
 $('camToggle').onclick=()=>Journey.cycle();
 $('softTop').onclick=()=>Journey.roof();
 $('carOptions').onclick=()=>Journey.garage();
 $('lightToggle').onclick=()=>Journey.beams();
 $('takeSky').onclick=()=>Journey.fly();
 $('laneReturn').onclick=()=>Journey.rescue();
 $('findCar').onclick=()=>CampusAccess.act();
 $('talkKey').onclick=()=>Journey.interact();
 $('nextTurn').onclick=e=>e.target.id==='dismissRoute'?Journey.abortRoute():WalkUp.label()?WalkUp.toggle():Journey.choices();
 $('navPin').onclick=()=>Journey.choices();
 for(const b of document.querySelectorAll('[data-throttle]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);key.add(b.dataset.throttle);b.classList.add('held')};
  b.onlostpointercapture=()=>{key.delete(b.dataset.throttle);b.classList.remove('held')}
 }
}
// Reassigning hidden or textContent to the same value still creates DOM
// mutations, even when the entire street label layer is out of sight.
function hudHidden(node,state){
 if(node.hidden!==!!state)node.hidden=!!state
}
function writeDial(id,text){
 const node=$(id);
 if(node.textContent!==text)node.textContent=text
}
