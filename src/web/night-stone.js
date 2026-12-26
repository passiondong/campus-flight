'use strict';
// A small number of analytic beams model grazing uplight and canopy spill.
// Work in the local coordinates of the building to preserve the profile on
// the actual columns and stair treads. No per-fixture shadow maps.
const NightStone=(()=>{
 const mark={value:new T.Vector3(10000,0,10000)},axes={value:new T.Vector2(1,0)},streets={value:null},utown={value:0};
 const residential={value:Array.from({length:5},()=>new T.Vector4())};
 function setup(){
  if(D.k==='nus')westProfiles.forEach(([id,a,box],j)=>{
   const b=D.b.find(p=>p.id===id);
   if(!b)return;
   const [x,z,X,Z]=box,c=Math.cos(a),d=Math.sin(a),u=(x+X)*.5,v=(z+Z)*.5;
   residential.value[j].set(b.x+c*u-d*v,b.y,b.z+d*u,.5*Math.hypot(x-X,z-Z)+.5)
  });
  const s=D.k==='seu'&&Venues.library?.site;
  if(s){mark.value.set(s.x,s.base,s.z);axes.value.set(s.c,s.s)}
  else mark.value.set(10000,0,10000);
  utown.value=D.k==='nus'?1:0;streets.value=lampAtlas
 }
 function uniforms(u){Object.assign(u,{residenceCrown:residential,libraryOrigin:mark,libraryAxes:axes,walkLamps:streets,litTerrace:utown})}
 const functions=String.raw`
  uniform sampler2D walkLamps;
  uniform float litTerrace;
  uniform vec4 residenceCrown[5];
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
     float web=abs(mod(x-7.54+3.86,7.72)-3.86)-.866;
     float col=deflect(web,.332+min(1.86,.122*baseRise));
     float onCol=smoothstep(6.2,7.85,x)*(1.-smoothstep(54.8,56.,x))*deflect(z-50.01,1.776);
     warm+=col*(.58+.82*exp(-baseRise*.223))*onCol*step(5.72,p.y);
     warm+=deflect(p.y-27.68,1.79)*deflect(z-50.,3.04)*.451;
     warm+=deflect(p.y-29.08,.912)*deflect(z-51.92,2.39)*.738;
     warm+=deflect(z-50.16,.67)*deflect(p.y-5.53,.58)*.64;
     // Stone towers bookend the two colonnades.
     if(x>55.67 && z<50.184){
      float pillar=deflect(mod(x-61.49+1.55,3.1)-1.55,.44+max(26.-p.y,0.)*.063);
      warm+=pillar*deflect(p.y-23.3,18.)*.578;
      warm+=deflect(p.y-30.47,1.75)*.926;
     }
     if(x<21.){
      float lip=deflect(p.y-14.12,1.1)*deflect(z-55.4,.687);
      warm+=lip*.969;
      float front=deflect(z-54.09,1.61)*deflect(p.y-9.59,5.42);
      warm+=front*.629;
      cool+=deflect(z-50.23,4.26)*deflect(p.y-12.1,3.4)*.693;
      float landing=deflect(z-51.77,7.59)*deflect(p.y-4.69,1.48);
      warm+=landing*(.43+.247*deflect(mod(x+1.5,3.)-1.5,1.5));
      if(p.z>0. && z>56.3 && p.y<5.2){
       float stair=deflect(z-62.,8.25);
       float rails=.916*deflect(x-19.8,4.22);
       float tread=deflect(mod(z-57.+.842,1.68)-.842,.934);
       warm+=stair*(.123+.562*rails*(.615+.386*tread));
      }
     }
    }
    light+=warm*vec3(1.,.566,.261)+cool*vec3(.989,.932,.818);
   }
   if(litTerrace>.5 && abs(place.x+86.)<61. && abs(place.z+77.)<57.){
    vec2 r=place.xz+vec2(76.,51.2);
    float x=dot(r,vec2(.90603,-.42322)),z=dot(r,vec2(.42322,.90603)),y=place.y-25.02;
    float bay=abs(mod(x+11.35,5.17)-2.585);
    float room=(1.-smoothstep(15.8,17.2,abs(x+11.35)))*(1.-smoothstep(12.1,14.,abs(z+19.4)));
    float shed=room*(deflect(y-.9,3.2)*(.16+.82*deflect(bay,1.16))+.18*deflect(y+4.36,2.84));
    float lamp=deflect(bay,.16)*deflect(y-1.78,.14)*room*7.5;
    float stair=deflect(x+11.35,8.2)*deflect(z+34.,5.1)*deflect(y+6.,5.6)*.42;
    stair+=deflect(x+11.35,7.3)*deflect(z,7.1)*deflect(y+1.8,4.9)*.53;
    float base=deflect(x-18.,6.3)*deflect(z+58.,2.)*deflect(y+14.,2.4);
    light+=vec3(.987,.71,.44)*(lamp+shed+stair+base*.665);
   }
   if(litTerrace>.5 && abs(place.x+276.)<54. && abs(place.z+830.)<37.){
    vec2 a=place.xz+vec2(261.4,832.7);
    vec2 b=place.xz+vec2(294.23,837.47);
    vec2 g=vec2(dot(a,vec2(.98921,-.14647)),dot(a,vec2(.14647,.98921)));
    vec2 f=vec2(dot(b,vec2(.98124,.19279)),dot(b,vec2(-.19279,.98124)));
    float y=place.y+10.11;
    float porch=length(max(abs(g-vec2(-1.87,10.25))-vec2(15.5,5.96),vec2(0.)));
    float cafe=(1.-smoothstep(1.5,3.88,porch))*(.46*deflect(y-1.1,4.6)+1.12*deflect(y-3.74,.94));
    float theatre=(1.-smoothstep(11.46,15.97,max(abs(g.x),abs(g.y)*.89)));
    float band=theatre*(deflect(y-19.87,.96)*1.22+deflect(y-6.48,1.87)*.74);
    float arc=length(max(abs(f)-vec2(15.,6.7),vec2(.0)));
    float ledge=(1.-smoothstep(6.21,7.06,arc))*(1.07*deflect(y-8.22,1.3)+.71*deflect(y-13.67,1.2));
    ledge+=.49*deflect(f.y-8.,9.42)*deflect(y-6.61,2.9)*deflect(f.x,22.);
    light+=vec3(.97,.714,.417)*(cafe+band+ledge)+vec3(.78,.837,.97)*.21*deflect(g.y-14.,15.)*deflect(y,3.61);
   }
   if(litTerrace>.5 && place.y>25. && abs(place.x+380.)<63. && abs(place.z+980.)<178.){
    for(int i=0;i<5;i++){
     vec4 profile=residenceCrown[i];
     vec3 local=place-profile.xyz;
     float crown=1.-smoothstep(profile.w,profile.w+1.42,length(local.xz));
     float uplight=deflect(local.y+.43,4.24);
     float column=.63+.47*pow(abs(cos((local.x+local.z)*.785)),4.);
     light+=vec3(1.77,1.02,.39)*crown*uplight*column;
    }
   }
   return light*(base*.712+.018);
  }
 `;
 return {setup,uniforms,functions}
})();
