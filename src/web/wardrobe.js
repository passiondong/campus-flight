'use strict';
// The contact map, mirrors and colour pass can all draw the same pose.
// Compare the actual 32-bit palette, including sign bits. We still run
// Three's bone math on every pass, including mid-frame pose changes.
class CampusSkeleton extends T.Skeleton{
 update(){
  const texture=this.boneTexture;
  if(!texture){super.update();return}
  const data=this.boneMatrices;
  if(this.palette!==data){
   this.palette=data;
   this.words=new Uint32Array(data.buffer,data.byteOffset,this.bones.length*16);
   this.previous=this.words.slice()
  }
  this.boneTexture=null;
  try{super.update()}finally{this.boneTexture=texture}
  const a=this.words,b=this.previous;
  for(let i=0;i<a.length;i++)if(a[i]!==b[i]){
   b.set(a);texture.needsUpdate=true;break
  }
 }
}
// Guest IDs are stable for shared links and saved games. Keep a separate fit
// key so the cut patterns, body bind poses and face maps can stay shared.
const GuestIdentity={
 base:{hong:'ning',ku:'kai',zhan:'jay',fei:'lin'},
 tint:{hong:7,ku:1,zhan:6,fei:3},
 resolve(id){return Object.hasOwn(this.base,id)?this.base[id]:id}
};
// Clothed actor meshes, fitted offline. The source animation nodes retain their rest
// rotations. Local offsets and inverse bind matrices follow each actor's own proportions.
const Wardrobe={
 ready:false,models:new Map(),materials:new Map(),
 async load(){
  if(!Portraits.ready||this.ready||!CFAssets['uniform.bin'])return;
  const bytes=await PackedMesh.data('uniform.bin'),dv=new DataView(bytes);
  const total=dv.getUint32(0,true);
  const catalog=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,total)));
  this.bones=catalog.bones;
  const bake=CFAssets['tailored.bin']?new Uint8Array(FleetArt.unpack('tailored.bin')):null;
  let at=0;
  const getGeometry=(count,n,offset,source=dv,header=total,ao=bake)=>{
   const g=new T.BufferGeometry();let p=offset+4+header;
   const chunk=(size,dim,kind,scale)=>{
    let out=new Float32Array(size);
    for(let j=0;j<size;j++,p+=dim)out[j]=source[kind](p,true)/scale;
    return out
   };
   g.setAttribute('position',new T.BufferAttribute(chunk(count*3,2,'getInt16',15000),3));
   g.setAttribute('normal',new T.BufferAttribute(chunk(count*3,1,'getInt8',127),3));
   g.setAttribute('uv',new T.BufferAttribute(chunk(count*2,2,'getUint16',65535),2));
   g.setAttribute('skinIndex',new T.Uint8BufferAttribute(chunk(count*4,1,'getUint8',1),4));
   g.setAttribute('skinWeight',new T.BufferAttribute(chunk(count*4,1,'getUint8',255),4));
   const v=ao?ao.subarray(at,at+count):new Uint8Array(count).fill(255);
   g.setAttribute('clothAO',new T.BufferAttribute(v,1,true));if(ao)at+=count;
   const idx=new Uint16Array(n);for(let i=0;i<n;i++,p+=2)idx[i]=source.getUint16(p,true);
   g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere();
   return g
  };
  const colors={lin:0xe3b190,ning:0xc79879,shen:0xba8d75,ye:0xe2b393,jay:0x81472c,maya:0x784532};
  const garments=new Set();
  for(const [key,item] of Object.entries(catalog.models)){
   this.materials.set(key+'-skin',Portraits.materials.get(key+'-skin'));
   const mat=new T.MeshStandardMaterial({color:colors[key],roughness:.79,envMapIntensity:.345});
   mat.name='hands';this.materials.set(key+'-hands',mat);
   for(const part of [...item.pieces,...(item.coats||[])]){
    if(!this.materials.has(part[0]))garments.add(part[0]);
    part.splice(1,3,getGeometry(...part.slice(1)))
   }
   this.models.set(key,item)
  }
  if(bake&&at!==bake.byteLength)throw Error('Wardrobe bake size mismatch');
  await Expressions.load(this.models);
  await Promise.all([...garments].map(async name=>{
   const tex=await FleetArt.image('casual-'+name+'.webp');
   const m=new T.MeshStandardMaterial({map:tex,roughness:.83,metalness:0,envMapIntensity:.356,side:T.DoubleSide});
   m.name='fabric '+name;m.userData.garment=true;
   this.materials.set(name,m)
  }));
  if(typeof Pace!=='undefined'&&CFAssets['pace.bin'])await Pace.add(this,getGeometry);
  await Atelier.load(this,getGeometry);
  FaceStudio.apply(this);
  FaceArt.prepare(this);
  await Complexion.prepare(this);
  for(const [id,spec] of this.models){FaceStudio.proportions(spec,id);FaceArt.groom(spec,id)}
  Salon.apply(this);
  Couture.prepare(this);
  Knitwear.prepare(this);
  if(typeof Pace!=='undefined'){
   if(CFAssets['summer.bin'])await Pace.summer(this,getGeometry);
   Pace.finishNecks(this)
  }
  if(typeof Collection!=='undefined')await Collection.load(this,getGeometry);
  if(typeof GuestCast!=='undefined'){
   for(const [id,base] of Object.entries(GuestIdentity.base))this.models.set(id,this.models.get(base));
   await GuestCast.setup(this)
  }
  this.ready=true
 },
 // Fitted pieces are shared immutable geometries. Normalising the same
 // skin weights for every passer-by also perturbs a live wearer's data.
 weighted:new WeakSet(),tracks:new WeakMap(),
 build(instance,asset,face){
  const spec=this.models.get(face);
  const body=asset.scene.clone(true);
  const remove=[];body.traverse(o=>{if(o.isMesh)remove.push(o)});
  remove.forEach(o=>o.removeFromParent());
  const bones=this.bones.map(n=>body.getObjectByName(n));
  const pelvis=body.getObjectByName('hips'),origin=pelvis.position.clone();
  // A depth-first pass uses the updated parent frame at every joint.
  const make=b=>{
   const target=spec.joints[b.name];
   if(target)b.position.copy(b.parent.worldToLocal(new V(...target)));
   b.updateWorldMatrix(false,false);
   for(const c of b.children)if(c.isBone)make(c)
  };
  body.updateMatrixWorld(true);make(pelvis);body.updateMatrixWorld(true);
  StudentGear.rig(instance,body.getObjectByName('chest'),spec.joints.chest);
  const skin=new CampusSkeleton(bones);
  for(const [tag,g,slot] of Atelier.pieces(spec,instance.custom,instance.fixed)){
   const obj=new T.SkinnedMesh(g,this.materials.get(tag));obj.name=tag;
   Atelier.layer(instance,obj,slot);
   obj.bind(skin,new T.Matrix4());
   const weight=g.attributes.skinWeight;
   if(!this.weighted.has(weight)){
    obj.normalizeSkinWeights();this.weighted.add(weight)
   }
   body.add(obj)
  }
  const faceGroup=new T.Group();faceGroup.name='Portrait / '+face;
  const original=Portraits.models.get(face);
  for(let o of original.children.slice(1)){
   const copy=o.clone();faceGroup.add(copy);Atelier.accessory(instance,copy)
  }
  body.getObjectByName('head').add(faceGroup);
  const f=spec.faceScale;
  instance.teeth=spec.teeth.clone();faceGroup.add(instance.teeth);instance.teeth.visible=false;
  faceGroup.position.copy(new V(...spec.eye).sub(new V(0,.045,.063).multiplyScalar(f)));
  faceGroup.scale.setScalar(f);
  ReadingFrames.attach(faceGroup,face);
  instance.portrait=faceGroup;instance.faceId=face;
  // Clips only contain rest-pose offsets. The mixer, action, playback
  // time and all pose data belong to the individual rig.
  let cache=this.tracks.get(asset);
  if(!cache)this.tracks.set(asset,cache=new WeakMap());
  if(cache.has(spec))return {body,clips:cache.get(spec)};
  const clips=asset.animations.map(clip=>{
   let tracks=clip.tracks.filter(t=>t.name.endsWith('.quaternion')||t.name==='hips.position').map(t=>{
    if(t.name!=='hips.position')return t;
    const clone=t.clone();
    for(let i=0;i<clone.values.length;i+=3){
     clone.values[i]+=pelvis.position.x-origin.x;
     clone.values[i+1]+=pelvis.position.y-origin.y;
     clone.values[i+2]+=pelvis.position.z-origin.z
    }
    return clone
   });
   return new T.AnimationClip(clip.name,clip.duration,tracks)
  });
  cache.set(spec,clips);
  return {body,clips}
 },
 shade(instance,m){
  this.surface(instance,m);
  const u=m.userData;
  if(!(u.collection||u.pace||u.garment||m.name==='hands')||m.name.startsWith('fabric shoes'))return;
  const apply=m.onBeforeCompile,key=m.customProgramCacheKey;
  m.customProgramCacheKey=()=>key()+'.joint';
  m.onBeforeCompile=s=>{
   apply(s);
   const j=this.models.get(instance.fit).joints;
   // Linear skinning collapses a cross-section where two bones bend.
   // Recover some of the lost radius in the existing skin matrix, without
   // skinning twice or moving the anchor at the anatomical joint.
   const anchor=name=>({value:new V(...j[name])});
   Object.assign(s.uniforms,{bendEL:anchor('forearm_L'),bendER:anchor('forearm_R'),
    bendKL:anchor('calf_L'),bendKR:anchor('calf_R')});
   s.vertexShader='uniform vec3 bendEL,bendER,bendKL,bendKR;\n'+s.vertexShader.replace('#include <skinning_vertex>',`
    #include <skinning_vertex>
    #ifdef USE_SKINNING
     bool sleeveZone=position.y>.5*(bendEL.y+bendKL.y);
     vec3 bendOrigin=sleeveZone?(position.x>0.?bendEL:bendER):(position.x>0.?bendKL:bendKR);
     vec3 bendDelta=position-bendOrigin;
     float bendDist2=dot(bendDelta,bendDelta);
     if(bendDist2<.0256&&skinWeight.y>.001){
      vec3 bendRadius=mat3(skinMatrix)*bendDelta;
      float lost=clamp(sqrt(bendDist2/max(.000001,dot(bendRadius,bendRadius)))-1.,0.,.51);
      float fade=1.-smoothstep(.0031,.0256,bendDist2);
      transformed+=bendRadius*(sleeveZone?.73:.53)*lost*fade;
     }
    #endif
   `)
  }
 },
 surface(instance,m){
  if(m.userData.collection)return Collection.shade(instance,m);
  if(m.userData.knit)return Knitwear.shade(instance,m);
  if(m.userData.pace)return Pace.shade(instance,m);
  const cloth=m.userData.garment;
  const printed=cloth&&TeamKit.install(instance,m);
  const part=Expressions.kind(m);
  if(part==='lash'||part==='brow'){
   m.alphaTest=.018;m.alphaToCoverage=false;m.transparent=true;m.forceSinglePass=true;m.depthWrite=false
  }
  if(m.name.endsWith('-skin')){m.emissiveIntensity=0;m.color.set(instance.fit==='jay'?0x987966:0xffefe8);m.roughness=.646}
  const unlit=m.name==='hands'||m.name.endsWith('-skin');
  if(m.name==='hands'&&!instance.field)DriverHands.prepare(instance);
  // The collar fit is a uniform. Share the linked program across fits.
  // GuestCast appends its own key when it changes the shader source.
  m.customProgramCacheKey=()=> 'campus-fashion-'+(instance.field?'action':'walk')+(m.userData.locks?'clumps':cloth?m.name:(part||(unlit?'skin':'misc')));
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{insideLight:instance.interior,clothing:instance.clothing});
   if(printed)Object.assign(s.uniforms,instance.kit);
   s.vertexShader='varying float hem;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhem=position.y;');
   s.fragmentShader=(printed?'uniform sampler2D shirtInk;uniform float jersey;\n':'')+'varying float hem;uniform float insideLight;uniform vec3 clothing;\n'+s.fragmentShader
    .replace('#include <map_fragment>','#include <map_fragment>\n'+(printed?TeamKit.ink(instance.femaleTee):''))
    .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*insideLight*'+(unlit?'vec3(.28,.26,.25)':'vec3(.47,.436,.395)')+';\n#include <opaque_fragment>');
   if(cloth)Couture.shade(instance,m,s,printed);
   if(m.userData.locks)Salon.taper(s);
   Expressions.shader(instance,part,s);
   if(part==='face')SkinLight.apply(instance,s);
   if(part==='brow')Complexion.hairline(instance,s);
   if(unlit||cloth){
    s.vertexShader='attribute float clothAO;varying float directionalAO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndirectionalAO=clothAO;');
    s.fragmentShader='varying float directionalAO;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
     (part==='face'?'float openness=mix(directionalAO,max(.83,directionalAO),regions.y);outgoingLight*=mix(vec3(.435,.304,.289),vec3(1.),mix(1.,openness,upperHead));':
      unlit?'outgoingLight*=mix(vec3(.435,.304,.289),vec3(1.),directionalAO);':
      'outgoingLight*=.185+.815*directionalAO;')+'\n#include <opaque_fragment>')
   }
   if(m.name==='hands'&&!instance.field)DriverHands.add(instance,s)
  }
 }
};
