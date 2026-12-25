'use strict';
// One phase per complete gait cycle. Distances are in the 1.84 m reference
// skeleton's body frame (+Z forward). Both feet share this curve with a
// half-cycle offset, including during acceleration and backwards movement.
const Stride=(()=>{
 const {abs,min,max,sin,cos,PI,sqrt}=Math,tau=2*PI;
 const sat=x=>min(1,max(0,x)),ease=x=>(x=sat(x),x*x*(3-2*x)),mix=(a,b,t)=>a+t*(b-a);
 function distance(pace,height=1.84){
  const scale=height/1.84,v=max(0,pace/scale),j=ease((v-1.63)/1.42);
  return scale*mix(min(2.01,.626+.578*v),min(4.61,.932+.447*v),j)
 }
 // Cubic Hermite interpolation. Slopes are velocities in metres per cycle.
 const arc=(x,a,b,m,n)=>mix(a,b,x*x*(3-2*x))+x*(1-x)*((1-x)*m-x*n);
 function sample(r,f){
  const t=f.time||0,cycle=f.run||0,p=cycle%1,phi=p*tau;
  const v=max(0,(f.pace||0)*1.84/(f.height||1.84));
  const jog=ease((v-1.63)/1.42),sprint=ease((v-3.22)/4.34),active=ease(v/.91);
  const jump=f.jump||0,ground=1-ease(jump/.39);
  const guard=(f.guard||0)*(1-.9*jog),turn=f.turn||0;
  const side=max(-1,min(1,f.side||0)),front=max(-1,min(1,f.front??sqrt(max(0,1-side*side))));
  const lateral=abs(side),fwd=max(0,front);
  const span=distance(v);
  const stance=mix(.617-.063*ease(v/2.15),.326-.102*sprint,jog);
  const support=cos(2*phi-2*PI*stance);
  // The pelvis is lowest under load when running. During a walk it crests
  // as the body vaults over the supporting leg. The head is more stable.
  const bounce=active*ground*mix(.018,-.036-.009*sprint,jog)*support;
  const lower=.012*active+.026*jog+.009*sprint;
  const h=1.009+jump-(f.sink||0)-.146*guard-lower+bounce+.0035*cos(t*3.71)*(1-active);
  const lean=.017+.042*active+.089*jog+.097*sprint+.204*guard+(f.lean||0);
  const wind=cos(phi+.17-.13*jog)*active*front;
  const twist=-wind*(.083+.071*jog+.037*sprint)+(f.twist||0);
  const shift=-cos(phi-PI*stance)*active*(.027-.016*jog);
  const drop=.028*active*cos(phi-PI*stance+.24);
  const bank=turn*.214+shift*.42;
  r.center(h,lean,twist,bank,-.018-guard*.147-.012*jog,shift-turn*.136,
    f.look||0,f.pitch||0,f.width||1);
  r.pelvisYaw=wind*(.106-.039*jog);
  r.pelvisRoll=drop+bank*.24;
  r.rotation(0,r.pelvis,lean*.21,r.pelvisYaw,r.pelvisRoll,r.width,1,r.width);
  r.rotation(3,r.face,(f.pitch||0)+.011*sin(phi*2)*active,(f.look||0)+.104*twist,bank*.31,.984,1,.996);
  r.lean=lean;r.twist=twist;r.sway=bank;
  for(const q of r.side){
   const k=q.k,u=(p+(k>0?.5:0)+1)%1;
   r.transform(0,k*.093,-.012,0,q.hip);
   const planted=u<stance,a=planted?u/stance:(u-stance)/(1-stance);
   const push=planted?ease((a-.565)/.435):1,roll=planted?1-ease(a/.268):0;
   const reach=span*stance,lead=reach*(.484-.139*jog-.043*sprint);
   const trail=lead-reach;
   const land=-.192+.152*jog+.117*sprint;
   const take=.571+.105*jog+.126*sprint;
   let path,heel,angle;
   if(planted){
    // Hold the shoe in world space until the heel rises, then roll about
    // the ball of the foot. Avoid forcing a bent leg into a locked knee.
    path=lead-span*u;
    angle=take*push+land*roll;
    heel=max(0,-sin(angle)*.088)+max(0,sin(angle)*.174);
    path+=(1-cos(angle))*.164*push
   }else{
    const swing=span*(1-stance);
    const start=trail+(1-cos(take))*.164;
    const mid=.51+.032*jog;
    const rest=.174*sin(take);
    const tip=max(0,-sin(land)*.088)+max(0,sin(land)*.174);
    // The heel folds up behind the body, then the knee leads forward.
    // Slope matches the planted leg at both lift-off and strike.
    const runMid=.092+.121*sprint;
    const strideMid=mix(0,runMid,jog);
    const rate=mix(1.49,2.23+.44*sprint,jog);
    const takeBack=.13, extend=.829;
    const tuck=start-swing*takeBack*.406;
    const forwardReach=lead+swing*(1-extend)*.38;
    if(a<takeBack)path=arc(a/takeBack,start,tuck,-swing*takeBack,0);
    else if(a<mid)path=arc((a-takeBack)/(mid-takeBack),tuck,strideMid,0,rate*(mid-takeBack));
    else if(a<extend)path=arc((a-mid)/(extend-mid),strideMid,forwardReach,rate*(extend-mid),0);
    else path=arc((a-extend)/(1-extend),forwardReach,lead,0,-swing*(1-extend));
    const vPeak=.398-.067*jog;
    const climb=mix(.125,.371+.144*sprint,jog);
    const vPass=.787;
    const pass=mix(.052,.141+.068*sprint,jog);
    heel=a<vPeak?mix(rest,climb,ease(a/vPeak)):a<vPass?
     arc((a-vPeak)/(vPass-vPeak),climb,pass,0,-.128):
     arc((a-vPass)/(1-vPass),pass,tip,-.128*(1-vPass)/(vPass-vPeak),0);
    const peak=.614+.483*jog+.186*sprint;
    const flat=.72+.066*jog;
    angle=a<.275?mix(take,peak,ease(a/.275)):a<flat?
     mix(peak,-.09,ease((a-.275)/(flat-.275))):mix(-.09,land,ease((a-flat)/(1-flat)))
   }
   const gap=.097-.026*jog+.149*guard+.055*lateral;
   const step=path*active*ground;
   q.foot.set(k*max(.058,gap+k*side*step*(.51+.34*guard)),
    .09+active*heel*(1-.42*lateral)+jump*(1.004+.14*k),
    front*step+guard*k*.087-.019-jump*(.21-.167*k));
   q.sole.set(angle*active*(1-.59*lateral)*(1-.62*max(0,-front))+jump*.532,k*.056+side*active*.341,0);
   q.kneePole.set(k*(.054+.226*guard)+side*active*.54,0,1);
   // Opposite arms drive the stride. FK supplies an elbow pole and wrist
   // target that work on both the court mesh and fitted full-body rigs.
   const wave=-cos(u*tau+.055)*active,drive=wave*front;
   const forward=max(0,drive),back=max(0,-drive);
   const upper=-.085-.273*jog+drive*(.317+.327*jog+.151*sprint);
   const flex=.225+jog*1.196+.129*sprint+.176*drive+.078*jog*forward+.088*sin(u*tau-.43)*active;
   const fore=upper+flex;
   const outward=k*(.124+.064*jog*back+.037*guard);
   const across=-k*(.023+.13*forward+.063*jog+.179*jog*forward);
   const ha=.343*sqrt(1-outward*outward),hb=.301*sqrt(1-across*across);
   const ax=.343*outward,ay=-ha*cos(upper),az=ha*sin(upper);
   const bx=.301*across,by=-hb*cos(fore),bz=hb*sin(fore);
   q.arm.set(q.shoulder.x+ax+bx+side*wave*.117,q.shoulder.y+ay+by+.131*guard,q.shoulder.z+az+bz+.141*guard);
   q.hint.set(ax,ay,az).normalize();
   q.grab.set(bx*.43-k*.008,by*.49-.012,bz*.47)
  }
  return r
 }
 return {distance,sample}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Stride;
