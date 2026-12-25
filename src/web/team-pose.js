'use strict';
// Analytic limb IK for the field, court, civilian walking and boarding clips.
// All contact coordinates are expressed in the same forward (+Z) body frame.
const TeamPose=(()=>{
 const {sin,cos,sqrt,abs,min,max,hypot,PI}=Math,TWO=PI*2;
 const sat=x=>max(0,min(1,x)),mix=(a,b,x)=>a+(b-a)*x,smo=x=>(x=sat(x),x*x*(3-2*x));
 const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const up=vec(0,1,0),forward=vec(0,0,1),lateral=vec(1,0,0);
 const spins=new T.Euler(0,0,0,'YXZ'),a0=vec(),a1=vec(),X=vec(),Y=vec(),Z=vec(),M=new T.Matrix4();
 const rest=TeamMesh.rest;
 const local=(p,x,y,z,a)=>{const c=cos(a),s=sin(a);return vec(p.x+x*c+z*s,p.y+y,p.z-x*s+z*c)};
 function hinge(a,b,u,v,hint,out){
  const D=X.subVectors(b,a);
  const l=min(u+v-.0005,max(.052,D.length()));
  D.normalize();
  const tangent=(l*l+u*u-v*v)/(2*l),bend=sqrt(max(0,u*u-tangent*tangent));
  Z.copy(hint).addScaledVector(D,-hint.dot(D)).normalize();
  return out.copy(a).addScaledVector(D,tangent).addScaledVector(Z,bend)
 }
 class Skeleton{
  constructor(){
   this.frames=new Float32Array(18*12);
   this.root=new T.Matrix4();this.pelvis=vec();this.chest=vec();this.neck=vec();this.face=vec();
   this.angles=new T.Quaternion();
   this.side=[-1,1].map(k=>({k,i:k<0?4:10,ankle:vec(),knee:vec(),hip:vec(),elbow:vec(),wrist:vec(),shoulder:vec(),
     tip:vec(),foot:vec(),grab:vec(),hint:vec(),arm:vec(),palm:vec(),kneePole:vec(),sole:vec()}))
  }
  basis(i,o,x,y,z,sx=1,sy=1,sz=1){
   let a=this.frames,t=i*12;
   a[t]=x.x*sx;a[t+1]=x.y*sx;a[t+2]=x.z*sx;a[t+3]=o.x;
   a[t+4]=y.x*sy;a[t+5]=y.y*sy;a[t+6]=y.z*sy;a[t+7]=o.y;
   a[t+8]=z.x*sz;a[t+9]=z.y*sz;a[t+10]=z.z*sz;a[t+11]=o.z
  }
  rotation(i,o,x,y,z,sx=1,sy=1,sz=1){
   M.makeRotationFromEuler(spins.set(x,y,z,'YXZ'));
   M.extractBasis(X,Y,Z);
   this.basis(i,o,X,Y,Z,sx,sy,sz)
  }
  bone(i,o,to,pole=lateral,width=1){
   Y.subVectors(to,o);const length=max(.001,Y.length());Y.multiplyScalar(1/length);
   X.copy(pole).addScaledVector(Y,-pole.dot(Y));
   if(X.lengthSq()<.001)X.crossVectors(Y,forward);
   X.normalize();Z.crossVectors(X,Y);
   this.basis(i,o,X,Y,Z,width,length/rest[i],width)
  }
  locate(x,y,z,a,H=1.84,roll=0,pitch=0){
   const k=H/1.84;
   this.root.makeRotationFromEuler(spins.set(pitch,a,roll,'YXZ'));
   this.root.scale(a1.set(k,k,k)).setPosition(x,y,z);
   return this
  }
  transform(i,x=0,y=0,z=0,p=vec()){
   const q=this.frames,a=i*12;
   return p.set(q[a+3]+x*q[a]+y*q[a+4]+z*q[a+8],
    q[a+7]+x*q[a+1]+y*q[a+5]+z*q[a+9],
    q[a+11]+x*q[a+2]+y*q[a+6]+z*q[a+10])
  }
  center(height=1.015,lean=.051,twist=0,roll=0,shift=0,slide=0,headYaw=0,headPitch=0,width=1){
   const hips=this.pelvis.set(slide,height,shift);
   this.width=width;
   this.rotation(0,hips,lean*.47,twist*.3,roll*.62,width,1,width);
   this.rotation(1,hips,lean,twist,roll,width,1,width);
   this.transform(1,0,.531,0,this.chest);
   this.transform(1,0,.59,-.007,this.neck);
   this.rotation(2,this.neck,lean*.45,twist,roll*.67);
   this.transform(2,0,.076,.022,this.face);
   this.rotation(3,this.face,headPitch+lean*.185,headYaw+.47*twist,roll*.43,.984,1,.996);
   for(const l of this.side){
    this.transform(0,l.k*.093,-.012,0,l.hip);
    this.transform(1,l.k*.204,.49,-.007,l.shoulder);
    l.hint.set(l.k*.56,-.4,-.86);l.kneePole.set(l.k*.137,0,1);
    l.foot.set(l.k*.143,.09,0);l.sole.set(0,l.k*.103,0);
    l.arm.set(l.k*.251,.852,.097);l.grab.set(0,-.081,.017);
    l.palm.copy(lateral)
   }
   return this
  }
  legs(){
   for(const q of this.side){
    const b=q.i;
    q.ankle.copy(q.foot);
    const length=q.hip.distanceTo(q.ankle);
    const k=max(1,min(1.14,(length+.001)/.948));
    if(length>.95*k)q.ankle.lerp(q.hip,1-.95*k/length);
    hinge(q.hip,q.ankle,.474*k,.476*k,q.kneePole,q.knee);
    this.bone(b,q.knee,q.hip,lateral,this.width);
    this.bone(b+1,q.ankle,q.knee,lateral,this.width);
    this.rotation(b+2,q.ankle,q.sole.x,q.sole.y,q.sole.z,this.width,1,1)
   }
  }
  arms(){
   for(const q of this.side){
    q.wrist.copy(q.arm);
    let distance=q.wrist.distanceTo(q.shoulder);
    if(distance>.642)q.wrist.lerp(q.shoulder,1-.642/distance);
    hinge(q.shoulder,q.wrist,.343,.301,q.hint,q.elbow);
    // Match the axes on the two sides of an elbow, also when raising a
    // hand past the horizontal. This keeps the blended ring watertight.
    const axis=a0.subVectors(q.wrist,q.elbow).cross(a1.subVectors(q.elbow,q.shoulder));
    if(axis.lengthSq()<1e-10)axis.copy(lateral);else axis.normalize();
    if(axis.x<0)axis.negate();
    this.bone(q.i+3,q.elbow,q.shoulder,axis,this.width);
    this.bone(q.i+4,q.wrist,q.elbow,axis,this.width);
    const hand=q.tip.copy(q.wrist).sub(q.elbow).normalize().multiplyScalar(.156);
    const reach=min(1,q.grab.length()/.156);
    hand.lerp(q.grab,reach).normalize().multiplyScalar(.191).add(q.wrist);
    this.bone(q.i+5,q.tip,q.wrist,q.palm)
   }
  }
  solve(){this.legs();this.arms();return this}
  motion(f){return Stride.sample(this,f)}
  court(p,g,x,y,z){
   const tau=g.time,ball=g.ball;
   const dx=ball.x-p.x,dz=ball.z-p.z,c=cos(p.a),s=sin(p.a),h=1.84/p.H;
   const aim=vec((c*dx-s*dz)*h,ball.y*h,(s*dx+c*dz)*h);
   const d=hypot(dx,dz),own=p===g.owner,click=g.mode==='gather'&&own;
   const progress=click?sat(g.t/g.len):0;
   const releasing=p.mode==='shoot'||p.mode==='finish'||p.mode==='ft';
   const jump=p.jump*h,lean=p.lean+(own?.095:0)-(releasing?.212:0);
   const look=max(-1.04,min(1.04,Math.atan2(aim.x,aim.z)));
   const pitch=max(-.68,min(.25,Math.atan2(1.64-aim.y,max(1,d))));
   const rate=max(-1,min(1,(p.vx*s+p.vz*c)/(p.pace+.01)));
   this.locate(x,y,z,p.a,p.H);
   this.motion({time:tau,run:p.run,height:p.H,pace:p.pace,jump,guard:p.defend?1:0,side:p.sideStep,front:rate,
    pitch:own?-.148:pitch,look:own?.09:look,lean:lean*.8,turn:p.turn,
    sink:own?click?.167*(1-smo((progress-.17)/.34)):.091:p.mode==='screen'?.137:0,width:.98+p.role*.024});
   for(const q of this.side){
    const hand=q.k===p.hand;
    if(jump>.046&&p.mode==='finish'&&hand){
     q.foot.y+=jump*.29;q.foot.z+=jump*.44;q.kneePole.z=1
    }
    if(p.defend&&p.mode!=='contest'){
     const power=p.raise;
     q.arm.lerp(a1.set(q.k*(.631+power*.045),1.11+power*.402+q.k*.117*sin(tau*2.11),.217),sat(1.28-p.pace*.176));
     q.grab.set(q.k*.09,.025+power*.101,.09)
    }
    if(p.mode==='screen'){
     q.arm.set(q.k*.065,1.17,.231);q.hint.set(q.k*.86,-.4,-.53)
    }
    const control=own&&['live','pass','free','inbound'].includes(g.mode);
    if(control&&g.mode==='live'&&p.mode!=='receive'&&p.mode!=='board'){
     const t=sat((aim.y-.12)*1.33);
     const cross=p.mode==='cross';
     const amount=cross?sat(.61+q.k*aim.x*2):hand?1:0;
     q.arm.lerp(a1.set(aim.x*.911,Math.max(.701,aim.y+.129),aim.z-.073),amount);
     if(amount>.21)q.grab.set(q.k*.034,-.127+.09*t,.146);
     else q.arm.lerp(a1.set(q.k*.461,1.095,.276),.69)
    }
    const pair=p.mode==='board'||p.mode==='receive'||(control&&g.mode!=='live')||click;
    if(pair){
     const wrist=aim.clone();
     const single=click&&g.shot.finish&&progress>.57;
     if(single&&!hand)wrist.set(q.k*.527,1.39+jump,.39);
     else{
      const arm=sat((wrist.y-1.33)/.74);
      wrist.x+=q.k*(click&&hand?.064:.154);
      wrist.z-=.117;wrist.y+=.012-arm*.176;
      q.grab.copy(aim).sub(wrist).normalize().multiplyScalar(.17);
      q.hint.set(q.k*.53,-.938,.023)
     }
     q.arm.copy(wrist)
    }else if(releasing){
     const mixin=smo((p.modeUntil-tau)/.23);
     q.arm.lerp(a1.set(q.k*(hand?.13:.327),jump+(hand?2.074:1.843),hand?.34:.307),mixin);
     q.grab.set(.004,hand?-.091:.12,.139);q.hint.set(q.k*.92,-1,-.143)
    }else if(p.mode==='pass'){
     q.arm.copy(a1.set(q.k*.126,1.471,.668));q.grab.set(0,0,.145)
    }else if(['tip','contest','celebrate'].includes(p.mode)){
     q.arm.copy(a1.set(q.k*(p.mode==='tip'&&hand?.011:.302),jump+(hand?2.09:1.996),.184));
     q.grab.set(0,.16,.046)
    }
   }
   return this.solve()
  }
  supporter(x,y,z,a,h,time,seed,heat=0,seated=false){
   this.locate(x,y,z,a,h);
   const q=time*3.1+seed*7.65,show=smo(heat),cheer=seed%3;
   const bounce=(1+sin(time*9.2+seed))/2;
   this.center(seated?.589:1.016+sin(q)*.012+.109*show*bounce,.08+.07*show,.113*sin(q*.42),.033*cos(q*.76),-.006,.025*sin(.92*q),.26*sin(.592*q),-.049+.065*sin(.766*q),.9);
   for(const r of this.side){
    const s=r.k;
    r.foot.set(s*.137,.088+(seated?0:show*.104*bounce),(seated?.422:.028)+s*.066);
    if(seated){r.sole.set(0,s*.18,0);r.kneePole.set(.3*s,0,1)}
    const f=1.221+sin(q)*.031;
    if(cheer===0){
     const clap=.104+.087*(1+sin(5.1*q));
     r.arm.set(clap*s,f+.24*show,.405);
     r.grab.set(-.066*s,.118,.074)
    }else if(cheer===1){
     r.arm.set(s*.24,f-.086,.273);r.grab.set(.036*s,.084,.121)
    }else r.arm.set(s*.271,.886+sin(q)*.024,.035);
    if(seated){r.arm.y-=.412;r.arm.z+=.162}
    if(show>.009&&cheer!==0){
     r.arm.lerp(a1.set(s*(.365+.113*sin(q)),(seated?1.501:1.929)+show*bounce*.217,.191),show);
     r.grab.set(s*.024,.173,.029)
    }
   }
   return this.solve()
  }
 }
 return {Skeleton,sat,smo,mix,hinge,local};
})();
