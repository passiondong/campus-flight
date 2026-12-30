'use strict';
// Route coordinates are shared by on-foot arrivals, search, photo trips,
// driving, rotorcraft and vector flight. No external map is needed at runtime.
(()=>{
 const {world,angle}=NWPU;
 const walk=(name,u,v,tx,tz,look)=>[name,...world(u,v),...world(tx,tz),look];
 WalkIn.points.nwpu={
  nwpu:walk('东门校名石',408.2,-14,355,-14,5.22),
  hezun:walk('何尊广场',322,-8,273,-14,5.4),
  cast:walk('铸剑勇士',246,-14,222,-14,2.8),
  qizhen:walk('启真湖畔看图书馆',106,78,2,-40,18),
  sail:walk('图书馆东桥',130,-14,30,-48,19),
  nwlib:walk('图书馆柱廊',51,-25,34,-38,4.4),
  nwdoor:[...walk('图书馆南侧入口',34.91,-19.51,34.91,-41.22,4.03),1.8],
  nwfoyer:[...walk('馆内沙盘与服务台',34.91,-40.94,34.91,-52.97,2.66),1.96],
  nwdesk:[...walk('图书馆读者服务',28.01,-43.18,27.98,-46.66,1.649),1.96],
  nwstairs:[...walk('阅览厅双向扶梯',36.06,-48.16,36.06,-59.38,5.71),1.96],
  nwstack:[...walk('藏书区',29.1,-53.61,21.08,-56.12,1.48),1.96],
  nwstudy:[...walk('二层临窗阅览区',43.96,-44.671,48.31,-41.69,5.688),6.32],
  qzl:walk('启真楼南步道',6,108,-15,44,7.7),
  westclass:walk('教学西楼广场',-146,-40,-172,-109,9),
  eastclass:walk('教学东楼南侧',84,-198,91,-232,9.5),
  aoxiang:walk('云天苑田径场看体育馆',291,-622,278,-534,10),
  yuntian:walk('云天苑宿舍',104,-574,154,-627,10.6),
  xingtian:walk('星天苑田径场',-395,-174,-408,-100,4),
  npufood:walk('海天苑餐厅',-363,407,-361,445,6.2),
  qixiang:walk('启翔湖亲水平台 · 黑天鹅',-156.85,743.8,-146,741,.44),
  qinling:walk('启翔湖北岸望秦岭',-209,605,-80,822,18),
  airpark:walk('户外停机坪',70,967,-16,986,5.4),
  transport:walk('运输机展示坪',35,912,78,935,6.37),
  npuarts:walk('三航艺术馆',21,966,-35,972,8)
 };
 campusTerms.nwpu=['NWPU','NPU','西工大','西北工大','西北工业大学','西北工业大学长安校区','长安校区','瓜大','Northwestern Polytechnical University'];
 RotorZone.sites.nwpu=[...world(331,-14),angle-PI*.5,'东门内广场'];
 RotorZone.routes.nwpu=[[230,1],[132,78],[-9,-23],[-159,-123],[-105,-417],[254,-610],[151,-243],[57,229],[-173,640],[-41,930],[139,661],[251,215]].map(p=>world(...p));
 Journey.bases.nwpu=[...world(314,-53),angle-PI*.5,''];
 FieldNotes.students.nwpu=['秦晓','摄影协会同学','lin',0x176983,'想去拍点倒影吗？先去何尊广场看方池，再找个角度把帆形的图书馆和启真湖拍在一起。最后去启翔湖看南山。'];
 FieldNotes.trips.nwpu=[
  ['bronze',2,'一池青铜','试着压低机位，让柱间的光落在水面上。',...world(276,-53)],
  ['sail',0,'帆影入湖','沿湖岸绕到南面，把弧形的启真楼也收进画面。',...world(131,118)],
  ['mountain',16,'湖岸与山脊','从启翔楼对岸向南找，山脊就在树林上方。',...world(-215,543)]
 ]
})();
