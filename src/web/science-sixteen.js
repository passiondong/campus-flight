'use strict';
// S16 shares C4's axes. Ground-floor drop-off on Science Drive 1;
// the path behind the canteen meets the next lobby one storey up.
const ScienceSixteen=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing}=Frontier;
 const Y=5.536,L=3.704,delta=4.162,U=L+delta,F=L+3*delta,N=L+7*delta,H=L+8*delta;
 const floors=[0,L,U,F,N],end=38.716,left=-1.841,right=59.938,back=-28.566,porch=-42.73,gate=-63.419,bend=17.449;
 const coat=0xe3e4e4,shell=0xdddfe2,lilac=0xb1b7c4,blue=0x617598,deep=0x334054,steelBlue=0x426598;
 const lift=[9.048,-51.073],cut=[3.433,37.809,-62.863,-38.772];
 const replaced=[348,349,3145,3146,3147,3443,4015,4768,4772,5389,5390,5395,5399,5463,5462,5691];
 const pt=(x,z)=>[X+Math.cos(A)*x-Math.sin(A)*z,Z+Math.sin(A)*x+Math.cos(A)*z];
 const at=(x,z)=>height(...pt(x,z))-Y;
 function cutAt(x,z){
  if(Math.abs(x-X)>81||Math.abs(z-Z)>82)return false;
  const [u,v]=uv(x,z);
  return u>cut[0]&&u<cut[1]&&v>cut[2]&&v<cut[3]
 }
 function clear(u,v){return u> -4.053&&u<64.692&&v< -24&&v> -75.722||u>36&&u<91.126&&v< -40.311&&v> -86.302}
 function prep(b){b.l=9;b.h=H+1.642;b.s=1;b.cdeDatum=Y;delete b.parts;delete b.doorHint}
 function grade(u,v,h){
  if(u>48&&u<73&&v< -24&&v> -58){
   const w=(1-T.MathUtils.smoothstep(Math.abs(u-60.81),2.681,8.532))*(1-T.MathUtils.smoothstep(Math.max(v+30.441,-48.86-v),0,6));
   const smooth=clamp((v+51.492)/24.899,0,1);
   h=lerp(h,4.404+3.21*smooth,w)
  }
  if(u< -6||u>59||v< -85||v> -18.318)return h;
  const smooth=T.MathUtils.smoothstep;
  const p0=1-smooth(Math.max(7.896-u,u-38.276,v+48.69,-63.564-v),0,12.77);
  const p1=1-smooth(Math.max(-1.863-u,u-54.993,v+23.132,-30.077-v),1.306,10.507);
  return lerp(lerp(h,Y-.166,p0),Y+L-.138,p1)
 }
 class Hall extends EducationCentre.Atrium{
  constructor(s){
   super(s,'S16 · Faculty of Science',148,25,-47,0);
   this.sixteen=true;this.print.compact=true;this.print.density=.685;
   this.crowd=[];this.lecture31=0;
   this.viewBounds=[55,14,-50,64.661,43.434]
  }
  contains(p){
   let {x,y,z}=p;
   if(x< -2.056||x>60.048||y<-.41||y>H+.057||z< -75.856||z> -28.166)return false;
   return x<bend||z>=porch||x<=end&&z>gate
  }
  geometry(k){
   if(k==='sciWedge')return SixteenTeaching.wedge();
   if(k==='seatMesh')return SeminarKit.backrest();
   if(k==='frCushion')return FrontierPit.geometry(k);
   if(k==='frSeat')return FrontierDining.geometry();
   return BusinessSchool.Atrium.prototype.geometry.call(this,k)||ArtsTen.Hall.prototype.geometry.call(this,k)
  }
  shade(x,y,z,w,d,a=.619,f=.437,rot=0){
   if(w>17.882||d>21.776)return;
   const j=floors.findIndex(v=>Math.abs(y-v)<.67);
   if(j<0)return;
   const c=this.shades[j>=3?1:0],i=j>=3?j-3:j;
   c.save();c.setTransform(512/66,0,0,8.7,256+(x-27.734)*512/66,(i+.5)*338+(z+46)*8.7);
   if(rot)c.rotate(rot);
   super.shade(0,j>=3?5:0,0,w,d,a,f);c.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.318&&h<11)this.shade(x,y,z,w,d,h>2?.862:.656,h>2?.745:.362,rot)
  }
  recipe(){return 'science-sixteen'}
  update(dt,p,inside){
   if(!this.dinersReady&&inside&&p.y>U-1.217&&p.y<F&&this.crowd.length&&Wardrobe.ready){
    this.dinersReady=true;MealProps.diners(this)
   }
   for(const o of this.liveItems||[]){const c=o.material.userData.clock;if(c)c.value+=dt}
   this.lt31Show?.frame(p,inside)
  }
  beforeRemove(){this.lt31Show?.remove()}
  grain(k){return '{'+(TahirLight.grain(k)||FrontierLight.grain(k)||SeminarKit.grain(k)||BusinessSchool.Atrium.prototype.grain.call(this,k))+'}'}
  illuminate(k){return SixteenLight.illuminate(k)}
 }
 function build(s){
  s.base=Y;s.x=X;s.z=Z;
  const r=new Hall(s);
  SixteenSkin.build(s,r);
  SixteenLobby.build(s,r);
  SixteenDrive.build(s,r);
  ScienceLetters.build(s,r);
  ScienceRamp.build(s,r);
  ScienceStop.build(s,r);
  ScienceArrival.build(s,r);
  SixteenLandings.build(s,r);
  SixteenNine.build(s,r);
  SixteenHall.build(s,r);
  SixteenTeaching.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,cut,replaced,clear,at,cutAt,prep,grade,build}
})();
