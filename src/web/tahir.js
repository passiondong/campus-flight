'use strict';
// MD1 · Tahir Foundation Building. Medical school forecourt from the
// Frontier side. The public LT37 approach meets the learning wing at L3.
// The laboratory tower is closed above the common floors.
const Tahir=(()=>{
 const X=561.5,Z=290.3,A=.351,c=Math.cos(A),s=Math.sin(A);
 const Y=12.424,M=4.848,U=9.586,ceil=18.341,top=71.104;
 const north=-18.626,south=7.08,west=-50.418,east=33.387;
 const white=0xebece9,shade=0xc9c9c4,silver=0xa4a8a8,steel=0x555c61,ink=0x252a32,
       plaster=0xe8e6df,slate=0x414649,window=0x62747e,wood=0x945331,cream=0xe6d3b9,
       marble=0xdabca1,tea=0xb36b42,red=0x93382e,navy=0x223751;
 const {support,slat}=MedLibrary;
 const {steps,rail,glazing}=EducationCentre;
 const uv=(x,z)=>[(x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s];
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>94||Math.abs(z-Z)>106)return false;
  const [u,v]=uv(x,z);
  return u> -67&&u<49&&v> -29&&v<30||u> -71&&u<4&&v> -84&&v<=-29
 }
 // This bank climbs a whole floor over a single 10 m DEM cell.
 // Clip the indoor envelope at the retaining wall, and at the lift.
 const baseCuts=[[-49.816,33.182,-19.738,-.104],[-14.727,-10.628,-.118,1.66]];
 function cutAt(x,z){
  if(Math.abs(x-X)>58||Math.abs(z-Z)>43)return false;
  const [u,v]=uv(x,z);
  return baseCuts.some(([l,h,n,f])=>u>l&&u<h&&v>n&&v<f)
 }
 const cover=p=>D?.k==='nus'&&TahirDrive.covers(p);
 function prepare(d){
  if(d.k!=='nus')return;
  TahirDrive.index(d);
  // Keep Science Drive 2 drivable on both sides. The land rises by
  // nearly two storeys towards S6. Only the open hall and forecourt
  // are levelled. No underground jump between the two street levels.
  const smooth=T.MathUtils.smoothstep,n=d.g,step=2*d.r/(n-1);
  if(!d.mdOneGraded){
   for(let j=0;j<n;j++){
    const z=j*step-d.r;
    if(Math.abs(z-Z)>110)continue;
    for(let i=0;i<n;i++){
     const x=i*step-d.r;if(Math.abs(x-X)>100)continue;
     const [u,v]=uv(x,z),a=j*n+i;
     const h=d.ht[a];
     const exit=1-smooth(Math.abs(u+33.75),15,27);
     const lane=1-smooth(v,-4.14,12.612);
     const rear=1-smooth(v,3.691,15.2);
     const core=1-smooth(Math.max(-u-47.13,u-32.27),3.28,15.6);
     const front=1-smooth(-v,31.61,52);
     const area=core*front*lerp(lane,rear,exit);
     const target=Y-.241-.031*Math.max(0,-v-21.177)+.006*Math.max(0,u+10);
     const g=lerp(h,target*10,area);
     const end=1-smooth(Math.abs(u+36.6),13.18,25.2);
     const target2=Y+M-.04+.047*(v-11.4);
     const t=smooth(v,.213,5.776)*(1-smooth(v,15.146,22.45))*end;
     d.ht[a]=Math.round(lerp(g,target2*10,t))
    }
   }
   d.mdOneGraded=true
  }
  for(const b of d.b){
   if(b.id===141906130)WetSciences.prep(b);
   if(b.id===141910523||b.id===141910559)MedicalFour.prep(b)
  }
  for(const b of d.b)if(b.id===141912739){
   b.s=1;b.cdeDatum=Y;b.h=top+2.379;b.l=17
  }
 }
 class Foyer extends EducationCentre.Atrium{
  constructor(s){
   super(s,'MD1 · Tahir Foundation Building',139,-4,-1,0);
   this.viewBounds=[-3.711,7.21,-1.843,52.917,29.114];this.print.compact=true;this.print.density=.74;
   this.md1=true;this.mdRooms=[];this.crowd=[];this.liveItems=[];this.activeSlide=0
  }
  contains(p){
   const {x,y,z}=p;
   if(x< -50.62||x>46.45||y<-.35||y>ceil+.542||z< -18.911||z>24.92)return false;
   if(x< -16.6&&z>9.215||x>33.49&&z<-3.53)return false;
   if(x> -16.6&&z>20.188&&x<29.491)return false;
   return y<U+8.979
  }
  geometry(k){return BusinessSchool.Atrium.prototype.geometry.call(this,k)||ArtsTen.Hall.prototype.geometry.call(this,k)}
  shade(x,y,z,w,d,a=.592,f=.487,rot=0){
   if(w>32||d>34||y>U+.523||y<-.472)return;
   const j=y<M-.511?0:y<U-.512?1:2;
   const ctx=this.shades[j>1?1:0];
   ctx.save();
   if(j===2)ctx.setTransform(512/86,0,0,512/50,256+512*14/86,256);
   else ctx.setTransform(512/104,0,0,512/105,256+512*1.91/104,(j+.5)*256);
   ctx.translate(x,z);if(rot)ctx.rotate(rot);
   super.shade(0,j===2?5:0,0,w,d,a,f);ctx.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.41&&h<22)this.shade(x,y,z,w,d,h>2?.837:.661,h>2?.713:.34,rot)
  }
  recipe(){return 'md1-learning-wing'}
  update(dt,p,inside){
   if(this.screen)this.screen.update(inside,p);
   if(!this.dinersReady&&inside&&this.crowd.length&&Wardrobe.ready){this.dinersReady=true;MealProps.diners(this)}
   for(let o of this.liveItems){const t=o.material.userData.clock;if(t)t.value+=dt}
  }
  beforeRemove(){this.screen?.remove()}
  grain(k){return '{'+(TahirLight.grain(k)||super.grain(k))+'}'}
  illuminate(k){return TahirLight.illuminate(k)}
 }
 function build(s){
  s.base=Y;
  const r=new Foyer(s);
  TahirSkin.build(s,r);
  TahirPortico.build(s,r);
  TahirLobby.build(s,r);
  TahirWing.build(s,r);
  TahirHall.build(s,r);
  TahirScreen.install(r);
  TahirDrive.build(s,r);
  r.finish();return true
 }
 return {Y,M,U,ceil,top,north,south,west,east,X,Z,A,uv,white,shade,silver,steel,ink,plaster,slate,window,wood,cream,marble,tea,red,navy,
  support,slat,steps,rail,glazing,build,prepare,cover,clear,baseCuts,cutAt}
})();
