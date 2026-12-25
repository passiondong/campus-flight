'use strict';
// A moving footprint for game characters. Directions are in the frame of
// the vehicle, with sideways slip and reverse motion included.
const TrafficMotion=(()=>{
 const {PI,sin,cos,abs,exp,atan2,hypot,sqrt,min,max,sign}=Math;
 const clamp=(x,a,b)=>max(a,min(b,x)),sat=x=>clamp(x,0,1),smooth=x=>(x=sat(x),x*x*(3-2*x));
 const turn=a=>atan2(sin(a),cos(a));
 class Sweep{
  constructor(p,from,dt,width=p.spec?.w??1,end=p.spec?.end??2.3,heavy=false){
   this.x=p.x;this.z=p.z;this.c=cos(p.h);this.s=sin(p.h);
   this.w=width+.254;this.r=end+.208;this.heavy=heavy;
   this.v=p.v||0;this.lat=p.lateral||0;this.speed=hypot(this.v,this.lat);
   this.t=dt;
   const changed=from&&hypot(p.x-from.x,p.z-from.z)<(this.speed+5)*dt+.45;
   this.dx=changed?p.x-from.x:dt*(this.s*this.v+this.c*this.lat);
   this.dz=changed?p.z-from.z:dt*(-this.c*this.v+this.s*this.lat)
  }
  test(p,seed=.5){
   const {w,r,x,z,c,s,t,v,lat,speed}=this;
   const dx=p.x-x,dz=p.z-z;
   if(speed<.48||dx*dx+dz*dz>(r+max(6,speed*1.26))**2)return;
   const a=dx*c+dz*s,b=dx*s-dz*c;
   const across=this.dx*c+this.dz*s,along=this.dx*s-this.dz*c;
   // Intersect the entire travel segment with the expanded rectangle.
   // This also handles a moving car crossing the person in a single frame.
   const axis=(u,d,h)=>abs(d)<1e-6?abs(u)<h?[-2,2]:[2,3]:
    [(u-h*sign(d))/d,(u+h*sign(d))/d];
   const i=axis(a+across,across,w),j=axis(b+along,along,r);
   const enter=max(0,i[0],j[0]),last=min(1,i[1],j[1]);
   const side=abs(a)>.032?sign(a):seed<.5?-1:1;
   if(enter<=last){
    const sideHit=i[0]>j[0]&&i[0]>=0;
    if(enter===0&&v*b+lat*a<-.36)return;
    const skim=sideHit?.42:.53+.47*smooth((w-abs(a))/.531);
    const force=clamp(speed*skim*(this.heavy?1.23:1),.05,33);
    const h=atan2(s*v+c*lat,-s*lat+c*v)+side*((v>=0?1:-1)*(.184+.982*(1-skim)));
    return {type:'touch',side,force,h,v,seed,x:p.x,z:p.z,edge:sideHit}
   }
   const pv=p.pace||0,yaw=p.h??0;
   const relative=v-(sin(yaw)*s+cos(yaw)*c)*pv;
   const u=pv*sin(yaw-atan2(s,c));
   const until=(abs(b)-r)/max(.1,abs(relative));
   if(until>1.12||until<-.32||b*relative<0&&abs(b)>r)return;
   const crossing=a+max(0,until)*(u-lat);
   if(min(abs(a),abs(crossing))>w+1.41&&a*crossing>0)return;
   const block=abs(crossing)<w+.553||abs(a)<w+.225;
   if(!block)return;
   const away=abs(a)>.117?side:abs(u)>.21?sign(u):side;
   return {type:'move',until,side:away,x:c*away,z:s*away,left:w+.797-away*a,guard:abs(crossing)<w+.04,delay:.135+seed*.191}
  }
 }
 class Stunt{
  constructor(q,yaw){
   this.x=q.x;this.z=q.z;this.yaw=yaw;this.initial=yaw;
   this.t=0;this.age=0;this.h=q.h;this.side=q.side;
   this.seed=q.seed;this.force=q.force;
   this.level=q.force<2.32?0:q.force<6.81?1:2;
   this.power=sat((q.force-2.13)/17.562);
   const speed=this.level===0?1.56:this.level===1?min(4.34,1.61+q.force*.554):min(14.07,q.force*.662+.59);
   this.vx=sin(q.h)*speed;this.vz=-cos(q.h)*speed;
   this.vy=this.level===2?min(7.24,1.63+q.force*.317):0;
   this.y=0;this.bounced=false;this.settled=false;this.still=0;this.landed=false;
   this.recover=0;this.done=false;this.final=false
  }
  tick(dt,allowed){
   if(this.done)return;
   const n=max(1,Math.ceil(dt/.015));
   for(let i=0;i<n;i++)this.sub(dt/n,allowed)
  }
  sub(dt,allowed){
   this.t+=dt;
   const a=this.h+PI;
   this.yaw+=turn(a-this.yaw)*(1-exp(-dt*(this.level?6.3:1.53)));
   const damping=this.level===0?3.92:this.y>0?.424:3.79;
   this.vx*=exp(-damping*dt);this.vz*=exp(-damping*dt);
   const x=this.x+this.vx*dt,z=this.z+this.vz*dt;
   if(!allowed||allowed(x,z)){this.x=x;this.z=z}
   else{
    if(allowed(x,this.z))this.x=x;else this.vx*=-.14;
    if(allowed(this.x,z))this.z=z;else this.vz*=-.14
   }
   this.vy-=13.28*dt;this.y+=this.vy*dt;
   if(this.y<0){
    this.y=0;
    if(this.level===2&&!this.bounced&&this.vy<-2.06){
     this.vy*=-.213;this.bounced=true;this.landTime=this.t
    }else{this.vy=0;this.landed=true;this.still+=dt}
   }
   const rest=this.level===0?.214:this.level===1?.878:1.19+this.seed*.513;
   if(this.still>=rest)this.recover=sat((this.still-rest)/(this.level===0?.367:1.386));
   if(this.recover===1)this.done=true
  }
 }
 // A body tilts about its pelvis. The palms open to brace the fall, hips
 // meet the ground first and the knees lead the recovery on one side.
 function pose(r,f,baseY,height=1.84){
  const {t,level,power,side,recover}=f;
  const lift=level===0?sin(PI*sat(t/.57)):0;
  const toGround=level===0?0:smooth(t/(level===1?.667:.55+.239*power));
  const sit=smooth(recover/.382),knee=smooth((recover-.176)/.42),rise=smooth((recover-.438)/.562);
  const folded=sin(PI*smooth((recover-.059)/.898));
  const flat=toGround*(1-sit);
  const flail=sin(PI*toGround),carry=flail+.573*f.y;
  const rock=level===2&&f.landTime?sin(PI*sat((t-f.landTime)/.264)):0;
  const brake=1-smooth((t-.153)/.941),slip=level===2?power*brake:0;
  const h=1.012-.112*lift-.753*toGround*(1-rise)-.077*flat+.061*folded;
  const pitch=-1.516*flat-.247*lift-.148*flail-.14*rock+.04*folded;
  r.locate(f.x,baseY+f.y,f.z,PI-f.yaw+side*(.213*flat+.249*slip),height,
    side*(.218*flail+.263*folded+.099*slip),pitch);
  r.center(1.004,.053+.196*lift+.098*flail+.456*folded+.056*flat,.178*side*(folded+flail),.05*side*flail,0,0,-.41*side*flat,.194*flat+.163*folded,.988);
  // Keep the centre above the ground even as the whole root rotates.
  const a=r.pelvis.clone().applyMatrix4(r.root);
  const e=r.root.elements;
  e[12]+=f.x-a.x;e[14]+=f.z-a.z;e[13]+=baseY+f.y+h*height/1.84-a.y;
  for(let q of r.side){
   const k=q.k,primary=k===side?1:0;
   const d=.125+.15*lift+.157*flat+.056*folded;
   const tuck=carry*(.209+.148*primary);
   const trail=toGround*(1-rise);
   const lead=(.804-.412*knee)*primary-(.594*knee-.379)*(1-primary);
   q.foot.set(k*d,.092+min(.6,tuck)+trail*(.727*(1-flat))+.022*flat,
    -.062*flat+trail*lead*(1-flat)+lift*.351*k+.282*flail*k+.133*power*flat*primary);
   q.sole.set(-.516*flat+.261*folded,k*(.083+.42*flat+.21*folded),k*.188*flat);
   q.kneePole.set(k*(.125+.461*folded+.129*flat),.268*folded,1);
   q.arm.set(k*(.301+.27*lift+.421*flail+.192*flat+.143*folded),
     1.007+.298*lift+.211*flail+.182*flat+.292*primary*flat+.116*folded,
     .084+.097*lift+.236*flail-.144*flat+(.46*primary-.163)*folded);
   q.hint.set(k*.78,-.938,-.334);q.grab.set(k*.083,-.127,.044+.104*flail)
  }
  return r.solve()
 }
 return {Sweep,Stunt,pose,turn}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=TrafficMotion;
