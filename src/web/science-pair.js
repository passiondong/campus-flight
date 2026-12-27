'use strict';
// LT28 and LT29 share a tiled west foyer. Dimensions and door axes
// follow the footprints and public approach photographs. The shell of
// LT28 has a shallow barrel cap, not the eight storeys inferred from
// nearby residential buildings in the original data. Interior rows
// are plausible layouts at the published 300 / 230 capacities.
const SciencePair=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby}=LimTjoe;
 const hall28={num:28,x:21.587,end:48.704,z:39.213,half:9.794,dz:37.573,rise:.236,head:8.196,first:28.124,pitch:1.177,seat:.631,screen:8.071},
       hall29={num:29,x:14.787,end:41.053,z:55.929,half:6.913,dz:17.166,rise:.214,head:7.781,first:21.251,pitch:1.145,seat:.603,screen:6.941};
 const scheme=id=>id===141907104?hall28:hall29;
 const west=0x0d4b40,slate=0x29363e,plaster=0xdad4c8,brass=0xc8b191;
 class Theatre extends EducationCentre.Atrium{
  constructor(s,m){
   super(s,'LT'+m.num+' · Faculty of Science',86,(m.x+m.end)*.5,m.z,0);
   this.print.compact=true;this.print.density=.536;
   this.foS=m;this.crowd=[];this['lecture'+m.num]=0;
   this.viewBounds=[(m.x+m.end)*.5,3,m.z,(m.end-m.x)*.5+.72,m.half+.988]
  }
  contains(p){
   const m=this.foS;
   return p.x>m.x-.106&&p.x<m.end&&Math.abs(p.z-m.z)<m.half+.024&&p.y>-.299&&p.y<m.head+.797
  }
  update(dt,p,inside){
   if(inside&&!this.dinersReady&&this.crowd.length&&Wardrobe.ready){this.dinersReady=true;MealProps.diners(this)}
   for(const o of this.liveItems||[]){const c=o.material.userData.clock;if(c)c.value+=dt}
   this.projection?.frame(p,inside)
  }
  beforeRemove(){this.projection?.remove()}
  shade(x,y,z,w,d,a=.734,f=.417,rot=0){
   const m=this.foS;if(!m||d>13||w>17)return;
   const c=this.shades[0];
   c.save();c.setTransform(16,0,0,38,256+(x-m.x-14)*16,512+(z-m.z)*38);
   if(rot)c.rotate(rot);super.shade(0,0,0,w,d,a,f);c.restore()
  }
  hit(x,y,z,w,h,d,deck=false,a=0){
   super.hit(x,y,z,w,h,d,deck,a);
   if(!deck&&h>.353&&h<2.217)this.shade(x,y,z,w,d,.774,.481,a)
  }
  geometry(k){return BusinessSchool.Atrium.prototype.geometry.call(this,k)||ArtsTen.Hall.prototype.geometry.call(this,k)}
  recipe(){return 'sciHall'+this.foS.num}
  grain(k){
   if(k==='silverTile')return `
    vec2 grid=vec2((roomPos.x+roomPos.z)*5.817,roomPos.y*10.14);
    vec2 edge=abs(fract(grid+.5)-.5),w=max(fwidth(grid),vec2(.002));
    vec2 stripe=(1.-smoothstep(vec2(.016),vec2(.049)+.397*w,edge))*(1.-smoothstep(.298,1.114,w));
    float n=texture2D(roomSurface,roomPos.xy*.134+roomPos.zy*.258).r;
    diffuseColor.rgb*=(.884+.357*n)*(1.-.324*max(stripe.x,stripe.y));
   `;
   return '{'+(LimSkin.grain(k)||super.grain(k))+'}'
  }
  illuminate(k){
   if(k==='silverTile')return `
    outgoingLight=outgoingLight*.851+diffuseColor.rgb*vec3(.232,.221,.193)*(.72+.33*(1.-insideNight));
   `;
   const {x,z,first,pitch,rise}=this.foS;
   return `
    vec3 pos=roomPos;
    float glow=.5+.5*cos((pos.x-${x})*2.);
    vec2 uvHall=vec2(.5+(pos.x-${x}-14.)/32.,.5-(pos.z-${z})*38./1024.);
    float bank=clamp(ceil((pos.x-${first})/${pitch}),0.,15.)*${rise};
    float aoDesk=mix(max(.143,texture2D(shadeLow,uvHall).r),1.,smoothstep(.063,.844,pos.y-bank));
    vec3 shadeWarm=vec3(1.,.953,.906)*(.361+.129*glow);
    vec3 dim=vec3(.191,.191,.187)*(1.-smoothstep(1.,8.,pos.x-${x}));
    outgoingLight=(outgoingLight*.179+diffuseColor.rgb*(shadeWarm+dim))*aoDesk;
   `
  }
 }
 function prepare(b){
  b.cdeDatum=Y;b.s=1;b.l=2;b.h=scheme(b.id).head+1.511;
  delete b.parts;delete b.doorHint
 }
 function build(s,m){
  s.x=X;s.z=Z;s.base=Y;
  const r=new Theatre(s,m);
  PairOutside.build(s,r,m);
  PairLecture.build(s,r,m);
  r.finish();return true
 }
 return {hall28,hall29,scheme,west,slate,plaster,brass,prepare,build}
})();
