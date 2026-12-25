'use strict';
// Three marked pedestrian crossings at Jiulonghu. The walker can wait on
// either verge. Cars and people share a reservation only while the stripes
// are occupied. All distances refer to the same world-space road centres.
const Crossings={
 lanes:[],alert:false,
 setup(add){
  this.lanes=[];this.alert=false;
  if(D.k!=='seu')return;
  for(const [i,[x,z,h,sign,person,role,face,color,pace]] of [
   [799.6,-2.786,-1.62377,1,'陆晴','校报记者','ye',0x8e535c,1.49],
   [729.116,-30.45,-.018,-1,'沈乐','建筑系学生','ning',0x395590,1.64],
   [730.711,32.09,-.0197,1,'郁文','体育社同学','jay',0xd78543,1.42]
  ].entries()){
   const c=Math.cos(h),s=Math.sin(h);
   const r=-sign*5.38,side=i===0?.61:-.39;
   const a={x:x+s*side,z:z-c*side,c,s,h,sign,r,i,timer:0,idle:0,active:false,pace,walk:0,passes:0};
   const p=a.person=add('crosswalk-'+i,person,role,face==='ye'?'hiker':'walker',a.x+c*r,a.z+s*r,h+sign*PI/2,color);
   p.face=face;p.cross=a;p.greeted=true;
   this.lanes.push(a)
  }
 },
 incoming(a,x,z,l,u,v,speed,allowed){
  const dx=a.x-x,dz=a.z-z;
  const front=dx*u+dz*v,side=dz*u-dx*v;
  if(Math.abs(side)>5.38||front<-l-1.1||front>52||Math.abs(u*a.s-v*a.c)<.575)return false;
  const gap=front-l;
  if(gap<2.14)return true;
  if(speed<.3&&gap>2.28)return false;
  if(allowed)return gap<speed*speed/6.12+speed*.47+3.86;
  return gap<speed*6.93+3.02
 },
 safe(a){
  const b=Journey.car;
  if(b){
   const rev=b.gear===-1?-1:1;
   if(this.incoming(a,b.x,b.z,b.spec.end,rev*Math.sin(b.h),-rev*Math.cos(b.h),Math.abs(b.v),Journey.auto))return false
  }
  for(const t of RoadFleet.nearby){
   if(t.hidden||Math.abs(t.x-a.x)>46||Math.abs(t.z-a.z)>46)continue;
   if(this.incoming(a,t.x,t.z,t.l,t.dx,t.dz,Math.abs(t.v),true))return false
  }
  return true
 },
 cap(x,z,u,v,l,goal,player=false){
  if(!activity)return goal;
  for(const a of this.lanes){
   if((!a.active&&!(player&&a.request))||a.sign*a.r>3.89)continue;
   const dx=a.x-x,dz=a.z-z;
   if(Math.abs(dx)>36||Math.abs(dz)>36||Math.abs(dx*v-dz*u)>5.22||Math.abs(a.s*u-a.c*v)<.62)continue;
   const gap=dx*u+dz*v;
   if(gap<-l*.16)continue;
   const target=gap-l-3.83;
   goal=Math.min(goal,target<.11?0:Math.sqrt(4.56*target))
  }
  return goal
 },
 step(dt){
  this.alert=false;
  if(!activity||!this.lanes.length)return;
  const b=Journey.car,eye=Journey.driving?b:camera.position;
  for(const a of this.lanes){
   const p=a.person;
   a.request=false;
   const dx=eye.x-a.x,dz=eye.z-a.z,d2=dx*dx+dz*dz;
   if(!a.active&&d2>92**2)continue;
   p.headTurn=0;
   if(p.inTalk||p.greeting>0){
    p.pace=0;p.greeting=Math.max(0,(p.greeting||0)-dt);continue
   }
   if(!a.active){
    const primary=a.i===0;
    const driver=Journey.driving&&b.v>.76;
    const closing=driver&&-(dx*Math.sin(b.h)-dz*Math.cos(b.h))>2;
    const arrives=closing&&d2<36**2;
    const idle=!Journey.driving&&d2<32**2;
    a.timer=Math.max(0,a.timer-dt);
    if(a.timer>0){p.h=a.h+a.sign*PI/2+.38*Math.sin(StreetLife.clock*.46);continue}
    p.h=a.h+a.sign*PI/2;
    if(arrives||idle||d2<23**2){
     a.idle+=dt;
     p.headTurn=.71*Math.sin(4.42*(a.idle+.21))
    }else a.idle=0;
    // Keep the approach clear for a single waiting person while an oncoming
    // vehicle that is too close to brake safely finishes passing. Only the
    // assisted player lane waits here. A blocked crossing eventually expires.
    if(Journey.auto&&Journey.driving&&a.idle>.42&&a.idle<9.5){
     const ahead=-dx*Math.sin(b.h)+dz*Math.cos(b.h);
     a.request=ahead>5.6&&ahead<36&&Math.abs(dx*Math.cos(b.h)+dz*Math.sin(b.h))<4.48&&
      Math.abs(Math.sin(b.h)*a.s+Math.cos(b.h)*a.c)>.77
    }
    if(a.idle<(a.request||arrives?.578:primary?2.25:3.86)||!this.safe(a))continue;
    a.request=false;
    a.active=true;a.walk=0;p.headTurn=0;p.pace=.03;p.waveAt=0;
    if(p.rig)p.rig.waving=0
   }
   a.walk+=dt;
   const pace=a.pace*Math.min(1,.45+a.walk*1.2)*(rainAmount.value?1.05:snowAmount.value?.93:1);
   let next=a.r+pace*a.sign*dt;
   const x=a.x+a.c*next,z=a.z+a.s*next;
   let occupied=false;
   if(b){
    const box=StreetLife.carBounds(b,x,z,b.h);
    occupied=Math.abs(box.lat)<b.spec.w+.426&&Math.abs(box.fwd)<b.spec.end+.512
   }
   if(occupied){
    a.held=(a.held||0)+dt;p.pace=0;
    if(a.held>1.5&&Math.abs(a.r)>2){a.sign*=-1;a.held=0}
   }else{
    a.held=0;a.r=next;p.pace=pace;
    p.h=a.h+a.sign*PI/2;p.x=x;p.z=z;
    p.y=(pedestrianY(x,z,false)??height(x,z))+.026
   }
   if(Journey.driving&&d2<32**2&&a.sign*a.r<3.89){
    const ca=Math.cos(b.h),sa=Math.sin(b.h);
    if(dx*sa-dz*ca<.3&&Math.abs(dx*ca+dz*sa)<4.96){
     this.alert=true;a.ack=d2<16**2&&b.v<2.2||a.ack;
     if(!a.warned){a.warned=true;notice(Journey.auto?'斑马线前方有行人　·　巡航减速礼让':'行人正在过街　·　注意减速')}
    }
   }
   if(a.r*a.sign>5.36){
    a.active=false;a.timer=20+a.i*7;a.idle=0;a.passes++;a.sign*=-1;
    p.pace=0;p.h=a.h+a.sign*PI/2;
    a.thanked=!!a.ack;
    if(a.ack&&p.rig){p.rig.wave();p.waveAt=StreetLife.clock+2.53}
    a.ack=a.warned=false
   }
  }
 }
};
