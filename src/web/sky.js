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
 void main(){
  vec3 d=normalize(dir);float a=max(0.,d.y);float s=max(dot(d,lightDir),0.);
  vec3 col=mix(horizon,zen,sqrt(smoothstep(.0,.83,a)));
  if(nightness>.0&&a>0.){
   vec2 star=d.xz/(a+1.)*487.;
   float r=hash(floor(star));
   float flash=smoothstep(.996,1.,r)*(1.-smoothstep(.03,.36,length(fract(star)-.5)));
   col+=flash*vec3(.537,.72,.89)*smoothstep(.0,.36,a)*nightness*(1.-storm);
  }
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
 sky.material.needsUpdate=true
}
function adjustLight(){
 GardenLamps.show();ArchitecturalLight.update();ZhishanShow.sync();
 let dark=lights==='night';
 const u=sky.material.uniforms;
 u.nightness.value=+dark;u.storm.value=+winter;
 if(dark){
  skyLight.intensity=.564;skyLight.color.set(0x99bae5);skyLight.groundColor.set(0xab9b9f);
  sun.color.set(0xaccaff);sun.intensity=.588;
  sun.position.set(705,820,-970);
  u.lightDir.value.copy(sun.position).normalize();
  scene.fog.color.set(0x203956);scene.fog.density=winter?.00115:.00085;
  u.zen.value.set(0x03102b);u.horizon.value.copy(scene.fog.color);lampLights.visible=true;night.value=1
 }else{
  skyLight.color.set(lights==='gold'?0xadc3ef:0xe1f2ff);skyLight.groundColor.set(lights==='gold'?0xf5c2b3:0xffe8d5);
  if(!winter&&lights==='day'){
   scene.fog.density=.00059;skyLight.intensity=1.52;sun.intensity=2.24;
   if(D.k==='nwpu')sun.position.set(847,974,453);
   else sun.position.set(-698,1081.8,684);
   u.lightDir.value.copy(sun.position).normalize();
   u.zen.value.set(0x468dcc)
  }
 }
}
