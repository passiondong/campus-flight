'use strict';
// Jiulonghu indoor pool. The public floor plan and the university's 50 x 25 m
// specification anchor the scene. Visitor paths and activities are game design.
class AquaticHall extends RoomKit{
 constructor(s){
  super(s,'九龙湖游泳馆',166);
  this.info={kind:'pool'};this.floors=[.42,4.89];
  for(const ctx of this.shades)ctx.setTransform(5,0,0,10,256,512);
  this.contains=p=>Math.abs(p.x)<43.05&&Math.abs(p.z)<19.84&&p.y>-.8&&p.y<10.77;
  this.clock=0;this.signTime=-10;
  this.axis=new V(s.x,s.base,s.z);
  this.waterY=s.base+.353
 }
 grain(key){
  if(key!=='floor')return super.grain(key);
  return [
   'vec2 uvTile=roomPos.xz*3.2;',
   'vec2 seam=abs(fract(uvTile+.5)-.5);',
   'vec2 aa=fwidth(uvTile)+.00001;',
   'vec2 lines=1.-smoothstep(aa*.24,aa*.87+.006,seam);',
   'vec3 grain=texture2D(roomSurface,roomPos.xz*.16).rgb;',
   'diffuseColor.rgb*=clamp(vec3(.814)+grain*.77,.84,1.08)*(1.-max(lines.x,lines.y)*.24);'
  ].join('\n')
 }
 illuminate(key){
  return [
   'float upper=step(4.73,roomPos.y);',
   'vec2 planUV=vec2(.5+roomPos.x/102.4,.5-roomPos.z/102.4);',
   'float aoFloor=mix(texture2D(shadeLow,planUV).r,texture2D(shadeHigh,planUV).r,upper);',
   'float f=clamp(roomPos.y-mix(.42,4.89,upper),0.,3.);',
   'float soft=mix(aoFloor,1.,smoothstep(-.03,.88,f));',
   'float rim=smoothstep(11.,20.,abs(roomPos.z));',
   'float east=smoothstep(30.,43.,roomPos.x);',
   'float wing=1.-smoothstep(-19.,-16.,roomPos.x);',
   'float level=.77+.13*rim+.1*east+.076*cos(roomPos.x*1.022);',
   'vec3 skylight=mix(vec3(.98,1.04,1.13),vec3(1.26,.95,.72),insideGold);',
   'vec3 lamps=mix(vec3(.83,.96,1.16),vec3(1.17,1.,.82),wing);',
   'vec3 wash=mix(skylight,lamps,.21+.72*insideNight);',
   'float indirect=.385+.426*insideNight+.06*wing;',
   'outgoingLight=(outgoingLight*(.55+.11*rim)+diffuseColor.rgb*wash*level*indirect)*soft;',
   key==='floor'?'outgoingLight+=vec3(.039,.049,.064)*rim*level*soft;':''
  ].join('\n')
 }
 surface(key){
  const m=super.surface(key);
  if(key==='floor')m.roughness=.285;
  if(!['glass','lamp'].includes(key))m.customProgramCacheKey=()=> 'pool-zone-'+key;
  return m
 }
 shell(tiles,soffit){
  const s=this.site,base=this.axis;
  const setup=roof=>{
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:roof?.73:.84,envMapIntensity:.185,side:T.DoubleSide});
   m.customProgramCacheKey=()=> roof?'terracotta-arch-v2':'concrete-arch-v2';
   m.name=roof?'Terracotta · 红陶板':'Fair-faced vaults · 清水混凝土';
   m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,{origin:{value:base},axis:{value:new T.Vector2(s.c,s.s)},
     concrete:this.maps.render,poolNight:Venues.night,poolGold:Venues.gold,icy:snowAmount,live:phase});
    sh.vertexShader='varying vec3 hallPos;uniform vec3 origin;uniform vec2 axis;\n'+sh.vertexShader.replace('#include <begin_vertex>',[
     '#include <begin_vertex>',
     'hallPos=position-origin;hallPos.xz=mat2(axis.x,-axis.y,axis.y,axis.x)*hallPos.xz;'
    ].join('\n'));
    sh.fragmentShader=String.raw`
     varying vec3 hallPos;
     uniform sampler2D concrete;
     uniform float live,poolNight,poolGold,icy;
     float valueByCell(vec2 c){vec3 p=fract(vec3(c.xyx)*vec3(.1047,.163,.0957));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
     float seamAt(vec2 t,float r){
      vec2 aa=fwidth(t)+.0001;
      vec2 edge=abs(fract(t+.5)-.5);
      vec2 m=(1.-smoothstep(aa*.151,r+aa*.847,edge))*(1.-smoothstep(.16,.58,aa));
      return max(m.x,m.y);
     }
    `+sh.fragmentShader;
    const common=[
     'vec3 p=hallPos;',
     'float dx=mod(p.x+6.15,12.3)-6.15;',
     'float longitudinal=max(step(abs(p.z)/20.,abs(dx)/6.15),step(43.05,abs(p.x)));',
     'float chord=atan(dx/6.15,max(.01,p.y-.23)/10.57);',
     'float span=atan(p.z/20.,max(.01,p.y-.23)/10.57);',
     'vec2 metre=mix(vec2(chord*8.07,p.z),vec2(p.x,span*15.5),longitudinal);',
     'vec3 grit=texture2D(concrete,metre*.156).rgb;'
    ].join('\n');
    const map=roof?[
     'vec2 block=metre*vec2(2.51,4.74);block.x+=.5*mod(floor(block.y),2.);',
     'float grout=seamAt(block,.016);',
     'float tileRandom=valueByCell(floor(block))-.5;',
     'float farRoof=smoothstep(55.,360.,length(vViewPosition));',
     'vec3 clay=diffuseColor.rgb*(.961+(1.-farRoof)*.26*tileRandom)*(1.-grout*.43)*(.798+.67*grit.g);',
     'diffuseColor.rgb=mix(clay,vec3(.82,.9,.97),icy*smoothstep(.0,.65,p.y*.073-.094+grit.r*.52));'
    ]:[
     'vec2 form=metre*vec2(.842,.417);',
     'float panel=seamAt(form,.0029);',
     'vec2 screw=abs(fract(metre*vec2(1.684,.834))-.5)*vec2(.595,1.2);',
     'float stud=1.-smoothstep(.008,.019+fwidth(metre.y)*.48,length(screw));',
     'float shutter=.98+.048*valueByCell(floor(form));',
     'vec3 sheet=texture2D(concrete,metre*vec2(.68,.24)).rgb;',
     'diffuseColor.rgb*=vec3(.58,.62,.67)*(.597+.83*grit.rgb+.48*sheet.r)*shutter*(1.-panel*.163-.52*stud);'
    ];
    sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+common+'\n'+map.join('\n'));
    if(!roof)sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',[
     'float wall=abs(p.z);',
     'float outside=smoothstep(19.62,20.55,wall)+smoothstep(43.,44.,abs(p.x));',
     'float poolSide=smoothstep(-20.,-17.,p.x);',
     'float lampX=abs(dx);',
     'float washA=exp(-.052*(wall-17.9)*(wall-17.9)-.056*lampX*lampX);',
     'float washB=exp(-.036*(wall-15.4)*(wall-15.4)-.39*(lampX-3.17)*(lampX-3.17));',
     'float soft=.572+.127*smoothstep(1.,10.,p.y)-.113*longitudinal-.08*smoothstep(3.,5.99,abs(dx));',
     'vec3 caustic=vec3(.002,.018,.027)*(1.+.56*sin(live*1.82+p.x*2.45)*cos(p.z*1.24+live*.67))*poolSide;',
     'vec3 hue=mix(vec3(.879,.96,1.06),vec3(1.06,.91,.77),poolGold);',
     'float bounced=(washA*.76+washB*.69)*(.27+.92*poolNight);',
     'vec3 concreteLight=(hue*soft+vec3(.89,.95,1.08)*bounced)*diffuseColor.rgb+caustic;',
     'outgoingLight=mix(concreteLight+.164*outgoingLight,outgoingLight,clamp(outside,0.,1.));',
     // A narrow wash under the concrete reveals implies the interior
    // spill without adding a point light per bay.
    'float shellReveal=smoothstep(18.88,19.88,wall)*(1.-smoothstep(21.21,23.12,wall));',
    'outgoingLight*=1.-.26*shellReveal*(1.-poolNight);',
    'outgoingLight+=vec3(.068,.087,.108)*poolNight*shellReveal*(.68+.32*poolSide);',
    '#include <opaque_fragment>'
    ].join('\n'))
   };
   return m
  };
  const roof=tiles.build(setup(true),true,true);
  roof.name='九龙湖游泳馆 · 陶瓦拱顶';
  const inner=soffit.build(setup(false),false,false);inner.name='九龙湖游泳馆 · 拱腹'
 }
 deck(x,z,w,d,y=.42,t=.35,c=0xc4c9cb){
  this.part('floor',x,y-t*.5,z,w,t,d,c);
  this.hit(x,y-t,z,w,t,d,true)
 }
 wall(x,z,w,d,y,h,c=0xd9dada){
  this.box(x,y+h*.5,z,w,h,d,c);
  this.hit(x,y,z,w,h,d);
  this.shade(x,y,z,w+.05,d+.05,.48,.59)
 }
 metal(x,y,z,w,h,d,c=0x839297,turn=0,tilt=0,bank=0){this.part('metal',x,y,z,w,h,d,c,turn,tilt,bank)}
 complete(){
  window.Aquatics?.register(this);this.finish();
  this.update=(dt,p,inside)=>{this.clock+=dt;window.Aquatics?.frame(this,dt,p,inside)};
  this.beforeRemove=()=>window.Aquatics?.reset()
 }
}
