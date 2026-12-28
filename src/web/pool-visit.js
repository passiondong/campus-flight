'use strict';
// Uses the same half-metre navigation lattice and weighted shortest-path solver
// as the library, with a single transfer between the stairs and the gallery.
function poolPlan(r){
 const width=177,depth=85,count=width*depth;
 const toId=(u,v,level)=>Math.round(u*2)+88+width*(42+Math.round(v*2))+level*count;
 const at=id=>[(id%width-88)*.5,(Math.floor(id%count/width)-42)*.5,Math.floor(id/count)];
 const free=new Uint8Array(count*2);
 const stair=(x,z)=>Math.abs(x+35.32)<1.49&&z>=4.27&&z<=12.59;
 const levelAt=(x,z,f)=>f?4.89:stair(x,z)?.42+4.47*(z-4.27)/8.32:.42;
 const grid=(x,y,z)=>{
  const l=y>3.29&&!stair(x,z)?1:0;
  return [clamp(x,-42.5,l?-19:42.5),clamp(z,l?-14.5:-19,l?14.5:19),l]
 };
 for(let i=0;i<free.length;i++){
  const [x,z,l]=at(i);
  if(Math.abs(x)>42.5||Math.abs(z)>19)continue;
  if(l&&(x>-19||Math.abs(z)>14.5||stair(x,z)))continue;
  if(!l&&x< -18.5&&Math.abs(z)>4.03&&!stair(x,z))continue;
  if(!l&&x> -13.7&&x<38.3&&Math.abs(z)<12.97)continue;
  if(!l&&Math.abs(Math.abs(z)-13.13)<.711&&[-7,17,32].some(p=>Math.abs(p-x)<.78))continue;
  free[i]=1
 }
 const avoid=(x,z,w,d,y,h,pad=.34)=>{
  for(let i=Math.ceil((x-w*.5-pad)*2);i<=Math.floor((x+w*.5+pad)*2);i++)
   for(let j=Math.ceil((z-d*.5-pad)*2);j<=Math.floor((z+d*.5+pad)*2);j++){
    if(Math.abs(i)>86||Math.abs(j)>40)continue;
    for(let l=0;l<=1;l++){
     const f=levelAt(i*.5,j*.5,l);
     if(f+.12<y+h&&f+1.86>y)free[toId(i*.5,j*.5,l)]=0
    }
   }
 };
 for(const [x,z,w,d,y,h] of r.collision)avoid(x,z,w,d,y,h);
 for(const npc of r.npc){
  const {x,y,z}=Venues.local(r.site,npc);avoid(x,z,.62,.62,y,1.77,.423)
 }
 const links=new Map();
 for(let x=-36;x<=-34.5;x+=.5){
  const u=toId(x,12.5,0),v=toId(x,13,1);
  if(free[u]&&free[v]){links.set(u,v);links.set(v,u)}
 }
 const graph=new Array(free.length);
 for(let id=0;id<free.length;id++){
  if(!free[id])continue;
  const neighbors=graph[id]=[],g=levelAt(...at(id));
  for(const k of [1,-1,width,-width,width+1,width-1,-width+1,-width-1]){
   const n=id+k;if(!free[n])continue;
   if(Math.abs(k)!==1&&Math.abs(k)!==width){
    const side=k>0?width:-width;
    if(!free[id+side]||!free[n-side])continue
   }
   if(Math.abs(g-levelAt(...at(n)))>.36)continue;
   neighbors.push(n)
  }
  if(links.has(id))neighbors.push(links.get(id))
 }
 return {toId,free,graph,width,depth,at,levelAt,count,grid}
}
Object.assign(Aquatics,{
 points:{
  lane:['第五泳道',-14.82,.42,-1.25,'出发台后按 X 开始计时'],
  coach:['程教练',-11.35,.42,15.947,'南侧池边，按 X 交谈'],
  gallery:['二楼看台',-20.3,4.89,.47,'沿大厅楼梯上楼'],
  gym:['健身区',-24.16,4.89,-7.526,'二楼北侧'],
  class:['训练教室',-23.5,4.89,8.49,'二楼南侧'],
  lobby:['服务台',-34.58,.42,-.59,'一楼西门大厅'],
  south:['南门',natSouth,.42,18.85,'通往馆前步道'],
  west:['西门',-42.13,.42,0,'通往西侧广场'],
  east:['东门',42.06,.42,14.5,'通往东门环岛']
 },
 info(){
  closePanel();openPanel('poolVisit','九龙湖游泳馆');
  const line=document.createElement('p');
  line.textContent='第五道 50 米计时'+(this.best?'　·　个人最佳 '+this.time(this.best):'　·　W 划水，Shift 冲刺');
  panel.append(line);
  for(const [id,[name,x,y,z,caption]] of Object.entries(this.points))
   button(panel,name,()=>this.guide(id),'row',caption)
 },
 guide(id){
  if(this.active)this.finish(false,true);
  const r=Venues.pool;if(!r||!this.points[id])return;
  const [name,x,y,z]=this.points[id],p=r.v(x,y,z);
  Journey.navigate(name,p.x,p.z,true);
  const o=Journey.objective;
  o.inside=id;o.y=p.y;
  r.plan??=poolPlan(r);
  o.course=new LibraryRoute(r,x,y,z);
  Journey.updateRoute();drawMap();notice(name+'　·　沿绿色圆点步行')
 },
 floorMap(c,w,h){
  const r=Venues.pool,p=Venues.local(r.site,camera.position);
  const level=p.y>4.94?1:0,s=w/(level?33.4:54.2);
  c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-p.x,-p.z);
  c.fillStyle='#eeeddd';c.fillRect(-43.05,level?-15.18:-19.79,level?24.57:86.1,level?30.36:39.58);
  for(const [x,z,a,b,y,ht] of r.collision){
   const ground=r.floors[level];if(ground+1.84<y||ground+.1>y+ht)continue;
   c.fillStyle=ht>1.94?'#718586':ht>1.6?'#277e7e':'#bd986d';c.fillRect(x-a/2,z-b/2,a,b)
  }
  c.fillStyle='#fff';c.fillRect(-36.78,4.28,2.94,8.32);c.fillStyle='#85a59e';
  for(let i=4.31;i<12.58;i+=.73)c.fillRect(-36.78,i,2.94,.314);
  if(!level){
   c.fillStyle='#75bbc7';c.fillRect(-12.7,-12.5,50,25);
   c.fillStyle='#348a94';c.fillRect(-12.7,-2.5,50,2.5);
   c.fillStyle='#d4f3ea';for(let i=0;i<=10;i++)c.fillRect(-12.7,-12.62+i*2.5,50,.24);
   for(const a of this.racers){
    c.fillStyle='#166076';c.beginPath();c.arc(a.x,a.z,.481,0,tau);c.fill()
   }
  }
  const pts=Journey.objective?.course?.path;
  if(pts?.length)road(c,pts.map(q=>{const a=Venues.local(r.site,q);return [a.x,a.z]}),.76,'#009c85');
  for(const [id,[nm,x,y,z]] of Object.entries(this.points)){
   if(Math.abs(y-r.floors[level])>.33)continue;
   c.fillStyle='#12464e';c.beginPath();c.arc(x,z,1.267,0,tau);c.fill();
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 1.592px sans-serif';c.fillText(({lane:'5',coach:'教',gallery:'座',class:'课',gym:'健',lobby:'i'})[id]||nm[0],x,z+.55)
  }
  c.restore();
  c.save();c.translate(w/2,h/2);c.rotate(yaw-r.site.angle);
  poly(c,[[[0,-13],[9,10],[0,6],[-9,10]]],'#01e8c2','#153945',2);
  c.restore();$('scale').textContent='游泳馆  '+(level+1)+'F  ·  N 导览'
 }
});
