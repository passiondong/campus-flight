'use strict';
// Named viewpoints are regular playable positions. They use the walking
// controller, including ground and obstacle tests. No exclusive camera.
const WalkIn={
 points:{
  seu:{
   bridge:['九曲桥',-322.969,-106.263,-341.04,-104.917,2.278],
   riverbend:['九曲桥 · 观景座',-346.696,-83.359,-346.68,-81.942,2.747],
   valley:['江宁无线谷 · 南广场',95,1923,94.8,1842,10.4],
   library:['李文正图书馆',-133.73,26.92,-141.21,-50,11.14],
   humanities:['人文社科综合楼 · 湖畔',-521.168,-354.144,-440.23,-362.94,21.1],
   jiao:['焦廷标馆',561.078,-92.212,518.405,-127.934,8.241],
   foyer:['大学生活动中心',492.947,-111.883,491.252,-137.726,6.467],
   lecture:['教学区',247.52,-33.75,306,-59,9.7],
   landing:['图书馆南门',-137.1,-5,-138,-31,8.6],
   lakeside:['月牙湾',-132.1,117.36,-141.8,-78,11.7],
   reflection:['月牙湾 · 图书馆倒影',-130.106,107.422,-139.342,-36.682,6.363],
   plaque:['李文正图书馆 · 门廊',-138.085,-17.077,-138.913,-29.996,11.994],
   shore:['湖岸步道',-171.8,112.7,-131,66,2.6],
   gate:['东门林荫道',827,1,723,.55,5.95],
   arena:['九龙湖体育馆',695.2,2.1,576,19,14],
   south:['南大门',-98.4,727,-101,647,11]
  },
  xdu:{
   east:['东门校名石',638.429,177.659,595,155,6.35],
   stone:['东门 · 题词石',561.432,135.254,533.843,120.856,5.55],
   tower:['钟塔广场',203.134,-279.251,138.536,-183.245,22],
   clock:['钟塔前',176.621,-241.2,130.149,-181.982,16],
   forum:['礼仪广场 · 扇形看台',158.042,-217.056,135.122,-185.026,15],
   atrium:['钟塔连廊',92.25,-114.33,129.55,-185.78,23],
   gallery:['D 楼过厅',108.74,-145.9,129.55,-185.78,14.7]
  },
  ntu:{
   hive:['The Hive',-58,635,-32,582,34],
   hivecourt:['The Hive · 采光中庭',-32.2,585.4,-36,579.1,25.2],
   gaiaeast:['Gaia · 东坡',80.6,728.2,38,695,15.65],
   garden:['南大牌坊',239.96,682.71,229.25,662.36,4.73],
   gaia:['Gaia',24,676,34,715,9]
  },
  nus:{
   e4:['Engineering 4 · 庭院',-403.35,-26.469,-393.542,-53.76,8],
   e40706:['E4 七层 · 走廊',-391.659,-54.192,-377.527,-50.866,1.65],
   office:['E4-07-06 · 办公室',-377.721,-52.952,-375.363,-57.993,1.33],
   green:['Town Green',-275.66,-764,-281.09,-831,9.95],
   plaza:['University Town',-162.284,-601.819,-160.42,-616.558,4.37],
   create:['CREATE',-258,-747,-209,-644,32],
   museum:['李光前自然历史博物馆',-252.16,-353.836,-239.312,-376.564,7.61],
   sde:['SDE4',-567.416,167.256,-561.508,149.079,5.81],
   erc:['Education Resource Centre',-271,-802,-265,-835,6.3],
   terrace:['学习露台',-257,-818,-263,-825,1.42],
   yusof:['Yusof Ishak House',-112.204,-95.766,-99.211,-67.951,9.05],
   yih:['YIH · 门牌与下层入口',-89.513,-121.95,-82.659,-86.72,6.39],
   usc:['University Sports Centre',-128,-131,-12,-190,11],
   books:['BookBridge',-313.984,180.134,-308.813,181.888,8.33],
   central:['Central Library',-335.39,172.909,-308.86,181.874,10.73],
   hall:['University Hall',284.78,17.92,255.24,83.16,13.178]
  }
 },
 go(code){
  const group=this.points[D.k];
  if(!group||!Object.hasOwn(group,code))return false;
  const [title,x,z,tx,tz,ty]=group[code];
  stopTour();Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const street=['music','read','run'].includes(code);
  // Leave a clear sight line past the player's right shoulder, including
  // when a visitor opens a shared third-person link on a narrow screen.
  const side=street&&Avatar.pick()?(code==='read'?.969:.912)/Math.max(.74,Math.hypot(tx-x,tz-z)):0;
  // In the atrium, show the skylight at eye level and the terraces when
  // following a character so the floor does not push the lens into them.
  const aim=code==='hivecourt'&&Avatar.pick()?6.55:ty;
  const point=E4Visit.place(code)||view(x,(pedestrianY(x,z,true)??height(x,z))+1.78,z,tx+side*(tz-z),tz-side*(tx-x),height(tx,tz)+aim);
  goto(point,0);walkMode(true);pitch=point.pitch;
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  if(D.k==='nus'&&['e4','e40706','office'].includes(code)){
   notice(({e4:'直行进入门厅　·　靠近电梯按 X 或点选楼层',e40706:'沿七层走廊直走 · 靠近 E4-07-06 自动开门',office:'E4-07-06　·　靠近桌椅按 X 互动'})[code]);return true
  }
  if(street){
   if(code!=='music')notice(title)
  }else notice(title+(matchMedia('(pointer:coarse)').matches?'　·　拖动环视，左下角移动':'　·　WASD 漫步，拖动环视，X 互动，G 起飞'));
  return true
 }
};
