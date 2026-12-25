'use strict';
// Keep the walk graph in metres. The court and the two elevated entries are a
// single continuous layer, including each individual stair tread.
function arenaPlan(r){
 const width=181,depth=85,count=width*depth;
 const toId=(u,v)=>Math.round(u*2)+90+width*(42+Math.round(v*2));
 const at=id=>[(id%width-90)*.5,(Math.floor(id/width)-42)*.5,0];
 const free=new Uint8Array(count);
 const grid=(x,y,z)=>[clamp(x,-43,43),clamp(z,-19,19),0];
 const levelAt=(x,z)=>r.floorY+.165*clamp(1+Math.floor((Math.abs(x)-13.42)/(13.16/38)),0,38);
 for(let id=0;id<free.length;id++){
  const [x,z]=at(id);
  if(Math.abs(x)>43||Math.abs(z)>19)continue;
  if(Math.abs(x)>13&&Math.abs(z)>1.5)continue;
  free[id]=1
 }
 const avoid=(x,z,w,d)=>{
  for(let i=Math.max(-87,Math.ceil((x-w*.5-.379)*2));i<=Math.min(87,Math.floor((x+w*.5+.379)*2));i++)
   for(let j=Math.max(-39,Math.ceil((z-d*.5-.379)*2));j<=Math.min(39,Math.floor((z+d*.5+.379)*2));j++)
    free[toId(i*.5,j*.5)]=0
 };
 for(const [x,z,w,d] of r.collision)avoid(x,z,w,d);
 for(const p of r.npc){
  const l=Venues.local(r.site,p);avoid(l.x,l.z,.76,.76)
 }
 const graph=new Array(count);
 for(let i=0;i<count;i++){
  if(!free[i])continue;
  const list=graph[i]=[];
  for(let d of [1,-1,width,-width,width-1,width+1,-width-1,-width+1]){
   const b=i+d;if(!free[b])continue;
   if(Math.abs(d)!==1&&Math.abs(d)!==width){
    const j=d>0?width:-width;
    if(!free[i+j]||!free[b-j])continue
   }
   list.push(b)
  }
 }
 return {toId,free,graph,width,depth,at,levelAt,count,grid}
}
Object.assign(Hoops,{
 points:{
  throws:['罚球线',0,.28,-7.861,'按 X 进入十球训练'],
  tang:['唐老师',7.687,.28,5.194,'球场东侧的篮球教练'],
  side:['场边座席',11.052,.28,-8.362,'在第一排旁边按 X 入座'],
  middle:['中圈',0,.28,0,'主场地中央 · SEU'],
  wing:['阿翔',35.63,6.55,.189,'主馆东侧通道'],
  east:['体育馆东门',42.07,6.55,0,'通往东门环岛'],
  west:['体育馆西门',-42.07,6.55,0,'通往校区中心']
 },
 info(){
  closePanel();openPanel('courtVisit','九龙湖体育馆');
  const p=document.createElement('p');
  p.textContent='十球训练　·　五个位置各投两球　·　个人最佳 '+this.bestScore()+' / 10';
  panel.append(p);
  button(panel,'进入十球训练',()=>this.begin(),'row streetActive','空格蓄力，C 换视角，R 慢动作回放');
  for(const [id,[name,x,y,z,caption]] of Object.entries(this.points))
   button(panel,name,()=>this.guide(id),'row',caption)
 },
 guide(id){
  const r=Venues.arena;if(!r||!this.points[id])return;
  const [name,x,y,z]=this.points[id],p=r.v(x,y,z);
  Journey.navigate(name,p.x,p.z,true);
  const o=Journey.objective;
  o.inside=id;o.y=p.y;
  r.plan??=arenaPlan(r);o.course=new LibraryRoute(r,x,y,z);
  Journey.updateRoute();drawMap();notice(name+'　·　沿绿色圆点步行')
 },
 floorMap(c,w,h){
  const r=Venues.arena,p=Venues.local(r.site,camera.position);
  const scale=w/(Math.abs(p.x)>20?52.2:48.1);
  c.save();c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-p.x,-p.z);
  c.fillStyle='#456579';c.beginPath();c.ellipse(0,-1.3,43.1,38.067,0,0,tau);c.fill();
  c.fillStyle='#e6d7b4';c.fillRect(-13.5,-19.61,27,39.22);
  for(let i of [-1,1]){
   c.fillStyle='#dbdfcc';c.fillRect(i*13.41,-2.22,i*29.89,4.44);
   c.fillStyle='#7b958e';
   for(let j=0;j<13;j++)c.fillRect(i*(13.61+1.038*j),-2.218,i*.48,4.436);
   c.fillStyle='#397188';c.fillRect(-2.441,i*8.188,4.881,i*5.825);
   c.fillStyle='#db8729';c.beginPath();c.arc(0,i*12.425,.649,0,tau);c.fill()
  }
  c.strokeStyle='#fff';c.lineWidth=.251;c.strokeRect(-7.5,-14,15,28);
  c.beginPath();c.arc(0,0,1.8,0,tau);c.moveTo(-7.5,0);c.lineTo(7.5,0);c.stroke();
  const pts=Journey.objective?.course?.path;
  if(pts?.length)road(c,pts.map(q=>{const a=Venues.local(r.site,q);return [a.x,a.z]}),.814,'#009476');
  for(const [id,[nm,x,y,z]] of Object.entries(this.points)){
   if(id==='middle')continue;
   c.fillStyle='#193e51';c.beginPath();c.arc(x,z,1.551,0,tau);c.fill();
   c.fillStyle='#fff';c.textAlign='center';c.font='bold 1.976px sans-serif';c.fillText(({throws:'投',tang:'教',side:'座',east:'东',west:'西',wing:'翔'})[id]||nm[0],x,z+.716)
  }
  c.restore();c.save();c.translate(w/2,h/2);c.rotate(yaw-r.site.angle);
  poly(c,[[[0,-13],[9,10],[0,6],[-9,10]]],'#01e8c2','#153945',2);
  c.restore();$('scale').textContent='体育馆  ·  N 导览'
 }
});
