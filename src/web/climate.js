'use strict';
const snowAmount={value:0},rainAmount={value:0},phase={value:0},night={value:0};
let sites=[],groundMaterial=null,seasonNodes=[],treeParts=[],leafColors=[],precipitation;
// One 85 KiB R8 mip chain for gravel, grass, soil and roof grit. World-space
// derivatives select an area average when a texel becomes subpixel. Keep
// the seeded layout independent of tree placement and time of day.
const mineralGrain={value:null};
function grainMap(){
 if(!mineralGrain.value){
  const n=256,a=new Uint8Array(n*n);
  let s=839317;
  for(let i=0;i<a.length;i++)a[i]=(s=(Math.imul(s,1664525)+1013904223)>>>0)>>>24;
  const m=new T.DataTexture(a,n,n,T.RedFormat);
  m.name='Weather · granular surfaces';
  m.wrapS=m.wrapT=T.RepeatWrapping;
  m.magFilter=T.LinearFilter;m.minFilter=T.LinearMipmapLinearFilter;
  m.generateMipmaps=m.needsUpdate=true;
  mineralGrain.value=m
 }
 return mineralGrain
}
const weatherCommon=`
uniform sampler2D mineralMap;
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
// Integral of the last 5% of each paving interval, for both tile axes.
vec2 groutBand(vec2 x){
 return .05*floor(x)+max(vec2(0.),fract(x)-.95);
}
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
 if(snowfall+rainfall>.001){
 vec3 paved=diffuseColor.rgb;
 float outdoors=exposed(vPlace);
 vec2 loc=vPlace.xz;
 float n=noise2(loc*.4)*.7+noise2(loc*1.74)*.3;
 float lightVal=dot(paved,vec3(.34,.33,.33));
 float snowFactor=(.12+smoothstep(.14,.45,lightVal)*.67)*snowfall;
 paved=mix(paved,vec3(.77,.82,.91),snowFactor*(.75+.25*n));
 float wet=rainfall*pow(1.-max(0.,normalize(cameraPosition-vPlace).y),2.)*smoothstep(.2,.7,n);
 diffuseColor.rgb=mix(diffuseColor.rgb,paved*(1.-rainfall*.38)+vec3(.24,.32,.43)*wet+vec3(.12,.15,.21)*wetRings(vPlace)*smoothstep(.28,.66,n),outdoors);
 }
 `, 
 ground:`
 vec2 xz=vPlace.xz;
 vec3 al=diffuseColor.rgb;
 float luminance=dot(al,vec3(.299,.587,.114));
 float grass=smoothstep(.003,.06,al.g-al.r)*smoothstep(.015,.11,al.g-al.b);
 float asphalt=(1.-smoothstep(.014,.048,abs(al.r-al.g)+abs(al.g-al.b)))*(1.-smoothstep(.20,.34,luminance));
 float liquid=smoothstep(.05,.18,al.b-al.r)*smoothstep(.04,.19,al.g-al.r);
 vec2 soil=mat2(.8,-.6,.6,.8)*xz;
 float root=texture2D(mineralMap,soil*.00234375).r;
 float sod=texture2D(mineralMap,xz*.01484375).r;
 // Sample the seeded field at a third scale for broad changes in soil
 // dampness. Hardware filtering also integrates it on distant hills.
 float stain=texture2D(mineralMap,xz*(.085/256.)+.351).r*.5+root*.27+sod*.23;
 float fine=texture2D(mineralMap,soil*.079).r-.5;
 al*=1.+.199*fine;
 al*=mix(1.,.72+stain*.52,grass);
 al+=al*vec3(.20,-.016,-.15)*(root-.5+fine*.39)*grass;
 vec2 course=xz*.5;
 vec2 footprint=max(vec2(.002),fwidth(course));
 vec2 band=(groutBand(course+.5*footprint)-groutBand(course-.5*footprint))/footprint;
 float tiles=clamp(band.x+band.y-band.x*band.y,0.,1.);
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
 float f=texture2D(mineralMap,vPlace.xz*.0017578125).r;
 float sand=texture2D(mineralMap,vPlace.xz*.041).r;
 diffuseColor.rgb*=.89+f*.136+.084*sand;
 float vertical=abs(dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(0.,1.,0.))));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.86,.91)*(.89+.2*f),snowfall*exposed(vPlace)*(gl_FrontFacing?1.:0.)*smoothstep(.14,.85,vertical));
 `,
 wall:'',
 tree:`
 float f=noise2(vPlace.xz*1.3);
 float snow=snowfall*smoothstep(-.55,.5,dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(0.,1.,0.)))+f*.4);
 diffuseColor.rgb=mix(diffuseColor.rgb*(.85+.25*f),vec3(.57,.648,.749),snow*.73);
 `
};
function seasonal(m,type){
 m.customProgramCacheKey=()=>type+(type==='wall'||type==='roof'?'_'+D.k:'')+(m.userData.sway?'_leaves':'')+(m.userData.leafCards||'');
 m.onBeforeCompile=shader=>{
  if(type==='ground'||type==='roof')shader.uniforms.mineralMap=grainMap();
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
  if(m.userData.leafCards){
   const fir=m.userData.leafCards==='fir';
   shader.uniforms.leafSun=sky.material.uniforms.lightDir;
   shader.fragmentShader='uniform vec3 leafSun;\n'+shader.fragmentShader;
   shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`
    #include <color_vertex>
    vColor.rgb=color.rgb*${fir?'vec3(.62,1.01,1.15)':'(vec3(.43,.58,.94)+vec3(.91,1.19,.77)*instanceColor)'};
   `);
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
    #include <normal_fragment_begin>
    normal*=faceDirection;
   `).replace('#include <opaque_fragment>',`
    float scatter=smoothstep(.34,1.,dot(normalize(vPlace-cameraPosition),leafSun));
    float green=.139+.75*scatter*(1.-.75*rainfall);
    outgoingLight+=diffuseColor.rgb*mix(vec3(1.,1.,.65),vec3(1.32,.911,.29),evening)*green*(1.-.913*evening);
    #include <opaque_fragment>
   `)
  }
  const coat=m.userData.leafCards==='fir'?`
   float f=noise2(vPlace.xz*1.3);
   float needles=smoothstep(.012,.19,dot(diffuseColor.rgb,vec3(.3,.61,.09)));
   float snow=snowfall*(.24+.43*needles)*smoothstep(.11,.81,.45*needles+f*.66+vMapUv.y*.21);
   vec3 powder=vec3(.51,.61,.65)*(.43+.64*needles);
   diffuseColor.rgb=mix(diffuseColor.rgb*(.84+.21*f),powder,snow);
  `:fragments[type];
  const stepCoat=m.userData.leafCards?'#include <alphatest_fragment>':'#include <color_fragment>';
  shader.fragmentShader=weatherCommon+shader.fragmentShader.replace(stepCoat,stepCoat+'\n'+coat);
  if(m.userData.leafCards==='willow'){
   shader.vertexShader=shader.vertexShader.replace('transformed.x+=wind*(.85+position.y*.34);',`
    float drift=.12+1.02*smoothstep(-.94,.53,-position.y);
    transformed.x+=drift*(wind*2.31+.018*sin(seconds*.83+breezeSeed));
    transformed.z+=drift*.027*cos(seconds*1.16+breezeSeed+position.z);`)
  }
  if(type==='ground'||type==='paving')ContactLight.project(shader);
  if(type==='ground')CampusLight.ground(shader);
  if(type==='wall'||type==='roof')CampusLight.coat(shader,type)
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
 wallMaterials.forEach(m=>seasonal(m,'wall'));
 treeParts.forEach(o=>seasonal(o.material,'tree'));
 particles()
}

