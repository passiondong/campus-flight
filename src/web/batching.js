'use strict';
// Reuse the vertex buffers of the full-resolution model. Each drawable tile only needs its own index buffer.
let sectors=[];
// Geometry generated below has tightly packed XYZ positions. Keep the
// same C-B cross A-B, f32 accumulation order and normalization as Three
// without unpacking the shared grid into Vector3 objects for every triangle.
function surfaceNormals(g){
 const p=g.attributes.position,ids=g.index?.array;
 if(!p||p.itemSize!==3||p.isInterleavedBufferAttribute||p.normalized||
    !(p.array instanceof Float32Array)||g.attributes.normal?.isInterleavedBufferAttribute)
  return g.computeVertexNormals();
 const xyz=p.array,num=ids?ids.length:p.count;
 let out=g.attributes.normal;
 if(!out)g.setAttribute('normal',out=new T.BufferAttribute(new Float32Array(xyz.length),3));
 const n=out.array;
 if(ids)n.fill(0);
 for(let i=0;i<num;i+=3){
  const a=(ids?ids[i]:i)*3,b=(ids?ids[i+1]:i+1)*3,c=(ids?ids[i+2]:i+2)*3;
  const cx=xyz[c]-xyz[b],cy=xyz[c+1]-xyz[b+1],cz=xyz[c+2]-xyz[b+2];
  const ax=xyz[a]-xyz[b],ay=xyz[a+1]-xyz[b+1],az=xyz[a+2]-xyz[b+2];
  const x=cy*az-cz*ay,y=cz*ax-cx*az,z=cx*ay-cy*ax;
  if(ids){
   n[a]+=x;n[a+1]+=y;n[a+2]+=z;
   n[b]+=x;n[b+1]+=y;n[b+2]+=z;
   n[c]+=x;n[c+1]+=y;n[c+2]+=z
  }else{
   n[a]=n[b]=n[c]=x;
   n[a+1]=n[b+1]=n[c+1]=y;
   n[a+2]=n[b+2]=n[c+2]=z
  }
 }
 for(let i=0;i<n.length;i+=3){
  const x=n[i],y=n[i+1],z=n[i+2],k=1/(Math.sqrt(x*x+y*y+z*z)||1);
  n[i]=x*k;n[i+1]=y*k;n[i+2]=z*k
 }
 out.needsUpdate=true
}

function partition(mesh,step,limit=Infinity){
 const original=mesh.geometry,pos=original.attributes.position;
 const index=original.index?.array,n=index?index.length:pos.count;
 const packed=pos.itemSize===3&&!pos.normalized&&!pos.isInterleavedBufferAttribute&&!pos.isFloat16BufferAttribute;
 const data=packed?pos.array:null;
 const bins=new Map();
 for(let i=0;i<n;i+=3){
  const a=index?index[i]:i,b=index?index[i+1]:i+1,c=index?index[i+2]:i+2;
  // Fetch each corner once for both the cell and its exact bounds.
  const ax=data?data[a*3]:pos.getX(a),ay=data?data[a*3+1]:pos.getY(a),az=data?data[a*3+2]:pos.getZ(a);
  const bx=data?data[b*3]:pos.getX(b),by=data?data[b*3+1]:pos.getY(b),bz=data?data[b*3+2]:pos.getZ(b);
  const cx=data?data[c*3]:pos.getX(c),cy=data?data[c*3+1]:pos.getY(c),cz=data?data[c*3+2]:pos.getZ(c);
  const X=Math.floor((ax+bx+cx)/(3*step)),Z=Math.floor((az+bz+cz)/(3*step));
  let id=1024*X+Z;
  let bin=bins.get(id);
  if(!bin){
   bin={ii:[],minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity,minZ:Infinity,maxZ:-Infinity};
   bins.set(id,bin)
  }
  bin.ii.push(a,b,c);
  bin.minX=Math.min(bin.minX,ax,bx,cx);
  bin.maxX=Math.max(bin.maxX,ax,bx,cx);
  bin.minY=Math.min(bin.minY,ay,by,cy);
  bin.maxY=Math.max(bin.maxY,ay,by,cy);
  bin.minZ=Math.min(bin.minZ,az,bz,cz);
  bin.maxZ=Math.max(bin.maxZ,az,bz,cz)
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

