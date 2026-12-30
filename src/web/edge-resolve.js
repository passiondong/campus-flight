'use strict';
// A late, display-referred pass for contexts created without MSAA. It never
// changes the gamma or the materials used by glass, ponds or driving mirrors.
const EdgeResolve=(()=>{
 const query=new URLSearchParams(location.search);
 const requested=query.get('edge'),low=query.get('aa')==='0';
 const touch=matchMedia('(pointer:coarse)').matches;
 const zero=new T.Vector2();
 let nativeAA,plane,screen,buffer,blocking=false;
 function clear(){
  plane?.geometry.dispose();plane?.material.dispose();buffer?.dispose();
  buffer=plane=screen=nativeAA=null
 }
 function create(){
  const image={value:null};
  const mat=new T.ShaderMaterial({
   uniforms:{sourceFrame:image,texel:{value:new T.Vector2()},night:{value:0}},
   depthTest:false,depthWrite:false,toneMapped:false,
   vertexShader:`
   varying vec2 uvScreen;
   void main(){
    gl_Position=vec4(position.xy,0.,1.);
    uvScreen=position.xy*.5+.5;
   }`,
   fragmentShader:`
   uniform sampler2D sourceFrame;
   uniform vec2 texel;
   uniform float night;
   varying vec2 uvScreen;
   float intensity(vec3 c){return dot(c,vec3(.274,.587,.139));}
   void main(){
    vec2 uv=uvScreen,diagonal=texel*.779;
    vec3 centre=texture2D(sourceFrame,uv).rgb;
    vec3 nw=texture2D(sourceFrame,uv-diagonal).rgb;
    vec3 ne=texture2D(sourceFrame,uv+vec2(diagonal.x,-diagonal.y)).rgb;
    vec3 sw=texture2D(sourceFrame,uv+vec2(-diagonal.x,diagonal.y)).rgb;
    vec3 se=texture2D(sourceFrame,uv+diagonal).rgb;
    float a=intensity(nw),b=intensity(ne),c=intensity(sw),d=intensity(se),l=intensity(centre);
    float mn=min(min(a,b),min(c,d)),mx=max(max(a,b),max(c,d));
    float span=max(mx,l)-min(mn,l);
    vec3 col=centre;
    float limit=.026+.071*mx;
    if(span>limit){
     vec2 grad=vec2((a+b)-(c+d),(b+d)-(a+c));
     float mag=max(abs(grad.x),abs(grad.y));
     // Walk along the brightness contour. Preserve thin rails and lettering
     // by restricting the support when gradients disagree at a corner.
     vec2 path=grad*(texel/(mag+.019));
     vec3 sides=.5*(texture2D(sourceFrame,uv+path*1.217).rgb+
                    texture2D(sourceFrame,uv-path*1.217).rgb);
     float stair=abs(l-intensity(sides))/(span+.023);
     float mixToEdge=smoothstep(limit,limit+.19,span);
     float straight=smoothstep(.048,.326,mag);
     vec3 close=.25*(nw+ne+sw+se);
     float line=smoothstep(.264,.823,abs(l-intensity(close))/(span+.001));
     vec3 replace=mix(close,sides,.843*straight);
     col=mix(centre,replace,mixToEdge*mix(.243+.178*straight,.277,line)*(.81+.184*smoothstep(.08,.416,stair)));
    }
    vec2 v=uv-.5;
    float corner=smoothstep(.081,.59,dot(v,v));
    col=(col-.415)*mix(1.02,1.001,night)+.415;
    gl_FragColor=vec4(max(vec3(0.),col)*(1.-corner*.068),1.);
   }`
  });
  const triangle=new T.BufferGeometry();
  triangle.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  plane=new T.Mesh(triangle,mat);plane.frustumCulled=false;plane.name='Window edge resolve';
  screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
 }
 function enabled(w,h){
  if(requested==='0'||w*h>3340000||blocking||renderer.getRenderTarget())return false;
  if(requested==='1')return true;
  if(low||FramePace.level>1||touch)return false;
  if(nativeAA==null)nativeAA=!!renderer.getContext().getContextAttributes()?.antialias;
  return !nativeAA
 }
 function apply(w,h){
  if(!enabled(w,h))return;
  if(!plane)create();
  const u=plane.material.uniforms;
  if(!buffer||buffer.image.width!==w||buffer.image.height!==h){
   buffer?.dispose();
   buffer=new T.FramebufferTexture(w,h);
   buffer.name='Display · current frame';buffer.minFilter=buffer.magFilter=T.LinearFilter;
   u.sourceFrame.value=buffer;u.texel.value.set(1/w,1/h)
  }
  u.night.value=lights==='night'?1:0;
  const info=renderer.info,reset=info.autoReset,before=renderer.autoClear;
  info.autoReset=false;renderer.autoClear=false;
  try{
   renderer.copyFramebufferToTexture(zero,buffer);renderer.render(plane,screen)
  }finally{
   info.autoReset=reset;renderer.autoClear=before
  }
 }
 return {apply,clear,enabled,get active(){return !!plane},skip(value){blocking=!!value}}
})();