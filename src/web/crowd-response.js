'use strict';
// Per-session game state lives outside the scene's authored characters. The
// route, dialogue, outfit, seating and match records survive a full restore.
class CrowdResponse{
 constructor(game){
  this.game=game;this.states=new Map();this.visible=[];this.active=new Set();
  this.courtPeople=new Map();this.witnesses=0;this.hits=0;this.down=0;
  this.zero=new V();this.a=new V();this.b=new V();this.nearest=new V();this.nearRay=new V();
  this.inverse=new T.Matrix4()
 }
 undo(b){
  if(b.display)RoadReaction.stand(b);
  const p=b.key;
  if(p.rig?.cycle)p.rig.cycle.bicycle.visible=true;
  if(b.before){
   const backup=b.before;
   for(const name in backup){
    if(backup[name]===undefined)delete p[name];else p[name]=backup[name]
   }
   b.before=null
  }
 }
 clear(){
  for(const b of this.states.values()){
   this.undo(b);
   const p=b.key;
   if(!p?.rig)continue;
   p.rig.waving=0;
   if(p.rig.cycle)p.rig.cycle.bicycle.visible=true;
   if(p.rig.root)p.rig.root.position.set(p.x,p.y,p.z)
  }
  this.states.clear();this.active.clear();this.visible.length=0;this.courtPeople.clear();
  this.witnesses=this.hits=this.down=0;this.tally=null
 }
 begin(dt){
  this.visible.length=0;
  for(const state of this.active)this.undo(state);
  this.active.clear();
  for(const [key,b] of this.states){
   if(key.walker&&key.route&&Number.isFinite(key.offset)&&!key.wait&&key.pace>0){
    const len=key.route.total;
    key.offset=(key.offset-dt*key.pace+len)%len
   }
   if(!b.dead&&!b.panic&&!b.awaiting&&!b.crash&&this.game.time-b.seen>1.4)this.states.delete(key)
  }
 }
 light(p,i,x,y,z,dx,dz){
  // The distant instanced walkers use the same identity if promoted.
  this.visible.push({key:p,i,x,y,z,h:Math.atan2(dx,-dz),height:p.bike?1.49:1.73,light:true})
 }
 capture(p){
  let b=this.states.get(p.key);
  if(b)return b;
  if(p.light&&!p.key.name)StreetLife.assign(p.key,p.i);
  const seed=RoadReaction.seed(p.key);
  b={...p,seed,pace:0,cycle:seed,panic:0,slow:0,run:0,awaiting:0,dead:false,health:100,last:-20,seen:this.game.time};
  this.states.set(p.key,b);
  if(!p.court&&p.key.rig)p.key.rig.waving=0;
  return b
 }
 danger(p,source,range){
  const d=Math.hypot(p.x-source.x,p.z-source.z,p.y-source.y);
  if(d>range)return;
  const b=this.capture(p);
  if(b.dead)return;
  const fresh=b.panic<=0;
  if(fresh){b.awaiting=.094+b.seed*.271;this.witnesses++}
  b.panic=Math.max(b.panic,1.21+1.42*(1-d/range)+b.seed*1.48);
  if(fresh||d<(b.danger||0)*.847){
   b.escape=Math.atan2(b.x-source.x,source.z-b.z)+(b.seed-.5)*1.02;
   b.danger=d
  }
 }
 hurt(p,amount,point,dir,push=0){
  const b=this.capture(p);if(b.dead)return;
  this.hits++;this.tally=b;
  b.health=Math.max(0,b.health-amount);b.dead=b.health<=0;
  b.last=this.game.time;b.slow=.27;
  if(!b.dead){
   b.panic=Math.max(3.2,b.panic);b.awaiting=0;
   b.escape=dir+(b.seed-.5)*1.41
  }
  if(b.dead||push>0){
   b.crash=new TrafficMotion.Stunt({x:b.x,z:b.z,force:push||2.63+b.seed*1.72,h:dir,side:b.seed<.5?-1:1,seed:b.seed},b.h);
   if(!push){b.crash.vx*=.56;b.crash.vz*=.56}
   if(b.dead)this.down++
  }
  this.game.fx.event({type:'injury',p:b,point,a:dir});
  this.game.feedback=b.dead?2:1;this.game.confirm=.148
 }
 impact(p,evt,stunt){
  const entry={key:p,x:p.x,y:p.y,z:p.z,h:p.h,height:1.74};
  if(this.states.get(p)?.dead)return;
  const b=this.capture(entry);
  this.hurt(entry,stunt.level===2?123:stunt.level?46:12,new V(p.x,p.y+.83,p.z),evt.h);
  b.crash=stunt;
  this.danger(entry,entry,6)
 }
 resolve(ray,limit){
  let pick=null,distance=limit;
  for(const p of this.visible){
   const b=this.states.get(p.key);if(b?.dead)continue;
   const y=p.y+(b?.crash?.y||0);
   const high=b?.crash?.landed ? .48 : p.height||1.75;
   const small=p.key.seated||p.seated;
   const start=this.a.set(p.x,y+.24,p.z);
   const end=this.b.set(p.x,y+high*(small?.658:.898),p.z);
   const far=ray.origin.distanceToSquared(start);
   const radius=(small?.395:.315)+Math.min(.18,Math.sqrt(far)*.0023);
   if(far>(limit+high+1)**2||ray.distanceSqToSegment(start,end,this.nearRay,this.nearest)>radius*radius)continue;
   const d=ray.origin.distanceTo(this.nearRay);if(d<.12||d>=distance)continue;
   distance=d;pick={person:p,point:this.nearRay.clone(),distance:d}
  }
  return pick
 }
 floor(b,x,z){
  if(b.court&&Math.hypot(x-b.court.x,z-b.court.z)<21)return b.court.y;
  if(b.key.indoor){
   const y=pedestrianY(x,z,false,b.y+1.73);
   if(y!==null&&Number.isFinite(y)&&Math.abs(y-b.y)<.52)return y+.026;
   return
  }
  return RoadReaction.floor(x,z,b.y)
 }
 tick(b,dt,x,y,z){
  b.seen=this.game.time;
  if(b.crash){
   const a=b.crash;
   if(!b.dead||!a.landed||a.still<.78){
    a.tick(dt,(x,z)=>this.floor(b,x,z)!==undefined);
    if(b.dead){a.recover=0;a.done=false}
    b.x=a.x;b.z=a.z;b.h=a.yaw;b.y=this.floor(b,b.x,b.z)??b.y
   }
   b.pace=0;
   if(a.done)b.crash=null;
   if(b.dead&&a.landed&&!b.pool){
    b.pool=true;this.game.decal('blood',new V(b.x,b.y+.015,b.z),this.game.up,.33+b.seed*.134)
   }
   return true
  }
  b.panic=Math.max(0,b.panic-dt);b.slow=Math.max(0,b.slow-dt);b.awaiting=Math.max(0,b.awaiting-dt);
  const frightened=b.panic>0,d=Math.hypot(b.x-x,b.z-z);
  if(!frightened&&d<.14){
   if(b.health===100)this.states.delete(b.key);
   b.x=x;b.y=y;b.z=z;b.pace=0;return false
  }
  const h=frightened?b.escape:Math.atan2(x-b.x,b.z-z);
  const turn=TrafficMotion.turn(h-b.h);
  b.h+=turn*(1-Math.exp(-dt*10.84));
  const rate=b.awaiting>0?0:frightened?(b.slow?1.06:3.64+1.317*b.seed):2.62;
  const step=Math.min(frightened?10:d,rate*(1-Math.exp(-10*dt))*dt+.94*b.pace*dt*Math.exp(-10*dt));
  let moved=0;
  if(step>.0002){
   const sign=b.seed>.5?1:-1;
   for(const shift of [0,.407,-.41,.873,-.9,1.58,-1.59,2.46]){
    const dir=b.h+sign*shift,tx=b.x+Math.sin(dir)*step,tz=b.z-Math.cos(dir)*step;
    const level=this.floor(b,tx,tz);
    if(level===undefined||!Number.isFinite(level))continue;
    b.x=tx;b.z=tz;b.y=level;moved=step;
    if(frightened&&shift){b.h=dir;b.escape=dir}
    break
   }
  }
  b.pace=dt?moved/dt:0;b.cycle+=moved/Stride.distance(b.pace,b.height);
  return true
 }
 street(dt,list){
  for(const p of list){
   if(p.aboard)continue;
   const b=this.states.get(p);
   if(b&&this.tick(b,dt,p.x,p.y,p.z)){
    const backup=b.before={};
    for(const field of ['x','y','z','h','pace','pose','seated','wait','glance','headTurn','inTalk','shadowHeight','responding','cycle','strength','gaitSpeed','frameScale','tilt','front','strafe'])backup[field]=p[field];
    p.x=b.x;p.y=b.y;p.z=b.z;p.h=b.h;
    p.pace=b.pace;p.pose='idle';p.seated=false;p.wait=b.pace<.06;p.glance=false;
    p.inTalk=false;p.headTurn=0;p.shadowHeight=.031;p.responding=true;
    if(p.pace>.15&&!b.crash){
     p.frameScale=clamp(p.rig?.legScale||.923,.81,1.14);p.cycle=b.cycle;p.strength=1;
     p.gaitSpeed=b.pace;p.tilt=0;p.front=1;p.strafe=0
    }
    this.active.add(b)
   }
   this.visible.push({key:p,x:p.x,y:p.y,z:p.z,h:p.h,height:p.bike?1.46:1.78*(p.s||1)})
  }
 }
 draw(p,actor,dt){
  const b=this.states.get(p);if(!b||!p.responding)return false;
  actor.waving=0;
  if(actor.cycle)actor.cycle.bicycle.visible=false;
  if(b.crash)return RoadReaction.draw(p,actor,dt,b);
  actor.frame(dt,p);
  const wince=Math.max(0,1-(this.game.time-b.last)/.434);
  if(wince){actor.offset('chest',.198*wince,0,(b.seed-.5)*.386*wince);actor.offset('neck',.215*wince,0,0)}
  return true
 }

 // Courts are rendered in batches in a local coordinate system. Reuse the
 // original jersey, figure, hairstyle and game object for each participant.
 court(v,id,pose,playerHeight,seated=false){
  const name=v.i+'/'+id;
  let key=this.courtPeople.get(name);
  if(!key){key={id:'hoops-'+name};this.courtPeople.set(name,key)}
  const m=pose.root.elements;
  const [x,z]=v.place(m[12],m[14]),y=v.y+m[13];
  const h=PI+v.a-Math.atan2(m[8],m[10]);
  const b=this.states.get(key);
  if(b){
   const dt=clamp(this.game.time-b.seen,0,.125);
   if(this.tick(b,dt,x,y,z)){
    if(b.crash)TrafficMotion.pose(pose,b.crash,b.y,playerHeight);
    else{
     pose.locate(b.x,b.y,b.z,PI-b.h,playerHeight);
     pose.motion({time:this.game.time,pace:b.pace,run:b.cycle,height:playerHeight,lean:.058}).solve()
    }
    const [u,w]=v.local(b.x,b.z);
    const root=pose.root,world=root.elements;
    const [px,pz]=v.local(world[12],world[14]);
    root.premultiply(this.inverse.makeRotationY(v.a)).setPosition(px,world[13]-v.y,pz);
    this.visible.push({key,court:v,x:b.x,y:b.y,z:b.z,h:b.h,height:playerHeight});
    return {x:u,z:w,y:b.y-v.y}
   }
  }
  this.visible.push({key,court:v,x,y,z,h,height:playerHeight,seated});return null
 }
 paused(v){
  for(const b of this.states.values())if(b.court===v&&(b.dead||b.panic>0||b.crash))return true;
  return false
 }
}
