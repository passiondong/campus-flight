'use strict';
// Secondary detail is sampled in metres. Keep far-away streets on the same base colour
// as the campus atlas, then introduce the photographic micro-surface at pedestrian scales.
window.StreetFX=(()=>{
 const maps={},skyState={map:{value:null},warm:{value:0},wind:{value:0}},temp=new V();
 let prepared,preparedLighting,env,dim,condition;
 // Opening the ground is only required above the SEU pool basin. Keep
 // discard out of the main ground program on every other campus.
 const poolCut=`
  vec2 gap=vPlace.xz-openPool.xy;
  vec2 laneUV=vec2(dot(gap,openPool.zw),dot(gap,vec2(-openPool.w,openPool.z)));
  if(abs(laneUV.x)<25.012&&abs(laneUV.y)<12.512)discard;
 `;
 const groundDetail=`
  vec2 earthPos=vPlace.xz;
  float nearGrain=(1.-smoothstep(85.,342.,distance(vPlace,cameraPosition)));
  vec3 lawnSample=texture2D(serrated,earthPos*.286).rgb;
  vec3 slabSample=texture2D(plazaStone,earthPos/3.18).rgb;
  vec3 floorAlbedo=diffuseColor.rgb;
  float greens=smoothstep(.014,.1,floorAlbedo.g-floorAlbedo.r)*smoothstep(.01,.09,floorAlbedo.g-floorAlbedo.b);
  float stoneTone=smoothstep(.22,.39,dot(floorAlbedo,vec3(.333)))*(1.-greens);
  float plantGrain=clamp(dot(lawnSample,vec3(1.1,1.5,.56))+.293,.38,1.85);
  // Lawn colour includes broad moisture changes and the changing direction
  // of neighbouring mower passes. Keep the stripe much softer than path edges.
  // Metre-scale leaf clusters and longer irrigation strips share the
  // seeded R8 soil sampler. No extra atlas or procedural hash per tap.
  float region=texture2D(mineralMap,earthPos*(.047/256.)+vec2(.719,.61)).r;
  float lines=sin(dot(earthPos,vec2(.565,.173))+region*.79);
  float mow=.969+.063*smoothstep(-.213,.324,lines);
  float clusters=texture2D(mineralMap,earthPos*(.88/256.)+vec2(.373,.15)).r;
  vec3 pigment=mix(vec3(.459,.562,.658),vec3(.789,.751,.592),region);
  vec3 foliageGreen=pigment*mow*mix(1.,plantGrain,nearGrain*.942);
  foliageGreen*=.928+nearGrain*(clusters-.43)*.248;
  vec3 stony=clamp(vec3(.33)+slabSample*3.04,vec3(.48),vec3(1.25));
  diffuseColor.rgb*=mix(vec3(1),foliageGreen,greens*(1.-snowfall*.97));
  diffuseColor.rgb*=mix(vec3(1),stony,stoneTone*nearGrain*(1.-snowfall*.82)*.76);
 `;
 const sliceSky=`
   vec2 qDir=normalize(d.xz+vec2(.00001));
   float heading=atan(qDir.y,qDir.x)-atan(lightDir.z,lightDir.x);
   vec2 polar=vec2((heading+windOffset*(1.-smoothstep(.7,.93,s)))*.15915494+.595,asin(clamp(d.y,0.,.99999))*.63661977);
   vec3 photo=texture2D(dome,polar).rgb;
   float mask=smoothstep(-.047,.035,d.y);
   float altitude=smoothstep(.0,.196,max(0.,d.y));
   if(nightness>.01){
    float starCover=smoothstep(.295,.61,photo.g)*altitude;
    float moon=pow(s,1470.)+.36*pow(s,199.);
    float highAureole=pow(s,18.);
    vec3 silver=vec3(.322,.448,.724);
    vec3 city=vec3(.063,.052,.061)*pow(max(0.,1.-a),6.);
    vec3 layers=vec3(.018,.032,.064)+silver*photo*.036+city;
    layers+=silver*highAureole*.069*(1.-storm)+vec3(.024,.023,.016)*storm;
    col=mix(col,layers,starCover*.726);
    float disc=smoothstep(.999813,.999871,s);
    col+=((.316*moon+.074*highAureole)*silver+disc*vec3(1.51,1.68,1.883))*(1.-storm)*(1.-.636*starCover);
   }else{
    float glow=pow(s,3.5);
    float band=pow(1.-a,2.52);
    vec3 lateTint=mix(vec3(.791,.743,.984),vec3(1.34,.721,.476),band);
    vec3 sunlight=mix(vec3(1.,.884,.675),vec3(1.,.549,.227),sunset);
    photo*=mix(vec3(1.02,1.037,1.034),lateTint,sunset);
    photo+=mix(vec3(.051,.005,.036),vec3(.322,.098,.017),glow)*band*sunset;
    vec3 misted=mix(horizon,photo,altitude*.74+.25);
    float white=1.-storm;
    float scatter=(.124*pow(s,13.)+.431*pow(s,234.)+.684*pow(s,1334.))*white;
    float disc=(smoothstep(.999828,.999902,s)*4.2)*white;
    col=mix(col,misted,mask)+sunlight*(scatter+disc);
   }
 `;
 const asphalt=`
   vec2 asphaltPos=vPlace.xz;
   vec2 p1=asphaltPos*.17;
   vec2 p2=mat2(.721,-.693,.693,.721)*asphaltPos*.289;
   vec3 baseRoad=texture2D(roadStone,p1).rgb;
   vec3 seam=texture2D(oldTar,p2).rgb;
   float scuff=clamp(noise2(asphaltPos*.13)*1.18+.16,0.,1.);
   float grain=clamp(dot(seam,vec3(3.12,3.51,2.98)),.21,1.54);
   float edge=abs(vMapUv.x-.5);
   float traces=smoothstep(.039,.095,abs(abs(edge-.248)-.103));
   float roadside=.14*smoothstep(.405,.5,edge);
   float patches=.78+noise2(p1*.7)*.25+scuff*.09;
   vec3 tar=(.42*baseRoad.bgr+.39*baseRoad.gbr)*mix(1.,grain,scuff*.66);
   tar*=vec3(.9,.97,1.01)*(.815+traces*.145-roadside)*patches;
   float dView=distance(vPlace,cameraPosition);
   float fall=1.-smoothstep(95.,415.,dView);
   vec3 oldColor=diffuseColor.rgb;
   float stripe=smoothstep(.075,.33,oldColor.r-oldColor.b);
   #ifdef USE_COLOR
    // Vertex paint delineates the CLB red bus lane and the arcade at XDU.
    vec3 marker=vColor.rgb;
    float bus=1.-step(.014,dot(abs(marker-vec3(1.,.521,.604)),vec3(1.)));
    float shade=1.-step(.014,dot(abs(marker-vec3(.665,.947,1.)),vec3(1.)));
    tar*=mix(vec3(1.),vec3(1.78,.698,.635),bus)*(1.-.405*shade);
    stripe*=1.-bus;
   #endif
   float sideline=step(.453,edge)*(1.-smoothstep(.462,.478,edge));
   float worn=smoothstep(.1,.58,grain)*(.76+.24*clamp(noise2(asphaltPos*5.),0.,1.));
   vec3 line=mix(vec3(.70,.70,.63),vec3(.98,.81,.41),stripe);
   if(stripeMask>1.5){
    float paint=smoothstep(.208,.535,oldColor.r);
    vec3 markings=mix(vec3(.813,.799,.758),vec3(.983,.604,.089),stripe);
    tar=mix(tar,markings,paint*worn);
   }else tar=mix(tar,line,max(stripe,sideline*stripeMask)*worn);
   float wetness=rainfall*exposed(vPlace);
   if(snowfall>.001){
    vec3 ice=texture2D(frozen,asphaltPos*.23).rgb;
    float frozenDust=snowfall*exposed(vPlace)*(.11+.23*traces+.55*smoothstep(.37,.5,edge))*(.65+.34*scuff);
    tar=mix(tar,ice*1.34,frozenDust);
   }
   tar*=mix(1.,.61,wetness);
   diffuseColor.rgb=mix(oldColor,tar,fall);
 `;
 const paving=`
   vec2 cp=vPlace.xz;
   vec3 paver=texture2D(walkStone,cp*.374).rgb;
   float dampness=exposed(vPlace);
   float wh=1.-smoothstep(82.,263.,distance(vPlace,cameraPosition));
   vec3 flagstone=paver*vec3(1.64,1.76,1.83);
   vec3 frosted=snowfall>.001?texture2D(frozen,cp*.26).rgb*1.67:vec3(1.);
   if(stripeMask< -1.5)flagstone=mix(diffuseColor.rgb,diffuseColor.rgb*paver*2.04,.34);
   else if(stripeMask<0.)flagstone=mix(diffuseColor.rgb,flagstone*vec3(.97,.776,.67),.44);
   flagstone=mix(flagstone,frosted,dampness*snowfall*.74);
   diffuseColor.rgb=mix(diffuseColor.rgb,flagstone*(1.-rainfall*.36*dampness),wh*.85);
 `;
 function patchEarth(m){
  const old=m.onBeforeCompile;
  const entrances=D.k==='seu'?SEUMetro.openings():'';
  m.customProgramCacheKey=()=>(entrances?'meadow-SEU-03':'meadow02')+(Venues.pool?'-basin':'')+(world.userData.region?'-edge':'');
  m.onBeforeCompile=(s,r)=>{
   old(s,r);Hinterland.border(s);
   Object.assign(s.uniforms,{serrated:{value:maps.lawn},plazaStone:{value:maps.tile}});
   const hall=Venues.pool,f=hall?.pt(12.3,0)||[9304,9304];
   s.uniforms.openPool={value:new T.Vector4(...f,hall?.site.c??1,hall?.site.s??0)};
   s.fragmentShader='uniform vec4 openPool;uniform sampler2D serrated,plazaStone;\n'+s.fragmentShader.replace('#include <alphamap_fragment>',entrances+(hall?poolCut:'')+groundDetail+'\n#include <alphamap_fragment>')
  }
 }
 function patchRoad(m,k){
  const old=m.onBeforeCompile,street=k==='lane'||k==='asphalt';
  m.customProgramCacheKey=()=> 'street-04-'+k;
  m.onBeforeCompile=(s,r)=>{
   old(s,r);
   const scale=street?.17:.374;
   const grain=street?'vPlace.xz*.17':'vPlace.xz*.374';
   Object.assign(s.uniforms,{
    frozen:{value:maps.frost},stripeMask:{value:m.userData.seuPaint??(k==='lane'?1:0)},
    walkStone:{value:k==='sidewalk'?maps.brick:maps.pavers},roadStone:{value:maps.bitumen},oldTar:{value:maps.seams},
    rutNormal:{value:street?maps['bitumen-normal']:maps['pavers-normal']}
   });
   s.fragmentShader='uniform sampler2D walkStone,roadStone,oldTar,rutNormal,frozen;uniform float stripeMask;\n'+s.fragmentShader
    .replace('#include <alphamap_fragment>',(street?asphalt:paving)+'\n#include <alphamap_fragment>')
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float damp=rainfall*exposed(vPlace);
      float polish=noise2(vPlace.xz*.43);
      roughnessFactor=clamp(roughnessFactor-.1*polish-damp*(.41+.16*polish)+snowfall*.06,.143,.97);
    `)
    .replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 grit=texture2D(rutNormal,${grain}).xyz*2.-1.;
      float strength=(1.-smoothstep(9.,57.,distance(vPlace,cameraPosition)))*.49;
      normal=normalize(normal+mat3(viewMatrix)*vec3(grit.x,0.,-grit.y)*strength*(1.-.71*rainfall));
    `)
   RainDrive.material(s,street)
  }
 }
 function prepareDome(){
  const shader=sky.material;
  Object.assign(shader.uniforms,Ranges.uniforms,{dome:skyState.map,sunset:skyState.warm,windOffset:skyState.wind});
  shader.fragmentShader=Ranges.header+'uniform sampler2D dome;uniform float sunset,windOffset;\n'+shader.fragmentShader.replace('gl_FragColor=vec4(col,1.);',sliceSky+Ranges.shade+'gl_FragColor=vec4(col,1.);');
  shader.needsUpdate=true
 }
 async function prepareHDR(){
  // PMREM cube atlas from Park Parking. Each radiance sample is log-encoded
  // in eight bits per channel, preserving the dynamic range of binary16.
  const width=768,height=1024;
  const compressed=new Blob([FleetArt.unpack('road-light.bin')]);
  const stream=compressed.stream().pipeThrough(new DecompressionStream('gzip'));
  const data=new Uint8Array(await new Response(stream).arrayBuffer());
  if(data.length!==width*height*3)throw Error('Invalid studio light atlas');
  const lut=Uint16Array.from({length:256},(_,i)=>T.DataUtils.toHalfFloat(Math.min(65504,Math.expm1(i*Math.log1p(65504*45)/255)/45)));
  const out=new Uint16Array(width*height*4);
  for(let i=0,j=0;i<data.length;i+=3){
   out[j++]=lut[data[i]];out[j++]=lut[data[i+1]];out[j++]=lut[data[i+2]];out[j++]=0x3c00
  }
  const texture=new T.DataTexture(out,width,height,T.RGBAFormat,T.HalfFloatType);
  texture.name='Campus · outdoor irradiance';
  texture.colorSpace=T.LinearSRGBColorSpace;texture.mapping=T.CubeUVReflectionMapping;
  texture.magFilter=texture.minFilter=T.LinearFilter;texture.needsUpdate=true;
  return {texture,dispose(){texture.dispose()}}
 }
 function refresh(){
  if(!preparedLighting)return;
  CampusLight.refresh();Ranges.bind();
  skyState.map.value=lights==='gold'?maps.gold:(winter||shower)?maps.cloud:maps.sky;
  skyState.warm.value=+(lights==='gold');
  if(waterParams?.uDome){
   waterParams.uDome.value=skyState.map.value;waterParams.uDusk.value=skyState.warm.value
  }
  skyState.wind.value=0;
  let dark=lights==='night';
  if(!shower&&!dark&&!winter&&lights==='day'){
   sun.intensity=3.01;skyLight.intensity=1.257;
   skyLight.color.set(0xd2e6ff);skyLight.groundColor.set(0xe4d7c7);sun.color.set(0xfff1da);
   scene.fog.density=.000646;Hinterland.weather()
  }
  const value=dark?.105:lights==='gold'?.51:(winter||shower)?.5:.79;
  const adjust=o=>{
   const m=o.material;
   if(m?.isMeshStandardMaterial){
    if(m.userData.outdoorExposure===undefined)m.userData.outdoorExposure=m.envMapIntensity;
    m.envMapIntensity=m.userData.outdoorExposure*value
   }
  };
  scene.traverse(adjust);
  dim=value;condition=lights+String(winter)+String(shower)
 }
 function preload(){
  if(!prepared){
   const hdr=renderer.capabilities.isWebGL2&&typeof DecompressionStream==='function'
    ?prepareHDR().catch(error=>{console.warn('Using directional and hemispherical lights only',error);return null}):null;
   prepared=Promise.all(['bitumen','seams','pavers','tile','brick','plane','lawn','frost','terrazzo','birch','render','sky','gold','cloud','bitumen-normal','pavers-normal'].map(async k=>{
    const tex=await FleetArt.image(k+'.webp',!k.endsWith('-normal'));
    if(['sky','gold','cloud'].includes(k)){
     // The polar seam crosses due west. A 2π jump in atan would select the
     // coarsest mip on one column of pixels. The sky is already band limited.
     tex.minFilter=T.LinearFilter;tex.generateMipmaps=false;tex.anisotropy=1;tex.wrapT=T.ClampToEdgeWrapping
    }
    maps[k]=tex
   })).then(async()=>{
    env=await hdr;
    if(env)scene.environment=env.texture;
    prepareDome();preparedLighting=true
   });
   prepared.catch(()=>{})
  }
  return prepared
 }
 async function prepare(){
  await preload();
  const seen=new Set();
  world.traverse(o=>{
   const m=o.material;
   if(!m||seen.has(m))return;
   seen.add(m);
   if(m===groundMaterial)patchEarth(m);
   if(m.userData.turf)m.map=maps.lawn;
   if(m.userData.courtPaving)m.map=maps.pavers;
   const key=m.userData.surface;
   if(key&&key!=='curb'&&key!=='granite')patchRoad(m,key)
  });
  refresh()
 }
 function clear(){condition='';RainDrive.clear();TyreTraces.clean()}
 function frame(dt){
  if(condition!==lights+String(winter)+String(shower))refresh();
  skyState.wind.value=.019*Math.sin(phase.value*.031);
  TyreTraces.frame(dt)
 }
 return {prepare,preload,clear,frame,refresh,maps,skyView:skyState.map}
})();
