'use strict';
function parkFurniture(f){
 const groups=D.gardens;if(!groups)return;
 for(let [x,z,a] of groups.benches){
  const s=new Site({x,z,y:height(x,z),h:0},-1,null,null,f,a);
  const timber=pick([0x955638,0xa37250,0xb7865c,0x754731]),frame=0x3a4848;
  for(let q of [-1,1]){
   s.box(q*.77,.134,0,.096,.68,.48,frame);
   s.box(q*.77,.66,-.227,.08,.53,.069,frame);
   s.box(q*.77,.6,0,.08,.078,.51,frame)
  }
  for(let j=0;j<4;j++)s.box(0,.44,-.2+j*.127,1.98,.061,.11,timber);
  for(let j=0;j<3;j++)s.box(0,.61+j*.117,-.201,1.98,.108,.06,timber)
 }
 const shrubs=[];
 for(let [x,z,angle,size] of groups.bush){
  let green=pick([0x5f8544,0x83953e,0x85994b,0x5d8e46,0x476c3b,0x788933]),scale=size*.01;
  for(let i=0;i<4;i++){
   let u=x+Math.cos(angle)*(i-1.5)*.75+(rand()-.5)*.72,v=z+Math.sin(angle)*(i-1.5)*.75+(rand()-.5)*.72;
   let h=scale*(.56+rand()*.45);
   shrubs.push([u,height(u,v)+h*.51,v,.97*scale,h,.79*scale,i===1&&rand()<.07?0xd7846b:green,rand()*tau])
  }
 }
 if(shrubs.length){
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  const detail=canopyMesh(23,71);
  treeParts.push({material:detail.mat});
  tileRows(shrubs,clusterGeometry([[-.29,-.02,.18,.79,.77,.73,.95],[.34,.05,-.1,.8,.9,.91,1.09]]),mat,{max:565,cast:false,detail});
  treeParts.push({material:mat})
 }
 const stones=groups.rocks.map(([x,z,a,r])=>[x,height(x,z)+.059,z,.0074*r,.00432*r,.00582*r,0xb4aca0,a]);
 rockBorder(stones)
}
function manualPlantingClear(){
 // A small index is faster than querying every path on every tree when changing campuses.
 const cell=30,net=new Map();
 for(let [mode,w,p] of D.roads){
  if(mode!=='road'&&mode!=='walk')continue;
  const buffer=w*.5+(mode==='road'?1.48:.5);
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[a,b]=p[i],dx=a-x,dz=b-z,ll=dx*dx+dz*dz;
   if(ll<.01)continue;
   const edge={x,z,dx,dz,ll,r:buffer*buffer};
   const l=Math.floor((Math.min(x,a)-buffer)/cell),t=Math.floor((Math.min(z,b)-buffer)/cell);
   const u=Math.floor((Math.max(x,a)+buffer)/cell),v=Math.floor((Math.max(z,b)+buffer)/cell);
   for(let j=l;j<=u;j++)for(let k=t;k<=v;k++){
    const index=j*2048+k;
    if(!net.has(index))net.set(index,[]);
    net.get(index).push(edge)
   }
  }
 }
 return ([u,v])=>{
  const nearby=net.get(Math.floor(u/cell)*2048+Math.floor(v/cell));
  if(nearby)for(let {x,z,dx,dz,ll,r} of nearby){
   let t=clamp(((u-x)*dx+(v-z)*dz)/ll,0,1);
   if((u-x-t*dx)**2+(v-z-t*dz)**2<r)return false
  }
  return true
 }
}
function ambientGround(c){
 parkedShade(c);
 const ctx=canvas(96);
 const fade=ctx.createRadialGradient(48,48,0,48,48,48);
 fade.addColorStop(0,'#10241970');fade.addColorStop(.45,'#0d1e1659');
 fade.addColorStop(.75,'#0b211534');fade.addColorStop(1,'#182f2000');
 ctx.fillStyle=fade;ctx.fillRect(0,0,96,96);
 for(let [x,z,s] of D.trees){
  if(WestHill.clear(x,z)||LifeSciences.clear(x,z)||EngineeringEA.clear(x,z)||TechnoEdge.clear(x,z)||E7Lab.clear(x,z)||hallAxisClear(x,z)||sportsWalkClear(x,z)||cultureClear(x,z)||XidianLibrary.open(x,z)||Changan.onPlaza(x,z)||courtsClear(x,z)||Nantah.clear(x,z)||JiulongAxis.open(x,z)||crescentView(x,z)||classWalk(x,z)||onPlayingArea(x,z)||lakeApron(x,z)||eastClear(x,z)||workshopApron(x,z))continue;
  let a=s*.061;
  c.drawImage(ctx.canvas,x-a,z-a,a*2,a*2)
 }
 for(let [x,z] of D.gardens?.bush||[])c.drawImage(ctx.canvas,x-2.1,z-2.1,4.2,4.2)
}

