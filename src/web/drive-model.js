'use strict';
// Horizontal vehicle dynamics in SI units. Compass bearing is positive clockwise from north.
// The low-speed bicycle tends to the same CG slip and turning radius as the axles at speed.
const Motor = (() => {
 const bound=(v,a,b)=>v<a?a:v>b?b:v;
 const blend=(from,to,rate,dt)=>from+(to-from)*(-Math.expm1(-rate*dt));
 const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
 const profiles={
  sedan:{name:'风行',description:'四门轿车',model:'family-sedan',front:1.475,rear:1.355,r:.334,w:.94,end:2.41,track:1.59,
   mass:1540,drive:4.12,top:22.0,reverse:5.8,steer:.612,grip:1,roll:.042,view:1.33,seat:[.37,1.209,-.554]},
  sport:{name:'凌光',description:'双门跑车',model:'supercar',front:1.275,rear:1.425,r:.345,w:1.015,end:2.3,track:1.69,
   mass:1450,drive:6.22,top:30.5,reverse:6.2,steer:.597,grip:1.13,roll:.028,view:1.11,seat:[.37,1.005,-.47]},
  sl63:{name:'奔驰 AMG SL 63',description:'V8 软顶敞篷',model:'sl63',front:1.369,rear:1.331,r:.356,w:.961,end:2.398,track:1.638,
   mass:1910,drive:6.9,top:33.8,reverse:6.12,steer:.601,grip:1.16,roll:.026,view:1.19,seat:[.37,1.126,-.532]},
  tank:{name:'曜石 X7',description:'履带坦克',tracked:true,model:null,front:2.38,rear:2.38,r:.39,w:1.815,end:3.464,track:2.927,
   mass:29400,drive:3.91,top:15.8,reverse:6.6,steer:.649,grip:1.153,roll:.017,view:2.731,seat:[-.482,2.71,-.401]},
  suv:{name:'山岚',description:'运动型多用途车',model:'suv',front:1.385,rear:1.365,r:.355,w:.966,end:2.37,track:1.62,
   mass:1840,drive:3.75,top:19.7,reverse:5.2,steer:.633,grip:.94,roll:.057,view:1.52,seat:[.37,1.373,-.375]}
 };
 const autoBands=[15.42,10.77,7.85,5.92,4.68,3.591],reverseBand=[13.71];
 // Common forces in m/s². The cruise controller can balance a grade
 // without alternating between full throttle and braking at low speed.
 const brakeRate=9.4;
 const dragAt=v=>.17+.013*v+.0037*v*v,overrun=v=>Math.min(1.08,v*.23);
 const slope=grade=>.91*9.81*bound(grade,-.24,.24);
 function pedals(car,a,grade,input){
  const v=Math.abs(car.v),p=car.spec,coast=overrun(v);
  const demand=a+dragAt(v)+coast+slope(grade);
  const power=p.drive*Math.max(.1,1-(v/p.top)**2)+coast;
  input.throttle=bound(demand/power,0,1);
  input.brake=bound(-demand/brakeRate,0,1)
 }
 const step=1/120;
 const renderedFields=['x','z','h','steer','dive','roll','v','yawRate','lateral','speedAx','bounce','rpm','brake','gas','rumble','skid','axleTravel'];
 class Car {
  constructor(type,x,z,h) {
   this.type=type;
   this.spec=profiles[type];
   this.setPose(x,z,h);
  }
  setPose(x,z,h){
   this.x=x; this.z=z; this.h=h;
   this.v=0; this.lateral=0; this.yawRate=0; this.steer=0;
   this.gas=0; this.brake=0; this.roll=0; this.dive=0;
   this.spin=0; this.axleTravel=0;this.bounce=0; this.suspensionV=0;
   this.gear=1; this.shift=0; this.accumulator=0; this.mileage=0;
   this.skid=0; this.impact=0; this.stopReason=''; this.rpm=820;
   this.speedAx=0; this.haltTime=0; this.stoppedAt=0;
   this.wet=0;this.rumble=0;
   this.keySeconds=0;this.keySign=0;this.ratio=1;this.shiftLock=0;this.clutch=1;this.prevGear=1;
   this.lastTick=null;this.renderPose=null
  }
  sync(){
   this.lastTick=null;this.renderPose=null;this.accumulator=0
  }
  remember(){
   const from=this.lastTick??={};
   for(let k of renderedFields)from[k]=this[k];
   from.spin=this.spin
  }
  visual(){
   // Draw at the fractional point between the last two 120 Hz samples.
   // Physics, telemetry and traffic contact continue to use authoritative state.
   const a=this.lastTick;
   if(!a)return this;
   const s=bound(this.accumulator/step,0,1);
   const r=this.renderPose??=Object.create(this);
   for(let k of renderedFields)r[k]=a[k]+(this[k]-a[k])*s;
   r.spin=a.spin+turn(a.spin,this.spin)*s;
   return r
  }
  local(right,forward){
   const c=Math.cos(this.h),s=Math.sin(this.h);
   return [this.x+right*c+forward*s,this.z+right*s-forward*c]
  }
  advance(dt,raw,road,contact){
   // A stalled frame cannot execute a multi-second input or tunnel through a wall.
   this.accumulator+=Math.min(Math.max(0,dt),.111);
   while(this.accumulator+1e-9>=step) {
    this.remember();
    this.integrate(step,raw,road,contact);
    this.accumulator-=step
   }
  }
  integrate(dt,input,road,contact){
   const p=this.spec, g=9.81, abs=Math.abs(this.v), sign=Math.sign(this.v);
   const L=p.rear+p.front, throttle=bound(input.throttle||0,-1,1);
   const steerInput=bound(input.steer||0,-1,1);
   const hb=!!input.hand, requested=Math.sign(throttle);
   const rough=road.rough||0;
   this.wet=blend(this.wet,road.wet||0,4,dt);
   this.rumble=blend(this.rumble,rough,7.5,dt);
   const tyreGrip=Math.max(.44,(1-.39*this.wet-.27*this.rumble)*p.grip);
   const stop=!!input.hold;
   if(requested&&requested!==this.gear&&!hb&&!stop){
    if(abs<.16){
     this.shift+=dt;
     if(this.shift>=(this.gear===1?.32:.16)){
      this.gear=requested;this.shift=0;this.gas=0;this.brake=0
     }
    } else this.shift=0
   } else this.shift=0;
   const opposing=requested!==0&&(requested!==this.gear||abs>.12&&sign!==requested);
   const press=stop||hb?1:opposing?Math.abs(throttle):input.brake||0;
   this.brake=blend(this.brake,press,press>this.brake?18:11,dt);
   const targetGas=press||stop||opposing?0:Math.abs(throttle);
   this.gas=blend(this.gas,targetGas,targetGas>this.gas?6.75:16,dt);
   // Limit steering by lateral demand at full lock. Input remains direct at parking speeds.
   const limit=p.steer/(1+abs*abs*.0128);
   // A keyboard tap is a small steering correction. With a sustained
   // key the rack still reaches full lock. Parking, cruise and analogue axes
   // keep the direct rack. The envelope is measured in physics ticks.
   let strength=1;
   const keySign=input.digital&&!hb&&this.gear>0?Math.sign(steerInput):0;
   if(!keySign||this.keySign!==keySign)this.keySeconds=0;
   this.keySign=keySign;
   if(keySign){
    this.keySeconds=Math.min(.64,this.keySeconds+dt);
    const ease=t=>t*t*(3-2*t);
    const driving=ease(bound((abs-2.72)/5.49,0,1));
    const pressTime=bound(this.keySeconds/(.23+.183*driving),0,1);
    strength=1-driving*(1-ease(pressTime))*.763;
   }
   const goal=steerInput*limit*strength;
   const stepAngle=bound((goal-this.steer)*(steerInput?7.6:9.5),-1.75,1.75)*dt;
   this.steer+=stepAngle;
   if(Math.abs(this.steer)<.0001&&!steerInput)this.steer=0;
   const priorYaw=this.yawRate;
   const top=(this.gear<0?p.reverse:p.top*(input.boost?1.32:1))*(1-this.rumble*(p.tracked?.23:.69));
   const power=p.drive*(input.boost?1.18:1)*(this.gear<0?.68:1);
   const drag=dragAt(abs)+this.rumble*(.37+.078*abs);
   const grade=road.pitch||0;
   const brakeForce=(hb?6.5:brakeRate)*this.brake;
   const thrust=power*this.gear*this.gas*Math.max(0,1-(abs/top)**2);
   const coast=drag+(1-this.gas)*overrun(abs)+Math.max(0,abs-top)*1.03;
   let ax=bound(thrust-slope(grade)-sign*(coast+brakeForce),-g*tyreGrip,g*tyreGrip);
   let vx=this.v+ax*dt;
   if( (sign&&Math.sign(vx)!==sign) || (abs<.12&&(!targetGas||this.brake>.21)) || (abs<.003&&this.gas<.04))vx=0;
   if(targetGas&&Math.abs(this.v)<.14&&Math.sign(vx)!==this.gear)vx=0;
   if(stop&&abs<.28)vx=0;
   ax=(vx-this.v)/dt;
   // Tire slip angles in the vehicle frame, front steering and rear handbrake.
   const fz=g*tyreGrip;
   const loadF=bound((p.rear-.44*ax/g)/L,.31,.68),loadR=1-loadF;
   const inv=1/Math.max(2.8,abs);
   const slipF=sign*this.steer-Math.atan((this.lateral+p.front*this.yawRate)*inv);
   const slipR=-Math.atan((this.lateral-p.rear*this.yawRate)*inv);
   const lateralGrip=fz*Math.sqrt(Math.max(.25,1-(.72*ax/fz)**2));
   const front=lateralGrip*loadF*Math.tanh(12.1*slipF);
   const rear=lateralGrip*loadR*Math.tanh(15.3*slipR)*(hb?.36:1);
   const curve=Math.tan(this.steer)/L;
   const blendSpeed=bound((abs-2.8)/5.25,0,1);
   const kinetic=curve*vx;
   const inertia=(p.mass*(L*L+2.05)*.2);
   const moment=p.mass*(front*p.front-rear*p.rear);
   const dynYaw=this.yawRate+dt*(moment/inertia-(hb?.31:.55)*this.yawRate);
   const slide=this.lateral+dt*(front+rear-vx*this.yawRate);
   this.yawRate=blend(this.yawRate,kinetic,13,dt)*(1-blendSpeed)+dynYaw*blendSpeed;
   this.yawRate=bound(this.yawRate,-1.65,1.65);
   const lim=Math.max(.05,abs*(hb?.57:.32));
   this.lateral=bound(blend(this.lateral,p.rear*kinetic,17,dt)*(1-blendSpeed)+slide*blendSpeed,-lim,lim);
   if(!vx){this.lateral=0;this.yawRate=0}
   if(p.tracked){
    // Counter-running belts allow a stationary pivot. On the move the
    // turn radius opens with speed and the hull stays over the tracks.
    const lock=bound(this.steer/limit,-1,1);
    const yaw=stop||hb?0:lock*(1.096/(1+.0079*abs*abs))*(1-.138*this.wet);
    this.yawRate=blend(priorYaw,yaw,stop||hb?13:7.64,dt);
    if(Math.abs(this.yawRate)<.0003&&!steerInput)this.yawRate=0;
    this.lateral=0
   }
   const h=this.h+this.yawRate*dt*.5, cs=Math.cos(h), sn=Math.sin(h);
   const dx=(sn*vx+cs*this.lateral)*dt,dz=(-cs*vx+sn*this.lateral)*dt;
   const nh=h+this.yawRate*dt*.5;
   this.impact=Math.max(0,this.impact-dt);
   const reason=(vx||this.lateral||p.tracked&&this.yawRate)&&contact?contact(this.x+dx,this.z+dz,nh,this):'';
   if(reason) {
    if(abs>1.1&&this.impact<.01){this.suspensionV=-Math.min(1.29,abs*.12);this.impact=.42}
    this.stopReason=reason;this.stoppedAt=.65;
    vx=0;this.gas=0;this.brake=1;this.yawRate=0;this.lateral=0;
    ax=-sign*Math.min(10,abs/dt)
   } else {
    this.x+=dx;this.z+=dz;this.h=nh;
    this.spin=(this.spin+vx*dt/p.r)%(Math.PI*2);
    this.axleTravel+=vx*dt;
    this.mileage+=Math.hypot(dx,dz);
    this.stoppedAt=Math.max(0,this.stoppedAt-dt);
    if(this.stoppedAt===0)this.stopReason=''
   }
   this.v=vx;
   this.speedAx=blend(this.speedAx,ax,9,dt);
   this.skid=blend(this.skid,bound((Math.max(Math.abs(slipR),Math.abs(slipF))-.09)*4,0,1)*Math.min(1,abs*.25),10,dt);
   if(p.tracked)this.skid=0;
   this.dive=blend(this.dive,bound(this.speedAx*.0055,-.065,.034),8.1,dt);
   this.roll=blend(this.roll,bound(-this.v*this.yawRate*p.roll/g,-.087,.087),6.5,dt);
   const bump=road.bump||0;
   this.suspensionV+=dt*(122*(bump-this.bounce)-14*this.suspensionV);
   this.bounce+=this.suspensionV*dt;
   // Smooth lockup and asymmetric shift thresholds eliminate gear hunting near
   // a corner. The acceleration map represents tractive force at the wheels.
   this.shiftLock=Math.max(0,this.shiftLock-dt);
   const forward=this.gear>0;
   const bands=forward?autoBands:reverseBand;
   if(!forward||abs<.28||this.gear!==this.prevGear){
    this.ratio=1;this.shiftLock=0;this.clutch=1
   }
   this.prevGear=this.gear;
   const load=this.gas;
   const upAt=2240+load*(p===profiles.sport||p===profiles.sl63?2150:1460)+(input.boost?680:0);
   const downAt=1150+load*619;
   const wheelRPM=abs*30/(Math.PI*p.r);
   const at=wheelRPM*bands[this.ratio-1];
   if(forward&&!this.shiftLock&&abs>.5){
    let next=this.ratio;
    if(at>upAt&&this.ratio<bands.length)next++;
    if(at<downAt&&this.ratio>1&&wheelRPM*bands[this.ratio-2]<upAt-64)next--;
    if(next!==this.ratio){
     this.shiftLock=next>this.ratio?.429:.319;
     this.clutch=0;this.ratio=next
    }
   }
   this.clutch=blend(this.clutch,1,14,dt);
   const crank=wheelRPM*bands[this.ratio-1];
   const lock=bound((abs-1.3)/3.56,0,1);
   const synch=Math.max(795,crank)+(load*(1-lock)*1098+load*195);
   const rpmGoal=bound(synch+Math.max(0,synch-this.rpm)*(1-this.clutch)*.12,795,6900);
   this.rpm=blend(this.rpm,rpmGoal,this.clutch<.85?11:7.5,dt)
  }
 }
 // A passenger's head lags changes in lateral and longitudinal load.
 // Solve the critically damped response analytically at the display rate.
 // Its output is purely visual and never enters the tyre or steering model.
 class Gaze {
  constructor(){
   this.yaw=this.dx=this.dz=this.speed=0;
   this.yawV=this.dxV=this.dzV=this.speedV=0
  }
  follow(name,target,omega,dt,reset){
   const rate=name+'V';
   if(reset){this[name]=target;this[rate]=0;return}
   const d=this[name]-target;
   const move=this[rate]+omega*d;
   const decay=Math.exp(-omega*dt);
   this[name]=target+(d+move*dt)*decay;
   this[rate]=(this[rate]-move*omega*dt)*decay
  }
  frame(t,dt,mode,manual,snap=false){
   const strength=mode===1?.68:mode===2?1:0;
   const moving=bound((t.v-.35)/3.1,0,1);
   const lock=manual||t.gear<0?0:strength*moving*moving*(3-2*moving);
   const turn=t.yawRate;
   const aim=.166*Math.tanh(turn*1.34);
   this.follow('yaw',aim*lock,13.4,dt,snap);
   this.follow('dx',.031*lock*Math.tanh(t.v*turn*.184),14.8,dt,snap);
   this.follow('dz',-.032*lock*Math.tanh(t.speedAx*.22),12.1,dt,snap);
   this.follow('speed',bound(Math.abs(t.v)/18,0,1),10.4,dt,snap);
   return this
  }
 }
 return {Car,profiles,turn,blend,bound,step,Gaze,pedals}
})();
