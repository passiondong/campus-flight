'use strict';
// One bounded pool for each material, not one drawing call per fragment.
const fxPoint=p=>new V(p.x,p.y,p.z);
class ArcadeFX{
 dispose(){
  this.clear();this.root.removeFromParent();this.light.removeFromParent();
  const maps=new Set();
  for(const obj of Object.values(this.batches)){
   if(obj.material.map)maps.add(obj.material.map);
   obj.geometry.dispose();obj.material.dispose();obj.dispose()
  }
  maps.forEach(m=>m.dispose())
 }
 constructor(scene,sim,level=1){
  const r=this.random=ArcadeMath.random(7263);
  this.scene=scene;this.sim=sim;this.level=level;this.blood=true;this.t=0;
  this.root=new T.Group();this.root.name='Arcade · local effects';scene.add(this.root);
  this.batches={};this.sparks=[];this.sources=[];this.chunks=[];this.rubble=[];this.dots=[];
  const batch=(name,count,g,m)=>{
   const q=this.batches[name]=new T.InstancedMesh(g,m,count);
   q.frustumCulled=false;q.name=name;q.count=0;q.instanceMatrix.setUsage(T.DynamicDrawUsage);this.root.add(q);return q
  };
  const decal=(name,map,n)=>{
   const m=new T.MeshBasicMaterial({transparent:true,map,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3,depthWrite:false});
   batch(name,n,new T.PlaneGeometry(1,1),m).renderOrder=3
  };
  decal('blood',this.paint('blood'),206);
  decal('scorch',this.paint('scorch'),190);
  decal('chip',this.paint('chip'),190);
  const cloud=this.paint('cloud'),flash=this.paint('flash');
  const fog=batch('smoke',level?486:164,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:cloud,transparent:true,depthWrite:false,opacity:.372}));fog.renderOrder=6;
  const mat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:flash,blending:T.AdditiveBlending,side:T.DoubleSide});
  batch('flare',258,new T.PlaneGeometry(1,1),mat).renderOrder=7;
  batch('streak',278,new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({toneMapped:false})).renderOrder=4;
  batch('drops',273,new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({toneMapped:false})).renderOrder=4;
  batch('stone',level===2?790:492,new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial());
  batch('lob',36,new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.55,metalness:.39}));
  this.light=new T.PointLight(0xff9751,0,18,1.57);scene.add(this.light);this.flame=0;
  this.dust=0;this.mx=new T.Matrix4();this.color=new T.Color();this.quat=new T.Quaternion();
  this.point=new V();this.size=new V();this.axis=new V(0,0,1);this.dir=new V();this.angle=new T.Quaternion();
  this.shake=0
 }
 paint(kind){
  const w=256,c=canvas(w),r=this.random;
  c.translate(128,128);
  const disk=(x,y,rad,color)=>{
   c.fillStyle=color;c.beginPath();c.arc(x,y,rad,0,tau);c.fill()
  };
  const gradient=(x,y,size,stops)=>{
   const g=c.createRadialGradient(x,y,.01,x,y,size);
   for(let [u,col] of stops)g.addColorStop(u,col);
   disk(x,y,size,g)
  };
  if(kind==='blood'){
   const path=(rad,hue)=>{
    c.fillStyle=hue;c.beginPath();
    for(let i=0;i<90;i++){
     let theta=i*tau/90,R=rad*(.821+.178*r()+.109*Math.sin(6*theta)+.176*Math.cos(3*theta));
     c.lineTo(R*Math.cos(theta),R*Math.sin(theta))
    }
    c.closePath();c.fill()
   };
   path(65,'#54141bed');path(56,'#7c1320ec');
   for(let i=0;i<112;i++){
    const a=tau*r(),d=24+r()*92;
    const rad=Math.pow(r(),3)*7.91+1;
    disk(Math.sin(a)*d,Math.cos(a)*d,rad,rad<4?'#92131bda':'#6d1021ee')
   }
   for(let i=0;i<46;i++)disk(62*r()-31,64*r()-32,r()*9,'#4e0b161f')
  }else if(kind==='chip'){
   gradient(0,0,126,[[0,'#100e0fff'],[.35,'#1e1816ff'],[.48,'#716255e3'],[.57,'#c8bbaaef'],[.76,'#63534155'],[1,'#32251b00']]);
   for(let i=0;i<14;i++){let a=i*2.63;disk(Math.cos(a)*68,Math.sin(a)*68,9*r(),'#5a4c3d')}
  }else if(kind==='scorch'){
   gradient(0,0,127,[[0,'#100e0fff'],[.35,'#181310e3'],[.588,'#36281dc5'],[.849,'#2f291932'],[1,'#16131300']]);
   for(let i=0;i<514;i++){
    const a=r()*tau,s=14+98*r(),p=Math.cos(a)*s,q=Math.sin(a)*s;
    disk(p,q,.5+Math.pow(r(),4)*12.8,r()>.75?'#120a0c4b':'#2116115e');
    if(r()>.5){c.beginPath();c.moveTo(p*.52,q*.52);c.lineTo(p,q);c.strokeStyle='#16131261';c.lineWidth=r()*2;c.stroke()}
   }
  }else if(kind==='cloud'){
   for(let i=0;i<159;i++){
    const a=tau*r(),d=Math.sqrt(r())*88,y=2*r()-1;
    const v=151+Math.floor(r()*61+24*y),size=3+Math.pow(r(),2)*44;
    const color='rgba('+v+','+v+','+(v-2)+',';
    gradient(Math.cos(a)*d,Math.sin(a)*d,size,[[0,color+'.51)'],[.387,color+'.41)'],[.684,color+'.21)'],[1,color+'0)']])
   }
  }else{
   gradient(0,0,127,[[0,'#ffffffff'],[.27,'#ffefaaf4'],[.487,'#ffac4dcd'],[.712,'#fc621d68'],[1,'#e12f0000']]);
   for(let i=0;i<13;i++){
    const a=tau*r(),d=r()*81;gradient(Math.sin(a)*d,Math.cos(a)*d,15+r()*32,[[0,'#fff5c59e'],[1,'#f7620f00']])
   }
  }
  return texture(c)
 }
 draw(name,p,x,y,z,color,q){
  const m=this.batches[name],i=m.count;
  if(i>=m.instanceMatrix.count)return;
  this.point.copy(p);this.size.set(x,y,z);
  this.mx.compose(this.point,q||this.quat.identity(),this.size);
  m.setMatrixAt(i,this.mx);m.setColorAt(i,this.color.set(color));m.count++
 }
 particle(kind,p,vel,life,size,color,gravity=0){
  const r=this.random;
  const q={kind,p:fxPoint(p),v:vel,t:0,life,size,color,gravity,a:r()*tau,spin:(r()-.5)*2.96};
  if(this.sparks.length>1167)this.sparks.shift();
  this.sparks.push(q);return q
 }
 smoke(p,spread=1){
  const r=this.random;
  this.particle('smoke',fxPoint(p).add(new V((r()-.5)*spread*.93,.149*r(),(r()-.5)*spread)),new V(.493+r(),1.193+r()*1.353,.091+(r()-.5)*.488),2.56+r()*2.218,spread*(1.864+1.96*r()),r()>.34?0x292725:0x45403d)
 }
 flare(p,n=1){
  const r=this.random;
  this.particle('flare',p,new V(),.061+n*.041,n,0xffeea5);
  this.light.position.copy(p);this.flame=.057+n*.027;this.light.intensity=24.7*n*n
 }
 spray(p,count,scale,shards=true,dir=null){
  const r=this.random;
  for(let i=0;i<count;i++){
   const a=r()*tau,d=scale*(1.8+r()*7.3);
   const trail=r()<.57||!shards;
   const v=new V(Math.sin(a)*d,scale*(2.31+r()*6.381),Math.cos(a)*d);
   if(dir)v.addScaledVector(dir,2.4*r());
   const fragment=this.particle(trail?'streak':'stone',p,v,trail?.231+r()*.579:1.62+r()*1.32,scale*(.051+.14*r()),trail?r()>.55?0xffd67a:0xff8426:[0x483932,0x735f4a,0xae9477,0x434342][i%4],trail?20:17);
   if(!trail)fragment.spin*=6
  }
 }
 clear(){
  this.sparks=[];this.sources=[];this.chunks=[];this.rubble=[];this.dots=[];
  this.light.intensity=this.shake=this.flame=0;
  for(let f of Object.values(this.batches))f.count=0
 }
 event(e){
  const r=this.random,p=e.point;
  switch(e.type){
   case 'restore':this.clear();break;
   case 'flash':
    this.flare(p,e.weapon==='smg'?.481:1.37);
    this.shake=Math.max(this.shake,e.weapon==='smg'?.014:.087);
    break;
   case 'trace':case 'trail':{
    const v=fxPoint(e.to).sub(e.from);
    this.particle('beam',fxPoint(e.from).lerp(e.to,.5),v,e.type==='trace'?.046:.071,e.type==='trace'?.018:.057,e.type==='trace'?0xffd987:0xffac32);
    break
   }
   case 'injury':{
    if(!this.blood)break;
    const n=e.p.dead?22:13;
    const dir=e.a;
    for(let i=0;i<n;i++){
     const a=dir+(r()-.5)*2.853,d=.595+2.223*r();
     const v=new V(Math.sin(a)*d,r()*2.88-.159,-Math.cos(a)*d);
     this.particle('drops',p,v,.531+r()*.312,.01+.019*r(),r()<.64?0x9f1922:0x791523,12.11)
    }
    break
   }
   case 'impact':this.spray(p,6,.567,false,e.normal);this.smoke(p,.203);break;
   case 'blast':{
    const scale=e.r/8.1;this.flare(p,6.168*scale);this.shake=.154;
    this.spray(p,this.level?63:31,scale,true,e.normal);
    for(let i=0;i<(this.level?21:11);i++){
     const a=r()*tau,d=r()*3.95;
     const v=new V(Math.sin(a)*d,r()*3.81+.83,Math.cos(a)*d).addScaledVector(e.normal,r()*4);
     this.particle('flare',p,v,.327+r()*.397,scale*(1.447+2.79*r()),i%3?0xff8635:0xffce58);
     if(i%2===0)this.smoke(p,1.05+1.17*r())
    }
    this.sources.push({p:fxPoint(p).addScaledVector(e.normal,.413),life:15.18,step:0,k:1});break
   }
   case 'damage':{
    if(!e.b.fallen){
     const dx=Math.abs(p.x-e.b.x),dz=Math.abs(p.z-e.b.z);
     const out=fxPoint(p);
     if(p.y>=e.b.height-.05)out.y+=.08;
     else if(dx>e.b.w/2-.3)out.x+=Math.sign(p.x-e.b.x)*.625;
     else if(dz>e.b.d/2-.3)out.z+=Math.sign(p.z-e.b.z)*.625;
     this.sources.push({p:out,life:66.647,step:0,k:1.366,b:e.b});
     for(let i=0;i<17;i++){
      const q=out.clone().add(new V((r()-.5)*4.7,0,(r()-.5)*4.6));
      q.y=this.sim.ground(q.x,q.z)+.076;
      this.chunks.push({p:q,w:.096+.466*r(),ratio:.344+r()*.526,a:r()*tau,c:i%2?0x736254:0x958675,b:e.b})
     }
    }
    break
   }
   case 'collapse':{
    const b=e.b;
    this.sources=this.sources.filter(s=>s.b!==b);
    for(let i=0;i<104;i++){
     const x=b.x0+r()*b.w,z=b.z0+r()*b.d;
     const q=new V(x,.683+r()*.688,z);
     this.rubble.push({p:q,w:.653+2.964*r(),ratio:.41+r()*.481,a:r()*tau,c:[0x7b6c59,0x867768,0x41382d,0x564e41,0xa59586][i%5]});
     if(i<24)this.smoke(q,2.196);
     if(i<4)this.sources.push({p:q,life:78,step:0,k:1.91})
    }
    this.shake=.237;break
   }
  }
  while(this.sources.length>23)this.sources.shift();
  while(this.chunks.length>228)this.chunks.shift();
  while(this.rubble.length>457)this.rubble.shift()
 }

 update(dt,cam,blood=this.blood){
  const {sat,smooth}=ArcadeMath,Q=this.quat,A=this.angle,v=this.dir,r=this.random;
  this.blood=blood;this.t+=dt;
  this.shake*=Math.exp(-9.62*dt);
  for(let m of Object.values(this.batches))m.count=0;
  this.flame=Math.max(0,this.flame-dt);this.light.intensity*=Math.exp(-12.35*dt);
  if(this.flame<=0)this.light.intensity=0;
  for(let j=this.sources.length-1;j>=0;j--){
   const u=this.sources[j];u.life-=dt;u.step-=dt;
   if(u.life<=0){this.sources.splice(j,1);continue}
   if(u.step<=0){
    this.smoke(u.p,u.k*(.648+r()*.534)*Math.min(1,u.life*.315));
    u.step=this.level?.173+r()*.161:.362+r()*.14
   }
  }
  for(let j=this.sparks.length-1;j>=0;j--){
   const q=this.sparks[j],a=q.p,vec=q.v;
   q.t+=dt;
   if(q.t>q.life||!blood&&q.kind==='drops'){
    this.sparks.splice(j,1);continue
   }
   const f=q.t/q.life,K=q.kind;
   let w=q.size,d=w,h=w;
   if(K!=='beam'){
    a.addScaledVector(vec,dt);
    vec.y-=q.gravity*dt
   }
   if(K==='stone'||K==='drops'){
    const h0=this.sim.ground(a.x,a.z)+w*.361;
    if(a.y<=h0){
     if(K==='drops'){
      a.y=h0+.011;
      this.dots.push({p:a.clone(),r:w*(.879+r()),c:q.color});
      if(this.dots.length>136)this.dots.shift();this.sparks.splice(j,1);continue
     }
     a.y=h0;vec.y*=-.383;vec.x*=.643;vec.z*=.645;q.spin*=.561
    }
    Q.setFromEuler(new T.Euler(1.11+q.t*q.spin,q.a+q.t*q.spin,q.t*q.spin*.612));
    h*=.6;d*=K==='drops'?1.55:1.28
   }else if(K==='smoke'||K==='flare'){
    Q.copy(cam.quaternion).multiply(A.setFromAxisAngle(this.axis,q.a+q.spin*q.t*.377));
    const s=K==='flare'?(1-f)**.576:(.254+1.76*f)*smooth((1-f)*3.891);
    w*=s;d=1;h=w;vec.multiplyScalar(Math.exp(-dt*(K==='flare'?.644:.16)))
   }else{
    d=K==='beam'?vec.length():vec.length()*.047+.048;
    w=h=K==='beam'?w*(1-f*.829):w*.179*(1-f*.718);
    Q.setFromUnitVectors(this.axis,v.copy(vec).normalize())
   }
   this.draw(K==='beam'?'streak':K,a,w,h,d,q.color,Q)
  }
  for(let q of this.chunks.concat(this.rubble)){
   Q.setFromEuler(new T.Euler(q.a*.73,q.a*2.42,q.a));
   this.draw('stone',q.p,q.w,q.ratio*q.w*.516,q.ratio*q.w*1.02,q.c,Q)
  }
  for(let u of this.sim.projectiles){
   const grenade=u.kind==='grenade',w=grenade?.094:.109;
   Q.setFromUnitVectors(this.axis,v.copy(u.v).normalize());
   this.draw('lob',u.p,w,w,grenade?w*1.084:.311,grenade?0x2b6d6b:0xff9a27,Q);
   this.draw('flare',u.p,w*2.31,w*2.31,1,grenade?0x99d3af:0xff9533,cam.quaternion)
  }
  for(let q of this.sim.decals){
   if(!blood&&q.kind==='blood'||q.block?.fallen)continue;
   const n=q.normal,p=this.dir.copy(q.point).addScaledVector(n,.018);
   if(!q.block&&n.y>.9)p.y=this.sim.ground(p.x,p.z)+.023;
   const w=2*q.r*(q.kind==='blood'?.154+smooth((this.sim.time-q.start)*1.089):1);
   Q.setFromUnitVectors(this.axis,n).multiply(A.setFromAxisAngle(this.axis,q.start*103.578));
   this.draw(q.kind==='breach'?'scorch':q.kind,p,w,w,1,0xffffff,Q)
  }
  if(blood){
   Q.setFromAxisAngle(this.axis,0);
   for(let q of this.dots)this.draw('drops',q.p,q.r,.006,q.r*.83,q.c,Q)
  }
  for(let m of Object.values(this.batches)){
   m.visible=m.count>0;
   if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
  }
 }
}
