'use strict';
// A small number of analytic beams model grazing uplight and canopy spill.
// Work in the local coordinates of the building to preserve the profile on
// the actual columns and stair treads. No per-fixture shadow maps.
const NightStone=(()=>{
 const mark={value:new T.Vector3(10000,0,10000)},axes={value:new T.Vector2(1,0)},streets={value:null};
 const residential={value:Array.from({length:5},()=>new T.Vector4())};
 function setup(){
  for(const v of residential.value)v.set(0,0,0,0);
  if(D.k==='nus')westProfiles.forEach(([id,a,box],j)=>{
   const b=D.b.find(p=>p.id===id);
   if(!b)return;
   const [x,z,X,Z]=box,c=Math.cos(a),d=Math.sin(a),u=(x+X)*.5,v=(z+Z)*.5;
   residential.value[j].set(b.x+c*u-d*v,b.y,b.z+d*u,.5*Math.hypot(x-X,z-Z)+.5)
  });
  const s=D.k==='seu'&&Venues.library?.site;
  if(s){mark.value.set(s.x,s.base,s.z);axes.value.set(s.c,s.s)}
  else mark.value.set(10000,0,10000);
  streets.value=lampAtlas
 }
 function uniforms(u){Object.assign(u,{residenceCrown:residential,libraryOrigin:mark,libraryAxes:axes,walkLamps:streets})}
 // All campuses share lamplight. Only the current map's architectural lights
 // belong in the fragment program, including its reflected and instanced variants.
 const fixtures={
  xdu:String.raw`
   {
    vec2 p=place.xz-vec2(136.2,-169.8);
    float x=dot(p,vec2(.88653,.46267)),z=dot(p,vec2(-.46267,.88653)),y=place.y-.93;
    if(abs(x)<71.&&abs(z+12.)<63.){
     float tower=deflect(x+13.29,7.88)*deflect(z+11.09,9.8);
     float ribs=.068+.118*deflect(mod(y-1.73,4.919)-2.46,.816);
     light+=vec3(.84,.928,1.)*tower*ribs;
     float arch=deflect(x,24.)*deflect(z,24.)*deflect(y-8.23,10.78);
     float wall=deflect(abs(x+2.5)-21.45,12.)*deflect(z+35.95,3.98)*deflect(y-5.,6.5);
     float stair=deflect(y-4.72,6.31)*deflect(x,16.17)*deflect(z+39.,13.48);
     light+=vec3(.929,.728,.468)*(.423*arch+.31*wall+.217*stair);
    }
    if(abs(x-487.)<30.&&abs(z-73.71)<30.){
     float silk=deflect(length(vec2(x-487.,z-73.71))-25.13,1.81)*deflect(y-2.94,5.46);
     light+=vec3(.973,.76,.52)*(silk*.526+.27*deflect(x-488.,6.82)*deflect(z-73.71,5.7));
    }
    if(abs(place.x-195.)<55.&&abs(place.z-95.)<49.){
     float a=abs(z-208.388),spot=deflect(mod(x-173.263,3.61)-1.805,1.49);
     light+=vec3(.634,.786,.98)*(.176+.721*spot)*deflect(abs(x-175.068),13.7)*deflect(a,6.4)*deflect(place.y-1.8,6.);
    }
   }
 `,
  ntu:String.raw`
   if(place.x>2.&&place.x<370.&&place.z>399.&&place.z<770.){
    vec2 q=place.xz-vec2(111.68,519.26);
    float u=dot(q,vec2(.77569,-.63115)),z=dot(q,vec2(.63115,.77569)),x=abs(u),y=place.y-7.35;
    vec3 amber=vec3(1.16,.661,.265);
    if(z<22.&&z>-10.&&x<57.){
     float warm=0.;
     if(x<14.1){
      float porch=deflect(z-10.63,4.24)*(1.-smoothstep(5.2,6.61,y));
      float lamp=.29+.79*deflect(x-2.766,.68)+.57*deflect(x-5.33,.77);
      warm+=porch*(lamp+1.44*exp(-.192*x*x));
      warm+=.81*deflect(z-9.,3.21)*deflect(y-10.,1.42);
      warm+=.76*deflect(z-8.,4.36)*deflect(y-13.62,3.65);
      warm+=.492*deflect(y-18.33,2.52);
      warm+=.73*deflect(y-20.149,1.28);
      warm+=.53*deflect(z-16.77,4.1)*deflect(x-5.61,4.1);
      float pier=abs(mod(x,5.16)-2.58);
      warm+=deflect(z-9.,1.7)*(.19+.389*deflect(pier,1.56));
     }else{
      float col=abs(mod(x-13.28,2.353)-1.176);
      float floorBand=deflect(y-7.5,2.67)+deflect(y-2.5,3.43);
      float windowPane=step(col,.572)*deflect(z-7.081,.17)*floorBand;
      float block=step(.42,fract(floor((x-13.28)/2.353)*.362+step(5.3,y)*.363));
      warm+=windowPane*(.43+block*2.1);
      warm+=.54*deflect(z-6.84,2.3)*deflect(y-9.32,3.25);
      warm+=.84*deflect(z-13.48,1.24)*deflect(y+.83,1.67)*deflect(mod(x,7.5)-3.75,3.74);
     }
     light+=amber*warm;
    }
    if(x<8.4&&abs(z-97.31)<6.76){
     float cx=abs(u-1.228),h=max(0.,place.y);
     float spot=.298+.691*deflect(cx,.93+.277*h)+.226*deflect(cx-1.718,.449+.131*h);
     light+=vec3(1.11,.777,.459)*spot*deflect(z-97.166,5.333)*deflect(u-1.228,6.1);
    }
    if(x<22.&&abs(z-97.1)<13.){
     float edge=abs(u-1.23);
     float rock=deflect(z-101.413,3.963)*deflect(edge-10.51,6.81);
     float tree=deflect(edge-12.438,2.827)*deflect(z-90.644,3.873);
     light+=vec3(1.17,.795,.465)*(.881*rock+.662*tree)*deflect(place.y-.91,6.057);
    }
    if(x<9.&&abs(z-185.25)<3.6){
     float wash=.367+.983*deflect(abs(u-.99)-2.64,.37+place.y*.128)+.85*deflect(abs(u-.99)-6.43,.87+place.y*.167);
     light+=wash*amber*deflect(z-185.1,2.91);
    }
    if(abs(z-149.1)<6.5&&x<7.3){
     light+=amber*(.306+.836*deflect(place.y-3.43,1.76))*deflect(z-149.1,6.55)*deflect(x,6.68);
    }
   }
 `,
  seu:String.raw`
   // Retain the existing campus lighting pass. The west gate photograph
   // shows two uplights on the piers and a luminous recessed beam.
   if(libraryOrigin.x<9000. && place.y<15.){
    vec2 pav=place.xz-vec2(-162.7,-384.);
    if(abs(pav.x)<9. && abs(pav.y)<9.){
     vec2 d=abs(vec2(dot(pav,vec2(.99854,-.05397)),dot(pav,vec2(.05397,.99854))));
     float arc=max(d.x,d.y), pier=min(d.x,d.y),h=max(place.y-.7,0.);
     float graz=deflect(pier-3.28,.96+.119*h)*deflect(arc-4.8,1.54);
     float crest=deflect(h-10.69,2.88)*deflect(pier,2.39);
     float well=deflect(arc,3.19)*(.69*deflect(h-9.98,2.84)+.36*deflect(h,2.2));
     light+=vec3(1.9,1.46,.91)*(.87*graz+.89*crest+well+.35*deflect(arc-5.5,2.52)*deflect(h,1.4));
    }
    vec2 w=place.xz-vec2(-838.4,98.4);
    if(abs(w.x)<8. && abs(w.y)<29.){
     float x=abs(dot(w,vec2(.06134,.99812)));
     float z=abs(dot(w,vec2(-.99812,.06134)));
     float h=place.y-1.11;
     float mask=1.-smoothstep(2.1,3.82,z);
     float beam=deflect(x-7.22,1.73+.138*max(h,.0))*(1.-smoothstep(.14,9.71,h));
     float inner=1.-smoothstep(6.14,7.14,x);
     float column=max(deflect(x-2.5,.99),deflect(x-5.64,.857))*deflect(h-4.2,4.08);
     float lintel=inner*(deflect(h-7.962,.468)*1.62+.87*deflect(h-6.88,2.86));
     light+=mask*vec3(1.91,1.76,1.48)*(beam+column*.86+lintel+.079);
    }
    vec2 v=place.xz-vec2(-99.1,659.9);
    if(abs(v.x)<49. && abs(v.y)<11.){
     float x=dot(v,vec2(.99808,-.06196));
     float z=dot(v,vec2(.06196,.99808));
     float tower=min(abs(x-23.247),abs(x+26.278));
     float rim=deflect(tower-2.51,1.31+.093*level);
     float wall=deflect(abs(x)-9.871,2.94)*deflect(level-1.42,4.42);
     float gate=deflect(x,11.2)*deflect(z-3.3,2.764)*deflect(level-1.49,2.34);
     light+=vec3(1.84,1.51,1.08)*(.739*gate+.688*wall+.846*rim*deflect(level-6.,8.71)+.78*deflect(tower,5.42)*deflect(level-13.27,2.364));
    }
    vec2 e=place.xz-vec2(880.03,-9.76);
    if(abs(e.x)<8. && abs(e.y)<32.){
     float x=abs(e.y+.05297*e.x);
     light+=vec3(1.58,1.44,1.26)*(.99*deflect(x,6.11)*deflect(place.y-1.,1.72)+
       .76*deflect(abs(mod(x-12.99,3.44)-1.72),1.35)*deflect(x-20.,11.6)*deflect(place.y-1.6,4.49));
    }
    vec2 f=place.xz-vec2(240.26,-714.58);
    if(abs(f.y)<6. && abs(f.x)<22.)light+=vec3(.72,.68,.51)*deflect(abs(f.x)-12.49,7.389)*deflect(place.y-1.49,2.9);
   }

   if(libraryOrigin.x<9000. && place.y<34.){
    vec2 gym=place.xz-vec2(564.6,12.4);
    if(abs(gym.x)<133. && abs(gym.y)<93.){
     float x=abs(dot(gym,vec2(.997953,-.063956)));
     float z=dot(gym,vec2(.063956,.997953));
     float h=place.y+.94;
     float a=atan((z+1.3)/.881,max(x,.001));
     float r=length(vec2(x,(z+1.3)/.881));
     float panel=deflect(r-50.,8.71)*smoothstep(8.93,12.,h)*(1.-smoothstep(22.77,28.27,h));
     float uplight=deflect(h-14.41,14.335)*(.281+.69*pow(abs(cos(a*12.)),2.));
     float ent=deflect(x-44.,5.07)*deflect(h-8.21,3.076)*deflect(z,15.27);
     ent+=.187*deflect(x-65.,18.)*deflect(z,28.81)*deflect(h-3.3,6.63);
     float lamps=deflect(abs(z)-12.42,4.61)*deflect(mod(x-3.49+3.91,7.82)-3.91,5.2)*smoothstep(76.,82.,x)*(1.-smoothstep(123.,129.,x));
     light+=vec3(2.13,1.44,.879)*(panel*uplight+.97*ent+.413*lamps*deflect(h,6.6));
    }
   }
   if(libraryOrigin.x<0. && abs(place.x+113.)<159.&&abs(place.z-373.)<69.){
    vec2 t=place.xz+vec2(99.1,-659.9);
    float x=abs(dot(t,vec2(.998079,-.06196))),z=dot(t,vec2(.06196,.998079))+308.19;
    float tower=deflect(x-66.,7.81)*deflect(z,7.8)*(.427+.82*deflect(level-25.6,2.4));
    float stair=deflect(x-62.,5.44)*deflect(z+11.31,9.)*deflect(level-12.68,8.94);
    float walk=deflect(x-68.,13.)*deflect(z-14.,14.)*deflect(level-4.15,4.179);
    light+=vec3(.897,.884,1.)*tower+vec3(1.,.761,.426)*(stair+.783*walk);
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
       float stair=deflect(z-64.4,9.39);
       float rail=mix(13.146,14.,smoothstep(61.2,62.57,z))+1.286*smoothstep(67.93,69.53,z);
       float rails=.916*deflect(x-rail,3.22);
       float start=z<62.?56.849:(z<69.?62.573:69.531);
       float tread=deflect(mod(z-start,1.005)-.5025,.607);
       warm+=stair*(.123+.562*rails*(.615+.386*tread));
      }
     }
    }
    light+=warm*vec3(1.,.566,.261)+cool*vec3(.989,.932,.818);
   }
   if(abs(libraryOrigin.x)<999. && abs(place.x+100.)<54. && abs(place.z-660.)<30.){
    vec2 p=place.xz+vec2(99.1,-659.9);
    float x=abs(dot(p,vec2(.998079,-.06196))),z=dot(p,vec2(.06196,.998079)),y=place.y-.56;
    float a=deflect(z-3.71,2.91)*deflect(x,14.)*deflect(y-1.62,3.65);
    float k=deflect(x-27.89,4.71)*deflect(z-3.19,2.76);
    float c=deflect(mod(x-1.59,3.125)-1.5625,1.6);
    light+=vec3(1.,.86,.686)*((.677+.43*c)*a+k*(.44+1.01*deflect(y-8.7,2.97)));
    light+=vec3(.88,.941,1.)*.65*deflect(x-23.8,2.47)*deflect(y-1.49,2.03)*deflect(z-.81,5.38);
   }
 `,
  nus:String.raw`
   if(abs(place.x+526.)<58.&&abs(place.z+277.)<67.){
    vec2 r=place.xz+vec2(536.7,253.2);
    float x=abs(dot(r,vec2(.94108,.3382))),z=dot(r,vec2(-.3382,.94108)),y=place.y-10.411;
    if(z<-15. && x<32.){
     float canopy=deflect(x,13.)*deflect(z+38.,15.)*deflect(y-12.,13.);
     float frame=deflect(y-13.,3.)*deflect(z+41.,16.);
     float stair=deflect(x,12.)*deflect(z+38.32,9.)*deflect(y-2.,6.);
     float foyer=deflect(x,14.)*deflect(z+28.733,8.)*deflect(y-7.,9.);
     light+=vec3(1.,.837,.621)*(.87*canopy+.52*stair+.863*foyer+.246*frame);
     float edge=deflect(z+41.586,2.31)*deflect(y-11.4,4.46);
     float wall=deflect(z+49.51-x,2.33)*(.174+.394*deflect(mod(y-19.18,4.143)-1.734,.884));
     light+=vec3(.88,.932,.94)*(edge*.345+wall);
    }
   }
   if(abs(place.x+86.)<61. && abs(place.z+77.)<57.){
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
   if(abs(place.x+276.)<54. && abs(place.z+830.)<37.){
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
   if(place.y>25. && abs(place.x+380.)<63. && abs(place.z+980.)<178.){
    for(int i=0;i<5;i++){
     vec4 profile=residenceCrown[i];
     vec3 local=place-profile.xyz;
     float crown=1.-smoothstep(profile.w,profile.w+1.42,length(local.xz));
     float uplight=deflect(local.y+.43,4.24);
     float column=.63+.47*pow(abs(cos((local.x+local.z)*.785)),4.);
     light+=vec3(1.77,1.02,.39)*crown*uplight*column;
    }
   }
 `
 };
 const head=String.raw`
  uniform sampler2D walkLamps;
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
 `;
 const end=String.raw`
   return light*(base*.712+.018);
  }
 `;
 return {setup,uniforms,get functions(){return head+(fixtures[D.k]||"")+end}}
})();
