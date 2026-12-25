'use strict';
// Named viewpoints are regular playable positions. They use the walking
// controller, including ground and obstacle tests. No exclusive camera.
const WalkIn={
 points:{
  seu:{
   valley:['江宁无线谷 · 南广场',95,1923,94.8,1842,10.4],
   library:['李文正图书馆',-116.9,22.1,-147,-52,11.7],
   lakeside:['月牙湾',-135.2,133,-141.8,-78,11],
   shore:['湖岸步道',-171.8,112.7,-131,66,2.6],
   gate:['东门林荫道',827,1,723,.55,5.95],
   arena:['九龙湖体育馆',695.2,2.1,576,19,14],
   south:['南大门',-98.4,727,-101,647,11]
  },
  xdu:{
   tower:['钟塔广场',92.25,-114.33,129.55,-185.78,23],
   clock:['钟塔前',108.74,-145.9,129.55,-185.78,14.7]
  },
  ntu:{
   hive:['The Hive',-12.42,611.5,-32,582,14.2],
   garden:['南大牌坊',239.96,682.71,229.25,662.36,4.73],
   gaia:['Gaia',24,676,34,715,9]
  },
  nus:{
   green:['Town Green',-253,-767,-272,-834,10],
   create:['CREATE',-258,-747,-209,-644,32],
   erc:['Education Resource Centre',-271,-802,-265,-835,6.3],
   terrace:['学习露台',-257,-818,-263,-825,1.42],
   yusof:['Yusof Ishak House',-110,17,-74,-59,11],
   usc:['University Sports Centre',-128,-131,-12,-190,11],
   central:['Central Library',-335.39,172.909,-308.86,181.874,10.73],
   hall:['University Hall',263,16,239,93,14]
  }
 },
 go(code){
  const group=this.points[D.k];
  if(!group||!Object.hasOwn(group,code))return false;
  const [title,x,z,tx,tz,ty]=group[code];
  stopTour();Venues.stand();closePanel();hideInfo();Journey.abortRoute(true);
  if(mapOpen)toggleMap();
  const point=view(x,height(x,z)+1.78,z,tx,tz,height(tx,tz)+ty);
  goto(point,0);walkMode(true);pitch=point.pitch;
  step(0);prev.copy(camera.position);Venues.step(1);visibility(true);trackSun(true);
  notice(title+'　·　WASD 漫步，拖动环视，X 互动，G 起飞');
  return true
 }
};
