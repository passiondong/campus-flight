'use strict';
// Screen-space contact shading for the detailed WebGL 2 mode.
// Economy mode and standard driving keep the direct path for small GPUs.
const screenInfo={size:new T.Vector2(),requested:false,failed:false};
let sensor=null,aoBuffer=null,screenPlane=null,screenCam=null,shadePass=null,gradePass=null;
let bokehBuffer=null,bokehPass=null,portraitPass=null;
const focusBand={value:new T.Vector3(0,0,0)};
const circleMap={value:null};
const screenVert=`
varying vec2 coord;
void main(){
 coord=uv;gl_Position=vec4(position.xy,0.,1.);
}`;
const depthCode=`
varying vec2 coord;
uniform sampler2D depths;
uniform vec2 stepUv,proj;
uniform vec2 limits;
float depthAt(vec2 p){
 float v=textureLod(depths,p,0.).r;
 return limits.x/(1.-v*(1.-limits.x/limits.y));
}
vec3 pointAt(vec2 p){
 return vec3((p-.5)*proj,-1.)*depthAt(p);
}`;
const shadeShader=depthCode+`
void main(){
 vec3 p=pointAt(coord);float eye=-p.z;
 if(eye>1450.){gl_FragColor=vec4(1.);return;}
 vec2 ax=vec2(stepUv.x,0.),az=vec2(0.,stepUv.y);
 vec3 L=p-pointAt(coord-ax),R=pointAt(coord+ax)-p;
 vec3 B=p-pointAt(coord-az),U=pointAt(coord+az)-p;
 vec3 n=cross(abs(R.z)<abs(L.z)?R:L,abs(U.z)<abs(B.z)?U:B);
 n=normalize(n+vec3(0.,0.,1e-10));
 float r=clamp(.56+.027*eye,.62,17.);
 float scale=clamp(r/(proj.y*stepUv.y*eye),3.,48.);
 float spin=fract(52.982*.0001+52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283185;
 vec2 a=vec2(cos(spin),sin(spin));
 mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 float obstructed=0.,w=0.;
 for(int k=0;k<20;k++){
  float t=(float(k)+.6)*.05;
  vec2 off=sign(a)*floor(abs(a)*(1.55+t*t*scale)+.5)*stepUv;
  vec3 q=pointAt(coord+off);
  vec3 d=q-p;float len=length(d);
  float damp=(1.-smoothstep(.11,1.,len/r));
  float factor=max(0.,dot(n,d)/(len+.002)-.103);
  obstructed+=factor*damp;
  w+=1.;
  a=rot*a;
 }
 float attenuation=1.-smoothstep(435.,1450.,eye);
 float light=1.-attenuation*clamp(2.83*obstructed/w,0.,.62);
 gl_FragColor=vec4(light,light,light,1.);
}`;
// Background-only defocus. Both faces and hands stay on the sharp plane.
// Sample at half resolution in linear light and reject foreground taps
// before combining, to avoid dark fringes around waving hands and hair.
const apertureCode=`
uniform vec3 focusBand;
float pupil(float z){
 float subject=focusBand.x+focusBand.y;
 return clamp(1.-subject/max(z,.001),0.,1.);
}`;
const bokehShader=depthCode+apertureCode+`
uniform sampler2D imageMap;
void main(){
 float k=pupil(depthAt(coord));
 vec3 sharp=textureLod(imageMap,coord,0.).rgb;
 if(k<.035){gl_FragColor=vec4(sharp,0.);return;}
 vec2 radius=stepUv*(k*focusBand.z);
 vec2 dir=vec2(.67549,.73737);
 mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 vec3 sum=sharp*.88;
 float total=.88;
 for(int n=0;n<22;n++){
  float r=sqrt((float(n)+.47)/22.);
  vec2 uv=coord+dir*radius*r;
  vec3 light=textureLod(imageMap,uv,0.).rgb;
  float w=smoothstep(.018,.168,pupil(depthAt(uv)));
  float peak=max(light.r,max(light.g,light.b));
  w*=1.+.87*smoothstep(.43,1.,peak);
  sum+=light*w;total+=w;dir=rot*dir;
 }
 gl_FragColor=vec4(sum/total,smoothstep(.015,.19,k));
}`;
const refocusCode=apertureCode+`
uniform sampler2D circleMap;
vec3 exposeFrame(vec3 sharp,float eye){
 if(focusBand.z<.5)return sharp;
 float d=pupil(eye);
 if(d<.016)return sharp;
 vec4 disc=textureLod(circleMap,coord,0.);
 float mixAmount=smoothstep(.012,.29,d)*disc.a;
 return mix(sharp,disc.rgb,mixAmount);
}`;
const portraitShader=filmResponse+depthCode+refocusCode+`
uniform sampler2D imageMap;
void main(){
 vec3 c=exposeFrame(textureLod(imageMap,coord,0.).rgb,depthAt(coord));
 vec2 pos=coord-.5;
 float falloff=1.-.146*smoothstep(.046,.55,dot(pos,pos));
 gl_FragColor=vec4(campusResponse(c)*falloff,1.);
 #include <colorspace_fragment>
}`;
const gradeShader=filmResponse+depthCode+refocusCode+Scatter.composite+`
uniform sampler2D imageMap,ambient;
uniform float dark;
void main(){
 float eye=depthAt(coord);
 vec3 color=exposeFrame(texture2D(imageMap,coord).rgb,eye);
 if(eye<1450.){
  float sum=0.,weight=0.;
  for(int i=-1;i<=1;i++){
   for(int j=-1;j<=1;j++){
    vec2 offset=vec2(float(i),float(j));
    vec2 pos=coord+stepUv*offset*1.19;
    float at=depthAt(pos);
    float w=(1.-smoothstep(.004,.036,abs(at-eye)/(eye+.21)))*(1.-.18*dot(offset,offset));
    weight+=w;sum+=w*texture2D(ambient,pos).r;
   }
  }
  color*=mix(vec3(sum/max(.001,weight)),vec3(1.),vec3(.034,.053,.112)+dark*.11);
 }
 vec2 screen=coord-.5;
 float corners=1.-smoothstep(.055,.52,dot(screen,screen))*.106;
 color=campusResponse(scatterLight(color,eye));
 float contrastScale=mix(1.016,1.002,dark);
 vec3 c=max(vec3(0.),(color-.15)*contrastScale+.15);
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.05);
 gl_FragColor=vec4(max(vec3(.0005),c)*corners,1.);
 #include <colorspace_fragment>
}`;
function clearOptics(){
 if(!sensor)return;
 Scatter.clear();sensor.depthTexture?.dispose();sensor.dispose();aoBuffer.dispose();
 screenPlane.geometry.dispose();shadePass.dispose();gradePass.dispose();
 bokehBuffer?.dispose();bokehPass.dispose();portraitPass.dispose();
 circleMap.value=bokehBuffer=bokehPass=portraitPass=null;
 sensor=aoBuffer=screenPlane=screenCam=shadePass=gradePass=null
}
function prepareOptics(w,h){
 const depth=new T.DepthTexture(w,h,T.UnsignedIntType);
 const samples=w*h>3500000?2:4;
 const type=Scatter.type(w,h,samples);
 sensor=new T.WebGLRenderTarget(w,h,{type,depthBuffer:true,depthTexture:depth,samples,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 sensor.userData={quality};
 aoBuffer=new T.WebGLRenderTarget(w,h,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const shared={stepUv:{value:new T.Vector2(1/w,1/h)},proj:{value:new T.Vector2()},limits:{value:new T.Vector2()},depths:{value:depth}};
 const setup={toneMapped:false,vertexShader:screenVert,depthTest:false,depthWrite:false,blending:T.NoBlending};
 shadePass=new T.ShaderMaterial({...setup,uniforms:shared,fragmentShader:shadeShader});
 const portrait={...shared,imageMap:{value:sensor.texture},focusBand,circleMap};
 bokehPass=new T.ShaderMaterial({...setup,uniforms:portrait,fragmentShader:bokehShader});
 portraitPass=new T.ShaderMaterial({...setup,uniforms:portrait,fragmentShader:portraitShader});
 const bloom=Scatter.init(sensor,setup,shared);
 gradePass=new T.ShaderMaterial({...setup,uniforms:{...portrait,...bloom,ambient:{value:aoBuffer.texture},dark:night},fragmentShader:gradeShader});
 screenPlane=new T.Mesh(new T.PlaneGeometry(2,2),shadePass);screenPlane.frustumCulled=false
}
function drawScene(camera=Avatar.camera){
 ContactLight.step();
 RainDrive.reflect(camera);
 if(Venues.current&&Venues.current===Venues.arena)Venues.arena.reflectCourt(camera);
 updateMeadow();
 const {x:w,y:h}=renderer.getDrawingBufferSize(screenInfo.size);
 const pair=quality>0&&CampusLens.active&&PairPhoto.live&&CampusLens.aperture>0;
 const talk=quality>0&&SocialView.active&&which==='talk'&&camera===SocialView.lens;
 const closeUp=pair||talk;
 if((quality<2&&!closeUp)||screenInfo.failed||!renderer.capabilities.isWebGL2||w*h>9440000){
  focusBand.value.set(0,0,0);
  if(sensor)clearOptics();
  StreetView.render(camera);EdgeResolve.apply(w,h);return
 }
 if(sensor&&(sensor.width!==w||sensor.height!==h||sensor.userData.quality!==quality))clearOptics();
 if(!sensor){
  prepareOptics(w,h);
  const gfx=renderer.getContext();
  renderer.setRenderTarget(sensor);
  if(gfx.checkFramebufferStatus(gfx.FRAMEBUFFER)!==gfx.FRAMEBUFFER_COMPLETE){
   renderer.setRenderTarget(null);
   if(sensor.texture.type===T.HalfFloatType)Scatter.disableFloat();
   else screenInfo.failed=true;
   clearOptics();StreetView.render(camera);return
  }
 }
 const uniforms=shadePass.uniforms;
 if(closeUp){
  const dist=pair?CampusLens.dist:SocialView.focusLength;
  const pixels=pair?(CampusLens.aperture===2?.0094:.00495):.0076;
  const radius=clamp(h*camera.projectionMatrix.elements[5]*pixels*.432*clamp(1.48/dist,.65,1.17),1.7,13.6);
  focusBand.value.set(dist,pair?.36:.196,radius);
  if(!bokehBuffer){
   bokehBuffer=new T.WebGLRenderTarget(Math.ceil(w*.5),Math.ceil(h*.5),{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
   bokehBuffer.texture.name='Portrait background';
   circleMap.value=bokehBuffer.texture
  }
 }else focusBand.value.set(0,0,0);
 uniforms.proj.value.set(2/camera.projectionMatrix.elements[0],2/camera.projectionMatrix.elements[5]);
 uniforms.limits.value.set(camera.near,camera.far);
 renderer.setRenderTarget(sensor);StreetView.render(camera);
 const {info}=renderer;
 info.autoReset=false;
 try{
  if(closeUp){
   renderer.setRenderTarget(bokehBuffer);screenPlane.material=bokehPass;renderer.render(screenPlane,screenCam);
   if(quality<2){
    renderer.setRenderTarget(null);screenPlane.material=portraitPass;renderer.render(screenPlane,screenCam);
    return
   }
  }
  Scatter.draw(screenPlane,screenCam,camera);
  renderer.setRenderTarget(aoBuffer);screenPlane.material=shadePass;renderer.render(screenPlane,screenCam);
  renderer.setRenderTarget(null);screenPlane.material=gradePass;renderer.render(screenPlane,screenCam)
 }finally{info.autoReset=true;renderer.setRenderTarget(null)}
}
