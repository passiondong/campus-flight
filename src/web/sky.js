'use strict';
function atmosphere(){
 Object.assign(sky.material.uniforms,{seconds:phase,nightness:{value:0},storm:{value:0}});
 sky.material.fragmentShader=`
 varying vec3 dir;
 uniform vec3 zen,horizon,lightDir;
 uniform float seconds,nightness,storm;
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float clouds(vec2 p){
  vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float fractal(vec2 p){
  mat2 m=mat2(1.54,1.27,-1.27,1.54);
  float a=.56,r=0.;
  for(int i=0;i<5;i++){r+=clouds(p)*a;p=m*p+9.33;a*=.5;}
  return r;
 }
 void main(){
  vec3 d=normalize(dir);float a=max(0.,d.y);float s=max(dot(d,lightDir),0.);
  vec3 col=mix(horizon,zen,sqrt(smoothstep(.0,.83,a)));
  vec3 sunColor=mix(vec3(1.,.77,.51),vec3(.62,.79,.99),nightness);
  col+=sunColor*((.24*pow(s,16.)+.66*pow(s,340.))*(1.-.93*nightness)*(1.-.94*storm)+smoothstep(.99961,.99972,s)*(1.-storm)*1.65);
  if(a>0.001){
   vec2 p=d.xz/(a+.045)*2.25;
   if(nightness>.01){
    vec2 star=d.xz/(a+1.)*370.;
    float r=hash(floor(star));
    float flash=smoothstep(.998,1.,r)*(1.-smoothstep(.03,.28,length(fract(star)-.5)));
    col+=flash*vec3(.66,.85,1.)*smoothstep(.0,.36,a)*nightness;
   }
   p.x+=seconds*.009;
   float l=fractal(p);
   float density=smoothstep(.51-.13*storm,.73-.07*storm,l)*smoothstep(.008,.17,a);
   vec3 cc=mix(mix(vec3(1.,.97,.906),vec3(.61,.71,.8),smoothstep(.56,.92,l)),vec3(.56,.6,.67),storm*.8);
   cc=mix(cc,vec3(.036,.061,.106),nightness);
   col=mix(col,cc,density*(.82+storm*.13));
  }
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`;
 sky.material.needsUpdate=true
}
function adjustLight(){
 let dark=lights==='night';
 const u=sky.material.uniforms;
 u.nightness.value=+dark;u.storm.value=+winter;
 if(dark){
  skyLight.intensity=.44;skyLight.color.set(0x93b9eb);skyLight.groundColor.set(0xafb8cf);
  sun.color.set(0x9cc6ff);sun.intensity=.5;
  sun.position.set(705,820,-970);
  u.lightDir.value.copy(sun.position).normalize();
  scene.fog.color.set(0x203956);scene.fog.density=winter?.00115:.00085;
  u.zen.value.set(0x03102b);u.horizon.value.copy(scene.fog.color);lampLights.visible=true;night.value=1
 }else{
  skyLight.color.set(lights==='gold'?0xb8cff6:0xe1f2ff);skyLight.groundColor.set(0xffe8d5);
  if(!winter&&lights==='day'){
   scene.fog.density=.00059;skyLight.intensity=1.52;sun.intensity=2.24;
   sun.position.set(-698,860,684);u.lightDir.value.copy(sun.position).normalize();
   u.zen.value.set(0x468dcc)
  }
 }
}
function luminous(m){
 const old=m.onBeforeCompile;m.onBeforeCompile=shader=>{
  old(shader);
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   float glow=smoothstep(.023,.123,texture2D(map,vMapUv).b-texture2D(map,vMapUv).r);
   vec2 pane=floor(vMapUv*vec2(12.,4.));
   float lit=rnd(pane+floor(vPlace.y*.018));
   glow*=evening*step(.39,lit)*(.4+.6*lit);
   outgoingLight+=mix(vec3(1.05,.62,.22),vec3(.56,.78,.86),step(.82,lit))*glow;
   #include <opaque_fragment>
  `)
 }
}

