'use strict';
const icons={
 walk:'M14 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4M6 13l1-4 5-1 4 4h4m-8-4-2 7 5 2 1 5M9 15l-1 4-4 3',
 camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 down:'M6 9l6 6 6-6',search:'M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 1 1 0 15M16 16l5 5',
 sun:'M12 17a5 5 0 1 1 0-10 5 5 0 1 1 0 10M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l4-1-1-4m10 12-1-4 4-1M7 18l1-4-4-1M17 6l-1 4 4 1',
 tune:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h5m4 0h9M9 8a2 2 0 1 1 0-4 2 2 0 1 1 0 4M16 14a2 2 0 1 1 0-4 2 2 0 1 1 0 4M10 20a2 2 0 1 1 0-4 2 2 0 1 1 0 4',
 help:'M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M9 9a3 3 0 1 1 4.6 2.5c-1 .6-1.6 1-1.6 2.5M12 17v.1',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 expand:'M13 4h7v7M4 13v7h7M20 4l-6 6M4 20l6-6',
 home:'M3 12l9-9 9 9M6 10v10h12V10M10 20v-6h4v6',
 play:'M6 4v16l14-8z',pause:'M8 5v14m8-14v14',pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0M12 12.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 1 1 0 5',close:'M6 6l12 12M6 18 18 6',
 arrow:'M5 12h14m-6-6 6 6-6 6'
};
const icon=k=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(o=>o.outerHTML=icon(o.dataset.icon));
let panel=$('panel'),which='',mapOpen=false,pins=[],timer,drag=null,mapImg,showLabels=true;
function notice(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2600)}
function closePanel(){panel.scrollTop=0;which='';panel.hidden=true;panel.innerHTML=''}
function openPanel(id,title,right=false){
 document.body.classList.remove('clean');key.clear();
 if(mapOpen)toggleMap();
 if(which===id){closePanel();return false}
 // A landing tip can otherwise cover the first rows on phones.
 $('toast').hidden=true;clearTimeout(timer);
 panel.scrollTop=0;which=id;panel.classList.toggle('end',right);panel.innerHTML='<header>'+title+'<button>'+icon('close')+'</button></header>';panel.querySelector('button').onclick=closePanel;panel.hidden=false;
 hideInfo();return true
}
function button(parent,name,fn,cls='row',sub=''){
 let b=document.createElement('button');b.className=cls;
 let text=document.createElement('span');text.textContent=name;b.append(text);
 if(sub){let e=document.createElement('small');e.textContent=sub;text.append(e)}
 b.onclick=fn;parent.append(b);return b
}
$('places').onclick=()=>{
 if(!openPanel('schools','选择校区'))return;
 for(let [k,s] of Object.entries(schools)){
  let b=button(panel,s.title,()=>k===D.k?closePanel():load(k),'row school '+(k===D.k?'selected':''),s.city+' · '+s.sub);
  let mark=document.createElement('b');mark.textContent=s.en;b.prepend(mark);b.insertAdjacentHTML('beforeend',icon('arrow'))
 }
};
$('find').onclick=search;
function settings(){
 if(!openPanel('env','环境与画质',true))return;
 function options(label,names,current,set){
  let p=document.createElement('p');p.textContent=label;panel.append(p);let row=document.createElement('div');row.className='options';panel.append(row);
  names.forEach((s,i)=>button(row,s,()=>{const y=panel.scrollTop;set(i);which='';settings();panel.scrollTop=y},current===i?'active':''))
 }
 options('光照',['晴昼','日落','夜航'],['day','gold','night'].indexOf(lights),i=>{lights=['day','gold','night'][i];weather()});
 options('天气选择',['随校区','飘雪','阵雨'],shower?2:+snowOverride,i=>{snowOverride=i===1;shower=i===2;winter=!shower;weather()});
 options('渲染质量',['自动','流畅','标准','精细'],(FramePace.choice+1)%4,i=>FramePace.select((i+3)%4));
 panel.lastElementChild.classList.add('qualityChoice');
 const qualityNote=document.createElement('p');qualityNote.className='qualityNote';
 qualityNote.textContent=['优先帧率，按负载调整远景与分辨率。','固定标准画质，保留环境阴影。','固定高画质，增加近景和光影细节。','根据设备和帧率调整远景与分辨率。'][FramePace.choice]+' 选择会保存在这台设备上。';
 panel.append(qualityNote);
 options('性能显示',['关闭','帧率与分辨率'],+FramePace.meter,i=>FramePace.show(i));
 options('环境声',['静音','轻柔','标准'],fieldSound.volume,i=>{soundLevel(i)});
 if(D.k==='seu')for(const v of CourtPark.venues)button(panel,v.title+' · '+v.theme.title+'主场 ('+(v.i+7)+')',()=>CourtDay.open(v.i),'row','5 对 5 全场比赛 · 两轮对手');
 button(panel,'我的角色 (F2)',()=>PlayerStyle.menu(),'row');
 options('视野',['近景','标准','广角'],sight,i=>{sight=i;resize()});
 options('驾车镜头',['平稳','自然','弯道前瞻'],Journey.lookMode,i=>{Journey.lookMode=i});
 options('前进方向',['水平','跟随视线'],+flyAhead,i=>{flyAhead=!!i});
 options('地标名称',['隐藏','显示'],+showLabels,i=>{showLabels=!!i});
 options('路上行人和车流',['关闭','开启'],+activity,i=>{activity=!!i;for(let [o] of trafficGroups)o.visible=activity;if(activity)drive(0);stroll(0)});
 options('飞行避障',['穿越','实体'],+solid,i=>{solid=!!i});
 options('飞行速度',['慢速','标准','快速'],boost<.65?0:boost>1.2?2:1,i=>{boost=[.45,.9,1.6][i]});
 button(panel,'收藏当前视角 (B)',saveCamera,'row');
 button(panel,'保存无界面截图',photo,'row');
 button(panel,'地图数据与建模说明',credits,'row')
}
$('settings').onclick=settings;
function flightHelp(){
 panel.insertAdjacentHTML('beforeend','<p class="streetText"><b>矢量飞行</b>　按 4 起飞，点「头盔」或按 X 进入第一人称，再按返回。C 轮换视角，空格刹停，1 落地。</p><p>头盔中白色翼标指向视线，青色圆圈表示飞行方向。右侧净高从脚下算到屋顶、树冠或地面。N 锁定或释放地标，航向尺上的橙色箭头指向目标。Z 切换精简仪表和稳定镜头。Tab 隐藏整个界面。</p>');

 panel.insertAdjacentHTML('beforeend','<p class="streetText">按 F 或 Enter 上下载具，G 落地漫步。点上方标签，查看驾车、步行和活动的按键。</p>');
 if(matchMedia('(pointer:coarse)').matches)panel.insertAdjacentHTML('beforeend','<p>推左边的摇杆移动，拖动景色环视，按住右边的 ＋ / − 升降。点小人图标落地漫步，按 ＋ 离地。</p><p>点左上角切换学校。点底栏图钉选一段飞行，或打开左上方地图，双指缩放后轻触目的地。截图和收藏在右上角设置中。</p>');
 for(let [k,v] of [['鼠标拖动','环顾四周'],['W A S D','水平移动'],['E / Q','上升 / 下降'],['Shift','加速飞行'],['方向键','转动视角'],['G','漫步 / 飞行'],['L','鼠标锁定飞行'],['P','保存截图'],['B','收藏视角，按 / 回看'],['T / [ / ]','漫游 / 上站 / 下站'],['K','暂停或继续低空航线'],['滚轮','向视线方向推进或拉远'],['单击建筑','查看资料并飞近'],['O','环绕已选目标一周'],['M','地图'],['/','搜索'],['F / Enter','附近上车或登机，再按离开（V 也可用）'],['R / H','重置视角 / 帮助'],['Tab','隐藏或恢复界面']]){
  let r=document.createElement('div');r.className='shortcut';r.innerHTML='<b>'+k+'</b><span>'+v+'</span>';panel.append(r)
 }
 panel.insertAdjacentHTML('beforeend','<p>用标准手柄时，左摇杆移动，右摇杆环视，左右扳机下降和上升，右肩键加速。A 漫步，B 接管，X 漫游或暂停航线，Y 上下车，飞行时两扳机一起按可换季。</p><p>在设置里开启环境声，能听到合成的风、雨、鸟鸣、水声与脚步。开启「跟随视线」后，向前飞会随视角升降。</p><p>按 M 展开地图，点「楼高」或「依据」查看各建筑的模型高度和来源类别，再点一次可关闭。建筑详情中的编号与模型、建筑表一致，可用 / 搜索。</p><p>选择「规划航线」，点两个或更多位置，再点「起飞」。航线会自动抬升避开楼顶，可切换飞行高度。每校最近一次规划留在本机浏览器。</p><p>「地标」中可跨校搜索建筑、道路、公交站和航线。放大地图后也可以点击路名，查看路牌和站台。低空飞行时可暂停、拖进度条或点倍速慢放。按方向键或拖动视角可接管。触屏使用左侧摇杆移动，拖动空白处环视，右侧 ＋ / − 升降。自动漫游中可随时接管。</p>')
}
$('help').onclick=help;
function credits(){
 if(!openPanel('credits','地图数据与建模说明'))return;
 let b=D.b.filter(b=>b.i&&!b.valley);
 if(D.k==='nwpu')panel.insertAdjacentHTML('beforeend','<p>长安校区参考<a href="https://www.nwpu.edu.cn/info/1047/1051.htm" target="_blank" rel="noopener">校方平面图</a>和<a href="https://xgdst.nwpu.edu.cn/tsgd.htm" target="_blank" rel="noopener">图说工大</a>重建。建筑高度、室外展品和通行路线为近似复原。底图使用 2026 年 Copernicus Sentinel-2 影像。</p>');
 if(D.valley)panel.insertAdjacentHTML('beforeend','<p>江宁无线谷为校外相邻园区，另含 '+D.valley.blocks+' 个示意体块。建筑细节、树木和通行路线为游戏设计。</p>');
 panel.insertAdjacentHTML('beforeend','<p>'+school.title+' · '+school.sub+'</p><p>校界内及相交建筑轮廓 '+b.length+' 个，含附属建筑和顶棚。地图标高 '+b.filter(v=>v.s===2).length+' 个，公开建筑高度 '+b.filter(v=>v.s===5).length+' 个，按楼层换算 '+b.filter(v=>v.s===1).length+' 个，另查公开资料换算 '+b.filter(v=>v.s===4).length+' 个，参考遥感估算 '+b.filter(v=>v.s===3).length+' 个，按体量估算 '+b.filter(v=>!v.s).length+' 个。</p><p>地形经过平滑。植被、立面、屋顶、未单独标绘的球场与器材、季节和光照为示意效果。仅用于虚拟游览。</p><p><a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap contributors · ODbL</a><br>新加坡区域经 Geofabrik 提取<br><a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">© Overture Maps contributors · ODbL 1.0</a> · 外围街道和楼群<br>OpenStreetMap · Microsoft · Esri Community Maps · Google Open Buildings · <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">Qian Shi et al.</a><br><a href="https://github.com/passiondong/campus-flight/blob/main/docs/SOURCES.md" target="_blank" rel="noopener">数据来源、加工方式和许可</a><br><a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank" rel="noopener">Copernicus Sentinel-2 L2A</a> · 2026 底图，2025 和 2026 屋顶参考<br><a href="https://esa-worldcover.org/en/data-access" target="_blank" rel="noopener">© ESA WorldCover consortium 2021</a> · 植被及远景配色<br>Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026)<br><a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Mapzen Terrain Tiles</a> · AWS<br><a href="https://doi.org/10.5281/zenodo.7923866" target="_blank">Wu (2023) · CNBH-10 m 2020 · CC BY 4.0</a><br><a href="https://doi.org/10.5281/zenodo.15459025" target="_blank">Che 等 · 3D-GloBFP v3 · CC BY 4.0</a><br><a href="https://sites.research.google/gr/open-buildings/temporal/" target="_blank">Google Open Buildings 2.5D Temporal v1 · 2023</a><br><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · 栅格取样、拟合和高度校正<br>Three.js r160、Meshoptimizer · MIT</p><p>车辆、人物、室内陈设和故事用于游戏体验，八位原创主角与四位按参考图调整的游戏角色共用一套动作系统，对话为创作。场馆为参考公开资料制作的近似布局。<br>部分资产经转换与修改，来源为 <a href="https://tevy.dev/models/family-sedan" target="_blank" rel="noopener">Tevy</a>、<a href="https://polyhaven.com/license" target="_blank" rel="noopener">Poly Haven</a>、<a href="https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.ASSETS.md" target="_blank" rel="noopener">MakeHuman</a> 与 <a href="https://quaternius.com/packs/universalanimationlibrary.html" target="_blank" rel="noopener">Quaternius</a> 的 CC0 素材。</p>')
 panel.insertAdjacentHTML('beforeend','<p><b>街头表演与动作</b><br>木吉他、电吉他、音箱与麦克风架来自 <a href="https://vinish.dev/free-3d-models/musical-instruments" target="_blank" rel="noopener">vinish.dev</a>，按 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> 使用。已量化顶点、合并纹理并适配角色。吉他伴奏由 OpenAI Sound 生成。口型按文字生成。<br>步行与跑步使用 <a href="https://github.com/PabloMesquida/three-procedural-locomotion/tree/v0.12.0" target="_blank" rel="noopener">three-procedural-locomotion</a> · MIT，及 <a href="https://mocap.cs.cmu.edu/" target="_blank" rel="noopener">CMU Motion Capture Database</a>。The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.<br>校名字形使用 <a href="https://github.com/google/fonts/tree/main/ofl/mashanzheng" target="_blank" rel="noopener">Ma Shan Zheng</a> · SIL OFL 1.1。</p>')
}
$('credits').onclick=credits;
function updateTour(){routeStatus();$('tips').classList.toggle('away',tour||manualTime>0);$('tour').innerHTML=icon(tour?'pause':'play')+(tour?'停止漫游':'自动漫游')}
$('tour').onclick=startTour;$('home').onclick=()=>reset();$('poi').onclick=search;
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('当前浏览器无法全屏')}};
for(let id of ['summer','winter'])$(id).onclick=()=>{winter=id==='winter';shower=false;weather();notice(winter?(tropic&&!snowOverride?'冬季 · 热带雨季':'冬季 · 雪景'):'夏季 · 常绿')};
let satelliteMap=false,orbital,frostOrbit;
$('prevStop').onclick=()=>tourStep(-1);$('nextStop').onclick=()=>tourStep(1);

$('layer').onclick=()=>{satelliteMap=!satelliteMap;$('layer').textContent=satelliteMap?'街道':'卫星';drawMap()};
atlasSetup();
function setupUI(){
 routeMapInit();
 $('location').textContent=school.en+'　/　'+school.city+' · '+school.sub;$('name').textContent=school.title;
 document.title=school.title+' · 云游校园';$('labels').replaceChildren();
 pins=school.poi.map(([n,x,z])=>{
  let b=button($('labels'),n,()=>select(n,x,z),'tag');
  let top=Math.max(height(x,z)+(n==='钟塔'?70:10),...D.b.filter(v=>Math.hypot(v.x-x,v.z-z)<36).map(v=>v.y));
  return {b,v:new V(x,top+12,z)}
 });
 const c=canvas(1400);c.drawImage(groundTex.image,0,0,1400,1400);c.translate(700,700);c.scale(700/D.r,700/D.r);
 for(let p of D.border)poly(c,p,null,'#dafee9',5);
 if(D.valley)poly(c,[D.valley.outline],'#6fc6b62a','#ffde8d',5);
 for(let b of D.b)poly(c,b.p,'#f5f0df','#627273',1.6);
 orbital=new Image();orbital.src=D.sat;frostOrbit=null;
 if(D.winterSat){frostOrbit=new Image();frostOrbit.onload=drawMap;frostOrbit.src=D.winterSat}
 mapImg=c.canvas;drawMap()
}
let lastMap=0;
function pinVisible(pin,p,d,above){
 if(above<7||d<36||d>Math.min(1130,112+above*8)||walking&&d>100)return false;
 if(pin.from?.distanceToSquared(p)<8)return pin.clear;
 const v=pin.v,n=Math.ceil(d/4);
 pin.from=p.clone();pin.clear=true;
 for(let j=1;j<n-2;j++){
  const f=j/n,y=lerp(p.y,v.y,f);
  if(y>155)continue;
  if(y<solidHeight(lerp(p.x,v.x,f),lerp(p.z,v.z,f))-.2){pin.clear=false;break}
 }
 return pin.clear
}
function display(){
 refreshFilm();
 if(tour)routeStatus();
 let p=camera.position;
 writeDial('alt',String(Math.round(QuickTravel.active?QuickTravel.jet.y-height(QuickTravel.jet.x,QuickTravel.jet.z):p.y-height(p.x,p.z))));
 writeDial('speed',String(Math.round(QuickTravel.active?QuickTravel.jet.v.length():speed)));
 let deg=((Math.round(yaw/rad)%360)+360)%360;
 writeDial('heading',['北','东北','东','东南','南','西南','西','西北'][Math.round(deg/45)%8]+'　'+String(deg).padStart(3,'0')+'°');
 $('needle').style.transform='rotate('+-deg+'deg)';
 if(performance.now()-lastMap>90){drawMap();lastMap=performance.now()}
 const above=p.y-height(p.x,p.z);
 if(!showLabels||mapOpen||above<7||VectorVisor.active){
  for(const pin of pins)hudHidden(pin.b,true);
  return
 }
 const used=[];
 for(let pin of pins){
  let {b,v}=pin;
  const d=v.distanceTo(p),a=v.clone().project(Avatar.camera),x=(1+a.x)*innerWidth/2,y=(1-a.y)*innerHeight/2;
  hudHidden(b,a.z>1||a.z<0||x<75||x>innerWidth-75||y<123||y>innerHeight-115||!pinVisible(pin,p,d,above)||used.some(([u,w])=>Math.abs(u-x)<135&&Math.abs(w-y)<55));
  if(!b.hidden){b.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)';used.push([x,y])}
 }
}
const el=$('view');
 initStreetUI();RotorHUD.init();QuickTravel.init();
el.onpointerdown=e=>{if(joystickLook||drag)return;if(mapOpen){toggleMap();return}el.setPointerCapture(e.pointerId);closePanel();hideInfo();drag={x:e.clientX,y:e.clientY,a:yaw,b:pitch,m:0,id:e.pointerId};manual()};
el.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));if(Journey.driving||RotorFlight.active){(RotorFlight.active?RotorFlight:Journey).orbit(dx-(drag.dx||0),dy-(drag.dy||0));drag.dx=dx;drag.dy=dy;return}yaw=drag.a+dx*.004;pitch=clamp(drag.b-dy*.004,-1.54,1.4)};
el.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 if(Journey.driving||RotorFlight.active||QuickTravel.active){drag=null;return}
 if(drag.m<5){
  let ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},Avatar.camera);
  let hit=ray.intersectObjects(targets.concat(directTargets),false)[0];
  if(hit?.object.userData.stop){let p=school.poi.find(p=>p[0]===hit.object.userData.stop);if(p)select(...p.slice(0,3))}
  else if(hit){let b=D.b[hit.object.userData.ids[hit.faceIndex]];if(b)select(b.n,b.x,b.z,b)}
 }
 drag=null
};
el.onpointercancel=e=>{if(e.pointerId===drag?.id)drag=null};
el.onwheel=scrollMove;
pilotSetup();playbackSetup();
window.addEventListener('keydown',e=>{
 if(e.isComposing||e.keyCode===229)return;
 if(Venues.lift?.moving&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.code==='Escape')Venues.lift.abort();e.preventDefault();return}
 if(CampusAccess.active){CampusAccess.key(e);return}
 if(!e.isComposing&&!['INPUT','TEXTAREA'].includes(e.target.tagName)&&window.ready&&CourtDay.key(e)){e.preventDefault();return}
 if(CampusLens.active){CampusLens.key(e);return}
 if(Hoops.active&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Hoops.key(e))return;
 if(e.key==='Escape'){closePanel();stopTour();if(mapOpen)toggleMap();hideInfo();document.body.classList.remove('clean');return}
 if(e.target.tagName==='INPUT'&&e.target.type!=='range'||e.metaKey||e.altKey||e.ctrlKey&&e.key!=='Control')return;
 if(QuickTravel.input(e))return;
 if(CampusAccess.key(e))return;
 if(RotorFlight.key(e))return;
 if(Journey.hotkey(e))return;
 if(['KeyM','Slash','KeyH'].includes(e.code))document.body.classList.remove('clean');
 if(mapOpen&&/^Key[WASDQEGLR]|^Arrow|^Space/.test(e.code))toggleMap();
 if(joystickLook&&['KeyM','KeyH','Slash'].includes(e.code))document.exitPointerLock();
 if(tour&&e.key==='['){tourStep(-1);return}if(tour&&e.key===']'){tourStep(1);return}
 if(e.key==='Tab'){e.preventDefault();if(!e.repeat)document.body.classList.toggle('clean');return}
 if(e.code==='Space'||e.code==='Slash'||e.key.startsWith('Arrow'))e.preventDefault();
 if(e.repeat)return;
 if(which&&/^Key[WASDQE]|^Arrow|^Space/.test(e.code))closePanel();
 key.add(e.code);
 ({KeyK:pauseFlight,KeyO:orbitTarget,KeyR:()=>reset(),KeyM:toggleMap,KeyH:help,KeyT:startTour,KeyL:lockFlight,KeyP:photo,KeyB:saveCamera,KeyG:()=>walkMode(!walking)})[e.code]?.()
});
window.onkeyup=e=>{if(e.code==='Space'&&Hoops.active)Hoops.up();key.delete(e.code)};window.onblur=()=>{if(Hoops.active)Hoops.cancelCharge();key.clear();drag=null;joy.x=joy.y=0;pad.firstChild.style.transform=''};;
let pad=$('pad');
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);manual();pad.onpointermove(e)};
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect();joy.x=clamp((e.clientX-r.left-r.width/2)/36,-1,1);joy.y=clamp((e.clientY-r.top-r.height/2)/36,-1,1);pad.firstChild.style.transform='translate('+joy.x*30+'px,'+joy.y*30+'px)'};
pad.onlostpointercapture=()=>{joy.x=joy.y=0;pad.firstChild.style.transform=''};
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{manual();b.setPointerCapture(e.pointerId);key.add(b.dataset.key)};b.onlostpointercapture=()=>key.delete(b.dataset.key)});
window.addEventListener('hashchange',()=>{let k=location.hash.slice(1);if(Object.hasOwn(schools,k)&&k!==D.k)load(k)});
async function launchFlight(){
 const query=new URLSearchParams(location.search);
 const k=Object.hasOwn(schools,location.hash.slice(1))?location.hash.slice(1):'seu';
 winter=['winter','snow'].includes(query.get('season'));
 snowOverride=query.get('season')==='snow';
 shower=query.get('season')==='rain'||query.get('weather')==='rain';
 if(['gold','night','day'].includes(query.get('light')))lights=query.get('light');
 const direct=query.has('jet')||query.has('game')||query.has('walk')||query.has('air')||query.has('drive')||query.has('ride')||query.has('visit')||query.has('meet');
 await load(k,direct);
 Arrival.stage(3);
 const i=Number(query.get('flight'))-1,stop=Number(query.get('stop'))-1;
 const ref=buildingRecord(query.get('building'));
 if(query.has('game')&&k==='seu'&&CourtPark.id(query.get('game'))>=0){
  CourtDay.open(CourtPark.id(query.get('game')),query.get('leg')==='2'?1:0,clamp(parseInt(query.get('cam'))||0,0,3))
 }
 else if(query.has('jet')){
  const valley=D.k==='seu'&&query.get('jet')==='valley';
  const [x,z,h]=valley?[95.06,1982.5,-.003]:RotorZone.sites[D.k];
  await QuickTravel.pick('jet',{x,y:height(x,z)+(valley?36:.17),z,h});
  if(query.get('camera')==='helmet')QuickTravel.jetView(2)
 }
 else if(query.get('air')==='apache'){
  const state=query.get('state');
  RotorFlight.color=clamp(Number(query.get('paint'))|0,0,Apache.color.length-1);
  const cam=['chase','cockpit','observer','top'].indexOf(query.get('camera'));
  RotorFlight.enter({height:state==='pad'||state==='lift'?0:41,cam:Math.max(cam,0),parked:state==='pad',tour:state==='tour'})
 }
 else if(query.has('walk'))WalkIn.go(query.get('walk'));
 else if(query.get('meet')==='1')PairPhoto.meet();
 else if(query.get('ride')==='bike')Riding.trip();
 else if(query.has('drive')){
  const val=query.get('drive'),type=val==='tank'&&(query.has('friend')||query.get('ride')==='shuttle')?'suv':Object.hasOwn(Motor.profiles,val)?val:'sedan';
  const visit=query.get('friend')==='host'&&StreetLife.active?(FieldNotes.catalog().find(o=>o.code===query.get('frame'))||FieldNotes.next):null;
  const south=k==='seu'&&query.get('dest')==='valley';
  await Journey.start(type,visit?FieldNotes.start(visit,type):south?Journey.roads.park(838,-3.1,1.516,Motor.profiles[type],'南工路'):k==='nwpu'?Journey.baseSlot(Motor.profiles[type]):null);
  if(query.has('cruise')&&!query.has('dest')&&!query.has('friend')&&!query.has('ride')&&!query.has('play'))
   Journey.startRide(query.get('cruise'));
  if(south)Journey.navigate('江宁无线谷',96,1926,true);
  if(query.get('camera')==='cockpit')Journey.cycle();
  if(k==='seu'&&query.get('dest')==='library')Journey.navigate('图书馆北门',-145,-128,true)
  if(k==='seu'&&query.get('dest')==='arena')Journey.navigate('九龙湖体育馆',709.08,3.8,true);
  if(k==='seu'&&query.get('dest')==='meal')Journey.navigate('梅园食堂',582.48,337.421,true)
  if(k==='seu'&&query.get('friend')==='lin'&&StreetLife.active)Companion.begin()
  if(visit)Companion.begin(visit);
  if(k==='seu'&&query.get('ride')==='shuttle')Lifts.start(clamp((parseInt(query.get('leg'))||1)-1,0,3))
 }
 else if(k==='seu'&&['pool','lane','gallery','water','east','coach'].includes(query.get('visit')))Aquatics.visit(query.get('visit'));
 else if(k==='seu'&&['gym','westgym','tunnel','courtside','court','hoops'].includes(query.get('visit')))Hoops.visit(query.get('visit'));
 else if(k==='seu'&&['canteen','eastmeal','lunch','snack','stairs','dine'].includes(query.get('visit')))Mealtime.visit(query.get('visit'));
 else if(k==='seu'&&query.has('visit'))LibraryGame.visit(query.get('visit'));
 else if(ref&&ref.k===D.k)select(ref.name,ref.x,ref.z,ref.b);
 else if(Number.isInteger(i)&&flybys[k][i])beginFlyby(flybys[k][i]);
 else if(Number.isInteger(stop)&&school.poi[stop])select(...school.poi[stop].slice(0,3));
 else if(query.get('tour')==='1')startTour();
 requestAnimationFrame(now=>{
  frame(now);
  // Shader linking and initial texture uploads are not simulation time.
  clock.getDelta();Arrival.done();if(direct)WarmView.launch();
  const pose=Lookbook.styles.indexOf(query.get('studio'));
  if(pose>=0&&walking&&Wardrobe.ready&&!PlayerStyle.active)Lookbook.show(pose,query);
  if(query.get('play')==='free'&&!CourtDay.watching)window.CampusAction?.toggle()
 })
}
launchFlight().catch(showLoadError);
window.addEventListener('keyup',e=>CampusLens.controls.delete(e.code));
window.addEventListener('blur',()=>CampusLens.controls.clear());
