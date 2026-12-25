'use strict';
// A tiny virtual photo studio. All lights, environment and floor maps
// are generated locally; the studio is never loaded into a campus scene.
class VehicleStage{
 constructor(canvas,{bright=false,shadow=2048,dpr=1,safe=false,probe=null}={}){
  this.canvas=canvas;
  const r=this.renderer=new T.WebGLRenderer({canvas,antialias:!safe,powerPreference:safe?'default':'high-performance',alpha:false});
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.084;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  r.shadowMap.autoUpdate=false;
  this.shadowSize=shadow;this.dpr=dpr;
  const s=this.scene=new T.Scene();this.resources=[];
  const camera=this.camera=new T.PerspectiveCamera(28,1,.028,500);
  this.source=new T.Group();s.add(this.source);
  this.light=new T.DirectionalLight(0xffeee0,2.74);
  this.back=new T.DirectionalLight(0xc4dbff,1.94);
  this.key=new T.HemisphereLight(0xe2ebff,0xbfb4ae,1.19);
  s.add(this.light,this.back,this.key);
  this.light.position.set(-2,6,4);this.back.position.set(3,4,-6);
  this.light.castShadow=true;
  const sh=this.light.shadow;sh.mapSize.set(shadow,shadow);sh.radius=3;
  sh.bias=-.000115;sh.normalBias=.009;
  this.env=probe?probe():this.environment();s.environment=this.env.texture;
  this.ground=this.floor();s.add(this.ground);
  this.theme(bright)
 }
 environment(){
  const scene=new T.Scene(),stuff=[];
  scene.background=new T.Color(0x7a8995);
  const box=(p,size,tint,value=1,rot=[0,0,0])=>{
   const m=new T.MeshBasicMaterial({color:tint,side:T.DoubleSide});
   m.color.multiplyScalar(value);
   const g=new T.BoxGeometry(...size),mesh=new T.Mesh(g,m);
   mesh.position.set(...p);mesh.rotation.set(...rot);scene.add(mesh);
   stuff.push(m,g)
  };
  box([0,-3,0],[40,.15,40],0x3d4147,.81);
  box([0,7,0],[28,.2,25],0x86949f,.83);
  for(let s of [-1,1]){
   box([s*6,.027,0],[.2,6,20],0x22262b);
   box([0,.133,8*s],[12,4.1,.2],0x25262c);
   box([s*4.7,3.57,0],[3.6,.15,14],s===1?0xfff6ed:0xcee1fa,s===1?3.5:4.41,[0,0,-s*.701]);
   box([s*4.49,.412,-.59],[.1,.295,9],0xf6f9ff,1.78);
   box([s*3.8,1.12,-3.92],[.32,5.7,.32],0xabcaff,4.52,[0,s*.68,0]);
   box([s*3.47,1.96,4.1],[.76,3.41,.08],0xfff2dc,3.7,[0,s*.814,0])
  }
  box([-1.06,6,0],[.761,.05,10.5],0xf6f9ff,4.5);
  box([.5,5,4.15],[7.51,.21,.91],0xfff5e7,3.43,[.47,0,0]);
  box([.9,4.41,-4.91],[9.54,.07,1.03],0xa8ceff,4.59,[-.349,0,0]);
  const pm=new T.PMREMGenerator(this.renderer),map=pm.fromScene(scene,.022,.1,60);
  pm.dispose();for(const x of stuff)x.dispose();
  return map
 }
 floor(){
  const g=new T.PlaneGeometry(400,400);
  const m=new T.MeshStandardMaterial({color:0x8c9294,metalness:.143,roughness:.59});
  const units=this.units={value:1},soft=this.soft={value:1},hue=this.hue={value:new T.Color(0x566274)};
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{stageScale:units,stageLight:soft,stageHue:hue});
   s.vertexShader='varying vec3 floorP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloorP=(modelMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader='varying vec3 floorP;uniform float stageScale,stageLight;uniform vec3 stageHue;\n'+s.fragmentShader.replace('#include <opaque_fragment>',String.raw`
    vec2 P=floorP.xz/stageScale;
    float d=length(P);
    float car=1.-step(1.8,stageScale);
    float edge=length(vec2(P.x*1.03,(P.y-.07)*.458));
    float inner=smoothstep(.58,1.62,length(max(abs(P)-vec2(.134,.964),0.)));
    float beam=pow(max(0.,1.-.107*d),2.);
    float lum=.58+.399*beam;
    float x=P.x;
    float wide=smoothstep(0.,6.8,abs(x));
    float ripple=.39+.41*smoothstep(-6.,5.,P.x-P.y);
    float stripe=1.-smoothstep(.0,.013,abs(d-3.49));
    float mark=1.-smoothstep(.0,.004,abs(d-3.58));
    float rim=stripe+.48*mark;
    float shadow=car*mix(.046,1.,inner)+(1.-car)*mix(.149,1.,smoothstep(.24,1.86,edge*1.62));
    float tyre=length((abs(P)-vec2(.82,1.353))*vec2(1.08,1.45));
    shadow*=1.-.97*car*(1.-smoothstep(.093,.32,tyre));
    float boot=length((vec2(abs(floorP.x),floorP.z)-vec2(1.219,1.045))*vec2(1.14,.83));
    float tail=length((floorP.xz-vec2(0.,-9.238))*vec2(1.18,.93));
    shadow*=1.-(1.-car)*.97*(1.-min(smoothstep(.068,.44,boot),smoothstep(.035,.292,tail)));
    float fade=smoothstep(3.7,12.,d);
    vec3 paper=stageHue*(.629+.61*ripple);
    outgoingLight=mix(outgoingLight*lum*shadow,paper,fade);
    outgoingLight+=stageHue*rim*mix(.46,.083,stageLight);
    outgoingLight+=.00074*(fract(sin(dot(floorP.xz,vec2(233.,481.15)))*22872.)-.5);
    #include <opaque_fragment>`)
  };
  const mesh=new T.Mesh(g,m);mesh.rotation.x=-Math.PI/2;mesh.receiveShadow=true;mesh.position.y=-.001;
  this.resources.push(g,m);return mesh
 }
 theme(bright){
  this.bright=bright;
  this.scene.background=new T.Color(bright?0xbcc6ca:0x18222b);
  this.scene.fog=new T.FogExp2(bright?0xbfc9cd:0x1b252f,.008);
  this.ground.material.color.set(bright?0xadb4b9:0x3b434d);
  this.soft.value=bright?1:0;this.hue.value.set(bright?0xbfcbcd:0x27394a);
  this.key.intensity=bright?1.6:1.14;
  this.light.intensity=bright?2.42:2.011;
  this.renderer.toneMappingExposure=bright?1.017:1.119
 }
 subject(model,air=false){
  this.source.clear();
  this.model=model;this.source.add(model.body);
  this.units.value=air?3.74:1;
  this.scene.fog.density=.011/this.units.value;
  const r=air?9.8:2.99;
  this.light.position.set(-.73*r,2.841*r,1.27*r);
  const c=this.light.shadow.camera;
  Object.assign(c,{left:-r,right:r,top:r,bottom:-r,near:.11,far:r*6});
  this.light.shadow.normalBias=air?.017:.004;
  c.updateProjectionMatrix();this.dirty=true
 }
 size(w,h){
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
  this.renderer.setPixelRatio(this.dpr);
  this.renderer.setSize(w,h,false)
 }
 view(azimuth,elevation,distance,focus=[0,.677,0],fov=27){
  const {sin,cos}=Math,camera=this.camera,a=azimuth*Math.PI/180,b=elevation*Math.PI/180;
  camera.position.set(sin(a)*cos(b),sin(b),cos(a)*cos(b)).multiplyScalar(distance).add(new T.Vector3(...focus));
  camera.lookAt(...focus);camera.fov=fov;camera.updateProjectionMatrix()
 }
 draw(dirty=false){
  if(dirty||this.dirty){this.renderer.shadowMap.needsUpdate=true;this.dirty=false}
  this.renderer.render(this.scene,this.camera)
 }
 dispose(){
  this.env.dispose();this.light.shadow.dispose();
  for(let x of this.resources)x.dispose();
  this.renderer.dispose()
 }
}
