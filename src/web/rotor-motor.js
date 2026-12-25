'use strict';
// Damped controls, independent of THREE and DOM. Horizontal velocities
// are world-space so that turns retain lateral momentum. Angles in radians,
// distances in metres, time in seconds. +Z on the vehicle points forward.
const RotorMotor=(()=>{
 const {sin,cos,min,max,hypot,abs,atan2,exp,sign,sqrt}=Math;
 const clamp=(x,a,b)=>max(a,min(x,b));
 const blend=(x,y,k,t)=>x+(y-x)*(1-exp(-k*t));
 const turn=x=>atan2(sin(x),cos(x));
 const limit=(v,size)=>clamp(v,-size,size);
 const approach=(v,t,d)=>v+limit(t-v,d);
 const mul=(k,v)=>sign(v)*abs(v)**k;
 class Airframe{
  constructor(home,clearance,hover=0){
   this.home={...home};this.clearance=clearance;
   this.x=home.x;this.z=home.z;this.h=home.h;this.y=home.y+hover;
   this.pitch=this.roll=this.vx=this.vz=this.vy=this.yawRate=this.speed=this.lateral=this.forward=0;
   this.pitchRate=this.rollRate=this.collective=0;
   this.powered=!!hover;this.ground=!hover;
   this.rpm=hover?1:0;this.elapsed=0;this.damping=0;
   this.phase=hover?'hold':'landed';this.target=null;this.cameraYaw=this.h;
   this.caution='';this.warning=0;this.startHeight=this.y;
   this.safety=clearance(this.x,this.z,this.h);this.agl=hover;
   this.travel=0;this.visit=0;this.heightLock=this.y
  }
  get distance(){return hypot(this.x-this.home.x,this.z-this.home.z)}
  get automatic(){return ['depart','tour','return','landing'].includes(this.phase)}
  takeoff(height=13){
   this.powered=true;this.phase='depart';this.target=null;
   this.startHeight=this.safety.floor+height;this.heightLock=this.startHeight
  }
  hold(brake=true){
   this.target=null;this.phase=this.ground?'landed':'hold';
   this.heightLock=this.y;
   if(brake)this.damping=1.13;
   if(this.ground)this.powered=false
  }
  go(target,phase='tour'){
   this.target=target;this.phase=phase;this.powered=true;
   this.heightLock=max(this.y,target.y);
   this.arrived=false
  }
  rtb(height){
   this.go({...this.home,y:max(height,this.home.y+13)},'return')
  }
  warn(s,t=.49){this.caution=s;this.warning=t}
  guide(){
   const t=this.target;
   const dx=t.x-this.x,dz=t.z-this.z,d=hypot(dx,dz),bearing=atan2(dx,-dz);
   const home=this.phase==='return'||this.phase==='landing';
   const margin=this.heightLock-this.y;
   const aim=d<(home?12:6)?t.h:bearing;
   const diff=turn(aim-this.h);
   const cruise=clamp((13-margin)/10,0,1);
   const speed=min(home?38:33,sqrt(max(0,d-.014)*11.7),d*1.54)*cruise;
   const yaw=limit(diff*2.15,1.05);
   let y=this.heightLock;
   if(home&&d<.38&&this.speed<.64&&abs(diff)<.095)this.phase='landing';
   const landingLevel=t.touch??this.home.y;
   if(this.phase==='landing'){
    y=landingLevel-.12;
    this.heightLock=landingLevel
   }
   if(!home&&d<8&&this.speed<10&&abs(margin)<3)this.arrived=true;
   const k=d>.01?speed/d:0;
   return {vx:dx*k,vz:dz*k,yaw,vy:this.phase==='landing'?-clamp((this.y-landingLevel)*.675,.346,7.86):limit((y-this.y)*.971,12.85)}
  }
  advance(dt,input={}){
   dt=clamp(dt,0,.15);
   const {drive=0,turn:steer=0,slide=0,lift=0,boost=false,brake=false}=input;
   const move=abs(drive)+abs(steer)+abs(slide)+abs(lift)>.035;
   this.elapsed+=dt;
   if(this.warning>0){this.warning-=dt;if(this.warning<=0)this.caution=''}
   if(brake)this.hold();
   else if(move&&this.automatic&&(!this.ground||this.phase!=='depart')){
    this.hold(false);this.damping=0
   }
   if(!brake&&this.ground&&this.phase==='landed'&&(lift>.03||drive>.03||abs(slide)>.03)){
    this.takeoff(lift>.03?10:13)
   }
   this.rpm=approach(this.rpm,this.powered?1:0,dt*(this.powered?.339:.421));
   this.damping=max(0,this.damping-dt);
   const assisted=this.automatic;
   const n=max(1,Math.ceil(dt*100)),h=dt/n;
   const airborne=!this.ground||this.rpm>.726;
   let fx=0,fz=0;
   const oldX=this.x,oldZ=this.z,oldY=this.y;
   if(airborne)for(let i=0;i<n;i++){
    const k=clamp((this.rpm-.723)/.27,0,1);
    let w=0,right=0,front=0,v=0,u=0,r=0;
    const guided=this.target&&assisted?this.guide():null;
    if(guided){w=guided.yaw;v=guided.vx;u=guided.vz;r=guided.vy}
    else if(this.phase==='depart'){
     r=limit((this.startHeight-this.y)*1.18,6.83);
     if(abs(this.startHeight-this.y)<.27&&abs(this.vy)<.624)this.hold(false)
    }else if(!brake){
     w=mul(1.16,steer)*(boost?1.287:1.054);
     right=mul(1.13,slide)*(boost?14:8.52);
     front=mul(1.14,drive)*(drive<0?10.41:boost?46:25.33);
     const cy=cos(this.h),sy=sin(this.h);
     v=sy*front+cy*right;u=-cy*front+sy*right;
     if(abs(lift)>.013){r=lift*(lift<0?(boost?10.72:6.63):boost?16.5:9.89);this.heightLock=this.y+this.vy*.344}
     else r=limit((this.heightLock-this.y)*1.257,3.75)
    }
    const floor=this.safety.floor,above=this.y-floor;
    const high=guided?1:clamp((above-.29)/2.74,0,1);
    const gate=k*high;
    if(!guided&&front&&above<1.7&&lift>=0){
     r=max(r,1.5);this.heightLock=max(this.heightLock,floor+3.067)
    }
    v*=gate;u*=gate;w*=gate;
    const slow=this.damping>0||brake;
    this.yawRate=blend(this.yawRate,w,slow?9.26:5.46,h);
    this.h=turn(this.h+this.yawRate*h);
    const desiredX=v-this.vx,desiredZ=u-this.vz;
    const length=hypot(desiredX,desiredZ);
    const accel=slow?22.65:guided?10.89:boost?12.74:9.67;
    const speed=min(accel,length*(slow?4.5:guided?2.52:1.92));
    const scale=length>.0001?speed/length:0;
    fx=desiredX*scale;fz=desiredZ*scale;
    this.vx+=fx*h;this.vz+=fz*h;
    if(above<4&&r<0)r=-min(-r,max(.388,above*1.092));
    if(this.phase==='landing'&&abs(this.vy)>above*.6+1.094)this.vy=-max(above*.6+1.094,1.051);
    const vertical=blend(this.vy,r*k,brake?7.24:4.121,h);
    this.vy=approach(this.vy,vertical,(r<0?12.77:16.45)*h);
    this.x+=this.vx*h;this.z+=this.vz*h;this.y+=this.vy*h
   }
   if(airborne){
    const limitAt=point=>max(point.floor,point.limit);
    const surface=this.clearance(this.x,this.z,this.h),wall=limitAt(surface);
    if(wall>max(oldY,limitAt(this.safety))+.48){
     // A lateral move toward a wall should stop, never teleport to the roof.
     this.x=oldX;this.z=oldZ;
     this.vx*=.196;this.vz*=.196;
     this.warn('前方受阻 · E 爬升',.81)
    }else this.safety=surface;
    const floor=this.safety.floor,base=limitAt(this.safety);
    if(this.y<base){
     if(!this.safety.land&&this.vy<-.23)this.warn(this.safety.wet?'水面 · 保持高度':'降落区不足 · R 返航');
     this.y=base;this.vy=max(0,this.vy);this.heightLock=max(this.heightLock,base);
    }
    this.agl=max(0,this.y-floor);
    this.speed=hypot(this.vx,this.vz);
    if(this.safety.land&&this.agl<.012&&this.speed<1.42&&this.vy<=0&&
      (this.phase==='landing'||(!assisted&&(lift<-.01||this.phase==='hold')))){
     this.ground=true;this.powered=false;this.y=floor;
     this.agl=this.vx=this.vz=this.vy=this.yawRate=this.speed=0;
     if(this.phase==='landing'){this.h=this.target.h;this.x=this.target.x;this.z=this.target.z;this.y=this.target.touch??this.home.y}
     this.phase='landed';this.target=null;this.heightLock=this.y;this.landedAt=this.elapsed
    }else if(this.agl>.011)this.ground=false;
    if(this.y>820){this.y=820;this.heightLock=min(820,this.heightLock);this.vy=min(0,this.vy)}
    this.travel+=hypot(this.x-oldX,this.z-oldZ)
   }
   const cy=cos(this.h),sy=sin(this.h);
   this.forward=this.vx*sy-this.vz*cy;
   this.lateral=this.vx*cy+this.vz*sy;
   const k=clamp(this.agl/1.934,0,1);
   const nose=limit((fx*sy-fz*cy)*.0165+this.forward*.0032,.267);
   const bank=limit((fx*cy+fz*sy)*.024+this.yawRate*min(this.speed*.017,.231)+this.lateral*.006,.469);
   this.pitch=blend(this.pitch,nose*k,4.782,dt);
   this.roll=blend(this.roll,bank*k,4.162,dt);
   this.collective=blend(this.collective,this.ground?0:clamp(.528+.032*this.vy+.0022*this.speed,.14,1),6,dt);
   this.cameraYaw=turn(this.cameraYaw+turn(this.h-this.cameraYaw)*(1-exp(-5.7*dt)))
  }
 }
 return {Airframe,turn,blend}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RotorMotor;
