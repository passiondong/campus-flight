'use strict';
// Detailed preset only. Integrate direct sunlight through occluders and
// split scattered light into three radii in linear colour. The cheaper
// presets don't allocate these buffers or have to draw this pass.
const Scatter=(()=>{
 const light={value:new T.Vector4()},heat={value:new T.Vector3()},dry={value:new T.Vector2()};
 const tight={value:null},middle={value:null},wide={value:null};
 const solar=new V();
 const chain=[];
 let hdrAvailable;
 const first=`
 uniform sampler2D imageMap;
 uniform vec4 flare;
 uniform vec2 climate;
 // Soft knee preserves detail within the cloud bank and over bright paving.
 vec3 gather(vec2 p){
  vec3 v=min(vec3(5.4),textureLod(imageMap,p,0.).rgb);
  float peak=dot(v,vec3(.296,.585,.119));
  float edge=climate.x;
  float soft=clamp((peak-edge)*2.86+.5,0.,1.);
  return v*soft*soft*(3.-2.*soft)*max(0.,1.-(edge-.23)/max(.01,peak));
 }
 void main(){
  vec2 u=stepUv*.81;
  vec3 c=gather(coord+u)+gather(coord-u)+gather(coord+vec2(u.x,-u.y))+gather(coord+vec2(-u.x,u.y));
  vec2 ray=flare.xy-coord;
  float radius=length(vec2(ray.x*flare.w,ray.y));
  float ring=0.;
  if(flare.z>.002 && radius<.93){
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 dir=ray*.03704;
   vec2 uv=coord+dir*jitter;
   float density=.056;
   for(int j=0;j<26;j++){
    float z=depthAt(uv);
    float reveal=smoothstep(1600.,3500.,z);
    ring+=density*reveal;
    density*=.969;
    uv+=dir;
   }
   // Beams show most clearly over broken silhouettes, not across the sky.
   float self=smoothstep(7.,74.,depthAt(coord));
   ring*=flare.z*mix(.36,1.,self)*(1.-smoothstep(.0,.93,radius));
  }
  gl_FragColor=vec4(c*.25,ring);
 }
 `;
 const spread=`
 varying vec2 coord;
 uniform sampler2D fromLevel;
 uniform vec2 delta;
 void main(){
  vec2 a=delta.xy,b=vec2(a.x,-a.y);
  vec2 x=vec2(2.*a.x,0.),y=vec2(0.,2.*a.y);
  vec4 c=texture2D(fromLevel,coord)*.168;
  c+=(texture2D(fromLevel,coord-a)+texture2D(fromLevel,coord+a)+texture2D(fromLevel,coord-b)+texture2D(fromLevel,coord+b))*.135;
  c+=(texture2D(fromLevel,coord-x)+texture2D(fromLevel,coord+x)+texture2D(fromLevel,coord-y)+texture2D(fromLevel,coord+y))*.055;
  a*=2.;b*=2.;
  c+=(texture2D(fromLevel,coord-a)+texture2D(fromLevel,coord+a)+texture2D(fromLevel,coord-b)+texture2D(fromLevel,coord+b))*.018;
  gl_FragColor=c;
 }
 `;
 const composite=`
 uniform sampler2D halo,veil,mist;
 uniform vec3 solarHeat;
 uniform vec2 climate;
 vec3 scatterLight(vec3 color,float dist){
  vec4 fine=texture2D(halo,coord);
  vec4 medium=texture2D(veil,coord);
  vec4 soft=texture2D(mist,coord);
  vec3 spread=fine.rgb*.174+medium.rgb*.417+soft.rgb*.409;
  float shafts=.623*fine.a+.311*medium.a+.066*soft.a;
  float far=smoothstep(1800.,3500.,dist);
  return color+climate.y*spread+solarHeat*shafts*(1.-.73*far);
 }
 `;
 function type(w,h,ns){
  if(quality!==2||w*h>2850000)return T.UnsignedByteType;
  if(hdrAvailable===undefined){
   const gl=renderer.getContext();
   const hdr=renderer.extensions.has('EXT_color_buffer_float');
   hdrAvailable=hdr&&Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)).includes(ns)
  }
  return hdrAvailable?T.HalfFloatType:T.UnsignedByteType
 }
 function init(sensor,setup,shared){
  if(quality!==2)return {};
  let prior=sensor;
  for(const [i,scale] of [3,7,19].entries()){
   const w=Math.ceil(sensor.width/scale),h=Math.ceil(sensor.height/scale);
   const target=new T.WebGLRenderTarget(w,h,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:sensor.texture.type});
   target.texture.name='Campus scatter '+scale;
   const uniforms=i
    ? {fromLevel:{value:prior.texture},delta:{value:new T.Vector2(1.22/prior.width,1.22/prior.height)}}
    : {...shared,imageMap:{value:sensor.texture},flare:light,climate:dry};
   const mat=new T.ShaderMaterial({...setup,uniforms,fragmentShader:i?spread:depthCode+first});
   chain.push({target,mat});prior=target
  }
  tight.value=chain[0].target.texture;middle.value=chain[1].target.texture;wide.value=chain[2].target.texture;
  return {halo:tight,veil:middle,mist:wide,solarHeat:heat,climate:dry}
 }
 function draw(panel,cam,eye){
  if(!chain.length)return;
  const warm=lights==='gold',dark=lights==='night',storm=rainAmount.value+snowAmount.value;
  const hdr=tight.value.type===T.HalfFloatType;
  dry.value.set((dark?.377:warm?.756:.85)*(hdr?1.:.86),dark?(hdr?.316:.515):warm?.173:.117);
  solar.copy(sky.material.uniforms.lightDir.value);
  solar.transformDirection(eye.matrixWorldInverse);
  const p=eye.projectionMatrix.elements;
  const denom=Math.max(.001,-solar.z);
  const x=.5+.5*solar.x*p[0]/denom,y=.5+.5*solar.y*p[5]/denom;
  const level=dark||storm>.25?0:T.MathUtils.smoothstep(Math.min(x,y,1.-x,1.-y),-.015,.067);
  light.value.set(x,y,level,eye.aspect);
  heat.value.set(warm?.28:.182,warm?.135:.158,warm?.051:.115);
  for(const slot of chain){
   renderer.setRenderTarget(slot.target);panel.material=slot.mat;renderer.render(panel,cam)
  }
 }
 function clear(){
  for(const slot of chain){slot.mat.dispose();slot.target.dispose()}
  chain.length=0;tight.value=middle.value=wide.value=null
 }
 function disableFloat(){hdrAvailable=false}
 return {type,init,draw,clear,disableFloat,composite}
})();
