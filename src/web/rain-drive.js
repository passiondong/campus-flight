'use strict';
// Local planar reflections for wet streets. The reflected lens follows the
// road slope, not world y=0. When the surface falls away, fade back to the
// rough sky lobe (e.g. Kent Ridge crests or the side of a bridge).
const RainDrive={
 matrix:{value:new T.Matrix4()},plane:{value:new T.Vector4()},
 tex:{value:null},strength:{value:0},last:-1e6,
 light(rain){
  if(!rain)return;
  const gold=lights==='gold',dark=lights==='night',u=sky.material.uniforms;
  u.storm.value=1;
  scene.fog.density=dark?.00213:gold?.00183:.00147;
  scene.fog.color.set(dark?0x24354b:gold?0xcbb3a1:0xb9c9d5);
  u.horizon.value.copy(scene.fog.color);
  if(!dark)u.zen.value.set(gold?0x8a8290:0x8498af);
  sun.intensity=dark?.249:gold?1.154:.836;
  skyLight.intensity=dark?.478:gold?1.543:1.927;
  skyLight.groundColor.set(dark?0x929eb8:gold?0xe6c2aa:0xbdbfc3)
 },
 material(s,road){
  Object.assign(s.uniforms,{wetView:this.matrix,rainLevel:this.plane,puddleImage:this.tex,puddleGain:this.strength});
  s.fragmentShader='uniform sampler2D puddleImage;\nuniform mat4 wetView;\nuniform vec4 rainLevel;\nuniform float puddleGain;\n'+s.fragmentShader
   .replace('#include <opaque_fragment>',`
   if(rainfall>.01){
    vec3 toEye=normalize(cameraPosition-vPlace);
    float nV=clamp(abs(toEye.y),.004,1.);
    float glancing=pow(1.-nV,4.);
    float radialDist=distance(cameraPosition,vPlace);
    float localFade=1.-smoothstep(31.,98.,radialDist);
    float park=exposed(vPlace);
    vec2 floorPos=vPlace.xz;
    float rut=noise2(floorPos*.43)*.57+noise2(floorPos*.149)*.36+noise2(floorPos*1.227)*.07;
    float waterFilm=smoothstep(.362,.688,rut);
    float reflection=(.046+.453*glancing)*(.337+.663*waterFilm)*park*£POWER£;
    vec3 skyTone=mix(vec3(.456,.527,.595),vec3(.025,.048,.087),evening);
    vec3 mirrorColor=skyTone;
    if(puddleGain>.0&&park>.0&&localFade>.0){
     vec4 clip=wetView*vec4(vPlace,1.);
     vec2 uv=clip.xy/max(.0001,clip.w)*.5+.5;
     vec2 edge=max(vec2(.0),abs(uv*2.-1.));
     float field=1.-smoothstep(.804,.985,max(edge.x,edge.y));
     float above=abs(dot(rainLevel,vec4(vPlace,1.)));
     float reliability=1.-smoothstep(.106,.37+radialDist*.0137,above);
     float valid=reliability*field*localFade*puddleGain*step(.01,clip.w);
     float wr=wetRings(vPlace);
     vec2 shift=grit.xy*(.018-.014*waterFilm)+vec2(.007,.014)*wr;
     shift.y+=(noise2(floorPos*2.81)-.5)*.029;
     vec3 surfaceColor=texture2D(puddleImage,uv+shift,.973+1.21*(1.-waterFilm)).rgb;
     float luminance=dot(surfaceColor,vec3(.262,.589,.149));
     surfaceColor+=surfaceColor*smoothstep(.63,.994,luminance)*evening*2.2;
     mirrorColor=mix(skyTone,surfaceColor,valid);
     outgoingLight+=vec3(.187,.219,.246)*wr*waterFilm*mix(.77,.266,evening);
    }
    outgoingLight=mix(outgoingLight,mirrorColor,reflection);
   }
   #include <opaque_fragment>`.replace('£POWER£',road?'1.':'0.43'))
 },
 reflect(source){
  this.strength.value=0;
  if(!rainAmount.value||Venues.current||!quality||mapOpen||!world||!window.ready)return;
  const from=source.position;
  const distance=from.y-height(from.x,from.z);
  if(distance>17||distance<.39)return;
  const when=performance.now(),dir=source.getWorldDirection(new V());
  if(dir.y>.264||dir.y<-.812)return;
  if(!this.cam){
   this.cam=new T.PerspectiveCamera();
   this.rt=new T.WebGLRenderTarget(2,2,{stencilBuffer:false,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
   this.rt.texture.generateMipmaps=true;
   this.rt.texture.name='Local rainfall reflection';
   this.anchor=new V(1e4,1e4,1e4)
  }
  if(this.tex.value&&when-this.last<(quality===2?55:92)&&from.distanceToSquared(this.anchor)<3.21){
   this.strength.value=1;return
  }
  this.last=when;this.anchor.copy(from);
  const w=quality===2?728:443,h=clamp(Math.round(w/source.aspect),174,702);
  if(this.rt.width!==w||this.rt.height!==h)this.rt.setSize(w,h);
  const focus=new V().copy(from).addScaledVector(dir,Journey.driving&&Journey.cam===0?10.067:6.924);
  const x=focus.x,z=focus.z;
  focus.y=laneLevel(x,z)+.057;
  const t=3.417;
  const n=new V(laneLevel(x-t,z)-laneLevel(x+t,z),2*t,laneLevel(x,z-t)-laneLevel(x,z+t)).normalize();
  const plane=new T.Plane().setFromNormalAndCoplanarPoint(n,focus);
  const dist=plane.distanceToPoint(from);
  if(dist<.263||dist>18.712)return;
  this.plane.value.set(n.x,n.y,n.z,plane.constant);
  const cam=this.cam;
  cam.position.copy(from).addScaledVector(n,-2*dist);
  cam.up.set(0,1,0).applyQuaternion(source.quaternion).reflect(n).negate();
  dir.reflect(n);cam.lookAt(cam.position.clone().add(dir));
  cam.near=.119;cam.far=5600;cam.aspect=source.aspect;
  cam.fov=Math.min(113,source.fov*1.161);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  this.matrix.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  plane.constant-=.21;
  plane.applyMatrix4(cam.matrixWorldInverse);
  const cp=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);
  const e=cam.projectionMatrix.elements;
  const q=new T.Vector4((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  cp.multiplyScalar(2/cp.dot(q));
  e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1-.00082;e[14]=cp.w;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const old=renderer.getRenderTarget(),pending=renderer.shadowMap.needsUpdate;
  const body=Journey.driving&&Journey.cam===1?Journey.display?.body:null;
  const shown=body?.visible,beforeSky=sky.position.clone();
  try{
   renderer.shadowMap.needsUpdate=false;
   if(body)body.visible=false;
   this.tex.value=null;
   sky.position.copy(cam.position);
   renderer.setRenderTarget(this.rt);renderer.clear();
   StreetView.render(cam,3)
  }finally{
   if(body)body.visible=shown;
   sky.position.copy(beforeSky);
   renderer.shadowMap.needsUpdate=pending;renderer.setRenderTarget(old)
  }
  this.tex.value=this.rt.texture;this.strength.value=1
 },
 clear(){
  this.last=-1e6;this.strength.value=0;this.tex.value=null
 }
};
