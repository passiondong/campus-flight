'use strict';
// A lawn group uses a single instanced skeleton. The head, legs, leading
// edges and flexible primaries share the same bind profile across the group.
const LawnBirds=(()=>{
 const {cos,sin,max,min,sqrt}=Math;
 function model(long){
  const v=[],rgb=[],ids=[],bones=[],c=new T.Color();
  // Body coordinates in centimetres, beak toward +Z. Rings are counter-
  // clockwise as seen from the front. Closed sections soften the silhouette.
  function shape(part,x,rows,n=9){
   let join=false;
   for(const [z,y,rx,ry,col] of rows){
    const start=bones.length;
    c.setHex(col);
    for(let j=0;j<n;j++){
     const angle=j*PI*2/n,a=cos(angle),b=sin(angle);
     const shade=.854+.146*b;
     v.push(x+a*rx,y+b*ry,z);bones.push(part);
     rgb.push(c.r*shade,c.g*shade,c.b*shade);
     if(join){
      const l=start+j,r=start+(j+1)%n;
      ids.push(l-n,r-n,l,r-n,r,l)
     }
    }
    join=true
   }
  }
  const ink=0x202530,coal=0x28292c,ash=long?0xbfb6a7:0x4a4844;
  const vent=long?0xd1cbc0:0xf9f8ec,blue=long?0x6699b4:0x343744;
  const feet=long?0x524c51:0xe0a22b;
  shape(0,0,[[-9.3,8.13,.31,.19,vent],[-7.1,8.21,2,1.37,vent],[-5.,8.6,2.91,2.14,ash],
   [-1,9.36,3.75,3.4,ash],[1.8,10.18,3.65,3.64,ash],[4.3,11.06,2.6,2.85,ash],
   [5.2,12.2,1.83,1.86,coal],[5.5,12.36,.1,.1,coal]],12);
  const end=long?-27.62:-14.27;
  shape(0,0,[[end,9.84,.11,.13,vent],[end+.73,9.76,1.81,.26,vent],
   [end+1.09,9.65,2.07,.38,blue],[-8.89,9.12,1.93,.64,blue],[-4.73,9.23,.14,.14,blue]]);
  shape(1,0,[[1.74,13.59,.24,.16,coal],[2.27,13.86,1.74,2.02,coal],[3.864,14.17,2.733,2.55,ink],
   [5.352,14.19,2.694,2.641,ink],[6.3,14.18,2.38,2.2,coal],[7.31,14,1.37,1.29,ink],[7.5,14,.16,.16,ink]],11);
  shape(1,0,[[6.144,14.4,.76,.56,feet],[7.551,14.3,.996,.791,long?ink:0xffb926],
   [9.3,14.068,.506,.323,feet],[10.,13.84,.095,.058,feet]],7);
  if(!long)shape(1,0,[[4.56,16.51,.72,.26,ink],[6.397,16.952,.76,.14,ink],[7.03,17.454,.097,.067,coal]],6);
  for(const k of [-1,1]){
   shape(1,k*2.467,[[4.86,14.889,.036,.021,coal],[5.523,14.89,.402,.452,long?0x422b18:0xbd9d65],
    [5.95,14.87,.092,.12,0x110e0c]],7);
   // Two slender sections and a backward toe above the contact disc.
   const rod=(y,z,u,w,r)=>{
    const start=bones.length;
    c.setHex(feet);
    const tilt=Math.atan2(w-z,u-y);
    for(const i of [0,1])for(let j=0;j<6;j++){
     const th=PI*j/3,d=sin(th)*r;
     put(k*1.282+cos(th)*r,(i?u:y)+d*sin(tilt),(i?w:z)-d*cos(tilt));
     if(i){
      const l=start+j,h=start+(j+1)%6;
      ids.push(l,h,l+6,h,h+6,l+6)
     }
    }
   };
   function put(X,Y,Z){
    v.push(X,Y,Z);bones.push(2);rgb.push(c.r,c.g,c.b)
   }
   rod(3.45,-1.51,7.41,.2,.23);rod(.18,.24,3.58,-1.56,.136);
   shape(2,k*1.283,[[-1.107,.25,.05,.083,feet],[.178,.184,.313,.154,feet],[2.34,.14,.062,.065,feet]],5);
   const wing=3+(k>0);
   shape(wing,k*3.01,[[-10.8,9.28,.052,.074,ink],[-8.6,9.32,.423,.58,ink],
    [-6.4,9.471,.57,.971,blue],[-4.104,9.956,.867,1.486,long?blue:vent],
    [-3.414,10.016,.998,1.635,blue],[-.905,10.57,1.367,2.058,long?0x80acc9:0x49474b],
    [1.015,10.72,.96,1.502,blue],[1.94,10.446,.167,.105,ink]],9);
   for(let j=0;j<5;j++){
    const h=10.772-j*.53,z=-13.8+j*.96;
    shape(wing,k*(3.11+j*.057),[[z,h,.064,.047,ink],[z+.61,h,.18,.184,ink],
     [-6.15,h,.24,.47,blue],[-.48,h,.246,.38,blue]],5)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('part',new T.Float32BufferAttribute(bones,1));
  g.setIndex(ids);g.computeVertexNormals();return g
 }
 function skin(){
  const m=new T.MeshLambertMaterial({vertexColors:true});
  m.onBeforeCompile=s=>{
   s.vertexShader=`
    attribute float part;
    attribute vec4 birdMotion;
    mat2 hinge(float a){
     float c=cos(a),s=sin(a);
     return mat2(c,s,-s,c);
    }
    vec3 articulate(vec3 p,float point){
     float air=birdMotion.x,stroke=birdMotion.y,reach=birdMotion.z,watch=birdMotion.w;
     if(part>2.5){
      float k=part>3.5?1.:-1.;
      vec3 pivot=vec3(k*2.64,10.6,.1)*point;
      p-=pivot;
      float tip=smoothstep(3.4,13.,-position.z);
      p.xz=hinge(k*air*(1.43-.203*tip))*p.xz;
      p.yz=hinge(-1.241*air)*p.yz;
      float flex=mix(sin(stroke),sin(stroke-.583),tip*.72);
      p.xy=hinge(k*air*(.18+1.15*flex))*p.xy;
      p+=pivot;
     }else if(part>1.5){
      p.yz-=vec2(7.,-1.)*point;
      float bend=smoothstep(.0,4.2,4.3-position.y);
      p.yz=hinge((1.412-.607*bend)*air)*p.yz;
      p.yz+=vec2(3.4*bend,1.7*bend)*air*point;
      p.yz+=vec2(7.,-1.)*point;
     }else if(part>.5){
      p.yz-=vec2(11.,3.41)*point;
      p.yz=hinge(.967*reach-.093*air)*p.yz;
      p.xz=hinge(watch)*p.xz;
      p.yz+=vec2(11.,3.41)*point;
     }
     if(part<1.5||part>2.5||air>.0){
      p.y-=9.8*point;
      p.yz=hinge(.674*reach+.253*air+.028*air*sin(stroke-.3))*p.yz;
      p.y+=(9.8-.46*reach)*point;
     }
     return p;
    }
   `+s.vertexShader.replace('#include <beginnormal_vertex>',
    '#include <beginnormal_vertex>\nobjectNormal=articulate(objectNormal,0.);')
    .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=articulate(transformed,1.);')
  };
  return m
 }
 function points(long){
  if(!long)return [
   [-276.94,-770.63,-285.46,-783.55],[-274.41,-771.81,-283.15,-785.01],
   [-278.63,-771.32,-286.92,-785.44],[-274.07,-774.32,-284.48,-788.17],
   [-277.06,-787.51,-261.41,-784.85],[-274.89,-789.61,-258.79,-784.01],
   [-274.91,-786.99,-259.81,-785.91],[-278.92,-789.59,-263.36,-784.58]];
  const c=cos(xduAxis),s=sin(xduAxis);
  const site=(x,z)=>[136.2+x*c-z*s,-169.8+x*s+z*c];
  return [[-22.51,-99.93,-26.1,-132.94],[-24.54,-99.54,-27.81,-132.72],
   [-20.41,-101.38,-24.41,-134.71],[20.08,-128.14,21.14,-104.36],
   [22.22,-127.35,23.41,-103.46],[21.95,-129.37,24.72,-105.84]].map(([x,z,u,w])=>[...site(x,z),...site(u,w)])
 }
 function build(){
  if(D.k!=='nus'&&D.k!=='xdu')return;
  const long=D.k==='xdu',tracks=points(long),flock=[];
  const mesh=new T.InstancedMesh(model(long),skin(),tracks.length);
  const motion=new T.InstancedBufferAttribute(new Float32Array(tracks.length*4),4);
  motion.setUsage(T.DynamicDrawUsage);mesh.geometry.setAttribute('birdMotion',motion);
  mesh.name=long?'钟塔前 · 灰喜鹊':'Town Green · Javan mynas';
  mesh.receiveShadow=true;
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,
   vertexShader:`varying vec2 offset;
    void main(){
     offset=uv*2.-1.;
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
   fragmentShader:`varying vec2 offset;
    void main(){
     float alpha=1.-smoothstep(.028,1.,dot(offset,offset));
     gl_FragColor=vec4(.04,.056,.021,.46*alpha*alpha);
    }`});
  const shade=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),m,tracks.length);
  shade.name=mesh.name+' · shade';
  const centre=new V();
  for(let j=0;j<tracks.length;j++){
   const [x,z,u,w]=tracks[j],h=height(x,z);
   const angle=Math.atan2(u-x,w-z),id=2.76+j*7.127;
   flock.push({x,z,y:h,route:tracks[j],side:0,id,dir:angle+1.611*sin(id),ground:h,
    size:(long?1.021:1.126)+.091*cos(id),timer:0,recover:0,hop:2.36+.69*sin(id),air:0});
   centre.x+=x;centre.z+=z;centre.y+=h
  }
  centre.divideScalar(flock.length);
  for(const o of [mesh,shade]){
   o.visible=o.frustumCulled=false;o.userData.transient=true;
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.boundingSphere=new T.Sphere(centre,86);
   world.add(o)
  }
  world.userData.lawnBirds={mesh,shade,flock,centre,long,motion,matrix:new T.Matrix4(),last:-1}
 }
 function approaching(a,p){
  const {x,z,ground}=a;
  if(Math.abs(p.y-ground)<4.6&&(x-p.x)**2+(z-p.z)**2<(Journey.driving?52:12.1))return true;
  for(const q of StreetLife.people){
   if(q.indoor||q.seated||q.wait||q.pace<.29)continue;
   if(Math.abs(ground-q.y)<1&&(x-q.x)**2+(z-q.z)**2<2.7)return true
  }
  return false
 }
 function launch(a){
  const t=a.route;
  a.progress=0;a.ox=a.x;a.oz=a.z;a.oy=a.ground;
  a.side=2-a.side;
  a.tx=t[a.side];a.tz=t[a.side+1];
  a.ty=height(a.tx,a.tz);
  a.bearing=Math.atan2(a.tx-a.ox,a.tz-a.oz);
  const length=Math.hypot(a.tx-a.ox,a.tz-a.oz);
  a.duration=length/(7.615+.48*sin(a.id));
  a.high=min(5.53,length*.219)+.56*sin(a.id);
  a.timer=-.164-.137*cos(a.id);
  a.hop=1.86+.59*sin(a.id)
 }
 function step(p,t){
  const r=world.userData.lawnBirds;
  if(!r)return;
  const {mesh,shade,flock,centre,motion,matrix}=r;
  if(lights==='night'||centre.distanceToSquared(p)>94*94){
   mesh.visible=shade.visible=false;r.last=-1;return
  }
  const dt=r.last<0?0:clamp(t-r.last,0,.118);
  if(!dt&&mesh.visible&&t===r.last)return;
  r.last=t;mesh.visible=shade.visible=true;
  for(let i=0;i<flock.length;i++){
   const a=flock[i],h=a.size*.01,beat=33.47*t+a.id;
   let up=0,spread=0;
   if(!a.duration&&t>a.recover&&approaching(a,camera.position))launch(a);
   if(a.duration){
    a.timer+=dt;
    const v=clamp(a.timer/a.duration,0,1);
    if(a.timer>-.17)a.dir+=Motor.turn(a.dir,a.bearing)*(1-Math.exp(-19*dt));
    const q=v*(.48+v*(1.56-1.04*v));
    a.x=lerp(a.ox,a.tx,q);a.z=lerp(a.oz,a.tz,q);
    a.ground=height(a.x,a.z);
    a.y=lerp(a.oy,a.ty,q);
    spread=T.MathUtils.smoothstep(a.timer,-.089,.147)*T.MathUtils.smoothstep(a.duration-a.timer,-.017,.214);
    up=a.high*sin(PI*v)+spread*.037*sin(beat-.78);
    if(v>=1){
     a.duration=0;a.recover=t+1.36;a.air=0;spread=up=0;
     a.y=a.ground
    }
   }else{
    if((a.hop-=dt)<0){
     a.hop=1.49+.888*sin(t*.451+a.id);
     a.progress=.001;a.ox=a.x;a.oz=a.z;
     const k=a.side;
     a.tx=a.route[k]+.426*sin(3.27*t+a.id);a.tz=a.route[k+1]+.424*cos(2.295*t+a.id);
     a.bearing=Math.atan2(a.tx-a.x,a.tz-a.z)
    }
    if(a.progress){
     a.progress=min(1,a.progress+dt*3.67);
     const q=T.MathUtils.smoothstep(a.progress,.324,.942);
     a.x=lerp(a.ox,a.tx,q);a.z=lerp(a.oz,a.tz,q);
     a.dir+=Motor.turn(a.dir,a.bearing)*(1-Math.exp(-22*dt));
     a.y=a.ground=height(a.x,a.z);up=.104*sin(q*PI);
     if(a.progress>=1)a.progress=0
    }
   }
   a.air=spread;
   const peck=a.duration||a.progress?0:T.MathUtils.smoothstep(sin(4.873*t+a.id+sin(t*1.745+a.id)),.643,.975);
   a.reach=Motor.blend(a.reach||0,peck,21,dt);
   const watch=(1-spread)*(1-a.reach)*.77*Math.tanh(1.526*sin(4.36*t+a.id));
   motion.setXYZW(i,spread,beat,a.reach,watch);
   const x=cos(a.dir),z=sin(a.dir);
   matrix.set(x*h,0,z*h,a.x,0,h,0,a.y+.032+up,-z*h,0,x*h,a.z,0,0,0,1);
   mesh.setMatrixAt(i,matrix);
   const s=max(.00001,1-up/.82);
   matrix.set(.37*x*s,0,.55*z*s,a.x,0,1,0,a.ground+.036,-.37*z*s,0,.55*x*s,a.z,0,0,0,1);
   shade.setMatrixAt(i,matrix)
  }
  motion.needsUpdate=mesh.instanceMatrix.needsUpdate=shade.instanceMatrix.needsUpdate=true
 }
 return {build,step}
})();
