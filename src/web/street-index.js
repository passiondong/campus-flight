'use strict';
// CPU visibility for static triangle lists. Keep immutable source meshes for
// selection, sunlight and GLB export. Visible cells share each material's vertex
// attributes, and only a compact index stream changes between street views.
const StreetIndex={
 // Both projected area and longest edge must be small. Extra fine
 // bands allow visible rails to survive while fittings on the same
 // balcony fall below the sampling density of the current lens.
 fittings(cell,attr){
  const ix=cell.ii,n=ix.length;
  const order=new Uint8Array(n/3),count=new Int32Array(9);
  for(let j=0;j<n;j+=3){
   const p=ix[j]*3,q=ix[j+1]*3,r=ix[j+2]*3;
   const a=attr[q]-attr[p],b=attr[q+1]-attr[p+1],c=attr[q+2]-attr[p+2];
   const d=attr[r]-attr[p],e=attr[r+1]-attr[p+1],f=attr[r+2]-attr[p+2];
   const len=Math.max(a*a+b*b+c*c,d*d+e*e+f*f,(a-d)**2+(b-e)**2+(c-f)**2);
   const area=(b*f-c*e)**2+(c*d-a*f)**2+(a*e-b*d)**2;
   const tier=len<=.226**2&&area<.048**4?0:len<=.419**2&&area<.101**4?1:
    len<=.684**2&&area<.158**4?2:len<=.973**2&&area<.236**4?3:
    len<=1.351**2&&area<.351**4?4:len<=1.89**2&&area<.515**4?5:
    len<=2.52**2&&area<.75**4?6:len<=3.82**2&&area<1.24**4?7:8;
   order[j/3]=tier;count[tier]+=3
  }
  if(count[8]>n*.95)return;
  const cuts=new Int32Array(9);
  for(let i=8,k=0;i>=0;i--){
   const t=count[i];count[i]=k;k+=t;cuts[i]=k
  }
  const out=new ix.constructor(n);
  for(let j=0;j<n;j+=3){
   const tier=order[j/3],k=count[tier];count[tier]=k+3;
   out[k]=ix[j];out[k+1]=ix[j+1];out[k+2]=ix[j+2]
  }
  cell.ii=out;cell.cuts=cuts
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
 // The street index below already budgets large triangle banks. Smaller
 // static detail meshes can each own a shader and an atlas. Seeing a distant
 // hill through a gap in the trees shouldn't upload every engineering screen
 // and courtyard tile on that hill. Measure the complete transformed bounds
 // once. Keep walls, windows, silhouettes, terrain and all moving objects.
 collectDetails(){
  const out=[],box=new T.Box3(),size=new V(),matrix=new T.Matrix4();
  this.films=[];
  for(const o of world.children){
   const m=o.material,g=o.geometry;
   if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.morphTargetInfluences||!o.frustumCulled||
      !m||Array.isArray(m)||!g?.attributes?.position)continue;
   if(o.userData.staticBatch&&m.transparent&&!m.depthWrite&&!m.isShaderMaterial&&!o.userData.live&&
      !m.userData.surface&&!o.userData.waterFade&&!o.userData.rainRange&&!o.userData.renderTile){
    // Separate single sheets (windscreens, netting and skylights) from
    // opaque facades. Use the complete extent, not a building's address.
    if(!g.boundingBox)g.computeBoundingBox();
    box.copy(g.boundingBox).applyMatrix4(o.matrixAutoUpdate?matrix.compose(o.position,o.quaternion,o.scale):o.matrix);
    box.getSize(size);
    const r=.5*size.length();
    if(r>0&&r<107)this.films.push({o,r,point:box.getCenter(new V()),high:size.y,span:Math.max(size.x,size.z)})
   }
   if(!(o.userData.staticBatch||m.userData.outdoorExposure))continue;
   if(m===groundMaterial||m===roofMat||wallMaterials.includes(m)||m.userData.surface||m.isShaderMaterial||
      o.userData.rainRange||o.userData.renderTile||o.userData.waterFade)continue;
   const count=g.index?.count||g.attributes.position.count;
   if(count>=12000||count<690&&!m.userData.outdoorExposure)continue;
   if(!g.boundingBox)g.computeBoundingBox();
   const local=o.matrixAutoUpdate?matrix.compose(o.position,o.quaternion,o.scale):o.matrix;
   box.copy(g.boundingBox).applyMatrix4(local);
   box.getSize(size);
   // A very small batch may still be a major facade. Only accept thin
   // horizontal surface markings at this complexity, never vertical panes.
   if(count<690&&size.y>=.34)continue;
   const r=.5*size.length();
   if(r>0&&r<118)out.push({o,point:box.getCenter(new V()),pad:3.43*r})
  }
  return out
 },
 setup(){
  StreetShells.prepare();
  this.mask?.dispose();this.mask=null;this.banks=[];this.active=[];this.plates=[];this.lettering=[];
  this.details=this.collectDetails();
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
   const attr=b.array,stack=mat===roofMat&&world.userData.hiveRange;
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
     const hive=!!stack&&u>=stack.first&&u<stack.last&&!!stack.omit[(u-stack.first)/3|0];
     const key=Math.floor(X)*32768+Math.floor(Z)+(hive?134217728:0);
     let bin=map.get(key);
     if(!bin){
      bin={indices:[],hive,x:1e5,z:1e5,y:1e5,X:-1e5,Y:-1e5,Z:-1e5};map.set(key,bin)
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
     const cell={x,y,z,radius,hx:a.X-x+.012,hy:a.Y-y+.012,hz:a.Z-z+.012,hive:a.hive,ii:new Storage(a.indices)};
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
  if(b.source===waterMesh)WaterSight.attach(o);
  world.add(o);
  return {o,g,idx,keep:[],bins:[],sizes:[],start:new V(1e6,1e6,1e6),look:new T.Quaternion(),fov:0,slope:0,option:-1,n:0}
 },
 // Occlude expensive facade shading with the nearest opaque structural
 // triangles. One small index stream borrows positions from the street
 // mesh. Its order can change without changing colour or picking order.
 // Tile-based mobile and Mac GPUs already reject hidden spans on-chip.
 front:(()=>{
  const q=new URLSearchParams(location.search).get('earlyZ');
  return q!=null?q==='1':!matchMedia('(pointer:coarse)').matches&&!/Mac|iPhone|iPad/.test(navigator.platform)
 })(),
 occluder(){
  return this.mask??=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,
   polygonOffset:true,polygonOffsetFactor:1.75,polygonOffsetUnits:2})
 },
 cover(b,s,p){
  const bins=this.nearby??=[];
  bins.length=0;
  for(let i=0;i<s.bins.length;i++){
   const bin=s.bins[i],r=bin.radius,span=81+r*.32;
   const d=(bin.x-p.x)**2+(bin.y-p.y)**2+(bin.z-p.z)**2;
   if(d>=span*span)continue;
   const n=bin.cuts?Math.min(s.sizes[i],bin.cuts[6]):s.sizes[i];
   if(!n)continue;
   bin.n=n;bin.depth=Math.sqrt(d)-r*.32;bins.push(bin)
  }
  if(!bins.length){
   if(s.cover)s.cover.geometry.setDrawRange(0,0);
   return
  }
  if(!s.cover){
   const g=new T.BufferGeometry();
   g.setAttribute('position',s.g.attributes.position);g.boundingSphere=s.g.boundingSphere;
   g.setIndex(new T.BufferAttribute(new b.Storage(Math.min(b.count,73728)),1).setUsage(T.DynamicDrawUsage));
   // The same model/view/projection and a small positive offset keep a
   // visible face from hiding itself on devices with low depth precision.
   const m=this.occluder();
   const o=s.cover=new T.Mesh(g,m);
   o.name='Near · occlusion';o.userData.transient=true;o.visible=o.frustumCulled=false;
   o.renderOrder=-7;world.add(o)
  }
  bins.sort((a,b)=>a.depth-b.depth);
  const g=s.cover.geometry,index=g.index,dst=index.array;
  let n=0;
  for(const {ii,n:size} of bins){
   const count=Math.min(size,dst.length-n);
   if(!count)break;
   dst.set(count===ii.length?ii:ii.subarray(0,count),n);n+=count
  }
  bins.length=0;
  g.setDrawRange(0,n);
  index.clearUpdateRanges();index.addUpdateRange(0,n);index.needsUpdate=true
 },
 draw(cam,view,hide,inCell){
  // Large gaps between buildings leave too little hidden surface to
  // recover the extra submissions. Decide on the whole visible set.
  const covers=this.covers??=[];covers.length=0;
  let triangles=0;
  const p=cam.position;
  const load=FramePace.budget,level=FramePace.level,pressure=FramePace.outdoor;
  const above=p.y-height(p.x,p.z),reveal=T.MathUtils.smoothstep(above,44,265);
  if(!this.banks?.length)return;
  // Mist and thin jets fade to zero by view depth, not radial distance.
  // Include the complete emitter plus headroom for its animated spray.
  const eye=cam.matrixWorldInverse.elements;
  const center=this.emitter??=new V();
  for(const o of this.waterFx){
   if(!o.visible)continue;
   const ball=o.geometry.boundingSphere;
   // The fountain is authored around a local pivot. The cascades use
   // absolute positions. Test both in world units, including mirrors.
   const t=center.copy(ball.center).applyMatrix4(o.matrixWorld),radius=ball.radius*o.matrixWorld.getMaxScaleOnAxis();
   const reach=o.userData.rippleReach;
   if(view===2&&FramePace.adaptive&&reach!==undefined&&(reach===0||p.distanceToSquared(t)>(reach+radius)**2)){
    hide(o);continue
   }
   if(o.userData.waterFade<0)continue;
   if(-(eye[2]*t.x+eye[6]*t.y+eye[10]*t.z+eye[14])>o.userData.waterFade+radius+8)hide(o)
  }
  const bufferHeight=renderer.getRenderTarget()?.height||renderer.domElement.height;
  const pixels=Math.abs(cam.projectionMatrix.elements[5])*bufferHeight*.5;
  if(FramePace.adaptive&&load&&!CampusLens.active){
   for(const text of this.lettering){
    if(!text.o.visible)continue;
    const reach=Math.max(94,pixels*Math.max(text.height*.44,text.length*.049)+text.length);
    if(p.distanceToSquared(text.point)>reach*reach)hide(text.o)
   }
  }
  // Use a longer sight line above the canopy. Close views and photographic
  // captures retain the original material, normals and texture coordinates.
  if(FramePace.adaptive&&!CampusLens.active&&(view||above<96)){
   const span=quality===0?365:lerp(701,369,pressure);
   const reach=view?(view===1?223:321):lerp(span,D.r*1.97,T.MathUtils.smoothstep(above,19,96));
   for(const detail of this.details){
    if(detail.o.visible&&p.distanceToSquared(detail.point)>(reach+detail.pad)**2)hide(detail.o)
   }
  }
  // At street level a fine sheet on another block can cost two full
  // transparent passes even behind a tower. Preserve both sides at the
  // actual building, at altitude, in fixed quality and for photographs.
  if(load>=2&&FramePace.adaptive&&!CampusLens.active&&above<78){
   const reach=view?183:quality===0?217:266;
   const focal=Math.max(415,pixels)*(1+2*T.MathUtils.smoothstep(above,17,78));
   for(const {o,r,point,high,span} of this.films){
    if(!o.visible)continue;
    const at=Math.max(reach,high*focal/14,span*focal/89)+r*1.56;
    if(p.distanceToSquared(point)>at*at)hide(o)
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
   const proxy=b.mat===roofMat&&!!world.userData.hiveRange?.front.visible;
   // Share the angular budget between view direction and lens breathing.
   // The half angle of either side plane changes by at most .0153 radians
   // per vertical degree over this FOV interval, including wide windows.
   let angleLimit=.000221;
   if(cam.fov!==s.fov){
    const room=.042-.0153*Math.abs(cam.fov-s.fov);
    angleLimit=room>0&&cam.fov>=35&&s.fov>=35&&cam.fov<=121&&s.fov<=121?room*room*.1249:-1
   }
   const refresh=changed||s.proxy!==proxy||RoomDepth.rev!==s.frameID||cam.position.distanceToSquared(s.start)>4.4||angle>angleLimit||
    s.option!==quality||s.bufferHeight!==bufferHeight||Math.abs(s.pixels-pixels)>pixels*.018||s.load!==load||s.zoom!==cam.zoom||s.slope!==cam.aspect;
   const prepass=!view&&this.front&&b.building&&b.count>=12000&&b.mat.depthWrite&&!b.mat.transparent&&
     !b.mat.alphaTest&&above<88&&!CampusLens.active&&quality<2;
   if(refresh){
    s.bufferHeight=bufferHeight;s.zoom=cam.zoom;s.proxy=proxy;s.frameID=RoomDepth.rev;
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
    const focal=Math.max(1,pixels*(view?.968:1.154)/(1+.137*Math.min(4,load)));
    for(let i=0;i<b.groups.length;i++){
     if(!s.keep[i])continue;
     for(const bin of b.groups[i].bins){
      if(proxy&&bin.hive)continue;
      const {x,y,z,radius,ii}=bin;
      const d2=(x-p.x)**2+(y-p.y)**2+(z-p.z)**2;
      if(d2>(far+radius+6)**2)continue;
      if(!inCell(bin,Math.sqrt(d2)))continue;
      if(RoomDepth.hidden(x,y,z,radius))continue;
      const small=bin.small&&d2>(mapLimit+radius+bin.loss*errorScale)**2;
      let list=small?bin.small:ii;
      if(reduce&&bin.cuts){
       const distance=(Math.sqrt(d2)-radius-4)/focal;
       const cut=distance>1.24?8:distance>.75?7:distance>.515?6:distance>.351?5:
        distance>.236?4:distance>.158?3:distance>.101?2:distance>.048?1:0;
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
   if(prepass){
    if(refresh||!s.enableZ)this.cover(b,s,p);
    if(s.cover?.geometry.drawRange.count){
     covers.push(s.cover);triangles+=s.cover.geometry.drawRange.count/3
    }
   }
   s.enableZ=prepass;
   s.o.visible=true;this.active.push(s.o)
  }
  if(triangles>=325)for(const o of covers){o.visible=true;this.active.push(o)}
  covers.length=0
 },
 finish(){for(const o of this.active)o.visible=false;this.active.length=0}
};
