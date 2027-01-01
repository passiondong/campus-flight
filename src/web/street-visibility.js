'use strict';
// Original static tiles stay intact for selection, export and shadow
// baking. A low camera sees only a sliver of each tile. Compact its visible instances
// into at most one draw per material and level of detail, separately for each lens.
const StreetView=(()=>{
 const banks=[];
 const frustum=new T.Frustum(),pv=new T.Matrix4();
 const suppressed=[];
 const hide=o=>{if(o?.visible){suppressed.push(o);o.visible=false}};
 // Near the follow lens even a single double-sided clothing triangle can
 // cover the whole screen. Cull that rig for this colour pass only. Keep
 // its animation, collisions, interaction and shadow intact. A slightly
 // wider exit radius avoids flashing as a walker passes the lens.
 const clipped=new WeakSet();
 function atLens(p,eye){
  if(p===StreetLife.hold)return false;
  const o=p.rig.root,x=eye.x-o.position.x,z=eye.z-o.position.z,y=eye.y-o.position.y;
  const s=o.scale.y||1,r=(clipped.has(p)?.64:.49)*s;
  if(y>-.09&&y<2.04*s&&x*x+z*z<r*r){
   clipped.add(p);return true
  }
  clipped.delete(p);return false
 }
 function reset(){banks.length=0;colleges=undefined;RoomDepth.reset()}
 function source(parent,items,options){
  if(!items.length)return;
  let count=0;for(const t of items)count+=t.near.count;
  if(!count)return;
  const first=items[0];
  const bank={parent,items,options,count,cache:[],max:options.max||2600,threshold:options.threshold||500,
   detail:options.detail?.distance||0,form:!!options.form,type:options.type||'',span:options.span||260};
  // Keep a conservative bound for an arbitrarily rotated and scaled instance.
  let radius=0;
  for(const obj of [first.near,first.detail,first.far]){
   if(!obj)continue;
   const g=obj.geometry;
   if(!g.boundingSphere)g.computeBoundingSphere();
   radius=Math.max(radius,g.boundingSphere.radius+g.boundingSphere.center.length())
  }
  for(const t of items){
   const m=t.near.instanceMatrix.array;
   const cols=t.projection=new Float32Array(2*t.near.count);
   const area=bank.form?t.area=new Float32Array(t.near.count):null;
   for(let j=0;j<t.near.count;j++){
    const a=16*j,w=m[a]**2+m[a+2]**2,h=m[a+5]**2,d=m[a+8]**2+m[a+10]**2;
    const max=Math.sqrt(Math.max(w,h,d));
    if(area)area[j]=Math.sqrt(w*h+w*d+h*d);
    cols[j*2]=bank.form?.56*Math.sqrt(w+h+d):radius*max;
    cols[j*2+1]=bank.form?Math.max(105,Math.min(1040,max*68+Math.sqrt(Math.min(w,h,d))*112)):1
   }
  }
  // A source group contains only unanimated, identity-transform tiles.
  // The GPU proxies replace it for colour passes, including the mirror.
  // When visible (shadow pass or export) it still updates as usual.
  parent.updateMatrixWorld=function(force){
   if(this.visible)T.Group.prototype.updateMatrixWorld.call(this,force)
  };
  banks.push(bank)
 }
 // From any perspective view at most three of six opaque box faces can
 // contribute. Use just the positive faces, rotate them towards this lens
 // in the vertex shader, preserving winding even for an odd number of flips.
 // Per-pass evaluation keeps the image correct between cached head turns.
 function facade(bank,template){
  if(bank.facade)return bank.facade;
  const g=template.geometry,m=template.material;
  if(!bank.form||g.type!=='BoxGeometry'||g.index?.count!==36||m.side!==T.FrontSide||m.map||m.transparent)return template;
  const geo=g.clone(),idx=g.index.array,faces=[];
  for(const offset of [0,12,24])for(let j=0;j<6;j++)faces.push(idx[offset+j]);
  geo.setIndex(faces);geo.clearGroups();
  const mat=m.clone(),base=m.onBeforeCompile;
  mat.name='Street · masonry';mat.userData.streetHalf=true;
  mat.customProgramCacheKey=()=>m.customProgramCacheKey()+'-visible-box';
  mat.onBeforeCompile=(shader,gl)=>{
   base.call(m,shader,gl);
   shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    vec3 eyeFromCenter=(-viewMatrix[3].xyz)*mat3(viewMatrix)-instanceMatrix[3].xyz;
    vec3 signs=2.*step(vec3(0.),eyeFromCenter*mat3(instanceMatrix))-1.;
    bool swapXZ=signs.x*signs.y*signs.z<0.;
    objectNormal=(swapXZ?objectNormal.zyx:objectNormal)*signs;
   `).replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed=(swapXZ?transformed.zyx:transformed)*signs;
   `)
  };
  return bank.facade={geometry:geo,material:mat,receiveShadow:template.receiveShadow}
 }
 // Indoor starts can face away from every street tile. Link the
 // instanced half-box program before the first look through the doors.
 function warmFacades(list){
  if(FramePace.adaptive){
   prepareColleges();
   if(colleges)list.push(colleges.mesh)
  }
  const keys=new Set();
  for(const bank of banks){
   if(!bank.form)continue;
   const o=facade(bank,bank.items[0].near),m=o.material;
   if(!m.userData.streetHalf)continue;
   const key=m.customProgramCacheKey();if(keys.has(key))continue;
   keys.add(key);
   const sample=new T.InstancedMesh(o.geometry,m,1);
   sample.setColorAt(0,new T.Color(0xffffff));sample.receiveShadow=o.receiveShadow;
   list.push(sample)
  }
 }
 // Aggressive LOD can first turn on a second into a drive. Use one
 // instance of the real skyline material in the loading pass so that
 // transition cannot start a new program or upload the whole atlas.
 function warmCrown(){
  for(const bank of banks){
   if(bank.type!=='elm'||!bank.options.middle)continue;
   const shape=bank.skyline??=Arbor.skyline(bank.options.species);
   if(!shape)continue;
   const o=new T.InstancedMesh(shape.geometry,shape.material,1);
   o.setColorAt(0,new T.Color(0xffffff));
   shape.refresh();
   return o
  }
 }
 function make(bank,view){
  const first=bank.items[0],root=new T.Group();
  root.visible=false;root.name='Street view';world.add(root);
  const proxy=template=>{
   if(!template||!template.material.visible)return null;
   // A mirror often sees hundreds of props from a bank of 240,000.
   // Allocate for the visible set, with room to grow at an aerial viewpoint.
   const cap=Math.min(bank.count,Math.max(768,Math.ceil(bank.count*(view?.022:.072))));
   const o=new T.InstancedMesh(template.geometry,template.material,cap);
   o.userData.limit=bank.count;
   o.name='View '+(bank.type||'props')+' / '+template.geometry.id;
   o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3),3);
   o.userData.transient=true;o.count=0;o.frustumCulled=false;
   o.receiveShadow=template.receiveShadow;o.castShadow=false;
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);
   o.instanceColor.setUsage(T.DynamicDrawUsage);
   root.add(o);return o
  };
  root.updateMatrixWorld=bank.parent.updateMatrixWorld;
  // A small hull reuses the hedge material and the visible instance
  // stream. Do not allocate a second copy of the entire garden.
  let far=first.far;
  if(!far&&bank.options.canopy){
   bank.hull??={geometry:bank.options.canopy(),material:first.near.material,receiveShadow:first.near.receiveShadow};
   far=bank.hull
  }
  const entry={root,a:proxy(view?first.near:facade(bank,first.near)),b:proxy(far),c:proxy(first.detail),mid:proxy(bank.options.middle)};
  if(!view&&bank.type==='elm'&&entry.mid){
   bank.skyline??=Arbor.skyline(bank.options.species);
   entry.distant=proxy(bank.skyline)
  }
  bank.cache[view]=entry;return entry
 }
 function grow(o){
  const cap=Math.min(o.userData.limit,o.count*2);
  function enlarge(attr){
   const a=new Float32Array(cap*attr.itemSize);a.set(attr.array);
   return new T.InstancedBufferAttribute(a,attr.itemSize).setUsage(T.DynamicDrawUsage)
  }
  const matrices=enlarge(o.instanceMatrix),colours=enlarge(o.instanceColor);
  // Retire only the two instance buffers. Source geometry is shared.
  o.dispose();o.instanceMatrix=matrices;o.instanceColor=colours
 }
 function put(o,m,c,j){
  const to=o.count;
  if(to===o.instanceMatrix.count)grow(o);
  const a=o.instanceMatrix.array,b=o.instanceColor.array;
  const u=to*16,p=j*16;
  a[u]=m[p];a[u+2]=m[p+2];a[u+5]=m[p+5];a[u+8]=m[p+8];a[u+10]=m[p+10];
  a[u+12]=m[p+12];a[u+13]=m[p+13];a[u+14]=m[p+14];a[u+15]=1;
  b[to*3]=c[j*3];b[to*3+1]=c[j*3+1];b[to*3+2]=c[j*3+2];
  o.count++
 }
 function upload(mesh,first=0){
  if(!mesh)return;
  mesh.visible=mesh.count>0;
  if(!mesh.visible||first>=mesh.count)return;
  for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
   // An earlier pass may not yet have reached the GPU.
   const ranges=attr.updateRanges;
   let start=first*attr.itemSize;
   if(ranges.length)start=Math.min(start,ranges[0].start);
   attr.clearUpdateRanges();attr.addUpdateRange(start,attr.itemSize*mesh.count-start);attr.needsUpdate=true
  }
 }
 // Dot a plane with the cell's furthest corner. The padding covers
 // both translation and rotation over the life of a cached index list.
 // Long, shallow rooftops often have a sphere taller than the street.
 function inCell(cell,dist){
  const {x,y,z,hx,hy,hz,radius}=cell;
  const r=radius+4.1+dist*.068,margin=2.23+.043*(dist+radius);
  for(let j=0;j<6;j++){
   const p=frustum.planes[j],n=p.normal;
   const d=n.x*x+n.y*y+n.z*z+p.constant;
   if(d< -r)return false;
   if(d< -margin&&d+margin+Math.abs(n.x)*hx+Math.abs(n.y)*hy+Math.abs(n.z)*hz<0)return false
  }
  return true
 }
 function inFrustum(x,y,z,r){
  for(let j=0;j<6;j++){
   const p=frustum.planes[j],n=p.normal;
   if(n.x*x+n.y*y+n.z*z+p.constant < -r)return false
  }
  return true
 }
 // A gentle speed-dependent zoom need not rebuild every street bank.
 // The maximum tilt of a side plane under perspective zoom is bounded
 // by dFoV / (2 sin FoV) for any aspect. Share the original angular
 // margin between that change and the change of camera orientation.
 function sameLens(q,cam){
  if(q.aspect!==cam.aspect||q.zoom!==cam.zoom)return false;
  const dot=1-Math.abs(q.look.dot(cam.quaternion));
  if(q.fov===cam.fov)return dot<.000125;
  if(cam.fov<35||cam.fov>121||q.fov<35||q.fov>121)return false;
  const room=.0316-.0153*Math.abs(cam.fov-q.fov);
  return room>0&&dot<room*room*.1249
 }
 function filter(bank,entry,pos,view,cam){
  // Reuse immutable instance buffers across slow head turns. Extra margins
  // below cover .9 m translation and a .032 rad rotation, also at the sides
  // of the viewport. Never share proxies across cameras or oblique mirrors.
  const load=FramePace.budget,level=FramePace.level;
  const cache=!view&&!RoomDepth.active&&!window.CampusAction?.active;
  if(!cache&&entry.pose)entry.pose.camera=null;
  if(cache){
   const q=entry.pose??={p:new V(),look:new T.Quaternion()};
   if(q.camera===cam&&q.load===load&&q.quality===quality&&
      q.snow===!!snowAmount.value&&q.p.distanceToSquared(pos)<.81&&sameLens(q,cam))return;
   q.camera=cam;q.quality=quality;q.load=load;q.fov=cam.fov;q.aspect=cam.aspect;q.zoom=cam.zoom;
   q.snow=!!snowAmount.value;q.p.copy(pos);q.look.copy(cam.quaternion)
  }
  const {a,b,c,mid}=entry;
  const id=RoomDepth.stamp;
  if(id&&!cache&&entry.id===id&&entry.load===load&&entry.quality===quality&&entry.snow===snowAmount.value)return;
  entry.id=id;entry.quality=quality;entry.load=load;entry.snow=snowAmount.value;
  if(a)a.count=0;if(b)b.count=0;if(c)c.count=0;if(mid)mid.count=0;
  const {type}=bank,trees=['pine','elm','limbs','fir','trunk','palm'].includes(type);
  // Lower costly intermediate tiers gradually on high-density displays.
  // Leave close geometry, the player's rig and fixed presets intact.
  const blend=FramePace.outdoor;
  const range=(low,normal,high)=>quality===1?normal+(low-normal)*blend:quality===0?low:high;
  const f=view?.365:range(.64,1,1.51)*(1-.081*level);
  const alt=Math.max(0,pos.y-height(pos.x,pos.z));
  const airborne=view?0:T.MathUtils.smoothstep(alt,43,254);
  const crown=type==='elm'||type==='pine'||type==='palm';
  const max=view?Math.min(328,bank.max*.47):lerp(
   Math.min(bank.max*f,trees?range(525,845,1200):range(710,1220,1610)),
   crown?D.r*2.89:bank.form?bank.max*(1.18-.064*level):bank.max*f,airborne);
  let nearRange=trees?Math.min(265*f,bank.threshold):bank.threshold*f;
  if(bank.options.grove)nearRange=view?47:range(112,174,255)/(1+Math.min(4,load)*.209);
  const specimen=!!bank.options.species;
  const spriteRange=specimen?max+17:mid?range(420,647,965)*(1.-.44*airborne)*(1-.103*level):0;
  let detail=bank.detail*f;
  switch(type){
   case 'elm':case 'pine':detail=range(42,76,125);break;
   case 'limbs':case 'fir':detail=range(21,36,74);break;
   case 'trunk':detail=range(24,47,88);break;
  }
  if(specimen&&type==='limbs'){
   nearRange=view?20:snowAmount.value&&bank.options.species!=='camphor'?[166,252,384][quality]:range(42,76,125)
  }
  if(view)detail=Math.min(detail,19.5);
  else if(level&&trees){detail*=1-.104*level;nearRange*=1-.098*level}
  if((!quality||blend>=.75)&&!bank.options.lowDetail)detail=0;
  const stems=type==='limbs'&&!specimen&&(!snowAmount.value||tropic);
  const twigRange=view?34:range(68,126,202);
  const forms=bank.form?f+airborne*.372:f;
  // Bound projected area from the three pairs of orthogonal sides.
  // Retain small details nearby and keep fine mode entirely unthresholded.
  const pixels=.5*Math.abs(cam.projectionMatrix.elements[5])*(renderer.getRenderTarget()?.height||renderer.domElement.height);
  const areaScale=(Math.max(370,pixels)/(view?3.2:quality===0?2.26+.51*level:1.23+.781*level))**2;
  const canopy=!!bank.hull;
  const smallLeaf=canopy&&FramePace.adaptive&&!CampusLens.active&&quality<2;
  const leafScale=smallLeaf?(pixels/(view?18:load>=2?12:8))**2:Infinity;
  if(canopy)nearRange=55;
  const bundle=b&&bank.options.triples&&quality<2&&FramePace.adaptive&&!CampusLens.active?
   Math.max(nearRange+19,view?87:Math.max(104,pixels*1.87/(4.5+Math.min(4,load)*.944)))**2:Infinity;
  // Far crowns are selected by angular size, including on high-DPI
  // displays. For ground-level walks preserve three-dimensional parallax
  // all the way through the foreground. Leave fixed presets unchanged.
  const distant=entry.distant;
  const farLeaves=!!(distant&&load&&FramePace.adaptive&&quality<2&&!CampusLens.active);
  const rangeFactor=specimen?1:alt>105?2.03:1.49;
  const farScale=(pixels/((load>=3?11.7:8.8)*rangeFactor))**2;
  if(distant){
   distant.count=0;
   if(farLeaves)bank.skyline.refresh()
  }
  const reach=(max+bank.span*.91+24)**2;
  for(const t of bank.items){
   if((t.x-pos.x)**2+(t.z-pos.z)**2>reach)continue;
   const mesh=t.near,s=mesh.boundingSphere;
   if(s&&!inFrustum(s.center.x,s.center.y,s.center.z,s.radius+26+(cache?max*.034:0)))continue;
   const m=mesh.instanceMatrix.array,col=mesh.instanceColor.array,project=t.projection;
   const lobes=bundle<Infinity&&t.lobes;
   for(let j=0;j<mesh.count;j++){
    const x=m[16*j+12],y=m[16*j+13],z=m[16*j+14],r=project[2*j];
    const d=(x-pos.x)**2+(y-pos.y)**2+(z-pos.z)**2;
    if(lobes){
     const k=lobes.index[j]-1;
     if(k>=0&&d>bundle){
      const matrix=lobes.m,L=matrix[16*k+12],H=matrix[16*k+13],Z=matrix[16*k+14],R=lobes.radius[k];
      if(d<(max+R)**2&&inFrustum(L,H,Z,R+1.5+(cache?.034*Math.sqrt(d):0))&&!RoomDepth.hidden(L,H,Z,R+1.44))put(b,matrix,lobes.color,k);
      j+=2;continue
     }
    }
    if(d>(max+r)**2||bank.form&&d>(project[j*2+1]*forms+r+46)**2||stems&&d>twigRange*twigRange)continue;
    if(t.area&&quality!==2&&d>44*44&&t.area[j]*areaScale<d)continue;
    if(!inFrustum(x,y,z,r+1.28+(cache?.034*Math.sqrt(d):0))||RoomDepth.hidden(x,y,z,r+1.28))continue;
    if(type==='tassel'&&d>(view?19:range(42,76,125))**2)continue;
    const dst=farLeaves&&d>186**2&&d>r*r*farScale?distant:c&&d<detail*detail?c:
     mid&&d<spriteRange*spriteRange&&(specimen||d>alt*alt*1.76)?mid:
     b&&d>nearRange*nearRange&&(!canopy||d>r*r*leafScale)?b:a;
    if(dst)put(dst,m,col,j)
   }
  }
  upload(a);upload(b);upload(c);upload(mid);upload(distant)
 }
 // Seats, cutlery and patrons are concentrated into a few very large
 // batches. Compact only the colour pass. Source groups remain available
 // for the next lens and picking. Each centre is computed in world space
 // from the actual instance matrix, including tilted beams and off-centre
 // character geometry. The proxy itself stays in the room's local frame.
 const rooms=new WeakMap(),temporary=[];
 function instanceLayer(source,parent,g=source.geometry){
  const proxy=new T.InstancedMesh(g,source.material,source.count);
  proxy.frustumCulled=false;proxy.visible=false;proxy.userData.transient=true;
  if(source.userData.live)proxy.userData.live=true;
  proxy.name='Visible '+source.name;
  proxy.receiveShadow=source.receiveShadow;proxy.renderOrder=source.renderOrder;
  proxy.instanceColor=new T.InstancedBufferAttribute(new Float32Array(source.count*3),3);
  proxy.instanceMatrix.setUsage(T.DynamicDrawUsage);proxy.instanceColor.setUsage(T.DynamicDrawUsage);
  parent.add(proxy);
  return proxy
 }
 function copySlot(dst,matrix,color,i){
  const h=dst.count++,a=dst.instanceMatrix.array,b=dst.instanceColor.array;
  for(let n=0;n<16;n++)a[16*h+n]=matrix[16*i+n];
  for(let n=0;n<3;n++)b[3*h+n]=color[3*i+n]
 }
 // University Town has many separately enterable rooms. Once their interiors
 // are hidden, the closed exterior shells share the same material. Transform
 // once and pack whole visible blocks into one draw. Leave the originals in
 // place for reflections, photographs and exports.
 let colleges;
 function prepareColleges(){
  if(colleges!==undefined)return;
  colleges=null;
  if(D.k!=='nus')return;
  const rows=[],m=new T.Matrix4();let count=0;
  for(const r of Venues.rooms){
   const src=r.outlineLOD;
   if(!src)continue;
   src.updateMatrixWorld(true);
   const bone=src.boundingSphere.clone().applyMatrix4(src.matrixWorld);
   const transforms=new Float32Array(src.count*16),pigment=new Float32Array(src.count*3);
   const size=new V(),order=[],thresholds=[];
   for(let i=0;i<src.count;i++){
    src.getMatrixAt(i,m);size.setFromMatrixScale(m);
    const w=size.x,h=size.y,d=size.z;
    const short=Math.min(w,h,d),long=Math.max(w,h,d);
    const width=Math.max(0,w+h+d-short-long);
    // Keep long narrow floor slabs as well as the large wall panels.
    const weight=Math.max(width,.529*Math.sqrt(width*long),long*.063);
    order.push({weight,i})
   }
   order.sort((a,b)=>b.weight-a.weight);
   for(let j=0;j<src.count;j++){
    const {weight,i}=order[j];
    src.getMatrixAt(i,m);m.premultiply(src.matrixWorld).toArray(transforms,j*16);
    for(let k=0;k<3;k++)pigment[3*j+k]=src.instanceColor.array[i*3+k];
    thresholds.push(weight)
   }
   rows.push({r,src,transforms,pigment,bone,thresholds,n:0});count+=src.count
  }
  if(!count)return;
  const shell=facade({form:true},rows[0].src);
  const mesh=instanceLayer({...shell,count,renderOrder:0,userData:{},name:'University Town'},world);
  mesh.count=0;colleges={rows,mesh}
 }
 function drawColleges(cam){
  prepareColleges();
  if(!colleges)return;
  const {mesh,rows}=colleges;
  let n=0,dirty=false;
  const load=FramePace.budget;
  const pixels=.5*Math.abs(cam.projectionMatrix.elements[5])*(renderer.getRenderTarget()?.height||renderer.domElement.height);
  const tol=load?(.59+.438*Math.min(4,load))/Math.max(1,pixels):0;
  for(const row of rows){
   const {r,src,transforms,pigment,bone,thresholds}=row,{x,y,z}=bone.center,d=bone.radius+.3;
   const keep=!r.root.visible&&inFrustum(x,y,z,d)&&!RoomDepth.hidden(x,y,z,d);
   let m=keep?src.count:0;
   if(keep&&tol){
    const edge=bone.center.distanceTo(cam.position)-d;
    if(edge>64){
     const min=Math.floor(edge*tol*6)/6;
     let lo=0,hi=src.count;
     while(lo<hi){
      const j=(lo+hi)>>1;
      if(thresholds[j]<min)hi=j;else lo=j+1
     }
     m=lo
    }
   }
   if(m!==row.n){row.n=m;dirty=true}
   if(!m)continue;
   if(dirty){
    mesh.instanceMatrix.array.set(transforms.subarray(0,m*16),n*16);
    mesh.instanceColor.array.set(pigment.subarray(0,m*3),n*3)
   }
   n+=m
  }
  mesh.count=n;mesh.visible=n>0;
  if(dirty)upload(mesh);
  temporary.push(mesh)
 }
 // The moving fleet uses a few campus-wide batches. Compact a separate
 // stream for each pass from the actual wheelbase transforms, including
 // pitch, roll and the extra parked coach. Never mutate simulation slots.
 const roadLayers=new WeakMap(),bodyBall=new T.Sphere(),bodyMatrix=new T.Matrix4();
 function sliceTraffic(){
  for(let group of fleet){
   for(let k=0;k<3;k++){
    const o=group.layer[k];
    if(!o.visible||!o.count||o.parent!==world)continue;
    if(!roadLayers.has(o)){
     if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
     const p=instanceLayer(o,world);
     p.name='Visible traffic / '+k;roadLayers.set(o,p)
    }
    const dst=roadLayers.get(o),m=o.instanceMatrix.array,c=o.instanceColor.array;
    dst.count=0;hide(o);
    for(let i=0;i<o.count;i++){
     // Near models and hidden vehicles zero out the old transform.
     const j=i*16;
     if(m[j]===0&&m[j+5]===0&&m[j+10]===0&&m[j+2]===0)continue;
     bodyMatrix.fromArray(m,j);
     bodyBall.copy(o.geometry.boundingSphere).applyMatrix4(bodyMatrix);
     const {x,y,z}=bodyBall.center,r=bodyBall.radius+.244;
     if(inFrustum(x,y,z,r)&&!RoomDepth.hidden(x,y,z,r))copySlot(dst,m,c,i)
    }
    upload(dst);temporary.push(dst)
   }
  }
 }
 // The seats and room fittings are static. Across turns and reflections
 // keep the identical prefix of source IDs and only stream the changed
 // tail. A colour change or an edited layout invalidates the whole row.
 function beginLayer(dst,changed){
  dst.sourceIds??=new Uint32Array(dst.instanceMatrix.count);
  dst.firstChanged=changed?0:dst.count;
  dst.count=0
 }
 function selectSlot(dst,matrix,color,i){
  const h=dst.count;
  if(h<dst.firstChanged){
   if(dst.sourceIds[h]===i){dst.count++;return}
   dst.firstChanged=h
  }
  dst.sourceIds[h]=i;copySlot(dst,matrix,color,i)
 }
 function interior(r,source){
  if(!source.geometry.boundingSphere)source.geometry.computeBoundingSphere();
  const base=source.geometry.boundingSphere;
  const ball=new T.Sphere(),m=new T.Matrix4();
  const seated=source.name==='餐厅 · 同学',extra=seated?.161:.043;
  const bins=new Map();
  const cloud=new Float32Array(source.count*4);
  for(let i=0;i<source.count;i++){
   source.getMatrixAt(i,m);ball.copy(base).applyMatrix4(m);
   let j=i*4,v=ball.center,sz=ball.radius+extra;
   const x=r.site.x+v.x*r.site.c-v.z*r.site.s,y=r.site.base+v.y,z=r.site.z+v.x*r.site.s+v.z*r.site.c;
   cloud[j]=x;cloud[j+1]=y;cloud[j+2]=z;cloud[j+3]=sz;
   const a=Math.floor(x/4),b=Math.floor(y/4),c=Math.floor(z/4);
   const index=(a*1024+b)*4096+c;
   let bin=bins.get(index);
   if(!bin){
    bin={x:a*4+2,y:b*4+2,z:c*4+2,r:0,list:[]};bins.set(index,bin)
   }
   bin.r=Math.max(bin.r,Math.hypot(x-bin.x,y-bin.y,z-bin.z)+sz);bin.list.push(i)
  }
  const hi=instanceLayer(source,r.root);
  const low=CampusSeating.low.get(source);
  const lo=seated?instanceLayer(source,r.root,ActorDetail.reduce(source.geometry,.042,ActorDetail.distant)):
   low?instanceLayer(source,r.root,low(true)):null;
  return {hi,lo,cloud,blocks:Array.from(bins.values()),count:source.count,version:source.instanceMatrix.version}
 }
 // Tiny batches are cheaper to submit intact, but a dozen different
 // materials behind a solid partition still cost a dozen draw calls.
 // A single potentially visible sphere preserves the whole batch.
 const smallCache=new WeakMap(),ballSmall=new T.Sphere(),matrixSmall=new T.Matrix4();
 function coveredBatch(r,o){
  const stamp=RoomDepth.rev;
  if(!stamp||o.userData.live||o.material.transparent||o.name.slice(0,5)!=='室内 · ')return false;
  if(o.position.lengthSq()>0||o.scale.x!==1||o.scale.y!==1||o.scale.z!==1||
    o.quaternion.x||o.quaternion.y||o.quaternion.z)return false;
  let info=smallCache.get(o);
  if(!info||info.version!==o.instanceMatrix.version||info.count!==o.count){
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
   const b=o.geometry.boundingSphere;
   const bounds=new Float32Array(o.count*4),s=r.site;
   for(let i=0,j=0;i<o.count;i++,j+=4){
    o.getMatrixAt(i,matrixSmall);ballSmall.copy(b).applyMatrix4(matrixSmall);
    const p=ballSmall.center;
    bounds[j]=s.x+p.x*s.c-p.z*s.s;bounds[j+1]=s.base+p.y;bounds[j+2]=s.z+p.x*s.s+p.z*s.c;
    bounds[j+3]=ballSmall.radius+.181
   }
   info={bounds,count:o.count,version:o.instanceMatrix.version};
   smallCache.set(o,info)
  }
  if(info.stamp===stamp)return info.hidden;
  info.stamp=stamp;
  const b=info.bounds;
  for(let i=0;i<b.length;i+=4){
   if(!inFrustum(b[i],b[i+1],b[i+2],b[i+3]))continue;
   if(!RoomDepth.hidden(b[i],b[i+1],b[i+2],b[i+3]))return info.hidden=false
  }
  return info.hidden=true
 }
 function sliceRoom(r,at,view,box=null,items=r.root.children){
  const level=view?9:[12,18,27][quality]-6*FramePace.outdoor;
  const budget=FramePace.budget;
  const threshold=view?6.9:budget>2?4.35:budget?3.2:0;
  const trim=(threshold/Math.max(430,renderer.domElement.height))**2;
  for(let k=items.length-1;k>=0;k--){
   const src=items[k];
   if(src.visible&&src.userData.roomBatch){sliceRoom(r,at,view,box,src.children);continue}
   if(!src.visible||!src.isInstancedMesh||!src.instanceColor||src.userData.transient)continue;
   const seating=CampusSeating.low.has(src);
   if(src.count<78&&src.name!=='餐厅 · 同学'&&!seating){
    if(!view&&coveredBatch(r,src))hide(src);
    continue
   }
   if(!seating&&!src.name.startsWith('室内 · ')&&src.name!=='餐厅 · 同学')continue;
   if(src.userData.live||src.position.lengthSq()>0||src.scale.x!==1||src.scale.y!==1||src.scale.z!==1||
     src.quaternion.x||src.quaternion.y||src.quaternion.z)continue;
   if(src.boundingSphere){
    const p=src.boundingSphere.center;
    if(!inFrustum(r.site.x+p.x*r.site.c-p.z*r.site.s,p.y+r.site.base,r.site.z+p.x*r.site.s+p.z*r.site.c,src.boundingSphere.radius+.281)){
     hide(src);continue
    }
   }
   hide(src);
   const earlier=rooms.get(src);
   if(!earlier||earlier.version!==src.instanceMatrix.version||earlier.count!==src.count){
    if(earlier){
     // The old layers own only the two instancing buffers.
     for(const mesh of [earlier.hi,earlier.lo])if(mesh){mesh.removeFromParent();mesh.dispose()}
    }
    rooms.set(src,interior(r,src))
   }
   const cache=rooms.get(src),{hi,lo,blocks,cloud}=cache;
   const stamp=RoomDepth.stamp;
   const furnishing=src.name==='室内 · sling'||src.name==='室内 · round';
   const near=furnishing?(budget>=3?7.45:budget?10.5:Infinity):level;
   if(stamp&&cache.stamp===stamp&&cache.level===level&&cache.trim===trim&&!src.userData.live&&
    cache.color===src.instanceColor.version&&cache.pose===src.instanceMatrix.version){
    temporary.push(hi);hi.visible=hi.count>0;
    if(lo){temporary.push(lo);lo.visible=lo.count>0}
    continue
   }
   cache.stamp=stamp;cache.level=level;cache.trim=trim;
   const paint=cache.color!==src.instanceColor.version;
   cache.color=src.instanceColor.version;cache.pose=src.instanceMatrix.version;
   beginLayer(hi,paint);if(lo)beginLayer(lo,paint);
   const matrix=src.instanceMatrix.array,color=src.instanceColor.array;
   for(let o of blocks){
    if(!inFrustum(o.x,o.y,o.z,o.r)||RoomDepth.hidden(o.x,o.y,o.z,o.r))continue;
    for(let i of o.list){
     const j=i*4,x=cloud[j],y=cloud[j+1],z=cloud[j+2],d=cloud[j+3];
     if(!inFrustum(x,y,z,d)||RoomDepth.hidden(x,y,z,d))continue;
     if(box){
      const l=i*16+12,u=matrix[l],v=matrix[l+2],h=matrix[l+1];
      if(u+d<box[0]||u-d>box[1]||v+d<box[2]||v-d>box[3]||h+d<box[4]||h-d>box[5])continue
     }
     const sq=(x-at.x)**2+(y-at.y)**2+(z-at.z)**2;
     if(trim&&sq>22*22&&d*d<sq*trim)continue;
     const dst=lo&&sq>near*near?lo:hi;
     selectSlot(dst,matrix,color,i)
    }
   }
   upload(hi,hi.firstChanged);temporary.push(hi);
   if(lo){upload(lo,lo.firstChanged);temporary.push(lo)}
  }
 }
 let shadowTarget,shadowCamera;
 function refreshShadows(){
  // Use the renderer's regular light and shadow lifecycle with a tiny, empty
  // view high above the world. Its directional shadow frustum follows the sun.
  if(!shadowCamera){
   shadowCamera=new T.OrthographicCamera(-.1,.1,.1,-.1,.1,.3);
   shadowCamera.position.set(0,4900,0);
   shadowTarget=new T.WebGLRenderTarget(1,1,{depthBuffer:false,stencilBuffer:false})
  }
  // Several batches deliberately disable frustum culling. Even an empty
  // 1 px view would compile their full colour shaders in linear space.
  // Keep the sun's depth passes, skip only this throwaway colour pass.
  const active=renderer.getRenderTarget(),direct=renderer.renderBufferDirect;
  renderer.renderBufferDirect=function(cam){
   if(cam!==shadowCamera)return direct.apply(this,arguments)
  };
  try{renderer.setRenderTarget(shadowTarget);renderer.render(scene,shadowCamera)}
  finally{renderer.renderBufferDirect=direct;renderer.setRenderTarget(active)}
 }
 // An enclosed start may face away from the only view of the street.
 // Collect materials through the real portal, using the normal culling
 // rules. Queue those links with the first frame, without a second draw.
 function firstExit(cam,room){
  const [x,X,y,Y,z]=room.exitSight.gaps[0],out=[];
  const eye=cam.clone(false);
  eye.lookAt(room.v((x+X)/2,Math.min(Y-.15,y+1.7),z));
  render(eye,0,out);
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  return out
 }
 function draw(cam,view,preview,extra){
  if(preview){
   scene.updateMatrixWorld();const seen=new Set();
   scene.traverseVisible(o=>{
    if(!o.isMesh||!o.layers.test(cam.layers)||o.isSkinnedMesh)return;
    const m=o.material;
    if(!m?.visible||seen.has(m)||!o.geometry?.attributes.position)return;
    if(o.frustumCulled&&!frustum.intersectsObject(o))return;
    seen.add(m);preview.push(o)
   });
   return
  }
  WarmView.queueVisible(cam,extra);SurfaceStream.draw(cam,view)
 }
 // Evaluate all four tyres together, using the nearest hub. Only swap
 // geometry for this lens. Steering, suspension and axle transforms stay
 // on their original nodes, including when driving backwards.
 function compactWheels(cam,preview,view){
  const car=Journey.display,sl=car?.roadster;
  if(!sl||sl.low||view||preview||!car.root.visible||FramePace.budget<2||
     CampusLens.active||SocialView.active||CampusAccess.active)return null;
  const p=cam.position;
  if(car.root.position.distanceToSquared(p)<3.85**2)return null;
  const width=renderer.domElement.height*Math.abs(cam.projectionMatrix.elements[5])*.358;
  const min=(width/(sl.smallRims?111:97))**2;
  for(const {hub} of sl.wheels){
   const m=hub.matrixWorld.elements;
   if((p.x-m[12])**2+(p.y-m[13])**2+(p.z-m[14])**2<min){
    sl.smallRims=false;return null
   }
  }
  sl.smallRims=true;
  const compact=sl.rollingParts();
  for(const {part,small} of compact)if(small)part.geometry=small;else hide(part);
  return compact
 }
 function render(cam,view=0,preview=null){
  const at=cam.position;
  if(!view&&!Journey.ready){
   draw(cam,view);return
  }
  // The cached directional map needs off-camera casters too. Bake it from the
  // original world once, then always draw the same street LOD on the colour pass.
  if(!view&&renderer.shadowMap.needsUpdate&&renderer.shadowMap.enabled&&sun.castShadow){
   refreshShadows()
  }
  cam.updateMatrixWorld(true);
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const follow=!view&&cam===window.Avatar?.lens&&Avatar.active&&Avatar.ready;
  const hall=Venues.arena;
  if(!view&&hall?.enclosed(cam)){
   try{
    for(const o of world.children)if(o!==hall.root&&o!==Venues.library?.wayline)hide(o);
    for(const p of StreetLife.people)if(p.rig&&(!p.indoor||follow&&atLens(p,at)||!inFrustum(p.x,p.y+.921,p.z,1.911)))hide(p.rig.root);
    for(const o of hall.shutters){o.visible=true;o.material.color.set(lights==='night'?0x1e3140:lights==='gold'?0xffd8aa:0xe4f5ff)}
    draw(cam,view)
   }finally{
    for(const item of suppressed)item.visible=true;suppressed.length=0;
    for(const o of hall.shutters)o.visible=false
   }
   return
  }
  let wheels;
  try{
   const room=Venues.current;
   const box=!view&&(room?.enclosedView?.(at,frustum)||room?.classrooms&&SeminarKit.sealed(room,at,frustum));
   if(box){
    const extra=!preview&&!WarmView.seenScreen&&FramePace.adaptive&&room.exitSight&&
     !renderer.getRenderTarget()&&renderer.extensions.has('KHR_parallel_shader_compile')?firstExit(cam,room):null;
    for(const o of world.children)if(o!==room.root)hide(o);
    for(const p of StreetLife.people){
     if(!p.rig)continue;
     const s=Venues.local(room.site,p);
     if(s.x<box[0]-.45||s.x>box[1]+.45||s.z<box[2]-.45||s.z>box[3]+.45||s.y<box[4]-.73||s.y>box[5]||follow&&atLens(p,at)||!inFrustum(p.x,p.y+.921,p.z,1.922))hide(p.rig.root)
    }
    sliceRoom(room,at,view,box);draw(cam,view,preview,extra);return
   }
   if(D.k==='seu'&&FramePace.adaptive&&quality<2&&!CampusLens.active)SEUFields.distant(at,hide);
   for(const r of Venues.rooms){
    if(!r.root.visible||r===Venues.current)continue;
    const q=Venues.local(r.site,at);
    // Long skywalks and linked wings share a surveyed origin. Their
    // visibility follows the occupied volume, including the remote end.
    const [cx,cy,cz,x,z]=r.viewBounds||[0,4.6,0,r===Venues.library?23:44,r===Venues.library?52:r===Venues.pool?21:39];
    const dist=Math.hypot(Math.max(0,Math.abs(q.x-cx)-x),Math.max(0,Math.abs(q.z-cz)-z));
    const overhead=Math.abs(q.y-cy);
    if(dist>(view?30:([43,65,102][quality]-19*FramePace.outdoor)*(1-.093*FramePace.level))||overhead>38)hide(r.root);
    if(dist>(view?22:[32,51,79][quality]-17*FramePace.outdoor))for(const d of r.doors)for(const [,o] of d.parts)hide(o)
   }
   RoomDepth.begin(cam,view);
   if(view!==3&&D.k==='nus'){
    if(!view&&quality<2&&FramePace.adaptive&&!CampusLens.active)drawColleges(cam);
    else for(const r of Venues.rooms)if(r.outlineLOD&&!r.root.visible){
     temporary.push(r.outlineLOD);r.outlineLOD.visible=true
    }
   }
   if(view!==3&&D.k==='nwpu')for(const r of Venues.rooms)if(r.shutterLOD&&!r.root.visible){
    temporary.push(r.shutterLOD);r.shutterLOD.visible=true
   }
   StreetShells.show(cam,view,inFrustum,temporary);
   HiveRange.select(cam,view,hide,temporary);
   StreetIndex.draw(cam,view,hide,inCell);
   sliceTraffic();
   for(const r of Venues.rooms)if(r.root.visible&&(r.viewBounds||RoomDepth.active&&r===Venues.engineering||
     quality<2&&r.root.position.x===r.site.x&&r.root.position.z===r.site.z))sliceRoom(r,at,view);
   for(const bank of banks){
    if(!bank.parent.visible)continue;
    hide(bank.parent);
    const entry=bank.cache[view]||make(bank,view);
    entry.root.visible=true;
    filter(bank,entry,at,view,cam)
   }
   for(const p of StreetLife.people){
    if(p.rig&&(follow&&atLens(p,at)||!inFrustum(p.x,p.y+.92,p.z,1.9)||RoomDepth.hidden(p.x,p.y+.92,p.z,2.16)||view&&(p.x-at.x)**2+(p.z-at.z)**2>(view===3?13:23)**2))hide(p.rig.root)
   }
   if(view){
    if(view!==1){hide(TyreTraces.dust);hide(TyreTraces.marks)}
    if(view===3){
     hide(waterMesh);
     for(const o of world.children)if(o.material?.userData?.surface||o.material===groundMaterial)hide(o);
     for(const room of Venues.rooms)if(room!==Venues.current)hide(room.root)
    }
    hide(precipitation);
    hide(meadow?.flower);hide(meadow?.grass);hide(meadow?.tips);
    for(const r of Venues.rooms)if(!r.viewBounds&&(r.site.x-at.x)**2+(r.site.z-at.z)**2>104**2)hide(r.root)
   }
   wheels=compactWheels(cam,preview,view);
   draw(cam,view,preview)
  }finally{
   if(wheels)for(const {part,original} of wheels)part.geometry=original;
   for(const item of suppressed)item.visible=true;suppressed.length=0;
   for(const o of temporary)o.visible=false;temporary.length=0;
   RoomDepth.stop();StreetIndex.finish();
   for(const bank of banks)if(bank.cache[view])bank.cache[view].root.visible=false
  }
 }
 return {source,render,reset,warmFacades,warmCrown}
})();
