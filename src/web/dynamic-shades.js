'use strict';
// Separate the small, moving cast from the static campus shadow map. This pass
// reuses posed skinning matrices, so the shadow follows the *actual* limbs.
// Orthographic projection onto real ground receivers respects hills and steps.
const ContactLight=(()=>{
 const mask=new T.Scene(),lamp=new T.OrthographicCamera(-1,1,1,-1,1,260);
 mask.background=new T.Color(0);
 const mono=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,depthTest:false,depthWrite:false});
 const transform={value:new T.Matrix4()},level={value:0},buffer={value:null},extent={value:0};
 const mode={value:0},floorY={value:0};
 let target=null,cache=new WeakMap(),N=0;
 function reset(){
  for(const g of outfits.values())g.dispose();outfits.clear();
  mask.clear();VergeShade.reset();cache=new WeakMap();level.value=0;
  if(target){target.dispose();target=null;buffer.value=null;N=0}
 }
 function project(s,indoor=false){
  Object.assign(s.uniforms,{castMap:buffer,castSpace:transform,castStrength:level,castTexel:extent,castInterior:mode,castFloor:floorY});
  if(indoor)s.vertexShader='varying vec3 castPos;\n'+s.vertexShader.replace('#include <project_vertex>','castPos=(modelMatrix*vec4(roomPos,1.)).xyz;\n#include <project_vertex>');
  s.fragmentShader=(indoor?'varying vec3 castPos;\n':'')+`
   uniform mat4 castSpace;
   uniform float castStrength,castTexel,castInterior,castFloor;
   uniform sampler2D castMap;
   float silhouette(vec3 p){
    if(castStrength<.01||${indoor?'castInterior<.5||abs(p.y-castFloor)>2.3':'castInterior>.5'})return 0.;
    vec2 uv=(castSpace*vec4(p,1.)).xy;
    float e=max(abs(uv.x),abs(uv.y));
    if(e>.995)return 0.;
    uv=uv*.5+.5;
    vec2 a=vec2(.87,.51)*castTexel,b=vec2(-a.y,a.x);
    float k=texture2D(castMap,uv).r*.32;
    k+=.17*(texture2D(castMap,uv+a).r+texture2D(castMap,uv-a).r+texture2D(castMap,uv+b).r+texture2D(castMap,uv-b).r);
    return k*(1.-smoothstep(.68,.99,e))*castStrength;
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=vec3(1.)-vec3(1.,.947,.803)*silhouette(${indoor?'castPos':'vPlace'});
   #include <opaque_fragment>
  `)
 }
 function cast(o,skin=false,geometry=null){
  if(!o.isMesh||!o.visible||!o.geometry)return;
  let copy=cache.get(o);
  if(!copy){
   copy=o.isSkinnedMesh?new T.SkinnedMesh(o.geometry,mono):new T.Mesh(o.geometry,mono);
   if(o.isSkinnedMesh)copy.bind(o.skeleton,o.bindMatrix);
   copy.frustumCulled=false;copy.matrixAutoUpdate=false;
   cache.set(o,copy)
  }
  let g=geometry||o.geometry;
  if(skin&&o.isSkinnedMesh){
   const code=o.material.name;
   const pitch=code==='hands'?.026:code.endsWith('-skin')?.025:.047;
   g=ActorDetail.reduce(g,pitch,ActorDetail.distant)
  }
  if(copy.geometry!==g)copy.geometry=g;
  copy.matrix.copy(o.matrixWorld);copy.matrixWorldNeedsUpdate=true;mask.add(copy)
 }
 // Clothes, shoes and skin share one skeleton and bind transform.
 // A contact map needs only position and weights. Reuse each outfit across
 // wearers, including changes of colour, until the campus is unloaded.
 const outfits=new Map(),pieces=[];
 function silhouette(list){
  const key=list.map(x=>x.id).join('/');
  let out=outfits.get(key);
  if(out)return out;
  const count=list.reduce((n,g)=>n+g.attributes.position.count,0);
  const faces=list.reduce((n,g)=>n+g.index.count,0);
  out=new T.BufferGeometry();
  for(const what of ['position','skinIndex','skinWeight']){
   const attr=list[0].attributes[what],size=attr.itemSize,Type=attr.array.constructor;
   const data=new Type(size*count);
   let p=0;
   for(const g of list){
    const a=g.attributes[what].array;data.set(a,p);p+=a.length
   }
   out.setAttribute(what,new T.BufferAttribute(data,size,attr.normalized))
  }
  const ix=count>65534?new Uint32Array(faces):new Uint16Array(faces);
  let at=0,base=0;
  for(const g of list){
   const a=g.index.array;
   for(let j=0;j<a.length;j++)ix[at++]=a[j]+base;
   base+=g.attributes.position.count
  }
  out.setIndex(new T.BufferAttribute(ix,1));
  outfits.set(key,out);return out
 }
 function fabric(a){
  let source=null,first;
  pieces.length=0;
  a.body.traverseVisible(o=>{
   if(!o.isSkinnedMesh){if(o===a.gear)cast(o);return}
   const g=ActorDetail.caster.get(o),attr=g?.attributes;
   if(!g?.index||!attr.skinWeight||!attr.skinIndex||o.morphTargetInfluences||
      source&&(source.skeleton!==o.skeleton||!o.bindMatrix.equals(source.bindMatrix)||
      !o.matrixWorld.equals(source.matrixWorld)||attr.skinWeight.array.constructor!==first.skinWeight.array.constructor||
      attr.skinIndex.array.constructor!==first.skinIndex.array.constructor||
      attr.skinWeight.normalized!==first.skinWeight.normalized||attr.skinIndex.normalized!==first.skinIndex.normalized)){
    cast(o,!a.distant);return
   }
   if(!source){source=o;first=attr}
   const code=o.material.name,pitch=code==='hands'?.026:code.endsWith('-skin')?.025:.047;
   pieces.push(ActorDetail.reduce(g,pitch,ActorDetail.distant))
  });
  if(source)cast(source,false,pieces.length===1?pieces[0]:silhouette(pieces));
  pieces.length=0
 }
 function body(a){
  if(!a||!a.root.visible)return;
  a.root.updateMatrixWorld(true);
  if(a.fit&&FramePace.adaptive&&quality<2&&!CampusLens.active)fabric(a);
  else a.body.traverseVisible(o=>{if(o.isSkinnedMesh||o===a.gear)cast(o,!!a.fit&&!a.distant)});
  if(a.cycle){cast(a.cycle.bicycle);cast(a.cycle.helmet)}
  if(a.umbrella?.visible)cast(a.umbrella)
 }
 function step(){
  level.value=0;
  if(!StreetLife.active||!Journey.ready||!window.ready)return;
  const pos=Journey.driving?Journey.display.root.position:camera.position;
  const room=Venues.current;
  const indoors=walking&&!!room;
  if(!indoors&&pos.y-height(pos.x,pos.z)>19)return;
  const modest=FramePace.budget>=2;
  const size=modest?512:[512,1024,1536][quality],radius=indoors?15:modest?21:[21,26,38][quality];
  if(!target||N!==size){
   target?.dispose();target=new T.WebGLRenderTarget(size,size,{magFilter:T.LinearFilter,minFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false});
   target.texture.name='Nearby shadow coverage';target.texture.generateMipmaps=false;
   N=size;buffer.value=target.texture
  }
  mask.clear();
  mode.value=+indoors;floorY.value=pos.y-1.67;
  const center=new V().copy(pos),heading=Journey.driving?Journey.car.h:yaw;
  center.x+=Math.sin(heading)*radius*.23;center.z-=Math.cos(heading)*radius*.23;
  const close=(o,r=.95)=>Math.abs(center.x-o.x)<radius*r&&Math.abs(center.z-o.z)<radius*r;
  if(!indoors&&Journey.car&&close(Journey.car,1.5)){
   const vehicle=Journey.display;
   vehicle.root.updateMatrixWorld(true);
   vehicle.body.traverseVisible(o=>{
    if(!o.isMesh||o.isSkinnedMesh)return;
    if(/^(paint|tire|glass|trim_matte_body)/.test(o.material?.name))cast(o)
   })
  }
  if(!indoors){
   for(const t of RoadFleet.shown){
    if(!t.proxy||!close(t,1.26))continue;
    const car=t.proxy;car.root.updateMatrixWorld(true);
    // A texel of the moving contact mask covers about 8 cm at 512 px.
    // Use the same 4.5 cm silhouette as the rolling traffic LOD. The
    // nearby body in the colour pass keeps its panel and tyre detail.
    const coarse=modest&&FramePace.adaptive&&!CampusLens.active&&!SocialView.active;
    cast(car.hull,false,coarse?car.model.street:null);cast(car.glass)
   }
  }
  if(Avatar.active)body(Avatar.rig);
  for(const p of StreetLife.people){
   if(!close(p,1.12)||indoors!==!!p.indoor||indoors&&Math.abs(p.y-floorY.value)>2.9)continue;
   body(p.rig)
  }
  if(!indoors)VergeShade.cast(mask,center,radius);
  if(!mask.children.length)return;
  const dir=indoors?new V(-.35,1,-.19):lights==='night'?new V(-.34,1,.53):lightAxis.clone();
  dir.normalize();
  lamp.position.copy(center).addScaledVector(dir,105);lamp.lookAt(center);
  Object.assign(lamp,{left:-radius,right:radius,top:radius,bottom:-radius});
  lamp.updateProjectionMatrix();lamp.updateMatrixWorld(true);
  transform.value.multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse);
  extent.value=(indoors?1.71:1.09)/N;
  const old=renderer.getRenderTarget(),pending=renderer.shadowMap.needsUpdate;
  renderer.shadowMap.needsUpdate=false;
  try{
   renderer.setRenderTarget(target);renderer.render(mask,lamp)
  }finally{
   renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=pending
  }
  level.value=indoors?.32:lights==='night'?.24:winter?.37:lights==='gold'?.54:.515
 }
 return {step,project,reset,vegetation:{castLawnSpace:transform,castLawnMap:buffer,castLawn:level}}
})();
