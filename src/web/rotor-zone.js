'use strict';
// Game-only temporary landing stages on measured open areas. Keep them
// out of the campus data export and the building / mapping layers.
class RotorZone{
 static sites={
  seu:[828.65,358.6,-1.284,'东南田径场'],
  nus:[316.45,-78.05,-1.712,'肯特岗田径场'],
  xdu:[-558.25,-234.85,1.53,'西侧田径场'],
  ntu:[635.6,-93.35,-1.768,'校园运动场']
 };
 static routes={
  seu:[[512,179],[182,-44],[-66,-201],[-489,-283],[-689,33],[-453,282],[-107,487],[348,503],[601,297]],
  nus:[[157,-243],[-190,-278],[-381,-515],[-512,-774],[-721,-441],[-568,-89],[-278,113],[-59,305],[257,219],[555,155]],
  xdu:[[-341,-259],[-15,-319],[216,-269],[402,-67],[314,246],[138,484],[-55,347],[-331,94]],
  ntu:[[327,-26],[57,47],[-261,149],[-346,456],[-201,622],[86,737],[232,505],[331,252]]
 };
 constructor(){
  const [x,z,h,name]=RotorZone.sites[D.k];
  let y=height(x,z);
  for(let i=0;i<72;i++){
   const a=i*tau/72;
   y=Math.max(y,height(x+Math.cos(a)*11,z+Math.sin(a)*11))
  }
  this.home={x,z,y:y+.155,h,name};
  this.treeCells=new Map();this.cells=new Map();
  this.high=35;this.maxTerrain=-100;
  for(const value of D.ht)this.maxTerrain=Math.max(this.maxTerrain,value/10);
  for(const t of visibleTrees){
   const [x,z,size,deck,type,w]=t;
   const a={x,z,r:(t[8]??w)+.836,h:(deck??height(x,z))+(t[7]??(type===2?13.9:tropic?12.6:10.6)*size/100)};
   const key=this.stem(x,z),list=this.treeCells.get(key)||[];
   list.push(a);this.treeCells.set(key,list);
   this.high=Math.max(this.high,a.h+6)
  }
  for(let b of D.b)this.high=Math.max(this.high,b.y+17);
  this.tour=RotorZone.routes[D.k].map(([x,z],i,all)=>{
   const [a,b]=all[(i+1)%all.length];return {x,z,h:Math.atan2(a-x,z-b)}
  });
  this.limit=this.limit.bind(this)
 }
 stem(x,z){return Math.floor(x/24)*4096+Math.floor(z/24)}
 deck(x,z,ground){
  const d=Math.hypot(x-this.home.x,z-this.home.z);
  if(d>=13.41)return ground;
  return lerp(this.home.y,ground,clamp((d-10.27)/3.14,0,1))
 }
 ground(x,z){return this.deck(x,z,height(x,z))}
 // Thin surface cells are cached as the flight moves. The wide disk
 // safety footprint tests a neighbourhood instead of the aircraft centre.
 column(i,j){
  const id=i*4096+j;
  let e=this.cells.get(id);
  if(e!==undefined)return e;
  const x=i*2,z=j*2,g=height(x,z),deck=this.deck(x,z,g);
  let obstacle=solidHeight(x,z),ground=Math.max(g,deck),water=false,street=false;
  const cell=surfaceCells.get(cellAt(x,z));
  if(cell){
   water=cell.water.some(w=>inside(x,z,w));
   for(const a of cell.paths){
    if(a.r<1.93)continue;
    const dx=x-a.x,dz=z-a.z,t=clamp(dx*a.c+dz*a.s,0,a.l);
    if((dx-t*a.c)**2+(dz-t*a.s)**2<(a.r+1.035)**2){
     street=true;
     if(a.raised)obstacle=Math.max(obstacle,g+(a.viaduct?WirelessValley.lift(a.t+t,a.length,a.viaduct):roadLift(a.t+t,a.length,a.lake)));
     break
    }
   }
  }
  const k=this.stem(x,z);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   const trees=this.treeCells.get(k+a*4096+b);
   if(trees)for(const t of trees){
    if((x-t.x)**2+(z-t.z)**2<t.r*t.r)obstacle=Math.max(obstacle,t.h)
   }
  }
  // A dynamic keep-out buffer protects the parked car, but the actual
  // starter pad is always a usable contact surface.
  if(obstacle<ground+.376)obstacle=-100;
  e={obstacle,ground,water,street};
  if(this.cells.size>=44000)this.cells.clear();
  this.cells.set(id,e);return e
 }
 limit(x,z,h){
  const max=D.r-63;
  const dist=Math.hypot(x-this.home.x,z-this.home.z);
  if(dist<1.014)return {floor:this.home.y,land:true,limit:this.home.y,wet:false,pad:true};
  const sn=Math.sin(h),cs=Math.cos(h);
  const ground=this.ground(x,z);
  const limit0=Math.max(Math.abs(x),Math.abs(z))>max?2000:-1e3;
  let land=true,wet=false,highest=-1e3,lowest=1e3,obstacle=limit0;
  const ix=Math.round(x*.5),iz=Math.round(z*.5);
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   if(i*i+j*j>18)continue;
   const m=this.column(ix+i,iz+j);
   if(m.obstacle>obstacle)obstacle=m.obstacle;
   if(i*i+j*j<10){
    if(m.water)wet=true;if(m.street)land=false;
    highest=Math.max(highest,m.ground);lowest=Math.min(lowest,m.ground)
   }
  }
  // Protect the tail rotor and back wheel on steep slopes.
  const a=x-sn*9.238,b=z+cs*9.238;
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const m=this.column(Math.round(a*.5)+i,Math.round(b*.5)+j);
   obstacle=Math.max(obstacle,m.obstacle);
   if(m.water||m.street)land=false
  }
  const tail=this.ground(a,b);
  const left=this.ground(x+sn*1.045-cs*1.219,z-cs*1.045-sn*1.219);
  const right=this.ground(x+sn*1.045+cs*1.219,z-cs*1.045+sn*1.219);
  const floor=Math.max(ground,tail,left,right);
  if(Journey.car&&Math.hypot(x-Journey.car.x,z-Journey.car.z)<9)land=false;
  if(highest-lowest>.568||floor-Math.min(left,right,tail)>.253||obstacle>=floor-.065||wet)land=false;
  const top=land?floor:Math.max(floor+2.31,highest+.681,obstacle+1.59);
  return {floor,land,limit:top,wet,pad:dist<2.51}
 }
 // Prepare a cruise segment with a vertical margin over its footprint.
 altitude(from,to){
  const dx=to.x-from.x,dz=to.z-from.z;
  const n=dx*dx+dz*dz;
  let roof=Math.max(this.maxTerrain+25,this.home.y+51,D.k==='xdu'?92:55);
  if(n>1)for(let b of D.b){
   const u=b.x-from.x,v=b.z-from.z;
   const t=clamp((u*dx+v*dz)/n,0,1);
   if((u-dx*t)**2+(v-dz*t)**2<185**2)roof=Math.max(roof,b.y+23)
  }
  return Math.ceil(roof)
 }
 map(c,plane){
  const {x,z,h}=plane,k=.334;
  c.save();c.rotate(-h);
  if(mapImg){
   const u=mapImg.width/(2*D.r),r=1006;
   c.globalAlpha=.736;c.drawImage(mapImg,(x+D.r-r)*u,(z+D.r-r)*u,r*u*2,r*u*2,-r*k,-r*k,r*k*2,r*k*2);
   c.globalAlpha=1
  }
  const {x:a,z:b}=this.home;
  const u=(a-x)*k,v=(b-z)*k;
  c.lineWidth=4;c.strokeStyle='#ffdc7e';c.setLineDash([10,9]);
  c.beginPath();c.moveTo(0,0);c.lineTo(u,v);c.stroke();c.setLineDash([]);
  c.translate(u,v);c.rotate(h);c.beginPath();c.arc(0,0,22,0,tau);c.fillStyle='#173127';c.fill();c.stroke();
  c.fillStyle='#ffdf8b';c.font='bold 28px Arial';c.fillText('H',0,1);c.restore()
 }
}
