'use strict';
// The Frontier: four reusable seated meshes. Three sampled poses (serving,
// spoon to mouth and listening) keep the projected elbow and wrist together.
// These use the existing actor skeletons. No per-seat animation mixers.
const SeatedCast=(()=>{
 const actors=['ning','lin','jay','ye'],cache=[];
 const palette=[0x49706c,0x9d5547,0x5e819d,0x9b7750,0xa69a9b,0x8494a8,0x445667,0xbbb7a5,0xb4775b,0x335979,0x728758,0x835969,0x478071,0xb09e74];
 const swatch=new T.Color(.427,.44,.45);
 function pose(a,n,i,spoon){
  const hand=i===3?1:-1,root=a.root,sign=(i===1||i===2)?-1:1;
  const raise=n===1,look=n===2;
  a.offset('spine',raise?.072:look?-.059:.024,look?.082*sign:0);
  a.offset('spine1',raise?.088:look?-.071:.057,look?.106*sign:0);
  a.offset('neck',raise?.149:look?-.246:.074,look?.253*sign:.069*sign,look?-.066*sign:.016*sign);
  a.offset('head',raise?-.067:look?-.119:0,look?.098*sign:0);
  root.updateMatrixWorld(true);
  const tip=raise?root.worldToLocal(SocialView.eye(a)):new V(hand*(.016+.016*i),look?.965:.889,look?.464:.541);
  if(raise){tip.y-=a.shape?.value.y||.076;tip.z+=.035}
  const dir=new V(-hand*(raise?.471:.398),raise?.139:-.258,raise?.397:.83).normalize();
  const wrist=tip.clone().addScaledVector(dir,-.205);
  wrist.x+=hand*.012;wrist.y+=.016;
  Posture.arm(a,root,hand,wrist,new V(hand*.573,-1,.294),dir.clone());
  const elbow=-hand;
  Posture.arm(a,root,elbow,new V(elbow*(i%2?.218:.19),.846,look?.467:.419),
   new V(elbow*.828,-1,-.389),new V(-elbow*.656,-.161,.74));
  const side=hand===1?'L':'R';
  for(const name of ['index','middle','ring','pinky']){
   a.aim(name+'_01_'+side,name+'_02_'+side,new V(-hand*.63,-.55,.514),.843,false);
   a.aim(name+'_02_'+side,name+'_03_'+side,new V(hand*.08,-.77,-.58),.86,false)
  }
  const q=new T.Quaternion().setFromUnitVectors(new V(0,0,1),dir);
  spoon.position.copy(tip).sub(new V(.009,.004,.141).applyQuaternion(q));
  spoon.quaternion.copy(q);spoon.updateMatrixWorld(true);
  root.updateMatrixWorld(true)
 }
 // Seated listeners reuse the same face textures and two rendering
 // distances. Their three poses keep both hands away from the face.
 function listen(a,n,i){
  const side=i%2?-1:1,tilt=n===1,aside=n===2;
  a.offset('spine',tilt?.078:-.021,(aside?.067:.028)*side);
  a.offset('spine1',tilt?.071:-.054,aside?.091*side:0);
  a.offset('neck',-.242+(tilt?.063:.007),(aside?.216:.043)*side,.024*side);
  a.offset('head',-.091+(tilt?.125:-.011),aside?.132*side:0);
  a.root.updateMatrixWorld(true);
  for(let j of [-1,1]){
   const lr=j===1?'L':'R',changed=tilt?.023:0;
   let goal,dir,pole=new V(j*.372,-1,-.826);
   if(i===0){
    // Right wrist tucked into the crook of the other arm.
    goal=new V(-j*.14,j>0?.873:.796,j>0?.214:.197);
    dir=new V(-j,.244,-.616);
    pole.set(j*.332,-1,-.517)
   }else if(i===2&&j>0){
    // Knuckles supporting the jaw as the neck turns.
    goal=a.root.worldToLocal(SocialView.eye(a));
    goal.add(new V(.084,-.169,.032));
    dir=new V(-.79,.572,-.085);
    pole.set(.638,-1,.316)
   }else if(i===2||i===3){
    goal=new V(j*.083,(j>0?.661:.609)+changed,.276+changed);
    dir=new V(-j*.774,j>0?-.085:-.336,.39);
    pole.set(j*.414,-1,-.891)
   }else{
    goal=new V(j*.154,.605+changed,.309+.048*j+changed);
    dir=new V(-j*.384,-.196,.834)
   }
   Posture.arm(a,a.root,j,goal,pole,dir);
   for(let k of ['index','middle','ring','pinky']){
    a.aim(k+'_01_'+lr,k+'_02_'+lr,new V(-j*.442,-.31,.764),.672,false);
    a.aim(k+'_02_'+lr,k+'_03_'+lr,new V(-j*.279,-.46,.443),.64,false)
   }
  }
  a.root.updateMatrixWorld(true)
 }
 function bake(i,sampling,near,listener){
  const lod=new WeakMap();
  const p={id:'campus-diner',face:actors[i],model:i%2?'hiker':'walker',x:0,y:0,z:0,h:PI,pose:'reading',seated:true,indoor:true,shadow:false,step:i*1.311+.49};
  const a=ActorArt.get(p.model,p);
  a.style(p);a.frame(.01,p);
  // Sampling happens at mesh origin, far from the Kent Ridge camera.
  // Restore the complete mesh before computing local LODs and eye positions.
  ActorDetail.choose(a);a.root.updateMatrixWorld(true);
  const spoon=new T.Mesh(MealProps.geometry('spoon'),MealProps.mat);
  const faceOrigin=a.center.value;
  const rest=Object.values(a.bones).map(o=>[o,o.quaternion.clone()]);
  const reset=()=>{for(const [o,q]of rest)o.quaternion.copy(q)};
  const parts=[],v=new V(),c=new T.Color();
  const collect=o=>{
   if(!o.isMesh||!o.geometry.index||o===a.gear||o===a.teeth||o.name==='Fine locks')return;
   const tag=Expressions.kind(o.material);
   if(tag==='lash'||!near&&tag==='brow'||tag!=='brow'&&o.material.transparent)return;
   const space=tag==='face'?(near?.0042:.016):o.material.name==='hands'?(near?.0064:.032):o.isSkinnedMesh?(near?.0118:.034):(near?.0058:.016);
   const g=ActorDetail.reduce(o.geometry,space,lod);
   const {position:pos,uv}=g.attributes,source=o.material.map,image=source?.image;
   if(image&&!sampling.has(image)){
    const ctx=canvas(320,320);FleetArt.blit(ctx,image,0,0,320,320);sampling.set(image,ctx.getImageData(0,0,320,320).data)
   }
   const rgb=sampling.get(image),m=new T.BufferGeometry();
   const first=new T.BufferAttribute(new Float32Array(pos.count*3),3);
   const ca=new T.BufferAttribute(new Float32Array(pos.count*3),3);
   const bite=new T.BufferAttribute(new Float32Array(pos.count*3),3);
   const chat=new T.BufferAttribute(new Float32Array(pos.count*4),4);
   m.setAttribute('position',first);m.setAttribute('color',ca);m.setAttribute('bite',bite);m.setAttribute('chat',chat);
   const dermis=new T.BufferAttribute(new Float32Array(pos.count*2),2);
   m.setAttribute('dermis',dermis);m.setIndex(g.index.clone());
   const garment=o.material.userData.garment||o.material.userData.collection;
   const sample=n=>{
    const previous=o.geometry;o.geometry=g;
    for(let j=0;j<pos.count;j++){
     v.fromBufferAttribute(pos,j);
     if(tag==='face'){
      const dx=(v.x-faceOrigin.x)/faceOrigin.w,y=(faceOrigin.y-v.y)/faceOrigin.w;
      const collar=T.MathUtils.smoothstep(Math.abs(dx),.044,.096)*T.MathUtils.smoothstep(y,.114,.165);
      v.x-=.182*dx*collar*faceOrigin.w;v.y-=.022*faceOrigin.w*collar
     }else if(tag==='brow')v.z+=.00085;
     if(o.isSkinnedMesh)o.applyBoneTransform(j,v);
     v.applyMatrix4(o.matrixWorld);
     if(n){
      (n===1?bite:chat).setXYZ(j,v.x-first.getX(j),v.y-first.getY(j),v.z-first.getZ(j));continue
     }
     first.setXYZ(j,v.x,v.y,v.z);
     if(tag==='face'&&uv){
      dermis.setXY(j,uv.getX(j)+1,uv.getY(j));c.set(i===2?0xaf8a77:0xf8e9e1)
     }
     else if(tag==='brow'){dermis.setXY(j,uv.getX(j)+3,uv.getY(j));c.setRGB(.162,.087,.05)}
     else if(tag==='lash')c.setRGB(.053,.036,.032);
     else if(o===spoon)c.setRGB(.41,.43,.451);
     else if(rgb&&uv){
      const u=(uv.getX(j)+3)%1,b=(uv.getY(j)+3)%1,t=source.flipY?1-b:b;
      const at=((u*319|0)+(t*319|0)*320)*4;
      c.setRGB(rgb[at]/255,rgb[at+1]/255,rgb[at+2]/255,T.SRGBColorSpace)
     }else c.copy(o.material.color);
     if(tag==='hair')c.multiplyScalar(.756);
     if(garment&&v.y>.637){
      const l=c.r*.25+c.g*.61+c.b*.14;
      c.copy(swatch).multiplyScalar(.841+l*.954);
      chat.setW(j,1)
     }
     const ao=g.attributes.clothAO;
     if(ao)c.multiplyScalar((garment?.344:.496)+(garment?.656:.504)*ao.getX(j));
     ca.setXYZ(j,c.r,c.g,c.b)
    }
    o.geometry=previous
   };
   parts.push({m,sample})
  };
  a.body.traverseVisible(collect);if(!listener)collect(spoon);
  for(let k=0;k<3;k++){
   reset();if(listener)listen(a,k,i);else pose(a,k,i,spoon);
   for(const part of parts)part.sample(k)
  }
  reset();ActorArt.release(a);
  const merged=CFLoad.BufferGeometryUtils.mergeGeometries(parts.map(q=>q.m));
  for(const {m}of parts)m.dispose();
  merged.computeVertexNormals();merged.computeBoundingSphere();merged.boundingSphere.radius+=.34;
  return merged
 }
 function add(room,listener=false){
  const sampling=new WeakMap();
  const clock=room.dinerTime={value:0};
  function makeMaterial(index){
  const fabric=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  fabric.onBeforeCompile=s=>{
   s.uniforms.mealClock=clock;
   s.uniforms.mealBrow={value:Portraits.models.get(actors[index]).children.find(o=>Expressions.kind(o.material)==='brow')?.material.map||null};
   s.uniforms.mealFace={value:Wardrobe.materials.get(actors[index]+'-skin').map};
   s.vertexShader='uniform float mealClock; varying vec2 faceUV; attribute vec2 dermis; attribute vec3 bite; attribute vec4 chat;\n'+s.vertexShader.replace('#include <begin_vertex>',[
    '#include <begin_vertex>',
    'faceUV=dermis;',
    'float seed=dot(instanceMatrix[3].xz,vec2(12.4182,3.6623));',
    'float t=fract(seed*.03699 + mealClock*(.126+.034*cos(seed)));',
    'float lift=smoothstep(.018,.144,t)*(1.-smoothstep(.187,.329,t));',
    'float turn=smoothstep(.379,.518,t+sin(seed)*.029)*(1.-smoothstep(.692,.906,t));',
    'float chest=smoothstep(.592,1.36,position.y);',
    'transformed+=lift*bite+turn*chat.xyz;',
    'transformed.y+=chest*.009*sin(2.38*mealClock+seed);',
    'transformed.x+=chest*.018*sin(1.61*mealClock+seed)*(1.-lift);'
   ].join('\n')).replace('#include <color_vertex>','#include <color_vertex>\nvColor.xyz=mix(color,vColor.xyz*2.202,chat.w);');
   s.fragmentShader='uniform sampler2D mealFace;uniform sampler2D mealBrow; varying vec2 faceUV;\n'+s.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\nif(faceUV.x>2.5){if(texture2D(mealBrow,faceUV-vec2(3.,0.)).a<.156)discard;}else if(faceUV.x>.5)diffuseColor.rgb*=texture2D(mealFace,faceUV-vec2(1.,0.)).rgb;'
   ).replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.47;\n#include <opaque_fragment>')
  };
  fabric.customProgramCacheKey=()=>'frontier-cafe-guests-1';
  return fabric
  }
  const rows=[];
  for(let f=0;f<actors.length;f++){
   const places=room.crowd.filter(q=>q[4]===f);
   if(!places.length)continue;
   const fabric=makeMaterial(f);
   const levels=[false,true].map(near=>{
    const geo=cache[(listener?8:0)+2*f+Number(near)]??=bake(f,sampling,near,listener);
    const group=new T.InstancedMesh(geo,fabric,places.length);
    group.name=(listener?'Forum · 观众 ':room.diningName+' · 同学 ')+(near?'近':'远');group.userData.live=true;
    group.setColorAt(0,new T.Color());group.count=0;
    room.root.add(group);(room.liveItems??=[]).push(group);return group
   });
   const positions=places.map(([x,y,z,d],i)=>{
    const b=x*5.71+z*7.003+i;
    const m=new T.Matrix4().makeRotationY((d>0?PI:0)+.116*Math.cos(b));
    m.scale(new V(1+.066*Math.cos(i*1.916),1+.024*Math.sin(b),1));
    const color=new T.Color(palette[(i*3+f*5)%palette.length]);
    return {x,z,y,m:m.setPosition(x,y,z),color,tier:-1}
   });
   rows.push({levels,positions})
  }
  room.seatLOD=p=>{
   const reach=[4.66,6.335,8.789][quality];
   for(const {levels,positions}of rows){
    let changed=false;
    for(const item of positions){
     const dist=(p.x-item.x)**2+(p.z-item.z)**2+(p.y-item.y-1.313)**2;
     const tier=Number(dist<(reach+(item.tier===1?.598:0))**2);
     if(item.tier!==tier){item.tier=tier;changed=true}
    }
    if(!changed)continue;
    for(const group of levels)group.count=0;
    for(const {m,color,tier}of positions){
     const g=levels[tier];
     g.setMatrixAt(g.count,m);g.setColorAt(g.count++,color)
    }
    for(const g of levels){
     g.visible=!!g.count;
     g.instanceMatrix.needsUpdate=true;g.instanceColor.needsUpdate=true;g.computeBoundingSphere()
    }
   }
  }
 }
 return {add}
})();
