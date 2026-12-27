'use strict';
// Indoor walking hints for a continuous COM1 → COM3 lunch visit.
// The tray phases are opt-in. A regular meal never starts navigation.
const SeaWalk=(()=>{
 const guide={
  comupper:['COM1 · 二楼学习区','从 COM2 正门进来，沿左侧楼梯上楼，过玻璃门前往 COM1'],
  cool:['Cool Spot · 小卖部','从 LT19 沿着青色箭头，经过 LT17，走到 LT16 买点心'],
  print:['LT19 · 打印角','从 Cool Spot 经过 LT17，沿连廊走到 LT19 后门打印角'],
  coolseat:['Cool Spot · 找座位','绕过冰柜，靠右在木桌旁入座'],
  coolclear:['Cool Spot · 归还餐盘','沿着两排桌子中间的过道，走到绿色回收台'],
  business:['The Terrace · 咖啡档','从 Bizad Club 沿青色箭头过 LT19，往食堂喝杯咖啡'],
  backbiz:['BIZ2 · 学生社团','沿入口过连廊，经过 LT19，回到 Bizad Club'],
  tea:['The Terrace · 空桌','从柜台往右，走回南侧入口的木地板餐区'],
  teaclear:['The Terrace · 归还餐盘','沿原路回咖啡档，转进靠窗一侧的绿色回收台'],
  terrace:['The Terrace · 鸡饭','沿青色箭头穿过 COM1，到天窗下的鸡饭档'],
  computing:['COM1 · Computing Drive','沿青色箭头过连廊，返回计算机学院正门'],
  table:['The Terrace · 空座','端好餐盘　·　沿箭头绕过立柱，找空座'],
  clearing:['The Terrace · 还餐盘','沿箭头绕过立柱，将餐盘送至绿色回收台']
 };
 function walk(stage){
  if(!Object.hasOwn(guide,stage))return;
  const points=[],forward=stage!=='computing'&&stage!=='backbiz'&&stage!=='print';
  const frame=(X,Z,a,Y=18.015)=>(x,z,f,b)=>{
   const p=new V(X+x*Math.cos(a)-z*Math.sin(a),Y,Z+x*Math.sin(a)+z*Math.cos(a));
   p.y=pedestrianY(p.x,p.z,false,p.y+1.78)??p.y;
   p.label=forward?f:b;points.push(p)
  };
  const c=frame(-181.1,337.2,.8887963267948965),s=frame(-108.2,365.9,-.431);
  if(stage==='comupper'){
   const g=frame(-166.9995,399.6992,1.9660415565),i=frame(-171.0359,435.3524,-1.2024971306),j=frame(-171.0359,435.3524,-1.2024971306,22.292);
   const h=frame(-118,550.9,-.44,22.292),a=frame(-181.1,337.2,.888796326795,22.292);
   g(28.048,3.405);g(28.053,.089,'进 COM2 大门');
   i(6.7,-5.799,'左转 · 上楼梯');
   i(12.86,-5.797,'沿扶手往上走');
   for(let k=0;k<=24;k++){
    const u=13.132+10.177*k/24;
    const y=18.015+2.1385*(clamp((u-13.129)/4.182,0,1)+clamp((u-19.13)/4.182,0,1));
    frame(-171.0359,435.3524,-1.2024971306,y)(u,-5.795)
   }
   j(23.501,-5.817,'到达二楼');j(25.841,-5.78,'右转 · 穿过玻璃门');
   j(25.82,-2.481);j(25.82,.075,'展板前左转');j(36.682,.064);j(41.782,.087,'往 COM1 走');
   h(30.816,-160.331);h(30.152,-169.116);h(29.642,-180.918,'穿过连廊');h(29.391,-183.094);
   a(33.17,13.289);a(26.611,13.342,'向前直走 · 自习区');a(20.526,13.213);a(6.277,13.063,'到达 COM1 二楼')
  }else if(stage==='cool'||stage==='print'){
   const h=frame(-118,550.9,-.44);
   h(31.247,-84.535,null,'打印课间路线卡');h(31.113,-86.047,'左边 · 沿连廊走','右转 · 打印角');
   h(15.92,-86.044,'左转 · 经过楼梯','右转 · 往 LT19');
   h(15.938,-79.433,'右转 · 朝 LT17 走','左转 · 沿楼梯旁走');
   h(2.107,-79.409);h(-1.048,-79.42,'右转 · 沿黄色顶棚走','左转 · 往 LT19');
   h(-.873,-99.338,'直走 · 经过自习区','沿长廊走到 LT17');
   h(-.929,-111.737,'右侧 · Cool Spot','沿着 LT16 直走');
   h(-.881,-117.099);h(.129,-117.11,'小卖部 · 按 X 或点单')
  }else if(stage==='coolseat'||stage==='coolclear'){
   const h=frame(-118,550.9,-.44);
   if(stage==='coolseat'){
    h(.129,-117.112);h(-.291,-116.236,'绕过排队的同学');
    h(-.285,-113.125,'左转 · 去木桌');h(4.883,-113.167,'向左 · 靠墙的桌子');
    h(6.092,-113.451);h(6.117,-114.613,'入座 · 吃三口')
   }else{
    h(6.117,-114.613);h(7.956,-114.429,'沿两张桌子中间走');
    h(8.02,-118.069);h(8.135,-119.628,'右转 · 靠墙');
    h(9.813,-119.623,'归还餐盘')
   }
  }else if(stage==='business'||stage==='backbiz'){
   const b=frame(-74.1038,502.2854,.35084),h=frame(-118,550.9,-.44);
   b(9.165,.176,null,'左边是社团入口');b(3.143,.156,'右转 · 沿着长廊','社团门外');
   h(60.379,-25.357);h(60.216,-38.42,'经过电梯口','沿长廊直走');
   h(60.225,-60.161,'经过楼梯');h(60.192,-79.169,'左转 · 前往 LT19','右转 · 经过楼梯');
   h(44.573,-79.213,'右转 · 往后门','左转 · 进 BIZ2');
   h(44.616,-85.564,'左转 · 去连桥','左转 · 回到 BIZ2');
   h(42.873,-85.626,'向右上桥','过桥后左转');h(42.878,-94.221,'往食堂直走','穿过连桥');
   s(-44.48,59.387);s(-45.101,48.733,'穿过小门','直走 · 往连桥');
   s(-45.115,39.428,'向左 · 咖啡档','向右 · 南入口');
   s(-48.918,38.797,'咖啡与茶 · 按 X 或点餐')
  }else if(stage==='tea'||stage==='teaclear'){
   const back=stage==='teaclear';
   const line=[[-48.918,38.797],[-45.101,39.34,'转进连廊','右转 · 咖啡档'],[-45.102,48.741,'往南入口走','穿过小门'],
    [-45.116,56.854,'向左 · 木地板餐区','右转 · 回到连廊'],[-40.159,56.81,'靠右入座 · 吃三口','原路返回']];
   for(let [x,z,f,b]of back?line.reverse():line)s(x,z,back?b:f);
   if(back){
    s(-47.891,35.418,'绕过座位');s(-47.755,31.246,'左转 · 靠窗');
    s(-49.464,31.239,'归还餐盘')
   }
  }else if(stage==='table'){
   s(-31.108,36.509);s(-32.846,34.417,'走回天窗下');
   s(-36.267,32.31,'靠左 · 沿棋盘格走');s(-40.39,32.263);
   s(-43.74,31.781,'向右 · 靠窗的空桌');s(-46.077,30.03);
   s(-46.145,27.231,'立柱旁 · 靠右入座');s(-45.514,25.268,'入座 · 吃三口')
  }else if(stage==='clearing'){
   s(-45.587,25.636);s(-46.148,27.355,'绕过白柱');s(-46.146,28.615);
   s(-46.227,30.492,'向右 · 靠窗回收台');s(-47.671,31.207);s(-49.464,31.239,'归还餐盘')
  }else{
   c(-13.637,33.119,null,'COM1 · 门厅外');
   c(-13.683,22.036,'右转 · 经过校史展柜','走出正门');
   c(-8.113,19.761,'向左 · 进入长廊','左转 · 校史展柜');
   c(-8.306,6.829);c(-8.237,-5.617,'右转 · 沿长廊走','左转 · 沿长廊走');
   c(52.616,-5.595,'直走 · 过 COM3 连廊','直走 · COM1');
   s(-35.172,-4.718);s(-31.763,8.512,'进入 The Terrace','沿连廊直走');
   s(-31.634,10.973,'靠右 · 往中央的树','靠左 · COM1');
   s(-38.588,17.931);s(-39.296,21.48,'向左 · 绕过大树','右转 · 连廊入口');
   s(-38.342,24.153);s(-35.151,27.187,'沿棋盘格 · 靠右','右转 · 离开餐区');
   s(-34.606,32.269,'走向鸡饭档','靠左 · 绕过白柱');
   s(-31.995,35.712);s(-30.888,36.744,'鸡饭 · 按 X 或点餐')
  }
  return forward?points:points.reverse()
 }
 function next(r,phase,dish){
  if(r?.isCom2){
   const k=Journey.objective?.course?.stage;
   if(phase==='order'&&k==='cool'){EngineeringWalk.start('coolseat');return true}
   if(phase==='stand'&&k==='coolseat'&&Mealtime.status==='empty'){
    const p=Venues.local(r.site,camera.position);
    if(Math.hypot(p.x-6.117,p.z+114.613)<1.961){EngineeringWalk.start('coolclear');return true}
    Journey.abortRoute(true)
   }
   if(phase==='reset'&&(k==='coolseat'||k==='coolclear'))Journey.abortRoute(true);
   return false
  }
  if(!r?.diningName)return false;
  const name=Journey.objective?.course?.stage,p=Venues.local(r.site,camera.position);
  if(phase==='order'&&name==='business'){
   if(dish===5&&Math.hypot(p.x+49.017,p.z-39.878)<2.698){EngineeringWalk.start('tea');return true}
   Journey.abortRoute(true)
  }
  if(phase==='stand'&&name==='tea'&&Mealtime.status==='empty'){
   if(Math.hypot(p.x+40.147,p.z-57.449)<1.874){EngineeringWalk.start('teaclear');return true}
   Journey.abortRoute(true)
  }
  if(phase==='reset'&&(name==='tea'||name==='teaclear'))Journey.abortRoute(true);
  if(phase==='order'&&name==='terrace'){
   if(dish===9&&Math.hypot(p.x+31.107,p.z-36.511)<2.491){
    EngineeringWalk.start('table');return true
   }
   Journey.abortRoute(true)
  }
  if(phase==='stand'&&name==='table'&&Mealtime.status==='empty'){
   if(Math.hypot(p.x+45.587,p.z-25.636)<1.487){
    EngineeringWalk.start('clearing');return true
   }
   Journey.abortRoute(true)
  }
  if(phase==='reset'&&(name==='clearing'||name==='table'))Journey.abortRoute(true);
  return false
 }
 return {guide,walk,next}
})();
