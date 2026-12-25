'use strict';
// Highly asymmetric tail fan and long main blades use the same two-pass
// representation. Actual moving blades at start-up, swept exposure at speed.
// No video, no per-pixel temporal history and no second world render.
Apache.prototype.exposure=function(rotor,diameter,tail){
 const n=tail?256:512;
 const {PI,cos,sin}=Math;
 const arcs=tail?[0,1.047,PI,PI+1.047]:[0,PI/2,PI,1.5*PI];
 const mat=this.form.decal('Apache · '+(tail?'tail':'main')+' swept rotor',n,n,(c,w,h)=>{
  c.translate(w/2,h/2);c.scale(w/2,h/2);
  // The faint full disc keeps the pilot from seeing a strobe as frame
  // rate changes. A softer exposure leads and trails each real blade.
  const ring=(r,width,color)=>{
   c.lineWidth=width;c.strokeStyle=color;
   c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke()
  };
  const grad=c.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,'#12161700');grad.addColorStop(.109,'#16181900');
  grad.addColorStop(.176,'#181b1b51');grad.addColorStop(.541,'#15191826');grad.addColorStop(.957,'#171a1816');
  grad.addColorStop(1,'#17191700');
  c.fillStyle=grad;c.fillRect(-1,-1,2,2);
  for(let a of arcs){
   c.save();c.rotate(a);
   for(let i=-24;i<=24;i++){
    c.save();c.rotate(i*(tail?.02:.016));
    c.fillStyle='rgba(13,18,21,'+(.024*(1-Math.abs(i)/29))+')';
    c.beginPath();c.moveTo(.104,-.029);c.lineTo(.935,-.033);c.lineTo(.996,.003);
    c.lineTo(.99,.039);c.lineTo(.113,.019);c.closePath();c.fill();
    c.restore()
   }
   c.restore()
  }
  ring(.984,tail?.028:.009,tail?'#d5dfcc2e':'#24272920');
  if(!tail)ring(.96,.006,'#d9dfd909')
 },{basic:true,toneMapped:false,transparent:true,opacity:0,alphaTest:0,depthWrite:false,forceSinglePass:true});
 const disk=this.move(rotor.child(tail?'Apache · tail exposure':'Apache · main exposure'));
 disk.plane(mat,[0,.002,0],diameter,diameter,[-PI/2,0,0]);
 return {m:mat,node:disk.node}
};
Apache.prototype.rotor=function(){
 const B=this.B,L=this.low;
 const {PI,sin,cos}=Math,{TAU,list,interp,smooth,spow,dye}=VehicleForm;
 // The pylon is fixed, the swashplate, grips and blades are independent.
 const mast=B.child('Apache · gearbox');
 for(let [m,y,z,r,w] of [
  [this.cast,2.941,3.091,.284,.243],[this.band,3.091,3.18,.177,.148],
  [this.steel,3.18,3.459,.104,.105],[this.cast,3.206,3.257,.271,.281],
  [this.rim,3.239,3.255,.291,.291],[this.cast,3.259,3.314,.284,.234],
  [this.band,3.509,3.811,.153,.126],[this.edge,3.796,3.972,.151,.145],
  [this.cast,3.966,4.138,.129,.124],[this.band,4.1,4.17,.274,.26]]){
  mast.tube(m,[0,y,0],[0,z,0],r,w,L?16:24)
 }
 for(let i=0;i<6;i++){
  const a=i*TAU/6,h=cos(a),k=sin(a);
  mast.tube(this.cast,[.237*h,3.247,.237*k],[.308*h,2.954,.308*k],.021,.028,7);
  mast.tube(this.steel,[.249*h,3.22,.249*k],[.308*h,3.529,.308*k],.009,.015,7);
  mast.box(this.cast,[.179*h,4.065,.179*k],[.063,.082,.156],.007,[0,-a,0])
 }
 // Mast-mounted radar: a broad, slightly flattened stationary radome.
 const radar=mast.child('Apache · Longbow',[0,4.389,0]);
 radar.patch(this.armor,L?24:44,L?12:22,(u,v)=>{
  const a=u*TAU,b=PI*(v-.5);
  const r=.592*spow(cos(b),.729),h=.231*spow(sin(b),.794);
  return [r*cos(a),h,r*sin(a),.76+.24*sin(b)]
 },true,true);
 for(let y of [-.125,.131]){
  radar.ring(this.panel,[0,y,0],.548,.005,[PI/2,0,0],L?24:45,5)
 }
 radar.tube(this.accent,[0,-.173,0],[0,-.241,0],.471,.392,26);
 for(let j=0;j<20&&!L;j++){
  const a=j*TAU/20;
  radar.tube(this.steel,[.45*cos(a),-.161,.45*sin(a)],[.45*cos(a),-.207,.45*sin(a)],.011,.009,6)
 }
 const disc=this.move(B.child('Apache · mast axis',Apache.hub,[.031,0,0]));
 this.disc=disc.node;
 const spinner=this.move(disc.child('Apache · main rotor'));
 this.spinner=spinner.node;
 spinner.tube(this.cast,[0,-.149,0],[0,.136,0],.173,.184,18);
 spinner.tube(this.steel,[0,.089,0],[0,.117,0],.249,.249,18);
 this.blades=[];
 const bladeMat=this.mainSkin=this.form.material('Apache · graphite blades',0xffffff,.544,.317,
  {transparent:true,forceSinglePass:true,opacity:1,depthWrite:false});
 for(let i=0;i<4;i++){
  const a=i*PI/2;
  const grip=spinner.child('Apache · pitch link '+i,[0,0,0],[0,a,0]);
  grip.box(this.cast,[.343,.014,0],[.571,.178,.268],.059);
  grip.tube(this.cast,[.405,0,0],[.906,0,0],.118,.066,12);
  grip.tube(this.steel,[.526,0,0],[.557,0,0],.13,.118,13);
  grip.tube(this.steel,[.693,0,0],[.759,0,0],.098,.095,13);
  grip.box(this.band,[.771,.002,0],[.249,.091,.168],.041);
  grip.tube(this.cast,[.297,.04,-.092],[.581,.08,-.19],.028,.035,8);
  grip.tube(this.steel,[.572,.074,-.187],[.793,.039,-.093],.014,.02,8);
  for(let s of [1,-1])for(let dx of [.209,.463,.818]){
   const y=dx>.6?.071:.112;
   grip.tube(this.steel,[dx,-y,s*.072],[dx,y,s*.072],.029,.028,7)
  }
  const blade=this.move(grip.child('Apache · main blade '+i,[.813,0,0]));
  this.blades.push(blade.node);
  const length=7.3-.813;
  const section=(u,v)=>{
   const a=u*TAU,w=interp(.093,.242,smooth(0,.084,v))-.046*smooth(.966,1,v);
   const tail=smooth(.946,1,v);
   const curve=.048*(1-v)**2-.051*v**2;
   const edge=sin(a)*w;
   return [length*v,cos(a)*(.026+.009*(1-v))+edge*curve-.117*v*v,
    edge+.075*tail+.035*v,.762+.237*cos(a)]
  };
  const paths=[[0,.098,4,0x2b3034],[.098,.939,7,0x20232a],[.939,.956,1,0x505358],[.956,.984,2,0x222427],[.984,1,2,0x5b594d]];
  for(let [p,q,k,c] of paths)blade.patch(dye(bladeMat,c),L?6:10,L?Math.max(1,k>>1):k,
   (u,v)=>section(u,interp(p,q,v)),false,true);
  blade.panel(dye(bladeMat,0x313339),list(11,(_,j)=>section(j/12,1)));
  if(!L)blade.wire(dye(bladeMat,0x88877f),list(22,t=>section(.75,.095+t*.897)),.006,5,21)
 }
 this.mainDisc=this.exposure(spinner,14.6,false)
};
Apache.prototype.antiTorque=function(){
 const {PI}=Math,{dye}=VehicleForm;
 const B=this.B,shaft=B.child('Apache · tail drive',Apache.tail,[0,0,-PI/2]);
 shaft.tube(this.edge,[0,-.152,0],[0,.023,0],.119,.102,16);
 shaft.tube(this.steel,[0,-.049,0],[0,.152,0],.08,.046,14);
 const fan=this.move(shaft.child('Apache · anti torque'));
 this.tailFan=fan.node;
 const m=this.tailSkin=this.form.material('Apache · tail blades',0xffffff,.552,.318,
   {transparent:true,forceSinglePass:true,opacity:1,depthWrite:false});
 for(let a of [0,PI/3,PI,PI*4/3]){
  const b=fan.child('Apache · tail grip',[0,(a%PI>.1?.022:-.039),0],[.0,a,0]);
  b.tube(this.band,[.012,.0,0],[.215,0,0],.056,.038,8);
  b.box(this.cast,[.217,0,0],[.126,.055,.109],.021);
  b.tube(this.steel,[.227,-.051,0],[.227,.052,0],.024,.024,7);
  const panel=(p,q,w,u,n,c)=>{
   b.patch(dye(m,c),6,n,(i,t)=>{
    const phase=i*PI*2,v=Math.sin(phase)*(w+(u-w)*t);
    return [p+(q-p)*t,.017*Math.cos(phase)+.118*v,v]
   },false,true)
  };
  panel(.215,.373,.057,.116,2,0x343739);
  panel(.373,1.279,.116,.113,2,0x232827);
  panel(1.279,1.296,.113,.113,1,0x9a9586);
  panel(1.296,1.371,.113,.111,1,0x24282b);
  panel(1.371,1.394,.111,.107,1,0xa9aaa0)
 }
 fan.tube(this.band,[0,.044,0],[0,.12,0],.096,.079,13);
 fan.tube(this.steel,[0,.107,0],[0,.149,0],.052,.027,12);
 this.tailDisc=this.exposure(fan,2.788,true)
};
Apache.prototype.setRotor=function(u,phase,load=0){
 const {smooth,bound}=VehicleForm;
 this.rpm=u=bound(u);
 this.angle=phase;
 this.spinner.rotation.y=.261+phase;
 this.tailFan.rotation.y=.284-phase*4.8;
 const coning=-.026+.059*smooth(.23,.926,u)+.016*load;
 for(const b of this.blades)b.rotation.z=coning;
 for(const [disc,skin,speed] of [[this.mainDisc,this.mainSkin,u],[this.tailDisc,this.tailSkin,Math.min(1,u*2.08)]]){
  const t=smooth(.182,.937,speed);
  skin.opacity=Math.max(.096,1-.896*t);
  disc.m.opacity=Math.min(1,t*1.41);
  disc.node.visible=disc.m.opacity>.005;
  const rapid=speed>.247;
  for(const o of disc.node.children)o.castShadow=false;
  skin.depthWrite=!rapid
 }
};
Apache.prototype.updateLights=function(light){
 const powered=this.rpm>.084;
 this.lamp.emissiveIntensity=light?3.817:.029;
 this.port.emissiveIntensity=this.starboard.emissiveIntensity=powered?2.357:.071;
 const t=this.time%1.314;
 this.beacon.emissiveIntensity=powered&&(t<.091||(t>.184&&t<.281))?5.6:.05
};
Apache.prototype.animate=function(dt,state={}){
 this.time+=dt;
 const {bound}=VehicleForm;
 const rpm=state.rpm??bound(this.rpm+(this.target?dt*.296:-dt*.238));
 const phase=(this.angle+dt*27.573*rpm)%(Math.PI*10);
 this.setRotor(rpm,phase,state.collective||0);
 this.disc.rotation.x=.031+(state.pitch||0)*.176;
 this.disc.rotation.z=(state.bank||0)*.159;
 this.head.rotation.set(.041+(state.pitch||0)*-.641,(state.look||0)*.379,0);
 this.updateLights(state.lamp);
 if(this.cyclic){
  this.cyclic.rotation.x=.154+.56*(state.pitch||0);
  this.cyclic.rotation.z=.481*(state.bank||0)
 }
 if(this.lever)this.lever.rotation.x=.411+.363*(state.collective||0)
};
