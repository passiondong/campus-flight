'use strict';
// Reuse the vertex buffers of the full-resolution model. Each drawable tile only needs its own index buffer.
let sectors=[];
function partition(mesh,step,limit=Infinity){
 const original=mesh.geometry,pos=original.attributes.position;
 const index=original.index?.array,n=index?index.length:pos.count;
 let bins=new Map();
 for(let i=0;i<n;i+=3){
  const a=index?index[i]:i,b=index?index[i+1]:i+1,c=index?index[i+2]:i+2;
  let X=Math.floor((pos.getX(a)+pos.getX(b)+pos.getX(c))/(3*step));
  let Z=Math.floor((pos.getZ(a)+pos.getZ(b)+pos.getZ(c))/(3*step));
  let id=1024*X+Z;
  let bin=bins.get(id);
  if(!bin){
   bin={ii:[],minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity,minZ:Infinity,maxZ:-Infinity};
   bins.set(id,bin)
  }
  bin.ii.push(a,b,c);
  bin.minX=Math.min(bin.minX,pos.getX(a),pos.getX(b),pos.getX(c));
  bin.maxX=Math.max(bin.maxX,pos.getX(a),pos.getX(b),pos.getX(c));
  bin.minY=Math.min(bin.minY,pos.getY(a),pos.getY(b),pos.getY(c));
  bin.maxY=Math.max(bin.maxY,pos.getY(a),pos.getY(b),pos.getY(c));
  bin.minZ=Math.min(bin.minZ,pos.getZ(a),pos.getZ(b),pos.getZ(c));
  bin.maxZ=Math.max(bin.maxZ,pos.getZ(a),pos.getZ(b),pos.getZ(c))
 }
 mesh.visible=false;
 for(let {ii,minX,maxX,minY,maxY,minZ,maxZ} of bins.values()){
  const g=new T.BufferGeometry();
  for(let [name,attrib] of Object.entries(original.attributes))g.setAttribute(name,attrib);
  g.setIndex(pos.count>65534?new T.Uint32BufferAttribute(ii,1):new T.Uint16BufferAttribute(ii,1));
  g.boundingBox=new T.Box3(new V(minX,minY,minZ),new V(maxX,maxY,maxZ));
  g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
  const o=new T.Mesh(g,mesh.material);o.userData.renderTile=true;o.castShadow=mesh.castShadow;o.receiveShadow=mesh.receiveShadow;
  world.add(o);
  if(isFinite(limit))sectors.push({o,limit,center:g.boundingSphere.center,radius:g.boundingSphere.radius})
 }
}
function updateSectors(){
 const pos=camera.position,k=[.43,1,1.63][quality];
 for(let {o,limit,center,radius} of sectors)o.visible=pos.distanceToSquared(center)<(limit*k+radius)**2
}
let lightAxis=new V(),shadowCenter=new V(1e6,0,1e6),shadowExtent=0;
function trackSun(force=false){
 if(!renderer.shadowMap.enabled)return;
 const p=camera.position,above=p.y-height(p.x,p.z);
 const wide=!quality?(above>145?620:above>42?268:above>17?151:94):above>365?1190:above>145?1030:above>50?786:above>16?(quality===2?380:535):quality===2?125:FramePace.adaptive?162:211;
 const x=p.x+Math.sin(yaw)*wide*(quality?.31:.205),z=p.z-Math.cos(yaw)*wide*(quality?.31:.205);
 if(!force&&Math.hypot(shadowCenter.x-x,shadowCenter.z-z)<wide*.47&&wide===shadowExtent)return;
 const snap=wide*.22;shadowCenter.set(Math.round(x/snap)*snap,0,Math.round(z/snap)*snap);
 CampusSun.align(shadowCenter,wide);
 shadowExtent=wide;
 sun.target.position.copy(shadowCenter);sun.position.copy(shadowCenter).add(lightAxis);
 const c=sun.shadow.camera;c.left=-wide;c.right=wide;c.bottom=-wide;c.top=wide;c.updateProjectionMatrix();
 sun.shadow.normalBias=clamp(wide/4460*4096/sun.shadow.mapSize.x,.032,.33);
 sun.shadow.bias=-clamp(wide/10400000,.000012,.00015);
 renderer.shadowMap.needsUpdate=true
}

