'use strict';
// Chang'an, Xi'an, NWPU. U points towards the east gate. V points towards
// the Qinling foothills. The campus is 0.0513 radians east of the map axes.
// This is a local metric frame, not a second map projection.
const NWPU=(()=>{
 const angle=.0513,c=Math.cos(angle),s=Math.sin(angle),cx=73.2,cz=-251.1;
 const mt=x=>Math.round(x*10)/10;
 const world=(u,v)=>[mt(cx+u*c-v*s),mt(cz+u*s+v*c)];
 // Moving objects must not snap from one surveyed decimetre to the next.
 const project=(o,u,v)=>{o.x=cx+u*c-v*s;o.z=cz+u*s+v*c};
 const local=(x,z)=>[(x-cx)*c+(z-cz)*s,(z-cz)*c-(x-cx)*s];
 const school={title:'西北工业大学',sub:'长安校区',city:'西安',en:'NWPU',
  home:[world(-76,239)[0],94,world(-76,239)[1],...world(0,-19),12.5]};
 // The lookup manifest intentionally stays small. Decode grid differences
 // and tree positions only on first entry into this campus.
 function prepare(d){
  if(d.k!=='nwpu'||d.ht)return;
  const [head,delta]=d.nwpuTerrain;
  const h=d.ht=head.slice();
  for(let j=0;j<delta.length;j++)h.push(h[j]+delta.charCodeAt(j)-80);
  let [packed,encoded]=d.nwpuGrove;
  const raw=atob(encoded),n=raw.length/3;
  d.trees=[];
  for(let i=0;i<n;i++){
   packed+=raw.charCodeAt(2*i)+256*raw.charCodeAt(2*i+1);
   d.trees.push([packed%2048-1000,Math.floor(packed/2048)-1200,raw.charCodeAt(2*n+i)])
  }
  Qixiang.align(d);
  const traffic=streetData.nwpu={parking:d.nwpuParking,drives:[]};
  StreetJunctions.nwpu={};
  d.roads.forEach(([mode,w,p,flag,n],j)=>{
   if(mode==='road'&&n==='银河路'&&w===8)StreetJunctions.nwpu[j]=[1,0,null]
  });
  // Small looping campus shuttles. The curves stay on the same road
  // centrelines used by StreetCourse and use its right-hand convention.
  function shuttle(way,priority=1){
   const path=[];
   for(let i=0;i<way.length;i++){
    const a=way[(i+way.length-1)%way.length],b=way[i],e=way[(i+1)%way.length];
    const p=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
    const r=Math.min(6,p(a,b)*.28,p(b,e)*.28);
    const edge=(x,y)=>x.map((k,j)=>k+(y[j]-k)*r/p(x,y));
    const inP=edge(b,a),outP=edge(b,e);
    for(let j=0;j<=4;j++){
     const t=j/4;
     path.push(world(...b.map((v,l)=>(1-t)**2*inP[l]+2*t*(1-t)*v+t*t*outP[l])))
    }
   }
   let length=0;
   const pts=path.map(([x,z],i)=>{
    const [a,b]=path[(i+1)%path.length],[u,v]=path[(i+path.length-1)%path.length];
    length+=Math.hypot(a-x,b-z);
    const turn=Math.atan2(b-v,a-u);
    return [mt(x-Math.sin(turn)*1.43),mt(z+Math.cos(turn)*1.43)]
   });
   // The sampler wraps distance at the last vertex. Include the return
   // segment in the sampled polyline as well as in the loop length.
   pts.push(pts[0]);
   traffic.drives.push([Math.round(length),priority,pts])
  }
  shuttle([[182,-53],[345,-53],[351,-80],[352,-410],[214,-410],[12,-411],[-78,-412],[-78,-388],[5,-388],[5,-344],[22,-264],[75,-185],[156,-100]]);
  shuttle([[-308,-281],[-287,-281],[-287,-70],[-291,129],[-294,543],[-418,542],[-539,542],[-546,360],[-568,-74],[-577,-282]]);
  shuttle([[-38,-109],[-12,-116],[13,-120],[43,-121],[69,-117],[93,-109],[132,-76],[159,-42],[149,-29],[146,-14],[149,1],[158,14],[171,24],[170,51],[160,84],[142,109],[115,132],[79,149],[47,151],[26,151],[10,146],[-18,140],[-48,125],[-68,103],[-87,75],[-98,42],[-102,15],[-102,-14],[-98,-39],[-84,-67],[-64,-91]],.52);
  shuttle([[-467,-395],[-464,-660],[-373,-660],[-343,-494],[-324,-394]],.54);
  shuttle([[79,185],[79,323],[168,325],[166,311],[166,240],[184,156],[200,24],[171,24],[170,51],[160,84],[142,109],[115,132],[79,149]],.57);
  shuttle([[-294,543],[-88,543],[79,543],[252,544],[221,523],[79,524],[-119,523],[-294,523]],.56)
 }
 return {angle,world,local,project,school,prepare}
})();

(()=>{
 const {world,angle}=NWPU;
 const spot=(name,u,v,dist,az,h,y,note)=>[name,...world(u,v),dist,az-angle/rad,h,y,note];
 itineraries.nwpu=[
  spot('长安校区图书馆',0,-14,183,25,78,16,'从启真湖上方望过去，斜屋面沿北侧弧墙抬升，东端接到玻璃书脊。'),
  spot('东门',355,-14,82,90,14,6,'六组白色柱列分成两翼。红字校名背后，何尊与图书馆在同一条轴线上。'),
  spot('何尊组雕',273,-14,62,115,19,6,'从方池西侧绕到草坪，可看到白色的铸剑勇士。'),
  spot('为国铸剑雕塑',222,-14,46,59,13,2.7,'草坪与镜池之间是一段下沉式台阶。'),
  spot('启真楼',-35,35,118,54,51,8,'低楼与图书馆的弧墙相接。去南面的林荫道回望架空入口。'),
  spot('教学西楼',-176,-130,165,3,94,11,'两排教学楼围绕内院，屋面的小花园和连廊在上空可以看到。'),
  spot('教学东楼',111,-312,134,-37,86,10,'启真湖的北汊从东西教学楼之间穿过。'),
  spot('翱翔体育馆',278,-534,144,171,57,10,'主副馆两片浅色的拱顶面朝云天苑田径场。'),
  spot('云天苑田径场',291,-691,164,-151,115,2,'向南看，远处是秦岭北麓。'),
  spot('云天苑',151,-613,182,124,110,8,'两列公寓之间是窄长的树荫路，往南通向云天苑餐厅。'),
  spot('北门',-111,-781,99,-170,49,7,'从巡航北路经过宿舍楼和长安大道。'),
  spot('星天苑',-314,-562,203,24,136,7,'沿昆仑路向南，是篮球场和田径场。'),
  spot('星天苑田径场',-406,-176,173,133,124,2,'红跑道东侧布置网球和羽毛球场。'),
  spot('翱翔游泳馆',-361,-25,109,20,59,6,'场馆靠近田径场南端，室外泳池在西面。'),
  spot('海天苑大楼',-30,392,207,111,127,8,'海天苑大楼与航宇学科发展中心隔路相望。局部新楼的体量据校图和建设资料估计。'),
  spot('海天苑餐厅',-361,462,113,106,61,6,'向西是海天苑宿舍，向南穿过长江路可抵达湖畔。'),
  spot('启翔湖',-135,689,287,176,157,2,'沿湖向南走能看到半圆形亲水平台和对岸的启翔楼。'),
  spot('启翔楼',8,724,123,-118,53,8,'南楼、北楼和东楼围合出朝湖面打开的庭院。'),
  spot('三航艺术馆与室外展区',-75,982,205,99,97,8,'银色折面建筑旁是户外停机坪。展机按航拍的相对位置和轮廓简化。'),
  spot('南门',120,950,91,69,35,5,'巡航南路沿校区东南侧斜向延伸。')
 ];
 const fly=(name,poIs,seconds,rows)=>({name,poIs,seconds,campus:true,a:0,
  keys:rows.map(([x,z,y,h,p])=>[...world(x,z),y,h+angle/rad,p])});
 flybys.nwpu=[
  fly('穿过东门，掠过何尊', ['东门','何尊组雕','为国铸剑雕塑'],21,[
   [450,-14,22,-90,-12],[406,-14,11,-90,-6],[371,-14,5.4,-90,-1],[350,-14,5.3,-90,3],[314,-14,8.5,-90,-2],
   [291,-10,18,-85,-26],[261,3,24,-84,-26],[213,19,30,-80,-14],[154,31,39,-70,-11],[111,53,41,-58,-9],[86,77,32,-41,-6]
  ]),
  fly('沿着启真湖绕到帆形立面', ['长安校区图书馆','启真楼','教学东楼','教学西楼'],25,[
   [7,-316,58,183,-12],[3,-240,39,174,-9],[31,-168,34,168,-6],[82,-119,41,150,-5],[124,-72,49,119,-9],
   [153,-20,45,95,-11],[147,26,34,76,-7],[116,65,23,56,-5],[86,84,15,38,-1],[33,102,13,16,1],[-17,111,23,-6,-4]
  ]),
  fly('从启翔湖到室外展机', ['启翔湖','启翔楼','三航艺术馆与室外展区','南门'],27,[
   [-225,492,94,157,-17],[-208,576,62,150,-11],[-172,642,42,132,-7],[-119,696,32,111,-6],
   [-91,754,28,133,-4],[-70,809,36,154,-10],[-20,874,46,164,-17],[17,918,43,187,-22],[50,971,48,226,-21],[97,1026,62,286,-26],[65,1087,78,331,-29]
  ])
 ]
})();
