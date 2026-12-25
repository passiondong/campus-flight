'use strict';
// Parts in vehicle coordinates. +Z is forward, +X is to the driver's left.
// Build the trim once on boarding. One draw per material per moving group.
class TrimKit{
 constructor(owner){
  this.owner=owner;this.groups=new Map();this.materials=new Map()
 }
 mat(color,rough=.69,metal=.03,lit=0){
  const key=[color,rough,metal,lit].join(':');
  if(!this.materials.has(key)){
   const m=new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,
    envMapIntensity:.51,emissive:color,emissiveIntensity:lit,side:T.DoubleSide});
   this.materials.set(key,m);this.owner.push(m)
  }
  return this.materials.get(key)
 }
 group(parent,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx,ry,rz);parent.add(g);return g
 }
 part(parent,mat,geom,x,y,z,rx=0,ry=0,rz=0){
  const rot=rx.isQuaternion?rx:new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz));
  geom.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rot).setPosition(x,y,z));
  if(!this.groups.has(parent))this.groups.set(parent,new Map());
  const parts=this.groups.get(parent);
  if(!parts.has(mat))parts.set(mat,[]);
  parts.get(mat).push(geom);return geom
 }
 // Flat cheeks and continuous fillets. Grid spacing is concentrated at each edge.
 box(parent,m,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0){
  const n=r>0?5:1;
  const g=new T.BoxGeometry(w,h,d,n,n,n);
  if(r>0){
   r=Math.min(r,w*.499,h*.499,d*.499);
   const a=g.attributes.position,b=g.attributes.normal;
   const remap=(v,e)=>Math.sign(v)*(e-r+Math.round((Math.abs(v)/e-.2)*2.5)*r*.5);
   const size=new V(w*.5-r,h*.5-r,d*.5-r),neg=size.clone().negate();
   const p=new V(),q=new V();
   for(let j=0;j<a.count;j++){
    p.set(remap(a.getX(j),w*.5),remap(a.getY(j),h*.5),remap(a.getZ(j),d*.5));
    q.copy(p).clamp(neg,size);p.sub(q).normalize();b.setXYZ(j,p.x,p.y,p.z);
    p.multiplyScalar(r).add(q);a.setXYZ(j,p.x,p.y,p.z)
   }
  }
  return this.part(parent,m,g,x,y,z,rx,ry,rz)
 }
 tube(parent,m,a,b,r,top=r,count=12){
  const u=new V(...a),v=new V(...b),mid=u.clone().lerp(v,.5),d=v.sub(u);
  const g=new T.CylinderGeometry(top,r,d.length(),count);
  return this.part(parent,m,g,mid.x,mid.y,mid.z,new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()))
 }
 cord(parent,m,points,r,n=30){
  const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
  this.part(parent,m,new T.TubeGeometry(path,n,r,6,false),0,0,0)
 }
 finish(){
  for(const [parent,groups] of this.groups)for(const [mat,parts] of groups){
   const geo=parts.length===1?parts[0]:CFLoad.BufferGeometryUtils.mergeGeometries(parts);
   const mesh=new T.Mesh(geo,mat);mesh.name='Trim';parent.add(mesh);this.owner.push(geo);
   if(parts.length>1)for(const p of parts)p.dispose()
  }
  this.groups.clear()
 }
}
class RoadCockpit extends Dashboard{
 constructor(display,car){
  super(display,car);
  const outer=this.outer=[];
  display.body.traverse(o=>{
   if(o.isMesh&&!this.root.getObjectById(o.id)&&!window.Companion?.seat?.person?.root?.getObjectById(o.id))outer.push([o,o.visible])
  });
  const kit=new TrimKit(this.resources),sport=car.type==='sport',suv=car.type==='suv';
  const shell=this.shell=kit.group(this.root,0,sport?-.2:suv?.15:0,sport?.08:suv?.18:0);
  shell.name='Driver view';shell.visible=false;
  const black=kit.mat(0x0a0d11,.61),charcoal=kit.mat(0x222528,.96),
   fabric=kit.mat(sport?0x202225:suv?0x3a3430:0x313539,.88),
   bright=kit.mat(0xb7bbba,.255,.81),chrome=kit.mat(0x75797b,.22,.74),
   belt=kit.mat(sport?0x912a1c:suv?0x745441:0x344852,.58,.16),
   thread=kit.mat(sport?0xd66837:suv?0xeeb978:0xa9bbba,.85,0,.15),
   light=kit.mat(sport?0xff7b47:suv?0xffc173:0x44d1c0,.47,.15,1.25);
  for(const m of [charcoal,fabric,belt]){
   m.customProgramCacheKey=()=> 'pebbled-trim-v1';
   m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 localP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;');
    s.fragmentShader='varying vec3 localP;\n'+s.fragmentShader.replace('#include <map_fragment>',[
     '#include <map_fragment>',
     'vec3 grain=fract(floor(localP*1090.)*vec3(.1031,.1134,.1327));',
     'grain+=dot(grain.xyz,grain.yzx+19.19);',
     'float leather=fract((grain.x+grain.y)*grain.z);',
     'diffuseColor.rgb*=1.+.32*(leather-.5)*(1.-smoothstep(.55,1.12,length(vViewPosition)));'
    ].join('\n'))
   }
  }
  const hood=this.hood=kit.mat(CarFinish[display.selected],.216,.71);
  hood.envMapIntensity=1.12;
  const box=(...a)=>kit.box(shell,...a);
  const screen=(n,parent,x,y,z,w,h)=>{
   const g=h?new T.PlaneGeometry(w,h):new T.CircleGeometry(w,48);
   const item=new T.Mesh(g,this.items[n].o.material);
   item.rotation.y=PI;item.position.set(x,y,z);parent.add(item);this.resources.push(g)
  };
  // Hood, curved windshield foot, door frames and the back half of the interior.
  box(hood,0,.844,1.39,1.74,.149,1.77,.069,.079);
  this.mirrorSlots=[];
  for(const s of [-1,1]){
   box(hood,s*.652,.906,1.404,.196,.078,1.512,.038,.085,s*.032);
   kit.cord(shell,black,[[s*.778,.948,.705],[s*.45,.968,.776],[s*.1,.966,.798],[0,.963,.795]],.018);
   kit.tube(shell,black,[s*.846,.907,.726],[s*.674,1.542,.015],.061,.043,16);
   kit.tube(shell,fabric,[s*.837,.911,.665],[s*.664,1.548,-.024],.063,.052,16);
   kit.tube(shell,charcoal,[s*.826,.959,.657],[s*.849,.987,-1.48],.036,.052);
   kit.tube(shell,black,[s*.678,1.534,.01],[s*.698,1.554,-1.56],.042,.043);
   box(fabric,s*.695,1.568,-.677,.083,.1,1.602,.04,0,s*.03);
   box(fabric,s*.771,1.055,-.996,.103,1.08,.172,.05,0,0,-s*.163);
   box(charcoal,s*.856,.618,-.401,.125,.674,2.166,.049);
   box(belt,s*.802,.829,-.421,.079,.221,1.65,.033);
   box(chrome,s*.761,.851,-.278,.023,.019,1.35,.009);
   box(black,s*.758,.882,-.269,.017,.057,.345,.008);
   box(bright,s*.746,.893,-.29,.025,.028,.279,.011);
   box(fabric,s*.737,.64,-.362,.18,.106,.735,.049);
   // Side mirrors and housing.
   box(black,s*.926,1,.378,.21,.056,.081,.026,0,-s*.05,0);
   box(hood,s*1.036,1.038,.391,.229,.129,.087,.042,0,-s*.236);
   box(black,s*1.028,1.041,.362,.217,.12,.063,.031,0,-s*.236);
   box(chrome,s*1.023,1.042,.336,.194,.098,.02,.009,0,-s*.236);
   this.mirrorSlots.push(kit.group(shell,s*1.02,1.042,.323,0,-s*.236));
   box(belt,s*.379,.441,-.394,.57,.14,.699,.065);
   box(charcoal,s*.38,.824,-.698,.536,.871,.189,.09,.128);
   box(fabric,s*.385,1.311,-.772,.332,.271,.145,.068,.066);
   box(charcoal,s*.379,.796,-.597,.444,.782,.078,.038,.128)
  }
  box(fabric,0,1.6,-.746,1.442,.126,1.822,.056);
  box(black,0,1.553,.061,1.331,.058,.074,.026);
  for(const s of [-1,1])box(fabric,s*.386,1.525,-.093,.493,.041,.234,.02,.15);
  box(charcoal,0,.564,-1.367,1.757,.789,.184,.066);
  box(black,0,.199,-.442,1.728,.069,2.012);
  box(charcoal,0,.408,-.273,.254,.356,1.411,.055);
  box(fabric,0,.589,-.483,.248,.065,.52,.032);
  box(chrome,0,.595,-.119,.214,.017,.154,.008);
  // Sculpted dash with a continuous inlay, vents, gauges and a sloped infotainment console.
  box(black,0,.645,.405,1.71,.478,.786,.087);
  box(charcoal,0,.934,.443,1.7,.151,.644,.074,.015);
  box(belt,0,.818,.126,1.654,.111,.197,.043);
  box(chrome,0,.868,.025,1.641,.016,.025,.007);
  box(light,0,.861,.019,1.593,.0027,.006,.001);
  for(const s of [-1,1]){
   box(black,s*.661,1.005,.35,.151,.019,.126,.009);
   for(let j=0;j<5;j++)box(fabric,s*.661,1.015,.305+j*.021,.143,.002,.008);
   for(let i=0;i<2;i++)box(black,s*.297,.998,.522+.031*i,.391,.025,.023,.011);
   const vent=kit.group(shell,s*.677,.936,-.009,0,s*.155);
   kit.box(vent,chrome,0,0,0,.17,.095,.066,.025);
   kit.box(vent,black,0,0,-.014,.156,.085,.061,.021);
   for(let j=-2;j<=2;j++)kit.box(vent,fabric,0,j*.014,-.041,.137,.006,.019,.002,-.25);
   kit.box(vent,bright,0,.004,-.053,.028,.012,.009,.004);
   for(let j=0;j<28;j++)box(thread,s*(.021+.0285*j),.996,.153,.019,.0015,.0023)
  }
  const cluster=kit.group(shell,.37,.949,.186,.253);
  kit.box(cluster,charcoal,0,0,.021,.381,.169,.254,.069);
  kit.box(cluster,black,0,.006,-.07,.357,.146,.078,.037);
  kit.box(cluster,fabric,0,.072,-.061,.328,.026,.121,.012,.07);
  kit.box(cluster,chrome,0,.068,-.122,.306,.004,.004,.002);
  for(let i=0;i<2;i++){
   const x=i?-.085:.085;
   kit.part(cluster,chrome,new T.TorusGeometry(.0477,.004,9,55),x,.003,-.11);
   kit.part(cluster,black,new T.TorusGeometry(.045,.0024,8,52),x,.003,-.111);
   screen(i,cluster,x,.003,-.112,.0446)
  }
  screen(2,cluster,0,.003,-.112,.073,.055);
  const radio=kit.group(shell,-.015,.908,-.078,.334,-.133);
  kit.box(radio,black,0,-.064,.089,.329,.33,.175,.037);
  kit.box(radio,chrome,0,0,0,.318,.186,.027,.013);
  kit.box(radio,black,0,0,-.008,.312,.179,.026,.012);
  screen(3,radio,0,0,-.0215,.291,.164);
  for(const s of [-1,1]){
   kit.box(radio,black,s*.074,-.128,0,.13,.046,.012,.005);
   for(let j=-1;j<=1;j++)kit.box(radio,bright,s*.074,-.128+j*.011,-.007,.124,.002,.009);
   kit.tube(radio,chrome,[s*.096,-.183,0],[s*.096,-.183,-.024],.024,.022,24);
   kit.tube(radio,black,[s*.096,-.183,-.024],[s*.096,-.183,-.027],.019,.019,24)
  }
  // Column and flat-bottom inspired sport wheel. Spokes rotate with the front rack.
  kit.tube(shell,black,[.37,.811,.209],[.37,.891,-.038],.087,.058);
  const wheel=kit.group(shell,.37,.94,-.128,.349);
  const ring=this.ring=kit.group(wheel);
  kit.part(ring,charcoal,new T.TorusGeometry(.172,.0175,16,88),0,0,0);
  kit.part(ring,belt,new T.TorusGeometry(.162,.0061,10,78),0,0,-.008);
  kit.part(ring,thread,new T.TorusGeometry(.16,.0013,8,78),0,0,-.014);
  for(let s of [-1,1]){
   kit.box(ring,charcoal,s*.112,-.01,0,.113,.049,.046,.021,0,0,s*.095);
   kit.box(ring,chrome,s*.108,-.023,-.02,.109,.012,.012,.005,0,0,s*.09);
   kit.box(ring,black,s*.104,-.002,-.022,.064,.031,.011,.005,0,0,s*.09);
   kit.box(ring,light,s*.104,.004,-.028,.017,.002,.002,.001);
   for(const i of [-1,1])kit.box(ring,bright,s*.104+i*.019,-.003,-.028,.006,.004,.003,.001);
   kit.box(ring,chrome,s*.032,-.104,0,.019,.118,.017,.008,0,0,-s*.191);
   kit.box(ring,black,s*.039,-.105,.008,.029,.127,.034,.014,0,0,-s*.191);
   kit.tube(wheel,black,[s*.04,-.027,.088],[s*.184,.007,.077],.012,.01);
   kit.tube(wheel,charcoal,[s*.167,.003,.078],[s*.208,.012,.073],.017,.018)
  }
  kit.box(ring,charcoal,0,-.012,-.009,.147,.118,.076,.037);
  kit.box(ring,black,0,-.014,-.038,.132,.105,.032,.016);
  kit.part(ring,bright,new T.TorusGeometry(.022,.0029,8,38),0,-.003,-.055);
  for(let s of [-1,1])kit.box(ring,bright,s*.006,-.005,-.055,.005,.024,.005,.002,0,0,-s*.52);
  kit.box(ring,sport?light:chrome,0,.172,-.001,.012,.036,.036,.005);
  // Mirrors are fed by a second view of the same world, never by an HTML screenshot.
  const unit=kit.group(shell,.049,1.39,.022,0,-.206);
  kit.box(unit,black,0,.092,.02,.041,.135,.051,.02);
  kit.box(unit,black,0,0,0,.273,.086,.037,.018);
  kit.box(unit,chrome,0,0,-.016,.255,.074,.011,.005);
  kit.box(unit,light,.095,-.041,-.016,.009,.0023,.003);
  this.mirrorPlane=unit;
  this.wake=-1;
  this.glass=new RainGlass(this);
  kit.finish()
 }
 mirror(dt){
  this.wake-=dt;
  if(this.wake>0)return;
  this.wake=[.168,.089,.061][quality];
  if(!this.target){
   const target=this.target=new T.WebGLRenderTarget(448,126);
   const rear=this.rear=new T.PerspectiveCamera(28,448/126,.22,5600);
   target.texture.wrapS=T.RepeatWrapping;
   target.texture.repeat.x=-1;target.texture.offset.x=1;
   const mat=this.reflector=new T.MeshBasicMaterial({color:0xd5e1dd,map:target.texture,toneMapped:false});
   this.decode={value:0};
   mat.customProgramCacheKey=()=>'cockpit-mirror-2';
   mat.onBeforeCompile=s=>{
    s.uniforms.readSrgb=this.decode;
    s.fragmentShader='uniform float readSrgb;\n'+s.fragmentShader.replace('#include <map_fragment>',[
     'vec4 surface=texture2D(map,vMapUv);',
     'surface.rgb=mix(surface.rgb,pow(max(vec3(.0),(surface.rgb+.055)/1.055),vec3(2.4)),readSrgb);',
     'diffuseColor*=surface;'
    ].join('\n'))
   };
   const g=new T.PlaneGeometry(.249,.069);
   const face=new T.Mesh(g,mat);
   face.rotation.y=PI;face.position.z=-.0221;this.mirrorPlane.add(face);
   this.resources.push(g,mat,target);
   this.mirrorSlots.forEach((frame,i)=>{
    const g=new T.PlaneGeometry(.186,.092);
    const a=g.attributes.uv;
    for(let j=0;j<a.count;j++)a.setXY(j,(i?.14:.7)+a.getX(j)*.16,.325+.31*a.getY(j));
    const face=new T.Mesh(g,mat);face.rotation.y=PI;frame.add(face);this.resources.push(g)
   })
  }
  const r=this.rear,display=this.display,spec=this.car.spec;
  r.position.copy(display.body.localToWorld(new V(0,spec.view,-spec.end-.095)));
  r.quaternion.copy(display.root.quaternion);r.rotateX(-.081);
  r.updateMatrixWorld();
  const target=this.target;
  const w=[256,384,512][quality];if(target.width!==w)target.setSize(w,w*9/32);
  const saved=renderer.getRenderTarget(),update=renderer.shadowMap.needsUpdate;
  const shown=display.body.visible,pos=sky.position.clone();
  try{
   renderer.shadowMap.needsUpdate=false;
   // Hide the body, but keep the headlight count constant for the scene shaders.
   display.body.visible=false;sky.position.copy(r.position);
   // In the two direct modes the tiny rear view uses the same output
   // transform as the main view. A framebuffer copy avoids compiling a
   // separate linear-output variant of every street material on first use.
   const canvas=renderer.domElement;
   if(quality<2&&!saved&&el.width>=w&&el.height>=target.height&&renderer.capabilities.isWebGL2){
    if(!this.picture||this.picture.image.width!==w){
     this.picture?.dispose();
     this.picture=new T.FramebufferTexture(w,target.height);
     this.picture.colorSpace=T.NoColorSpace;
     this.picture.magFilter=this.picture.minFilter=T.LinearFilter;
     this.picture.wrapS=T.RepeatWrapping;
     this.picture.repeat.x=-1;this.picture.offset.x=1;
     this.picture.needsUpdate=true
    }
    const viewport=renderer.getViewport(new T.Vector4()),scissor=renderer.getScissor(new T.Vector4());
    const was=renderer.getScissorTest(),ratio=renderer.getPixelRatio();
    try{
     renderer.setViewport(0,0,(w+.2)/ratio,(target.height+.2)/ratio);
     renderer.setScissor(0,0,(w+.2)/ratio,(target.height+.2)/ratio);
     renderer.setScissorTest(true);
     StreetView.render(r,1);
     renderer.copyFramebufferToTexture(new T.Vector2(0,0),this.picture);
     this.decode.value=1;this.reflector.map=this.picture
    }finally{
     renderer.setViewport(viewport);renderer.setScissor(scissor);renderer.setScissorTest(was)
    }
   }else{
    this.decode.value=0;this.reflector.map=target.texture;
    renderer.setRenderTarget(target);renderer.clear();StreetView.render(r,1)
   }
  }finally{
   renderer.setRenderTarget(saved);renderer.shadowMap.needsUpdate=update;
   display.body.visible=shown;sky.position.copy(pos)
  }
 }
 use(inside){
  if(this.shell.visible===inside)return;
  this.shell.visible=inside;
  for(const [o,was] of this.outer)o.visible=was&&!inside;
  for(const {o} of this.items)o.visible=!inside;
  this.cooldown=this.wake=-1
 }
 frame(dt,inside){
  if(!this.shell)return super.frame(dt,inside);
  inside=inside&&!key.has('KeyQ');
  this.use(inside);
  super.frame(dt,inside);
  if(this.car.gear<0&&!this.parking)this.parking=new ParkingCamera(this);
  this.parking?.frame(dt);
  if(!inside)return;
  this.ring.rotation.z=this.car.steer*4.8;
  this.glass.frame(dt,this.car.v);
  this.hood.color.set(CarFinish[this.display.selected]);
  this.mirror(dt)
 }
 dispose(){this.picture?.dispose();this.parking?.dispose();this.use(false);super.dispose()}
}
