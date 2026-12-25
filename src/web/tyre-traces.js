'use strict';
// World-space tyre tracks and wheel spray. Fixed capacity buffers are reused on
// every frame, including when a car turns, reverses or leaves a paved road.
const TyreTraces={
 clock:{value:0},salt:591,stamp:0,ribbon:0,frameId:0,
 rnd(){
  this.salt=(Math.imul(this.salt,1664525)+1013904223)>>>0;
  return this.salt*(1/4294967296)
 },
 start(){
  this.clock.value=0;this.stamp=0;this.ribbon=0;this.chalk=0;this.lastDust=-2;this.lastMark=-60;
  this.was=null;this.active=new Map();
  const stream=(g,key,n,s)=>{
   const a=new T.BufferAttribute(new Float32Array(n*s),s);
   a.setUsage(T.DynamicDrawUsage);g.setAttribute(key,a);return a
  };
  const mist=new T.BufferGeometry();
  const count=this.count=848;
  this.origin=stream(mist,'position',count,3);
  this.jet=stream(mist,'jet',count,3);
  this.lifespan=stream(mist,'life',count,4);
  this.tint=stream(mist,'mistTint',count,4);
  this.scale={value:658};
  const m=new T.ShaderMaterial({
   uniforms:{seconds:this.clock,screenHeight:this.scale,afterDark:night},
   transparent:true,depthWrite:false,toneMapped:false,
   vertexShader:`
    uniform float seconds,screenHeight,afterDark;
    attribute vec4 life,mistTint;
    attribute vec3 jet;
    varying vec4 paint;
    varying float mistKey;
    void main(){
     float t=seconds-life.x;
     float u=t/max(.0001,life.y);
     if(t<0.||u>=1.||life.y<.001){
      gl_PointSize=1.;gl_Position=vec4(0.,0.,2.,1.);return;
     }
     float fall=life.w;
     float vertical=t*jet.y-t*t*fall;
     vec3 p=position+t*vec3(jet.x,0.,jet.z);
     p.y+=max(-.04,vertical);
     vec4 mv=modelViewMatrix*vec4(p,1.);
     float w=life.z*(.48+u*1.21);
     gl_PointSize=clamp(.5*w*projectionMatrix[1][1]*screenHeight/max(.41,-mv.z),1.,145.);
     gl_Position=projectionMatrix*mv;
     float alpha=mistTint.a*(1.-u*u)*smoothstep(.0,.073,u)*(1.-smoothstep(.42,1.,u));
     alpha*=smoothstep(.45,1.21,-mv.z)*smoothstep(-.16,.01,vertical);
     paint=vec4(mistTint.rgb*mix(vec3(1.),vec3(.246,.283,.35),afterDark),alpha);
     mistKey=life.x*3.13;
    }`,
   fragmentShader:`
    varying vec4 paint;
    varying float mistKey;
    void main(){
     vec2 q=gl_PointCoord*2.-1.;
     float v=dot(q,q);
     if(v>=1.) discard;
     float f=.88+.13*sin(7.*q.x+2.*q.y+mistKey)*sin(9.*q.y+mistKey);
     float k=max(0.,1.-v*f);
     gl_FragColor=vec4(paint.rgb,paint.a*k*k*(1.-v));
     #include <colorspace_fragment>
    }`
  });
  this.dust=new T.Points(mist,m);this.dust.name='车轮 · 水雾与扬尘';
  const bands=new T.BufferGeometry(),N=this.segments=704;
  this.tread=stream(bands,'position',N*4,3);
  this.ink=stream(bands,'marks',N*4,4);
  const list=[];
  for(let i=0;i<N*4;i+=4)list.push(i,i+1,i+2,i,i+2,i+3);
  bands.setIndex(list);
  const tar=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,toneMapped:false,
   polygonOffset:true,polygonOffsetFactor:-1.1,polygonOffsetUnits:-1.4,
   uniforms:{seconds:this.clock,afterDark:night},
   vertexShader:`
    uniform float seconds,afterDark;
    attribute vec4 marks;
    varying vec3 uvLife;
    varying vec3 tint;
    void main(){
     float kind=floor(abs(marks.x)+.25);
     float wet=step(.5,kind)*(1.-step(1.5,kind));
     float powder=step(1.5,kind);
     float duration=21.-wet*16.+powder*15.;
     float age=(seconds-marks.z)/duration;
     float a=marks.w*(1.-smoothstep(.38,1.,age));
     uvLife=vec3(sign(marks.x),marks.y,a);
     tint=mix(vec3(.011,.012,.013),vec3(.029,.031,.038),wet)+powder*vec3(.024,.045,.063);
     tint*=1.-afterDark*.766;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    varying vec3 uvLife;
    varying vec3 tint;
    void main(){
     float u=uvLife.x,at=abs(u),v=uvLife.y;
     float edge=1.-smoothstep(.71,1.,at);
     float ribs=smoothstep(.029,.086,abs(at-.37));
     float tread=.77+.23*smoothstep(-.57,.41,sin(v*51.-at*2.33));
     float opacity=edge*uvLife.z*mix(.749,tread,ribs);
     if(opacity<.005)discard;
     gl_FragColor=vec4(tint,opacity);
     #include <colorspace_fragment>
    }`
  });
  this.marks=new T.Mesh(bands,tar);this.marks.name='地面 · 车辙';
  for(const [o,priority] of [[this.dust,12],[this.marks,1]]){
   o.userData.transient=true;o.renderOrder=priority;o.frustumCulled=false;o.visible=false;scene.add(o)
  }
 },
 clean(){
  for(const o of [this.dust,this.marks]){
   if(!o)continue;
   o.removeFromParent();o.geometry.dispose();o.material.dispose()
  }
  this.active?.clear();this.dust=this.marks=this.was=null
 },
 emit(x,y,z,dx,dz,v,half,rear,dt,id,amount,kind,strength,mine){
  const time=this.clock.value;
  let credit=(this.active.get(id)||0)+amount*dt;
  const n=Math.min(41,Math.floor(credit));
  this.active.set(id,credit-n);
  if(!n)return;
  const speed=Math.abs(v),forward=v>=0?1:-1;
  for(let i=0;i<n;i++){
   const k=this.stamp++%this.count;
   const side=this.rnd()<.5?-1:1,front=mine&&this.rnd()<.185;
   const width=side*(half+.155*this.rnd()-.041);
   const back=(front?1.36:-rear)-(.05+this.rnd()*.286)*forward-v*dt*this.rnd();
   this.origin.setXYZ(k,x+back*dx-width*dz,y+.068,z+back*dz+width*dx);
   const wet=kind===1,snow=kind===2,gravel=kind===3;
   const drop=wet&&this.rnd()<.566;
   const speed01=clamp(speed/17,.16,1.65);
   const sideSpeed=side*(.148+this.rnd()*(wet?2.28:1.4))*speed01;
   const along=v*(.118-.237*this.rnd());
   const rise=(.413+this.rnd()*(drop?3.5:wet?2.46:snow?1.53:1.16))*Math.sqrt(speed01);
   this.jet.setXYZ(k,along*dx-sideSpeed*dz,rise,along*dz+sideSpeed*dx);
   const life=(wet?(drop?.26:.437):snow?.552:gravel?.62:.755)*(.766+.69*this.rnd());
   const size=(drop?.055:wet?.586:snow?.515:gravel?.729:.743)*(.34+this.rnd()*.72)*Math.sqrt(speed01);
   this.lifespan.setXYZW(k,time-dt*this.rnd(),life,size,drop?4.905:wet?2.83:snow?1.732:.44);
   const shade=.62+this.rnd()*.31;
   const opacity=strength*(drop?.593:wet?.138:snow?.143:gravel?.153:.138);
   if(gravel)this.tint.setXYZW(k,shade*.56,shade*.397,shade*.266,opacity);
   else this.tint.setXYZW(k,shade*(wet?.69:.868),shade*(wet?.811:.92),shade,opacity)
  }
  this.lastDust=time
 },
 mark(car,kind,strength){
  const p=car.spec;
  const dx=Math.sin(car.h),dz=-Math.cos(car.h);
  const x=car.x-p.rear*dx,z=car.z-p.rear*dz;
  let a=this.was;
  const dist=a?Math.hypot(x-a.x,z-a.z):0;
  if(a&&dist<.116)return;
  if(a&&(dist>3.7||a.kind!==kind||a.p!==p))a=null;
  const u=a?a.u+dist:0;
  const half=p.track*.5;
  const positions=[];
  for(const side of [-1,1]){
   const w=side*half,ax=x-w*dz,az=z+w*dx;
   const h=Journey.roads.surface(ax,az)+.018;
   for(const b of [-1,1]){
    const width=(p.w*.115+(kind===2?.032:0))*b;
    positions.push([ax-width*dz,h,az+width*dx])
   }
  }
  if(a){
   for(let j of [0,2]){
    const n=(this.ribbon++%this.segments)*4;
    for(let i=0;i<4;i++){
     const start=i<2,side=i===1||i===2;
     this.tread.setXYZ(n+i,...(start?a.positions:positions)[j+Number(side)]);
     const shade=start?a.strength:strength;
     this.ink.setXYZW(n+i,(side?1:-1)*(kind+.12),start?a.u:u,this.clock.value,shade)
    }
   }
   this.lastMark=this.clock.value
  }
  this.was={p,x,z,kind,u,positions,strength}
 },
 frame(dt){
  const outside=!Venues.current&&(Journey.driving||walking||camera.position.y-height(camera.position.x,camera.position.z)<18);
  const rain=rainAmount.value>0,snow=snowAmount.value>0;
  const weather=rain?1:snow?2:0;
  if(!this.dust){
   if(!outside||(!Journey.driving&&!weather))return;
   this.start()
  }
  if(this.weather!==weather){
   this.weather=weather;this.was=null;this.ribbon=this.stamp=0;this.lastMark=-50;this.lastDust=-2
  }
  const t=this.clock.value+=dt;
  const prior=this.stamp,priorMark=this.ribbon;
  this.scale.value=innerHeight*renderer.getPixelRatio();
  if(Journey.driving&&Journey.display){
   const car=Journey.car.visual(),p=car.spec;
   const dx=Math.sin(car.h),dz=-Math.cos(car.h),speed=Math.abs(car.v);
   const rate=clamp((speed-1.35)/10.5,0,1);
   const brake=clamp((car.brake-.58)/.41,0,1);
   const off=car.rumble>.29;
   const slide=clamp((car.skid-.201)*1.32,0,1);
   const strength=weather?rate:off?rate*.68:Math.max(slide*rate,brake*rate*.64);
   const kind=weather||off&&3||0;
   if(strength>.055&&speed>1.3){
    this.emit(car.x,Journey.display.bodyY,car.z,dx,dz,car.v,p.track*.5,p.rear,dt,0,
     (quality?782:372)*strength,kind,strength,true)
   }
   const mark=weather===2?.46:weather?.236:off?.139:Math.max(brake*.33,slide*.399);
   if(mark>.023&&speed>.22)this.mark(car,weather,mark);else this.was=null
  }else this.was=null;
  if(weather&&outside&&activity&&RoadFleet.active){
   for(const a of RoadFleet.nearby){
    if(a.hidden||a.v<2.45||(a.x-camera.position.x)**2+(a.z-camera.position.z)**2>54**2)continue;
    const rate=clamp((a.v-1.64)/9.55,.13,1);
    this.emit(a.x,Journey.roads.surface(a.x,a.z)+.029,a.z,a.dx,a.dz,a.v,a.w*.819,a.l*.62,dt,a,
     (quality?262:172)*rate,weather,rate*.89,false)
   }
  }
  if(this.stamp!==prior){
   this.dust.geometry.setDrawRange(0,Math.min(this.stamp,this.count));
   for(const a of [this.origin,this.jet,this.lifespan,this.tint])a.needsUpdate=true
  }
  if(priorMark!==this.ribbon){
   this.marks.geometry.setDrawRange(0,6*Math.min(this.segments,this.ribbon));
   for(const a of [this.tread,this.ink])a.needsUpdate=true
  }
  this.dust.visible=outside&&t-this.lastDust<1.19;
  this.marks.visible=outside&&t-this.lastMark<36
 }
};
