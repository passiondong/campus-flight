'use strict';
function eastClear(x,z){
 if(D.k!=='xdu'||x<391||x>637)return false;
 const u=.8867*(x-136.2)+.4627*(z+169.8),v=.8867*(z+169.8)-.4627*(x-136.2);
 return u>399&&u<557&&Math.abs(v-74)<60
}
function forecourtLawns(){
 return D.areas.filter(([t,ps,,,n,a])=>t==='grass'&&a<=1500&&eastClear(...ps[0][0]))
}
function eastPaving(c){
 c.save();c.translate(136.2,-169.8);c.rotate(xduAxis);
 c.fillStyle='#e1d6c9';c.fillRect(409,9,122,131);
 for(let i=0;i<=30;i++)road(c,[[409+i*4,13],[409+i*4,134]],i%4?.16:.67,'#bfb8a8');
 for(let i=0;i<=30;i++)road(c,[[411,14+i*4],[529,14+i*4]],i%4?.16:.56,'#b4ad9f');
 const cx=487,cz=73.7;
 for(let [r,t] of [[29,'#ae9382'],[27.97,'#d0ac94'],[23,'#e5dbca'],[21.5,'#cbbda8'],[20.1,'#e6dece']]){
  c.fillStyle=t;c.beginPath();c.arc(cx,cz,r,0,tau);c.fill()
 }
 for(let i=0;i<48;i++){
  let a=tau*i/48,x=Math.cos(a),z=Math.sin(a);
  road(c,[[cx+9*x,cz+9*z],[cx+28.9*x,cz+28.9*z]],.19,'#a79485')
 }
 for(let z of [32.8,123.8])road(c,[[424,z],[531,z]],.76,'#948e86');
 c.restore();
 for(let [,ps] of forecourtLawns())poly(c,ps,'#7d904e','#b0a99b',.8)
}
function eastEntry(site,office,x,z){
 const s=new Site(site.b,site.i,site.walls,site.tops,site.f,xduAxis-PI/2);
 [s.x,s.z]=site.pt(x,z);
 let level=height(s.x,s.z)-s.base+.46;
 deckSlab(s,0,2.91,17.36,6.18,level,.92,0xb3aca0);
 s.stairs(0,6.15,17.3,level,3,.44);
 lobby(s,0,.15,level,12.84,6,0x8b9396,0x35515c,4.24-level);
 s.box(0,4.63,3.79,19.46,.47,7.71,0x4d5b64);
 for(let i=-5;i<=5;i++)s.box(i*1.86,4.93,3.74,.08,.2,7.92,0x8b9598);
 for(let i of [-1,1]){
  s.post(i*8.39,2.07,5.78,.29,5.12,0x726c63);
  s.box(i*8.39,4.3,5.81,.58,.25,3.81,0x8f8c81);
  planter(s,i*8.06,level,2.44,1.01,4.21,.49,0xbfb5a7,0x5b793c,24)
 }
 s.box(0,5.51,7.63,10.34,1.66,.28,0x514f49);
 s.sign(office?'行政楼':'G 楼',0,5.53,7.81,9.37,1.56)
}
function eastBeds(s){
 const hedge=[];
 const shrub=(x,z,center)=>{
  let g=height(x,z),c=pick(center?[0x917338,0xbb5b3c,0x8d5430,0x78582b,0x658136,0x963734]:[0x617735,0x7b8938,0x73994a,0x588043]);
  hedge.push([x,g+.37,z,.57+rand()*.1,.29+rand()*.105,.56+rand()*.12,c,rand()*tau])
 };
 for(let [,p,,,n,area] of forecourtLawns()){
  let ps=p[0],centroid=ps.reduce(([u,v],[x,z])=>[u+x/ps.length,v+z/ps.length],[0,0]);
  let [x,z]=centroid;
  let v=.8867*(z+169.8)-.4627*(x-136.2);
  const center=v>67&&v<79;
  if(center&&ps.some(([X,Z])=>{const u=(X-136.2)*.8867+(Z+169.8)*.4627;return u>467&&u<509}))continue;
  if(!center&&area>145){
   planted.push([x,z,82,3]);
   if(area>380)planted.push([x+3.7,z-6.3,66,3])
  }
  if(!center&&area<143)continue;
  // Low red-tip hedges follow the planting outlines in the map.
  if(center){
   const us=ps.map(([x,z])=>(x-136.2)*.8867+(z+169.8)*.4627);
   const vs=ps.map(([x,z])=>-(x-136.2)*.4627+(z+169.8)*.8867);
   for(let x=Math.min(...us)+.58;x<Math.max(...us)-.25;x+=.86)for(let z=Math.min(...vs)+.55;z<Math.max(...vs)-.28;z+=.78){
    shrub(...arterial(x+.21*rand(),z+.24*rand()),true)
   }
  }
  let col=0x59452e;
  const trimmed=ps.map(([x,z])=>[x,height(x,z)+.39,z]);
  if(center)for(let [a,b,c] of T.ShapeUtils.triangulateShape(ps.map(t=>new T.Vector2(...t)),[])){
   s.tops.tri(trimmed[c],trimmed[b],trimmed[a],col,undefined,s.i)
  }
  for(let j=0;j<ps.length;j++){
   let [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length],len=Math.hypot(x-u,z-v);
   let y=height(x,z),Y=height(u,v);
   if(center)s.tops.quad([x,y-.18,z],[u,Y-.18,v],[u,Y+.39,v],[x,y+.39,z],0x516439,1,1,s.i);
   const count=Math.ceil(len/.82);
   for(let i=0;i<count;i++){
    let f=(i+.5)/count,h=lerp(y,Y,f),X=lerp(x,u,f),Z=lerp(z,v,f);
    shrub(X,Z,center)
   }
  }
 }
 const mat=new T.MeshLambertMaterial({vertexColors:true});
 const detail=canopyMesh(20,68);
 tileRows(hedge,clusterGeometry([[0,0,0,1.18,1.06,1.09,1]]),mat,{max:635,cast:false,detail});
 treeParts.push({material:mat},{material:detail.mat});
 for(let side of [-1,1])for(let i=0;i<=12;i++){
  let z=74.6+side*(13.9+1.93*i),x=506.93;
  let g=height(...s.pt(x,z))-s.base;
  s.band(x,z,.262,.155,g-.09,g+.68,0x94908b,8);
  s.post(x,g+.62,z,.18,.117,0xf0bd4e);
  s.post(x,g+.701,z,.169,.073,0x777674)
 }
}
// Both long wings flank the eastern approach. All measurements use D as the local origin.
function eastCourt(s,office){
 s.x=136.2;s.z=-169.8;
 const side=office?1:-1,top=office?34:31,m=office?413.1:415.3;
 const v=d=>72.9+side*d;
 const grey=0xb9c1c3,glassTint=0xe1eef1,sand=0xe8bd92,trim=0xcfb79b;
 const z1=office?88.96:55.73,z2=office?152.56:-5.72,full=Math.abs(z2-z1);
 let center=(z1+z2)/2;
 // The taller glass bar sits across a stone plinth, cantilevered beside the drop-off.
 const x=m+.65,l=office?9.15:10.31;
 s.block(x,center,l*2,full,top-14.01,13.64,3,glassTint,0x97a6ad,2);
 for(let j of [-1,1]){
  let z=v(16.9+full*(j===1?.846:.154));
  s.block(x,z,l*2,full*.31,-2.45,top-11.38,4,glassTint,xTin,2);
  s.box(x,top*.499,z+j*side*full*.156,l*2+.32,top,.52,sand);
  s.box(x+l+.11,top*.492,z+j*side*(full*.152-.27),.48,top,.84,iron)
 }
 s.block(x-2.81,center,l*2-5.5,full*.39,-1.89,top-11.41,4,0xefd2a6,sand,8);
 // One-deep projecting mullions and alternating copper spandrels on the entry face.
 const bays=18,w=full/bays;
 const skin=new Batch(),bar=(u,y,z,dx,dy,dz,t)=>s.f.box(...s.v(u,y,z),dx,dy,dz,t,-s.angle);
 // Bronze reveals, stone-lined piers and the blue, reflective curtain
 // are recessed at different depths on the two frames facing the gate.
 for(let i=0;i<bays;i++){
  let z=z1+side*w*i,v=z+side*w,bottom=i<5||i>=13?.371:top-13.72;
  const bx=x+l+.183;
  for(let j=0;j<7;j++){
   const a=top-(top-.36)*(j+1)/7;
   if(a<bottom-.193)continue;
   const y=Math.max(a+.115,bottom+.046),upper=top-(top-.36)*j/7-.164;
   skin.quad(s.v(bx,y,z+.078*side),s.v(bx,y,v-.084*side),s.v(bx,upper,v-.084*side),s.v(bx,upper,z+.078*side),[0x8eb5c1,0x98bfcc,0x85a8b8][(i*3+j+i%2)%3]);
   bar(bx+.102,upper-.991,(z+v)/2,.172,.111,w-.105,0x3b525c);
   if(j>=3)bar(bx+.163,(upper+y)/2,z+side*w*.687,.213,upper-y-.082,.555,0xb69278)
  }
  bar(bx+.171,(top+bottom)/2,z+side*w*.753,.165,top-bottom,.045,0x533f37)
 }
 glassPanelMesh(skin,office?'行政楼 · 铜色竖梃':'G 楼 · 铜色竖梃',.343);
 for(let i=0;i<=bays;i++){
  let z=z1+side*w*i,edge=i<=5||i>=13,y=edge?.18:top-14;
  s.box(x+l+.11,(top+y)*.5,z,.29,top-y,.21,0x3c4f57);
  if(i<bays){
   z+=side*w*.53;
   s.box(x+l+.22,(top+y)*.5,z,.44,top-y,.16,0x566770);
   for(let k=0;k<3;k++)s.box(x+l+.41,top-2.2-4.46*k,z+side*.55,.24,3.66,.63,0xb29473)
  }
 }
 for(let i=0;i<=7;i++){
  let y=top-i*(top-.36)/7;
  if(i<=3)s.box(x+l+.22,y,center,.77,.45,full+.42,0x34474e);
  else for(let j of [.151,.849])s.box(x+l+.22,y,z1+side*j*full,.77,.42,full*.308,0x36474e)
 }
 for(let j=0;j<8;j++)s.box(x,top+.04,z1+side*(j+.5)*full/8,18.34,.31,.33,trim);
 eastEntry(s,office,x+l-5.5,center);
 if(office){eastBeds(s);eastStones(s)}
 s.box(x,top+.41,center,11.87,.61,full*.62,0xb3c5c8);
 s.box(x,top+.77,center,8.65,.12,full*.56,0x72909f);
 for(let z of [v(36),v(53)])s.box(x+l-2.5,(top-14)*.5,z,.97,top-14,1.06,xSand);
 const y=top-14.04;
 s.box(x+5.38,y,center,11.75,.41,full*.41,xLime);
 s.box(x+l*.43,4.32,center,3.77,.46,full*.31,xLime);
 const fullH=office?15.21:14.84;
 let wingCenter=office?154.6:-1.32;
 s.block(460,wingCenter,72.61,office?36.5:29.77,-2.23,fullH+2.23,3,0xdfe8e7,0xb6b5aa,2);
 for(let j of [-1,1]){
  let z=wingCenter+(office?18.72:15.36)*j;
  for(let k=0;k<16;k++)s.box(460,.88+.91*k,z,73.08,.43,1.21,grey);
  for(let k=0;k<13;k++)s.box(425.21+k*5.79,7.59,z,.26,15.18,1.47,0x758287)
 }
 for(let i=0;i<16;i++)s.box(496.87,.86+i*.91,wingCenter,1.28,.47,office?37.4:30.98,grey);
 s.box(497.64,7.45,wingCenter+side*12.57,1.34,15.1,5.64,trim);
 s.box(460,15.48,wingCenter,73.79,.56,office?38.04:32,pearl);
 for(let i=0;i<5;i++){
  let x=432.6+i*13.5;
  s.box(x,16.16,wingCenter,11.63,1.23,4.2,0xa3b2b4);
  s.box(x,16.91,wingCenter,10.94,.19,3.68,0x698690)
 }
 const west=office?350.73:277.71,east=m-8.32,D=east-west,u=(west+east)/2;
 const depth=office?34.12:28.55;
 let opening=office?0:6.64;
 s.block(u,wingCenter,D,depth,opening||-2.26,22.11-(opening||-2.26),office?5:4,xSand,0xb8af9b,0);
 if(!office)s.block((west+394.8)*.5,wingCenter,394.8-west,depth,-1.75,8.39,2,xSand,grey,0);
 for(let j of [-1,1]){
  for(let i=1;i<=5;i++){
   let y=4.4*i;if(y<opening)continue;
   s.box(u,y,wingCenter+j*depth/2,D,.62,.96,xSand)
  }
  for(let z0=west+2;z0<east;z0+=6.14){
   let low=office||z0<394?0:opening;
   s.box(z0,(22+low)/2,wingCenter+j*depth/2,.69,22-low,.86,sand)
  }
 }
 if(office){
  s.block(380,160,43,29,19.78,7.18,2,glassTint,0xc5b9ab,2);
  s.box(382,26.9,160,42,.56,31.72,pearl);
  s.sign('办公楼',382,19.42,172.39,11.92,3.11,'#6f362e')
 }else{
  for(let i=0;i<3;i++)stairScreens(s,296.7+i*34.82,-16.6,9.61,19.65);
  s.block(335,0,105.81,7.81,21.9,2.17,1,0xcbdde0,xTin,2);
  for(let a of [298,349])bridgeBay(s,a,12.28,44.57,7.12);
  s.sign('G 楼',285.5,18.1,13.7,4.6,2.65,'#562f22')
 }
}

