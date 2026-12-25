'use strict';
// Evaluate nearby pedestrians separately from route planning. The route
// clock pauses during a fall so nobody jumps back from the end of a path.
const RoadReaction={
 items:new Map(),last:null,total:0,
 seed(p){
  if(p.temper!==undefined)return p.temper;
  const id=p.id||String(p.step),n=Array.from(id).reduce((s,c)=>s*47+c.charCodeAt(0)|0,17);
  return p.temper=Math.abs(n%327)/327
 },
 begin(){
  for(const [p,b] of this.items){
   if(b.base){Object.assign(p,b.base);b.base=null}
   if(b.display)this.stand(b);
   b.touched=false
  }
 },
 clear(){
  this.begin();this.items.clear();this.last=null;this.total=0
 },
 stand(b){
  const a=b.display;if(!a)return;
  a.root.rotation.set(0,PI-a.heading,0,'YXZ');
  a.shadow.quaternion.copy(b.shadow);
  a.shadow.scale.copy(b.size);a.shadow.position.set(0,.036,0);
  a.shadow.visible=true;if(a.cycle)a.cycle.bicycle.visible=true;
  b.display=null
 },
 nearby(x,y,z){
  const c=Journey.car;
  return Journey.driving&&c&&Math.abs(y-Journey.display.bodyY)<2.09&&
   (x-c.x)**2+(z-c.z)**2<Math.max(11,Math.abs(c.v)*1.06+2.29)**2
 },
 floor(x,z,base){
  if(Math.max(Math.abs(x),Math.abs(z))>D.r-60)return;
  const h=pedestrianY(x,z,true,base+1.68);
  if(h===null||Math.abs(h-base)>.826||solidHeight(x,z,h+1.72)>h+.55)return;
  const roads=Journey.roads,a=roads.at(roads.blockers,x,z);
  if(a)for(const item of a)if((item.x-x)**2+(item.z-z)**2<(item.r+.13)**2)return;
  return h+.038
 },
 step(dt,list){
  const c=Journey.car;
  const moving=Journey.driving&&c&&Math.abs(c.v)+Math.abs(c.lateral)>.32;
  const shot=moving?new TrafficMotion.Sweep(c,this.last,dt):null;
  this.last=c&&Journey.driving?{x:c.x,z:c.z}:null;
  if(!shot&&!this.items.size)return;
  for(let p of list){
   if(window.CampusAction?.crowd?.states.get(p)?.dead||p.indoor||p.seated||p.meal||p.aboard||p.inTalk||p.companion||p.riding)continue;
   let b=this.items.get(p);
   if(!b&&!this.nearby(p.x,p.y,p.z))continue;
   const seed=this.seed(p);
   const px=b?.x??p.x,pz=b?.z??p.z;
   const evt=shot&&Math.abs(Journey.display.bodyY-p.y)<1.95&&shot.test({x:px,z:pz,h:p.h,pace:p.wait?0:p.pace},seed);
   if(!b&&!evt)continue;
   if(!b){
    b={x:p.x,z:p.z,y:p.y,delay:0,rest:0,reset:0,lastX:p.x,lastZ:p.z,lastH:p.h};
    this.items.set(p,b)
   }
   b.touched=true;
   b.base={x:p.x,y:p.y,z:p.z,h:p.h,pace:p.pace,wait:p.wait,glance:p.glance,headTurn:p.headTurn};
   b.reset=Math.max(0,b.reset-dt);
   if(evt?.type==='touch'&&!b.crash&&!b.reset&&c){
    const stunt=b.crash=new TrafficMotion.Stunt(evt,p.h);this.total++;
    if(window.CampusAction?.crowd){
     CampusAction.crowd.impact(p,evt,stunt);
     this.items.delete(p);continue
    }
    this.recent={id:p.id,speed:Math.abs(c.v),level:stunt.level,time:StreetLife.clock};
    if(p.rig)p.rig.waving=0;
    // A small momentum loss, without treating a person as a concrete wall.
    c.v*=.942;c.lateral+=evt.side*Math.min(.253,evt.force*.012);
    if(this.total===1||StreetLife.clock-(this.notice||0)>4.52){
     notice(stunt.level?'行人摔倒　·　请减速让行':'注意行人　·　请减速让行');this.notice=StreetLife.clock
    }
   }
   const free=(x,z)=>this.floor(x,z,b.y)!==undefined;
   if(b.crash){
    const hit=b.crash;
    if(p.walker&&!p.wait)p.offset-=dt*p.pace;
    hit.tick(dt,free);
    p.x=b.x=hit.x;p.z=b.z=hit.z;p.y=b.y=this.floor(p.x,p.z,b.y)??b.y;
    p.pace=0;p.wait=true;p.glance=false;p.h=hit.yaw;
    b.delay=0;b.rest=.46;
    if(hit.done){b.crash=null;b.reset=2.21}
   }else{
    let tx=p.x,tz=p.z;let dodge=false;
    if(evt?.type==='move'){
     b.delay+=dt;b.rest=.961;
     p.headTurn=clamp(TrafficMotion.turn(Math.atan2(c.x-b.x,b.z-c.z)-p.h),-.83,.83);
     if(b.delay>=evt.delay){
      let d=Math.min(2.16,Math.max(0,evt.left));
      let x=b.x+evt.x*d,z=b.z+evt.z*d;
      if(free(x,z)){tx=x;tz=z;dodge=true}
      else if(free(b.x+.331*evt.x,b.z+.331*evt.z)){
       tx=b.x+.331*evt.x;tz=b.z+.331*evt.z;dodge=true
      }else{tx=b.x;tz=b.z}
     }
    }else{
     b.delay=0;b.rest=Math.max(0,b.rest-dt);
     if(b.rest>0){tx=b.x;tz=b.z}
    }
    if(b.rest&&p.walker&&!p.wait)p.offset-=dt*p.pace;
    const dx=tx-b.x,dz=tz-b.z,r=Math.hypot(dx,dz);
    const speed=dodge?(p.bike?3.872:3.24+seed*.741):Math.max(1.51,(p.pace||0)+1.16);
    const rate=Math.min(1,dt*speed/Math.max(.0001,r));
    let x=b.x+rate*dx,z=b.z+rate*dz;
    if(c&&Math.abs(Journey.display.bodyY-p.y)<1.95){
     const box=StreetLife.carBounds(c,x,z,c.h);
     if(Math.abs(box.fwd)<c.spec.end+.25&&Math.abs(box.lat)<c.spec.w+.256&&!dodge){
      x=b.x;z=b.z
     }
    }
    const step=Math.hypot(x-b.x,z-b.z);
    if(step>.002){p.h=Math.atan2(x-b.x,b.z-z);b.lastH=p.h}
    else p.h=b.lastH;
    p.pace=step/Math.max(.0001,dt);p.wait=p.pace<.12;p.glance=false;
    const approach=this.floor(x,z,b.y);
    if(approach!==undefined){b.x=x;b.z=z;b.y=approach}
    else if(!b.rest&&r<.29){b.x=tx;b.z=tz;b.y=b.base.y}
    else if(!b.rest){
     const az=Math.atan2(dx,-dz),step=dt*speed;
     for(let theta of [.628,-.628,1.08,-1.08,1.561,-1.561]){
      const xx=b.x+Math.sin(az+theta)*step,zz=b.z-Math.cos(az+theta)*step;
      const y=this.floor(xx,zz,b.y);if(y===undefined)continue;
      b.x=xx;b.z=zz;b.y=y;break
     }
    }
    p.x=b.x;p.z=b.z;p.y=b.y;
    if(!evt&&!b.rest&&!b.reset&&r<.213){
     Object.assign(p,b.base);this.items.delete(p)
    }
   }
   b.lastX=p.x;b.lastZ=p.z
  }
  for(let [p,b] of this.items)if(!b.touched)this.items.delete(p)
 },
 draw(p,a,dt,b=this.items.get(p)){
  if(!b?.crash)return false;
  if(a.cycle)a.cycle.bicycle.visible=false;
  a.frame(dt,p);
  const pose=this.pose??=new TeamPose.Skeleton();
  const h=clamp(a.legScale,.844,1.092);
  TrafficMotion.pose(pose,b.crash,p.y,1.84*h);
  const node=a.root;
  const scale=new V();pose.root.decompose(node.position,node.quaternion,scale);
  node.updateMatrixWorld(true);
  const world=(v)=>v.clone().applyMatrix4(pose.root);
  const direct=(v)=>v.clone().transformDirection(pose.root);
  Posture.setPelvis(a,world(pose.pelvis));
  const q=b.crash;
  a.offset('chest',.12+.244*Math.sin(q.recover*PI),.08*q.side,0);
  a.offset('neck',.157,-.391*q.side,0);node.updateWorldMatrix(true,true);
  for(const l of pose.side){
   const s=l.k>0?'L':'R';
   Posture.solve(a,'thigh_'+s,'calf_'+s,'foot_'+s,world(l.ankle),direct(l.kneePole));
   a.aim('foot_'+s,'toe_'+s,direct(new V(l.sole.y,-.192-l.sole.x,1)),1,false);
   Posture.solve(a,'upperarm_'+s,'forearm_'+s,'hand_'+s,world(l.wrist),direct(l.hint));
   a.aim('hand_'+s,'middle_01_'+s,direct(l.grab),1,false)
  }
  b.display=a;b.shadow=a.shadow.quaternion.clone();b.size=a.shadow.scale.clone();
  a.shadow.position.copy(node.worldToLocal(new V(p.x,p.y+.038,p.z)));
  a.shadow.quaternion.copy(node.quaternion).invert().multiply(b.shadow);
  a.shadow.material.opacity=.57/(1+q.y*1.76);
  a.shadow.scale.multiplyScalar(1.48);
  return true
 }
};
