'use strict';
const snowAmount={value:0},rainAmount={value:0},phase={value:0},night={value:0};
let sites=[],groundMaterial=null,seasonNodes=[],treeParts=[],leafColors=[],precipitation;
const weatherCommon=`
uniform float snowfall;
uniform float rainfall;
uniform float evening;
uniform float seconds;
varying vec3 vPlace;
uniform sampler2D weatherCover;
uniform float campusRadius;
float exposed(vec3 p){
 if(snowfall+rainfall<.5)return 1.;
 float cover=texture2D(weatherCover,p.xz/(2.*campusRadius)+.5).r*306.-90.;
 return 1.-smoothstep(1.65,2.41,cover-p.y);
}
float rnd(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);}
float singleDrop(vec2 p, float t){
 vec2 cell=floor(p);
 float id=rnd(cell);
 float cycle=t*(1.55+.69*id)+id*61.73;
 float age=fract(cycle);
 vec2 align=cell+floor(cycle);
 vec2 delta=fract(p)-.5-vec2(rnd(align)-.5,rnd(align+72.)-.5)*.43;
 float r=length(delta);
 float wave=(r-.29*age)*24.;
 float crest=(1.-smoothstep(.04,.41,abs(wave)))+.47*(1.-smoothstep(.07,.31,abs(wave+1.06)));
 return crest*(1.-age)*smoothstep(.0,.12,age);
}
float wetRings(vec3 p){
 if(rainfall<=.01)return 0.;
 float fade=1.-smoothstep(6.,20.,distance(p,cameraPosition));
 if(fade<.01)return 0.;
 vec2 u=p.xz;
 return fade*(singleDrop(u*1.33,seconds)+singleDrop(mat2(.85,-.527,.527,.85)*u*1.72+57.,seconds+.64));
}
`;
const fragments={
 paving:`
 vec3 paved=diffuseColor.rgb;
 float outdoors=exposed(vPlace);
 vec2 loc=vPlace.xz;
 float n=noise2(loc*.4)*.7+noise2(loc*1.74)*.3;
 float lightVal=dot(paved,vec3(.34,.33,.33));
 float snowFactor=(.12+smoothstep(.14,.45,lightVal)*.67)*snowfall;
 paved=mix(paved,vec3(.77,.82,.91),snowFactor*(.75+.25*n));
 float wet=rainfall*pow(1.-max(0.,normalize(cameraPosition-vPlace).y),2.)*smoothstep(.2,.7,n);
 diffuseColor.rgb=mix(diffuseColor.rgb,paved*(1.-rainfall*.38)+vec3(.24,.32,.43)*wet+vec3(.12,.15,.21)*wetRings(vPlace)*smoothstep(.28,.66,n),outdoors);
 `, 
 ground:`
 vec2 xz=vPlace.xz;
 vec3 al=diffuseColor.rgb;
 float luminance=dot(al,vec3(.299,.587,.114));
 float grass=smoothstep(.003,.06,al.g-al.r)*smoothstep(.015,.11,al.g-al.b);
 float asphalt=(1.-smoothstep(.014,.048,abs(al.r-al.g)+abs(al.g-al.b)))*(1.-smoothstep(.20,.34,luminance));
 float liquid=smoothstep(.05,.18,al.b-al.r)*smoothstep(.04,.19,al.g-al.r);
 float stain=noise2(xz*.085)*.5+noise2(xz*.6)*.27+noise2(xz*3.8)*.23;
 float fine=rnd(floor(xz*19.));
 al*=.93+.14*fine;
 al*=mix(1.,.72+stain*.52,grass);
 float tiles=step(.95,max(fract(xz.x/2.),fract(xz.y/2.)));
 al*=1.-.05*tiles*smoothstep(.38,.48,luminance);
 float outdoors=exposed(vPlace);
 if(snowfall>.001){
   float t=smoothstep(.13,.53,stain);
   vec3 snow=vec3(.74,.825,.915)*(.92+stain*.16);
   al=mix(al,snow,snowfall*outdoors*(.68+t*.31)*(1.-asphalt*.82)*(1.-.75*liquid));
 }
 if(rainfall>.001){
  vec3 ref=normalize(cameraPosition-vPlace);
  float shine=pow(1.-clamp(ref.y,0.,1.),3.);
  al=al*(1.-rainfall*outdoors*.32)+(vec3(.15,.185,.2)*rainfall*shine+vec3(.14,.17,.21)*wetRings(vPlace))*outdoors*(1.-grass)*smoothstep(.28,.66,stain);
 }
 if(liquid>.005){
  vec3 r=normalize(cameraPosition-vPlace);
  float w=noise2(xz*vec2(.47,1.65)+vec2(.23,.7)*seconds)*.63+noise2(xz*vec2(.72,3.)+vec2(.52,-.7)*seconds)*.37;
  float f=pow(1.-max(0.,r.y),2.);
  vec3 lake=mix(vec3(.029,.236,.275),vec3(.40,.63,.73),clamp(f+w*.3,0.,1.))*(.80+w*.39);
  lake+=.43*smoothstep(.78,.92,w);
  al=mix(al,lake,liquid*(1.-snowfall*.25));
 }
 diffuseColor.rgb=al;
 `,
 roof:`
 float f=noise2(vPlace.xz*.45);
 diffuseColor.rgb*=.907+f*.126+.06*rnd(floor(vPlace.xz*10.));
 float vertical=abs(dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(0.,1.,0.))));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.86,.91)*(.89+.2*f),snowfall*exposed(vPlace)*(gl_FrontFacing?1.:0.)*smoothstep(.14,.85,vertical));
 `,
 wall:`
 vec3 al=diffuseColor.rgb;
 float glass=smoothstep(.024,.125,al.b-al.r);
 vec2 panel=floor(vMapUv*vec2(12.,4.));
 float r=rnd(panel+floor(vPlace.y*.012));
 vec3 eye=normalize(cameraPosition-vPlace);
 vec3 nw=normalize(vNormal*mat3(viewMatrix));
 vec3 refl=reflect(-eye,nw);
 float edge=1.-abs(dot(eye,nw));
 float wall=1.-smoothstep(.03,.9,abs(nw.y));
 float b=noise2(vPlace.xz*.53+vPlace.y*.18);
 float paneTint=rnd(panel*2.147+35.);
 float sky=smoothstep(-.07,.2,refl.y+(b-.5)*.11);
 vec3 reflected=mix(vec3(.07,.12,.12),vec3(.34,.57,.76),sky);
 reflected+=.075*smoothstep(.58,.85,noise2(refl.xz*12.+refl.y*20.))*sky;
 al=mix(al,reflected,glass*wall*(.12+.42*edge*edge+.08*rainfall));
 al*=1.-glass*(.17*r-.06*paneTint);
 al*=.986+.027*b;
 al=mix(al,vec3(.85,.54,.22),glass*step(.52,r)*evening);
 diffuseColor.rgb=al;
 `,
 tree:`
 float f=noise2(vPlace.xz*1.3);
 float snow=snowfall*smoothstep(-.55,.5,dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(0.,1.,0.)))+f*.4);
 diffuseColor.rgb=mix(diffuseColor.rgb*(.85+.25*f),vec3(.70,.79,.85),snow);
 `
};
function seasonal(m,type){
 m.customProgramCacheKey=()=>type+(m.userData.sway?'_leaves':'');
 m.onBeforeCompile=shader=>{
  if(type==='ground'||type==='paving'){
   shader.uniforms.localLights={value:lampAtlas};
   shader.uniforms.groundRadius={value:D.r};
   shader.fragmentShader='uniform sampler2D localLights; uniform float groundRadius;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(evening>.01){
     float intensity=texture2D(localLights,vPlace.xz/(2.*groundRadius)+.5).r;
     outgoingLight+=vec3(1.0,.65,.24)*intensity*evening*evening*(.062+.92*diffuseColor.rgb);
    }
    #include <opaque_fragment>
   `);
  }
  Object.assign(shader.uniforms,{weatherCover:shelterMap,campusRadius:{value:D.r},snowfall:snowAmount,rainfall:rainAmount,seconds:phase,evening:night});
  shader.vertexShader='varying vec3 vPlace;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec4 wp=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
    #endif
    vPlace=(modelMatrix*wp).xyz;
    #include <project_vertex>
  `);
  if(m.userData.sway)shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    float breezeSeed=dot(instanceMatrix[3].xz,vec2(.257,.313));
    float wind=sin(seconds*1.37+breezeSeed+position.y)*.019+sin(3.27*seconds+position.x*5.+breezeSeed*.78)*.006;
    transformed.x+=wind*(.85+position.y*.34);
    transformed.z+=.006*sin(breezeSeed+seconds*1.62+position.z*.7);
   #endif
  `);
  shader.fragmentShader=weatherCommon+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+fragments[type])
 };
 return m
}
function particles(){
 const count=6800,p=new Float32Array(count*3);
 for(let i=0;i<p.length;i++)p[i]=rand();
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
 const mat=new T.ShaderMaterial({uniforms:{seconds:phase,rain:rainAmount,size:{value:1},radius:{value:D.r},shelterMap},
 vertexShader:`
 uniform float seconds,rain,size,radius;
 uniform sampler2D shelterMap;
 varying float alpha;
 void main(){
  vec3 off=position*vec3(94.,54.,94.);
  off.y-=seconds*mix(1.7,24.,rain)*(.78+.44*position.x);
  off.x+=seconds*mix(.8,2.,rain)+sin(seconds*.85+position.z*82.)*(1.-rain)*1.5;
  vec3 span=vec3(94.,54.,94.);
  vec3 p=mod(off-cameraPosition+span*.5,span)-span*.5;
  vec3 pt=cameraPosition+p;
  float roof=texture2D(shelterMap,pt.xz/(2.*radius)+.5).r*306.-90.;
  if(pt.y<roof){alpha=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  vec4 vp=viewMatrix*vec4(pt,1.);
  gl_Position=projectionMatrix*vp;
  gl_PointSize=size*clamp(mix(43.,230.,rain)/max(1.,-vp.z),1.3,mix(5.,28.,rain));
  alpha=(1.-smoothstep(20.,45.,length(p)))*smoothstep(1.,4.,-vp.z)*mix(.9,.54,rain);
 }`,
 fragmentShader:`
 uniform float rain;
 varying float alpha;
 void main(){vec2 uv=gl_PointCoord-.5;
 uv.x+=rain*uv.y*.17;
 uv.x*=mix(1.,9.,rain);
 float opacity=1.-smoothstep(.16,.5,length(uv));
 gl_FragColor=vec4(.92,.97,1.,alpha*opacity);
 }`,transparent:true,depthWrite:false});
 const o=new T.Points(g,mat);o.frustumCulled=false;o.renderOrder=9;world.add(o);precipitation=o
}
function seasons(snow,rain){
 snowAmount.value=+snow;rainAmount.value=+rain;night.value=lights==='gold'?.52:0;
 if(snow||rain)shelter();
 precipitation.visible=snow||rain;
 precipitation.material.uniforms.size.value=renderer.getPixelRatio();
 for(let o of weatherLayers)o.visible=!snow;
 for(let o of seasonNodes)o.visible=snow||quality>0;
}
function climateSetup(){
 seasonal(groundMaterial,'ground');seasonal(roofMat,'roof');
 wallMaterials.forEach(m=>luminous(seasonal(m,'wall')));
 treeParts.forEach(o=>seasonal(o.material,'tree'));
 particles()
}

