'use strict';
// Unify the close pedestrian and player pose, leaving seated, waving and
// conversational clips to the original mixer. The court uses Stride directly.
const Kinesthetics=(()=>{
 const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const style={
  // stance width, leading foot, relaxed shoulder angle, arm spacing
  ning:[.114,1,.048,.059],ye:[.101,-1,.065,.057],jay:[.123,1,.06,.072],
  maya:[.108,1,.073,.061],shen:[.115,-1,.031,.056],lin:[.104,-1,.062,.061],
  lan:[.108,1,.079,.078],kai:[.133,-1,.052,.094]
 };
 function init(a){
  a.casual=a.standing=0;a.photos=null;
  a.rhythm=null;a.anchorTurn=null;a.contactPose=false;
  a.turnVelocity=0;a.treads=null;a.pads=null;a.gestureWeight=0;a.contactPads=null;
  a.hairMotion?.value.set(0,0,0,0)
 }
 // Keep body heading continuous across the +/-pi cut. The shoulders
 // lead and the stance narrows while turning, so reversing direction
 // never exchanges the two feet in one frame.
 function turn(a,target,walking,dt){
  if(dt<=0)return;
  let error=Motor.turn(a.heading,target);
  const power=walking?16:10;
  // A 180 degree reversal has two equal routes. Turn toward the free
  // side so the next stance foot can stay clear of the opposite knee.
  if(Math.abs(error)>Math.PI-.004&&a.pads&&Math.abs(a.turnVelocity)<.4){
   const leftPhase=a.pads.feet[0].phase;
   error=leftPhase>.70||leftPhase<.2?Math.PI:-Math.PI
  }
  const limit=walking?10.8:7.9;
  const speed=clamp(error*power,-limit,limit);
  const next=Motor.blend(a.turnVelocity||0,speed,walking?25:24,dt);
  const angle=(next+(a.turnVelocity||0))*.5*dt;
  const step=error*angle>=0?clamp(angle,-Math.abs(error),Math.abs(error)):angle*.48;
  a.heading+=step;a.turnVelocity=step===error?0:next
 }
 function advance(p,dist,dt,drift,reset=false){
  const k=p.frameScale||1;
  if(reset){
   p.restSide=0;p.coasting=false;p.lastSpeed=0;
   p.gaitSpeed=p.cycle=p.strength=p.strafe=p.tilt=p.jog=p.push=p.lateral=0;p.front=p.forward=1;
   if(p.self&&!p.studio)SmartFeet.ground(p,Stride.distance(0,1.84*k));
   return
  }
  const rate=dt>0?clamp(dist/dt,0,8.64):0;
  const moving=rate>.074;
  const desired=moving?rate:0;
  const old=p.gaitSpeed||0,difference=Motor.blend(old,desired,22,dt)-old;
  p.gaitSpeed=old+clamp(difference,-dt*27,dt*31);
  p.push=dt>0?ease((p.gaitSpeed-old)/(dt*28)):0;
  const state=CampusGait.weight(lerp(p.gaitSpeed,rate,.53),k);
  // Walking and running have different contact times. Cross the
  // double-support boundary over several frames, even on a short tap.
  const jog=p.jog??state;
  p.jog=jog+clamp(Motor.blend(jog,state,21,dt)-jog,-dt*6.7,dt*7.9);
  // Recognise a released key while the controller is still coasting.
  // Holding a slow stick setting does not initiate a stop.
  const prev=p.lastSpeed||0;
  const released=rate<1.8&&rate<prev&&Math.abs(rate-prev*Math.exp(-12*dt))<.015+.014*prev;
  p.lastSpeed=rate;
  p.coasting=!moving||released||!p.self&&rate<.75&&rate<old*.903;
  const weight=p.coasting&&!p.flight?0:moving?ease((rate-.074)/.67):0;
  const amount=p.strength||0;
  // Begin over the foot already in front. The trailing leg can then
  // swing forward on the first step without exchanging the two shoes.
  if(moving&&(!amount||amount<.45&&p.restSide&&!p.coasting)){
   const lead=(amount&&p.restSide)||p.startSide||(style[p.face]||style.ning)[1];
   p.cycle=Math.floor(p.cycle||0)+.153+(lead>0?.5:0)
  }
  p.restSide=0;
  p.strength=amount+clamp(weight-amount,-dt*CampusGait.stopRate,dt*5.2);
  const span=CampusGait.distance(p.gaitSpeed,k);
  const length=p.self&&!p.studio?SmartFeet.ground(p,span):span;
  const slipping=1-.74*ease(amount);
  const reach=lerp(length,CampusGait.distance(rate,k),slipping*(p.flight?0:1));
  const delta=moving?dist/reach:0;
  p.cycle=(p.cycle||0)+delta;
  if(p.flight&&delta)SmartFeet.sync(p,delta);
  const side=moving?-Math.sin(drift):0;
  const front=moving?Math.cos(drift):1;
  p.forward=Motor.blend(p.forward??1,front,21,dt);
  p.lateral=Motor.blend(p.lateral||0,side,23,dt);
  p.strafe=Motor.blend(p.strafe||0,p.lateral,24,dt);
  p.front=Motor.blend(p.front??1,p.forward,23,dt);
  p.tilt=Motor.blend(p.tilt||0,moving?clamp(drift,-.372,.372):0,11,dt)
 }
 function pedestrian(a,p,dt){
  if(!a.fit||a.simple||p.bike||p.seated||a.cycle)return;
  if(p.self||p.responding)return p;
  if(!p.walker&&!p.companion&&!p.cross&&!p.site)return;
  const k=clamp(a.legScale,.81,1.14);
  const state=a.rhythm??={self:false,groundProbe:false,px:p.x,pz:p.z,frameScale:k,
   gaitSpeed:p.pace||0,strength:p.pace?1:0,cycle:(p.step||0)%1};
  let dx=p.x-state.px,dz=p.z-state.pz,dist=Math.hypot(dx,dz);
  state.px=p.x;state.pz=p.z;
  if(dist>2||dt<.0001)dist=0;
  let rate=dist/Math.max(.001,dt);
  if(p.inTalk||p.wait||rate>8.4){rate=0;dist=0}
  const moving=rate>.081;
  const drift=moving?Motor.turn(a.heading,Math.atan2(dx,-dz)):0;
  advance(state,dist,dt,drift);
  return state
 }
 // With no translation, alternate a short step instead of spinning both
 // shoes in place along with the camera.
 function pivot(a,p,move,dt){
  let pair=a.anchorTurn;
  if(!pair||move>.42||p.studio){
   if(!pair)pair=a.anchorTurn={yaw:[0,0],phase:0,foot:0,stepHeight:[0,0]};
   pair.yaw[0]=pair.yaw[1]=a.heading;
   pair.stepHeight[0]=pair.stepHeight[1]=pair.phase=0;
   return pair
  }
  const yaw=a.heading;
  if(!pair.phase){
   const angle=pair.yaw.map(x=>Motor.turn(x,yaw));
   const n=Math.abs(angle[0])>Math.abs(angle[1])?0:1;
   if(Math.abs(angle[n])>.189){
    pair.foot=Math.abs(angle[0]-angle[1])<.05?(angle[n]>0?1:0):n;
    pair.phase=.0001;pair.from=pair.yaw[pair.foot]
   }
  }
  if(pair.phase){
   const n=pair.foot,rad=Motor.turn(pair.from,yaw);
   pair.phase=Math.min(1,pair.phase+dt*(5.22+1.59*Math.min(2,Math.abs(rad))));
   const u=ease(pair.phase);
   pair.yaw[n]=pair.from+rad*u;
   pair.stepHeight[n]=.052*Math.sin(PI*u);
   if(pair.phase>=1)pair.phase=0
  }
  return pair
 }
 // Sample the waist at the base of the palm, thumb and fingertips once per
 // outfit. For cropped tops include the uncovered midriff in the same fit.
 function seamAt(a,sign){
  const key=(a.guest||a.fit)+'/'+a.outfit+'/'+sign;
  if(waists.has(key))return waists.get(key);
  const hip=Wardrobe.models.get(a.fit).joints.hips[1];
  const levels=[.036,.096,.147].map(y=>hip+y*a.legScale);
  const rings=[[],[],[]];
  for(const [mesh,g] of a.cuts){
   if(!mesh.visible||!mesh.isSkinnedMesh)continue;
   const m=mesh.material.userData;
   if(!m.garment&&!m.pace&&mesh.material.name!=='hands')continue;
   const p=g.attributes.position.array,index=g.index.array;
   for(let i=0;i<index.length;i+=3){
    let A=index[i+2]*3;
    for(let j=i;j<i+3;j++){
     const B=index[j]*3;
     if(p[A+1]<levels[2]&&p[B+1]>=levels[0])for(let n=0;n<3;n++){
      const h=levels[n];
      if(p[A+1]>h||p[B+1]<=h)continue;
      const t=(h-p[A+1])/(p[B+1]-p[A+1]);
      const x=lerp(p[A],p[B],t)*sign,z=lerp(p[A+2],p[B+2],t);
      if(x>.035&&x<.255&&Math.abs(z)<.26)rings[n].push({x,z})
     }
     A=B
    }
   }
  }
  const support=(q,points=rings[1])=>{
   let best=-1;
   let top={x:.143,z:.044};
   for(let p of points){
    let d=p.x+q*p.z;
    if(d>best){best=d;top=p}
   }
   return top
  };
  const left=support(.152),right=support(.504),anchor=support(.336);
  const x=(left.x+right.x+anchor.x*3)*.2,z=(left.z+right.z+anchor.z*3)*.2;
  const extent=ring=>{
   const p=support(.47,ring);
   return p.x+.47*p.z
  };
  const flare=clamp((extent(rings[0])-extent(rings[2]))/(levels[2]-levels[0]),-.247,.364);
  const params={position:new V(x*sign,.096*a.legScale,z),flare};
  waists.set(key,params);
  return params
 }
 const waists=new Map();
 function restHand(a,b,r,root,target,grasp){
  if(!b.handAtHip)return;
  const w=b.handAtHip,side=b.k;
  const {position,flare}=seamAt(a,side),center=position.clone();
  const f=new T.Euler(r.lean*.42,.72*r.pelvisYaw+.28*r.twist,r.pelvisRoll*.618,'YXZ');
  const fitted=FaceStudio.female(a.fit),cropped=a.outfit===2&&fitted;
  const fittedSuit=a.outfit===14||!fitted&&a.outfit===9;
  const active=[11,12,13,15].includes(a.outfit);
  const turnOut=fittedSuit?.121:active?.109:a.outfit===16?.047:0;
  const tilt=.373-.432*flare-(cropped?.18:turnOut);
  const toward=new V(-side*tilt,-.862,.772).normalize().applyEuler(f);
  const normal=new V(side*.948,0,.318).applyEuler(f);
  const pivot=root.worldToLocal(Posture.pos(a,'hips'));
  const pressure=(fitted?.033:.035)-.003*flare-(a.outfit>4?.0024:0)
   +(fittedSuit?(fitted?.008:.014):active?.007:a.outfit===10&&fitted?.006:a.outfit===16?.005:0)
   +(a.outfit===12?.003:a.outfit===13?.001:a.outfit===15?.011:0);
  const outer=fitted&&(a.outfit===4||a.outfit===8);
  const turn=outer&&side>0?.012*ease((r.pelvisYaw-.046)/.128):0;
  const fixed=center.applyEuler(f).add(pivot).addScaledVector(normal,pressure-turn).addScaledVector(toward,-.089*a.armScale);
  fixed.x+=side*.025*w*(1-w);
  target.lerp(fixed,w);
  grasp.lerp(toward.multiplyScalar(.156),w)
 }
 // Blend a small library of poses into the same IK targets used by the
 // walking rig. Ramps are time-based. Hands travel in an arc in front of
 // the torso so the wrist cannot take the shortest path through the jacket.
 function character(a,p,r,t,move,dt){
  const calm=1-move,owner=a.owner||p;
  const quiet=!owner.inTalk&&!owner.companion&&!a.waving&&!p.flight&&Math.abs(a.turnVelocity||0)<.25;
  const rest=quiet&&move<.018&&!owner.studio&&!owner.site;
  a.standing=rest?(a.standing||0)+dt:0;
  const fade=calm*(1-ease(a.gestureWeight||0));
  const settle=rest?Math.max(0,(a.standing-5.7))%19:0;
  const casual=ease(settle/.91)*ease((4.39-settle)/1.185);
  a.casual=Motor.blend(a.casual||0,casual,7.71,dt);
  const photos=owner.studio&&owner.gallery;
  const left=['lin','jay','maya','kai'].includes(a.fit)?1:-1;
  const time=owner.galleryTime||0;
  const pulse=(t,span)=>ease((t+.02)/.692)*ease((span-t)/.656);
  const k=time%12.9;
  const beat=photos?pulse(k,4.279):0;
  const proud=photos?pulse(k-4.296,4.282):0;
  const final=photos?pulse(k-8.6,4.273):0;
  const spring=photos?1:1-Math.exp(-11.7*dt);
  const pose=a.photos??={peace:0,thumb:0,hip:0};
  pose.peace=lerp(pose.peace,beat,spring);
  pose.thumb=lerp(pose.thumb,proud,spring);
  pose.hip=lerp(pose.hip,final,spring);
  const v=pose.peace*fade,h=pose.thumb*fade,j=pose.hip*fade,wait=a.casual*fade;
  const turn=v+h+j;
  r.headBank+=left*(.112*v+.079*j-.031*h);
  r.headPitch+=-.064*v+.037*h+.069*j;
  r.headYaw-=left*(.095*j+.031*v-.062*h);
  r.twist+=left*(.111*v+.183*j+.093*h+.052*wait);
  r.pelvisYaw+=left*(.196*j-.068*v+.137*h);
  r.pelvisRoll-=.044*left*j;
  r.pelvis.x+=left*(.024*v-.036*j);
  r.sway+=left*(.041*j-.038*v);
  if(turn>.1&&a.mood)a.mood.value.z=Math.max(a.mood.value.z,.747+.146*v+.079*h+.038*j);
  for(let b of r.side){
   const sign=b.k,isMain=sign===left;
   const peace=isMain?v:0,thumb=isMain?h:0;
   const hip=clamp((isMain?j:v+j+wait),0,1);
   const coat=a.outfit===4||a.outfit===3||a.outfit===14||a.fit==='jay'&&a.outfit===1;
   const wide=coat?.051:a.fit==='kai'?.015:0;
   b.peace=peace;b.thumb=thumb;b.handAtHip=hip;
   const strike=(weight,x,y,z,rx,ry,rz,px,py,pz)=>{
    if(weight<.00001)return;
    const arc=4*weight*(1-weight);
    b.arm.lerp(new V(x*sign,y,z).add(b.shoulder),weight);
    b.arm.x+=sign*.044*arc;
    b.arm.z+=arc*(hip?.084:.194);
    const grab=new V(sign*rx,ry,rz);
    b.grab.lerp(grab,weight);b.grab.z+=.122*arc;
    b.hint.lerp(new V(px*sign,py,pz),weight);
    b.shrug+=sign*weight*(hip?.015:.047)
   };
   strike(hip,.029+wide,-.384+.014*Math.sin(t*1.368),.121+wide,-.099,-.158,.039,.892,-.44,-.366);
   strike(thumb,.004,-.126,.405,-.023,.076,.129,.662,-.81,-.279);
   strike(peace,-.013,.047+.012*Math.cos(2.85*t),.226,-.033,.16,.009,.848,-.884,.034)
  }
 }
 // The hands follow the upper arm, elbow and wrist in succession. Blend
 // angles, rather than positions, so the elbow can open back out during a
 // stop without snapping from a straight arm into a tight running pose.
 const carriage={
  // pendulum length, resting flexion, timing, inward reach at the apex
  ning:[.994,.403,.027,.963],ye:[.931,.445,.004,1.07],
  jay:[1.035,.388,.089,.886],maya:[.983,.461,-.046,1.14],
  shen:[.921,.374,-.053,.951],lin:[.947,.425,.064,1.03],
  lan:[1.059,.473,.047,.842],kai:[1.024,.421,-.013,.819]
 };
 function swing(a,p,b,t,move,relax,lead,weight,space,breath,speed){
  const [span,bend,phase,inset]=carriage[a.fit]||carriage.ning;
  const k=b.k,jog=p.jog??ease((speed-1.63)/1.42);
  const sprint=ease((speed-3.22)/4.34);
  const side=p.strafe||0,front=p.front??1,sideway=Math.abs(side);
  const walk=move*ease(speed/.91),still=1-walk;
  const bulky=a.outfit===7?.042:[6,9,10].includes(a.outfit)&&FaceStudio.female(a.fit)?.079:a.outfit===8?.025:a.outfit===14||a.outfit===9?.039:a.outfit===16||a.outfit===15?.047:a.outfit===10?.016:a.outfit>=11?.027:0;
  const elbow=.013*Math.sin(1.71*t+.81*k);
  const reach=space+.014*k*weight+bulky;
  const beat=b.phase*2*PI+phase+.028*k*lead+.176*jog;
  const wave=-Math.cos(beat),lag=Math.sin(beat-.28);
  const drive=wave*front,back=.5-.5*drive,forward=.5+.5*drive;
  const stride=ease(((p.gaitSpeed||0)-.66)/1.27);
  // At pace the elbow opens on the way back. On recovery the lead
  // wrist rises before the shoulder reaches the top of its swing.
  // Scale this drive with forward progress so pivots still have room.
  const pump=jog*ease((front-.27)/.65);
  const race=pump*ease((speed-3.61)/2.51);
  const arc=span*(.215+.13*stride+.285*jog+.188*sprint+.062*pump+.117*race);
  const rear=-.108-.168*jog-.009*sprint+.033*pump+.063*race;
  const upper=still*(.068+.036*k*lead+elbow-bend*.467)+
   walk*(rear+arc*drive-(.019+.017*jog)*Math.sin(2*beat-.23)*front);
  const flex=still*(bend-.046*k*lead+.014*breath)+walk*(
   .328+.97*jog+.091*sprint+.064*jog*forward*forward+.093*drive-(.091+.047*jog)*lag*front+
   (.114*pump+.147*race)*forward*forward-(.042*pump+.166*race)*back*back);
  const roll=.067*lag*walk*front;
  const toward=upper+flex;
  const width=.123+.052*jog*back+.036*lag+.043*sideway+bulky*(1.38-.73*jog);
  const sweep=.062*side*wave;
  const spread=k*(still*(.156+reach*1.016)+walk*width)+walk*sweep;
  const cross=k*(still*(reach*2.157-.178)+walk*(.018+bulky*(1-.774*jog)
   -.031*jog-(.121+.182*jog)*inset*forward*forward))+walk*sweep*1.31;
  const h=Math.sqrt(1-spread*spread),f=Math.sqrt(1-cross*cross);
  b.hint.set(spread,-h*Math.cos(upper),h*Math.sin(upper));
  b.arm.copy(b.shoulder).addScaledVector(b.hint,.343);
  b.arm.x+=cross*.301;b.arm.y-=.301*f*Math.cos(toward);b.arm.z+=.301*f*Math.sin(toward);
  const axis=toward+still*(-.138+elbow)-walk*(.084+.077*Math.sin(beat+.371)*front-.021*jog+
   .095*race*forward*forward);
  b.grab.set(cross-k*(.059*still+.031*walk),-f*Math.cos(axis),f*Math.sin(axis)).multiplyScalar(.148);
  b.drive=drive*walk;
  b.shrug=k*(.009*breath*relax+.013*weight*relax+(.021+.023*jog)*walk*forward*forward-.012*roll);
  b.clavicle=-k*walk*((.038+.072*jog)*drive+.031*jog*lag*front);
  b.sleeve=k*(.083*still+walk*(.056+.069*jog-.063*drive))+roll;
  b.roll=roll+.029*k*walk*lag;
  b.squeeze=walk*(.086*jog+.027)*Math.sin(beat-.94)*front;
  if(b.take)b.take.fill(0);
  if(typeof Capture!=='undefined')Capture.locomotion(a,p,b,walk,jog,sprint,bulky)
 }
 // Roll through the toe before the leg leaves the ground. The shoe's
 // sampled support curve moves the ankle forward and up under that toe.
 // This keeps the knee from locking when accelerating across toe-off.
 function rollOff(b,p,run){
  if(run<=0||p.flight||b.sole.x<=0)return;
  const u=b.phase-b.stance,air=u/(1-b.stance);
  const weight=run*ease(b.sole.x/.361);
  const at=(u-.029)/.069;
  const pitch=(.162+.291*(1-run)+.139*(p.push||0))*Math.exp(-at*at);
  b.sole.x+=weight*pitch;
  // The curved sole still carries the heel for a short interval as
  // the toe unloads. Keep the knee bent through that transfer.
  const lift=(u+.014)/.114;
  b.sole.x+=run*.096*ease((run-.04)/.12)*ease(b.sole.x/.29)*Math.exp(-lift*lift);
  b.clearance+=run*.009*ease(air/.13)*ease((.325-air)/.202)
 }
 function blend(a,p,r,move,run,dt){
  const [gap,lead,tiltX,space]=style[a.fit]||style.ning;
  p.startSide=lead;
  const t=a.elapsed+(a.expressionPhase||0),relax=1-move;
  const breath=Math.sin(t*1.766)+.218*Math.sin(t*2.78+.623);
  const weight=Math.tanh(1.87*Math.sin(t*.952+.4))*.69+.31*lead;
  const support=pivot(a,p,move,dt);
  const bend=.023*weight;
  const speed=(p.gaitSpeed||0)/(p.frameScale||1);
  const beat=(p.cycle||0)*2*PI;
  const supportPhase=2*beat-2*PI*r.side[0].stance;
  // The trunk folds slightly under loading. The shoulders tilt in
  // counterpoint to the pelvis while the gaze stays on the horizon.
  const load=(.011*move+.018*run)*Math.cos(supportPhase-.418);
  r.lean=lerp(.017+.0059*breath,r.lean,move)+load;
  r.pelvisYaw=lerp(-lead*.058+.039*weight,r.pelvisYaw,move);
  r.pelvisRoll=lerp(bend,r.pelvisRoll,move);
  r.sway=lerp(-bend*.71,r.sway,move)-(.009*move+.017*run)*Math.cos(beat-.269);
  r.twist=lerp(lead*tiltX+.022*Math.sin(.786*t),r.twist,move);
  r.pelvis.set(
   lerp(weight*.032,r.pelvis.x,move),
   lerp(1.006+.0033*breath-.007*(1.-weight*weight),r.pelvis.y,move),
   lerp(-.011+.0036*breath,r.pelvis.z,move)
  );
  // Flex the hips through landing rather than forcing the ankle away
  // from its contact point when the requested step exceeds leg length.
  if(!p.flight)r.pelvis.y-=.0126*run*(1+Math.cos(2*beat+.579));
  // During a sudden walk-to-run transition, support time still belongs
  // to the previous gait. Bound the stride until the heel can recover.
  const reach=Stride.distance(speed)*r.side[0].stance;
  const bound=.926+.068*(1-run),excess=Math.max(0,reach-bound);
  const step=p.flight||!excess?1:(bound+.064*Math.tanh(excess/.064))/reach;
  r.breathe=breath*relax;
  r.headPitch=.012+.011*Math.sin(t*1.238)*relax-.241*load+.007*run*Math.sin(supportPhase-.488);
  r.headYaw=(.054*Math.cos(.865*t+.75)+.025*Math.sin(t*1.65))*relax;
  r.headBank=.017*relax*Math.sin(.89*t+1.3);
  for(const b of r.side){
   const k=b.k,n=+(k>0);
   const delta=clamp(Motor.turn(support.yaw[n],a.heading),-.54,.54);
   const x=k*gap,z=-.021+k*lead*.054;
   const sx=Math.cos(delta)*x+Math.sin(delta)*z,sz=Math.cos(delta)*z-Math.sin(delta)*x;
   b.homeX=sx;b.homeZ=sz;
   b.foot.x=lerp(sx,b.foot.x,move);
   b.foot.z=lerp(sz,(b.foot.z-b.rock+.019)*step+b.rock-.019,move);
   b.rock*=move;
   b.clearance=lerp(support.stepHeight[n],b.clearance,move);
   b.sole.x*=move;
   rollOff(b,p,run);
   b.sole.y=lerp(.142*k+delta,b.sole.y,move);
   b.kneePole.x=lerp(.078*k+delta*.544,b.kneePole.x,move);
   swing(a,p,b,t,move,relax,lead,weight,space,breath,speed)
  }
  if(typeof Capture!=='undefined')Capture.trunk(p,r,move,run);
  CampusGait.pose(a,p,r,move);
  CampusGait.plant(a,p,r,move,dt);
  character(a,p,r,t,move,dt);
  return r
 }
 return {init,pedestrian,blend,turn,advance,restHand}
})();

// The campus rigs use a heel-strike phase and +Z forward. The field/court
// skeleton keeps its own contact timings. All distances here are in metres.
const CampusGait=(()=>{
 const {sin,cos,abs,min,max,sqrt,PI}=Math,rad=PI/180,stopRate=3.41;
 const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x));
 // Periodic cubic interpolation. The derivative is shared by both sides
 // of each key, including at the wrap. Limit overshoot near flat soles.
 function curve(y){
  const n=y.length,m=y.map((v,i)=>{
   const a=v-y[(i+n-1)%n],b=y[(i+1)%n]-v;
   return a*b>0?2*a*b/(a+b):0
  });
  return t=>{
   const f=n*(t-Math.floor(t)),i=Math.floor(f),j=(i+1)%n,u=f-i;
   return lerp(y[i],y[j],u*u*(3-2*u))+u*(1-u)*((1-u)*m[i]-u*m[j])
  }
 }
 // Hand-tuned landmarks, every 5% of the stride, in degrees. Positive
 // pitch rolls the shoe toward the toe. Joint timing checked against
 // Fukuchi, Fukuchi & Duarte (Figshare 5722711.v6 and 4543435.v5).
 // Running height is the pelvis offset in metres, once per step.
 const walkPitch=curve([-18,-7,-1,0,0,0,0,.3,1.2,3.7,9.8,23,46,54,49,39,24,7,-6,-15]);
 const runPitch=curve([-10,-3,0,0,.7,7,22,43,58,69,79,85,84,80,71,57,38,17,1,-9]);
 const walkBend=curve([9,13,17,18,16,12,10,8,8,10,13,20,34,52,61,62,54,39,22,11]);
 const runBend=curve([18,29,37,43,41,33,22,17,21,33,54,75,93,104,104,95,79,58,31,13]);
 const runHip=curve([28,26,26,24,16,5,-6,-13,-15,-13,-9,-4,5,17,30,39,43,44,40,34]);
 const flightLift=curve([0,0,0,0,0,0,0,0,0,0,0,0,0,.022,.029,.022,.012,.014,.029,.016]);
 const runHeight=curve([-.074,-.076,-.082,-.08,-.078,-.065,-.033,-.010,-.013,-.041]);
 function distance(v,k){
  const ref=Stride.distance(v,1.84*k);
  const short=smooth((.917-k)/.131)*smooth((v-1.11)/.667);
  const transition=smooth((v-1.46)/.5)*(1-smooth((v-2.1)/.48));
  return ref*(1-short*(.045+.034*smooth((v-1.4)/.43))-.031*transition)
 }
 function weight(speed,k){
  // A short frame does not turn a normal indoor pace into a running pose.
  return smooth((speed/(.78+.22*k)-1.79)/.92)
 }
 function pose(a,p,r,move){
  const jog=p.jog||0,k=p.frameScale||1,v=p.gaitSpeed||0;
  // During a pivot keep the loaded knee relaxed and aim the swinging
  // leg along the new heading as soon as the torso has caught up.
  const forward=r.align=smooth(((p.front??1)-.32)/.56);
  const w=move*(.91+.09*forward)*
   (p.flight?smooth((p.edge-.95)/1.08):1);
  r.level=w;
  if(!w)return;
  const wind=(p.cycle||0)*2*PI,pace=smooth((v-.69)/1.06);
  const fast=smooth((v-2.42)/2.79),sprint=smooth((v-3.48)/2.95);
  const stride=(p.flight?p.span:distance(v,k))/k;
  const walkTime=.622-.037*pace,runTime=.344-.088*fast-.04*sprint;
  const groundTime=lerp(walkTime,runTime,jog);
  // Speed can change faster than the contact duration. Limit reach.
  const span=min(stride,(1.006-.083*jog)/groundTime);
  const drive=15*smooth((v-3.33)/1.53)-12*(1-smooth((v-2.46)/.96));
  const drift=clamp(p.strafe||0,-1,1),spec=Wardrobe.models.get(a.fit);
  const beat=cos(wind-.11),balance=cos(wind-1.59);
  r.pelvisYaw=lerp(r.pelvisYaw,beat*(.074+.055*pace-.037*jog),.82*w);
  r.pelvisRoll=lerp(r.pelvisRoll,-(.052-.022*jog)*cos(wind-1.13),.87*w);
  r.twist=lerp(r.twist,-(.085+.064*jog)*cos(wind-.26),.49*w);
  r.sway=lerp(r.sway,.026*cos(wind-1.07),.76*w);
  r.pelvis.x+=w*balance*(.004-.003*jog);
  r.pelvis.z=lerp(r.pelvis.z,-.012-.009*jog,w);
  r.lean=lerp(r.lean,.043+.077*jog+.045*sprint+.008*cos(2*wind-.84),.63*w);
  const effort=forward*w*jog*(p.flight?.4:1);
  r.lean+=effort*(.021+.083*sprint+.019*cos(2*wind-1.33));
  r.twist-=effort*(.012+.019*sprint)*cos(wind-.188);
  r.headPitch-=.017*effort;
  for(const b of r.side){
   const u=b.phase,sg=b.k;
   // During braking, limit the increase in stance time so the rear
   // leg can still roll off the toe and finish the current step.
   const last=!p.flight&&a.pads?.feet[sg>0?0:1];
   const duty=last?.move>.96&&move>.96&&u>last.phase&&last.stance
    ?min(groundTime,last.stance+.324*(u-last.phase)):groundTime;
   // Map both sets of keys to the same heel strike and toe-off. Keep
   // the sole fixed in the world until the ankle rolls over its toe.
   const air=max(0,(u-duty)/(1-duty)),lift=sin(PI*air);
   const t=u<duty?.6*u/duty:.6+.4*air;
   const tr=u<duty?.34*u/duty:.34+.66*air;
   const recover=tr-(.013+.061*fast)*lift*lift;
   const pitch=rad*lerp(walkPitch(t)*(.84+.19*pace),runPitch(recover)+sprint*8*lift,jog);
   const shoe=b.shoe=SmartFeet.envelope(spec,sg);
   const heelFit=clamp(SmartFeet.soleAt(shoe,-.34)-SmartFeet.soleAt(shoe,0)-.009,-.023,.011);
   const lead=span*lerp(duty,groundTime,smooth((air-.086)/.634))*lerp(.214/walkTime,.351+.009*sprint,jog)+heelFit*lerp(.772,.48,jog)/k;
   const cross=smooth(air+lerp(.25,-.375,jog)*air*(1-air));
   const travel=lead-span*u+span*cross;
   const width=.060-.017*jog+.013*lift*lift;
   const arc=lerp(flightLift(t),.077*lift*lift,jog);
   b.correction=0;b.lead=lead*k;b.heelPitch=rad*lerp(-18*(.84+.19*pace),-10,jog);
   b.legTime=recover;b.walkTime=t;b.air=air;
   b.bend=rad*lerp(walkBend(t)*(.86+.17*pace),runBend(recover)+drive*lift*lift,jog);
   b.foot.x=lerp(b.foot.x,sg*width+drift*travel*.64,w);
   b.foot.z=lerp(b.foot.z-b.rock,travel*(p.front??1),w);
   b.rock=0;
   b.sole.x=lerp(b.sole.x,pitch*(.48+.52*forward),w);
   b.sole.y=lerp(b.sole.y,sg*(.096-.038*jog)+drift*.32,w);
   b.clearance=lerp(b.clearance,arc,w);
   if(!p.flight){b.stance=lerp(b.stance,duty,w);b.loaded=u<b.stance}
   b.kneePole.x=lerp(b.kneePole.x,sg*.088+drift*.65,w)
  }
 }
 // Track the centre of the planted sole in world space. Release the
 // correction gradually, taking the ankle roll out of the measurement.
 function plant(a,p,r,move,dt){
  r.settle=0;
  if(p.flight||p.studio||dt<=0||dt>.12){a.pads=null;return}
  const state=a.pads??={feet:[{},{}]},k=p.frameScale||1;
  const root=a.root,{x,z}=root.position,c=cos(root.rotation.y),s=sin(root.rotation.y);
  const spin=smooth((abs(a.turnVelocity||0)-1.02)/6.68);
  const pivot=state.pivot=Motor.blend(state.pivot||0,spin,16,dt);
  const turn=1-.24*pivot;
  // When the support interval changes during a walk/run transition,
  // finish the current push on the same spot before releasing the toe.
  const run=p.jog||0,speed=p.gaitSpeed||0;
  const shift=max(smooth((abs(run-(state.jog??run))/dt-.14)/1.83),
   run*smooth((abs(speed-(state.speed??speed))/dt-1.48)/6));
  const change=state.change=max(shift,(state.change||0)-dt*6.3);
  state.jog=run;state.speed=speed;
  const mx=x-(state.x??x),mz=z-(state.z??z),travel=Math.hypot(mx,mz);
  const direction=travel>.0001?(s*mx+c*mz)/travel:1;
  const yaw=Motor.turn(state.heading??a.heading,a.heading);
  state.x=x;state.z=z;state.heading=a.heading;
  state.redirect=max(pivot*smooth((.74-direction)/1.11),(state.redirect||0)-dt*2.8);
  const [left,right]=state.feet;
  if(!move||!p.coasting||pivot>.49){
   if(move&&state.end)state.resume=1;
   state.end=null
  }
  else if(!state.end&&state.amount>.16&&p.strength<state.amount){
   // In a running flight phase, catch the body on the forward shoe.
   const airborne=min(left.up,right.up)>.009;
   const first=(airborne||abs(left.up-right.up)<.004)?left.rel<right.rel:left.up>right.up;
   const early=first?left:right,late=first?right:left;
   const mid=clamp(.52+.37*(abs(early.rel)-abs(late.rel)),.36,.65);
   state.end={first,mid,amount:state.amount,hip:state.hip};
   for(const q of state.feet){
    q.stopX=q.x;q.stopZ=q.z;
    q.follow=clamp((s*(q.vx||0)+c*(q.vz||0))*state.amount*mid/stopRate,-.39,.71);
    q.angle=q.pitch;q.splay=q.yaw;q.lift=q.up
   }
  }
  state.amount=p.strength;state.dt=dt;
  if(state.end){
   r.settle=clamp(1-p.strength/state.end.amount,0,1);
   p.restSide=state.end.first===(r.settle>=state.end.mid)?1:-1
  }
  state.resume=state.resume&&move&&!r.settle?max(0,state.resume-dt*8):0;
  for(const b of r.side){
   const q=b.k>0?left:right,u=b.phase,loaded=b.loaded||!move;
   // Short, separated steps around a corner, leaving space for the
   // trailing knee as the hips rotate past the previous support.
   if(pivot>.0001&&move){
    const pinch=pivot*move,air=max(0,(u-b.stance)/(1-b.stance));
    const stride=distance(p.gaitSpeed||0,k)/k;
    const path=clamp(stride*(.38*b.stance-u+smooth(air)),-.345,.298);
    const lift=smooth((air-.53)/.45);
    const aim=lerp(max(-.535,.77*direction+.23*(p.front??1)),max(.09,direction),lift*.85);
    b.foot.z=lerp(b.foot.z,aim*path+b.rock,pinch);
    b.foot.x=lerp(b.foot.x,b.k*.107,pinch*.82);
    b.clearance*=1-.28*pinch;
    // A fast reversal unloads the outside shoe before the body crosses
    // the ankle, even if the incoming running stride is not complete.
    const release=pinch*smooth(((p.gaitSpeed||0)-1.43)/.85)*smooth((u-.305)/.143)*(1-smooth(air/.241));
    b.clearance+=.032*release;
    const step=smooth((speed-1.51)/1.07)*state.redirect;
    b.sole.y-=pinch*clamp(a.turnVelocity*.056,-.55,.55)*(1-smooth(u/.29)+lift);
    b.clearance+=.024*step*smooth((u-.12)/.162)*(1-smooth(air/.247))
   }
   const tx=b.foot.x,tz=b.foot.z-b.rock,air=max(0,(u-b.stance)/(1-b.stance));
   const dx=(q.x-x)/k,dz=(q.z-z)/k;
   let hx=0,hz=0;
   if(r.settle){
    // Put the free leg down first, then take a short recovery step.
    const f=state.end.first===(b.k>0),t=r.settle;
    const mid=state.end.mid,phase=clamp(f?t/mid:(t-mid)/(1-mid),0,1);
    const slide=smooth(phase),follow=f?phase*(1-phase)**2*q.follow:0;
    const X=(q.stopX-x)/k,Z=(q.stopZ-z)/k;
    const px=c*X-s*Z,pz=s*X+c*Z;
    const lift=.038*smooth(Math.hypot(b.homeX-px,b.homeZ-pz)/.252);
    b.foot.x=lerp(px,b.homeX,slide);b.foot.z=lerp(pz,b.homeZ,slide)+follow;b.rock=0;
    const roll=f?q.angle:lerp(q.angle,max(q.angle,.91*smooth((-pz-.285)/.326)),smooth(t/.327));
    b.sole.x=roll*(1-slide);b.sole.y=lerp(q.splay,.142*b.k,slide);
    b.clearance=q.lift*(1-(f?slide:smooth(t/.284)))+lift*4*slide*(1-slide);
    b.loaded=b.clearance<.002;b.air=0
   }else if(move&&dx*dx+dz*dz<1.2){
    const striking=pivot>.07&&q.phase>.90&&u<.092&&q.up<.008;
    if(loaded&&(striking||q.down&&(u>=q.phase||!q.move))){
     const ax=c*dx-s*dz,az=s*dx+c*dz;
     const hold=(move<q.move?move:1)*turn;
     const easeOff=1-smooth((u/b.stance-.711)/.364);
     const brake=lerp(easeOff,1,max(change,min(1,.18+(p.push||0)*3)));
     hx=clamp(ax-tx,-.06,.06)*hold*lerp(.47,1,brake);
     hz=clamp(az-tz,-min(.139+.098*change,max(0,tz+.526)),min(.157+.076*change,max(0,.373-tz)))*hold*brake;
     if(pivot>.001){
      const steady=pivot*(1-.59*smooth((u/b.stance-.48)/.51));
      hx=lerp(hx,clamp(ax,-.31,.31)-tx,steady);
      hz=lerp(hz,clamp(az,-.473,.34)-tz,steady);
      b.sole.y+=clamp(q.yaw+yaw-b.sole.y,-.64,.64)*steady
     }
    }else if(!loaded&&q.move&&q.bx!=null){
     const fade=1-smooth(air/.291);
     hx=q.bx*fade*move*turn;
     hz=q.bz*fade*move*turn;
     // While contact timing is changing, let the toe finish rolling
     // even if this frame is just past the nominal end of stance.
     const rock=change*(1-smooth(air/.169))*move*turn;
     const dz0=clamp(s*dx+c*dz-tz,-min(.253,max(0,tz+.55)),min(.212,max(0,.357-tz)));
     hz+=clamp(dz0-hz,-.063,.085)*rock
    }
   }
   // Limit the backwards sweep if the player reverses mid-stride.
   if(!r.settle&&move&&q.move&&(pivot>.01||move<q.move||p.front<.9)&&dx*dx+dz*dz<1.2){
    const limit=dt*(2.44+.65*speed+.87*smooth(air/.304));
    const diff=tz+hz-q.rel/k;
    const effort=smooth((abs(diff)/limit-.71)/1.1);
    const gain=effort*max(1-smooth((air-.024)/.174),smooth((pivot-.056)/.216)*(1-r.align*r.level));
    hz+=gain*(clamp(diff,-limit,limit)-diff);
    if(loaded&&u>.33&&p.jog<.17){
     const step=smooth((abs(diff)/dt-speed/k-1.12)/1.76)*smooth((u-.403)/.124);
     b.clearance+=step*.027
    }
   }
   // If a tap interrupts the recovery step, ease back in from the
   // current shoe position instead of restarting from a complete pose.
   if(state.resume&&dx*dx+dz*dz<1.2){
    const damping=state.resume*Math.exp(-23*dt);
    hx=lerp(hx,c*dx-s*dz-tx,damping);hz=lerp(hz,s*dx+c*dz-tz,damping);
    b.sole.x=lerp(b.sole.x,q.pitch,damping);
    b.clearance=lerp(b.clearance,q.up,damping)
   }
   if(loaded){q.bx=hx;q.bz=hz}
   b.foot.x=b.k*max(.031,b.k*(b.foot.x+hx));b.foot.z+=hz;b.correction=clamp(hz,-.135,.135)*k*(1-smooth((air-.108)/.221));
   q.down=b.loaded||!move;q.phase=u;q.move=move;q.stance=b.stance
  }
 }
 function record(a,r,h,k){
  const state=a.pads;if(!state)return;
  const root=a.root,{x,z}=root.position,c=cos(root.rotation.y),s=sin(root.rotation.y);
  state.hip=h.y;
  for(const b of r.side){
   const q=state.feet[b.k>0?0:1],p=b.contact;
   const dx=p.x-sin(b.sole.y)*b.shoeRoll,dz=p.z-cos(b.sole.y)*b.shoeRoll;
   const px=x+c*dx+s*dz,pz=z+c*dz-s*dx;
   q.vx=(px-(q.x??px))/(state.dt*k);q.vz=(pz-(q.z??pz))/(state.dt*k);q.x=px;q.z=pz;
   q.rel=dz;q.up=max((p.y-b.baseY)/k,0);
   q.pitch=b.sole.x;q.yaw=b.sole.y
  }
 }

 function support(a,p,r,h,scale){
  const w=r.level;if(!w)return;
  const j=p.jog||0,fast=smooth(((p.gaitSpeed||0)-2.5)/2.86);
  const e=r.side[0].phase*2,t=e%1;
  const set=r.side[e<1?0:1];
  const aim=(b,s)=>{
   const d=b.strideLength,foot=b.contact,off=b.offset;
   const dx=foot.x-h.x-off.x,dz=foot.z-h.z-off.z;
   const goal=d*cos(.5*s);
   return foot.y+sqrt(max(.08,goal*goal-dx*dx-dz*dz))-off.y
  };
  // Anticipate the next heel contact from this rig's sole arc. The
  // pelvis is already descending before the weight changes feet.
  const {shoe,strideLength:length,lead,heelPitch}=set;
  const fy=SmartFeet.soleAt(shoe,heelPitch),fz=SmartFeet.soleAt(shoe,heelPitch,1);
  const dx=abs(shoe.offset.x)-(.060-.017*j)*scale;
  // The two feet can have different support times during braking.
  // As the next heel approaches, anticipate its actual landing point.
  const other=r.side[e<1?1:0],next=lerp(lead,other.lead,smooth((t-.42)/.47));
  const dz=next+fz-shoe.offset.z+.016*j;
  const reach=length*cos(.082+.077*j);
  const low=fy-shoe.offset.y+.0001+.002*j+sqrt(max(.08,reach*reach-dx*dx-dz*dz));
  const high=a.jointOrigin.y-.012*scale;
  const arc=sin(PI*t)**2;
  const rise=lerp(low,high,arc);
  const weight=smooth(min(t,1-t)/(.243+.097*smooth((.899-scale)/.084)));
  const contact=aim(set,set.bend);
  const height=lerp(rise,contact,.91*weight*(1-smooth(set.air/.169)));
  const impact=1-smooth(min(t,1-t)/.32);
  const path=a.jointOrigin.y+scale*runHeight(t)+(low-a.jointOrigin.y+.074*scale)*impact;
  const flight=lerp(path,contact,.31*smooth(t/.38)*(1-smooth((set.legTime-.28)/.113)));
  let target=r.settle?lerp(a.pads.end.hip,a.jointOrigin.y-.021*scale,smooth(r.settle)):lerp(height,flight,j);
  for(const b of r.side){
   const free=min(b.air,1-b.air);
   const transfer=smooth((b.walkTime-.499)/.101)*(1-smooth(b.air/.116));
   const limit=r.settle?.14:lerp(.102+.255*transfer,.153+.029*transfer,j);
   const cap=aim(b,limit)+.23*smooth(free/.104);
   const d=target-cap;
   target-=.5*(d+Math.hypot(d,.0025))
  }
  const mix=r.settle?1-smooth((r.settle-.59)/.41):w;
  h.y=lerp(h.y,clamp(target,a.jointOrigin.y-.18*scale,a.jointOrigin.y+.057*scale),mix);
  // During recovery, derive ankle height from the requested knee angle
  // but keep the terrain and toe clearance as a lower bound.
  for(const b of r.side){
   if(b.air<=0)continue;
   const ankle=b.contact,off=b.offset,leg=b.strideLength;
   const u=b.air,arc=smooth(u/.136)*smooth((1-u)/.182);
   const theta=rad*(runHip(b.legTime)+fast*8*sin(2*PI*(b.legTime-.58))-2.54*(1-smooth(u/.321)));
   const fold=(runBend(b.legTime)+fast*13*sin(PI*u)**2)*rad;
   const extension=leg*cos(fold*.5),alpha=theta-.5*fold;
   const reach=h.z+off.z+extension*sin(alpha);
   ankle.z=lerp(ankle.z,reach+b.correction,j*arc*w*r.align);
   const dx=ankle.x-h.x-off.x,dz=ankle.z-h.z-off.z;
   const flex=b.bend-lerp(.208,.062,j)*(1-smooth(u/.246));
   const goal=leg*cos(.5*flex);
   const minY=h.y+off.y-sqrt(max(.08,goal*goal-dx*dx-dz*dz));
   const diff=minY-ankle.y;
   ankle.y+=w*.5*(diff+Math.hypot(diff,(.004+.004*fast)*arc))
  }
 }
 return {distance,weight,pose,plant,record,support,stopRate}
})();
