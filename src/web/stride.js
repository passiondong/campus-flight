'use strict';
// One phase per complete gait cycle. Distances are in the 1.84 m reference
// skeleton's body frame (+Z forward). Both feet share this curve with a
// half-cycle offset, including during acceleration and backwards movement.
const Stride=(()=>{
 const {abs,min,max,sin,cos,PI,sqrt}=Math,tau=2*PI;
 const sat=x=>min(1,max(0,x)),ease=x=>(x=sat(x),x*x*(3-2*x)),mix=(a,b,t)=>a+t*(b-a);
 function distance(pace,height=1.84){
  const scale=height/1.84,v=max(0,pace/scale),j=ease((v-1.63)/1.42);
  return scale*mix(min(2.01,.559+.592*v),min(4.61,.912+.452*v),j)
 }
 // Cubic Hermite interpolation. Slopes are velocities in metres per cycle.
 const arc=(x,a,b,m,n)=>mix(a,b,x*x*(3-2*x))+x*(1-x)*((1-x)*m-x*n);
 function sample(r,f){
  const t=f.time||0,cycle=f.run||0,p=cycle%1,phi=p*tau;
  const v=max(0,(f.pace||0)*1.84/(f.height||1.84));
  const jog=f.jog??ease((v-1.63)/1.42),sprint=ease((v-3.22)/4.34),active=ease(v/.91);
  const jump=f.jump||0,ground=1-ease(jump/.39);
  const guard=(f.guard||0)*(1-.9*jog),turn=f.turn||0;
  const side=max(-1,min(1,f.side||0)),front=max(-1,min(1,f.front??sqrt(max(0,1-side*side))));
  const lateral=abs(side),fwd=max(0,front);
  const span=f.span||distance(v),grade=f.grade||0;
  const stance=mix(.606-.056*ease(v/2.15),.309-.084*sprint,jog);
  const support=cos(2*phi-2*PI*stance);
  // The pelvis is lowest under load when running. During a walk it crests
  // as the body vaults over the supporting leg. The head is more stable.
  const bounce=active*ground*mix(.0195,-.031-.009*sprint,jog)*support;
  const lower=(.016+.014*ease((v-.89)/1.09))*active+.006*jog+.009*sprint;
  const h=1.009+jump-(f.sink||0)-.146*guard-lower+bounce+.0035*cos(t*3.71)*(1-active);
  const lean=.017+.042*active+.089*jog+.097*sprint+.204*guard+(f.lean||0)+.106*max(0,grade)-.037*max(0,-grade);
  const wind=cos(phi+.112+.22*jog)*active*front;
  const twist=-wind*(.087+.068*jog+.024*sprint)+(f.twist||0);
  const shift=-cos(phi-PI*stance)*active*(.033-.021*jog);
  const drop=.036*active*cos(phi-PI*stance+.115);
  const bank=turn*.214+shift*.42;
  r.center(h,lean,twist,bank,-.018-guard*.147-.012*jog,shift-turn*.136,
    f.look||0,f.pitch||0,f.width||1);
  r.pelvisYaw=cos(phi+.072)*active*front*(.131-.065*jog);
  r.pelvisRoll=drop+bank*.24;
  r.rotation(0,r.pelvis,lean*.21,r.pelvisYaw,r.pelvisRoll,r.width,1,r.width);
  r.rotation(3,r.face,(f.pitch||0)+.011*sin(phi*2)*active,(f.look||0)+.104*twist,bank*.31,.984,1,.996);
  r.lean=lean;r.twist=twist;r.sway=bank;
  for(const q of r.side){
   const k=q.k,u=(p+(k>0?.5:0)+1)%1;
   r.transform(0,k*.093,-.012,0,q.hip);
   const planted=u<stance,a=planted?u/stance:(u-stance)/(1-stance);
   const riseTime=.502+.059*jog,exit=.24+.39*jog;
   const push=planted?arc(sat((a-1+riseTime)/riseTime),0,1,0,exit):1,roll=planted?1-ease(a/.301):0;
   const reach=span*stance;
   const share=.434-.069*jog-.022*sprint+max(0,-front)*(.063+.092*jog);
   const lead=reach*mix(share,grade>0?.597:.308,abs(grade));
   const trail=lead-reach;
   const land=-.207+.169*jog+.155*sprint;
   const take=.599+.141*jog+.187*sprint;
   let path,heel,angle,clear=0;
   if(planted){
    // Hold the shoe in world space until the heel rises, then roll about
    // the ball of the foot. Avoid forcing a bent leg into a locked knee.
    path=lead-span*u;
    angle=take*push+land*roll;
    // The planted sole is the anchor. Account for the rotating ankle below.
   }else{
    const swing=span*(1-stance);
    const start=trail;
    const mid=.519+.064*jog;

    // The heel folds up behind the body, then the knee leads forward.
    // Slope matches the planted leg at both lift-off and strike.
    const runMid=-.022+.049*sprint;
    const strideMid=mix(0,runMid,jog);
    const rate=mix(1.357,2.421+.419*sprint,jog);
    const takeBack=.15-.041*jog, extend=.804+.025*jog;
    const tuck=start-swing*takeBack*(.411-.008*jog);
    const forwardReach=lead+swing*(1-extend)*(.368-.052*jog);
    if(a<takeBack)path=arc(a/takeBack,start,tuck,-swing*takeBack,0);
    else if(a<mid)path=arc((a-takeBack)/(mid-takeBack),tuck,strideMid,0,rate*(mid-takeBack));
    else if(a<extend)path=arc((a-mid)/(extend-mid),strideMid,forwardReach,rate*(extend-mid),0);
    else path=arc((a-extend)/(1-extend),forwardReach,lead,0,-swing*(1-extend));
    const vPeak=.393-.045*jog;
    const climb=mix(.046,.208+.154*sprint,jog);
    const vPass=.754;
    const pass=mix(.034,.106+.047*sprint,jog);
    clear=a<vPeak?mix(0,climb,ease(a/vPeak)):a<vPass?
     arc((a-vPeak)/(vPass-vPeak),climb,pass,0,-pass*.92):
     arc((a-vPass)/(1-vPass),pass,0,-pass*.92*(1-vPass)/(vPass-vPeak),0);
    // Recover the heel immediately after leaving the ground, allowing the
    // shin to fold before the thigh reaches its rearward limit.
    clear+=jog*(.028+.041*sprint)*ease(a/.171)*(1-ease((a-.142)/.235));
    clear+=jog*(.034+.017*sprint)*ease((a-.461)/.29)*(1-ease((a-.834)/.166));
    const peak=.642+.436*jog+.129*sprint;
    const flat=.695+.061*jog;
    const omega=take*exit*(1-stance)/(riseTime*stance);
    angle=a<.275?arc(a/.275,take,peak,omega*.275,0):a<flat?
     mix(peak,-.086,ease((a-.275)/(flat-.275))):mix(-.086,land,ease((a-flat)/(1-flat)));
   }
   const gap=.092-.024*jog+.149*guard+.062*lateral;
   const step=path*active*ground,reverse=max(0,-front);
   const pitch=angle*active*(1-.59*lateral)*(1-.78*reverse)+jump*.532;
   const forwardRoll=max(0,pitch),backRoll=min(0,pitch);
   q.clearance=clear*active*(1.-.29*lateral-.21*reverse);
   q.loaded=planted;q.stance=stance;q.phase=u;
   q.plant=lead*front*active-.019;q.travel=span*front*active;
   q.rock=.09*sin(pitch)+(1-cos(pitch))*(pitch>0?.163:-.048);
   heel=.09*cos(pitch)+.163*sin(forwardRoll)-.048*sin(backRoll);
   q.foot.set(k*max(.052,gap+k*side*step*(.58+.32*guard)),
    heel+q.clearance+jump*(1.004+.14*k),
    front*step+q.rock+guard*k*.087-.019-jump*(.21-.167*k));
   q.sole.set(pitch,k*.071+side*active*.288,0);
   q.kneePole.set(k*(.054+.226*guard)+side*active*.54,0,1);
   // Opposite arms drive the stride. FK supplies an elbow pole and wrist
   // target that work on both the court mesh and fitted full-body rigs.
   const beat=u*tau-.019+jog*.391;
   const wave=-cos(beat)*active,drive=wave*front;
   const forward=max(0,drive),back=max(0,-drive);
   const upper=-.105-.224*jog+drive*(.29+.323*jog+.162*sprint)-(.016+.019*jog)*sin(2*beat-.1)*active;
   const flex=.344+jog*1.035+.116*sprint+.166*drive+.123*jog*forward-(.124+.037*jog)*sin(beat-.406)*active;
   const fore=upper+flex;
   const outward=k*(.108+.066*jog*back+.037*guard+.022*sin(beat+.63)*active);
   const across=-k*(.019+.076*forward+.037*jog+.18*jog*forward);
   const ha=.343*sqrt(1-outward*outward),hb=.301*sqrt(1-across*across);
   const ax=.343*outward,ay=-ha*cos(upper),az=ha*sin(upper);
   const bx=.301*across,by=-hb*cos(fore),bz=hb*sin(fore);
   q.arm.set(q.shoulder.x+ax+bx+side*wave*.117,q.shoulder.y+ay+by+.131*guard,q.shoulder.z+az+bz+.141*guard);
   q.hint.set(ax,ay,az).normalize();
   q.grab.set(bx*.408-k*.003,by*.48-.022+.007*jog+.009*sin(beat)*active,bz*(.363+.13*jog)-.012*active+.017*sin(beat-.12)*active);q.drive=drive
  }
  return r
 }
 return {distance,sample}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Stride;
