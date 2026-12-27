'use strict';
// C4, The Frontier. The glazed hall and open terrace share the ground
// floor. Local +x runs toward LT26 along the colonnade. The southwest
// return and the bridge toward MD4 run at 45 degrees to this axis.
const Frontier=(()=>{
 const X=541.1426,Z=185.9373,A=-.4343981633974483,C=Math.cos(A),S=Math.sin(A),Y=9.24,L=5.064,H=9.468;
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const local=(u,v)=>[(u-v-36)*Math.SQRT1_2,(u+v+146)*Math.SQRT1_2];
 const byRoad=(x,z)=>[-55+(x+z)*Math.SQRT1_2,-91+(z-x)*Math.SQRT1_2];
 const white=0xebeae5,stone=0xd2d1c9,cement=0xb5b5ae,steel=0x53595e,silver=0x939b9d,smoke=0x5c6166,
       grey=0x818886,dark=0x333940,ink=0x20242a,wood=0xaa7648,ash=0xd9b081,cream=0xe7cfab,
       navy=0x1f3a56,red=0xc3603e,lemon=0xf2cb42,green=0x637e34,leaf=0x4a622c,grass=0x809b4a;
 const {support,slat,steps,edges,rail,glazing}=MedLibrary;
 const {sign}=TahirLobby;
 const outer=[[5.971,-23.172],[56.481,-23.172],[64.862,-14.793],[65.018,-3.376],[78.179,10.181],[66.93,21.517],[57.484,12.151],[47.113,22.49],[45.91,23.11],[44.363,23.04],[18.066,10.439],[-1.916,10.439],[-1.916,8.688],[-12.786,8.688],[-14.021,7.944],[-14.337,-12.941],[5.971,-12.941]];
 const lift=[[-4.638,-5.072],[-.497,-5.072],[-.497,-1.286],[-4.638,-1.286]];
 const stair=[[-11.734,-9.577],[-6.286,-9.577],[-6.286,-.971],[-11.734,-.971]];
 const shaft=[[.06,-7.616],[5.436,-7.616],[5.436,-1.081],[.06,-1.081]];
 const roof=[[-14.526,-13.361],[60.641,-13.361],[65.551,-8.902],[65.363,-3.039],[32.294,3.811],[17.994,6.967],[-15.153,7.266]];
 const top=[[-14.479,-13.335],[5.966,-13.37],[5.967,-23.191],[56.648,-23.191],[64.933,-14.92],[65.129,-8.829],[65.129,-2.622],[60.753,-1.838],[59.464,-.326],[57.386,11.746],[47.222,21.792],[46.031,22.35],[44.599,22.318],[17.895,9.351],[-1.925,9.351],[-1.935,8.643],[-14.536,8.65]];
 const well=[[.021,-6.227],[.264,-6.643],[4.191,-6.643],[4.808,-6.024],[4.808,-2.886],[4.298,-2.412],[3.491,-2.432],[.479,-3.751],[.021,-4.247]];
 const replaced=[347,2186,2788,5409,5410,5411,5412,5414,5461,5685,5718,5719,5723,5724,358,5077,5397,5688,5689,5690];
 let under=new Set();
 const cover=p=>under.has(p);
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>87||Math.abs(z-Z)>112)return false;
  const [u,v]=uv(x,z),[a,b]=byRoad(u,v);
  return ScienceSixteen.clear(u,v)||u>-19&&u<82&&v>-28&&v<25||a> -121&&a<7.89&&b>-103.84&&b< -63.381
 }
 function prepare(d){
  under.clear();if(d.k!=='nus')return;
  under=new Set(replaced.concat(ScienceSixteen.replaced).map(i=>d.roads[i][2]));
  for(const b of d.b){
   if(b.id===1186359925||b.id===1207742839||b.id===141910524){b.k='cover';delete b.doorHint;b.l=1;b.h=4.812;b.s=1;b.cdeDatum=Y}
   if(b.id===141907703){b.h=4.997;b.cdeDatum=4.956;b.l=1;b.s=1;b.k='cover';delete b.parts;delete b.doorHint}
   if(b.id===141907104||b.id===141907010)SciencePair.prepare(b);
   if(b.id===141907258)LimTjoe.prepare(b);
   if(b.id===141906506)ScienceSixteen.prep(b);
   if(b.id===141910213){b.l=2;b.h=H+.8;b.cdeDatum=Y;b.s=1;delete b.doorHint}
   if(b.id===1086101788){b.l=1;b.h=L;b.s=1;delete b.doorHint}
  }
  if(d.frontierGraded)return;
  const n=d.g,step=2*d.r/(n-1),smooth=T.MathUtils.smoothstep;
  for(let i=0;i<n;i++){
   let z=i*step-d.r;if(Math.abs(z-Z)>103)continue;
   for(let j=0;j<n;j++){
    let x=j*step-d.r;if(Math.abs(x-X)>89)continue;
    const [u,v]=uv(x,z),[a,b]=byRoad(u,v),k=i*n+j;
    const core=1-smooth(Math.max(-18.71-u,u-63.424,-25.116-v,v-18.911),2,12.4);
    const wing=(1-smooth(Math.max(-108.482-a,a+60.433,-92.714-b,b+73.312),3.2,13.748));
    let w=Math.max(wing,core);
    const old=d.ht[k]/10,cap=Y-.192;
    let h=lerp(old,Math.min(cap,old+.286),w);
    if(u<60&&a< -6.99&&v> -27)h=lerp(h,cap,.914*w);
    if(a> -21.176&&a<4.698&&b< -85.927&&b> -149.778){
     let ramp=(1-smooth(b,-119.722,-97.445))*smooth(b,-149.778,-138.688);
     const f=(1-smooth(Math.abs(a+8.248),9.609,12.917))*ramp;
     h=lerp(h,cap,f)
    }
    d.ht[k]=Math.round(ScienceSixteen.grade(u,v,h)*10)
   }
  }
  d.frontierGraded=true
 }
 class Hall extends EducationCentre.Atrium{
  constructor(s){
   super(s,'The Frontier · Science',174,14,0,0);
   this.frontier=true;this.crowd=[];this.staticMeals=[];this.print.compact=true;this.print.density=.53;
   this.seatsFrontier=0;this.frCount=0;this.viewBounds=[8,4,0,71.331,48.19]
  }
  contains(p){
   if(p.y<-.337||p.y>H+1.284)return false;
   if(p.x> -15&&p.x<78.78&&p.z> -24.29&&p.z<24.3&&inRing(p.x,p.z,outer))return true;
   if(p.x>-10&&p.z<6.867)return false;
   let [x,z]=byRoad(p.x,p.z);
   return x> -113&&x< -61&&z> -92.3&&z< -73.659||x> -7.073&&x<7.617&&z< -61.62&&z> -130.32||x> -18.872&&x< -6.221&&z< -62.017&&z> -66.611
  }
  shade(x,y,z,w,d,a=.592,f=.487,rot=0){
   if(w>33||d>33||y>L+1.252||y<-.796)return;
   const j=y<L-.774?0:1,c=this.shades[j];
   c.save();c.setTransform(512/117,0,0,1024/88,256+512*(x-18)/117,512+1024*z/88);if(rot)c.rotate(rot);
   super.shade(0,j*5,0,w,d,a,f);c.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.318&&h<12.219)this.shade(x,y,z,w,d,h>2?.944:.773,h>2?.737:.296,rot)
  }
  recipe(){return 'science-frontier'}
  update(dt,p,inside){
   if(Wardrobe.ready&&inside&&this.crowd.length&&MealProps.room!==this)MealProps.prepare(this);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside);
   if(this.dinerTime){this.dinerTime.value+=dt;this.seatLOD(p)}
   if(this.fans)this.fans(dt,p)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  geometry(k){
   if(k==='frPouf'||k==='frDrum'||k==='frCushion')return FrontierPit.geometry(k);
   if(k==='frSeat')return FrontierDining.geometry();
   if(k==='stool')return new T.CylinderGeometry(1,1,1,10);
   if(k==='rod')return new T.CylinderGeometry(1,1,1,6,1,true);
   if(k==='shade')return new T.CylinderGeometry(.536,1,1,10);
   if(k==='dish')return new T.CylinderGeometry(1,.658,1,9);
   if(k==='ball')return new T.SphereGeometry(1,8,5);
   return BusinessSchool.Atrium.prototype.geometry.call(this,k)||ArtsTen.Hall.prototype.geometry.call(this,k)
  }
  grain(k){return '{'+(FrontierLight.grain(k)||TahirLight.grain(k)||super.grain(k))+'}'}
  illuminate(k){return FrontierLight.illuminate(k)}
 }
 function build(s){
  s.base=Y;s.x=X;s.z=Z;
  const r=new Hall(s);
  FrontierShell.build(s,r);
  FrontierCore.build(s,r);
  FrontierGreen.build(s,r);
  FrontierMarket.build(s,r);
  FrontierWest.build(s,r);
  FrontierDining.build(s,r);
  FrontierUpper.build(s,r);
  FrontierPit.build(s,r);
  FrontierRooms.build(s,r);
  FrontierBridge.build(s,r);
  FrontierLawn.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,Y,L,H,uv,local,byRoad,cover,clear,prepare,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,build}
})();
