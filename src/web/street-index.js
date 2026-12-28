'use strict';
// CPU visibility for static triangle lists. Keep immutable source meshes for
// selection, sunlight and GLB export. Visible cells share each material's vertex
// attributes, and only a compact index stream changes between street views.
const StreetIndex={
 setup(){
  this.banks=[];this.active=[];this.plates=[];
  // The SEU lettering, photographs and route plates each have a distinct
  // texture. Keep the full-size originals for shadows, picking and export.
  // They are single quads parented directly to the world, in metres.
  if(D.k==='seu')for(const o of world.children){
   const p=o.geometry?.parameters;
   if(o.geometry?.type!=='PlaneGeometry'||!o.material?.map||o.isInstancedMesh||
      p.widthSegments!==1||p.heightSegments!==1)continue;
   const w=Math.abs(p.width*o.scale.x),h=Math.abs(p.height*o.scale.y);
   if(Math.max(w,h)>32)continue;
   this.plates.push({o,short:Math.min(w,h),long:Math.max(w,h)})
  }
  const groups=new Map();
  for(const o of world.children){
   if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.material?.transparent)continue;
   if(!o.userData.renderTile&&!o.userData.staticBatch)continue;
   if(o.position.lengthSq()>.001||o.quaternion.w!==1||o.scale.x!==1||o.scale.y!==1||o.scale.z!==1)continue;
   const b=o.geometry.attributes.position;
   if(!groups.has(b))groups.set(b,[]);
   groups.get(b).push(o)
  }
  for(const [b,objects] of groups){
   const source=objects[0],mat=source.material;
   if(!mat||objects.some(o=>o.material!==mat))continue;
   let count=0;
   for(const m of objects)count+=m.geometry.index?.count||b.count;
   if(count<12000&&objects.length<4)continue;
   const terrain=mat===groundMaterial;
   const tiled=!!source.userData.renderTile;
   const building=mat===roofMat||wallMaterials.includes(mat);
   const surface=mat.userData.surface;
   const span=source.userData.rainStand?23:terrain?D.r*.071:building?74:surface?69:84;
   const groups=[];
   // Group once by spatial bin. Bounds include the full triangles, so long
   // bridges, footpaths and façade strips are never clipped at cell edges.
   const attr=b.array;
   const Storage=b.count>65534?Uint32Array:Uint16Array;
   for(const object of objects){
    if(terrain){
     const bins=LandStream.terrain(object,attr,Storage);
     if(bins){groups.push({object,bins});continue}
    }
    const index=object.geometry.index?.array;
    const len=index?index.length:b.count,map=new Map();
    for(let i=0;i<len;i+=3){
     const u=index?index[i]:i,v=index?index[i+1]:i+1,w=index?index[i+2]:i+2;
     const a=u*3,f=v*3,c=w*3;
     const X=(attr[a]+attr[f]+attr[c])/(span*3),Z=(attr[a+2]+attr[f+2]+attr[c+2])/(span*3);
     const key=Math.floor(X)*32768+Math.floor(Z);
     let bin=map.get(key);
     if(!bin){
      bin={indices:[],x:1e5,z:1e5,y:1e5,X:-1e5,Y:-1e5,Z:-1e5};map.set(key,bin)
     }
     bin.indices.push(u,v,w);
     bin.x=Math.min(bin.x,attr[a],attr[f],attr[c]);
     bin.X=Math.max(bin.X,attr[a],attr[f],attr[c]);
     bin.y=Math.min(bin.y,attr[a+1],attr[f+1],attr[c+1]);
     bin.Y=Math.max(bin.Y,attr[a+1],attr[f+1],attr[c+1]);
     bin.z=Math.min(bin.z,attr[a+2],attr[f+2],attr[c+2]);
     bin.Z=Math.max(bin.Z,attr[a+2],attr[f+2],attr[c+2])
    }
    const bins=[];
    for(const a of map.values()){
     const x=.5*(a.x+a.X),y=.5*(a.y+a.Y),z=.5*(a.z+a.Z);
     const radius=Math.hypot(x-a.x,y-a.y,z-a.z)+1;
     bins.push({x,y,z,radius,ii:new Storage(a.indices)})
    }
    groups.push({object,bins})
   }
   const reach=source.userData.rainRange||(terrain?[1190,1830,3190]:building?[1060,1680,2960]:surface?[385,657,955]:[680,1140,2170]);
   this.banks.push({groups,source,terrain,tiled,reach,mat,surface,building,count,Storage,cache:[]})
  }
 },
 stream(b){
  const g=new T.BufferGeometry();
  for(const [id,a] of Object.entries(b.source.geometry.attributes))g.setAttribute(id,a);
  const idx=new T.BufferAttribute(new b.Storage(b.count),1);idx.setUsage(T.DynamicDrawUsage);
  g.setIndex(idx);
  const o=new T.Mesh(g,b.mat);o.frustumCulled=false;o.castShadow=false;o.receiveShadow=b.source.receiveShadow;
  o.userData.transient=true;o.visible=false;
  o.renderOrder=b.terrain?27:b.surface?18:0;o.name='Street · '+(b.terrain?'terrain':b.mat.name||b.source.name||b.surface||b.mat.type);
  world.add(o);
  return {o,g,idx,keep:[],start:new V(1e6,1e6,1e6),look:new T.Quaternion(),fov:0,slope:0,option:-1,n:0}
 },
 draw(cam,view,hide,inFrustum){
  const p=cam.position;
  if(!this.banks?.length)return;
  if(this.plates.length){
   const pixels=Math.abs(cam.projectionMatrix.elements[5])*(renderer.getRenderTarget()?.height||renderer.domElement.height)*.5;
   const min=view?61:quality===2?260:148;
   for(const {o,short,long} of this.plates){
    if(!o.visible)continue;
    const d2=p.distanceToSquared(o.position);
    if(d2<min*min)continue;
    const reach=pixels*Math.max(short*.426,long*.079)+long;
    if(d2>reach*reach)hide(o)
   }
  }
  for(const b of this.banks){
   const skip=view===3&&(b.surface||b.terrain||b.source===waterMesh);
   if(skip){for(const item of b.groups)hide(item.object);continue}
   const s=b.cache[view]??=this.stream(b);
   let changed=false;
   for(let i=0;i<b.groups.length;i++){
    const o=b.groups[i].object;
    if(o.visible!==s.keep[i]){changed=true;s.keep[i]=o.visible}
    hide(o)
   }
   // The expanded frustum allows slow head movement to reuse the index buffer.
   const angle=1-Math.abs(cam.quaternion.dot(s.look));
   const refresh=changed||RoomDepth.rev!==s.frameID||cam.position.distanceToSquared(s.start)>4.4||angle>.000221||
    s.option!==quality||s.fov!==cam.fov||s.slope!==cam.aspect;
   if(refresh){
    s.frameID=RoomDepth.rev;
    s.start.copy(p);s.look.copy(cam.quaternion);s.fov=cam.fov;s.slope=cam.aspect;s.option=quality;
    let n=0;
    const above=p.y-height(p.x,p.z);
    const reveal=T.MathUtils.smoothstep(above,44,265);
    const horizon=b.source.userData.rainRange?b.reach[quality]:b.terrain||b.building?D.r*2.98:b.surface?1580:2375;
    const reach=lerp(b.reach[quality],horizon,reveal);
    const highFidelity=[422,712,1016][quality],errorScale=[725,1214,2257][quality];
    const mapLimit=view===3?137:view?263:highFidelity;
    const far=b.source.userData.rainRange?Math.min(view?83:1e5,reach):view===1?(b.building?427:319):view===3?(b.building?402:216):view?561:reach;
    const array=s.idx.array;
    for(let i=0;i<b.groups.length;i++){
     if(!s.keep[i])continue;
     for(const bin of b.groups[i].bins){
      const {x,y,z,radius,ii}=bin;
      const d2=(x-p.x)**2+(y-p.y)**2+(z-p.z)**2;
      if(d2>(far+radius+6)**2)continue;
      if(!inFrustum(x,y,z,radius+4.1+Math.sqrt(d2)*.068))continue;
      if(RoomDepth.hidden(x,y,z,radius))continue;
      const small=bin.small&&d2>(mapLimit+radius+bin.loss*errorScale)**2;
      const list=small?bin.small:ii;
      array.set(list,n);n+=list.length
     }
    }
    s.g.setDrawRange(0,n);s.n=n;
    if(n>0){s.idx.clearUpdateRanges();s.idx.addUpdateRange(0,n);s.idx.needsUpdate=true}
   }
   if(!s.n)continue;
   s.o.visible=true;this.active.push(s.o)
  }
 },
 finish(){for(const o of this.active)o.visible=false;this.active.length=0}
};
