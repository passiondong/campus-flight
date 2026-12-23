'use strict';
// Screen-space contact shading for the detailed WebGL 2 mode.
// Keep the lower two settings on the direct render path for small GPUs.
const screenInfo={size:new T.Vector2(),requested:false,failed:false};
let sensor=null,aoBuffer=null,screenPlane=null,screenCam=null,shadePass=null,gradePass=null;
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
 float v=texture2D(depths,p).r;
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
const gradeShader=depthCode+`
uniform sampler2D imageMap,ambient;
uniform float dark;
void main(){
 float eye=depthAt(coord);
 vec3 color=texture2D(imageMap,coord).rgb;
 float lum=dot(color,vec3(.2126,.7152,.0722));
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
 float contrastScale=mix(1.048,1.007,dark);
 vec3 c=max(vec3(0.),(color-.15)*contrastScale+.15);
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.05);
 if(dark>.08){
  vec3 glow=vec3(0.);
  vec2 dir=vec2(.707,.707);
  for(int l=0;l<12;l++){
   float v=1.+float(l);
   vec3 g=texture2D(imageMap,coord+dir*stepUv*(1.+v*.76)).rgb;
   glow+=g*smoothstep(.45,.9,max(g.r,max(g.b,g.g)))*(1.-v*.044);
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  c+=glow*(.047*dark);
 }
 gl_FragColor=vec4(max(vec3(.0005),c)*corners,1.);
 #include <colorspace_fragment>
}`;
function clearOptics(){
 if(!sensor)return;
 sensor.depthTexture?.dispose();sensor.dispose();aoBuffer.dispose();
 screenPlane.geometry.dispose();shadePass.dispose();gradePass.dispose();
 sensor=aoBuffer=screenPlane=screenCam=shadePass=gradePass=null
}
function prepareOptics(w,h){
 const depth=new T.DepthTexture(w,h,T.UnsignedIntType);
 sensor=new T.WebGLRenderTarget(w,h,{depthBuffer:true,depthTexture:depth,samples:w*h>3500000?2:4,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 aoBuffer=new T.WebGLRenderTarget(w,h,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const shared={stepUv:{value:new T.Vector2(1/w,1/h)},proj:{value:new T.Vector2()},limits:{value:new T.Vector2()},depths:{value:depth}};
 const setup={vertexShader:screenVert,depthTest:false,depthWrite:false,blending:T.NoBlending};
 shadePass=new T.ShaderMaterial({...setup,uniforms:shared,fragmentShader:shadeShader});
 gradePass=new T.ShaderMaterial({...setup,uniforms:{...shared,imageMap:{value:sensor.texture},ambient:{value:aoBuffer.texture},dark:night},fragmentShader:gradeShader});
 screenPlane=new T.Mesh(new T.PlaneGeometry(2,2),shadePass);screenPlane.frustumCulled=false
}
function drawScene(){
 updateMeadow();
 const {x:w,y:h}=renderer.getDrawingBufferSize(screenInfo.size);
 if(quality<2||screenInfo.failed||!renderer.capabilities.isWebGL2||w*h>9440000){
  if(sensor)clearOptics();
  renderer.render(scene,camera);return
 }
 if(sensor&&(sensor.width!==w||sensor.height!==h))clearOptics();
 if(!sensor){
  prepareOptics(w,h);
  const gfx=renderer.getContext();
  renderer.setRenderTarget(sensor);
  if(gfx.checkFramebufferStatus(gfx.FRAMEBUFFER)!==gfx.FRAMEBUFFER_COMPLETE){
   renderer.setRenderTarget(null);screenInfo.failed=true;clearOptics();renderer.render(scene,camera);return
  }
 }
 const uniforms=shadePass.uniforms;
 uniforms.proj.value.set(2/camera.projectionMatrix.elements[0],2/camera.projectionMatrix.elements[5]);
 uniforms.limits.value.set(camera.near,camera.far);
 renderer.setRenderTarget(sensor);renderer.render(scene,camera);
 const {info}=renderer;
 info.autoReset=false;
 try{
  renderer.setRenderTarget(aoBuffer);screenPlane.material=shadePass;renderer.render(screenPlane,screenCam);
  renderer.setRenderTarget(null);screenPlane.material=gradePass;renderer.render(screenPlane,screenCam)
 }finally{info.autoReset=true;renderer.setRenderTarget(null)}
}
