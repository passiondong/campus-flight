'use strict';
// A single space for the body panels and separate lamp lenses. The four wheel
// assemblies retain their bind-space coordinates so the tread rotates with them.
class Coachwork{
 constructor(display,type){
  this.car=display;this.type=type;this.owned=display.owned;
  this.tint={value:1};this.state={value:new T.Vector4()};this.cabin={value:0};
  this.local={value:new T.Matrix4()};
  this.probe=new RoadProbe(this.owned);
  this.code={sedan:0,suv:1,sport:2,sl63:3}[type];
  this.features();if(this.code!==3)this.trim()
 }
 features(){
  this.car.body.traverse(o=>{
   if(!o.isMesh)return;
   const name=o.material.name;
   if(this.code===3&&!/^(glass|paint_sl)$/.test(name))return;
   const type=name.startsWith('paint')?'paint':
    /^(lamp_red|light_rear|lens_red)/.test(name)?'taillight':
    /^(light_front|projector)/.test(name)?'head':
    name==='glass'?'window':name==='tire'?'rubber':
    name==='brake_disc'?'disc':
    /^rim_(machined|paint)$/.test(name)&&o.name.includes('wheel_')?'rim':'';
   if(!type)return;
   if(!this.owned.includes(o.material)){o.material=o.material.clone();this.owned.push(o.material)}
   const material=o.material;
   if(type==='paint'){
    material.metalness=.54;material.roughness=.221;material.envMapIntensity=1.19;
    if(material.isMeshPhysicalMaterial){material.clearcoat=.98;material.clearcoatRoughness=.127}
   }else if(type==='taillight'){
    material.color.set(0x64111b);material.roughness=.186;material.metalness=.34;
    if(name==='lens_red')material.opacity=.53
   }else if(type==='rubber'){
    material.roughness=.711;material.metalness=.065;material.color.set(0x26282b)
   }else if(type==='window'){
    material.color.set(this.type==='sport'?0x17273c:0x263340);
    material.roughness=.072;material.metalness=.69;material.envMapIntensity=1.39
   }
   const wheel=['rubber','disc','rim'].includes(type);
   const coat=type==='paint'||type==='window';
   material.customProgramCacheKey=()=> 'road-detail-'+type+'-16-'+ this.code;
   material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{bodyLocal:this.local,chassisLight:this.state,finishView:this.cabin,skyMix:this.tint});
    if(coat)Object.assign(s.uniforms,{wetPanel:rainAmount,probeOrigin:this.probe.origin,liveStreet:this.probe.map,probeMix:this.probe.amount});
    const p=wheel?'position':'(bodyLocal*modelMatrix*vec4(position,1.)).xyz';
    s.vertexShader='varying vec3 panelP;uniform mat4 bodyLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanelP='+p+';');
    s.fragmentShader=String.raw`
     #define VARIANT `+this.code+String.raw`
     varying vec3 panelP;
     uniform vec4 chassisLight;
     uniform float finishView,skyMix;
     uniform samplerCube liveStreet;
     uniform vec3 probeOrigin;
     uniform float probeMix,wetPanel;
     float stroke(float u,float w){
      float aa=clamp(fwidth(u)*.61,.00012,.41);
      return clamp(w/aa,0.,1.)*(1.-smoothstep(w-aa,w+aa,abs(u)));
     }
     float bars(float n,float w){
      float aa=max(.001,fwidth(n));
      float d=abs(fract(n-.5)-.5);
      return mix(1.-smoothstep(w-aa*.5,w+aa*.5,d),w*2.,smoothstep(.41,.95,aa));
     }
    `+s.fragmentShader.replace('#include <opaque_fragment>',this.snippet(type)+(coat?this.coating(type):'')+'\n#include <opaque_fragment>');
   }
  })
 }
 coating(type){
  const surface=type==='window'?`
    float angleF=pow(1.-NoV,3.1);
    float sunlit=.53+.39*angleF;
    outgoingLight=mix(outgoingLight*.79,sampleRGB,sunlit*strength);
    diffuseColor.a=mix(diffuseColor.a,clamp(diffuseColor.a+.021+.198*angleF,0.,.89),strength);
  `:`
    float li=smoothstep(-.36,.36,probeR.y);
    float filmF=.051+.116*li+.271*pow(1.-NoV,2.9);
    float polish=smoothstep(.126,.53,panelP.y);
    vec3 paintBase=outgoingLight*(.97-.13*li);
    vec3 shine=sampleRGB*filmF;
    outgoingLight=mix(outgoingLight,paintBase+shine,strength*polish);
  `;
  return `
   {
    vec3 eye=inverseTransformDirection(vViewPosition,viewMatrix);
    vec3 probeN=inverseTransformDirection(normal,viewMatrix);
    vec3 probeR=reflect(-eye,probeN);
    float NoV=clamp(dot(probeN,eye),0.,1.);
    vec4 firstRay=textureCube(liveStreet,probeR);
    vec3 delta=cameraPosition-probeOrigin-eye*length(vViewPosition);
    float gap=max(3.6,firstRay.a*firstRay.a*180.);
    vec3 sampleR=probeR+delta/gap;
    vec3 sampleRGB=textureCube(liveStreet,sampleR).rgb;
    // Surface-locked water beads. The footprint in panel space fades smaller
    // drops before they become single-pixel glitter in a moving chase view.
    if(wetPanel>.001&&finishView<.5){
     vec2 patchUV=vec2(panelP.x+panelP.y*.747,panelP.z+panelP.y*.97);
     float pixel=max(length(dFdx(patchUV)),length(dFdy(patchUV)));
     vec2 p=patchUV*53.7;
     vec3 seed=fract(floor(p).xyx*vec3(.1082,.1291,.1031));
     seed+=dot(seed,seed.yzx+39.23);
     vec3 grain=fract((seed.xxy+seed.yzz)*seed.zyx);
     float r=.064+.221*grain.z*grain.z;
     vec2 q=(fract(p)-(.283+grain.xy*.43))/r;
     float d2=dot(q,q);
     float footprint=clamp(pixel*44./r,.05,1.4);
     float drop=(1.-smoothstep(.82-footprint,.82+footprint,d2))*(1.-smoothstep(.592,1.28,footprint));
     float wet=drop*wetPanel;
     vec3 lens=textureCube(liveStreet,sampleR+vec3(q.x*.43,q.y*.43,q.y*.31)).rgb;
     float glint=max(0.,1.-length(q-vec2(-.19,.44))*1.55);
     sampleRGB=mix(sampleRGB,lens*.52+skyMix*glint*glint*2.43,wet*.84);
     outgoingLight=outgoingLight*(1.-wet*.26)+wet*glint*glint*skyMix*.31;
    }
    float strength=probeMix*(1.-finishView);
    `+surface+`
   }
  `
 }
 snippet(type){
  if(this.code===3)return '';
  if(type==='taillight')return String.raw`
   vec3 p=vec3(abs(panelP.x),panelP.yz);
   float ds=sign(-panelP.x);
   #if VARIANT == 0
    vec2 uv=vec2((p.x-.532)/.348,(p.y-.886)/.142);
    float inner=.73-.19*(1.-smoothstep(.1,.42,uv.x));
    float lightBar=max(stroke(uv.y-inner,.056),stroke(uv.y-.209,.056));
    lightBar=max(lightBar,stroke(uv.x-.904,.044)*step(.21,uv.y)*step(uv.y,.74));
    float ribs=bars(uv.x*12.+uv.y*.76,.31);
   #elif VARIANT == 1
    vec2 uv=vec2((p.x-.526)/.373,(p.y-1.008)/.181);
    float inner=.716;
    float lightBar=max(stroke(uv.y-inner,.059),stroke(uv.y-.231,.054));
    lightBar=max(lightBar,stroke(uv.x-.13,.032)*step(.19,uv.y)*step(uv.y,.76));
    float ribs=bars(uv.x*9.-uv.y*.402,.26);
   #else
    vec2 uv=vec2((p.x-.302)/.59,(p.y-.766)/.063);
    float lightBar=stroke(uv.y-.52,.168);
    float ribs=bars(uv.x*18.-uv.y*.536,.36);
   #endif
   float thin=bars((uv.y+uv.x*.037)*11.,.218);
   float led=max(lightBar,.226*ribs*step(.267,uv.y)*step(uv.y,.69));
   float indicator=chassisLight.z>1.5?1.:max(0.,ds*chassisLight.z);
   vec3 hot=vec3(.95,.012,.006),amber=vec3(1.,.286,.012);
   float edge=step(.072,uv.y)*step(uv.y,.925);
   float brightness=.138+chassisLight.x*.438+chassisLight.y*1.81;
   vec3 housing=vec3(.094,.005,.011)*(.67+.161*thin+.12*ribs)*skyMix;
   float upper=smoothstep(-.026,.13,uv.y);
   float interior=step(uv.y,.541)*edge;
   vec3 line=mix(hot,amber,indicator*interior);
   float lumen=brightness*(.083+led*.949+thin*.03);
   vec3 core=mix(housing,vec3(.017,.004,.006),.66*(1.-edge))+line*max(lumen,indicator*interior*1.48);
   vec3 skirt=hot*(.079+.138*chassisLight.y+.045*thin)*skyMix;
   outgoingLight=mix(skirt,core,upper)+min(outgoingLight*vec3(.043,.13,.17),vec3(.115));
  `;
  if(type==='head')return String.raw`
   float plate=bars(panelP.x*77.+panelP.y*24.,.372);
   float blink=chassisLight.z>1.5?1.:max(0.,-sign(panelP.x)*chassisLight.z);
   float band=smoothstep(.61,.744,abs(panelP.x));
   outgoingLight=mix(outgoingLight,vec3(.818,.887,.96)*(.253+plate*.17+chassisLight.x*(1.47+plate*.89)),.74);
   outgoingLight=mix(outgoingLight,vec3(2.32,.417,.012),band*blink);
  `;
  if(type==='rubber')return String.raw`
   vec3 p=panelP;
   float radial=length(p.yz);
   float t=atan(p.y,p.z)*.159154943;
   float wall=1.-smoothstep(.911,.974,radial);
   float face=abs(p.x);
   float cut=bars(p.x*7.5+.5,.083)*step(face,.213);
   float siping=bars(t*67.-face*2.74-.17*step(.137,face),.072);
   float tread=1.-.58*max(siping,cut);
   float rib=bars(radial*12.6,.074);
   float stripe=bars(t*117.+radial*4.,.217);
   float detail=1.+.164*rib+.213*stripe*smoothstep(.777,.813,radial);
   detail+=.213*stroke(radial-.755,.008)-.26*stroke(radial-.792,.006);
   detail+=.26*stroke(radial-.91,.01);
   outgoingLight=(outgoingLight+vec3(.008,.008,.009)*skyMix)*mix(tread,detail,wall);
  `;
  if(type==='disc'||type==='rim')return String.raw`
   float angle=atan(panelP.y,panelP.z);
   float grain=bars(length(panelP.yz)*61.,.26);
   float rings=.812+.251*grain+.087*cos(angle*5.);
   outgoingLight*=rings;
  `;
  if(type==='window')return String.raw`
   float back=1.-smoothstep(-1.08,-.845,panelP.z);
   float h=bars(panelP.y*25.,.022);
   float layer=back*(1.-finishView);
   diffuseColor.a=clamp(diffuseColor.a+.037*layer+h*.19*layer,0.,.94);
   outgoingLight=mix(outgoingLight,vec3(.152,.062,.013)*skyMix,h*.65*layer);
  `;
  return String.raw`
   vec3 p=panelP;
   float apron=smoothstep(.16,.7,p.y);
   float fall=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   float fres=pow(1.-fall,3.4);
   vec3 N=inverseTransformDirection(normal,viewMatrix);
   vec3 R=reflect(-inverseTransformDirection(normalize(vViewPosition),viewMatrix),N);
   float horizon=smoothstep(-.08,.13,R.y);
   vec3 edge=mix(vec3(.073,.082,.094),vec3(.438,.577,.68),horizon);
   vec3 film=edge*skyMix*vec3(1.,.986,.962)*(.047+.193*fres);
   float crease=pow(max(1.-abs(R.y)*9.,0.),3.);
   outgoingLight=outgoingLight*(.746+.249*apron)+film*apron+vec3(.043,.05,.053)*crease*skyMix;
   float grit=bars(p.y*259.+p.z*124.5,.307);
   outgoingLight*=1.+grit*.013-.008;
  `
 }
 step(car,opts){
  this.local.value.copy(this.car.body.matrixWorld).invert();
  this.probe.update(car,opts,this.car.bodyY);
  const active=!!opts.driving;
  const brake=active&&(car.brake>.142||Math.abs(car.v)<.063);
  const indicator=active?Journey.pulse||0:0;
  this.cabin.value=opts.inside?1:0;
  this.tint.value=lights==='night'?.214:winter?.73:lights==='gold'?.742:1;
  this.state.value.set(active&&opts.lamps?1:0,brake?1:0,indicator,active&&car.gear<0?1:0)
 }
}

// One conforming sheet per vehicle for the trim, badges, parking sensors and diffuser.
// All distances below are local metres, taken from cross sections of each GLB model.
Coachwork.prototype.trim=function(){
 const sport=this.code===2,utility=this.code===1;
 const U=64,VV=52,bottom=.31,top=1.235,width=1.82;
 const table=utility?[[.31,2.135],[.39,2.306],[.49,2.324],[.59,2.325],[.69,2.323],[.81,2.316],[.93,2.301],[.97,2.298],[1.05,2.283],[1.15,2.258],[1.235,2.233]]:
  sport?[[.31,2.242],[.39,2.272],[.43,2.245],[.63,2.245],[.69,2.269],[.77,2.272],[.83,2.267],[.89,2.255],[.93,2.233],[.95,2.143],[1.04,1.13],[1.235,1.1]]:
  [[.31,2.356],[.39,2.415],[.43,2.422],[.51,2.425],[.63,2.425],[.73,2.424],[.83,2.42],[.93,2.414],[1.03,2.403],[1.052,2.401],[1.121,1.627],[1.235,1.212]];
 const depth=(x,y)=>{
  let dist=table[0][1];
  for(let i=1;i<table.length;i++){
   const [a,u]=table[i-1],[b,v]=table[i];
   if(y>=a&&y<=b+.0001){dist=lerp(u,v,(y-a)/(b-a));break}
  }
  const t=Math.abs(x);
  const edge=sport?lerp(.025,.048,smoothstep(.5,.79,y)):utility?.033:.064;
  return -(dist+.0065-t**1.4*edge)
 };
 function smoothstep(a,b,x){let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
 const vertices=[],uv=[],indices=[];
 for(let j=0;j<=VV;j++){
  const y=lerp(bottom,top,j/VV);
  for(let i=0;i<=U;i++){
   const x=width*(.5-i/U);
   vertices.push(x,y,depth(x,y));uv.push(i/U,j/VV);
   const n=vertices.length/3-1;
   if(i&&j)indices.push(n-U-2,n-U-1,n,n-U-2,n,n-1)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
 const ctx=canvas(1536,780);
 ctx.setTransform(1536/width,0,0,780/(top-bottom),768,780*top/(top-bottom));
 const printer=ctx=>{
 const panel=(x,y,w,h,c,r=0)=>{
  ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x-w*.5,-y-h*.5,w,h,r);ctx.fill()
 };
 const circle=(x,y,r,c)=>{
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,-y,r,0,tau);ctx.fill()
 };
 const chrome=(y,h)=>{
  const grad=ctx.createLinearGradient(0,-y-h*.5,0,-y+h*.5);
  for(let [k,c] of [[0,'#375062'],[.1,'#8da4ba'],[.314,'#f1f7fa'],[.493,'#f9fffc'],[.61,'#5d6875'],[.813,'#9eabba'],[1,'#37404b']])grad.addColorStop(k,c);
  return grad
 };
 const badge=(word,x,y,w,h,dark=false)=>{
  ctx.fillStyle=dark?'#1a2b36':chrome(0,67);
  const spacing=w/word.length;
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 900 78px Arial, sans-serif';
  ctx.save();ctx.translate(x,-y);
  for(let k=0;k<word.length;k++){
   ctx.save();ctx.translate((k-(word.length-1)/2)*spacing,0);ctx.scale(h/60,h/60);
   ctx.fillText(word[k],0,0,spacing*.91*60/h);ctx.restore()
  }
  ctx.restore()
 };
 const mark=(x,y,size)=>{
  ctx.save();ctx.translate(x,-y);ctx.scale(size,size);
  for(let side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   ctx.fillStyle=chrome(0,.46);ctx.beginPath();
   for(let [a,b] of [[.019,.24],[.5,-.186],[.426,-.226],[.022,.041]])ctx.lineTo(a,b);
   ctx.fill();ctx.beginPath();
   for(let [a,b] of [[.026,-.034],[.321,-.191],[.222,-.225],[.02,-.157]])ctx.lineTo(a,b);
   ctx.fill();ctx.restore()
  }
  ctx.restore()
 };
 const inset=(x,y,w,h,r=.004)=>{
  panel(x,y,w+.005,h+.005,'#050a11',r+.004);
  panel(x,y,w,h,'#212933',r);
  panel(x,y+h*.31,w*.938,h*.062,'#818e9a',r*.5)
 };
 return {circle,inset,panel,badge,chrome,mark}
 };
 const {circle,inset,panel,badge,chrome,mark}=printer(ctx);
 if(sport){
  inset(0,.796,.581,.063,.017);
  badge('FLIGHT',0,.794,.315,.028);
  mark(0,.875,.143);
  inset(0,.703,.463,.061,.014);badge('GT  R',0,.702,.189,.022);
  for(let s of [-1,1]){
   panel(.164*s,.7,.078,.014,'#a11f1a',.002);
   inset(.523*s,.527,.497,.196,.019);
   for(let y=0;y<11;y++)for(let x=0;x<21;x++){
    const u=.299+x*.022+(y%2)*.011,v=.437+y*.017;
    circle(u*s,v,.0096,'#0b1016');circle(u*s,v,.0078,'#02070a')
   }
  }
 }else{
  const y=utility?1.085:.949;
  inset(0,y,utility?1.036:1.042,.086,.009);
  panel(0,y+.029,1.033,.012,chrome(y+.029,.012),.005);
  panel(0,y-.028,1.003,.011,'#651216',.004);
  for(const sign of [-1,1]){
   for(let j=0;j<19;j++){
    const x=(.223+j*.0148)*sign;
    panel(x,y-.003,.011,.015,'#64141a',.002)
   }
  }
  badge('FLIGHT',0,y-.001,.326,.035);
  mark(0,utility?1.16:1.017,.138);
  const handle=utility?.881:.793;
  if(utility){
   inset(0,.879,.529,.114,.019);panel(0,.906,.38,.014,chrome(.906,.014),.006);
   panel(0,.88,.246,.021,'#10191f',.007)
  }else{
   inset(0,.737,.278,.027,.012);
   panel(0,.746,.194,.006,chrome(.746,.006),.002)
  }
  circle(0,utility?.861:.74,.011,'#020709');circle(.002,utility?.862:.741,.005,'#4c6c80');
  badge(utility?'AWD':'2.0 T',.403,handle,.136,.023,utility);
  badge(utility?'X 7':'F 6',-.398,handle,.122,.023,utility);
  const bar=utility?.566:.478;
  for(let s of [-1,1]){
   for(let a of [.343,.631]){
    circle(s*a,bar,.0145,'#1b272f');
    circle(s*a,bar,.0119,'#93a0a974');circle(s*a,bar,.0093,'#27394299')
   }
  }
  if(utility){
   inset(0,.484,1.407,.072,.036);
   panel(0,.481,1.36,.018,chrome(.481,.018),.009);
   for(let s of [-1,1])inset(s*.644,.417,.243,.066,.025)
  }else panel(0,.428,1.328,.012,chrome(.428,.012),.006)
 }
 const map=texture(ctx);map.anisotropy=4;
 const m=new T.MeshStandardMaterial({map,roughness:.283,metalness:.321,alphaTest:.32,emissive:0x5b646e,emissiveMap:map,
  envMapIntensity:.56,polygonOffset:true,polygonOffsetFactor:-.8,polygonOffsetUnits:-1.6});
 const o=new T.Mesh(g,m);o.name='Flight series · rear valance';this.car.body.add(o);this.owned.push(g,m,map);this.nose(printer)
};

// A shallow, curved grille laid on the measured section of each nose. Keep the
// clear turn signal, projector and low-beam surfaces of the GLB unobstructed.
Coachwork.prototype.nose=function(printer){
 const gt=this.code===2,suv=this.code===1;
 const w=gt?.96:1.451,b=gt?.222:suv?.335:.35,t=gt?.482:suv?.964:.795;
 const table=suv?[[.33,2.284],[.37,2.302],[.43,2.315],[.47,2.325],[.49,2.333],[.59,2.333],[.612,2.327],[.73,2.326],[.83,2.323],[.89,2.32],[.921,2.318],[.964,2.304]]:
  gt?[[.222,2.256],[.25,2.251],[.27,2.279],[.338,2.255],[.351,2.27],[.4,2.261],[.428,2.25],[.447,2.237],[.471,2.215],[.482,2.205]]:
  [[.35,2.382],[.386,2.416],[.411,2.423],[.528,2.42],[.586,2.405],[.616,2.424],[.669,2.422],[.686,2.406],[.722,2.397],[.76,2.393],[.78,2.388],[.795,2.37]];
 const c=canvas(1280,Math.round(1280*(t-b)/w));
 c.setTransform(1280/w,0,0,c.canvas.height/(t-b),640,c.canvas.height*t/(t-b));
 const {circle,inset,panel,badge,chrome,mark}=printer(c);
 const intake=(x,y,width,h,corner,sport=false)=>{
  panel(x,y,width+.012,h+.012,'#1d2631',corner+.006);
  panel(x,y,width+.005,h+.005,chrome(y,h),corner+.004);
  panel(x,y,width,h,'#03070a',corner);
  c.save();
  c.beginPath();c.roundRect(x-width*.5,-y-h*.5,width,h,corner);c.clip();
  const pitch=sport?.019:.029;
  for(let j=0;j<h/pitch+1;j++){
   const v=y-h*.5+j*pitch;
   for(let i=0;i<width/pitch+1;i++){
    const u=x-width*.5+i*pitch+(j%2)*pitch*.5;
    circle(u,v,pitch*.489,'#27313b');circle(u,v+.0016,pitch*.417,'#090e13')
   }
  }
  c.restore()
 };
 if(suv){
  intake(0,.754,.766,.276,.061);
  for(let i=-7;i<=7;i++){
   const q=i*.046,a=i===7||i===-7?.212:.248;
   panel(q,.753,.019,a,'#10171d',.008);
   panel(q-.005,.753,.008,a,chrome(.753,.31),.002)
  }
  for(const side of [-1,1]){
   intake(side*.562,.421,.228,.094,.031);
   panel(side*.562,.425,.155,.022,chrome(.425,.033),.011);
   panel(side*.562,.421,.123,.011,'#b6d4de',.0055)
  }
  inset(0,.753,.204,.107,.046);mark(0,.753,.175);
  panel(0,.905,.837,.015,chrome(.905,.016),.006);
  panel(0,.591,.768,.007,chrome(.591,.007),.003)
 }else if(gt){
  intake(0,.295,.668,.089,.011,true);
  panel(0,.273,.022,.081,'#29303a',.004);
  mark(0,.421,.108);
  for(let s of [-1,1])circle(s*.41,.383,.012,'#222b31')
 }else{
  intake(0,.729,.662,.073,.034,true);
  mark(0,.728,.116);
  panel(0,.762,.616,.007,chrome(.762,.01),.003);
  intake(0,.492,.952,.201,.045);
  for(let j=-2;j<=2;j++){
   const y=.493+j*.036;
   panel(0,y,.925,.014,'#19232e',.006);
   panel(0,y+.003,.921,.004,'#667785',.003)
  }
 }
 if(!gt){
  const y=suv?.492:.47;
  inset(0,y,.489,.152,.007);
  panel(0,y+.075,.482,.006,chrome(y+.075,.009),.002);
  for(let s of [-1,1])for(let u of [.349,.647]){
   const v=suv?.541:.646;
   circle(u*s,v,.0146,'#464e50');circle(u*s,v,.0101,'#0e1820')
  }
 }
 const n=56,r=56,v=[],uv=[],index=[];
 for(let i=0;i<=r;i++){
  const y=lerp(b,t,i/r);
  let j=1;while(j<table.length-1&&y>table[j][0])j++;
  const [p,q]=table[j-1],[a,d]=table[j];
  const depth=lerp(q,d,(y-p)/(a-p));
  for(let k=0;k<=n;k++){
   const x=w*(k/n-.5);
   const z=depth-(suv?.118:gt?.126:.178)*Math.pow(Math.abs(x),1.783);
   v.push(x,y,z);uv.push(k/n,i/r);
   const e=v.length/3-1;
   if(i&&k)index.push(e-n-2,e-n-1,e,e-n-2,e,e-1)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();
 const map=texture(c);
 const mat=new T.MeshStandardMaterial({map,roughness:.295,metalness:.362,alphaTest:.34,emissiveMap:map,
  emissive:0x555967,polygonOffset:true,polygonOffsetFactor:-.7,polygonOffsetUnits:-1.2});
 const o=new T.Mesh(g,mat);o.name='Flight series · front intake';
 this.car.body.add(o);this.owned.push(g,map,mat)
};
