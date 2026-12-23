'use strict';
// User-drawn overflights. All coordinates are stored in local metric units.
const sketch={editing:false,pts:[],level:1,line:[],length:0,campus:''};
function sketchLength(L){return L<1000?Math.round(L)+' m':(L/1000).toFixed(2)+' km'}
function routeMapInit(){
 sketch.editing=false;sketch.campus=D.k;sketch.pts=[];sketch.level=1;
 try{
  const old=JSON.parse(localStorage.getItem('campusflight-path-'+D.k));
  if(old&&[0,1,2].includes(old.level)&&Array.isArray(old.pts)&&old.pts.length<=20&&
   old.pts.every(a=>Array.isArray(a)&&a.length===2&&a.every(n=>Number.isFinite(n)&&Math.abs(n)<D.r-60))){
   sketch.pts=old.pts;sketch.level=old.level
  }
 }catch{}
 updateSketch(false)
}
function drawRouteOn(c,w,h,x,z,s){
 if(sketch.campus!==D.k||!sketch.pts.length||!(mapOpen&&sketch.editing||travel?.route?.custom))return;
 const m=(u,v)=>[w*.5+(u-x)*s,h*.5+(v-z)*s];
 c.save();
 if(sketch.line.length>1){
  c.lineCap=c.lineJoin='round';c.beginPath();
  for(let i=0;i<sketch.line.length;i++){
   const p=m(...sketch.line[i]);
   if(i)c.lineTo(...p);else c.moveTo(...p)
  }
  c.strokeStyle='#10333c';c.lineWidth=mapOpen?5:3.7;c.stroke();
  c.strokeStyle='#6af6c6';c.lineWidth=mapOpen?2.9:1.8;c.stroke()
 }
 if(mapOpen)sketch.pts.forEach((a,i)=>{
  let [u,v]=m(...a);
  c.beginPath();c.arc(u,v,10.8,0,tau);c.fillStyle=i===sketch.pts.length-1?'#ffe2a7':'#7bffd6';c.fill();
  c.strokeStyle='#133239';c.lineWidth=2;c.stroke();
  c.fillStyle='#133239';c.font='bold 12px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,u,v+.5)
 });
 c.restore()
}
function updateSketch(save=true){
 const points=sketch.pts.map(([x,z])=>new V(x,0,z));
 const run=points.length>1?new T.CatmullRomCurve3(points,false,'centripetal'):null;
 const raw=run?run.getPoints((points.length-1)*96):points;
 const limit=D.r-61;
  sketch.line=[];
 for(let v of raw){
  const x=clamp(v.x,-limit,limit),z=clamp(v.z,-limit,limit),p=sketch.line.at(-1);
  if(!p||Math.hypot(p[0]-x,p[1]-z)>.16)sketch.line.push([x,z])
 }
 sketch.length=sketch.line.length>1?segments(sketch.line).length:0;
 $('planBar').classList.toggle('planning',sketch.editing);
 $('planButton').textContent=sketch.editing?'完成':'规划航线';
 $('planLevel').textContent=['低空','巡航','高空'][sketch.level];
 $('planUndo').disabled=!sketch.pts.length;
 $('takeOff').disabled=sketch.pts.length<2||sketch.length>8000;
 if(save)try{
  localStorage.setItem('campusflight-path-'+D.k,JSON.stringify({pts:sketch.pts,level:sketch.level}))
 }catch{}
}
function routeHint(){
 if(!sketch.pts.length)return '在地图上选起点，再选途经点';
 if(sketch.length>8000)return '航线超过 8 km，请撤回末点';
 return sketch.pts.length<2?'已选起点，再选至少一个点':sketch.pts.length+' 个点 · '+sketchLength(sketch.length)+' · 点击可续绘'
}
function pushPoint(x,z){
 if(sketch.pts.length>=20){notice('已达 20 个航点。可撤回末点或起飞');return}
 const p=sketch.pts.at(-1),limit=D.r-62;
 if(Math.max(Math.abs(x),Math.abs(z))>limit){notice('请在可飞行范围内选点');return}
 if(p&&Math.hypot(x-p[0],z-p[1])<10){notice('相邻航点请间隔 10 米以上');return}
 sketch.pts.push([Math.round(x*10)/10,Math.round(z*10)/10]);
 updateSketch();drawMap()
}
// Estimate the exterior clearance envelope at metre intervals. Reserve
// headroom for trees that stand near, rather than directly on, the path.
function plannedFlight(){
 if(sketch.pts.length<2||sketch.length>8000)return;
 const level=sketch.level,path=segments(sketch.line),n=Math.ceil(path.length/.88),unit=path.length/n;
 const trees=new Map(),span=22,key=(x,z)=>Math.floor(x/span)*2000+Math.floor(z/span);
 for(const [x,z,size,deck] of visibleTrees){
  const r=1.54+.052*size,top=(deck??height(x,z))+.142*size;
  for(let i=Math.floor((x-r)/span);i<=Math.floor((x+r)/span);i++)
   for(let j=Math.floor((z-r)/span);j<=Math.floor((z+r)/span);j++){
    const k=i*2000+j;
    if(!trees.has(k))trees.set(k,[]);
    trees.get(k).push([x,z,r*r,top])
   }
 }
 const positions=[],ys=new Float64Array(n+1),ground=[14,44,112][sketch.level];
 for(let j=0;j<=n;j++){
  const [x,z]=path.at(j*unit);
  positions.push([x,z]);
  let top=Math.max(solidHeight(x,z),solidHeight(x-1.32,z),solidHeight(x+1.32,z),solidHeight(x,z-1.32),solidHeight(x,z+1.32));
  for(let [u,v,r,hi] of trees.get(key(x,z))||[])if((u-x)**2+(v-z)**2<r)top=Math.max(top,hi);
  ys[j]=Math.max(top+[8.7,21,54][level],height(x,z)+ground)
 }
 // Limit vertical slope in both directions. A nonnegative smoothing margin
 // leaves the result above the clearance envelope after rounding a crest.
 const slope=unit*[.34,.255,.177][level];
 for(let j=1;j<=n;j++)ys[j]=Math.max(ys[j],ys[j-1]-slope);
 for(let j=n-1;j>=0;j--)ys[j]=Math.max(ys[j],ys[j+1]-slope);
 const heightAt=ys.map((y,i)=>{
  let sum=0;
  for(let q=-19;q<=19;q++)sum+=ys[clamp(i+q,0,n)];
  return sum/39+slope*9.75
 });
 const at=t=>{
  let q=clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(q)),k=q-i;
  const a=positions[i],b=positions[i+1];
  return new V(lerp(a[0],b[0],k),lerp(heightAt[i],heightAt[i+1],k),lerp(a[1],b[1],k))
 };
 // Unwrap the heading before smoothing so that north crossings and hairpins
 // cannot cause a full spin. A short look-ahead anticipates the next turn.
 let angle=new Float64Array(n+1);
 for(let j=0;j<=n;j++){
  let a=positions[Math.max(j-4,0)],b=positions[Math.min(j+12,n)];
  let v=Math.atan2(b[0]-a[0],a[1]-b[1]),last=j?angle[j-1]:v;
  angle[j]=last+Math.atan2(Math.sin(v-last),Math.cos(v-last))
 }
 let yawAt=angle.map((a,i)=>{
  let sum=0;
  for(let q=-21;q<=21;q++)sum+=angle[clamp(i+q,0,n)]*(22-Math.abs(q));
  return sum/484
 });
 const sample=t=>{
  const p=at(t),q=clamp(t,0,1)*n,j=Math.min(n-1,Math.floor(q));
  const yaw=lerp(yawAt[j],yawAt[j+1],q-j);
  const pitch=[-.233,-.43,-.68][level]+.48*Math.atan2(at(t+17/path.length).y-at(t-12/path.length).y,29);
  return {p,yaw,pitch}
 };
 return {name:'自选航线 · '+sketchLength(path.length),seconds:Math.max(5,Math.round(path.length/[19,30,48][sketch.level])),custom:true,sample}
}
function routeMapSetup(){
 $('planButton').onclick=()=>{
  sketch.editing=!sketch.editing;updateSketch(false);drawMap()
 };
 $('planLevel').onclick=()=>{sketch.level=(sketch.level+1)%3;updateSketch();drawMap()};
 $('planUndo').onclick=()=>{sketch.pts.pop();updateSketch();drawMap()};
 $('takeOff').onclick=()=>{
  const route=plannedFlight();if(!route)return;
  sketch.editing=false;updateSketch(false);beginFlyby(route)
 }
}
