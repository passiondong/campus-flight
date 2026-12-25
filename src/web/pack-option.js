'use strict';
// Optional flight rig for the original folding twin turbine loadout.
class KestrelPack{
 constructor(parent,low=false){
  const f=this.form=new VehicleForm.Form('Kestrel S4',low),b=f.body;
  const pi=Math.PI;
  const mat=f.material('Titanium',0xffffff,.324,.51);
  const paint=c=>VehicleForm.dye(mat,c);
  const core=paint(0x112c36),graph=paint(0x222c33),rubber=paint(0x0d151a),chrome=paint(0xbcd2d7),
   pearl=paint(0xedf5f4),burn=paint(0xc6834c),blue=paint(0x006475),signal=paint(0xff6939),line=paint(0x688a95);
  const pulse=f.material('Cooling light',0x77f9ff,0,0,{basic:true});
  const lock=f.material('Running lights',0xff924f,0,0,{basic:true});
  const mount=b.child('Load frame'),spine=mount.child('Spinal casing',[0,.289,-.176]);
  const plate=(b,m,z,points,d=.009)=>b.prism(m,[0,0,z],points,d,null,.002);
  spine.box(graph,[0,-.023,-.026],[.261,.543,.143],.041);
  spine.box(blue,[0,.024,-.088],[.231,.463,.161],.037);
  plate(spine,core,-.166,[[-.094,-.138],[-.047,-.217],[.047,-.217],[.094,-.138],[.112,.181],[.049,.245],[-.049,.245],[-.112,.181]],.047);
  plate(spine,pearl,-.191,[[0,-.189],[.075,-.126],[.096,.142],[.042,.208],[-.042,.208],[-.096,.142],[-.075,-.126]],.013);
  spine.box(rubber,[0,.007,-.203],[.087,.29,.024],.011);
  for(let i=0;i<7;i++){
   const p=[0,.12-.037*i,-.217];spine.box(i===0?signal:i>3?pulse:line,p,[.064,.012,.006])
  }
  spine.tube(graph,[0,-.185,-.224],[0,-.185,-.146],.046,.062,12);
  spine.ring(signal,[0,-.185,-.226],.035,.006);
  spine.tube(pulse,[0,-.185,-.226],[0,-.185,-.232],.024,.023,16);
  this.mount=mount.node;
  const plumeMat=this.exhaust=new T.ShaderMaterial({
   uniforms:{t:{value:0},boost:{value:0}},
   transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,toneMapped:false,
   vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float t,boost;varying vec2 v;
    void main(){float x=abs(v.x-.5)*2.,h=v.y;
     float r=(1.-.81*h)*(.94+.054*cos(34.*h-15.*t)+.04*sin(101.*h-37.*t));
     float a=1.-smoothstep(.0,r,x);
     float g=.84+.16*cos(33.*h-12.*t);
     vec3 c=mix(vec3(.082,.43,1.),vec3(.15,.97,1.),a+.25*boost);
     c=mix(c,vec3(1.),(1.-smoothstep(.0,.68,h))*a);
     gl_FragColor=vec4(c,.94*pow(a,1.08)*pow(1.-h,1.18)*g);
    }`
  });
  f.owned.push(plumeMat);
  const geo=new T.PlaneGeometry(.414,1);
  geo.translate(0,.5,0);geo.rotateX(Math.PI);f.owned.push(geo);
  this.hands=[];this.pods=[];
  this.sockets=[new V(),new V()];
  const parts=[mount.node];
  for(let k of [-1,1]){
   const side=k<0?'Right':'Left',pan=(b,m,z,points,d)=>plate(b,m,z,points.map(([x,y])=>[x*k,y]),d);
   // Harness follows the upper body and the two air intakes fold out.
   mount.wire(core,[[.086*k,.33,-.166],[.132*k,.518,-.098],[.139*k,.539,.008],[.132*k,.473,.079],[.118*k,.313,.106],[.105*k,.129,.101]],.023);
   mount.wire(signal,[[.135*k,.525,-.1],[.142*k,.561,.005],[.136*k,.491,.089]],.006);
   mount.box(chrome,[k*.124,.291,.123],[.05,.073,.025],.009,[0,.47*k,0]);
   spine.tube(chrome,[k*.094,.025,-.037],[k*.21,.025,-.054],.058,.04);
   const wing=mount.child(side+' link',[.096*k,.336,-.243]);
   pan(wing,graph,-.016,[[0,-.061],[.21,-.081],[.215,.039],[0,.095]],.071);
   pan(wing,chrome,-.057,[[0,-.038],[.211,-.064],[.21,-.027],[0,.054]],.008);
   for(let a of [0,.192])wing.tube(line,[k*a,.008,-.082],[k*a,.008,.039],.038,.04);
   const pod=wing.child(side+' turbine',[.201*k,-.036,-.01]);
   for(let [a,h,ra,rb,m] of [[-.31,-.24,.064,.092,burn],[-.24,-.166,.092,.087,graph],[-.166,.105,.089,.107,pearl],[.105,.234,.107,.102,blue],[.234,.267,.102,.115,signal],[.267,.285,.115,.093,chrome],[.285,.286,.092,.09,rubber]]){
    pod.tube(m,[0,a,0],[0,h,0],ra,rb,18)
   }
   for(let y of [-.289,-.268,-.237,-.177,.109,.121])pod.ring(y===-.177||y===.121?pulse:core,[0,y,0],y<-.24?.079:.099,.006,[pi/2,0,0],21);
   pod.ring(chrome,[0,.29,0],.072,.006,[pi/2,0,0],20);
   pod.tube(core,[0,.293,0],[0,.323,0],.049,.011,12);
   for(let i=0;i<10;i++){
    const t=pi*i/5;
    pod.box(graph,[.067*Math.sin(t),.29,.067*Math.cos(t)],[.018,.01,.041],0,[0,t+.28,0])
   }
   pod.box(core,[0,-.008,-.096],[.079,.309,.025],.013);
   pod.box(pulse,[0,.003,-.111],[.018,.151,.003]);
   pod.box(signal,[0,-.108,-.111],[.046,.018,.005]);
   const vane=pod.child(side+' stabiliser',[.065*k,.076,0]);
   pan(vane,core,0,[[0,.152],[.18,-.026],[.33,-.286],[.191,-.211],[.05,-.166],[0,-.111]],.047);
   pan(vane,pearl,-.026,[[.007,.108],[.167,-.052],[.3,-.254],[.154,-.151],[.064,-.102]],.008);
   pan(vane,signal,-.034,[[.154,-.091],[.192,-.113],[.289,-.254],[.24,-.216]],.006);
   vane.box(lock,[.313*k,-.26,0],[.021,.023,.046],.004);
   pod.tube(core,[0,-.307,0],[0,-.328,0],.076,.078);
   pod.tube(pulse,[0,-.329,0],[0,-.331,0],.059,.061,14);
   const fire=new T.Group();fire.position.y=-.329;pod.node.add(fire);
   for(let a=0;a<4;a++){
    const m=new T.Mesh(geo,plumeMat);m.rotation.y=a*pi/2;
    m.renderOrder=6;fire.add(m)
   }
   this.pods.push({k,wing:wing.node,pod:pod.node,vane:vane.node,fire});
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
   this.hands.push({bracer:bracer.node,palm:palm.node,flash,k});
   parts.push(wing.node,pod.node,vane.node,bracer.node,palm.node)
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
  const opening=TeamPose.smo(s.age/.38),extend=TeamPose.smo((s.age-.128)/.412);
  this.anchor(this.mount,1,r);this.mount.scale.set(.3+.7*opening,.21+.79*opening,.18+.82*opening);
  this.exhaust.uniforms.t.value=s.age;this.exhaust.uniforms.boost.value=s.throttle;
  for(let i=0;i<2;i++){
   const {k,wing,pod,vane,fire}=this.pods[i];
   wing.rotation.z=-k*(1-extend)*1.26;
   pod.rotation.z=k*(.39*(1-extend)-.095+.065*s.bank);
   pod.rotation.x=-.158+.179*s.throttle;
   vane.rotation.y=k*.881*(1-extend);vane.rotation.z=-k*1.22*(1-extend);
   const glow=TeamPose.smo((s.age-.279)/.197);
   fire.scale.set(glow,glow*(.719+1.423*s.throttle+.045*Math.sin(29*s.age+k)),glow);
   fire.visible=glow>.01;
   const {bracer,palm,flash}=this.hands[i],q=r.side[i];
   this.anchor(bracer,q.i+4,r);
   bracer.scale.setScalar(.12+.88*extend);
   palm.position.copy(q.wrist).lerp(q.tip,.56);
   palm.rotation.set(-s.gunAngle*s.raise+1.117*(1-s.raise),k*.114*(1-s.raise),0,'YXZ');
   palm.scale.setScalar(.203+.797*extend);
   const a=TeamPose.sat(1-(s.age-s.shots[i])/.15);
   flash.visible=a>0;flash.material.opacity=a*.91;flash.scale.set(.213*a,.213*a,.37*a);
   this.sockets[i].set(0,.014,.109).applyQuaternion(palm.quaternion).add(palm.position).applyMatrix4(r.root)
  }
 }
}
