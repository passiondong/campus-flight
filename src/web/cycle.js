'use strict';
// A shared, articulated commuter bicycle. Units are metres. A vertex carries a
// local pivot so wheels, crank and self-levelling pedals can share one draw call.
const CycleWorks={
 frame:null,helmet:null,
 crops:new WeakMap(),
 tuck(source){
  if(this.crops.has(source))return this.crops.get(source);
  const g=source.clone(),a=g.attributes.position;
  for(let i=0;i<a.count;i++){
   const y=a.getY(i)-.045;
   if(y<=-.018)continue;
   const depth=clamp((y+.018)/.058,0,1);
   const x=a.getX(i),z=a.getZ(i)-.063+.067;
   const u=Math.max(0,(y-.043)/.084);
   const k=1/Math.max(1,Math.hypot(x/.093,u,z/.137));
   const scale=1+(k-1)*depth;
   a.setXYZ(i,x*scale,.045+Math.min(y,.042+(y-.042)*scale),.063-.067+z*scale)
  }
  g.computeVertexNormals();g.computeBoundingSphere();this.crops.set(source,g);return g
 },
 kit(){
  let pieces=[],pivot=[0,0,0],metal=.22;
  const part=(g,color,x=0,y=0,z=0,tilt=0,hollow=0)=>{
   if(tilt.isQuaternion)g.applyQuaternion(tilt);else g.rotateY(tilt);
   g.translate(x,y,z);
   const n=g.attributes.position.count;
   const rgb=new Float32Array(n*3),motion=new Float32Array(n*3),paint=new Float32Array(n*2);
   const col=new T.Color(color);
   for(let i=0;i<n;i++){
    col.toArray(rgb,3*i);motion.set(pivot,i*3);paint[i*2]=hollow;paint[i*2+1]=metal
   }
   g.setAttribute('color',new T.BufferAttribute(rgb,3));g.setAttribute('cyclePivot',new T.BufferAttribute(motion,3));
   g.setAttribute('alloy',new T.BufferAttribute(paint,2));
   pieces.push(g)
  };
  const pole=(a,b,r,c,p=0,segments=8)=>{
   const mid=new V(...a).lerp(new V(...b),.5);
   const d=new V(...b).sub(new V(...a));
   const rotation=new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.clone().normalize());
   part(new T.CylinderGeometry(r,r,d.length(),segments),c,...mid.toArray(),rotation,p)
  };
  const ball=(x,y,z,w,h,l,c,p=0)=>part(new T.SphereGeometry(1,14,9).scale(w,h,l),c,x,y,z,0,p);
  const box=(x,y,z,w,h,l,c,p=0)=>part(new T.BoxGeometry(w,h,l),c,x,y,z,0,p);
  const rim=(x,y,z,r,w,c,seg=44)=>part(new T.TorusGeometry(r,w,6,seg),c,x,y,z,PI/2);
  const line=(pts,r,c,p=0,n=19)=>{
   const path=new T.CatmullRomCurve3(pts.map(a=>new V(...a)));
   part(new T.TubeGeometry(path,n,r,6,false),c,0,0,0,0,p)
  };
  const graphite=0x232831,steel=0xbac2c7,black=0x151822,grey=0x63737a,ivory=0xfff4dc;
  const join=()=>{
   const g=CFLoad.BufferGeometryUtils.mergeGeometries(pieces);
   pieces.forEach(o=>o.dispose());pieces=[];g.computeBoundingSphere();return g
  };
  for(let z of [-.544,.544]){
   pivot=[.337,z,1];
   metal=.052;rim(0,.337,z,.316,.021,graphite);rim(.015,.337,z,.309,.003,0xd0c3ac);rim(-.015,.337,z,.309,.003,0xd0c3ac);
   metal=.711;rim(0,.337,z,.288,.012,steel);
   pole([-.068,.337,z],[.068,.337,z],.024,grey);
   for(let i=0;i<28;i++){
    const a=i/28*tau;
    pole([i%2?-.036:.036,.337+.023*Math.sin(a-.49),z+.023*Math.cos(a-.49)],
     [0,.337+.285*Math.sin(a),z+.285*Math.cos(a)],.00152,steel,0,4)
   }
   for(let i of [-1,1])ball(0,.337,z+.214*i,.007,.033,.012,0xf79617);
   rim(.046,.337,z,.071,.00613,grey,24);
   pivot=[0,0,0];
   for(let sign of [-1,1]){
    const mud=[];
    for(let i=0;i<=7;i++){
     const a=(z<0?-.63:-1.34)+i*.34;mud.push([sign*.012,.337+.368*Math.cos(a),z-.368*Math.sin(a)])
    }
    line(mud,.016,0x39454c,0,24)
   }
  }
  const bottom=[0,.334,-.038],fork=[0,.744,.367],saddle=[0,.78,-.169];
  pole(bottom,saddle,.026,ivory,1);pole(bottom,fork,.033,ivory,1);pole(saddle,[0,.821,.345],.023,ivory,1);
  pole([0,.714,.382],[0,.894,.323],.029,ivory,1);
  pole([0,.859,.335],[0,1.041,.311],.017,steel);
  pole(saddle,[0,.923,-.2],.016,steel);
  for(let i of [-1,1]){
   const axle=[i*.063,.337,-.544];
   pole(bottom,axle,.013,ivory,1);pole(saddle,axle,.012,ivory,1);
   line([[0,.742,.369],[i*.058,.697,.392],[i*.064,.44,.488],[i*.064,.337,.544]],.015,ivory,1);
   line([[i*.048,.337,-.544],[i*.074,.752,-.673],[i*.074,.762,-.365],[i*.036,.69,-.208]],.006,grey,0,12);
   pole([i*.062,.337,-.545],[i*.074,.75,-.478],.005,grey);
   pole([i*.068,.736,-.713],[i*.068,.747,-.384],.012,steel);
   pole([i*.064,.337,-.544],[i*.094,.337,-.544],.018,grey)
  }
  for(let j=0;j<5;j++)pole([-.07,.76,-.702+j*.073],[.07,.76,-.702+j*.073],.006,steel);
  box(0,.74,-.735,.122,.053,.026,black);box(0,.74,-.752,.096,.029,.011,0xe32318);
  metal=.075;
  ball(0,.925,-.243,.088,.034,.091,black);
  ball(0,.93,-.162,.041,.029,.107,graphite);
  ball(0,.916,-.129,.043,.018,.073,black);
  metal=.67;
  for(let j of [-1,1]){
   line([[0,1.04,.304],[j*.132,1.039,.291],[j*.186,1.079,.288],[j*.301,1.074,.247]],.013,steel);
   pole([j*.194,1.078,.291],[j*.311,1.075,.244],.021,black);
   line([[j*.193,1.07,.294],[j*.213,1.028,.326],[j*.292,1.016,.315]],.005,grey);
   line([[j*.18,1.06,.312],[j*.139,.91,.483],[j*.01,.838,.413]],.00317,graphite);
   pole([-.088,.334+.09*j,-.038],[-.082,.337+.046*j,-.544],.0047,graphite)
  }
  ball(-.15,1.08,.295,.034,.022,.031,0xde9827);
  box(0,.867,.388,.091,.068,.068,grey);
  ball(0,.867,.426,.039,.029,.016,0xe6fffb);
  pivot=[.334,-.038,2];
  rim(-.076,.334,-.038,.091,.009,steel,32);
  for(let j of [-1,1]){
   pole([j*.081,.334,-.038],[j*.085,.334+j*.161,-.038],.014,grey);
   ball(j*.078,.334,-.038,.021,.021,.021,graphite)
  }
  for(let i of [-1,1]){
   pivot=[.334,-.038,i===1?3:4];
   box(.136*i,.334+.161*i,-.038,.116,.023,.092,black);
   box(.138*i,.334+.161*i,.011,.077,.012,.009,0xe19128)
  }
  this.frame=join();
  // Sculpt a helmet shell and visor around the portrait group's local origin.
  metal=.115;pivot=[0,0,0];
  part(new T.SphereGeometry(1,24,12,0,tau,0,1.619).scale(.101,.094,.145),0xeeeeeb,0,.044,-.067);
  for(let i=-2;i<=2;i++){
   const x=.031*i,y=Math.sqrt(1-(x/.101)**2);
   const loop=[];
   for(let j=-5;j<6;j++)loop.push([x,.043+y*.094*Math.cos(j*.201),-.067+y*.145*Math.sin(j*.201)]);
   line(loop,.00747,0x414853,0,16)
  }
  ball(0,.042,.042,.081,.006,.054,graphite);
  for(let i of [-1,1]){
   const chin=[i*.042,-.091,-.014];
   line([[i*.091,.044,-.093],[i*.084,-.008,-.112],[i*.067,-.053,-.068],chin],.00411,0x353538,0,10);
   line([[i*.081,.041,-.006],[i*.074,.005,-.018],[i*.064,-.046,-.025],chin],.00321,0x353538,0,9);
   line([chin,[i*.027,-.104,-.009],[0,-.112,-.016]],.00415,0x292b30,0,6);
   ball(i*.06,-.056,-.028,.005,.008,.008,0x242934)
  }
  const edge=[];
  for(let i=0;i<=28;i++)edge.push([.0999*Math.sin(i*tau/28),.043,-.067+.144*Math.cos(i*tau/28)]);
  line(edge,.0056,0x2d333a,0,36);
  ball(0,.034,-.164,.074,.042,.049,0x343b41);
  ball(0,.028,-.207,.037,.016,.009,0xe2462a);
  this.helmet=join()
 },
 material(tint){
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.562,metalness:.23,envMapIntensity:.53});
  m.name='Commuter bicycle';
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{bikeTint:tint});
   s.vertexShader='attribute vec3 cyclePivot; attribute vec2 alloy; uniform vec4 bikeTint; varying float surfaceType;\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   float section=cyclePivot.z;
   float angle=bikeTint.w*(section<1.5?2.967359:1.417105);
   mat2 turn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   if(section>.5&&section<2.5)objectNormal.yz=turn*objectNormal.yz;
   `)
   .replace('#include <begin_vertex>',`
   #include <begin_vertex>
   if(section>.5&&section<2.5)transformed.yz=turn*(position.yz-cyclePivot.xy)+cyclePivot.xy;
   if(section>2.5){
    vec2 off=vec2((section<3.5?.161:-.161),0.);
    transformed.yz+=turn*off-off;
   }
   surfaceType=alloy.y;
   `)
   .replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=mix(vColor.rgb,bikeTint.rgb,alloy.x);');
   s.fragmentShader='varying float surfaceType;\n'+s.fragmentShader
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=surfaceType;')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=.87-surfaceType*.77;')
  };
  return m
 }
};

class CyclePose{
 constructor(a,p){
  this.actor=a;
  if(!CycleWorks.frame)CycleWorks.kit();
  const tint=new T.Color([0xefb123,0x367fba,0x39ab9d,0xe7eeef,0x5d74a1,0xbc4239][Math.floor(p.step*23)%6]);
  this.tint={value:new T.Vector4(tint.r,tint.g,tint.b,0)};
  const m=this.material=CycleWorks.material(this.tint);
  const o=this.bicycle=new T.Mesh(CycleWorks.frame,m);
  o.name='City bicycle';o.receiveShadow=true;a.root.add(o);
  a.shadow.scale.set(.896,2.7,1);
  const helmet=this.helmet=new T.Mesh(CycleWorks.helmet,m);helmet.name='Commuter helmet';
  if(a.portrait){
   helmet.position.set(0,.045,.063);
   a.portrait.add(helmet);
   this.hair=a.portrait.children.find(o=>o.material?.name?.startsWith('People · ')&&!Expressions.kind(o.material));
   if(this.hair){this.originalHair=this.hair.geometry;this.hair.geometry=CycleWorks.tuck(this.originalHair)}
  }
  this.restore=[];
  for(let b of Object.values(a.bones))this.restore.push([b,b.quaternion.clone(),b.position.clone()]);
  const base=a.root;this.distance=p.step*2.741;
  this.riderH=['lin','ye','maya'].includes(a.fit)?.996:1.025;
  Posture.sit(a,base,[0,this.riderH,-.203],i=>[i*.139,.39,-.04],-.534);
  this.saved=[];
  for(let i of [-1,1]){
   const side=i>0?'L':'R';
   for(let l of ['thigh','calf','foot']){
    const b=a.bones[l+'_'+side];
    this.saved.push([b,b.quaternion.clone()])
   }
   Posture.arm(a,base,i,new V(i*.251,1.111,.194),new V(i*.397,-1,-.6),new V(.043*i,-.33,.92));
   const q=base.getWorldQuaternion(new T.Quaternion());
   const dir=new V(.043*i,-.33,.92).normalize().applyQuaternion(q);
   const project=v=>v.addScaledVector(dir,-v.dot(dir)).normalize();
   const here=project(Posture.pos(a,'index_01_'+side).sub(Posture.pos(a,'pinky_01_'+side)));
   const toward=project(new V(-i,0,.25).applyQuaternion(q));
   const palm=a.bones['hand_'+side];
   const angle=Math.atan2(dir.dot(here.clone().cross(toward)),here.dot(toward));
   palm.rotateOnAxis(dir.applyQuaternion(palm.getWorldQuaternion(new T.Quaternion()).invert()),angle);
   palm.updateMatrixWorld(true);
   a.aim('thumb_01_'+side,'thumb_02_'+side,new V(-.66*i,-.67,.43).applyQuaternion(q),.91,false);
   a.aim('thumb_02_'+side,'thumb_03_'+side,new V(-.086*i,-.31,.91).applyQuaternion(q),1,false);
   for(let finger of ['index','middle','ring','pinky']){
    const joint=j=>finger+'_0'+j+'_'+side;
    a.aim(joint(1),joint(2),new V(-.078*i,-.982,.31).applyQuaternion(q),1,false);
    a.aim(joint(2),joint(3),new V(-.027*i,-.32,-1).applyQuaternion(q),1,false)
   }
  }
  this.heading=p.h;this.bank=0;
  this.neck=a.bones.head.quaternion.clone();this.gaze=0;this.halt=0;this.step(0,p,true)
 }
 step(dt,p,reset=false){
  const a=this.actor,root=a.root;Parasols.hide(a);
  a.elapsed+=dt;
  a.dress();ActorDetail.update(a,p);
  const delta=Motor.turn(this.heading,p.h);
  this.heading+=delta*(1-Math.exp(-12.6*dt));
  this.bank=Motor.blend(this.bank,p.wait?-.067:clamp(delta*.75,-.258,.258),6.34,dt);
  const sn=Math.sin(this.heading),cs=Math.cos(this.heading);
  const h0=height(p.x+sn*.54,p.z-cs*.54),h1=height(p.x-sn*.54,p.z+cs*.54);
  const tilt=-Math.atan2(h0-h1,1.08);
  root.position.set(p.x,.5*(h0+h1)+.039,p.z);
  root.rotation.set(tilt,PI-this.heading,this.bank,'YXZ');
  root.updateMatrixWorld(true);
  if(!p.wait)this.distance+=(p.pace||0)*dt/(p.s||1);
  this.tint.value.w=this.distance;
  this.halt=Motor.blend(this.halt,p.wait?1:0,6.51,dt);
  const far=!!a.simple;
  const phase=this.distance*1.417105;
  this.gaze=Motor.blend(this.gaze,p.inTalk?-clamp(Motor.turn(this.heading,Math.atan2(camera.position.x-p.x,p.z-camera.position.z)),-1.17,1.17):0,6,dt);
  a.bones.head.quaternion.copy(this.neck);
  a.bones.head.rotateY(this.gaze);a.bones.head.rotateX(-.107+.026*Math.cos(phase*2));
  Expressions.frame(a,p,dt);
  if(far&&!reset&&(this.next=(this.next||0)-dt)>0)return;
  this.next=far?.052:0;
  for(let [b,q]of this.saved)b.quaternion.copy(q);
  const rot=root.getWorldQuaternion(new T.Quaternion());
  for(let i of [-1,1]){
   const side=i>0?'L':'R';
   const y=.334+.161*Math.cos(phase)*i,z=-.038+.161*Math.sin(phase)*i;
   const sole=new V(i*.14,y+.109,z-.061);
   if(i<0)sole.lerp(new V(-.274,.135,-.082),this.halt);
   const target=root.localToWorld(sole);
   Posture.solve(a,'thigh_'+side,'calf_'+side,'foot_'+side,target,new V(i*.117,.123,1).applyQuaternion(rot));
   a.aim('foot_'+side,'toe_'+side,new V(0,-.34+.122*Math.sin(phase)*i,1).applyQuaternion(rot),1,false)
  }
 }
 unseat(){
  const a=this.actor;
  for(let [b,q,p]of this.restore){b.quaternion.copy(q);b.position.copy(p)}
  this.bicycle.removeFromParent();this.helmet.removeFromParent();
  if(this.hair)this.hair.geometry=this.originalHair;
  a.shadow.scale.set(1,1,1);
  // Teleporting can return the rider before a new helmet shader has linked.
  SurfaceStream.retire(this.material);a.cycle=null
 }
}
