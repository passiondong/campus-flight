'use strict';
// Clip the mapped shoreline geometry against the same grid triangles as the terrain.
// This avoids banks sticking through the surface even on gently sloping streams.
let mirrorCam,reflectionTarget,waterMesh,waterParams,reflectSites=[],lastReflect=0;
const clipSide=(p,A,B,C)=>{
  if(!p.length)return p;
  let q=[],a=p[p.length-1],l=A*a[0]+B*a[1]-C;
  for(let b of p){
   let m=A*b[0]+B*b[1]-C;
   if((l<-1e-6&&m>1e-6)||(l>1e-6&&m<-1e-6)){
    let t=l/(l-m);
    q.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])
   }
   if(m<=1e-6)q.push(b);
   a=b;l=m
  }
  return q
 };
function waterBodies(){
 const sheet=new Batch(),dx=D.r*2/(D.g-1);
 reflectSites=[];lastReflect=0;
 const utility=new T.Color(tropic?0x347b75:0x3d736a),aqua=new T.Color(0x39b8cb);
 const clip=clipSide;
 const emit=(p,col,fixed)=>{
  if(p.length<3)return;
  const v=([u,z])=>[u,fixed??height(u,z)+.052,z];
  for(let j=1;j<p.length-1;j++){
   let a=p[0],b=p[j],c=p[j+1];
   if(Math.abs(cross2(a,b,c))<.0009)continue;
   if(cross2(a,b,c)>0)[c,b]=[b,c];
   sheet.tri(v(a),v(b),v(c),col)
  }
 };
 for(let [mode,ps,sp,rect,name,area] of D.areas){
  if((mode!=='water'&&mode!=='pool')||area<30||D.k==='nus'&&name==='SRC Swimming Pool')continue;
  let pool=mode==='pool',fixed=null;
  if(D.k==='ntu'&&name==='ADM reflecting pool'){const b=D.b.find(t=>t.id===49968559);fixed=b.y-b.h-.44}
  if(pool&&D.k==='nus'&&['Main Pool','Training Pool','USC Indoor Pool'].includes(name)){const b=D.b.find(b=>b.id===730956214);fixed=b.y-b.h-2.71}
  if(Venues.pool&&name==='Jiulonghu indoor lanes')continue;
  if(pool&&D.k==='nus'&&name==='UTown Pool')fixed=D.b.find(b=>b.id===125774787).y+.425;
  const points=ps.map(r=>r.map(([x,z])=>new T.Vector2(x,z)));
  const ix=T.ShapeUtils.triangulateShape(points[0],points.slice(1));
  let raw=points.flat().map(t=>[t.x,t.y]);
  const tint=pool?aqua:utility;
  if(area>210&&!pool){
   // A small pond has one mirror plane even if its banks follow a sloping DEM.
   // Changing probe near a shore must not move a specular reflection vertically.
   const readings=ps[0].map(([x,z])=>height(x,z));
   const level=fixed??(Math.max(...readings)-Math.min(...readings)<.36?readings.reduce((a,b)=>a+b,0)/readings.length+.049:null);
   let path=segments([...ps[0],ps[0][0]]);
   for(let s=0;s<path.length;s+=17.5){
    let [x,z]=path.at(s);
    reflectSites.push([x,z,level??height(x,z)+.049,Math.min(1.2,Math.pow(area/5000,.3))])
   }
  }
  for(let [i,j,k] of ix){
   const tri=[raw[i],raw[j],raw[k]],zs=tri.map(t=>t[1]);
   for(let Z=dx*Math.floor(Math.min(...zs)/dx);Z<Math.max(...zs);Z+=dx){
    const section=clip(clip(tri,0,-1,-Z),0,1,Z+dx);
    if(section.length<3)continue;
    let xs=section.map(t=>t[0]);
    for(let X=dx*Math.floor(Math.min(...xs)/dx);X<Math.max(...xs);X+=dx){
     const strip=clip(clip(section,-1,0,-X),1,0,X+dx);
     if(strip.length<3)continue;
     emit(clip(strip,1,1,X+Z+dx),tint,fixed);
     emit(clip(strip,-1,-1,-X-Z-dx),tint,fixed)
    }
   }
  }
 }
 if(!sheet.p.length){waterMesh=null;return}
 if(!mirrorCam)mirrorCam=new T.PerspectiveCamera();
 if(!reflectionTarget){
  reflectionTarget=new T.WebGLRenderTarget(672,420,{type:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true});
  reflectionTarget.texture.name='Shore reflection'
 }
 waterParams={
  weatherCover:shelterMap,campusRadius:{value:D.r},seconds:phase,snowfall:snowAmount,rainfall:rainAmount,evening:night,
  uDome:{value:null},uDusk:{value:0},uSky:sky.material.uniforms.zen,uHorizon:sky.material.uniforms.horizon,uSun:sky.material.uniforms.lightDir,
  uFade:{value:scene.fog.density},mirror:{value:reflectionTarget.texture},uWaterHeight:{value:0},uMix:{value:0},projectReflection:{value:new T.Matrix4()}
 };
 const mat=new T.ShaderMaterial({
  uniforms:waterParams,vertexColors:true,side:T.DoubleSide,
  polygonOffset:true,polygonOffsetFactor:-.5,polygonOffsetUnits:-1,
  vertexShader:`
   varying vec3 worldPos,albedo;varying vec4 reflection;
   uniform mat4 projectReflection;uniform float uWaterHeight;
   void main(){
    vec4 wp=modelMatrix*vec4(position,1.);
    worldPos=wp.xyz;albedo=color.rgb;reflection=projectReflection*vec4(wp.x,uWaterHeight,wp.z,1.);
    gl_Position=projectionMatrix*viewMatrix*wp;
   }`,
  fragmentShader:weatherCommon+`
   uniform vec3 uSky,uHorizon,uSun;
   uniform float uDusk;uniform sampler2D uDome;
   uniform float uWaterHeight,uFade,uMix;
   uniform sampler2D mirror;
   varying vec3 worldPos,albedo;varying vec4 reflection;
   void main(){
    vec3 eye=normalize(cameraPosition-worldPos);
    float dist=distance(cameraPosition,worldPos);
    vec2 uv=worldPos.xz;
    float t=seconds*.52;
    float a=noise2(uv*vec2(.89,2.31)+vec2(t,t*.41));
    float b=noise2(uv*vec2(2.66,5.13)+vec2(.62*t,-t));
    float ripple=sin(uv.x*1.41+uv.y*2.52+t*1.43+a*3.2);
    float fineWave=(noise2(uv*vec2(4.79,9.58)-vec2(.93*t,.4*t))-.5)*(1.-smoothstep(31.,140.,dist));
    vec2 jitter=vec2(a-.5,b-.5)*(.045+.049*rainfall)+vec2(.014,-.016)*ripple+vec2(-.026,.038)*fineWave;
    jitter*=1.-smoothstep(120.,670.,dist)*.84;
    vec3 n=normalize(vec3(jitter.x,1.,jitter.y));
    vec3 d=reflect(-eye,n);
    float fresnel=.08+.84*pow(1.-clamp(eye.y,0.,1.),2.3);
    float blue=step(.43,albedo.b),shade=1.-evening*.7;
    vec3 water=mix(albedo*vec3(.74,.76,.82),albedo*vec3(1.19,1.14,1.25),a*.55+b*.3);
    vec3 env=mix(uHorizon,uSky,sqrt(max(0.,d.y)));
    vec2 polar=vec2((atan(d.z,d.x)-atan(uSun.z,uSun.x))*.15915494+.595,asin(clamp(d.y,0.,.99999))*.63661977);
    vec3 skyTint=texture2D(uDome,polar).rgb*mix(vec3(.96,1.,1.),vec3(1.16,.731,.48),uDusk);
    env=mix(env,skyTint,(1.-step(.89,evening))*.89*smoothstep(.015,.28,d.y));
    float surfaceOffset=abs(worldPos.y-uWaterHeight);
    float m=uMix*(1.-smoothstep(.25,2.2,surfaceOffset))*(1.-blue);
    if(m>.001&&reflection.w>.05){
     vec2 st=reflection.xy/reflection.w*.5+.5;
     vec2 adjusted=st+jitter*vec2(.133,.113);
     float mask=smoothstep(.0,.042,min(min(adjusted.y,1.-adjusted.y),min(adjusted.x,1.-adjusted.x)));
     vec3 reflected=texture2D(mirror,clamp(adjusted,.001,.999)).rgb;
     env=mix(env,reflected,m*mask);
    }
    float glint=pow(max(0.,dot(d,normalize(uSun))),370.);
    vec3 col=mix(water*shade,env,clamp(fresnel+.141*m+.18*rainfall+.067,0.,.886));
    col+=vec3(1.38,1.27,.92)*glint*(1.-rainfall*.9)*(1.-snowfall*.8)*shade;
    col+=vec3(.04,.054,.046)*smoothstep(.8,.98,b)*shade;
    col+=vec3(.34,.46,.54)*wetRings(worldPos)*shade*exposed(worldPos);
    col=mix(col,vec3(.55,.65,.77)*shade,snowfall*exposed(worldPos)*(.16+.38*smoothstep(.61,.88,noise2(uv*.19))));
    float fog=1.-exp(-uFade*uFade*dist*dist);
    gl_FragColor=vec4(mix(col,uHorizon,fog),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 waterMesh=sheet.build(mat,false,false);waterMesh.name='Mapped water surfaces';waterMesh.renderOrder=1
 if(Venues.pool)buildAquaticSurface(Venues.pool,waterParams)
}
function reflectWater(time,force=false){
 if(!waterMesh)return;
 const lens=Avatar.camera,p=lens.position,uniform=waterParams;
 const r=Venues.pool,local=r&&Venues.local(r.site,p);
 const pool=!!(r&&r.root.visible&&Math.abs(local.x-12.3)<46&&Math.abs(local.z)<29&&local.y>.418&&local.y<12.48);
 uniform.uFade.value=scene.fog.density;
 if(Venues.current&&Venues.current===Venues.arena||!pool&&(quality===0||p.y>216||!reflectSites.length)||mapOpen){uniform.uMix.value=0;return}
 const dir=lens.getWorldDirection(new V());
 let bestScore=1e9,heightAt=0,distance=0;
 for(let [x,z,h,w] of reflectSites){
  const d=(x-p.x)**2+(z-p.z)**2+(p.y-h)**2;
  if(d>102400||h>p.y-.45)continue;
  let look=(x-p.x)*dir.x+(z-p.z)*dir.z+(h-p.y)*dir.y;
  if(look<Math.sqrt(d)*.38)continue;
  const score=d/(w*look+.001);
  if(score<bestScore){bestScore=score;heightAt=h;distance=Math.sqrt(d)}
 }
 if(pool){heightAt=r.waterY;distance=7}
 else if(bestScore===1e9){uniform.uMix.value=0;return}
 if(!force&&uniform.uMix.value>0&&Math.abs(heightAt-uniform.uWaterHeight.value)<.018&&time-lastReflect<(pool?[99,60,32][quality]:quality===2?22:46))return;
 lastReflect=time;uniform.uMix.value=clamp((317-distance)/113,0,1);
 const w=pool?[368,704,1136][quality]:quality===2?1056:672;
 const h=Math.min(1000,Math.max(208,Math.round(w/lens.aspect)));
 if(reflectionTarget.width!==w||reflectionTarget.height!==h)reflectionTarget.setSize(w,h);
 const cam=mirrorCam,up=new V(0,1,0).applyQuaternion(lens.quaternion);
 cam.position.copy(p);cam.position.y=2*heightAt-p.y;
 cam.up.set(-up.x,up.y,-up.z);
 dir.y=-dir.y;cam.lookAt(cam.position.clone().add(dir));
 cam.updateMatrixWorld();
 cam.projectionMatrix.copy(lens.projectionMatrix);cam.far=lens.far;
 uniform.projectReflection.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 uniform.uWaterHeight.value=heightAt;
 // Oblique near clipping avoids mirroring any geometry beneath the waterline.
 const plane=new T.Plane(new V(0,1,0),-heightAt+.06).applyMatrix4(cam.matrixWorldInverse);
 const cp=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant),proj=cam.projectionMatrix.elements;
 const q=new T.Vector4((Math.sign(cp.x)+proj[8])/proj[0],(Math.sign(cp.y)+proj[9])/proj[5],-1,(1+proj[10])/proj[14]);
 cp.multiplyScalar(2/cp.dot(q));
 proj[2]=cp.x;proj[6]=cp.y;proj[10]=cp.z+1-.0006;proj[14]=cp.w;
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 const old=renderer.getRenderTarget(),particles=precipitation.visible,was=renderer.shadowMap.needsUpdate;
 try{
  waterMesh.visible=false;precipitation.visible=false;renderer.shadowMap.needsUpdate=false;
  if(r?.water)r.water.visible=false;
  sky.position.copy(cam.position);renderer.setRenderTarget(reflectionTarget);renderer.clear();StreetView.render(cam,2)
 }finally{
  renderer.setRenderTarget(old);waterMesh.visible=true;precipitation.visible=particles;renderer.shadowMap.needsUpdate=was;sky.position.copy(p)
  if(r?.water)r.water.visible=true;
 }
}

