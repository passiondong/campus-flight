'use strict';
const Arrival=(()=>{
 const byId=k=>document.getElementById(k);
 const card=byId('arrival'),query=new URLSearchParams(location.search);
 arrivalPhotos.nwpu??='nwpu-cover.webp';
 const at=location.hash.slice(1),key=Object.hasOwn(arrivalPhotos,at)?at:'seu';
 const names={
  nwpu:['西北工业大学','西安　/　长安校区'],
  seu:['东南大学','南京　/　九龙湖校区'],xdu:['西安电子科技大学','西安　/　南校区'],
  nus:['新加坡国立大学','新加坡　/　肯特岗校区'],ntu:['南洋理工大学','新加坡　/　云南园校区']
 };
 const stages=['载入校区地图','布置建筑与街道','准备车辆和人物','准备起点视角'];
 const lines=Array.from(byId('arrivalSteps').children);
 const view=query.get('visit');
 const hints={
  hoops:'罚球线　/　按住空格，指针进入绿色区时松开。',lane:'第五泳道　/　按 X 下水，W 向前，Shift 冲刺。',
  gym:'体育馆　/　W 走上东门台阶，N 选择馆内目的地。',
  lunch:'百变厨房　/　按 X 与罗师傅交谈，数字键选择想吃的餐点。',
  snack:'鲜奶吧　/　按 X 点餐，跟随绿色圆点找到座位。',canteen:'梅园食堂　/　沿小路走进南门，按 N 查看楼层导览。'
 };
 const guide=query.has('jet')?'矢量飞行　/　WASD 移动，E 上升，Q 下降，Shift 加速，底部切换交通方式。':query.has('game')?'篮球主场　/　C 切换镜头，空格暂停，B 比赛数据，N 下一场，X 走到场边。':query.get('air')==='apache'?'直升机　/　W 前飞，A、D 转向，E 上升，Q 下降，空格悬停，K 环校。':
  query.has('walk')?'漫步　/　WASD 行走，拖动环视，X 互动，G 自由飞行，6 呼叫直升机。':
  query.has('cruise')&&query.has('drive')?'观光巡航　/　上车后自动出发。按 WASD 或滑动摇杆接管，抵达后可下车漫步。':
  query.get('drive')==='sl63'&&!query.has('friend')?'敞篷跑车　/　W 加速，S 刹车，A、D 转向，O 开合车顶，C 视角，F / Enter 下车。':
  query.get('friend')==='host'?'采风　/　等同伴上车，按 K 巡航。到达后按 F / Enter 下车，再按 X 拍照。':
  query.get('friend')==='lin'?'同行　/　按 X 和林夏聊聊。K 巡航，F / Enter 下车，N 选择目的地。':
  query.get('drive')==='tank'?'履带坦克　/　A、D 可原地转向，拖动环顾。C 切换视角，更多里可开启自由战斗。':
  query.has('drive')?'驾驶　/　W 加速，S 刹车或倒车，A、D 转向，C 换视角，F / Enter 下车。':
  query.has('ride')?'骑行　/　W 踩踏，Shift 加速，空格刹车，C 换视角，Y 还车。':
  hints[view]||(view?'漫步　/　WASD 行走，拖动环视，X 互动，N 导览，C 换视角。':'飞行　/　拖动环视，WASD 移动，Q、E 升降，G 落地，F / Enter 上下载具。');
 const show=i=>{
  if(!card.hidden||!i){
   byId('arrivalStatus').textContent=stages[i];
   for(const [j,line] of lines.entries())line.className=i===j?'running':i>j?'complete':''
  }
 };
 // Give input, window painting and asset decoders a task boundary even
 // on a long construction pass. Avoid waiting on animation frames in a
 // background tab. Counts are physical records processed, not a time estimate.
 const detail=document.createElement('span');detail.setAttribute('aria-hidden','true');
 function part(label){
  if(label&&!card.hidden){
   if(!detail.isConnected)byId('arrivalStatus').append(detail);
   detail.textContent=' · '+label
  }else if(label)byId('loading').textContent='正在构建'+school.title+' · '+label+'…';
  if(globalThis.scheduler?.yield)return globalThis.scheduler.yield();
  return new Promise(r=>setTimeout(r,0))
 }
 const pause=()=>new Promise(r=>setTimeout(r,24));
 byId('arrivalImage').style.backgroundImage='url('+arrivalPhotos[key]+')';
 byId('arrivalEn').textContent=key.toUpperCase();
 byId('arrivalName').textContent=names[key][0];
 byId('arrivalPlace').textContent=names[key][1];
 const phone=matchMedia('(pointer:coarse)').matches&&query.has('drive')&&!query.has('friend')&&query.get('drive')!=='tank';
 byId('arrivalHint').textContent=phone?(query.has('cruise')?'观光巡航　/　自动出发。拖动摇杆或点「接管」驾驶，停稳后点「下车」漫步。':'驾驶　/　左侧摇杆转向，右侧加速或刹车。点镜头图标切换视角，停稳后点「下车」。'):guide;
 card.hidden=false;show(0);
 return {stage:show,part,pause,done(){
  window.openTime=Math.round(performance.now());
  card.hidden=true
 }}
})();
