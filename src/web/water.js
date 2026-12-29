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
  const v=([u,z])=>{const h=fixed??height(u,z)+.052;return [u,D.k==='ntu'?NanyangCascade.level(u,z,h):h,z]};
  for(let j=1;j<p.length-1;j++){
   let a=p[0],b=p[j],c=p[j+1];
   if(Math.abs(cross2(a,b,c))<.0009)continue;
   if(cross2(a,b,c)>0)[c,b]=[b,c];
   sheet.tri(v(a),v(b),v(c),col)
  }
 };
 for(let [mode,ps,sp,rect,name,area] of D.areas){
  const market=D.k==='nus'&&(name==='Town Plaza · water court'||name==='Town Plaza · runnel');
  if((mode!=='water'&&mode!=='pool')||area<30&&!market||D.k==='nus'&&name==='SRC Swimming Pool')continue;
  const court=name==='Tan Chin Tuan fountain';
  const black=name==='Chinese Heritage Centre Plaza';
  let pool=mode==='pool',fixed=market?CreateCampus.pond:black?5.389:court?27.94:NanyangLake.level(ps);
  if(D.k==='ntu'&&(name==='ADM reflecting pool'||name==='ADM east runnel')){const b=D.b.find(t=>t.id===49968559);fixed=b.y-b.h-.44}
  if(Venues.lapPool&&name==='KRGH · Pool')continue;
  if(pool&&D.k==='nus'&&['Main Pool','Training Pool','USC Indoor Pool'].includes(name)){const b=D.b.find(b=>b.id===730956214);fixed=b.y-b.h-2.71}
  if(Venues.pool&&name==='Jiulonghu indoor lanes')continue;
  if(pool&&D.k==='nus'&&name==='UTown Pool'){fixed=Riady.pool;reflectSites.push([-344.8,-793.5,fixed,.976,area])}
  const points=ps.map(r=>r.map(([x,z])=>new T.Vector2(x,z)));
  const ix=T.ShapeUtils.triangulateShape(points[0],points.slice(1));
  let raw=points.flat().map(t=>[t.x,t.y]);
  const tint=market?new T.Color(0x34575d):name==='ADM reflecting pool'||name==='ADM east runnel'?new T.Color(0x334137):black?new T.Color(0x353434):court?new T.Color(0x79a7a6):pool?aqua:utility;
  if(area>210&&!pool){
   // A small pond has one mirror plane even if its banks follow a sloping DEM.
   // Changing probe near a shore must not move a specular reflection vertically.
   const readings=ps[0].map(([x,z])=>height(x,z));
   const level=fixed??(Math.max(...readings)-Math.min(...readings)<.36?readings.reduce((a,b)=>a+b,0)/readings.length+.049:null);
   let path=segments([...ps[0],ps[0][0]]);
   for(let s=0;s<path.length;s+=17.5){
    let [x,z]=path.at(s);
    reflectSites.push([x,z,level??height(x,z)+.049,Math.min(1.2,Math.pow(area/5000,.3)),area])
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
  admJets:{value:AdmCourt.jets},
  uDome:{value:null},uDusk:{value:0},uSky:sky.material.uniforms.zen,uHorizon:sky.material.uniforms.horizon,uSun:sky.material.uniforms.lightDir,
  uFade:{value:scene.fog.density},mirror:{value:reflectionTarget.texture},uWaterHeight:{value:0},uMix:{value:0},projectReflection:{value:new T.Matrix4()}
 };
 const mat=new T.ShaderMaterial({
  // Skip unrelated campus fountain loops on the first water draw.
  defines:{TOWN_RUNNEL:+(D.k==='nus'),NANYANG_JETS:+(D.k==='ntu')},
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
   uniform vec2 admJets[18];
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
    float admPool=(1.-step(.079,albedo.g))*step(.046,albedo.g);
    float granite=1.-step(.046,albedo.g);
    jitter*=1.-.67*granite;
    d=reflect(-eye,normalize(vec3(jitter.x,1.,jitter.y)));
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
    #if NANYANG_JETS
    vec2 court=mat2(.775683,.631123,-.631123,.775683)*(uv-vec2(111.68,519.26));
    vec2 tiles=(court-vec2(.0,37.17))/vec2(1.028,.942),lines=abs(fract(tiles)-.5);
    vec2 width=clamp(fwidth(tiles),vec2(.001),vec2(.68));
    vec2 gaps=(1.-smoothstep(vec2(.002),.007+.53*width,lines))*.021/(.021+width*.53);
    float joint=max(gaps.x,gaps.y);
    #endif
    float glint=pow(max(.0,dot(d,normalize(uSun))),370.);
    float clarity=clamp(fresnel+.141*m+.18*rainfall+.067,0.,.886);
    vec3 col=mix(water*shade,env,clarity);
    #if TOWN_RUNNEL
    if(albedo.g>.092&&albedo.g<.098&&albedo.r<.043){
     vec2 p=mat2(.940056,.341017,-.341017,.940056)*(uv-vec2(-212.5,-644.4));
     float k=clamp(floor((p.x-46.398)/4.819+.5),0.,5.);
     vec2 nozzle=p.y<0.?vec2(36.738+k*4.819,-23.661-k*.479):vec2(46.398+k*4.819,8.737+k*.306);
     float r=length(p-nozzle);
     float wave=(1.-smoothstep(.049,1.379,r))*(1.-smoothstep(31.,88.,dist));
     float ring=.5+.5*sin(47.9*r-seconds*11.341+3.541*fineWave);
     float wash=.5+.266*cos(p.y*8.+a)+.173*sin(p.x*6.+b);
     vec3 slate=vec3(.029,.071,.075)*(.78+.52*wash);
     col=mix(slate*shade,env*vec3(.834,.929,1.),.318+.521*fresnel);
     col+=vec3(.129,.179,.157)*wave*(.387+ring*ring)*shade+wave*evening*vec3(.081,.233,.349);
    }
    #endif
    #if NANYANG_JETS
    if(granite>.5){
     // A wet black stone plaza. Use the same oval and stations as the
     // spray emitters. Solve the nearest station without an emitter loop.
     vec2 relative=abs(court-vec2(0.,37.17));
     vec2 nearest=vec2(clamp(floor(relative.x/.74)*.74+.37,.37,4.81),3.06);
     if(relative.x>4.81){
      float theta=atan(relative.x-4.81,max(.001,relative.y));
      float u=min(4.,floor(theta*2.864789+.5))*.349066;
      nearest=vec2(4.81,0.)+vec2(sin(u),cos(u))*3.06;
     }
     float radius=distance(relative,nearest);
     float wet=(1.-smoothstep(.06,.829,radius))*(1.-smoothstep(23.,69.,dist));
     float waves=.5+.5*cos(56.36*radius-12.48*seconds+4.*fineWave);
     float pulse=wet*waves*waves;
     float speckle=fract(dot(floor(tiles),vec2(.7191,.3037)));
     float dye=.053+.021*speckle+.033*b+.019*a;
     vec3 slab=vec3(dye,dye*.965,dye*.901)+vec3(.186,.154,.128)*joint*(1.-smoothstep(34.,76.,dist));
     float cover=(.114+.193*clarity-.129*wet+.151*rainfall)*(1.-.104*evening);
     col=mix(slab*shade,env,cover);
     col+=vec3( .137,.158,.204)*(pulse+.473*wet)*shade;
     float flash=1.-smoothstep(.87,1.,abs(sin(.85*seconds+3.41*nearest.x)));
     vec3 glow=mix(vec3(.174,.356,1.29),vec3(1.121,.023,.364),.25+.71*flash);
     col+=glow*evening*evening*wet*(.41*pulse+.67*exp(-9.*radius));
    }
    if(admPool>.5){
     vec2 point=uv-vec2(100.2,-99.6);
     float closest=36.;
     for(int i=0;i<18;i++){
      vec2 offset=point-admJets[i];
      closest=min(closest,dot(offset,offset));
     }
     float r=sqrt(closest);
     float wave=(1.-smoothstep(.08,1.463,r))*(1.-smoothstep(42.,107.,dist));
     float ring=.5+.5*cos(r*39.64-seconds*9.61+fineWave*4.+a*1.274);
     float crest=ring*ring*wave;
     float film=.098+.188*m+.604*pow(1.-clamp(eye.y,0.,1.),2.32)+.071*rainfall;
     vec3 dye=mix(vec3(.038,.067,.023),vec3(.109,.146,.061),b*.54+a*.36);
     float wash=.831+.173*noise2(point*2.479)+.116*fineWave;
     vec3 tone=env*vec3(.894,.982,.874);
     col=mix(dye*shade*wash,tone,clamp(film-crest*.28,.053,.917));
     col+=vec3(.136,.159,.152)*shade*(.213*wave+crest+.712*exp(-5.7*r));
    }
    #endif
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
 const pool=Venues.lapPool||Venues.pool;
 if(pool)buildAquaticSurface(pool,waterParams)
}
function reflectWater(time,force=false){
 if(!waterMesh)return;
 const lens=Avatar.camera,p=lens.position,uniform=waterParams;
 const r=Venues.lapPool||Venues.pool,local=r&&Venues.local(r.site,p);
 const pool=!!(r&&r.root.visible&&Math.abs(local.x-12.3)<46&&Math.abs(local.z)<29&&local.y>.418&&local.y<12.48);
 uniform.uFade.value=scene.fog.density;
 if(Venues.current&&Venues.current===Venues.arena||!pool&&(quality===0||p.y>216||!reflectSites.length)||mapOpen){uniform.uMix.value=0;return}
 const dir=lens.getWorldDirection(new V());
 // A distant strip of water at grazing incidence often covers less than
 // one screen row. Its analytic sky, sun and waves are always drawn. Spend
 // a second scene pass only where reflected buildings can be resolved.
 const adaptive=FramePace.adaptive&&!pool;
 const focal2=.25/(lens.aspect*Math.tan(lens.fov*Math.PI/360)**2);
 const pressure=FramePace.outdoor;
 let bestScore=1e9,heightAt=0,distance=0,weight=1;
 for(let [x,z,h,w,area] of reflectSites){
  const d=(x-p.x)**2+(z-p.z)**2+(p.y-h)**2;
  if(d>102400||h>p.y-.45)continue;
  let look=(x-p.x)*dir.x+(z-p.z)*dir.z+(h-p.y)*dir.y;
  if(look<Math.sqrt(d)*.38)continue;
  const reach=Math.sqrt(d);
  let coverage=1;
  if(adaptive){
   const ratio=area*(p.y-h)*focal2/(d*reach+.01);
   const min=.00064+pressure*.0016;
   const size=clamp((ratio-min)/(min*1.75),0,1);
   const far=220+clamp((p.y-h)*1.7,0,97)-pressure*54;
   coverage=size*clamp((far-reach)/42,0,1);
   if(coverage<=0)continue
  }
  const score=d/(w*look*coverage+.001);
  if(score<bestScore){bestScore=score;heightAt=h;distance=reach;weight=coverage}
 }
 if(pool){heightAt=r.waterY;distance=7}
 else if(bestScore===1e9||distance>=317){uniform.uMix.value=0;return}
 const reuse=uniform.uMix.value>0&&Math.abs(heightAt-uniform.uWaterHeight.value)<(adaptive?.24:.018);
 uniform.uMix.value=weight*clamp((317-distance)/113,0,1);
 if(!force&&reuse&&time-lastReflect<(pool?[99,60,32][quality]:quality===2?22:65+FramePace.level*32))return;
 lastReflect=time;
 const w=pool?[368,704,1136][quality]:quality===2?1056:FramePace.budget>=2?432:640;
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

