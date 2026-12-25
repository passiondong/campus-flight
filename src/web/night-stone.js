'use strict';
// A small number of analytic beams model grazing uplight and canopy spill.
// Work in the local coordinates of the building to preserve the profile on
// the actual columns and stair treads. No per-fixture shadow maps.
const NightStone=(()=>{
 const mark={value:new T.Vector3(10000,0,10000)},axes={value:new T.Vector2(1,0)},streets={value:null};
 function setup(){
  const s=D.k==='seu'&&Venues.library?.site;
  if(s){mark.value.set(s.x,s.base,s.z);axes.value.set(s.c,s.s)}
  else mark.value.set(10000,0,10000);
  streets.value=lampAtlas
 }
 function uniforms(u){Object.assign(u,{libraryOrigin:mark,libraryAxes:axes,walkLamps:streets})}
 const functions=String.raw`
  uniform sampler2D walkLamps;
  uniform vec3 libraryOrigin;
  uniform vec2 libraryAxes;
  float deflect(float a,float b){return 1.-smoothstep(.0,b,abs(a));}
  vec3 nightWash(vec3 place,vec3 n,vec3 base,vec4 land){
   float level=place.y+64.-land.r*255.;
   float low=(1.-smoothstep(3.1,9.1,level));
   vec3 light=vec3(0.);
   if(low>.0){
    float reach=texture2D(walkLamps,place.xz/(2.*campusRadius)+.5).r;
    light+=reach*vec3(.52,.352,.204)*low*(.63+.37*n.y);
   }
   vec3 p=place-libraryOrigin;
   if(abs(p.x)<84. && abs(p.z)<80. && p.y<33.){
    float x=abs(dot(p.xz,libraryAxes));
    float z=abs(dot(p.xz,vec2(-libraryAxes.y,libraryAxes.x)));
    float warm=0.,cool=.0;
    if(z>46.35 && x<69.2){
     // Elliptical beams anchored on each base widening toward the cornice.
     float baseRise=max(p.y-5.85,0.);
     float web=mod(x+2.,4.)-2.;
     float col=deflect(web,.332+min(1.86,.122*baseRise));
     float onCol=smoothstep(6.2,7.85,x)*(1.-smoothstep(52.7,55.,x))*deflect(z-50.01,1.776);
     warm+=col*(.58+.82*exp(-baseRise*.223))*onCol*step(5.72,p.y);
     warm+=deflect(p.y-27.68,1.79)*deflect(z-50.,3.04)*.451;
     warm+=deflect(p.y-29.08,.912)*deflect(z-52.1,2.39)*.738;
     warm+=deflect(z-50.16,.67)*deflect(p.y-5.53,.58)*.64;
     // Stone towers bookend the two colonnades.
     if(x>55.67 && z<50.184){
      float pillar=deflect(mod(x-62.+1.55,3.1)-1.55,.44+max(26.-p.y,0.)*.063);
      warm+=pillar*deflect(p.y-23.3,18.)*.578;
      warm+=deflect(p.y-30.47,1.75)*.926;
     }
     if(x<21.){
      float lip=deflect(p.y-11.315,.956)*deflect(z-54.724,.687);
      warm+=lip*.969;
      float front=deflect(z-53.96,1.31)*deflect(p.y-7.65,3.98);
      warm+=front*.629;
      cool+=deflect(z-50.23,4.26)*deflect(p.y-9.699,3.4)*.693;
      float landing=deflect(z-51.77,7.59)*deflect(p.y-4.69,1.48);
      warm+=landing*(.43+.247*deflect(mod(x+1.5,3.)-1.5,1.5));
      if(p.z>0. && z>56.3 && p.y<5.2){
       float stair=deflect(z-62.,8.25);
       float rails=.971*deflect(x-6.,2.37)+.916*deflect(x-19.8,4.22);
       float tread=deflect(mod(z-57.+.842,1.68)-.842,.934);
       warm+=stair*(.123+.562*rails*(.615+.386*tread));
      }
     }
    }
    light+=warm*vec3(1.,.566,.261)+cool*vec3(.989,.932,.818);
   }
   return light*(base*.712+.018);
  }
 `;
 return {setup,uniforms,functions}
})();
