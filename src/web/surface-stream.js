'use strict';
// A first encounter with a new coat or room must not wait for a driver link.
// Keep drawing the original mesh, skeleton, instance colours and UVs with a
// shared, lightweight surface while the regular shader compiles. Never change
// the materials on the scene graph, including for picking and photographs.
const SurfaceStream=(()=>{
 let painting=false,mirror=false,shore=false,available=false,direct=null,channel=0,states=[],pending=[],tasks=[],proxy=null,started=0,first=false;
 const primed=new WeakSet(),retiring=new Set();
 // ANGLE can still be polling the program when the last high-detail
 // car leaves view. Return immediately, then dispose after linking.
 function retire(m){
  if(available&&!contextLost){
   const links=renderer.properties.get(m).programs;
   if(links)for(const p of links.values()){
    if(p.program&&p.usedTimes===1&&p.isReady&&!p.isReady()){retiring.add(m);return}
   }
  }
  retiring.delete(m);m.dispose()
 }
 function drain(){
  for(const m of retiring)m.dispose();
  retiring.clear()
 }
 const group=new T.Group(),white=new T.Color(1,1,1);
 const fallback=()=>new T.ShaderMaterial({
  name:'Street · first light',side:T.DoubleSide,forceSinglePass:true,transparent:true,
  uniforms:{base:{value:new T.Vector4()},trim:{value:new T.Vector4()},ink:{value:null},tex:{value:new T.Matrix3()},
   lighting:{value:new V()},direction:{value:new V()},haze:{value:new T.Color()},flags:{value:new T.Vector4()}},
  vertexShader:`
   #include <common>
   #include <skinning_pars_vertex>
   attribute vec3 color;
   uniform vec3 lighting,direction;
   uniform vec4 base,flags,trim;
   uniform mat3 tex;
   varying vec4 tone;
   varying vec2 st;
   varying float range;
   void main(){
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    #include <project_vertex>
    vec3 n=transformedNormal*inversesqrt(max(.000001,dot(transformedNormal,transformedNormal)));
    float light=lighting.x+lighting.y*max(0.,dot(n,direction));
    vec3 pigment=mix(vec3(1.),color,flags.x);
    #ifdef USE_INSTANCING_COLOR
     pigment*=instanceColor;
    #endif
    vec3 tint=mix(base.rgb,trim.rgb,trim.w*(1.-smoothstep(.9,.968,position.y)));
    tone=vec4(tint*pigment*light,base.a);
    st=(tex*vec3(uv,1.)).xy;range=-mvPosition.z;
   }`,
  fragmentShader:aerialTransmittance+`
   #include <common>
   varying vec4 tone;
   varying vec2 st;
   varying float range;
   uniform vec4 flags;
   uniform vec3 haze;
   uniform sampler2D ink;
   void main(){
    vec4 col=tone;
    if(flags.y>.5)col*=texture2D(ink,st);
    // Ground is single-sided. From below a lake the two-sided preview
    // would otherwise show the buried satellite wash until linking ends.
    if(col.a<flags.z||(flags.z<0.&&!gl_FrontFacing))discard;
    gl_FragColor=vec4(mix(haze,col.rgb,campusAir(range,flags.w)),col.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 // A 352/480 px monitor can see the back of an entire neighbourhood
 // for the first time. Do not submit several full 2K atlases just for
 // a few pixels there. Already-resident maps use their original mip
 // chain. A disposable lower level serves the rear lens only.
 const monitors=new Map();
 function smallMap(a){
  if(!a||!mirror||!FramePace.adaptive||a.isRenderTargetTexture||a.isVideoTexture)return a;
  const img=a.image;
  if(!img||img.width*img.height<250000||renderer.properties.get(a).__webglTexture||
   !(img instanceof HTMLCanvasElement||img instanceof HTMLImageElement&&img.complete&&img.naturalWidth||
     window.ImageBitmap&&img instanceof ImageBitmap))return a;
  let record=monitors.get(a);
  if(record&&record.version===a.version)return record.texture;
  if(record){record.texture.dispose();monitors.delete(a);return a}
  if(monitors.size>=96)return a;
  const f=256/Math.max(img.width,img.height);
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.width*f));canvas.height=Math.max(1,Math.round(img.height*f));
  const ctx=canvas.getContext('2d');if(!ctx)return a;
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const tex=new T.CanvasTexture(canvas);
  tex.name='Parking monitor';tex.colorSpace=a.colorSpace;
  tex.wrapS=a.wrapS;tex.wrapT=a.wrapT;tex.flipY=a.flipY;tex.premultiplyAlpha=a.premultiplyAlpha;
  monitors.set(a,{version:a.version,texture:tex});return tex
 }
 function reset(){
  for(const r of monitors.values())r.texture.dispose();
  monitors.clear();
  states=[];pending.length=tasks.length=started=0;
  available=!contextLost&&!renderer.getContext().isContextLost()&&!!renderer.extensions.has('KHR_parallel_shader_compile');
  if(proxy){proxy.uniforms.ink.value=null;proxy.dispose();proxy=null}
 }
 function warm(cam){
  if(!available)return;
  proxy??=fallback();
  const g=new T.BoxGeometry(),o=new T.InstancedMesh(g,proxy,1);
  o.setColorAt(0,white);
  const bare=new T.InstancedMesh(g,proxy,1);
  group.children=[new T.Mesh(g,proxy),new T.SkinnedMesh(g,proxy),o,bare];
  const last=renderer.getRenderTarget();
  const aux=reflectionTarget||new T.WebGLRenderTarget(1,1);
  try{
   renderer.setRenderTarget(null);renderer.compile(group,cam,scene);
   renderer.setRenderTarget(aux);renderer.compile(group,cam,scene)
  }finally{
   renderer.setRenderTarget(last);
   if(!reflectionTarget)aux.dispose();
   group.children=[];o.dispose();bare.dispose();g.dispose()
  }
 }
 // Three queries locations and shader logs on first use. Do that just
 // after a frame boundary, before any new colour / shadow commands have
 // been submitted. A query from a draw call may otherwise drain the GPU.
 function prime(){
  if(retiring.size)for(const m of retiring)retire(m);
  if(!proxy||!available||quality===2||document.hidden)return;
  const end=performance.now()+1.58;
  for(const p of renderer.info.programs){
   if(primed.has(p)||!p.program||!p.isReady?.()||!p.getUniforms)continue;
   p.getUniforms();primed.add(p);
   if(performance.now()>end)break
  }
 }
 // Thousands of immutable children live in inactive rooms and tile banks.
 // Leave the hierarchy alone outside colour passes (export, picking, sun).
 function gate(force){
  if(!painting||this.visible)T.Group.prototype.updateMatrixWorld.call(this,force)
 }
 function prepare(){
  for(const r of Venues.rooms){
   const g=r.root;
   if(g.isGroup&&g.updateMatrixWorld===T.Group.prototype.updateMatrixWorld)g.updateMatrixWorld=gate
  }
  if(!Wardrobe.ready||contextLost)return;
  // Upload common surface maps while the loading curtain is still up.
  // The driver's first turn should not have to decode seven bitmaps at once.
  const maps=new Set();
  const add=m=>{if(m?.map?.image&&m.map.image.width>=256)maps.add(m.map)};
  for(const m of Wardrobe.materials.values())add(m);
  for(const root of Portraits.models.values())root.traverse(o=>add(o.material));
  for(const map of maps)renderer.initTexture(map);
 }
 const swatches={ivy:0x566574,noir:0x353844,denim:0x597894,studio:0x4c6161,club:0xe9e2ca,utility:0x73786c,tennis:0xdbdfd5,gig:0x465061};
 const accent=new T.Color(),pane=new T.Color(0x446173);
 function temporary(m,wearer,rear=false){
  const t=proxy,u=t.uniforms,a=m.map?.isTexture?m.map:null;
  const c=m.uniforms?.skyMap?pane:m.userData.collection?accent.setHex(swatches[m.userData.collection]||0x839495):m.color||white;
  u.base.value.set(c.r,c.g,c.b,m.transparent?Math.min(m.opacity,.75):m.opacity);
  u.trim.value.set(0,0,0,0);
  if(shore&&m.emissive&&m.emissiveIntensity>0){
   const e=m.emissive,k=m.emissiveIntensity;
   u.base.value.x+=e.r*k;u.base.value.y+=e.g*k;u.base.value.z+=e.b*k
  }
  if(wearer&&m.userData.collection){
   const style=m.userData.collection;
   if(style!=='noir'&&style!=='tennis')accent.lerp(wearer.clothing.value,.5);
   u.base.value.set(accent.r,accent.g,accent.b,1);
   accent.setHex(style==='tennis'?0xdce0d2:style==='denim'?0x305378:style==='gig'?0x292735:0x374150);
   u.trim.value.set(accent.r,accent.g,accent.b,1)
  }
  u.flags.value.set(m.vertexColors?1:0,a?1:0,m===groundMaterial?-1.:m.alphaTest||0,scene.fog.density);
  u.ink.value=rear?smallMap(a):a;
  if(a){if(a.matrixAutoUpdate)a.updateMatrix();u.tex.value.copy(a.matrix)}
  // Keep the compiled 'opaque' flag constant. Ordering still follows
  // the original render list. Blending can change without a new program.
  t.blending=m.transparent?m.blending:T.NoBlending;
  t.depthWrite=m.depthWrite;t.depthTest=m.depthTest;
  t.polygonOffset=m.polygonOffset;t.polygonOffsetFactor=m.polygonOffsetFactor;t.polygonOffsetUnits=m.polygonOffsetUnits;
  t.uniformsNeedUpdate=true;return t
 }
 const center=new V();
 function farFromEye(o,sphere){
  center.copy(sphere.center).applyMatrix4(o.matrixWorld);
  const lens=Avatar.camera||camera;
  return center.distanceToSquared(lens.position)>(sphere.radius*o.matrixWorld.getMaxScaleOnAxis()+54)**2
 }
 function rearAtlas(o,cam){
  // Keep the road, people, wheels and nearby obstructions at original
  // resolution. The sphere encloses the entire batch, not just its origin.
  if(o.isSkinnedMesh||o.isInstancedMesh)return false;
  const b=o.geometry?.boundingSphere;if(!b)return false;
  const near=12+b.radius*o.matrixWorld.getMaxScaleOnAxis();
  if(center.copy(b.center).applyMatrix4(o.matrixWorld).distanceToSquared(cam.position)>near*near)return true;
  const g=o.geometry;
  if(!g.boundingBox&&g.attributes.position?.count<12000)g.computeBoundingBox();
  return !!g.boundingBox&&area.copy(g.boundingBox).applyMatrix4(o.matrixWorld).distanceToPoint(cam.position)>12
 }
 function choose(o,m,cam){
  // A small reversing monitor should not link a second set of every
  // campus surface. Retain the driver's geometry, tint, maps and alpha.
  if(mirror&&m!==groundMaterial&&m!==roofMat&&!m.userData.surface&&!wallMaterials.includes(m))
   return temporary(m,null,m.map&&rearAtlas(o,cam));
  // A new shoreline may first enter the picture half way through a
  // turn. Keep the linked terrain, facade and sky programs. For all
  // smaller details, share a water-only lighting path instead of linking
  // a linear-output variant of every sign, eyelash and sleeve. Retain
  // their own geometry, textures, colour, cut-outs and skin weights.
  if(shore&&m!==groundMaterial&&m!==roofMat&&!wallMaterials.includes(m)&&!m.uniforms?.skyMap)
   return temporary(m,o.isSkinnedMesh?ActorDetail.wearer.get(o):null);
  // A distant outfit still uses its own rig, mesh, UVs and colour. The
  // cloth micro-pattern is subpixel there. Never substitute in close-ups.
  if(o.isSkinnedMesh&&m.userData.garment&&FramePace.budget>=2&&!SocialView.active){
   const actor=ActorDetail.wearer.get(o);
   if(actor?.simple&&!actor.owner?.self&&!actor.owner?.inTalk&&!actor.owner?.companion&&!actor.field)
    return temporary(m,actor)
  }
  const id=channel+(o.isInstancedMesh?o.instanceColor?2:3:o.isSkinnedMesh?1:0);
  const bank=states[id]??=new WeakMap();
  let s=bank.get(m);
  // Three changes the version twice per frame while drawing the back
  // and front of a transparent pane. Treat the two sides as one lease.
  if(s&&(s.version===m.version||m.transparent&&!m.forceSinglePass)){
   if(s.ready)return m;
   if(s.program?.program){
    if(!primed.has(s.program))return temporary(m);
    if(s.pair)for(const p of s.pair.values())if(p.program&&!primed.has(p))return temporary(m);
    s.ready=true;return m
   }
   if(s.queued)return temporary(m)
  }
  if(first){
   // Keep the foreground, actors, glass and vehicles intact on the first
   // frame. A distant annex should not block input on a PBR shader link.
   const sphere=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere;
   const distant=FramePace.adaptive&&o.parent===world&&m.isMeshStandardMaterial&&
    !m.userData.surface&&!m.transparent&&sphere&&farFromEye(o,sphere);
   if(!distant){bank.set(m,{version:m.version,ready:true});return m}
  }
  // Bound the number of new links and never keep an invisible backlog
  // across a teleport. The next pass will request any remaining materials.
  // A junction can reveal several furnished rooms at once. Even an
  // asynchronous link has a CPU cost on integrated graphics. Keep showing
  // their original geometry with the proxy while resolving the materials.
  const budget=!first&&FramePace.adaptive?(FramePace.budget>=2?2:5):16;
  if(tasks.length>=budget)return temporary(m);
  s={version:m.version,queued:true,ready:false};
  bank.set(m,s);tasks.push(o);pending.push(s);
  return temporary(m)
 }
 // In a 352 or 480 px reversing display, decals beyond the parking
 // area flatten to a narrow strip. Keep their base surface. Never load
 // a new stadium atlas or tiny prop solely for that strip of the mirror.
 const area=new T.Box3();
 function rearDetail(cam,o,g,m){
  const ball=g.boundingSphere;
  if(!ball||o.isSkinnedMesh||o.isInstancedMesh||!o.isMesh&&!o.isLine)return true;
  const r=ball.radius*o.matrixWorld.getMaxScaleOnAxis();
  const d=center.copy(ball.center).applyMatrix4(o.matrixWorld).distanceTo(cam.position)-r;
  if(d<96)return true;
  if(o.isLine||r<d*.012)return false;
  if(!m.map||m.transparent||(m.alphaTest&&!m.polygonOffset)||m===groundMaterial||m===roofMat||m.userData.surface)return true;
  if(!g.boundingBox&&g.attributes.position?.count<12000)g.computeBoundingBox();
  if(!g.boundingBox)return true;
  area.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
  return area.max.y-area.min.y>Math.min(5,Math.max(2,r*.06))
 }
 function submit(cam,sc,g,m,o,part){
  if(mirror&&m.userData.parkingGuide)return direct.call(renderer,cam,sc,g,m,o,part);
  if(mirror&&sc===scene&&FramePace.adaptive&&!rearDetail(cam,o,g,m))return;
  if(sc===scene&&o.isMesh&&m===o.material&&m.colorWrite&&(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial||m.isShaderMaterial&&m.uniforms.skyMap)&&
     !m.userData.streetHalf&&!m.transmission&&!o.morphTargetInfluences&&!o.isBatchedMesh)m=choose(o,m,cam);
  return direct.call(renderer,cam,sc,g,m,o,part)
 }
 function draw(cam,view=0){
  if(!proxy||!available||!Journey.ready||contextLost||CampusLens.active||quality===2){
   painting=Journey.ready&&!contextLost&&!CampusLens.active&&quality!==2;
   try{renderer.render(scene,cam)}finally{painting=false}
   return
  }
  mirror=view===1&&!!renderer.getRenderTarget();
  shore=view===2&&FramePace.adaptive;
  channel=(renderer.getRenderTarget()?4:0)+(renderer.shadowMap.enabled?8:0);
  // The first reverse camera or reflection can appear mid-turn. Never
  // wait for a full mirror's worth of materials on the input thread.
  first=!renderer.getRenderTarget()&&!started;
  if(first)started=1;
  const u=proxy.uniforms;
  u.haze.value.copy(scene.fog.color);
  u.lighting.value.set(.31*skyLight.intensity,.258*sun.intensity,0);
  u.direction.value.copy(sun.position).sub(sun.target.position).transformDirection(cam.matrixWorldInverse);
  painting=true;direct=renderer.renderBufferDirect;renderer.renderBufferDirect=submit;
  try{renderer.render(scene,cam)}
  finally{
   painting=false;renderer.renderBufferDirect=direct;direct=null;
   if(tasks.length){
    group.children=tasks;
    try{
     if(!contextLost)renderer.compile(group,cam,scene);
     for(let i=0;i<tasks.length;i++){
      const entry=pending[i],program=renderer.properties.get(tasks[i].material).currentProgram;
      entry.queued=false;entry.program=program;
      const variants=renderer.properties.get(tasks[i].material).programs;
      if(variants?.size>1)entry.pair=variants;
      entry.ready=!program?.isReady
     }
    }finally{group.children=[];tasks.length=pending.length=0}
   }
  }
 }
 // Share the first pedestrian's rig and vertex layout for a scissored
 // startup draw. No separate skeleton or geometry needs to be disposed.
 function skinSample(o){
  const sample=o.clone(false);
  sample.material=proxy;
  return sample
 }
 return {reset,warm,prepare,draw,prime,skinSample,retire,drain,get ready(){return !!proxy&&available}}
})();
