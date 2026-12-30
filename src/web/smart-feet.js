'use strict';
// Fit the support arc to each shoe. Sample only once per outfit. Each row holds
// the lowest point for a rotated ankle and a separately articulated toe joint.
const SmartFeet=(()=>{
 const start=-.4,step=.02,count=94,flat=Math.round(-start/step);
 const tables=new WeakMap();
 const smooth=(lo,hi,x)=>{x=clamp((x-lo)/(hi-lo),0,1);return x*x*(3-2*x)};
 function envelope(spec,sign){
  if(!tables.has(spec))tables.set(spec,{});
  const bag=tables.get(spec);
  if(bag[sign])return bag[sign];
  const suffix=sign>0?'_L':'_R';
  const foot=new V(...spec.joints['foot'+suffix]),to=new V(...spec.joints['toe'+suffix]).sub(foot);
  const leg=new V(...spec.joints['thigh'+suffix]),knee=new V(...spec.joints['calf'+suffix]);
  const length=leg.distanceTo(knee)+knee.distanceTo(foot);
  const ankle=new V(...spec.joints.hips);
  const offset=leg.clone().sub(ankle);
  const shoe=spec.pieces.find(([n])=>n.startsWith('shoes'))[1];
  const {position,skinIndex,skinWeight}=shoe.attributes;
  const toe=Wardrobe.bones.indexOf('toe'+suffix);
  const points=[];
  for(let i=0;i<position.count;i++){
   if(position.getY(i)>.049||position.getX(i)*sign<0)continue;
   let weight=0;
   for(let j=0;j<4;j++)if(skinIndex.array[4*i+j]===toe)weight+=skinWeight.array[4*i+j];
   points.push([position.getY(i)-foot.y,position.getZ(i)-foot.z,weight,position.getX(i)-foot.x])
  }
  function curve(toeAt){
   const lut=new Float32Array(3*count);
   let last=0,arc=0;
   for(let i=0;i<count;i++){
    const phi=start+i*step,a=toeAt(phi);
    const c=Math.cos(phi),s=Math.sin(phi),tc=Math.cos(a),ts=Math.sin(a);
    const hj=to.y*c-to.z*s;
    const d=(toeAt(phi+.0001)-toeAt(phi-.0001))*5000;
    let minY=1,velocity=0;
    for(let [y,z,w] of points){
     const base=y*c-z*s;
     const front=(y-to.y)*tc-(z-to.z)*ts;
     const h=lerp(base,hj+front,w);
     if(h<minY){minY=h;velocity=-lerp(base,hj+front*d,w)}
    }
    if(i)arc+=step*.5*(last+velocity);
    last=velocity;
    lut[3*i]=-minY;lut[3*i+1]=arc;lut[3*i+2]=a
   }
   const center=lut[flat*3+1];
   for(let i=0;i<count;i++)lut[i*3+1]-=center;
   return lut
  }
  const walking=x=>x<0?x:x*(1.-.691*smooth(0,.307,x)*(1.-smooth(.706,1.18,x)));
  // At running speed a short stance carries the shoe through its full
  // roll much faster. Limit the angular gain in the toe at high pitch.
  // Resample the contact height and roll along with the joint angle.
  const running=x=>x<0.646?walking(x):Math.min(x,.309*x+1.236*(x-0.646)**2);
  return bag[sign]={lut:curve(walking),running:curve(running),length,offset,to,points}
 }
 // Walkable collision surfaces may be discrete steps or an indoor ramp.
 // Follow a continuous centre line for the body and camera in either case.
 // Retain the original collision height and each tread for foot placement.
 function ground(p,span){
  p.shadowHeight=0;p.flight=null;p.slope=p.sloping=0;
  if(p.seated||typeof partsIndex==='undefined'||!partsIndex)return span;
  const x=p.x,z=p.z,y=p.y,range=2.06;
  let best=1e6;
  for(let i=Math.floor((x-range)/12);i<=Math.floor((x+range)/12);i++)
   for(let j=Math.floor((z-range)/12);j<=Math.floor((z+range)/12);j++){
    const set=partsIndex.get(i*4096+j);if(!set)continue;
    for(const shape of set){
     const a=shape.deck?.flight;
     if(!a||a===p.flight||a.dh<.036||a.dh>.4)continue;
     const dx=x-a.cx,dz=z-a.cz;
     const edge=a.width/2-Math.abs(dx*a.c+dz*a.s);
     if(edge<0)continue;
     const u=dz*a.c-dx*a.s,r=a.run;
     const dist=Math.max(r-u,u-r*a.count);
     if(dist>range)continue;
     const t=u/r-.5,soft=t=>t<-.58?0:t>.58?t:(t+.58)**2/2.32;
     const line=a.high-a.dh*(soft(t)-soft(t-a.count));
     const error=Math.abs(y-line),score=error+Math.max(0,dist)*.25;
     if(error>a.dh+.072||score>=best)continue;
     best=score;
     p.flight=a;p.stepZ=u;p.ramp=line;p.edge=dist
    }
   }
  const a=p.flight;if(!a)return span;
  const w=1-smooth(-.56,1.22,p.edge);
  const forward=a.s*Math.sin(p.h)+a.c*Math.cos(p.h);
  const speed=p.gaitSpeed;
  const stairs=2*a.run*(1+smooth(1.89,2.73,speed)+smooth(3.97,5.06,speed));
  p.stairSpan=stairs;p.dirZ=-forward;
  p.slope=w*forward*clamp(a.dh/a.run*2,0,1)*smooth(0,.8,speed);
  p.sloping=w;p.lookDown=1-smooth(-.12,range,p.edge);
  // Finish shortening the step before the landing. A change in stride
  // during single support could move the anchor across a whole riser.
  const approach=1-smooth(.718,2.055,p.edge);
  p.span=lerp(span,stairs,approach*smooth(.63,.98,Math.abs(forward))*smooth(.37,.99,speed));
  p.y=lerp(y,p.ramp,1-smooth(.15,.77,p.edge));
  p.shadowHeight=y-p.y+.029;
  return p.span
 }
 // Phase-lock the footfalls to the tread centres along a straight
 // flight. Apply at most a fraction of this frame's step, so entering,
 // pausing, or crossing the stairs at an angle never resets the gait.
 function sync(p,delta){
  const a=p.flight,st=p.stairSpan/(2*a.run),m=Math.round(st);
  const dir=p.dirZ>0?1:-1;
  const active=smooth(.78,.983,Math.abs(p.dirZ))*smooth(.53,1.25,p.gaitSpeed)*
    (1-smooth(1.22,2.06,p.edge))*(1-smooth(.08,.38,Math.abs(st-m)));
  const offset=dir>0?.217-.074*(m-1):.9+.239*(m-1);
  const raw=(p.stepZ/a.run-offset)-dir*2*m*p.cycle;
  const phase=dir*(raw-Math.round(raw))/(2*m);
  p.cycle+=active*clamp(phase,-delta*.387,delta*.387)
 }
 // Match the entire sole to the stair profile. During stance, anchor the
 // centre of the foot inside the tread. During swing, anticipate the height
 // of the landing step, clearing risers early going up and late going down.
 function support(actor,p,b,shoe,roll,y,scale,pitch,blend){
  const a=p.flight,v=b.contact;
  const angle=actor.root.rotation.y,heel=b.sole.y;
  const dx=-Math.cos(angle)*a.s-Math.sin(angle)*a.c,dz=Math.cos(angle)*a.c-Math.sin(angle)*a.s;
  const fx=dx*Math.cos(heel)-dz*Math.sin(heel),fz=dz*Math.cos(heel)+dx*Math.sin(heel);
  const {run:r,dh,count,high}=a;
  const level=u=>high-dh*clamp(Math.floor(u/r),0,count);
  const centre=p.stepZ+dx*v.x+.058*fz-roll*Math.sin(heel)*dx;
  let anchor=centre+dz*scale*(b.plant-b.travel*b.phase);
  let future=anchor+dz*scale*b.travel;
  const point=centre+dz*(v.z-roll*Math.cos(heel));
  const correct=t=>{
   const i=Math.floor(t/r);
   const edge=Math.min(r*.484,.16*Math.abs(fz)+.053*Math.abs(fx)+.018);
   if(i<0||i>count)return 0;
   const q=clamp(t,i===0?-2:i*r+edge,i===count?t+3:(i+1)*r-edge);
   return q-t
  };
  const air=b.loaded?0:(b.phase-b.stance)/(1-b.stance);
  const effort=smooth(1.63,3.3,p.gaitSpeed);
  // Latch the tread selected on approach. Releasing it every frame
  // makes feet hop sideways at a nosing when speed or heading changes.
  const memo=actor.treads??=[{},{}],track=memo[b.k>0?0:1];
  if(track.a===a&&Math.abs(dz)>.66&&track.dz*dz>0&&blend>.4){
   const prior=b.phase<track.phase?track.to:track.from;
   const hold=(to,from,d)=>Math.abs(to-from)<d?from:to;
   anchor=hold(anchor,prior,.36*r);
   if(b.phase>=track.phase&&air>0&&track.air>0)
    future=hold(future,track.to,.56*r)
  }
  track.a=a;track.from=anchor;track.to=future;track.dz=dz;track.phase=b.phase;track.air=air;
  const prev=level(anchor),next=level(future),up=next>prev;
  const stepping=smooth(.38,.97,blend)*smooth(.4,.84,Math.abs(dz));
  const pause=.184-.111*effort;
  const phase=up?smooth(pause,.991,air):smooth(.009,1-pause,air);
  const crossing=lerp(correct(anchor),correct(future),phase);
  const distance=lerp(anchor,future,phase)-point;
  const adjust=lerp(correct(point),crossing+distance*p.sloping,stepping);
  v.x+=dx*adjust;v.z+=dz*adjust;
  const stepY=lerp(prev,next,up?smooth(.011,.886,air):smooth(.114,.989,air));
  const target=lerp(level(point),stepY,stepping);
  const ankle=p.stepZ+dx*v.x+dz*v.z;
  const {points,to}=shoe;
  const c=Math.cos(pitch),s=Math.sin(pitch),tc=Math.cos(b.toeAngle),ts=Math.sin(b.toeAngle);
  const by=to.y*c-to.z*s,bz=to.y*s+to.z*c;
  let floor=-1e6;
  for(const [py,pz,w,px] of points){
   const h=lerp(py*c-pz*s,by+(py-to.y)*tc-(pz-to.z)*ts,w);
   const z=lerp(py*s+pz*c,bz+(py-to.y)*ts+(pz-to.z)*tc,w);
   const u=ankle+fx*px+fz*z;
   const j=Math.floor(u/r);
   let top=high-clamp(j,0,count)*dh;
   if(j>=1&&j<=count&&air>0)top+=dh*(1-smooth(0,.084+.047*effort,u-j*r))*smooth(.011,.24,Math.min(air,1-air));
   floor=Math.max(floor,top-h)
  }
  const lift=b.clearance*scale;
  const arc=Math.sin(PI*air)**2;
  const ideal=target+y+lift*(1-.71*effort*p.sloping)+p.sloping*(.174-.051*effort)*4*air*(1-air);
  const limit=p.y+.49*scale;
  const hit=floor+Math.min(.041*arc,lift);
  const safe=.5*(limit+ideal-Math.hypot(limit-ideal,.046*arc));
  let supportY=.5*(hit+safe+Math.hypot(hit-safe,.036*arc));
  const margin=Math.max(r-ankle,ankle-r*count);
  if(!p.indoor&&margin>.141){
   const probe=v.clone().applyQuaternion(actor.root.quaternion);
   const h=pedestrianY(p.x+probe.x,p.z+probe.z,false,p.y+1.78);
   if(Number.isFinite(h)&&Math.abs(h-level(ankle))<.25){
    supportY+=(h-level(ankle))*smooth(.141,.267,margin)
   }
  }
  return supportY-p.y-y-lift
 }
 // Interpolate the same contact table when anticipating a landing.
 function soleAt(shoe,pitch,column=0){
  const index=clamp((pitch-start)/step,0,count-1.0001),i=3*Math.floor(index)+column;
  return lerp(shoe.lut[i],shoe.lut[i+3],index%1)
 }
 function legs(actor,p,r,hips,blend,dt){
  const spec=Wardrobe.models.get(actor.fit);
  if(!spec)return;
  const scale=p.frameScale??clamp(actor.legScale,.81,1.14);
  const frame=new T.Euler(r.lean*.22,r.pelvisYaw,r.pelvisRoll,'YXZ');
  const strideSpeed=(p.gaitSpeed||0)/scale;
  const jog=p.jog??smooth(1.63,3.05,strideSpeed);
  const cadence=(p.cycle||0)*4*PI;
  const downhill=.5+.5*Math.cos(cadence+.18);
  const landing=lerp(.024,.047,smooth(1.14,1.94,strideSpeed));
  const brake=lerp(.018,.004,smooth(4.63,7.1,strideSpeed));
  hips.y-=scale*downhill*lerp(landing,brake,jog)*blend;
  // Leave some knee flexion on the instant of heel strike. On rigs with
  // the thigh joint farther behind the hip this needs a little more travel.
  const joint=r.level?r.side[1].shoe:envelope(spec,1);
  const back=smooth(.008,.017,-joint.offset.z);
  const t=(p.cycle||0)%.5,impact=1-smooth(.0,.136,Math.min(t,.5-t));
  hips.y-=scale*impact*lerp(.0051,.007+.0098*back,jog)*blend;
  const shift=actor.stepLift??=[0,0];
  const samples=p.self&&!p.studio&&p.groundProbe!==false&&!p.indoor&&typeof pedestrianY==='function';
  if(p.flight){
   hips.y-=p.sloping*(.065+.046*jog)*scale;
   // Begin flexing before the heel clears a descending nosing.
   const lead=1-smooth(0,.215,Math.min(t+.054,Math.abs(.446-t)));
   hips.y-=p.sloping*lead*smooth(.54,.93,p.dirZ)*(.024+.044*jog)*scale
  }
  else actor.treads=null;
  let maxY=hips.y;
  for(const b of r.side){
   const n=b.k>0?0:1,shoe=r.level?b.shoe:envelope(spec,b.k),{lut,length,offset}=shoe;
   const pitch=b.sole.x,idx=clamp((pitch-start)/step,0,count-1.0001),q=Math.floor(idx)*3,f=idx%1;
   let y=lerp(lut[q],lut[q+3],f),roll=lerp(lut[q+1],lut[q+4],f);
   b.toeAngle=lerp(lut[q+2],lut[q+5],f);
   if(!p.flight&&jog>.04&&blend>0){
    const load=jog*blend*smooth(.04,.16,jog*blend),s=shoe.running;
    y=lerp(y,lerp(s[q],s[q+3],f),load);
    roll=lerp(roll,lerp(s[q+1],s[q+4],f),load);
    b.toeAngle=lerp(b.toeAngle,lerp(s[q+2],s[q+5],f),load);
    if(!b.loaded){
     // Extend the toes progressively once the ground no longer resists
     // them. Release the correction before the next landing.
     const air=(b.phase-b.stance)/(1-b.stance);
     const release=smooth(.018,0.299,air)*(1-smooth(.55,.814,air));
     b.toeAngle=lerp(b.toeAngle,pitch,release*load)
    }
   }
   const yaw=b.sole.y,xz=(b.contact??=new V());
   xz.set(scale*b.foot.x+Math.sin(yaw)*roll,y+b.clearance*scale,(b.foot.z-b.rock)*scale+Math.cos(yaw)*roll);
   let lift=0;
   if(p.flight)lift=support(actor,p,b,shoe,roll,y,scale,pitch,blend);
   else if(samples){
    const probe=xz.clone().applyQuaternion(actor.root.quaternion);
    const floor=pedestrianY(p.x+probe.x,p.z+probe.z,false,p.y+1.78);
    if(Number.isFinite(floor)&&Math.abs(floor-p.y)<.272)lift=clamp(floor-p.y,-.18,.192)
   }
   shift[n]=p.flight?lift:Motor.blend(shift[n],lift,29,dt);
   xz.y+=shift[n];
   b.baseY=y+shift[n];b.shoeRoll=roll;
   const v=offset.clone().applyEuler(frame);
   b.offset=v;
   const dx=xz.x-hips.x-v.x,dz=xz.z-hips.z-v.z;
   // Keep a few degrees of knee flexion. Use a soft min so the shin never
   // snaps straight as load passes between legs.
   const vertical=Math.sqrt(Math.max(.006,length*length*.9896-dx*dx-dz*dz));
   const limit=xz.y+vertical-v.y;
   const soft=p.flight?.043:.011;
   const cap=.5*(maxY+limit-Math.sqrt((maxY-limit)**2+soft*soft));
   const footPhase=(b.phase-b.stance)/(1-b.stance);
   const air=Math.min(footPhase,1.-footPhase);
   const airTime=1.-smooth(0,.041,air);
   const load=b.loaded?1.:airTime*clamp(Math.abs(shift[n])*15,0,1);
   if(p.flight)maxY=lerp(maxY,cap,b.loaded||blend<.42?1:1-smooth(0,.21,air));
   else maxY=lerp(maxY,Math.max(cap,maxY-.004-.76*Math.abs(shift[n])),load);
   b.strideLength=length
  }
  hips.y=Math.max(maxY,hips.y-(p.flight?.36:.096)*scale);
  CampusGait.support(actor,p,r,hips,scale);
  CampusGait.record(actor,r,hips,scale)
 }
 return {legs,envelope,ground,sync,soleAt}
})();
