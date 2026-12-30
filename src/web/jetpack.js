'use strict';
// Four independent nozzles. Pose them from the solved wrists and ankles,
// so a costume change, an aiming pose or a bank can't detach the flames.
class VectorThrusters{
 constructor(parent,low=false){
  const f=this.form=new VehicleForm.Form('Vector • four point flight',low),b=f.body;
  const mat=f.material('Carbide',0xffffff,.29,.45);
  const paint=c=>VehicleForm.dye(mat,c);
  const core=paint(0x102939),graph=paint(0x273846),chrome=paint(0xd4ebec),pearl=paint(0xe7eeee),signal=paint(0xda652d);
  const pulse=f.material('Ion liner',0x93fff4,0,0,{basic:true});
  const parts=[];
  const plumeMat=this.exhaust=new T.ShaderMaterial({
   uniforms:{t:{value:0},boost:{value:0}},
   transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,toneMapped:false,
   vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float t,boost;varying vec2 v;
    void main(){float x=abs(v.x-.5)*2.,h=v.y;
     float r=(1.-.81*h)*(.94+.054*cos(34.*h-15.*t)+.04*sin(101.*h-37.*t));
     float a=1.-smoothstep(.0,r,x);
     float g=.84+.16*cos(33.*h-12.*t);
     float inner=1.-smoothstep(.05,.88,x/max(r,.02)+h*.67);
     vec3 c=mix(vec3(.052,.43,.96),vec3(.06,1.,.95),inner);
     c=mix(c,vec3(1.,.52,.095),smoothstep(.48,.89,h)*(.43+.57*boost));
     c=mix(c,vec3(1.,.99,.86),smoothstep(.3,.83,inner));
     gl_FragColor=vec4(c,min(1.,1.42*pow(a,.95)*pow(1.-h,.81)*g));
    }`
  });
  f.owned.push(plumeMat);
  const geo=new T.PlaneGeometry(.35,1);
  geo.translate(0,.5,0);geo.rotateX(Math.PI);f.owned.push(geo);
  const jet=(part,x,y,z,rot)=>{
   const flame=new T.Group();flame.name='Exhaust';flame.position.set(x,y,z);flame.rotation.x=rot;
   for(let i=0;i<2;i++){
    const m=new T.Mesh(geo,plumeMat);m.rotation.y=i*Math.PI*.5;m.renderOrder=6;flame.add(m)
   }
   part.node.add(flame);return flame
  };
  plumeMat.side=T.DoubleSide;plumeMat.forceSinglePass=true;
  this.hands=[];this.sockets=[new V(),new V()];
  for(let k of [-1,1]){
   const side=k<0?'Right':'Left';
   const boot=b.child(side+' sole');
   boot.box(graph,[0,-.076,.055],[.139,.047,.284],.021);
   boot.box(core,[0,-.015,-.031],[.148,.124,.103],.024);
   boot.box(chrome,[k*.068,-.039,.036],[.016,.044,.202],.008);
   boot.box(pulse,[k*.077,-.044,.043],[.004,.011,.124]);
   boot.tube(graph,[0,-.081,.036],[0,-.114,.036],.071,.061,16);
   boot.ring(chrome,[0,-.114,.036],.056,.006,[Math.PI/2,0,0],16);
   boot.tube(pulse,[0,-.112,.036],[0,-.12,.036],.047,.051,14);
   const heel=jet(boot,0,-.119,.036,0);
   const bracer=b.child(side+' bracer');
   bracer.tube(core,[0,.003,0],[0,.222,0],.054,.07,12);
   bracer.tube(pearl,[0,.056,0],[0,.183,0],.063,.071,12);
   bracer.tube(signal,[0,.034,0],[0,.058,0],.06,.064,12);
   bracer.tube(pulse,[0,.011,0],[0,.022,0],.056,.057,12);
   bracer.box(graph,[k*.056,.148,0],[.039,.222,.078],.019);
   bracer.box(pulse,[k*.077,.15,0],[.005,.109,.016]);
   const palm=b.child(side+' emitter');
   palm.box(core,[0,.013,0],[.106,.102,.102],.032);
   palm.tube(graph,[0,.014,.019],[0,.014,.079],.062,.051,14);
   palm.ring(chrome,[0,.014,.081],.047,.008,null,16);
   palm.tube(pulse,[0,.014,.079],[0,.014,.087],.04,.038,14);
   const flash=new T.Mesh(new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:0x94fcff,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
   f.owned.push(flash.geometry,flash.material);flash.position.set(0,.014,.125);palm.node.add(flash);
   const hand=jet(palm,0,.014,.087,-Math.PI/2);
   this.hands.push({bracer:bracer.node,palm:palm.node,boot:boot.node,heel,hand,flash,k});
   parts.push(boot.node,bracer.node,palm.node)
  }
  f.finish(parts);f.compact();parent.add(f.root)
 }
 anchor(o,bone,r){
  const a=bone*12,m=r.frames;
  o.position.set(m[a+3],m[a+7],m[a+11]);
  const basis=this.axes??=new T.Matrix4();
  basis.set(m[a],m[a+4],m[a+8],0,m[a+1],m[a+5],m[a+9],0,m[a+2],m[a+6],m[a+10],0,0,0,0,1);
  o.quaternion.setFromRotationMatrix(basis).normalize()
 }
 animate(s,r){
  r.root.decompose(this.form.root.position,this.form.root.quaternion,this.form.root.scale);
  const glow=TeamPose.smo((s.age-.17)/.24);
  const thrust=Math.min(1,s.throttle*.88+Math.max(0,s.v.y)*.044);
  this.exhaust.uniforms.t.value=s.age;this.exhaust.uniforms.boost.value=thrust;
  for(let i=0;i<2;i++){
   const {k,boot,heel,bracer,palm,hand,flash}=this.hands[i],q=r.side[i];
   this.anchor(boot,q.i+2,r);this.anchor(bracer,q.i+4,r);
   palm.position.copy(q.wrist).lerp(q.tip,.53);
   const down=Math.PI/2+.044-.3*s.lean;
   palm.rotation.set(down*(1-s.raise)-s.gunAngle*s.raise,k*.056*(1-s.raise),k*.19*(1-s.raise),'ZXY');
   const flicker=1+.054*Math.sin(s.age*37.1+k*1.9)+.037*Math.cos(s.age*53.77);
   heel.visible=glow>.01;hand.visible=glow>.01&&s.raise<.92;
   const length=glow*flicker;
   heel.scale.set(.92,length*(.74+1.09*thrust),.92);
   hand.scale.set(.67,length*(.46+.77*thrust)*(1-s.raise),.67);
   const a=TeamPose.sat(1-(s.age-s.shots[i])/.15);
   flash.visible=a>0;flash.material.opacity=a*.91;flash.scale.set(.213*a,.213*a,.37*a);
   this.sockets[i].set(0,.014,.109).applyQuaternion(palm.quaternion).add(palm.position).applyMatrix4(r.root)
  }
 }
}
class RocketPilot{
 static views=['尾随','肩后','第一人称','迎面'];
 static equipped=null;
 static get dual(){
  if(this.equipped===null){
   let val=new URLSearchParams(location.search).get('gear');
   if(!val)try{val=localStorage.getItem('flight.gear.1')}catch{}
   this.equipped=val==='pack'
  }
  return this.equipped
 }
 static equip(dual){
  this.equipped=dual;
  try{localStorage.setItem('flight.gear.1',dual?'pack':'vector')}catch{}
  const j=QuickTravel.jet;
  if(j)j.outfitPack(dual)
 }
 outfitPack(dual){
  if(this.pack&&this.dual===dual)return;
  this.dual=dual;
  if(this.pack){this.pack.form.root.removeFromParent();this.pack.form.release()}
  this.pack=new (dual?KestrelPack:VectorThrusters)(this.group,this.low);
  if(this.active)this.render(0,this.gunAngle-this.lean)
 }
 constructor(scene,low,world){
  this.world=world;
  this.group=new T.Group();this.group.name='Vector / limb thrust';scene.add(this.group);
  this.r=new TeamPose.Skeleton();this.low=low;this.outfitPack(RocketPilot.dual);
  this.pilot=new TeamMesh.Crowd(this.group,1);
  this.cam=0;this.outfit=null;
  this.shots=[-50,-50];this.hand=0;this.time=0;
  this.v=new V();this.p=new V();this.forward=new V();this.scratch=new V();this.look=new V();this.pivot=new V();
  this.style=TeamMesh.style({skin:0xd09b74,trim:0x21cfc3,top:0x132d39,belt:0x21a6aa,shorts:0x152637,cuff:0x192a36,shoe:0x142834,sole:0xfe782f,haircut:0});
  this.active=false;this.group.visible=false
 }
 dress(id,color){
  if(typeof ActionLook==='undefined'||!Wardrobe.ready||!Wardrobe.models.has(id))return;
  this.pilot.end();
  for(const row of this.pilot.batches.values())row.mesh.visible=false;
  this.outfit=this.outfit?this.outfit.set(id,color):new ActionLook(this.group,id,color)
 }
 get x(){return this.p.x}
 get y(){return this.p.y}
 get z(){return this.p.z}
 get muzzle(){return this.pack.sockets[this.hand]}
 fire(){
  const p=this.muzzle.clone();this.shots[this.hand]=this.age;this.hand=1-this.hand;
  return p
 }
 start(x,y,z,h){
  const w=this.world;
  const floor=w.floor(x,z);
  this.p.set(x,Math.min(w.ceiling,Math.max(y,floor+.12)),z);
  this.h=h;this.v.set(0,0,0);this.age=0;this.raise=0;this.power=this.throttle=this.bank=this.lean=this.speed=this.surge=0;
  this.shots[0]=this.shots[1]=-50;this.gunAngle=0;
  this.group.visible=this.active=true;this.cam=0;
  this.apex=Math.max(this.y,floor+12.5);
  this.ground=floor;this.agl=this.y-floor;this.altitude=this.y;
  this.eyeRoll=this.eyeSpeed=0;this.eyeHeading=h;
  this.range=0;this.boost=false;this.render(0,0)
 }
 stop(){this.active=false;this.group.visible=false}
 dispose(){this.pilot.clear();this.pack.form.release();this.outfit?.dispose();this.group.removeFromParent()}
 update(dt,cmd,heading,elevation){
  const w=this.world,p=this.p,v=this.v;
  const {sin,cos,hypot,exp,min,max}=Math;
  const sat=TeamPose.sat,ease=(a,b,f)=>a+(b-a)*(1-exp(-dt*f));
  this.age+=dt;
  const armed=!!cmd.aim;
  this.boost=!!cmd.boost;
  if(armed&&this.cam===3)this.cam=0;
  this.raise=ease(this.raise,Number(armed),armed?20:7);
  const charging=TeamPose.smo((this.age-.291)/.222);
  if(cmd.lift||cmd.brake||this.age>2.37)this.apex=-Infinity;
  const climb=this.apex-p.y;
  const rise=cmd.brake?0:cmd.lift?cmd.lift*(this.boost?24:12):climb>0?min(12,climb*3.58):0;
  const s=sin(heading),c=cos(heading);
  const fwd=cmd.brake?0:cmd.drive,side=cmd.brake?0:cmd.slide;
  const dist=hypot(fwd,side),speed=(this.boost?w.speed:w.speed*.48)*(armed?.61:1)*charging/max(1,dist);
  this.h=heading;
  const friction=cmd.brake?18:dist?5.183:7.729;
  v.x=ease(v.x,(fwd*s+side*c)*speed,friction);
  v.z=ease(v.z,(-fwd*c+side*s)*speed,friction);
  v.y=ease(v.y,rise*charging,cmd.brake?20:9.44);
  const smooth=TeamPose.smo((this.age-.31)/.653);
  // Swept clearance, first over the feet and then through predicted
  // motion. Brake at a wall until thrust clears it. No teleport to roofs.
  const limit=w.radius,clamp=x=>max(-limit,min(limit,x));
  const ahead=dt+.31,up=w.floor(clamp(p.x+v.x*ahead),clamp(p.z+v.z*ahead));
  if(up>p.y-1.144&&dist&&!cmd.brake)v.y=max(v.y,min(32,4.3*(up+2.2-p.y)));
  const n=max(1,Math.ceil(dt*hypot(v.x,v.z)/.63));
  for(let j=0;j<n;j++){
   const nx=clamp(p.x+v.x*dt/n),nz=clamp(p.z+v.z*dt/n);
   if(w.floor(nx,nz)>p.y+.22){
    if(w.floor(nx,p.z)<=p.y+.04){p.x=nx;v.z*=.52}
    else if(w.floor(p.x,nz)<=p.y+.04){p.z=nz;v.x*=.52}
    else{v.x*=.46;v.z*=.46}
    v.y=max(10,v.y);break
   }
   p.x=nx;p.z=nz
  }
  this.ground=w.floor(p.x,p.z);
  const safe=this.ground+.12+.327*smooth;
  p.y=max(safe,min(w.ceiling,p.y+dt*v.y));
  if(p.y<=safe&&v.y<0||p.y>=w.ceiling&&v.y>0)v.y=0;
  this.agl=p.y-this.ground;this.speed=hypot(v.x,v.z);
  this.throttle=ease(this.throttle,sat(this.speed/w.speed+max(0,v.y)*.036),6);
  this.surge=ease(this.surge,(v.x*s-v.z*c)/w.speed,8.726);
  this.lean=ease(this.lean,(.069+this.surge*1.13)*(1-this.raise*.75),8.12);
  this.bank=ease(this.bank,(v.x*c+v.z*s)*.583/w.speed,7.19);
  this.gunAngle=elevation+this.lean;
  this.render(dt,elevation)
 }
 render(dt,elevation){
  const k=this.r,s=this.scratch,t=this.age,v=this.v;
  const open=TeamPose.smo((t-.236)/.47),charge=Math.sin(Math.min(1,t/.586)*Math.PI);
  const bob=.049*Math.sin(3.45*t)*open;
  k.locate(this.x,this.y+bob,this.z,Math.PI-this.h,1.84,this.bank,this.lean);
  k.root.setPosition(s.set(0,-1,0).applyMatrix4(k.root).add(this.pivot.set(0,1,0)));
  k.center(1.022-.226*charge,.041+.083*charge,0,.028*Math.sin(2.742*t),0,0,0,-.69*this.lean-.528*elevation);
  for(let i=0;i<2;i++){
   const q=k.side[i],a=q.k,g=this.gunAngle;
   const flash=TeamPose.sat(1-(this.age-this.shots[i])/.207);
   q.foot.set(a*(.121+open*.041),.092+open*(.068+a*.034+.018*Math.sin(t*3+a)),open*(-.248+a*.204+.129*Math.abs(this.surge)));
   q.sole.set(open*(.07+.39*this.throttle)-this.lean*.24,a*.06,-a*.054);
   q.arm.set(a*(.32+.15*open+.104*charge-.106*this.throttle),.925+.024*open+.224*charge+.028*Math.sin(3.452*t+a),.091-.198*open+.14*charge-.176*this.throttle);
   q.arm.lerp(s.set(a*(.317+.038*flash),q.shoulder.y+.594*Math.sin(g)+.031+.043*flash,q.shoulder.z+(.6-.119*flash)*Math.cos(g)),this.raise);
   q.hint.set(a*.462,-1,-.54);
   q.grab.set(a*.024,-.044,.141).lerp(s.set(0,.171*Math.cos(g),-.171*Math.sin(g)),this.raise)
  }
  k.solve();this.pack.animate(this,k);
  if(!window.CampusSkin?.draw(this,k)){
   if(this.outfit)this.outfit.draw(k,dt);else{this.pilot.draw(k,k.root,this.style,'city',0);this.pilot.end()}
  }
  this.group.visible=this.cam!==2
 }
 camera(cam,pitch,dt){
  const head=this.cam===2,front=this.cam===3,near=this.cam===1;
  const {sin,cos,min,max}=Math;
  const h=this.h+(front?Math.PI:0),theta=front?-.059:pitch;
  const y=head?1.696:near?1.47:front?1.214:1.179;
  const side=window.CampusAction?.playable ? .913 : .285;
  this.sideOffset=dt?side+((this.sideOffset??side)-side)*Math.exp(-dt*8.51):side;
  const arm=head?0:near?.587:front?0:this.sideOffset;
  const range=head?0:near?2.234:front?3.24:4.412+this.throttle*1.33;
  this.forward.set(sin(h)*cos(theta),sin(theta),-cos(h)*cos(theta));
  this.pivot.copy(this.p).add(this.scratch.set(cos(h)*arm,y,sin(h)*arm));
  let actual=range;
  for(let d=.29;d<=range+.086;d+=.243){
   const pt=this.scratch.copy(this.pivot).addScaledVector(this.forward,-d);
   if(pt.y-this.world.floor(pt.x,pt.z)<.109){actual=max(.02,d-.303);break}
  }
  this.range=!dt?actual:min(actual,this.range+(actual-this.range)*(1-Math.exp(-7.36*dt)));
  this.group.visible=!head&&this.range>.83;
  cam.position.copy(this.pivot).addScaledVector(this.forward,-this.range);
  // Horizon rolls gently into a turn. Keep pitch, yaw and action aim on
  // the optical axis. Vertical thrust on departure must not pump the lens.
  let roll=(front?-.026:.103)*this.bank;
  let f=(near?53:front?45:59)+this.throttle*10+(cam.aspect<1?9:0);
  if(head){
   const rate=dt?Math.atan2(sin(h-this.eyeHeading),cos(h-this.eyeHeading))/dt:0;
   const glide=min(1,this.speed/this.world.speed);
   const target=clamp(-.157*this.bank-.047*clamp(rate,-2,2)*glide,-.118,.118);
   const steady=VectorVisor.steady;
   this.eyeRoll=!dt?0:lerp(this.eyeRoll,steady?0:target,1-Math.exp(-(steady?16:7)*dt));
   if(Math.abs(this.eyeRoll)<.00006)this.eyeRoll=0;
   const zoom=steady?0:glide;
   this.eyeSpeed=dt?lerp(this.eyeSpeed,zoom,1-Math.exp(-(steady?12:4.6)*dt)):zoom;
   roll=this.eyeRoll;
   f=68+clamp(1.37-cam.aspect,0,1)*13+10*this.eyeSpeed
  }
  this.eyeHeading=this.h;
  cam.rotation.set(theta,-h,roll,'YXZ');
  if(Math.abs(cam.fov-f)>.012||cam.near!==.053){cam.near=.053;cam.fov=f;cam.updateProjectionMatrix()}
  cam.updateMatrixWorld(true)
 }
}
