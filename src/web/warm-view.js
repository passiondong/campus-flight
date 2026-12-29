'use strict';
// Queue the near street shaders using the existing meshes and the actual
// lights. The browser can link programs in parallel while the first aerial
// view is interactive. No extra network requests and no second world.
const WarmView={
 // Queue shader links in groups before the first draw reads the status of
 // any one program. Use the real camera, output target and scene lights.
 // Renderer diagnostics remain enabled. Lazy materials keep their normal path.
 seenScreen:false,seenTarget:false,
 queueVisible(cam,extra){
  const key=renderer.getRenderTarget()?'seenTarget':'seenScreen';
  if(this[key])return;
  if(key==='seenTarget'&&quality<2&&!CampusLens.active&&SurfaceStream.ready)return;
  this[key]=true;
  if(contextLost||!renderer.extensions.has('KHR_parallel_shader_compile'))return;
  const items=[],warm=[],walkup=[],seen=new Set(),frustum=new T.Frustum(),pv=new T.Matrix4();
  scene.updateMatrixWorld();cam.updateMatrixWorld();
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  scene.traverseVisible(o=>{
   if(!(o.isMesh||o.isLine||o.isPoints)||!o.layers.test(cam.layers))return;
   const m=o.material;
   if(!m||Array.isArray(m)||!m.visible||seen.has(m)||!o.geometry?.attributes?.position)return;
   if(o.frustumCulled&&!frustum.intersectsObject(o))return;
   seen.add(m);items.push(o)
  });
  if(extra)for(const o of extra){
   if(seen.has(o.material))continue;
   seen.add(o.material);items.push(o);warm.push(o)
  }
  // A street performance may be just outside the first field of view.
  // Link nearby skin, costume and instrument shaders with the first view
  // instead of waiting for the camera to pan across them.
  if(quality<2&&StreetLife.active){
   let count=0;
   if(walking||Journey.driving)for(const p of StreetLife.extras){
    if(!p.site||(p.x-camera.position.x)**2+(p.z-camera.position.z)**2>(Journey.driving?55:39)**2)continue;
    if(count++>=6)break;
    if(!p.rig){
     Promenade.day(p);
     const actor=ActorArt.get(p.model,p);
     actor.style(p);ActorDetail.choose(actor,true,false);walkup.push(actor)
    }
    const actor=p.rig||walkup.at(-1);
    actor.root.traverseVisible(o=>{
     const m=o.material;
     if(!o.isMesh||!m||!m.visible||seen.has(m)||!o.geometry?.attributes?.position)return;
     if(actor.simple&&FramePace.budget>=2&&m.userData.garment)return;
     seen.add(m);items.push(o);warm.push(o)
    })
   }
   if(count){const stage=StageKit.preview();if(stage&&!seen.has(stage.material)){items.push(stage);warm.push(stage)}}
  }
  const list=new T.Group();let sample;
  try{
   if(key==='seenScreen'&&quality<2&&StreetLife.active&&(walking||Journey.driving))
    this.warmClothes(items,warm,walkup);
   // A water shader can stay linked but untranslated until its first
   // draw. Keep the full shader on a cold turn by drawing it once into
   // the startup scissor, even if the first lens is behind a hill.
   if(key==='seenScreen'&&FramePace.adaptive&&waterMesh&&!seen.has(waterMesh.material)){
    const surface=new T.Mesh(waterMesh.geometry,waterMesh.material);
    items.push(surface);warm.push(surface)
   }
   if(key==='seenScreen'&&FramePace.adaptive){
    // A street corner can hide some road materials. Prime the common
    // terrain and pavement samplers in the same tiny startup pass. A
    // four-vertex proxy avoids uploading the street geometry twice.
    if((walking||Journey.driving)&&D.k!=='seu'&&!Venues.current?.exitSight){
     for(const b of StreetIndex.banks){
      const m=b.mat;
      if(!(m===groundMaterial||m.userData.surface)||seen.has(m))continue;
      if(!sample){
       sample=new T.PlaneGeometry(1,1);
       sample.setAttribute('color',new T.BufferAttribute(new Float32Array(12).fill(1),3))
      }
      const patch=new T.Mesh(sample,m);
      patch.receiveShadow=b.source.receiveShadow;
      seen.add(m);items.push(patch);warm.push(patch)
     }
    }
    const jets=new Set();
    for(const o of StreetIndex.waterFx||[]){
     const fade=o.userData.waterFade;
     if(seen.has(o.material)||fade>0&&jets.has(fade))continue;
     if(fade>0)jets.add(fade);
     const sprite=o.isPoints?new T.Points(o.geometry,o.material):new T.Mesh(o.geometry,o.material);
     items.push(sprite);warm.push(sprite)
    }
   }
   if(!items.length)return;
   list.children=items;
   renderer.compile(list,cam,scene);
   if(key==='seenScreen'&&quality<2)this.secondary(cam);
   renderer.getContext().flush();
   if(warm.length&&!contextLost&&key==='seenScreen')this.preroll(cam,warm)
  }finally{
   list.children=[];sample?.dispose();
   for(const a of walkup)ActorArt.release(a)
  }
 },
 // Some drivers wait for the first garment draw even after linking.
 // Warm each visible style once, along with the two common summer kits.
 // Pooled actors go back in queueVisible's finally, even if a link fails.
 warmClothes(items,warm,walkup){
  if(!Wardrobe.ready||!FramePace.adaptive)return;
  const styles=new Set(warm.map(o=>o.material?.customProgramCacheKey?.()));
  for(const o of items){
   if(!o.isSkinnedMesh||!o.material.userData.garment)continue;
   const id=o.material.customProgramCacheKey();
   if(styles.has(id))continue;
   styles.add(id);warm.push(o)
  }
  const known=new Set(items.filter(o=>o.material.userData.training&&
   !o.material.customProgramCacheKey().includes('.guest.')).map(o=>o.material.name));
  for(const face of ['lan','kai']){
   if(known.has('Summer / '+face)||!Wardrobe.models.get(face)?.coast)continue;
   const person={face,outfit:11,outreach:11};
   const rig=ActorArt.get('walker',person);
   walkup.push(rig);Atelier.change(rig,person);
   // The first nearby walker also needs the shared complexion atlas.
   if(!items.some(o=>o.material.name?.endsWith('-skin'))){
    rig.root.traverseVisible(o=>{
     if(o.isMesh&&o.material?.name?.startsWith('People · ')){items.push(o);warm.push(o)}
    })
   }
   for(const {obj}of rig.layers||[])if(obj.visible&&obj.material.userData.training){
    items.push(obj);warm.push(obj);break
   }
  }
  if(quality!==1||D.k==='seu'||Venues.current?.exitSight)return;
  // A driver may compile the skinning path on the first actual draw,
  // even for a fully linked material. Prime a sample of what is just
  // outside the initial lens, sharing geometry and bones with the actors.
  let left=11;
  const choose=o=>{
   if(!o.isSkinnedMesh||!o.visible||left<1)return;
   const m=o.material;
   if(!m.userData.garment&&m.name!=='hands')return;
   const code=m.customProgramCacheKey();
   if(styles.has(code))return;
   styles.add(code);left--;
   items.push(o);warm.push(o)
  };
  for(const o of warm)if(o.isSkinnedMesh)styles.add(o.material.customProgramCacheKey());
  const d=p=>(p.x-camera.position.x)**2+(p.z-camera.position.z)**2;
  const near=StreetLife.people.filter(p=>p.rig&&d(p)<45**2).sort((a,b)=>d(a)-d(b));
  for(const p of near)if(left)p.rig.body.traverse(choose);
  if(!near.length&&!Venues.current){
   const rig=ActorArt.get('walker',{face:'ning'});
   walkup.push(rig);Atelier.change(rig,{outfit:1});
   rig.body.traverse(choose)
  }
  for(const rig of walkup)rig.body.traverse(choose);
  const skin=warm.find(o=>o.isSkinnedMesh);
  if(skin&&SurfaceStream.ready){
   const shared=SurfaceStream.skinSample(skin);
   items.push(shared);warm.push(shared)
  }
 },
 // Reversing and driving onto a wet road each open a second view. Compile
 // custom effects for that colour space while the first view is linking.
 secondary(cam){
  if(!reflectionTarget||!SurfaceStream.ready)return;
  const target=renderer.getRenderTarget(),group=new T.Group(),seen=new Set();
  const add=o=>{
   if(!o?.material?.isShaderMaterial||seen.has(o.material)||!o.geometry?.attributes?.position)return;
   seen.add(o.material);group.children.push(o)
  };
  for(const o of scene.children)if(o!==world)o.traverse(add);
  // A newly restored context may have missed the early surface pass.
  // Link the lake in the parking camera's colour space before reversing.
  add(waterMesh);add(sky);add(precipitation);add(TyreTraces.marks);add(TyreTraces.dust);
  const reverse=DriverCab.dash&&Journey.driving?(DriverCab.dash.parking??=new ParkingCamera(DriverCab.dash)):null;
  if(reverse)group.children.push(reverse.tracks);
  try{
   renderer.setRenderTarget(reflectionTarget);
   renderer.compile(group,cam,scene)
  }finally{group.children=[];renderer.setRenderTarget(target)}
  if(reverse)renderer.compile(reverse.plane,reverse.flat)
 },
 // ANGLE can defer translating a linked shader until the first draw.
 // Use the same colour space, geometry, attributes and lamps as the street.
 // The following full frame replaces this scissor before presentation.
 preroll(cam,items){
  const stage=new T.Scene(),culled=items.map(o=>o.frustumCulled),visible=items.map(o=>o.visible);
  stage.fog=scene.fog;stage.environment=scene.environment;stage.matrixWorldAutoUpdate=false;
  const scissor=renderer.getScissor(new T.Vector4()),test=renderer.getScissorTest();
  const dirty=renderer.shadowMap.needsUpdate;
  try{
   stage.children=[sun,skyLight,roadLamp,...items];
   for(const o of items){o.frustumCulled=false;o.visible=true}
   renderer.setScissor(0,0,3,3);renderer.setScissorTest(true);
   renderer.shadowMap.needsUpdate=false;renderer.render(stage,cam)
  }finally{
   renderer.setScissor(scissor);renderer.setScissorTest(test);renderer.shadowMap.needsUpdate=dirty;
   for(let i=0;i<items.length;i++){items[i].frustumCulled=culled[i];items[i].visible=visible[i]}
   stage.children=[]
  }
 },
 // While the vehicle and wardrobe assets are decoding, submit the three
 // expensive, shared wall/roof/terrain programs for the active colour spaces.
 surfaces(){
  CampusPrint.finish();
  SurfaceStream.reset();SurfaceStream.warm(camera);
  if(!SurfaceStream.ready)return;
  const seen=new Set(),g=new T.Group(),normal=renderer.getRenderTarget();
  world.traverse(o=>{
   const m=o.material;
   if(!o.isMesh||!m||seen.has(m)||!o.geometry?.attributes?.position)return;
   if(m!==roofMat&&m!==groundMaterial&&!wallMaterials.includes(m)&&o!==waterMesh&&!m?.isShaderMaterial)return;
   seen.add(m);g.children.push(o)
  });
  g.children.push(sky);
  if(precipitation)g.children.push(precipitation);
  try{
   if(quality<2){
    // Submit the shared opaque campus materials before the actor work.
    // Compile only a representative for identical material signatures.
    const letters=new Set(),common=new T.Group();
    world.traverse(o=>{
     const m=o.material;
     if(!o.isMesh||!m||seen.has(m)||!(m.isMeshLambertMaterial||m.isMeshBasicMaterial)||!o.geometry?.attributes?.position)return;
     const key=[m.type,+!!o.isInstancedMesh,+!!o.instanceColor,m.side,+m.transparent,+!!m.alphaTest,
      +!!m.map,+!!m.vertexColors,m.customProgramCacheKey()].join('/');
     if(letters.has(key)||letters.size>=49)return;
     letters.add(key);common.children.push(o)
    });
    if(FramePace.adaptive&&D.k!=='seu'){
     for(const b of StreetIndex.banks)if(b.mat.userData.surface&&!seen.has(b.mat)){
      seen.add(b.mat);common.children.push(b.source)
     }
    }
    StreetView.warmFacades(common.children);
    renderer.compile(g,camera,scene);
    if(common.children.length)renderer.compile(common,camera,scene);
    common.children=[]
   }
   if(reflectionTarget){
    renderer.setRenderTarget(reflectionTarget);renderer.compile(g,camera,scene)
   }
   renderer.getContext().flush()
  }finally{renderer.setRenderTarget(normal);g.children=[]}
 },
 ticket:0,car:null,assembly:null,
 drop(){
  if(this.assembly){
   this.assembly.steps.return();
   this.assembly.part.form?.release();
   this.assembly=null
  }
 },
 clear(){
  this.ticket++;this.seenScreen=this.seenTarget=false;
  // The last indoor frame can still be linking when a map is replaced.
  // Retire those program queries before disposing the outgoing materials.
  // Only unfinished links wait. This never runs on the per-frame path.
  if(!contextLost&&!renderer.getContext().isContextLost()&&renderer.extensions.has('KHR_parallel_shader_compile')){
   const gl=renderer.getContext();
   for(const p of renderer.info.programs){
    if(p.program&&p.isReady&&!p.isReady())gl.getProgramParameter(p.program,gl.LINK_STATUS)
   }
  }
  SurfaceStream.drain();this.drop();this.car?.dispose();this.car=null
 },
 launch(){
  const id=++this.ticket;
  if(!renderer.extensions.has('KHR_parallel_shader_compile')||contextLost||!window.ready)return;
  const ok=()=>id===this.ticket&&window.ready&&!contextLost&&!loading&&!renderer.getContext().isContextLost();
  const queue=fn=>('requestIdleCallback' in window?requestIdleCallback(cb=>{if(ok())fn()},{timeout:184}):
    setTimeout(()=>{if(ok())fn()},48));
  const batch=items=>{
   if(!items.length||!ok())return;
   const g=new T.Group();
   // Temporary list only. Do not reparent any of the live scene objects.
   g.children=items;
   renderer.compile(g,camera,scene);
   renderer.getContext().flush();
   g.children=[]
  };
  const add=(root,items,seen)=>{
   root.traverse(o=>{
    if(!o.isMesh||!o.material||seen.has(o.material)||Array.isArray(o.material))return;
    if(!o.geometry?.attributes?.position)return;
    seen.add(o.material);items.push(o)
   })
  };
  queue(()=>{
   const seen=new Set(),items=[];
   if(!Journey.driving&&StreetLife.active&&Wardrobe.ready){
    const p=ActorArt.get('walker',{face:Avatar.face});
    add(p.root,items,seen);ActorArt.release(p)
   }
   if(items.length)batch(items);
   queue(()=>{
    const use=[],re=/^Grass • |^Lawn • |^Wildflowers • |^East gate |^South Engineering |^Street · (sidewalk|curb|Four raised)|^View privet |^九龙湖游泳馆/;
    scene.traverse(o=>{
     if(o.isMesh&&!seen.has(o.material)&&o.material&&
       (re.test(o.name)||o.material.name==='Natatorium glazing')&&
       !(renderer.properties.get(o.material).currentProgram)){
      seen.add(o.material);use.push(o)
     }
    });
    for(const o of [TyreTraces.dust,TyreTraces.marks])if(o?.material)use.push(o);
    batch(use);
    const assemble=()=>{
     if(Journey.car||Journey.busy||quality<1||this.car){this.drop();return}
     const job=this.assembly??=SLRoadster.preview({low:false,color:0,closed:new URLSearchParams(location.search).get('roof')==='closed'});
     const end=performance.now()+3.5;
     do{
      if(job.steps.next().done){
       this.assembly=null;
       const draft=new Motor.Car('sl63',0,0,0);
       this.car=new PlayerVehicle(null,draft,0,job.part);
       const list=[];add(this.car.root,list,seen);batch(list);
       return
      }
     }while(performance.now()<end);
     queue(assemble)
    };
    if(!Journey.car&&!Journey.busy&&quality>0)queue(assemble)
   })
  })
 },
 take(car,paint){
  if(car.type!=='sl63')return;
  if(this.assembly&&quality>0){
   const {part,steps}=this.assembly;this.assembly=null;
   while(!steps.next().done){}
   this.car=new PlayerVehicle(null,car,0,part)
  }
  if(this.car?.roadster?.low!==(quality===0))return;
  const temp=this.car;this.car=null;temp.color(paint);return temp
 }
};
