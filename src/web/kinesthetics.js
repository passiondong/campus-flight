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
  a.turnVelocity=0;a.treads=null;a.gestureWeight=0;a.contactPads=null;
  a.hairMotion?.value.set(0,0,0,0)
 }
 // Keep body heading continuous across the +/-pi cut. The shoulders
 // lead and the stance narrows while turning, so reversing direction
 // never exchanges the two feet in one frame.
 function turn(a,target,walking,dt){
  if(dt<=0)return;
  const error=Motor.turn(a.heading,target),power=walking?16:10;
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
  const state=ease((p.gaitSpeed/k-1.63)/1.42);
  // Walking and running have different contact times. Cross the
  // double-support boundary over several frames, even on a short tap.
  const jog=p.jog??state;
  p.jog=jog+clamp(Motor.blend(jog,state,21,dt)-jog,-dt*6.7,dt*7.9);
  const weight=moving?ease((rate-.074)/.67):0;
  const amount=p.strength||0;
  if(!amount&&moving)p.cycle=.104+.5*Math.round(2*((p.cycle||0)-.104));
  p.strength=amount+clamp(weight-amount,-dt*5.55,dt*5.2);
  const span=Stride.distance(p.gaitSpeed,1.84*k);
  const length=p.self&&!p.studio?SmartFeet.ground(p,span):span;
  const slipping=1-.74*ease(amount);
  const reach=lerp(length,Stride.distance(rate,1.84*k),slipping*(p.flight?0:1));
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
  const beat=b.phase*2*PI+phase+.028*k*lead+.281*jog;
  const wave=-Math.cos(beat),lag=Math.sin(beat-.28);
  const drive=wave*front,back=.5-.5*drive,forward=.5+.5*drive;
  // Let the rear arm open as the elbow clears the waist. While recovering,
  // the forearm folds towards the chest before the upper arm reverses.
  const arc=span*(.277+.272*jog+.21*sprint);
  const rear=-.097-.124*jog-.013*sprint;
  const upper=still*(.068+.036*k*lead+elbow-bend*.467)+
   walk*(rear+arc*drive-(.019+.017*jog)*Math.sin(2*beat-.23)*front);
  const flex=still*(bend-.046*k*lead+.014*breath)+walk*(
   .316+1.092*jog+.104*sprint+.121*jog*forward*forward+.105*drive-(.106+.044*jog)*lag*front);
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
  const axis=toward+still*(-.138+elbow)-walk*(.084+.077*Math.sin(beat+.371)*front-.021*jog);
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
  character(a,p,r,t,move,dt);
  return r
 }
 return {init,pedestrian,blend,turn,advance,restHand}
})();
