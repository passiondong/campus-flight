'use strict';
// Local height field for sky access and window reflections. Its four channels are
// ground, solid roofs, crowns and sky obstruction. All distances stay in metres.
// Generated from this campus, independent of the hour or screen resolution.
const CampusLight=(()=>{
 const field={value:null},rooms={value:null},illum={value:new T.Vector4()},plaster={value:null};
 const rgb=(a,b,c)=>'rgb('+a+','+b+','+c+')';
 function boxFilter(a,b,n,r){
  // A mirrored pair of transposed passes replaces large fragment loops.
  const w=2*r+1;
  for(let y=0,k=0;y<n;y++,k+=n){
   let sum=a[k]*(r+1);
   for(let x=1;x<=r;x++)sum+=a[k+x];
   for(let x=0;x<n;x++){
    b[x*n+y]=sum/w;
    sum+=a[k+Math.min(n-1,x+r+1)]-a[k+Math.max(0,x-r)]
   }
  }
 }
 function bake(){
  const n=D.valley?1536:1024,S=.5*n/D.r,G=D.g,cell=(G-1)/n,dem=D.ht;
  const roofs=document.createElement('canvas');roofs.width=roofs.height=n;
  const c=roofs.getContext('2d',{willReadFrequently:true});
  c.translate(n/2,n/2);c.scale(S,S);
  const structures=[];
  for(const b of D.b){
   if(b.k==='cover'&&b.a<110)continue;
   if(b.parts){
    for(const a of b.parts)structures.push([b.y-b.h+a.h,a.p])
   }else structures.push([b.y,b.p])
  }
  structures.sort((a,b)=>a[0]-b[0]);
  for(const [y,p] of structures)poly(c,p,rgb(0,clamp(Math.round(y+64),0,255),0));
  const img=c.getImageData(0,0,n,n);
  const v=new Uint8Array(img.data.buffer);
  const mask=new Uint8Array(n*n),tmp=new Uint8Array(n*n);
  for(let z=0,k=0;z<n;z++){
   const hv=(z+.5)*cell,iz=hv|0,dz=hv-iz;
   for(let x=0;x<n;x++,k+=4){
    const u=(x+.5)*cell,ix=u|0,t=u-ix,i=iz*G+ix;
    const y=64+.1*lerp(lerp(dem[i],dem[i+1],t),lerp(dem[i+G],dem[i+1+G],t),dz);
    const h=Math.round(y);
    const b=v[k+3]>96?Math.max(h,v[k+1]):h;
    v[k]=v[k+2]=h;v[k+1]=b;
    mask[k>>2]=Math.min(255,(b-h)*16)
   }
  }
  for(let [x,z,size,deck,pine,w,kind,high] of visibleTrees){
   const cx=x*S+n*.5-.5,cz=z*S+n*.5-.5;
   const r=.48+S*w*(pine?.88:1.08),r2=1/(r*r);
   const h=high??size*(tropic?.122:.102),base=64+(deck??height(x,z));
   const end=Math.min(n-1,Math.ceil(cz+r)),right=Math.min(n-1,Math.ceil(cx+r));
   for(let b=Math.max(0,(cz-r)|0);b<=end;b++)for(let a=Math.max(0,(cx-r)|0);a<=right;a++){
    let d=((a-cx)**2+(b-cz)**2)*r2;
    if(d>1)continue;
    const i=a+b*n,j=i*4+2;
    v[j]=Math.max(v[j],Math.round(base+h*(1-.37*d)));
    mask[i]=Math.max(mask[i],Math.min(130,h*(14-8*d)))
   }
  }
  boxFilter(mask,tmp,n,2);boxFilter(tmp,mask,n,2);
  for(let i=0;i<mask.length;i++)v[i*4+3]=mask[i]*.51;
  boxFilter(mask,tmp,n,5);boxFilter(tmp,mask,n,5);
  for(let i=0;i<mask.length;i++)v[i*4+3]+=mask[i]*.48;
  const m=new T.DataTexture(v,n,n);
  m.name='Campus · skyline';m.magFilter=m.minFilter=T.LinearFilter;m.needsUpdate=true;
  field.value=m
 }
 function dispose(){
  field.value?.dispose();field.value=null
 }
 function refresh(){
  illum.value.set(quality,+(lights==='gold'),+(lights==='night'),+tropic);
  plaster.value=StreetFX.maps.render||null
 }
 function setup(){
  NightStone.setup();bake();rooms.value??=roomAtlas();
  refresh()
 }
 function uniforms(shader){
  NightStone.uniforms(shader.uniforms);
  const u=sky.material.uniforms;
  Object.assign(shader.uniforms,{
   librarySky:u.dome||{value:null},solarAxis:u.lightDir,libraryMist:u.horizon,
   campusGrid:field,chambers:rooms,climateKey:illum,limestone:plaster,streetPlan:{value:groundTex}
  })
 }

 // The ray hits one of the side walls, the ceiling, floor or one of 16
 // back walls. Every bay has a stable seed, including mirrored façades.
 function roomAtlas(){
  const c=canvas(1024);let state=17413;
  const random=()=>((state=(Math.imul(state,22695477)+1)>>>0)>>>8)/16777216;
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const tint=colors=>colors[Math.floor(random()*colors.length)];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   c.save();c.translate(256*i,256*j);
   const grad=c.createLinearGradient(0,3,0,242);
   grad.addColorStop(0,'#4d4e49');grad.addColorStop(.22,'#cdc5ab');grad.addColorStop(.8,'#9b9b8b');grad.addColorStop(1,'#545351');
   rect(0,0,256,256,grad);
   rect(0,230,256,23,'#383b38');rect(0,21,256,5,'#7c7a6e');
   if(!i||i===3){
    const a=4+random()*113;
    rect(a-4,38,138,194,'#35322c');rect(a+1,43,129,184,'#221f1b');
    for(let f=0;f<6;f++){
     let y=71+30*f;
     rect(a,y-5,130,5,'#836247');
     for(let x=3;x<124;){
      const w=2+random()*7,h=7+random()*16;
      if(random()>.29)rect(a+x,y-5-h,w-.5,h,tint(['#695d48','#744435','#576475','#b3a993','#a18857','#91726b']));
      x+=w
     }
    }
   }else if(i===1){
    rect(17,64,154,90,'#565d58');rect(23,68,142,82,j%2?'#344840':'#c4c6b8');
    for(let k=0;k<19;k++)rect(33+random()*62,75+random()*57,9+random()*42,1.5,'#aab6aa');
    rect(190,46,54,192,'#534c42');rect(196,58,42,89,'#2c3836');rect(196,161,7,7,'#c0b49a')
   }else{
    rect(80,28,136,201,'#222d34');rect(82,30,132,198,'#535958');
    for(let k=0;k<4;k++)rect(84+32*k,30,4,198,'#999998');
    rect(81,112,132,2,'#b5b6ac')
   }
   if(j===0||j===2){
    const y=194;rect(6,y,238,11,'#654c38');
    for(const x of [8,126,226])rect(x,y+10,7,45,'#313538');
    for(let x of [14,128]){
     rect(x+31,y-12,8,12,'#292b29');rect(x,y-56,69,46,'#131919');
     rect(x+3,y-53,63,39,random()>.58?'#81a0af':'#222c31');
     rect(x+24,y-18,64,56,'#272929')
    }
   }else if(j===1){
    for(let n=0;n<9;n++)rect(1+n*27,209-random()*16,23,67,'#2a3435')
   }
   if(random()<.6){
    let a=random()*176+32;
    rect(a-14,196,28,42,'#614637');
    c.strokeStyle='#35432a';c.lineWidth=4;
    for(let i=0;i<11;i++){
     c.beginPath();c.moveTo(a,199);c.quadraticCurveTo(a,147,a+(random()-.5)*63,99+random()*88);c.stroke()
    }
   }
   const veil=c.createLinearGradient(0,0,256,0);
   veil.addColorStop(0,'#0d161fb8');veil.addColorStop(.16,'#0b121a1b');veil.addColorStop(.68,'#12263302');veil.addColorStop(1,'#11181d89');
   rect(0,0,256,256,veil);c.restore()
  }
  const t=texture(c);t.anisotropy=2;return t
 }
 const definitions=String.raw`
  uniform sampler2D campusGrid,chambers,librarySky,streetPlan,limestone;
  uniform vec3 libraryMist,solarAxis;
  uniform vec4 climateKey;
  vec4 survey(vec2 p){
   return texture2D(campusGrid,p/(campusRadius*2.)+.5);
  }
  float skyAccess(vec3 worldP,vec4 heightData){
   float dh=max(worldP.y+64.-heightData.r*255.,0.);
   return heightData.a*(1.-smoothstep(0.,16.,dh));
  }
  vec2 axisUV(vec3 pt,vec3 n){
   return vec2(dot(pt.xz,normalize(vec2(n.z,-n.x)+.00001)),pt.y);
  }
 `;

 const glazing=String.raw`
  varying float suiteNumber;
  // Trace a ray in the actual metres of this street. A roughness rolloff
  // limits coverage to the near view, where parallax and occluders matter.
  vec3 streetReflection(vec3 p,vec3 r,vec3 n,float nearView){
   float dark=climateKey.z,gold=climateKey.y;
   float storm=max(rainfall,snowfall);
   vec3 daylight=mix(vec3(.98,1.,1.03),vec3(1.15,.75,.47),gold)*(1.-.35*storm);
   daylight=mix(daylight,vec3(.063,.088,.153),dark);
   float phi=atan(r.z,r.x)-atan(solarAxis.z,solarAxis.x);
   vec2 polar=vec2(phi*.15915494+.595,asin(clamp(r.y,0.,.99999))*.63661977);
   vec3 cloud=texture2D(librarySky,polar).rgb;
   float halfSky=smoothstep(-.023,.264,r.y);
   vec3 glow=mix(libraryMist*.92,cloud*daylight,.38+halfSky*.62);
   glow=mix(glow,mix(libraryMist,vec3(.007,.014,.033),halfSky),dark);
   float sun=max(0.,dot(r,solarAxis));
   glow+=daylight*(1.-storm)*(1.-dark)*(.46*pow(sun,62.)+5.7*pow(sun,990.));
   vec3 green=mix(vec3(.056,.089,.041),vec3(.51,.59,.65),snowfall);
   vec3 groundTint=daylight*mix(green,vec3(.18,.204,.202),.41);
   vec3 light=mix(groundTint,glow,smoothstep(-.063,.063,r.y));
   if(nearView<.02||r.y>.71)return light;
   vec3 origin=p+n*2.15;
   float range=3.;
   float cover=0.;
   
   vec3 result=vec3(0.);
   // Only the window pixels sample the field. Never render a second camera.
   for(int k=0;k<9;k++){
    vec3 probe=origin+range*r;
    vec4 data=survey(probe.xz);
    vec3 delta=data.rgb*255.-(probe.y+64.);
    float house=smoothstep(-.72,.47,delta.g)*smoothstep(1.15,3.3,delta.g-delta.r);
    float leaf=smoothstep(-.6,1.,delta.b)*(1.-smoothstep(5.4,9.,delta.b))*smoothstep(1.,4.,delta.b-delta.r);
    float road=smoothstep(-.42,.38,delta.r);
    float opacity=max(max(house,leaf),road);
    if(opacity>.012){
     vec2 q=probe.xz;
     vec2 tile=fract(vec2(dot(q,vec2(.86,.54)),probe.y)/3.95);
     float pane=smoothstep(.07,.203,tile.x)*smoothstep(.073,.206,1.-tile.x)*smoothstep(.11,.24,tile.y)*smoothstep(.063,.194,1.-tile.y);
     vec3 see=mix(vec3(.39,.38,.323),vec3(.064,.085,.104),pane)*daylight;
     see+=vec3(.702,.44,.27)*pane*dark*step(.55,fract(.276*floor(probe.y/4.)+floor(q.x*.14+q.y*.14)*.457));
     if(leaf>.02){
      float edge=noise2((q+probe.y*.2)*1.5);
      float crowns=leaf*(1.-house)*smoothstep(.075,.441,edge);
      float coverLeaf=(1.-.89*snowfall*(1.-climateKey.w));
      opacity=max(max(road,house),crowns*coverLeaf);
      see=mix(see,green*mix(.26,1.48,edge)*daylight,coverLeaf*crowns);
     }
     if(road>.01){
      vec3 base=texture2D(streetPlan,vec2(.5)+q*vec2(1.,-1.)/(2.*campusRadius)).rgb;
      see=mix(see,mix(base*.66,vec3(.58,.63,.68),snowfall)*daylight,road);
     }
     float fade=opacity*(1.-cover);
     result+=see*fade;cover+=fade;
     if(cover>.97)break;
    }
    range=range*1.527+1.98;
    if(k==4&&climateKey.x<.5)break;
   }
   return mix(light,light*(1.-cover)+result,nearView);
  }
  vec3 roomShade(vec2 loc,vec3 beam,float room,float lit,float brightness){
   vec3 face=vec3(loc,0.);
   vec3 edge=step(vec3(0.),beam);
   vec3 t=abs((edge-face)/(abs(beam)+.0002));
   float dist=min(t.z,min(t.x,t.y));
   vec3 hit=clamp(face+beam*dist,vec3(0.),vec3(1.));
   float n=floor(15.999*room);
   vec2 cell=vec2(mod(n,4.),floor(.25*n));
   vec2 back=(cell+vec2(.02)+hit.xy*.96)*.25;
   vec3 interior=texture2D(chambers,back).rgb;
   vec2 roofGrid=abs(fract(hit.xz*vec2(2.,3.))-.5);
   float lightStrip=(1.-smoothstep(.071,.088,roofGrid.x))*(1.-smoothstep(.305,.346,roofGrid.y));
   vec3 side=vec3(.171,.155,.136)*(.63+.37*hit.z);
   side*=.61+.4*smoothstep(0.,.16,min(hit.y,1.-hit.y));
   vec3 floorTint=vec3(.046,.052,.049);
   float edgeFall=clamp(1.1-hit.z*.85,.38,1.);
   vec3 ceiling=vec3(.25,.255,.24)*edgeFall;
   vec3 roomWall=mix(side,interior,step(t.z,min(t.x,t.y)));
   float isCeiling=step(t.y,min(t.x,t.z))*step(.5,hit.y);
   roomWall=mix(roomWall,floorTint,step(t.y,min(t.x,t.z))*step(hit.y,.5));
   roomWall=mix(roomWall,ceiling,isCeiling);
   vec3 lamps=mix(vec3(1.,.626,.336),vec3(.773,.915,1.),step(.42,brightness));
   vec3 color=roomWall*(vec3(.14,.183,.221)*(1.-.97*climateKey.z)+lamps*lit*.96);
   color+=lamps*lightStrip*isCeiling*lit*1.59;
   return color;
  }
 `;

 const stone=String.raw`
  float masonry(vec2 v,float nearView){
   vec2 sheet=v*vec2(.874,1.66)+.001;
   vec2 offset=abs(fract(sheet+.5)-.5);
   vec2 width=max(vec2(.001),fwidth(sheet));
   vec2 scored=1.-smoothstep(width*.19,width+.007,offset);
   float joint=max(scored.x,scored.y)*(1.-smoothstep(.19,.47,max(width.x,width.y)));
   float stain=rnd(floor(sheet));
   vec3 sampleStone=texture2D(limestone,v*.195).rgb;
   float grain=clamp(.43+sampleStone.r*.886,.63,1.29);
   float grit=.981+.047*stain-joint*.206/(1.+12.*max(width.x,width.y));
   return mix(1.,grit*mix(1.,grain,.415),nearView);
  }
 `;
 const surface=String.raw`
  vec3 surfaceN=normalize(vNormal*mat3(viewMatrix));
  vec3 surfaceEye=cameraPosition-vPlace;
  float hostDistance=length(surfaceEye);
  float nearView=1.-smoothstep(37.,278.,hostDistance);
  vec2 position2=abs(surfaceN.y)>.62?vPlace.xz:axisUV(vPlace,surfaceN);
  float brushed=masonry(position2,nearView);
  vec4 land=survey(vPlace.xz);
  float edgeShadow=skyAccess(vPlace,land);
  vec3 sunlit=outgoingLight*brushed*(1.-.32*edgeShadow);
  if(evening>.01)sunlit+=nightWash(vPlace,surfaceN,diffuseColor.rgb,land)*evening*evening;
  outgoingLight=sunlit;
 `;
 const panels=String.raw`
  vec3 eye=normalize(surfaceEye);
  vec3 outward=surfaceN*sign(dot(eye,surfaceN));
  float facing=abs(dot(eye,surfaceN));
  vec3 frameTex=texture2D(map,vMapUv).rgb;
  float clear=smoothstep(.025,.132,frameTex.b-frameTex.r)*(1.-smoothstep(.1,.6,abs(surfaceN.y)));
  vec2 local=vMapUv*4.;
  float suiteKey=floor(suiteNumber+.5);
  vec2 floorKey=floor(local)+vec2(suiteKey*1.19,suiteKey*.857);
  float room=rnd(floorKey+12.73),lamp=rnd(floorKey*.096+3.267);
  float lit=step(.42,lamp)*(.28+.72*room)*(.052+evening*1.41);
  float reach=1.-smoothstep(119.,405.,hostDistance);
  if(clear>.005){
   vec2 stamp=floor(local*vec2(3.,2.))+floorKey;
   float pane=rnd(stamp);
   vec3 across=normalize(vec3(surfaceN.z,0.,-surfaceN.x));
   float warp=.0081+.004*rainfall;
   vec3 noiseN=normalize(outward+(pane-.5)*warp*across+(rnd(stamp-11.6)-.5)*warp*vec3(0.,1.,0.));
   vec3 ray=reflect(-eye,noiseN);
   vec3 exterior=streetReflection(vPlace,ray,outward,reach);
   vec3 beam=vec3(-dot(eye,across),-eye.y,max(.04,facing)*.57);
   vec3 inner=vec3(.05,.067,.083)*(1.-climateKey.z);
   if(reach>.02)inner=roomShade(fract(local),beam,room,lit,lamp);
   inner+=mix(vec3(.726,.472,.226),vec3(.388,.515,.65),step(.81,room))*lit*mix(.44,.057,reach);
   vec3 cold=mix(vec3(.56,.775,.897),vec3(.839,.91,.917),pane);
   float strength=clamp(.236+.09*pane+.53*pow(1.-facing,3.)+.079*rainfall,.1,.86);
   float damp=1.-.31*edgeShadow;
   vec3 paired=(1.-strength)*inner+strength*exterior*cold;
   float blinds=smoothstep(.075,.43,min(frameTex.r,frameTex.g));
   vec3 color=mix(paired,sunlit,.172+blinds*.55)*damp;
   outgoingLight=mix(sunlit,color,clear);
  }
 `;
 function coat(s,k){
  uniforms(s);
  const wall=k==='wall';
  if(wall){
   s.vertexShader='attribute float suite;varying float suiteNumber;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuiteNumber=suite;')
  }
  const block=definitions+NightStone.functions+stone+(wall?glazing:'');
  const main=surface+(wall?panels:'');
  s.fragmentShader=s.fragmentShader.replace('void main() {',block+'\nvoid main() {')
   .replace('#include <opaque_fragment>',main+'\n#include <opaque_fragment>')
 }
 function ground(s){
  uniforms(s);
  s.fragmentShader=s.fragmentShader.replace('void main() {',definitions+'\nvoid main() {')
   .replace('#include <opaque_fragment>',String.raw`
    float coverNear=skyAccess(vPlace,survey(vPlace.xz));
    outgoingLight*=vec3(1.)-vec3(.58,.54,.47)*coverNear;
    #include <opaque_fragment>`)
 }
 function panel(m){
  m.customProgramCacheKey=()=>'campus-stone-01';
  m.onBeforeCompile=s=>{
   uniforms(s);
   Object.assign(s.uniforms,{campusRadius:{value:D.r},rainfall:rainAmount,snowfall:snowAmount,evening:night});
   s.vertexShader='varying vec3 vPlace;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 wp=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
    #endif
    vPlace=(modelMatrix*wp).xyz;
    #include <project_vertex>`);
   s.fragmentShader='varying vec3 vPlace;uniform float campusRadius,rainfall,snowfall,evening;\n'+
    'float rnd(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}\n'+
    s.fragmentShader.replace('void main() {',definitions+NightStone.functions+stone+'\nvoid main() {')
    .replace('#include <opaque_fragment>',surface+String.raw`
     float capping=max(.0,surfaceN.y);
     outgoingLight=mix(outgoingLight,vec3(.57,.622,.71)*(1.-.893*climateKey.z),snowfall*capping*.36);
     #include <opaque_fragment>`)
  };
  return m
 }
 function address(g,ids){
  const a=new Float32Array(ids.length*3);
  for(let i=0;i<ids.length;i++)a[i*3]=a[i*3+1]=a[i*3+2]=ids[i]%128;
  g.setAttribute('suite',new T.BufferAttribute(a,1))
 }
 // A continuous curtain wall has no apartment grid. Trace the same street
 // and sky as the other panes, but keep the theatre curtain behind them.
 function theatre(m){
  const surface=panel(m).onBeforeCompile;
  m.customProgramCacheKey=()=>'utown-auditorium-02';
  m.onBeforeCompile=s=>{
   surface(s);
   s.fragmentShader=s.fragmentShader.replace('void main() {',glazing.replace('varying float suiteNumber;','float noise2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);}')+'\nvoid main() {')
    .replace('#include <opaque_fragment>',String.raw`
     vec3 eye=normalize(surfaceEye);
     vec3 N=surfaceN*sign(dot(eye,surfaceN));
     float oblique=pow(1.-abs(dot(eye,N)),2.);
     float panelID=floor(vMapUv.x*7.);
     float transom=floor(vMapUv.y*3.);
     float k=rnd(vec2(transom,panelID));
     vec3 tilt=normalize(N+.006*(k-.5)*vec3(N.z,1.,-N.x));
     vec3 mirror=streetReflection(vPlace,reflect(-eye,tilt),N,nearView);
     float h=vMapUv.y;
     float lamp=pow(max(0.,cos((vMapUv.x+.11)*9.26)),4.)*(.2+pow(max(0.,h),1.4)*1.76);
     float beams=.54+.46*smoothstep(.00,.049,abs(.5-h));
     vec3 interior=diffuseColor.rgb*beams*(.285+.91*evening+.125*climateKey.y);
     interior+=vec3(1.,.43,.12)*evening*evening*lamp*.55;
     vec3 cool=mix(vec3(.63,.82,.905),vec3(.844,.937,1.),k);
     vec3 warm=mix(vec3(.065,.085,.091),vec3(.021,.027,.035),evening);
     float fresnel=min(.945,.38+.411*oblique+.09*rainfall-.207*evening);
     outgoingLight=mix(warm+interior,mirror*cool*.84,fresnel)+outgoingLight*.034;
     #include <opaque_fragment>`)
  };
  return m
 }
 return {setup,refresh,dispose,ground,coat,panel,address,theatre}
})();
