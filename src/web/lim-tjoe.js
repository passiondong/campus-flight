'use strict';
// Lim Seng Tjoe Lecture Theatre. The theatre has its own oblique axis.
// The wide edge of the fan faces Science Drive, opposite S16. The
// fourteen vertices include two returns beneath the overhang.
const LimTjoe=(()=>{
 const {X,Z,A,Y}={X:581.503303,Z:105.797838,A:-1.2370359979894265,Y:4.956};
 const c=Math.cos(A),sn=Math.sin(A);
 const local=(x,z)=>[(x-X)*c+(z-Z)*sn,(z-Z)*c-(x-X)*sn];
 const base=(x,z)=>height(X+x*c-z*sn,Z+x*sn+z*c)-Y;
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing}=Frontier;
 const rim=[[7.71,25.9],[21.00,13.57],[13.77,6.44],[14.7,4.85],[12.83,4.65],[13.12,0],[-13.13,0],[-13.14,4.23],[-14.71,4.89],[-13.94,6.21],[-20.88,12.74],[-8.16,26.53],[-8.21,33.11],[7.83,33.27]];
 const linen=0xe3ded0,shadow=0x4f4b46,black=0x252326,paper=0xebe7df,copper=0xba8852,ruby=0x8d4334;
 const seats=[25,27,29,31,33,35,37,39,39,39,39,39,39,39,37,35,35,33];
 const rise=.201,step=.953,focus=43.2,first=24.008,last=first+18*step,upper=18*rise,lower=2.614-Y,head=8.941;
 const polar=(rad,t)=>[rad*Math.sin(t),focus-rad*Math.cos(t)];
 class Room extends EducationCentre.Atrium{
  constructor(s){
   super(s,'Lim Seng Tjoe · LT27',112,0,14,0);
   this.limTjoe=true;this.print.compact=true;this.print.density=.74;
   this.lecture27=0;this.crowd=[];this.viewBounds=[0,4.1,14.118,22.527,21.795]
  }
  contains(p){return p.x> -21.35&&p.x<21.43&&p.z>-.116&&p.z<33.537&&p.y>-.14&&p.y<head+.291&&inRing(p.x,p.z,rim)}
  update(dt,p,inside){
   if(inside&&!this.dinersReady&&this.crowd.length&&Wardrobe.ready){this.dinersReady=true;MealProps.diners(this)}
   for(const o of this.liveItems||[]){const c=o.material.userData.clock;if(c)c.value+=dt}
   this.show27?.frame(p,inside)
  }
  beforeRemove(){this.show27?.remove()}
  shade(x,y,z,w,d,a=.613,f=.573,q=0){
   if(w>13||d>17.121)return;
   const ctx=this.shades[0];
   ctx.save();ctx.setTransform(11.636,0,0,24.55,256+x*11.636,512+(z-15.176)*24.55);
   if(q)ctx.rotate(q);
   super.shade(0,0,0,w,d,a,f);ctx.restore()
  }
  hit(x,y,z,w,h,d,deck=false,a=0){
   super.hit(x,y,z,w,h,d,deck,a);
   if(!deck&&h>.248&&h<2.52)this.shade(x,y,z,w,d,.746,.472,a)
  }
  recipe(){return 'lim-tjoe-lt27'}
  geometry(k){return BusinessSchool.Atrium.prototype.geometry.call(this,k)||ArtsTen.Hall.prototype.geometry.call(this,k)}
  grain(k){return '{'+(LimSkin.grain(k)||TahirLight.grain(k)||FrontierLight.grain(k)||super.grain(k))+'}'}
  illuminate(k){return LimSkin.illumination(k)}
 }
 function prepare(b){b.l=2;b.h=head-lower+1.157;b.s=1;b.cdeDatum=lower+Y;delete b.doorHint;delete b.parts}
 function build(s){
  s.x=X;s.z=Z;s.base=Y;
  const r=new Room(s);
  LimSkin.build(s,r);
  LimStair.build(s,r);
  LimSeats.build(s,r);
  LimRoom.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby,seats,rise,step,focus,first,last,upper,lower,head,polar,prepare,build}
})();
