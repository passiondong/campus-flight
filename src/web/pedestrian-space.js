'use strict';
// Feet advance along the mapped centre line. A local side step keeps an
// oncoming walker clear of people and cars. Avoidance is evaluated only
// for the small, visible, full-detail group.
const PedestrianSpace={
 room(x,y,z,roads){
  const level=pedestrianY(x,z,true,y+1.72);
  if(level===null||Math.abs(level-y)>.23||solidHeight(x,z,level+1.72)>level+.165)return false;
  if(motorRoad(x,z,null,.095)||RoadFleet.blocked(x,z))return false;
  const items=roads.at(roads.blockers,x,z);
  if(items)for(const p of items)if((p.x-x)**2+(p.z-z)**2<(p.r+.26)**2)return false;
  return true
 },
 move(t,x,y,z,c,s,dt){
  const left=t.biasWalk||0,bike=t.bike;
  const dr=Journey.car,eye=camera.position,people=StreetLife.people;
  const stride=t.pace,near=bike?4.81:2.36;
  const min=bike?.93:.783,margin=bike?.34:.21;
  let ahead=Infinity,need=0,alternative=0,stop=false,reaction=false;
  // Positive cross-track offsets are on the walker's right. Path ends are
  // rounded, so a passing pair can keep to their sides without switching.
  const give=(a,b,w,l=0,curb=false)=>{
   const u=a-x,v=b-z;
   if(Math.abs(u)>10||Math.abs(v)>10)return;
   const f=u*c+v*s,r=v*c-u*s,d=f-l;
   if(Math.abs(r)>w||f+l<-.97||d>near+.843||d>=ahead)return;
   const straight=Math.abs(r)<.156;
   const side=straight?(Math.abs(left)>.14?Math.sign(left):tropic?-1:1):r>0?-1:1;
   const best=r+side*w,other=r-side*w;
   const ease=clamp((near+.77-d)/near,0,1);
   const bell=ease*ease*(3-2*ease);
   const tail=clamp((f+l+1.13)/1.23,0,1);
   need=best*bell*tail;
   alternative=other*bell*tail;
   ahead=d;
   if(d<min-.13&&Math.abs(left-r)<w-.138&&f+l>0)stop=true;
   if(curb||d<1.3)reaction=true
  };
  if(!t.inTalk&&!t.greeting){
   if(walking&&Math.abs(eye.y-y-1.78)<1.32)give(eye.x,eye.z,min+(Riding.active?.23:.077));
   if(dr&&Math.abs(y-Journey.display.bodyY)<1.84&&Math.abs(dr.x-x)<10&&Math.abs(dr.z-z)<10){
    const d=Math.sin(dr.h),e=-Math.cos(dr.h);
    const dot=Math.abs(c*d+s*e),across=Math.abs(c*e-s*d);
    const front=dot*dr.spec.end+across*dr.spec.w;
    const radius=across*dr.spec.end+dot*dr.spec.w+margin+.233;
    const box=StreetLife.carBounds(dr,x+c*.89,z+s*.89,dr.h);
    if(Math.abs(dr.v)>.59){
     if(Math.abs(box.lat)<dr.spec.w+.707&&Math.abs(box.fwd)<dr.spec.end+1.08){stop=true;reaction=true}
    }else give(dr.x,dr.z,radius,front,true)
   }
   for(const p of people){
    if(p===t||p.indoor||Math.abs(p.x-x)>6.8||Math.abs(p.z-z)>6.8||Math.abs(p.y-y)>.97)continue;
    // Look ahead briefly at a crossing. Do not chase a person's previous
    // position when they are already walking away.
    if(p.walker&&!p.wait&&!p.companion){
     const u=Math.sin(p.h),v=-Math.cos(p.h);
     if(u*c+v*s>.74)continue;
     const dist=Math.hypot(p.x-x,p.z-z);
     const advance=Math.min(.47*p.pace,dist*.293);
     give(p.x+u*advance,p.z+v*advance,min+(p.bike?.121:-.052))
    }else give(p.x,p.z,min+.033)
   }
  }
  t.wait=!!(t.inTalk||t.partnerWait||t.greeting>0||stop);
  // Break eye contact after passing, even when the two routes run
  // alongside one another. Safety stops and explicit replies take priority.
  const ex=eye.x-x,ez=eye.z-z,r2=ex*ex+ez*ez;
  const aware=walking&&!bike&&Math.abs(eye.y-y-1.78)<1.3&&r2<3.82**2;
  if(!aware)t.glanceEnd=0;
  else if(!t.glanceEnd)t.glanceEnd=StreetLife.clock+1.22+.45*Math.sin(t.step||0);
  t.glance=!!(reaction&&stop||aware&&StreetLife.clock<t.glanceEnd&&ex*c+ez*s>-.22);
  let bias=left;
  if(!t.inTalk&&!t.greeting&&(Math.abs(need)>.001||Math.abs(left)>.001)){
   const test=h=>this.room(x-s*h,y,z+c*h,StreetLife.roads);
   const max=bike?1.41:1.82;
   let target=clamp(need,-max,max);
   if(Math.abs(target)>.077&&!test(target)){
    if(Math.abs(alternative)<max&&Math.abs(left)<.236&&test(alternative))target=alternative;
    else target=0
   }
   const step=dt*(bike?2.04:1.26);
   const v=Motor.blend(left,target,stop?9.6:5.8,dt);
   bias=left+clamp(v-left,-step,step);
   if(Math.abs(bias)>.054&&!test(bias))bias=Math.abs(left)<.1?0:left*.7;
   if(Math.abs(bias)<.004)bias=0
  }
  t.biasWalk=bias;t.x=x-s*bias;t.z=z+c*bias;
  t.y=Math.abs(bias)>.003?pathElevation(t.x,t.z)+.043:y;
  if(dt>.0001&&!t.wait)t.h+=clamp(Math.atan((bias-left)/dt/stride),-.66,.66);
  if(t.wait)t.offset-=dt*stride;
  if(t.greeting>0)t.greeting=Math.max(0,t.greeting-dt)
 }
};
