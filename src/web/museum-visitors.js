'use strict';
// Fictional staff and visitors, placed to keep the two through-routes
// and the glass doors clear.
const MuseumVisitors=(()=>{
 const lines={
  host:['进门右转就能看到三具恐龙。走近展品打开观察手册，七枚印章能换一张明信片。','lkdino','lkdesk'],
  door:['你刚刚看见鲸鱼了吗？从这边过去，沿着恐龙展台走到蓝色高墙的尽头就是。','lkseawalk','lkwhale'],
  fossil:['长尾巴的影子刚刚变成紫色了！从夹层往下看，能把三具骨架放进同一张照片里。','lkheritage','lkbalcony'],
  cast:['顺着壳上的线往里转，越转越小。我准备在手册上画一下，再去那边看雨林里的花。','lkcast','lkbloom'],
  marine:['我刚从鲸鱼的下颌走到尾巴，又绕了回来。换到右手边那条走廊，还能看见鳍肢里的指骨。','lkribs','lkreef'],
  coral:['你看，金色的那条又从珊瑚里游出来了。转过身就有一道长楼梯，能走到夹层。','lkbridgewalk','lkreef'],
  archive:['仔细看这面柜子，有只黄铜把手比别的亮一点。拉开它，里面有三列蝴蝶。','lkdrawer','lkturtle'],
  upper:['我想等灯光再变一次，拍一张恐龙投在墙上的影子。下楼可以走旋梯，也可以走那边的长楼梯。','lkheritage','lkbridgeback'],
  herb:['那朵花的斑点一颗一颗的，走近看更清楚。旁边的蕨叶图版也值得停一下。','lkbloom','lkcast']
 };
 function build(r,H){
  const wardrobe={
   host:['ye',3],door:['lin',6],cast:['jay',8],herb:['maya',7],fossil:['lin',16],
   marine:['shen',3],coral:['ye',8],archive:['maya',6],upper:['lin',9]
  };
  for(let [id,x,y,z,h,m,name,role,pose]of [
   ['host',-28.752,0,-2.129,PI,'hiker','Nadia','访客中心'],
   ['door',-20.622,0,8.533,-1.057,'hiker','梁欣','博物馆志愿者'],
   ['cast',-13.532,0,-.547,1.921,'walker','Noah','自然绘画社','look_around'],
   ['herb',-13.88,0,-8.372,1.785,'hiker','林悠','植物爱好者','look_around'],
   ['fossil',13.78,0,4.695,-.38,'hiker','Izzie','观展同学','look_around'],
   ['marine',27.692,0,-3.979,-.252,'walker','Hugo','博物馆志愿者','look_around'],
   ['coral',20.775,0,5.637,1.716,'hiker','Kelly','观展同学','look_around'],
   ['archive',-13.754,H,1.715,-1.979,'hiker','Rina','自然史展廊志愿者'],
   ['upper',4.187,H,7.742,.433,'hiker','白羽','摄影社同学','look_around']
  ]){
   const [face,outfit]=wardrobe[id];
   r.npcAt('lk-'+id,x,y,z,h,m,name,role,pose);
   Object.assign(r.npc.at(-1),{face,outfit,outreach:outfit})
  }
 }
 return {build,lines}
})();
