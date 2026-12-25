'use strict';
const TourGuide={
 names:['飞行','驾车','步行','活动','手柄'],
 pages:[
  [],
  [
   'F 或 Enter 上下载具，V 也可使用。按 I 打开车库，换一辆车或换个颜色。按 F2 换角色。',
   ['W / S','加速 / 刹车。停稳持续按 S 倒车'],
   ['A / D','左右转向，轻按微调方向'],
   ['空格 / Shift','手刹 / 加速'],
   ['C / Q','切换视角 / 按住回看'],
   ['驾车镜头','右上角设置里选平稳、自然或弯道前瞻'],
   ['拖动 / 滚轮','环顾四周 / 调整跟车距离'],
   ['B / U','开关灯光 / 雨天切换雨刷'],
   ['[　]　\\','左转灯 / 右转灯 / 双闪'],
   ['R / G','回正到道路 / 离车起飞'],
   ['N / M','选择目的地 / 在地图上选点'],
   ['K','辅助巡航，WASD 随时接管'],
   ['X','停稳后交谈或互动'],
   ['Z','四校采风册'],
   ['J','九龙湖顺风车'],
   '按 C 坐到驾驶位，倒车时看中控屏，倒车引导线会随方向变化。在狭窄路段或复杂路口可能需要手动接管。'
  ],
  [
   '走到同学身边，面向对方按 X 说话。用数字键选回答。遇到读者、教练、食堂师傅时，试试不同的对话。',
   ['WASD','行走，拖动鼠标环视'],
   ['Shift / Ctrl','冲刺 / 慢走'],
   ['C / F2','第一或第三人称 / 换角色'],
   ['U','向附近同学招手，X 聊天可邀请合影'],
   ['Y','借还自行车，骑行时空格刹车'],
   ['F / Enter','靠近上车、登机或离开，V 也可使用'],
   ['N','目的地和室内楼层导览'],
   ['J / Z','东大借阅卡 / 四校采风册'],
   ['G / H','回到空中 / 关闭帮助'],
   '乘车抵达后按 F 或 Enter 下车，再沿引导步行。进入可参观的场馆后按 N 选楼层或活动。按 Tab 隐藏界面，P 保存截图。'
  ],
  [
   '九龙湖校区　·　东门附近可以开车、骑行、交朋友。按 N 选择场馆，K 沿路线巡航，停车后按 F 或 Enter 下车。',
   ['顺风车','开车时按 J 选同学。停稳按 X 和 1 接人，送到下一站再按 X 和 1。'],
   ['图书馆','与东门的林夏交谈，帮她归还影集。北门进一楼，J 查借阅卡。'],
   ['游泳馆','第五泳道按 X 下水，W 向前，Shift 冲刺，C 换视角，X 上岸。'],
   ['体育馆','到罚球线按 X。按住空格，在绿色区松开，R 慢动作回放。'],
   ['梅园食堂','X 点餐，1 或 2 选餐，跟着绿点走到六号桌，X 入座、吃饭和回收。'],
   '和同学合影　·　走近同学按 X，邀请合影。C 换动作，L 改光线，标准或精细画质按 F 切换景深。X 拍照，P 保存。',
   '四校采风　·　驾驶或步行时按 Z 选取景点。抵达后步行按 X 取景，拖动鼠标或按 C 找机位。L 改光线，X 拍摄，P 导出明信片。',
   '人物与剧情是虚构的，室内空间和游戏路线经过简化。请勿用于现实导航。'
  ],
  [
   '使用标准布局手柄。在弹出的菜单中用十字键选择，A 确认，B 返回。',
   ['Y / View','上下车 / 地图'],
   ['左摇杆 / 右摇杆','移动或转向 / 环视'],
   ['RT / LT','驾驶时油门 / 刹车与倒车'],
   ['A / RB','开车手刹 / 加速'],
   ['X / LB','驾驶时换视角 / 互动'],
   ['↑ / ↓','开车巡航 / 目的地'],
   ['← / →','开车时左右转向灯'],
   ['Menu','驾车回正或飞行重置'],
   ['X / LB','步行时互动 / 招手'],
   ['← / →','步行时骑车 / 采风册'],
   ['↑ / ↓','步行时换视角 / 导航'],
   ['A / X','篮球蓄力或游泳冲刺 / 换视角'],
   ['A / X','飞行时漫步 / 漫游'],
   '飞行时用 RT、LT 升降，一起按可换季，RB 加速。部分非标准手柄及浏览器可能不支持这些按键。'
  ]
 ],
 show(i,first=false){
  if(!first)closePanel();
  if(!openPanel('help','探索指南',true))return;
  const nav=document.createElement('nav');nav.className='guideIndex';panel.append(nav);
  for(let j=0;j<this.names.length;j++){
   const b=button(nav,this.names[j],()=>this.show(j),j===i?'current':'');
   if(j===i)b.setAttribute('aria-current','page')
  }
  if(i===0){flightHelp();return}
  const deck=document.createElement('div');deck.className='guideIndexList';panel.append(deck);
  for(const row of this.pages[i]){
   if(typeof row==='string'){
    const p=document.createElement('p');p.textContent=row;deck.append(p)
   }else{
    const r=document.createElement('div');r.className='keyPair';
    const b=document.createElement('b');b.textContent=row[0];r.append(b);
    const note=document.createElement('span');note.textContent=row[1];r.append(note);deck.append(r)
   }
  }
  if(i===1||i===2)button(panel,'选择我的角色 (F2)',()=>PlayerStyle.menu(),'row');
  if(i===3&&D.k==='seu'&&Journey.driving)button(panel,'九龙湖顺风车',()=>Lifts.menu(),'row streetActive')
 }
};
function help(){TourGuide.show(Journey.driving?1:walking?2:0,true)}
