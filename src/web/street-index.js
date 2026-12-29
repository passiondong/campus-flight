'use strict';
// CPU visibility for static triangle lists. Keep immutable source meshes for
// selection, sunlight and GLB export. Visible cells share each material's vertex
// attributes, and only a compact index stream changes between street views.
const StreetIndex={
 // Large campus envelopes contain thousands of small fittings. Split only
 // the short, non-structural faces by projected area. Each tier omits at
 // most half a pixel per triangle beyond its conservative cell depth.
 // Keep all vertices and the full index for close-ups and manual presets.
 fittings(cell,attr){
  const ix=cell.ii,detail=[[],[],[],[]],main=[];
  for(let j=0;j<ix.length;j+=3){
   const p=ix[j]*3,q=ix[j+1]*3,r=ix[j+2]*3;
   const a=attr[q]-attr[p],b=attr[q+1]-attr[p+1],c=attr[q+2]-attr[p+2];
   const d=attr[r]-attr[p],e=attr[r+1]-attr[p+1],f=attr[r+2]-attr[p+2];
   const len=Math.max(a*a+b*b+c*c,d*d+e*e+f*f,(a-d)**2+(b-e)**2+(c-f)**2);
   const area=(b*f-c*e)**2+(c*d-a*f)**2+(a*e-b*d)**2;
   // Keep rails and structural spans even when viewed edge-on. The
   // fourth band catches handles, hinges and tiny trim within large
   // mixed batches. Both the longest edge and the face area must fit.
   const list=len<=.543**2&&area<.153**4?detail[0]:
    len<=1.3**2&&area<.34**4?detail[1]:len<=2.52**2&&area<.75**4?detail[2]:
    len<=3.82**2&&area<1.24**4?detail[3]:main;
   list.push(ix[j],ix[j+1],ix[j+2])
  }
  if(main.length>ix.length*.95)return;
  let n=main.length;const cuts=[ix.length,0,0,0,n];
  ix.set(main);
  for(let j=3;j>=0;j--){
   ix.set(detail[j],n);n+=detail[j].length;cuts[j]=n
  }
  cell.cuts=cuts
 },
 // Two triangles of a quad can share work in the post-transform
 // vertex cache. Only reuse exactly matching attributes. Do not weld
 // seams, crease normals, building indices or the original export mesh.
 reuse(geometry){
  const attrs=Object.values(geometry.attributes);
  if(attrs.some(a=>a.isInterleavedBufferAttribute))return null;
  return (i,j)=>{
   for(let k=0;k<attrs.length;k++){
    const {itemSize:n,array:t}=attrs[k];
    for(let q=0;q<n;q++)if(t[i*n+q]!==t[j*n+q])return false
   }
   return true
  }
 },
 setup(){
  this.banks=[];this.active=[];this.plates=[];this.lettering=[];
  this.waterFx=world.children.filter(o=>o.userData.waterFade);
  for(const o of this.waterFx)if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
  // The SEU lettering, photographs and route plates each have a distinct
  // texture. Keep the full-size originals for shadows, picking and export.
  // They are single quads parented directly to the world, in metres.
  for(const o of world.children){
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
   if(count<12000&&objects.length<4&&!source.userData.rainRange){
    // Raised characters are individual extrusions. A distant line of text
    // can cost thousands of triangles while each letter is a fraction of a
    // pixel. Check the full bounds, including the baseline and end caps.
    if(count>=780&&objects.length===1&&source.userData.staticBatch&&!source.geometry.index){
     const g=source.geometry;
     if(!g.boundingBox)g.computeBoundingBox();
     const size=g.boundingBox.getSize(new V());
     const length=Math.hypot(size.x,size.z);
     if(size.y<1.81&&length<=18){
      const point=g.boundingBox.getCenter(new V());
      this.lettering.push({o:source,point,length,height:size.y})
     }
    }
    continue
   }
   const terrain=mat===groundMaterial;
   const tiled=!!source.userData.renderTile;
   const building=mat===roofMat||wallMaterials.includes(mat);
   const surface=mat.userData.surface;
   const trim=/clipped hedges|creeper|fern|topiary|rosettes|wildflowers|ground cover|broad leaves|understory|shrub/i.test(source.name);
   const span=source.userData.rainStand?RainTree.cell:terrain?D.r*.071:trim?32:building?count>220000?43:74:surface?69:84;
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
    const same=building&&!index&&object.userData.staticBatch&&this.reuse(object.geometry);
    for(let i=0;i<len;i+=3){
     const u=index?index[i]:i,v=index?index[i+1]:i+1,w=index?index[i+2]:i+2;
     const a=u*3,f=v*3,c=w*3;
     const X=(attr[a]+attr[f]+attr[c])/(span*3),Z=(attr[a+2]+attr[f+2]+attr[c+2])/(span*3);
     const key=Math.floor(X)*32768+Math.floor(Z);
     let bin=map.get(key);
     if(!bin){
      bin={indices:[],x:1e5,z:1e5,y:1e5,X:-1e5,Y:-1e5,Z:-1e5};map.set(key,bin)
     }
     if(same&&u>=3&&same(u,u-3))bin.indices.push(u-3,same(v,v-2)?v-2:v,w);
     else bin.indices.push(u,v,w);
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
     const cell={x,y,z,radius,ii:new Storage(a.indices)};
     if(mat===roofMat&&cell.ii.length>144)this.fittings(cell,attr);
     bins.push(cell)
    }
    groups.push({object,bins})
   }
   const reach=source.userData.rainRange||(terrain?[1190,1830,3190]:building?[1060,1680,2960]:surface?[385,657,955]:[680,1140,2170]);
   this.banks.push({groups,source,terrain,tiled,reach,mat,surface,building,trim,count,Storage,cache:[]})
  }
 },
 // Offscreen cameras have fixed ranges. A distant driver will never see
 // the whole map in the reversing monitor. Bound the index buffer by the
 // busiest area that could enter this view, without clipping any geometry.
 limit(b,view){
  if(b.source.userData.rainRange)return 83;
  if(view===1)return b.building?427:319;
  if(view===3)return b.building?402:216;
  return 561
 },
 capacity(b,view){
  if(!view||b.count<18000||b.count>1e9)return b.count;
  const far=this.limit(b,view),{center,radius}=b.bounds;
  if(!(radius>far)||!Number.isFinite(radius))return b.count;
  // Project each bin's reach onto a grid of possible camera positions.
  // Ignore height and frustum, round outwards and include both end cells.
  // An integral image gives the maximum overlap, even outside the grid
  // where positions are clamped to the same edge as the corresponding bin.
  const side=48,stride=side+1,weights=new Int32Array(stride*stride);
  const scale=side/(2*radius);
  const index=x=>Math.min(side-1,Math.max(0,Math.floor(x*scale+side*.5)));
  for(const group of b.groups)for(const cell of group.bins){
   const x=cell.x-center.x,z=cell.z-center.z,d=far+cell.radius+7;
   const left=index(x-d),right=index(x+d)+1;
   const top=index(z-d)*stride,bottom=(index(z+d)+1)*stride;
   const n=cell.ii.length;
   weights[top+left]+=n;weights[top+right]-=n;
   weights[bottom+left]-=n;weights[bottom+right]+=n
  }
  let max=0;
  for(let z=0;z<side;z++){
   let sum=0;
   for(let i=z*stride,end=i+side;i<end;i++){
    sum+=weights[i];
    const n=weights[i]=sum+(z?weights[i-stride]:0);
    if(n>max)max=n
   }
  }
  return Math.min(max||b.count,b.count)
 },
 stream(b,view){
  const g=new T.BufferGeometry();
  // Even with frustumCulled=false, Three needs a centre for draw order.
  // Every lens shares the same underlying positions. Union the conservative
  // cell bounds once, instead of scanning millions of vertices per lens.
  if(!b.bounds){
   const box=new T.Box3(),corner=new V();
   for(const group of b.groups)for(const cell of group.bins){
    const {x,y,z,radius:r}=cell;
    box.expandByPoint(corner.set(x-r,y-r,z-r));
    box.expandByPoint(corner.set(x+r,y+r,z+r))
   }
   b.bounds=box.getBoundingSphere(new T.Sphere())
  }
  g.boundingSphere=b.bounds.clone();
  for(const [id,a] of Object.entries(b.source.geometry.attributes))g.setAttribute(id,a);
  const idx=new T.BufferAttribute(new b.Storage(this.capacity(b,view)),1);idx.setUsage(T.DynamicDrawUsage);
  g.setIndex(idx);
  const o=new T.Mesh(g,b.mat);o.frustumCulled=false;o.castShadow=false;o.receiveShadow=b.source.receiveShadow;
  o.userData.transient=true;o.visible=false;
  o.renderOrder=b.terrain?27:b.surface?18:0;o.name='Street · '+(b.terrain?'terrain':b.mat.name||b.source.name||b.surface||b.mat.type);
  world.add(o);
  return {o,g,idx,keep:[],bins:[],sizes:[],start:new V(1e6,1e6,1e6),look:new T.Quaternion(),fov:0,slope:0,option:-1,n:0}
 },
 draw(cam,view,hide,inFrustum){
  const p=cam.position;
  const load=FramePace.budget,level=FramePace.level,pressure=FramePace.outdoor;
  const above=p.y-height(p.x,p.z),reveal=T.MathUtils.smoothstep(above,44,265);
  if(!this.banks?.length)return;
  // Mist and thin jets fade to zero by view depth, not radial distance.
  // Include the complete emitter plus headroom for its animated spray.
  const eye=cam.matrixWorldInverse.elements;
  for(const o of this.waterFx){
   if(!o.visible||o.userData.waterFade<0)continue;
   const {center:t,radius}=o.geometry.boundingSphere;
   if(-(eye[2]*t.x+eye[6]*t.y+eye[10]*t.z+eye[14])>o.userData.waterFade+radius+8)hide(o)
  }
  const pixels=Math.abs(cam.projectionMatrix.elements[5])*(renderer.getRenderTarget()?.height||renderer.domElement.height)*.5;
  if(FramePace.adaptive&&load&&!CampusLens.active){
   for(const text of this.lettering){
    if(!text.o.visible)continue;
    const reach=Math.max(94,pixels*Math.max(text.height*.44,text.length*.049)+text.length);
    if(p.distanceToSquared(text.point)>reach*reach)hide(text.o)
   }
  }
  if(this.plates.length){
   const min=view?52:quality===2?260:load>=2?72:148;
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
   const s=b.cache[view]??=this.stream(b,view);
   let changed=false;
   for(let i=0;i<b.groups.length;i++){
    const o=b.groups[i].object;
    if(o.visible!==s.keep[i]){changed=true;s.keep[i]=o.visible}
    hide(o)
   }
   // The expanded frustum allows slow head movement to reuse the index buffer.
   const angle=1-Math.abs(cam.quaternion.dot(s.look));
   const refresh=changed||RoomDepth.rev!==s.frameID||cam.position.distanceToSquared(s.start)>4.4||angle>.000221||
    s.option!==quality||s.pixels!==pixels||s.load!==load||s.fov!==cam.fov||s.slope!==cam.aspect;
   if(refresh){
    s.frameID=RoomDepth.rev;
    s.start.copy(p);s.look.copy(cam.quaternion);s.fov=cam.fov;s.slope=cam.aspect;s.option=quality;s.pixels=pixels;s.load=load;
    // Bins are immutable. While turning, previously visible cells often
    // form a common prefix. Only upload from the first changed cell. A
    // shorter list with the same prefix needs a new draw range only.
    let n=0,k=0,dirty=-1;
    const horizon=b.source.userData.rainRange?b.reach[quality]:b.terrain||b.building?D.r*2.98:b.surface?1580:2375;
    let reach=lerp(lerp(b.reach[quality],b.reach[0],pressure),horizon,reveal);
    if(load){
     if(b.trim)reach=Math.min(reach,load>=3?108:load>=2?151:275);
     else if(!b.terrain&&!b.building&&!b.surface)reach=Math.min(reach,load>=4?340:load>=2?520:840);
     else if(b.surface)reach*=1-.061*level;
     else if(b.building)reach*=1-level*.055*(1-reveal)
    }
    const highFidelity=lerp([422,712,1016][quality],422,pressure);
    const errorScale=lerp([725,1214,2257][quality],725,pressure);
    const mapLimit=view===3?137:view?263:highFidelity*(1-.086*level);
    const far=b.source.userData.rainRange?Math.min(view?this.limit(b,view):1e5,reach):view?this.limit(b,view):reach;
    const array=s.idx.array;
    const reduce=FramePace.adaptive&&quality!==2&&!CampusLens.active&&(view||load);
    const focal=Math.max(1,pixels*Math.SQRT2);
    for(let i=0;i<b.groups.length;i++){
     if(!s.keep[i])continue;
     for(const bin of b.groups[i].bins){
      const {x,y,z,radius,ii}=bin;
      const d2=(x-p.x)**2+(y-p.y)**2+(z-p.z)**2;
      if(d2>(far+radius+6)**2)continue;
      if(!inFrustum(x,y,z,radius+4.1+Math.sqrt(d2)*.068))continue;
      if(RoomDepth.hidden(x,y,z,radius))continue;
      const small=bin.small&&d2>(mapLimit+radius+bin.loss*errorScale)**2;
      let list=small?bin.small:ii;
      if(reduce&&bin.cuts){
       const distance=(Math.sqrt(d2)-radius-4)/focal;
       const cut=distance>1.24?4:distance>.75?3:distance>.34?2:distance>.153?1:0;
       if(cut)list=ii.subarray(0,bin.cuts[cut])
      }
      if(dirty<0&&(s.bins[k]!==bin||s.sizes[k]!==list.length))dirty=n;
      if(dirty>=0){
       array.set(list,n);s.bins[k]=bin;s.sizes[k]=list.length
      }
      n+=list.length;k++
     }
    }
    s.bins.length=s.sizes.length=k;
    s.g.setDrawRange(0,n);s.n=n;
    if(dirty>=0){
     // A hidden pass can leave an earlier range pending on the GPU.
     if(s.idx.updateRanges.length)dirty=Math.min(dirty,s.idx.updateRanges[0].start);
     s.idx.clearUpdateRanges();s.idx.addUpdateRange(dirty,n-dirty);s.idx.needsUpdate=true
    }
   }
   if(!s.n)continue;
   s.o.visible=true;this.active.push(s.o)
  }
 },
 finish(){for(const o of this.active)o.visible=false;this.active.length=0}
};
