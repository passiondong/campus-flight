'use strict';
// A walk through the public CDE photo sequence. The same centreline is
// used by the minimap, floor chevrons and the next-turn indicator.
const EngineeringWalk=(()=>{
 const west=(x,z,k)=>[-50.68+Math.SQRT1_2*(x-z),-10.153+Math.SQRT1_2*(x+z),k];
 const wing=pts=>pts.map(a=>west(...a));
 function path(stage){
  if(stage==='lawn')return [
   [-33.663,24.89],[-31.44,26.008,'沿植草砖去 E4 入口'],[-21.514,26.033],[-18.215,26.103],
   [-12.074,25.971,'左转 · 上台阶'],[-12.071,21.296],[-12.072,18.343,'直走 · 大厅电梯'],
   [-12.023,15.361,'E4 电梯 · 选 7 层'],[-12.013,12.652,'电梯前停下']
  ];
  if(stage==='office')return [
   [-12,15.31],[3.162,15.31,'左转 · E4-07-06'],[3.162,13.673],[3.256,11.281,'进入办公室']
  ];
  if(stage==='e5')return [
   [2.484,56.419],[4.967,53.688],[5.192,49.072,'上台阶'],[5.443,45.377,'右转 · 连廊'],
   [11.192,44.08],[13.412,43.212,'左转 · E4'],[13.074,39.011],[13.074,17.464],
   [12.661,15.681,'左转 · E-Cubes'],[-12.05,15.592,'E4 电梯 · 选 7 层'],[-12.05,12.613,'电梯前停下']
  ];
  const start=[
   [-106.024,18.235],[-106.07,-16.463],[-105.86,-25.756,'右转 · E3 六层'],
   [-98.068,-25.894,'自习区 · 沿黄顶直行'],[-62.163,-26.052],[-48.616,-26.061],[-43.232,-26.13,'右转 · Cheers'],
   [-42.872,-25.524],[-42.671,-21.538,'经过打印角'],[-42.64,-14.619],[-42.52,-11.492],
   [-42.31,-6.09,'左转 · 面包店'],[-39.41,-5.369],[-27.74,-4.978],[-17.757,-4.496],
   [-3.93,-3.974,'社团墙 · 直行'],[17.214,-3.442,'经过 E1 岔口'],[20.576,-2.926],[22.024,-1.13],
   [24.412,2.315],[26.939,5.43],[29.685,5.945,'左转 · E4 四层'],[32.284,5.015]
  ];
  return [...wing(start),[-30.831,15.067],[-28.582,15.059],[-11.951,15.375,'E4 电梯 · 选 7 层'],[-11.967,12.712,'电梯前停下']]
 }
 // The public access plan switches level numbers on the bridges
 // between CLB, AS6 and AS1. Keep the actual height at every turn.
 function artsWalk(stage){
  if(stage!=='lunch'&&stage!=='books')return null;
  const eat=stage==='lunch',points=[];
  const frame=(X,Z,a)=>function point(x,z,y,f,b){
   const p=new V(X+x*Math.cos(a)-z*Math.sin(a),y,Z+x*Math.sin(a)+z*Math.cos(a));
   p.y=pedestrianY(p.x,p.z,false,y+1.78)??p.y;
   p.label=eat?f:b;points.push(p)
  };
  const a=frame(-357.5,216.1,.327),d=frame(-339.815765,367.623432,-.463);
  const h=39.062,j=38.538,m=37.628;
  a(46.389,-63.635,h,null,'到达中央图书馆');
  a(47.22,-61.126,h,'向左 · 沿平台走','靠右 · 进入中央馆');
  a(68.125,-61.005,h,'向右 · 绕过中庭','向左 · 中央馆');
  a(68.464,-46.457,h,'左转 · Forum','右转 · 沿平台走');
  a(88.097,-46.528,h,'右转 · AS6 连桥','左转 · Forum');
  a(88.185,-42.708,h,'绕过扶栏','向右 · 沿平台走');
  a(92.918,-43.171,h,'右转 · 过连桥','左转 · 绕过扶栏');
  a(92.92,-35.663,h);
  a(92.889,-24.22,h,'右转 · 进入 AS6','左转 · 过连桥');
  a(82.588,-24.242,h,'左转 · AS6 二层','右转 · 去连桥');
  a(82.567,-12.626,h);
  a(82.562,-5.648,h,'右转 · 沿长廊走','左转 · AS6 二层');
  a(78.554,-5.787,h);a(62.799,-5.811,h);a(44.841,-5.847,j);
  a(42.011,-5.933,j,'左转 · 去 AS1','右转 · AS6');
  a(42.125,-.242,j,'右转 · 黄色顶棚','左转 · AS6');
  a(38.48,.11,j,'左转 · AS1 三层','右转 · 走到岔口');
  a(38.003,4.568,j);a(37.762,39.424,j,'经过研讨室','沿连廊直走');
  a(37.587,78.939,j,'靠右 · 经过连廊长桌','靠左 · 直走');
  a(29.269,87.539,j,'左转 · LT9 方向','右转 · AS1');
  d(10.154,-53.72,j);d(10.1,-48.656,j,'经过 LT9','经过 LT9 · 直行');
  d(10.042,-41.21,j);d(10.02,-25.57,m,'下坡 · 进入 The Deck','上坡 · LT9');
  d(9.021,-15.262,m,'向右 · 圆厅','靠左 · 食堂出口');
  d(3.599,-10.316,m);d(.091,-7.511,m);d(-.517,-6.165,m,'右转 · 印度风味','左转 · 往连廊');d(-2.159,-6.026,m);
  d(-4.37,-6.278,m);d(-10.864,-6.167,m,'到档口 · 按 X 或点餐',null);
  return eat?points:points.reverse()
 }
 class Trail{
  constructor(stage,room,approach){
   this.stage=stage;this.room=room;this.progress=0;
   if(approach){
    this.approach=true;this.libraryLink=true;this.cde=approach.e4;
    this.name=approach.name;this.scale=approach.spacing;this.path=approach.points
   }else this.inside(stage,room);
   this.length=0;this.edges=[];
   for(let i=1;i<this.path.length;i++){
    const a=this.path[i-1],b=this.path[i];
    const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz);
    this.edges.push({a,b,u:dx/l,v:dz/l,l,prev:this.length,next:this.length+l});
    this.length+=l
   }
   this.goal=this.path.at(-1);
   this.makeArrows()
  }
  inside(stage,room){
   const floor=stage==='office'?7:4,eye=room.site.base+room.level(floor)+1.78;
   const link=ScienceWalk.walk(stage)||SeaWalk.walk(stage)||artsWalk(stage)||KentLink.walk(room,stage);
   this.libraryLink=!!link;
   this.cde=!link||stage==='return';
   this.path=link||path(stage).map(([x,z,label])=>{
    let p=room.v(x,room.level(floor),z);
    p.y=pedestrianY(p.x,p.z,false,eye)??p.y;p.label=label;return p
   });
   this.name=ScienceWalk.guide[stage]?.[0]||SeaWalk.guide[stage]?.[0]||(stage==='lunch'?'The Deck · 印度风味':stage==='books'?'中央图书馆 · 四层':stage==='library'?'雲茂潮中文图书馆':floor===7?'E4-07-06 · 办公室':'E4 电梯  /  7 层');
   this.scale=['clearing','table','tea','teaclear','coolseat','coolclear'].includes(stage)?.763:floor===7?.838:1.426
  }
  nearest(p){
   let cost=Infinity,at=0;
   for(let e of this.edges){
    const u=p.x-e.a.x,v=p.z-e.a.z,t=clamp(u*e.u+v*e.v,0,e.l);
    const d=(u-e.u*t)**2+(v-e.v*t)**2;
    if(d<cost){at=e.prev+t;cost=d}
   }
   return [Math.sqrt(cost),at]
  }
  here(t){
   const e=this.edges.find(q=>q.next>=t)||this.edges.at(-1);
   const f=clamp(t-e.prev,0,e.l);
   const x=e.a.x+e.u*f,z=e.a.z+e.v*f;
   const a=lerp(e.a.y,e.b.y,f/e.l);
   return {x,z,y:a,u:e.u,v:e.v}
  }
  line2(p){
   const points=[[p.x,p.z]];
   const a=this.here(this.progress);
   points.push([a.x,a.z]);
   for(let e of this.edges)if(e.next>this.progress)points.push([e.b.x,e.b.z]);
   return points
  }
  makeArrows(){
   const arr=[],col=[],steps=[];
   const dark=new T.Color(0x12675a),bright=new T.Color(0x7bffe1);
   for(let t=.643;t<this.length-.194;t+=this.scale){
    const a=this.here(t);
    const h=pedestrianY(a.x,a.z,false,a.y+1.78);
    if(!Number.isFinite(h))continue;
    const at=(u,v,k,c)=>{
     arr.push(a.x+a.u*v-a.v*u,h+k,a.z+a.v*v+a.u*u);col.push(c.r,c.g,c.b)
    };
    const i=arr.length/3;
    for(let side of [-1,1]){
     for(let j=0;j<=1;j++){
      const c=j?bright:dark,b=j?.242:.288,low=j?.036:.008,top=j?.168:.192,ht=j?.061:.057;
      at(0,top,ht,c);at(side*b,top-.169,ht,c);at(side*b,low-.169,ht,c);
      at(0,top,ht,c);at(side*b,low-.169,ht,c);at(0,low,ht,c)
     }
    }
    steps.push({t,i})
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(arr,3));
   g.setAttribute('color',new T.Float32BufferAttribute(col,3));
   // A new route only replaces the geometry. Reuse the two-sided
   // material so a fast stop change never deletes its pending links.
   const old=this.room.cde?.mesh;
   if(old){old.removeFromParent();old.geometry.dispose()}
   this.mesh=new T.Mesh(g,old?.material??new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.88,depthWrite:true,polygonOffset:true,polygonOffsetFactor:-1}));
   this.mesh.visible=false;this.mesh.name=this.approach?'巡航 · 步行接驳':'CDE · 沿路步行';this.steps=steps;
   world.add(this.mesh);this.room.cde=this
  }
  guide(p){
   const [off,t]=this.nearest(p);
   const feet=this.here(t),gap=Math.abs(p.y-feet.y-1.78);
   const left=off+this.length-t;
   this.progress=t;
   let next=this.edges.find(e=>e.b.label&&e.next>t+.246)||this.edges.at(-1);
   const seek=off>1.35?.264:Math.max(1.234,2.105-.48*off);
   const look=this.here(t+seek);
   let az=Math.atan2(look.x-p.x,p.z-look.z);
   let label=next.b.label,distance=Math.max(0,next.next-t);
   if(gap>1.64){label=this.libraryLink?'返回步行路线':this.stage==='office'?'返回 E4 七层':'回到 E4 四层';distance=0}
   else if(off>2.71){label=this.approach?'回到步道':'回到连廊';distance=off}
   else if(Math.abs(Motor.turn(yaw,az))>2.29&&left>2.01){label='转身继续';distance=0}
   this.hide=gap>1.52||off>18||left<1.33;
   let i=this.steps.findIndex(q=>q.t>t-.51);
   if(i<0)this.hide=true;
   else this.mesh.geometry.setDrawRange(this.steps[i].i,Math.min(13,this.steps.length-i)*24);
   this.draw();
   return {left:gap>1.64?left+gap:left,distance,label,az,to:this.goal}
  }
  draw(){
   this.mesh.visible=!this.hide&&Journey.objective?.course===this&&walking&&!tour&&!travel&&!mapOpen&&!Venues.seat&&!window.CampusLens?.active
  }
 }
 function start(stage='e3',resume=false){
  const r=Venues.engineering;
  if(!walking||D.k!=='nus'||!r)return;
  if(mapOpen)toggleMap();Venues.stand();closePanel();hideInfo();
  const a=new Trail(stage,r);
  if(resume&&a.nearest(camera.position)[0]>9.75){WalkIn.go(stage==='e5'?'e5drop':'cdetour');return}
  const p=a.goal;
  Journey.navigate(a.name,p.x,p.z,true);
  Object.assign(Journey.objective,{y:p.y+1.57,inside:'cde',course:a});
  Journey.lastArrival=null;Journey.updateRoute();drawMap();
  if(ScienceWalk.guide[stage])notice(ScienceWalk.guide[stage][1]);
  else if(SeaWalk.guide[stage])notice(SeaWalk.guide[stage][1]);
  else if(stage==='lawn')notice('面对立体字向左走　·　进 E4 大厅，乘电梯到 7 层');
  else if(stage==='lunch')notice('沿青色箭头　·　经 AS6 和 AS1，去 The Deck 吃午饭');
  else if(stage==='books')notice('沿青色箭头　·　出食堂，经 AS1 和 AS6 回中央图书馆');
  else if(stage==='library')notice('沿青色箭头步行　·　经 E5 过天桥，到中文图书馆');
  else if(stage!=='office')notice('沿青色箭头步行　·　到 E4 电梯后选 7 层')
 }
 function frame(){
  Venues.engineering?.cde?.draw()
 }
 // A drive finishes beside the E5 drop-off. Reuse the signed indoor
 // route starting at the steps, after the short walk round the car.
 function fromDrop(){
  const room=Venues.engineering;
  return path('e5').slice(1).map(([x,z,label])=>{
   const p=room.v(x,room.level(4),z);return [p.x,p.z,label]
  })
 }
 return {start,frame,fromDrop,approach:(holder,route)=>new Trail('walkup',holder,route)}
})();
