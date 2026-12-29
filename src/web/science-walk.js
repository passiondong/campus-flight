'use strict';
// The route endpoints use the same local frames as the models. Sample
// the walkable floor along each line so a ramp, a landing and the upper
// turn of the switchback don't collapse onto the ground under them.
const ScienceWalk=(()=>{
 const guide={
  ...MuseumWalk.guide,
  ...CollegeWalk.guide,
  lectwalk:['LT27 · 演讲席','从 18301 站台穿过蓝柱连廊，向右转进 LT27'],
  lectback:['18301 · LT27 站台','从前排经讲堂门厅，沿蓝色圆柱回车站'],
  shelfwalk:['医学与科学图书馆','从食堂下楼，经过三座讲堂，过街后进入图书馆'],
  shelfback:['The Frontier · 食堂','从中庭经 LT29 侧门廊，沿木色顶棚走到食堂'],
  tahirwalk:['MD1 · 玻璃门厅','从巴士站经过 Science 草坪，沿折返坡道走进食堂，再到 MD1'],
  tahirback:['18301 · LT27 站台','经食堂与折返坡道下到草坪，找到黄色顶棚的车站']
 };
 function walk(k){
  if(!Object.hasOwn(guide,k))return;
  const reverse=k.endsWith('back'),points=[];
  const frame=({X,Z,A})=>(x,z,y,hint,back)=>{
   const m=X+x*Math.cos(A)-z*Math.sin(A),n=Z+x*Math.sin(A)+z*Math.cos(A);
   const b=points.at(-1);
   if(b){
    const dist=Math.hypot(m-b.x,n-b.z);
    if(dist<.001)return;
    const count=Math.ceil(dist/1.52);
    for(let j=1;j<count;j++){
     const t=j/count;
     sample(lerp(b.x,m,t),lerp(b.z,n,t),lerp(b.y,y,t))
    }
   }
   sample(m,n,y,reverse?back:hint)
  };
    // Preserve sharp landings and the edge of each step. Interpolating
  // between distant waypoints would put route previews under the floor.
  function insert(p,depth=0){
   const b=points.at(-1);
   if(b&&depth<10&&Math.abs(p.y-b.y)>.044){
    const x=(p.x+b.x)/2,z=(p.z+b.z)/2;
    const h=pedestrianY(x,z,false,b.y+1.78);
    if(Number.isFinite(h)&&Math.abs(h-b.y)<1.092){
     insert(new V(x,h,z),depth+1);insert(p,depth+1);return
    }
   }
   points.push(p)
  }
  function sample(x,z,nominal,hint){
   const near=points.length?points.at(-1).y:nominal;
   const h=pedestrianY(x,z,false,near+1.78);
   const y=h==null||Math.abs(h-near)>.91?pedestrianY(x,z,false,nominal+1.78)??nominal:h;
   const p=new V(x,y,z);if(hint)p.label=hint;insert(p)
  }
  const L=frame(LimTjoe),F=frame(Frontier),M=frame(MedLibrary),T=frame(Tahir);
  if(Object.hasOwn(MuseumWalk.guide,k))MuseumWalk.draw(k,frame);
  else if(Object.hasOwn(CollegeWalk.guide,k))CollegeWalk.draw(k,frame);
  else if(k.startsWith('lect')){
   L(45.319,15.709,.917,null,'LT27 巴士站');
   L(42.217,15.771,1.026,'进入蓝柱长廊','往前到站台');
   L(19.739,25.231,4.89,'转向黄色横幅','沿蓝色圆柱回车站');
   L(19.451,29.298,4.956,'欢迎来到理学院','穿过横幅');
   L(19.355,33.703,4.956);
   L(19.206,36.646,4.956,'右转 · LT27','左转 · 往车站走');
   L(.109,36.628,4.956,'右转 · 穿过玻璃门','左转 · 朝长桌走');
   L(.013,34.064,4.956);L(0,32.774,4.956);
   L(.014,30.012,4.956,'沿右侧门入场','向门厅走');
   L(-6.99,29.941,4.956,'走到讲台边','向左 · 出口');
   L(-6.986,26.594,4.956);L(-6.965,23.869,4.956,'左转 · 木讲台','右转 · 走到银幕后方');
   L(-4.476,23.813,5.198,'到达演讲台 · 打开投影')
  }else if(k.startsWith('shelf')){
   L(-52.493,36.889,9.24,null,'进入 The Frontier');
   L(-41.781,36.868,9.24,'沿扶手下楼','从台阶回食堂');
   L(-36.478,36.867,9.24);L(-31.474,36.87,7.472);L(-29.562,36.868,7.472);
   L(-24.483,36.861,5.692,'沿彩色方柱直走','上楼 · The Frontier');
   L(-21.714,36.846,5.692);L(-10.167,36.848,4.956);
   L(.138,36.686,4.956,'经过 LT27 入口','经过 LT27 入口');
   L(16.59,36.624,4.956,'右转 · LT29','左转 · 朝 LT27 走');
   L(15.663,38.247,4.956);L(15.995,41.219,4.956);
   L(15.926,46.536,4.956,'靠右 · 图书馆','左转 · 经过长桌');
   L(14.739,47.652,4.956);L(13.273,48.946,4.956);
   L(13.041,60.975,4.956);L(12.978,64.713,4.71,'向左 · 去斑马线','右转 · LT29');
   L(15.108,65.625,4.681);L(19.697,65.816,4.666,'过街 · 图书馆','左转 · 门廊');
   L(19.882,73.794,4.12,'直走 · 上台阶','穿过斑马线');
   M(3.961,33.672,6.6,'经过金色盲道','沿台阶下行');
   M(3.935,13.664,6.6,'左转 · 入口','右转 · 走到室外');
   M(-1.901,12.97,6.6,'进门 · 白色旋梯','走出玻璃门');
   M(-1.923,8.115,6.6);M(-2.114,.026,6.6,'到达图书馆中庭')
  }else{
   F(115.967,-78.569,.917,null,'到达 LT27 车站');
   F(114.478,-79.106,.917);F(110.373,-80.586,.917);F(104.25,-82.793,.917);
   F(99.453,-84.522,.917,'沿黄顶走到尽头','沿着站台直走');F(97.133,-85.359,.912);
   F(94.981,-86.577,.775);F(92.373,-87.279,.621,'左转 · 经过 Science 草坪','右转 · 车站');
   F(78.359,-71.319,2.197);F(78.92,-67.727,2.315,'沿步道上坡','沿草坪下行');
   F(60.501,-46.828,5.031,'转向食堂一侧','转向草坪一侧');
   F(60.591,-28.228,7.862);F(60.449,-26.566,7.862,'左转 · 上坡道','离开坡道');
   const turn=(x,z,y,h,b)=>F(60.495+(x-z)*Math.SQRT1_2,-26.501+(x+z)*Math.SQRT1_2,y,h,b);
   turn(2.251,-.013,7.862);turn(14.852,-.014,7.862,'右转 · 折返');
   turn(14.871,2.228,7.862,null,'左转 · 折返');
   turn(3.081,2.172,8.557,'左转 · 折返');turn(3.047,4.195,8.557,null,'右转 · 折返');
   turn(14.624,4.25,9.254,'右转 · 食堂东门');turn(14.602,6.863,9.254,null,'左转 · 下坡道');
   F(64.763,-10.362,9.24,'走进食堂','从东门出去');
   F(62.331,-8.775,9.24);F(54.219,-8.772,9.24,'沿档口直走','直走 · 越过果汁店');
   F(6.047,-8.593,9.24,'左转 · 出餐区','右转 · 顺着餐档走');
   F(5.786,-4.469,9.24);F(5.779,2.714,9.24,'右转 · 去露台','左转 · 向档口走');
   F(-1.397,2.578,9.24,'左转 · 出食堂','右转 · 绕过立柱');
   F(-1.395,7.549,9.24);F(-4.113,9.744,9.24,'穿过草坪','进入食堂');
   T(-50.354,-80.311,9.213);T(-56.863,-73.251,9.194,'过街 · 走向 MD1','过街 · 前往食堂');
   T(-48.192,-63.143,9.397);T(-43.565,-54.387,9.735);
   T(-40.32,-42.271,10.895);T(-39.581,-31.268,11.877,'沿雨棚靠左走','沿草坪下坡');
   T(-34.017,-23.881,12.339);T(-33.798,-11.039,12.424);
   T(-33.283,-5.39,12.424,'左转 · 玻璃门','向右 · 离开门厅');
   T(-24.358,-5.398,12.424);T(-22.473,-5.311,12.424);T(-12.612,-5.361,12.424,'到达 MD1 电梯厅')
  }
  return reverse?points.reverse():points
 }
 return {guide,walk}
})();
