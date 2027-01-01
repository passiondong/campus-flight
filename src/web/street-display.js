'use strict';
// The GLB decoder, textures and animation clips are all local. Parsed resources survive
// campus changes, while the active scene owns only a bounded number of instances.
const FleetArt=(()=>{
 const assets=new Map(),surfaces=new Map();
 function unpack(name){
  const bin=CFAssets[name];if(bin instanceof Uint8Array)return bin.slice().buffer;
  const raw=atob(CFAssets[name]),p=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)p[i]=raw.charCodeAt(i);
  return p.buffer
 }
 async function model(name){
  if(window.cfStream)await cfStream.vehicle(name);
  if(!assets.has(name)){
   const loader=new CFLoad.GLTFLoader().setMeshoptDecoder(CFLoad.MeshoptDecoder);
   const parsed=loader.parseAsync(unpack(name+'.glb'),'').then(data=>{
    data.scene.traverse(o=>{
     if(!o.isMesh)return;
     const m=o.material;
     o.receiveShadow=true;o.castShadow=false;
     const glass=(m.transmission>0||/^(glass|lens)/.test(m.name))&&!m.name.includes('mirror');
     if(glass){
      if(m.isMeshPhysicalMaterial)m.transmission=0;
      m.transparent=true;m.depthWrite=false;m.side=T.FrontSide;
      m.opacity=m.name.startsWith('lens')?.25:.34;
      m.metalness=.45;m.roughness=.145;
      if(m.name==='glass')m.color.set(0x446070);
      o.castShadow=false;o.renderOrder=3
     }
     if(!glass&&m.name!=='glass'&&m.side!==T.FrontSide)m.shadowSide=T.DoubleSide;
     if(m.map)m.map.anisotropy=4;
     if(m.aoMap)m.aoMapIntensity=.88;
     if(m.isMeshStandardMaterial)m.envMapIntensity=.72;
     if(m.isMeshPhysicalMaterial&&m.clearcoat>0)m.clearcoatRoughness=.16
    });
    data.scene.updateMatrixWorld(true);
    return data
   });
   assets.set(name,parsed)
  }
  return assets.get(name)
 }
 const inverted=new WeakSet();
 // WebGL ignores UNPACK_FLIP_Y on ImageBitmap. Decoders have already
 // oriented those sources for sampling; 2D consumers need the inverse.
 function blit(ctx,img,x,y,w,h){
  if(!inverted.has(img)){ctx.drawImage(img,x,y,w,h);return}
  ctx.save();ctx.translate(x,y+h);ctx.scale(1,-1);ctx.drawImage(img,0,0,w,h);ctx.restore()
 }
 async function decode(name,buf){
  const job=window.cfStream?.bitmapFor(name);
  if(job){
   const bitmap=await job;
   if(bitmap){inverted.add(bitmap);return bitmap}
  }
  const img=new Image();
  const url=typeof buf==='string'?null:URL.createObjectURL(new Blob([buf],{type:'image/webp'}));
  try{
   img.src=url||'data:image/'+(name.endsWith('.webp')?'webp':'jpeg')+';base64,'+buf;
   await img.decode();return img
  }finally{if(url)URL.revokeObjectURL(url)}
 }
 function image(name,srgb=true){
  if(!surfaces.has(name)){
   const result=decode(name,CFAssets[name]).then(img=>{
    const map=new T.Texture(img);
    if(inverted.has(img))map.flipY=false;
    if(srgb)map.colorSpace=T.SRGBColorSpace;
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.anisotropy=4;map.needsUpdate=true;
    return map
   });
   surfaces.set(name,result)
  }
  return surfaces.get(name)
 }
 // Contact shadow follows the road plane and is independent of the directional shadow cache.
 let smudge;
 function shadow(w,l,opacity=.65){
  if(!smudge){
   const c=canvas(128),g=c.createRadialGradient(64,64,4,64,64,64);
   for(let [r,c1] of [[0,'#ffffff'],[.43,'#fffffff2'],[.73,'#ffffff70'],[1,'#ffffff00']])g.addColorStop(r,c1);
   c.fillStyle=g;c.fillRect(0,0,128,128);smudge=texture(c)
  }
  const o=new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({map:smudge,color:0x0e141a,transparent:true,
   polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-4,opacity,depthWrite:false,side:T.DoubleSide}));
  // A flat contact patch only has one visible side from any camera.
  // Avoid switching material versions twice per frame on every pedestrian.
  o.material.forceSinglePass=true;
  o.rotation.x=-Math.PI/2;o.position.y=.028;o.renderOrder=1;return o
 }
 function detach(group,owned){
  group?.removeFromParent();
  for(const x of owned)x.dispose();
  owned.length=0
 }
 return {model,image,unpack,shadow,detach,blit}
})();
const CarFinish=[0x095660,0xc45529,0xeee9df,0x263047,0x832e38,0x706c62];
class PlayerVehicle{
 constructor(data,car,paint=0,prepared=null){
  const p=car.spec;
  this.spec=p;
  this.root=new T.Group();this.root.name='Player vehicle';
  const sl=this.roadster=car.type==='sl63'?prepared??new SLRoadster({low:quality===0,color:paint,closed:new URLSearchParams(location.search).get('roof')==='closed'}):null;
  this.body=sl?sl.body:data.scene.clone(true);this.root.add(this.body);
  this.owned=sl?sl.form.owned:[];this.paint=[];this.head=[];this.tail=[];this.windows=[];this.reverse=[];this.indicators=[];
  this.selected=paint;
  const get=name=>this.body.getObjectByName(name);
  this.wheels=['FL','FR','RL','RR'].map(k=>{
   const wheel=get('wheel_'+k);
   const steering=get('steer_'+k);
   const hub=steering||wheel,home=hub.position.clone();
   return {wheel,steering,hub,home,initial:wheel.quaternion.clone(),angle:steering?.quaternion.clone(),spin:0}
  });
  this.steering=get('steering_wheel');
  this.steeringBase=this.steering?.quaternion.clone();
  this.doorSide=-1;
  this.doors=[get('door_FL')||get('door_L'),get('door_FR')||get('door_R')].map((mesh,n)=>({mesh,base:mesh?.quaternion.clone(),side:n?1:-1}));
  this.open=0;this.axleY=0;this.axleX=0;this.axleZ=0;this.pitch=0;this.roll=0;
  this.quat=new T.Quaternion();this.xAxis=new V(1,0,0);this.yAxis=new V(0,1,0);this.zAxis=new V(0,0,1);
  if(sl){
   sl.paint.name='paint_sl';sl.glass.name='glass';this.paint=[sl.paint];
   this.body.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.renderOrder=-4})
  }else{
  BodyBatches.prepare(this);
  this.body.traverse(o=>{
   if(!o.isMesh)return;
   let m=o.material;; if(!m.transparent)o.renderOrder=-4;
   const name=m.name;
   if(!/^(paint|light_front|light_rear|lamp_red|glass|rim_paint|projector|brake_disc|plate|lamp_amber|carbon|lens|screen|interior|tire)/.test(name))return;
   m=o.material=m.clone();this.owned.push(m);
   if(name.startsWith('paint')){
    m.map=null;m.metalness=.64;m.roughness=.245;m.envMapIntensity=1.1;
    if(m.isMeshPhysicalMaterial){m.clearcoat=.89;m.clearcoatRoughness=.112}
    this.paint.push(m)
   }else if(name==='glass'){
    m.color.set(0x31484f);this.windows.push(m)
   }else if(name.startsWith('light_front')||name==='projector'){
    m.emissive.set(0xfff1d5);this.head.push(m)
   }else if(/^(light_rear|lamp_red)/.test(name)){
    m.emissive.set(0xff1510);m.color.set(0xb51d11);this.tail.push(m)
   }else if(name==='screen'){m.emissive.set(0x153942);m.emissiveIntensity=.93}
   else if(name==='tire'){m.roughness=.82;m.color.set(0x25272b)}
  });
  }
  this.color(paint);
  this.shadow=FleetArt.shadow(p.w*3.74,p.end*2.98,.84);
  this.root.add(this.shadow);this.owned.push(this.shadow.geometry,this.shadow.material);
  this.lamp=roadLamp;
  this.lamp.position.set(0,.83,p.end-.03);
  this.lamp.target.position.set(0,-.9,16);
  this.lamp.intensity=0;
  this.parkLampMap=false;
  this.finish=new Coachwork(this,car.type);
  if(sl)this.highBrake=[];
  else{this.makePlates(car.type);this.makeLights(car.type)}
  this.ready=false;this.parked=false;this.bodyY=0
 }
 makePlates(type){
  const c=canvas(512,146);
  c.fillStyle=tropic?'#e7e8d8':'#165994';c.fillRect(0,0,512,146);
  c.strokeStyle=c.fillStyle=tropic?'#162223':'#f6f6e6';c.lineWidth=5;c.strokeRect(7,7,498,132);
  c.textAlign='center';c.textBaseline='middle';c.font='bold 87px "Segoe UI",sans-serif';
  const plate=({seu:'J L H',xdu:'X D U',nus:'N U S',ntu:'N T U'})[D.k]+'  '+({sedan:'1902',sport:'0620',suv:'0520'})[type];
  c.fillText(plate,256,72,461);
  const tex=texture(c),mat=new T.MeshStandardMaterial({map:tex,metalness:.13,roughness:.36,emissiveMap:tex,emissive:0x3f4347});
  const geo=new T.PlaneGeometry(.461,.133);this.owned.push(geo,tex,mat);
  const slots=type==='sedan'?[[.609,-2.442],[.470,2.43]]:type==='sport'?[[.528,-2.257]]:[[.709,-2.327],[.492,2.341]];
  this.plates=[];
  for(const [y,z] of slots){
   const o=new T.Mesh(geo,mat);
   o.position.set(0,y,z);o.rotation.y=z>0?0:PI;o.receiveShadow=true;this.body.add(o);this.plates.push(o)
  }
 }
 makeLights(type){
  const w=this.spec.w,h=this.spec.end;
  const add=(x,y,z,width,height,color,list,angle=0)=>{
   const mat=new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false});
   const geo=new T.BoxGeometry(width,height,.019);
   const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.y=angle;
   this.owned.push(mat,geo);this.body.add(o);list.push(o)
  };
  for(let side of [-1,1]){
   const [x,y,z,width]=type==='sport'?[.169,.703,-2.277,.073]:type==='suv'?[.431,1.087,-2.293,.091]:[.418,.943,-2.407,.094];
   add(x*side,y,z,width,.015,0xffedd4,this.reverse,-side*.077)
  }
  this.highBrake=[];
  add(0,type==='sport'?1.204:type==='suv'?1.604:1.279,type==='sport'?-2.15:type==='suv'?-2.121:-1.224,.341,.012,0xff2419,this.highBrake)
 }
 color(i){
  if(this.roadster){this.roadster.changeColor(i);this.selected=this.roadster.paintIndex;return}
  this.selected=i%CarFinish.length;
  for(const m of this.paint)m.color.set(CarFinish[this.selected])
 }
 pose(car,ground,dt,opts){
  const {x,z,h}=car,p=car.spec,w=p.track*.5;
  const sn=Math.sin(h),cs=Math.cos(h);
  const yAt=(u,v)=>ground.surface(x+cs*u+sn*v,z+sn*u-cs*v,null,h);
  const fl=yAt(-w,p.front),fr=yAt(w,p.front),rl=yAt(-w,-p.rear),rr=yAt(w,-p.rear);
  const pitch=Math.atan2((fl+fr-rl-rr)*.5,p.front+p.rear),roll=Math.atan2((fr+rr-fl-rl)*.5,p.track);
  let y=(fl+fr+rl+rr)*.25+.012;
  const damp=this.ready?1-Math.exp(-dt*28):1;
  this.pitch=lerp(this.pitch,pitch,damp);
  this.roll=lerp(this.roll,roll,damp);
  this.bodyY=lerp(this.bodyY,y,damp);
  this.root.position.set(x,this.bodyY,z);
  this.root.rotation.set(-this.pitch,PI-h,-this.roll,'YXZ');
  this.body.position.y=car.bounce;
  this.body.rotation.set(-car.dive,0,car.roll,'YXZ');
  const contactHeights=[fl,fr,rl,rr];
  const wb=p.front+p.rear,kappa=Math.tan(car.steer)/wb;
  const delta=this.ready?(car.axleTravel-(this.axleTravel??car.axleTravel))/p.r:0;
  this.axleTravel=car.axleTravel;
  // Pitch and roll move the sprung shell. Each hub retains its own road contact.
  const basis=this.root.quaternion.clone().multiply(this.body.quaternion);
  const up=new V(0,1,0).applyQuaternion(basis.invert());
  for(let i=0;i<4;i++){
   const part=this.wheels[i],{wheel,steering,initial,angle,hub,home}=part;
   const fraction=1+home.x*kappa;
   const lock=i<2?-Math.atan2(wb*kappa,fraction):0;
   const free=home.dot(up)+car.bounce*Math.cos(this.pitch)+this.bodyY;
   const gap=contactHeights[i]+p.r+.009-free;
   hub.position.y=home.y+clamp(gap/up.y,-.109,.129);
   part.travel=hub.position.y-home.y;
   part.spin=(part.spin+delta*Math.hypot(fraction,i<2?wb*kappa:0))%tau;
   if(steering)steering.quaternion.copy(angle).multiply(this.quat.setFromAxisAngle(this.yAxis,lock));
   wheel.quaternion.copy(initial);
   wheel.quaternion.premultiply(this.quat.setFromAxisAngle(this.xAxis,part.spin));
   if(!steering&&lock)wheel.quaternion.premultiply(this.quat.setFromAxisAngle(this.yAxis,lock))
  }
  const sl=this.roadster;
  if(sl)sl.steering.rotation.z=car.steer*4.8;
  else if(this.steering)this.steering.quaternion.copy(this.steeringBase).multiply(this.quat.setFromAxisAngle(this.yAxis,-car.steer*4.8));
  this.open=opts.progress??Motor.blend(this.open,opts.open?1:0,10,dt);
  for(const {mesh,base,side} of this.doors){
   if(!mesh)continue;
   mesh.quaternion.copy(base);
   if(this.doorSide===side)mesh.quaternion.premultiply(this.quat.setFromAxisAngle(car.type==='sport'?this.xAxis:this.yAxis,this.open*(car.type==='sport'?1.05:side*1.05)))
  }
  const lamp=opts.lamps&&!opts.parked;
  this.lamp.intensity=lamp?185:0;
  const active=!!opts.driving;
  const front=active?(lamp?2.4:.32):0;
  const braking=active&&(car.brake>.15||Math.abs(car.v)<.06);
  if(sl){
   sl.moveRoof(dt);sl.airflow(car.v,dt);
   sl.light({parked:!active,beams:lamp,brake:braking,reversing:active&&car.gear<0,indicator:Journey.pulse});
   sl.glass.opacity=opts.inside?.057:.279;
   for(const q of sl.quarters)q.front.visible=sl.roof>.847&&(this.doorSide!==-q.s||this.open<.035);
  }
  const back=braking?2.8:active&&lamp?.74:.015;
  this.head.forEach(m=>m.emissiveIntensity=front);
  this.tail.forEach(m=>m.emissiveIntensity=back);
  this.windows.forEach(m=>m.opacity=opts.inside?.078:car.type==='suv'?.68:.36);
  this.highBrake.forEach(o=>o.material.opacity=braking?1:0);
  this.reverse.forEach(o=>o.material.opacity=active&&car.gear<0?.96:0);
  this.indicators.forEach((o,i)=>o.material.opacity=active&&Math.abs(car.steer)>.16&&i===Number(car.steer<0)&&phase.value%1<.5?1:0);
  this.ready=true;
  this.root.updateMatrixWorld(true);
  if(this.lamp.intensity>0){
   this.lamp.position.set(0,.83,this.spec.end-.03).applyMatrix4(this.root.matrixWorld);
   this.lamp.target.position.set(0,-.9,16).applyMatrix4(this.root.matrixWorld)
  }
  this.finish.step(car,opts)
 }
 dispose(){this.lamp.intensity=0;FleetArt.detach(this.root,this.owned)}
}
