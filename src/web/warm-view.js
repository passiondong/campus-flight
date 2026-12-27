'use strict';
// Queue the near street shaders using the existing meshes and the actual
// lights. The browser can link programs in parallel while the first aerial
// view is interactive. No extra network requests and no second world.
const WarmView={
 // Queue shader links in groups before the first draw reads the status of
 // any one program. Use the real camera, output target and scene lights.
 // Renderer diagnostics remain enabled. Lazy materials keep their normal path.
 seenScreen:false,seenTarget:false,
 queueVisible(cam){
  const key=renderer.getRenderTarget()?'seenTarget':'seenScreen';
  if(this[key])return;
  this[key]=true;
  if(contextLost||!renderer.extensions.has('KHR_parallel_shader_compile'))return;
  const items=[],seen=new Set(),frustum=new T.Frustum(),pv=new T.Matrix4();
  scene.updateMatrixWorld();cam.updateMatrixWorld();
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  scene.traverseVisible(o=>{
   if(!(o.isMesh||o.isLine||o.isPoints)||!o.layers.test(cam.layers))return;
   const m=o.material;
   if(!m||Array.isArray(m)||!m.visible||seen.has(m)||!o.geometry?.attributes?.position)return;
   if(o.frustumCulled&&!frustum.intersectsObject(o))return;
   seen.add(m);items.push(o)
  });
  if(!items.length)return;
  const list=new T.Group();list.children=items;
  try{renderer.compile(list,cam,scene);renderer.getContext().flush()}
  finally{list.children=[]}
 },
 // While the vehicle and wardrobe assets are decoding, submit the three
 // expensive, shared wall/roof/terrain programs for the active colour spaces.
 surfaces(){
  if(contextLost||!renderer.extensions.has('KHR_parallel_shader_compile'))return;
  const seen=new Set(),g=new T.Group(),normal=renderer.getRenderTarget();
  world.traverse(o=>{
   const m=o.material;
   if(!o.isMesh||!m||seen.has(m)||!o.geometry?.attributes?.position)return;
   if(m!==roofMat&&m!==groundMaterial&&!wallMaterials.includes(m))return;
   seen.add(m);g.children.push(o)
  });
  if(!g.children.length)return;
  try{
   if(quality<2)renderer.compile(g,camera,scene);
   if(quality>0&&reflectionTarget){
    renderer.setRenderTarget(reflectionTarget);renderer.compile(g,camera,scene)
   }
   renderer.getContext().flush()
  }finally{renderer.setRenderTarget(normal);g.children=[]}
 },
 ticket:0,car:null,
 clear(){
  this.ticket++;this.seenScreen=this.seenTarget=false;
  // The last indoor frame can still be linking when a map is replaced.
  // Retire those program queries before disposing the outgoing materials.
  // Only unfinished links wait. This never runs on the per-frame path.
  if(!contextLost&&renderer.extensions.has('KHR_parallel_shader_compile')){
   const gl=renderer.getContext();
   for(const p of renderer.info.programs){
    if(p.program&&p.isReady&&!p.isReady())gl.getProgramParameter(p.program,gl.LINK_STATUS)
   }
  }
  this.car?.dispose();this.car=null
 },
 launch(){
  const id=++this.ticket;
  if(!renderer.extensions.has('KHR_parallel_shader_compile')||contextLost||!window.ready)return;
  const ok=()=>id===this.ticket&&window.ready&&!contextLost&&!loading;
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
    batch(use);
    if(!Journey.car&&!Journey.busy)queue(()=>{
     if(Journey.car||Journey.busy||quality<1||this.car)return;
     const draft=new Motor.Car('sl63',0,0,0);
     const car=this.car=new PlayerVehicle(null,draft,0);
     const list=[];add(car.root,list,seen);batch(list)
    })
   })
  })
 },
 take(car,paint){
  if(car.type!=='sl63'||this.car?.roadster?.low!==(quality===0))return;
  const temp=this.car;this.car=null;temp.color(paint);return temp
 }
};
