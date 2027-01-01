'use strict';
// Hands follow the rotating steering rim, feet rest on separate pedals. The two-link
// solver keeps limbs the same length at full lock. Inputs are local to the vehicle.
const Posture={
 origin:new V(),scale:new V(),
 pos(rig,name){return rig.bones[name].getWorldPosition(new V())},
 // Pose-local transforms only. No orientation is shared between actors
 // or kept across a clip change. readRotation expects a current matrix.
 readRotation(b,q=new T.Quaternion()){
  b.matrixWorld.decompose(this.origin,q,this.scale);return q
 },
 chain(){
  const active=new Set(),inv=new T.Quaternion();
  return (bone,goal,weight=1)=>{
   const parent=bone.parent;
   if(!active.has(parent))parent.updateWorldMatrix(true,false);
   goal.premultiply(this.readRotation(parent,inv).invert());
   bone.quaternion.slerp(goal,weight);
   bone.updateWorldMatrix(false,false);
   active.add(bone)
  }
 },
 // Read the wrist and refresh just the three knuckles used for its basis.
 handBasis(rig,joint){
  const wrist=rig.bones[joint('hand')];
  wrist.updateWorldMatrix(true,false);
  const point=name=>{
   const b=rig.bones[joint(name)];
   b.updateWorldMatrix(b.parent!==wrist,false);
   return new V().setFromMatrixPosition(b.matrixWorld)
  };
  const forward=point('middle_01').sub(new V().setFromMatrixPosition(wrist.matrixWorld)).normalize();
  return {forward,edge:point('index_01').sub(point('pinky_01')),wrist}
 },
 roll(wrist,arm,forward,angle,twist){
  // handBasis has already updated the entire forearm chain.
  if(arm!==wrist.parent)arm.updateWorldMatrix(true,false);
  const goal=new T.Quaternion().setFromAxisAngle(forward,angle).multiply(this.readRotation(wrist));
  const axis=new V().setFromMatrixPosition(wrist.matrixWorld).sub(new V().setFromMatrixPosition(arm.matrixWorld)).normalize();
  axis.applyQuaternion(this.readRotation(arm).invert());
  arm.rotateOnAxis(axis,twist);
  arm.updateWorldMatrix(false,false);
  if(wrist.parent!==arm)wrist.parent.updateWorldMatrix(true,false);
  wrist.quaternion.copy(this.readRotation(wrist.parent).invert().multiply(goal));
  wrist.updateMatrixWorld(true)
 },
 // The second joint inherits the newly solved first joint. Nonstandard
 // hand hierarchies still request the full ancestor walk in rig.aim.
 bend(rig,wrist,a,b,c,d,e,t=1,u=t){
  rig.aim(a,b,d,t,true,wrist);
  rig.aim(b,c,e,u,true,rig.bones[a]);
  const tip=rig.bones[c];
  if(tip)tip.updateWorldMatrix(tip.parent!==rig.bones[b],false);
  return tip
 },
 solve(rig,a,b,c,wanted,pole){
  const x=rig.bones[a],y=rig.bones[b],z=rig.bones[c];
  x.updateWorldMatrix(true,false);y.updateWorldMatrix(y.parent!==x,false);z.updateWorldMatrix(z.parent!==y,false);
  const A=new V().setFromMatrixPosition(x.matrixWorld),B=new V().setFromMatrixPosition(y.matrixWorld),C=new V().setFromMatrixPosition(z.matrixWorld);
  const l1=A.distanceTo(B),l2=B.distanceTo(C);
  const d=wanted.clone().sub(A);
  const dist=clamp(d.length(),Math.abs(l1-l2)+.008,l1+l2-.0002);
  d.normalize();
  const u=(l1*l1-l2*l2+dist*dist)/(2*dist),v=Math.sqrt(Math.max(0,l1*l1-u*u));
  const toward=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
  const bend=A.clone().addScaledVector(d,u).addScaledVector(toward,v);
  const end=d.multiplyScalar(dist).add(A);
  rig.aim(a,b,bend.clone().sub(A),1,false,x.parent);
  rig.aim(b,c,end.sub(bend),1,false,x)
 },
 setPelvis(rig,pos){
  const hips=rig.bones.hips;
  hips.position.copy(hips.parent.worldToLocal(pos.clone()));hips.updateWorldMatrix(false,false)
 },
 sit(rig,base,hip,heels,lean){
  rig.resetOffsets();rig.mix.update(0);
  this.setPelvis(rig,base.localToWorld(new V(...hip)));
  const save=(n,x)=>rig.bones[n].rotateX(x);
  save('spine',-lean*.32);save('spine1',-lean*.45);
  save('chest',-lean*.23);save('neck',lean*.88);
  rig.root.updateMatrixWorld(true);
  const q=base.getWorldQuaternion(new T.Quaternion());
  for(let i of [-1,1]){
   const side=i>0?'L':'R';
   const [x,y,z]=heels(i);
   this.solve(rig,'thigh_'+side,'calf_'+side,'foot_'+side,base.localToWorld(new V(x,y,z)),new V(i*.108,1,.13).applyQuaternion(q));
   rig.aim('foot_'+side,'toe_'+side,new V(.01*i,-.2,1).applyQuaternion(q),1,false)
  }
 },
 swivel(rig,heading,lean){
  const head=rig.bones.head;head.quaternion.copy(rig.restHead);
  head.rotateY(heading);head.rotateZ(lean)
 },
 arm(rig,base,sign,goal,pole,forward){
  const s=sign>0?'L':'R';
  const q=base.getWorldQuaternion(new T.Quaternion());
  this.solve(rig,'upperarm_'+s,'forearm_'+s,'hand_'+s,
   base.localToWorld(goal),pole.applyQuaternion(q));
  rig.aim('hand_'+s,'middle_01_'+s,forward.applyQuaternion(q),1,false)
 }
};
class SeatedDriver{
 constructor(display,car,visitor=false){
  this.display=display;this.spec=car.spec;this.car=car;
  const guest=visitor?Companion.who:null;
  const style={styling:!visitor&&display===Journey.display,id:visitor?'guest':'driver',name:guest?.name||'驾驶员',face:guest?Portraits.pick(guest):visitor?'lin':(display===Journey.display?Avatar.face:'ning'),model:guest?.model||'walker',
   x:0,y:0,z:0,h:PI,step:1.13,accent:guest?.accent||(display===Journey.display?PlayerStyle.color:0x334152),shadow:false};
  this.visitor=visitor;
  const person=this.person=ActorArt.get(style.model,style);
  person.style(style);person.mix.update(.04);
  const mesh=display.body;mesh.add(person.root);
  const sl=car.type==='sl63',sport=sl||car.type==='sport',suv=car.type==='suv';
  const wheel=this.wheel=sl?[.37,.793,-.066]:[.37,suv?1.09:sport?.74:.94,suv?.052:sport?-.048:-.128];
  let h=sl?.399:sport?.344:suv?.701:.506;
  const x=(visitor?-1:1)*.37,z=wheel[2]-(sport?.33:.324);
  person.root.scale.setScalar(sl?(visitor?.993:1.003):visitor?.96:sport?.923:.951);
  person.root.updateMatrixWorld(true);
  Posture.sit(person,mesh,[x,h,z],i=>[x+.124*i,sport?.218:suv?.323:.213,z+(sport?.705:.641)-i*.043],sport?.187:.112);
  person.restHead=person.bones.head.quaternion.clone();
  person.interior.value=.14;
  this.rest={};
  for(const [n,o] of Object.entries(person.bones))this.rest[n]=o.quaternion.clone();
  this.conceal=[];
  person.body.traverse(o=>{if(o.isMesh&&o.name.endsWith('-skin'))this.conceal.push(o)});
  if(person.portrait)this.conceal.push(person.portrait);
  this.setHand(0);this.old=0;
  if(!visitor&&display===Journey.display&&person.rimAt&&['ning','lin','ye','maya','lan','kai'].includes(person.fit))this.watch=new WristDial(this);
  this.belt=new Webbing(this,[x,h,z])
 }
 setHand(angle){
  const base=this.display.body,a=this.person;
  const [x,y,z]=this.wheel;
  for(let i of [-1,1]){
   const side=i<0?'R':'L';
   for(const name of ['upperarm','forearm','hand'])a.bones[name+'_'+side].quaternion.copy(this.rest[name+'_'+side]);
   if(this.visitor){
    Posture.arm(a,base,i,new V(-x+i*.152,y-.289,z-.187),new V(i*.84,-1,-.1),new V(-.36*i,-.37,.84));continue
   }
   // At high steering angles, slide the grip just as a driver repositions their hands.
   const theta=i*.318+angle;
   const u=i*Math.cos(theta),v=i*Math.sin(theta);
   const radial=new V(u,.94*v,.342*v);
   const along=new V(-i*v,i*.94*u,i*.342*u);
   const normal=new V(0,-.342,.94);
   const grip=new V(x,y,z).addScaledVector(radial,.172);
   const wrist=grip.clone().addScaledVector(normal,-.067).addScaledVector(radial,.034).addScaledVector(along,-.058);
   const handDir=normal.clone().addScaledVector(radial,-.106).addScaledVector(along,.598).normalize();
   Posture.arm(a,base,i,wrist,new V(i*.61,-1,-.25),handDir.clone());
   const q=base.getWorldQuaternion(new T.Quaternion());
   // Roll the palm so that the row of knuckles follows the rim tangent. Without
   // this constraint a two-bone solve can place the wrist but leaves the thumb floating.
   const axis=handDir.clone().applyQuaternion(q);
   const ortho=t=>t.addScaledVector(axis,-t.dot(axis)).normalize();
   const across=ortho(Posture.pos(a,'index_01_'+side).sub(Posture.pos(a,'pinky_01_'+side)));
   const target=ortho(along.clone().applyQuaternion(q));
   const spin=Math.atan2(axis.dot(across.clone().cross(target)),across.dot(target));
   const palm=a.bones['hand_'+side],local=axis.applyQuaternion(palm.getWorldQuaternion(new T.Quaternion()).invert());
   palm.rotateOnAxis(local,spin);palm.updateMatrixWorld(true);
   const aim=(nx,ny,nz)=>radial.clone().multiplyScalar(nx).addScaledVector(along,ny).addScaledVector(normal,nz).applyQuaternion(q);
   for(let digit of ['index','middle','ring','pinky']){
    const k=digit+'_01_'+side;
    a.bones[k].quaternion.copy(this.rest[k]);
    const knuckle=digit+'_02_'+side,tip=digit+'_03_'+side;
    a.bones[knuckle].quaternion.copy(this.rest[knuckle]);
    a.aim(k,knuckle,aim(-.94,0,digit==='pinky'?.53:.17),1,false);
    a.aim(knuckle,tip,aim(-.47,0,-.91),1,false)
   }
   const one='thumb_01_'+side,two='thumb_02_'+side,three='thumb_03_'+side;
   a.bones[one].quaternion.copy(this.rest[one]);
   a.bones[two].quaternion.copy(this.rest[two]);
   a.aim(one,two,aim(-.79,.51,-.14),1,false);
   a.aim(two,three,aim(-.41,.68,.39),1,false)
  }
 }
 update(dt,inside,look=0){
  this.person.dress();
  this.belt.update();this.belt.mesh.visible=true;
  if(!this.visitor){this.person.elapsed+=dt;Expressions.frame(this.person,null,dt)}
  for(const o of this.conceal)o.visible=!inside||this.visitor;
  if(!this.person.fit&&!this.visitor)this.person.body.visible=!inside;
  const angle=.756*Math.tanh(this.car.steer*5.01);
  if(Math.abs(this.old-angle)>.001){
   this.setHand(angle);this.old=angle
  }
  const live=inside&&this===DriverCab.seat&&!SocialView.inCar;
  DriverHands.bind(this,live);
  this.watch?.update(live);
  if(!this.visitor)Posture.swivel(this.person,-this.car.steer*.36-clamp(look,-.77,.77)*.64,-this.car.roll*.38)
 }
 dispose(){this.watch?.dispose();DriverHands.bind(this,false);this.belt.dispose();for(const o of this.conceal)o.visible=true;ActorArt.release(this.person)}
}
window.DriverCab={
 attach(display,car){
  this.clear();
  if(display.isTank)return;
  this.dash=display.roadster?new SLDash(display,car):new RoadCockpit(display,car);
  this.seat=new SeatedDriver(display,car);
  // Don't compile a dashboard that is removed by a pending camera change
  // or an immediate dismount before the first driving frame.
  // The SL shares its interior with the exterior. Rendering an extra
  // rear camera and compiling all the nearby rooms on the first frame
  // would delay hand-off from flight even for a chase-only drive.
  this.nextCab=display.roadster?null:display;
  this.lastPrep=null
 },
 preload(display){
  if(!this.dash?.shell||quality===2)return;
  const mark=performance.now(),start=renderer.info.programs.length,saved=renderer.getRenderTarget();
  if(saved)return;
  // While boarding, prepare the same rear-view texture and light variants
  // that the cabin will use, plus nearby indoor materials on the route.
  const needsUpdate=renderer.shadowMap.needsUpdate;
  try{
   this.dash.mirror(.004);
   const shell=this.dash.shell;
   shell.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.renderOrder=-22});
   renderer.compile(shell,camera,scene);
   const used=new Set();
   for(const room of Venues.rooms){
    if(Math.hypot(room.site.x-this.dash.car.x,room.site.z-this.dash.car.z)>274)continue;
    const group=new T.Group();
    room.root.traverse(o=>{
     if(!o.isMesh||o.isSkinnedMesh||!o.material||Array.isArray(o.material))return;
     const mat=o.material;
     const key=[mat.customProgramCacheKey(),mat.type,!!mat.map,mat.side,mat.transparent,!!o.isInstancedMesh,mat.vertexColors].join('/');
     if(used.has(key))return;
     used.add(key);group.children.push(o)
    });
    renderer.compile(group,camera,scene);group.children.length=0
   }
  }finally{renderer.shadowMap.needsUpdate=needsUpdate}
  this.lastPrep={added:renderer.info.programs.length-start,ms:performance.now()-mark}
 },
 frame(dt){
  if(!Journey.driving)return;
  if(this.nextCab){
   const d=this.nextCab;this.nextCab=null;
   if(d===Journey.display)this.preload(d)
  }
  const car=Journey.car.visual();
  if(this.seat){
   this.seat.car=car;
   // At normal chase distance the driver's hands occupy a few pixels.
   // The cockpit, roof controls, boarding and portrait cameras stay full.
   const chase=Journey.cam===0&&FramePace.budget>=2&&!SocialView.active&&!CampusLens.active&&
    !Journey.door&&!CampusAccess.active&&camera.position.distanceToSquared(this.seat.display.root.position)>4.61**2;
   ActorDetail.choose(this.seat.person,false,false,false,chase)
  }
  if(this.dash)this.dash.car=car;
  this.seat?.update(dt,Journey.cam===1||SocialView.inCar,Journey.cam===1?Journey.aim:0);
  this.dash?.frame(dt,Journey.cam===1||SocialView.inCar)
 },
 clear(){
  this.seat?.dispose();this.dash?.dispose();
  this.nextCab=this.seat=this.dash=null
 }
};

class Dashboard{
 constructor(display,car){
  this.car=car;this.display=display;this.items=[];this.resources=[];
  this.root=new T.Group();this.root.name='Cockpit instruments';display.body.add(this.root);
  const sport=car.type==='sport',suv=car.type==='suv';
  const lift=sport?-.24:suv?.15:0,shift=sport?.07:suv?.18:0;
  const surface=(geom,x,y,z,tilt,w,h,bg)=>{
   const c=canvas(w,h),tex=texture(c);
   const mat=new T.MeshBasicMaterial({map:tex,color:0xf9fcff,side:T.DoubleSide,toneMapped:false});
   const o=new T.Mesh(geom,mat);
   o.rotation.set(tilt,PI,0,'XYZ');o.position.set(x,y+lift,z+shift);
   c.fillStyle=bg;c.fillRect(0,0,w,h);
   this.root.add(o);this.items.push({c,tex,o});this.resources.push(geom,mat,tex);return c
  };
  this.baseY=.96;
  for(const x of [.423,.28]){
   const scale=.0377;
   surface(new T.CircleGeometry(scale,40),x,.958,-.0387,-.246,256,256,'#0c1317')
  }
  surface(new T.PlaneGeometry(.062,.044),.3514,.958,-.035,-.22,240,176,'#0f1921');
  surface(new T.PlaneGeometry(.295,.176),0,.919,-.086,-.382,512,304,'#103043');
  this.cooldown=0;this.frame(1,true)
 }
 dial(c,rpm){
  c.fillStyle='#0b1116';c.fillRect(0,0,256,256);
  c.strokeStyle='#8eacb5';c.lineWidth=3;
  c.beginPath();c.arc(128,128,124,0,tau);c.stroke();
  c.save();c.translate(128,128);
  const end=rpm?7:160,step=rpm?7:8,range=PI*1.52,angle=PI*.74;
  c.textAlign='center';c.textBaseline='middle';
  for(let k=0;k<=step*4;k++){
   const a=angle+range*(k/step/4);
   const x=Math.cos(a),y=Math.sin(a),R=k%4?106:92;
   c.strokeStyle=rpm&&k>=23?'#fa6a53':'#bdd4ce';c.lineWidth=k%4?2.2:5.4;
   c.beginPath();c.moveTo(117*x,117*y);c.lineTo(R*x,R*y);c.stroke();
   if(k%4===0){
    c.font='bold 20px Arial';c.fillStyle=rpm&&k>=23?'#ff7969':'#fbfffc';
    c.fillText(String(Math.round(end*k/step/4)),76*x,76*y)
   }
  }
  const speed=Math.abs(this.car.v)*3.6;
  const val=rpm?this.car.rpm*.001:speed;
  const turn=angle+range*clamp(val/end,0,1);
  c.beginPath();c.arc(0,0,115,angle,turn);c.strokeStyle=rpm?'#e88755':'#74ebc4';c.lineWidth=6;c.stroke();
  c.save();c.rotate(turn);
  c.fillStyle='#ff8060';c.beginPath();c.moveTo(-22,-7);c.lineTo(112,-1.85);c.lineTo(112,1.85);c.lineTo(-22,7);c.fill();
  c.restore();
  c.fillStyle='#c8d7d4';c.beginPath();c.arc(0,0,13,0,tau);c.fill();
  c.font='bold 18px Arial';c.fillText(rpm?'x1000':'km/h',0,67);
  c.restore()
 }
 center(c){
  const car=this.car;
  c.fillStyle='#0c151e';c.fillRect(0,0,240,176);
  c.textAlign='center';c.textBaseline='middle';c.font='bold 82px Arial';c.fillStyle='#eff8f5';
  c.fillText(String(Math.round(Math.abs(car.v)*3.6)),120,72);
  c.fillStyle='#8ce8d1';c.font='bold 30px Arial';c.fillText((car.gear<0?'R':'D'+car.ratio)+'   km/h',120,139);
  for(const j of [-1,1]){
   const turn=Journey.pulse;
   if(turn!==j&&turn!==2)continue;
   c.save();c.translate(120+j*90,72);c.scale(j,1);
   poly(c,[[[-22,-6],[0,-6],[0,-16],[22,0],[0,16],[0,6],[-22,6]]],'#67ffc4');
   c.restore()
  }
 }
 navigation(c){
  const b=this.car;
  c.fillStyle='#101e27';c.fillRect(0,0,512,304);
  c.save();c.translate(294,184);c.rotate(-b.h);
  // A heading-up local map of road axes and the next part of the route.
  const scale=1.54;
  for(const e of Journey.roads.edges){
   const dx=e.a.x-b.x,dz=e.a.z-b.z;
   if(dx*dx+dz*dz>244*244)continue;
   c.lineCap='round';c.lineWidth=Math.max(2,scale*e.w);c.strokeStyle=e.name?'#486270':'#324955';
   c.beginPath();c.moveTo(dx*scale,dz*scale);c.lineTo((e.b.x-b.x)*scale,(e.b.z-b.z)*scale);c.stroke()
  }
  const route=Journey.route;
  if(Journey.objective&&route){
   c.beginPath();c.moveTo(0,0);
   for(let e of route.edges){
    if(e.t+e.l<(route.progress||0))continue;
    if(e.t>(route.progress||0)+279)break;
    c.lineTo((e.x+e.c*e.l-b.x)*scale,(e.z+e.s*e.l-b.z)*scale)
   }
   c.lineWidth=7;c.strokeStyle='#45ead0';c.stroke()
  }
  c.restore();
  poly(c,[[[294,163],[312,202],[294,194],[276,202]]],'#ffd875','#253138',3);
  c.fillStyle='#123039';c.fillRect(0,0,512,54);
  c.fillStyle='#e7fffa';c.textBaseline='middle';c.textAlign='left';c.font='600 24px Microsoft YaHei UI, sans-serif';
  c.fillText(Journey.road?.e.name||school.title,17,29,284);
  c.font='bold 21px Arial';c.fillStyle='#82ecd8';c.textAlign='right';c.fillText(school.en+'  /  '+(Journey.auto?'AUTO':'DRIVE'),490,28);
  if(Journey.turn&&Journey.objective){
   c.fillStyle='#20414b';c.fillRect(0,254,512,50);
   c.font='600 23px Microsoft YaHei UI, sans-serif';c.textAlign='left';c.fillStyle='#dcfcf5';
   c.fillText(Journey.turn.label,17,279,332);
   c.textAlign='right';c.fillText(Math.round(Journey.turn.distance)+' m',492,279)
  }
 }
 frame(dt,inside){
  this.cooldown-=dt;
  if(this.cooldown>0)return;
  this.cooldown=inside?.074:.61;
  if(!inside&&Journey.cam===2)return;
  const [rpm,speed,gear,map]=this.items;
  this.dial(rpm.c,true);this.dial(speed.c,false);this.center(gear.c);this.navigation(map.c);
  for(const {tex} of this.items)tex.needsUpdate=true
 }
 dispose(){FleetArt.detach(this.root,this.resources)}
}
