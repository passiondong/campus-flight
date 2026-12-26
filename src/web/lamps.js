'use strict';
// One dynamic buffer for nearby glass glare and its short spill on the pavement.
// The real player headlamp remains a spotlight, so it lights walls and passing people.
const StreetLamps=(()=>{
 const limit=486,corners=[[-1,-1],[-1,1],[1,-1],[1,1]];
 let root,geo,shader,coords,axes,hue,slot=0;
 const local=new V(),direction=new V(),baseY=new V();
 const profiles={
  sedan:[.685,.732,2.365,.692,.954,2.403],
  sl63:[.644,.584,2.197,.575,.693,2.239],
  sport:[.693,.421,2.207,.641,.793,2.279],
  tank:[1.451,1.421,3.18,1.362,1.223,3.531],
  suv:[.673,.936,2.29,.731,1.092,2.285],
  hatchback:[.667,.76,2.071,.651,.938,2.062],
  'estate-car':[.698,.772,2.342,.693,.955,2.388]
 };
 function setup(){
  geo=new T.BufferGeometry();
  const make=(k,d)=>{const a=new T.BufferAttribute(new Float32Array(limit*4*d),d);a.setUsage(T.DynamicDrawUsage);geo.setAttribute(k,a);return a};
  coords=make('position',3);axes=make('glare',4);hue=make('colour',4);
  const uv=[],ix=[];
  for(let i=0;i<limit;i++){
   for(let [u,v] of corners)uv.push(u,v);
   let j=i*4;ix.push(j,j+1,j+2,j+1,j+3,j+2)
  }
  geo.setIndex(ix);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  shader=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
   forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1.21,polygonOffsetUnits:-1.4,
   vertexShader:String.raw`
    attribute vec4 glare,colour;
    varying vec2 vDisk;
    varying vec4 vTone;
    varying float vGround;
    void main(){
     vec4 eye=modelViewMatrix*vec4(position,1.);
     vDisk=uv;vTone=colour;
     vGround=step(glare.z,-.01);
     if(vGround<.5){
      vec3 dir=normalize(cameraPosition-position);
      float face=dot(dir.xz,glare.xy);
      float mask=dot(glare.xy,glare.xy)<.1?1.:smoothstep(.02,.89,face);
      eye.xy+=uv*glare.zw*clamp(.925+length(eye.xyz)*.009,.8,1.69);
      eye.z+=.053;
      vTone.a*=mask*smoothstep(.2,2.,length(eye.xyz));
     }
     gl_Position=projectionMatrix*eye;
    }
   `,
   fragmentShader:String.raw`
    varying vec2 vDisk;
    varying vec4 vTone;
    varying float vGround;
    void main(){
     float rr=dot(vDisk,vDisk);
     if(rr>1.)discard;
     float fade=1.-smoothstep(.47,1.,rr);
     float body=exp(-rr*8.)*.367+exp(-rr*2.9)*.208+exp(-rr*66.)*.65;
     float flare=.093*exp(-abs(vDisk.x)*3.-abs(vDisk.y)*46.);
     float luminance=mix(body+flare,exp(-rr*4.2)*(.87-.57*vDisk.y),vGround);
     gl_FragColor=vec4(vTone.rgb,clamp(vTone.a*luminance*fade,0.,1.));
     #include <colorspace_fragment>
    }
   `
  });
  shader.forceSinglePass=true;
  root=new T.Mesh(geo,shader);root.name='Street lamps · lens scatter';
  root.userData.transient=true;root.frustumCulled=false;root.renderOrder=6;scene.add(root)
 }
 function quad(x,y,z,dx,dz,w,h,r,g,b,a,slopeX=0,slopeZ=0){
  if(slot>=limit||a<.009)return;
  const i=slot++*4;
  for(let u=0;u<4;u++){
   const j=i+u;
   if(w<0){
    const across=corners[u][0]*w,along=corners[u][1]*h;
    const px=dx*along-dz*across,pz=dz*along+dx*across;
    coords.setXYZ(j,x+px,y+slopeX*px+slopeZ*pz,z+pz)
   }else coords.setXYZ(j,x,y,z);
   axes.setXYZW(j,dx,dz,w,h);hue.setXYZW(j,r,g,b,a)
  }
 }
 function glow(frame,type,stop,reverse,indicator,lit,shadow,near){
  const [x,y,z,v,h,w]=profiles[type];
  const T0=frame.matrixWorld;
  const origin=baseY.setFromMatrixPosition(T0);
  const dir=direction.set(0,0,1).transformDirection(T0);
  const dx=dir.x,dz=dir.z;
  const n=night.value;
  const power=stop?.148+.535*n:lit?.243*n:0;
  const ground=origin.y+.032;
  for(const side of [-1,1]){
   if(lit){
    local.set(side*x,y,z).applyMatrix4(T0);
    quad(local.x,local.y,local.z,dx,dz,.947,.649,1,.855,.643,.151+.701*n);
    if(shadow&&n>.01)quad(local.x+dx*1.19,ground,local.z+dz*1.19,dx,dz,-.84,2.77,1,.79,.58,.145*n)
   }
   local.set(v*side,h,-w).applyMatrix4(T0);
   const amber=indicator*side<0;
   if(power||amber){
    quad(local.x,local.y,local.z,-dx,-dz,.744,.381,1,amber?.256:.004,.001,amber?.25+.42*n:power);
    if(n>.025&&near)quad(local.x-dx*.72,ground,local.z-dz*.72,-dx,-dz,-.929,1.56,1,amber?.164:.003,.001,n*(stop?.341:.151))
   }
   if(reverse&&near){
    quad(origin.x-dx*w+dz*side*.38,local.y-.04,origin.z-dz*w-dx*side*.38,-dx,-dz,.67,.37,.836,.968,1,.094+.489*n);
    if(n>.02)quad(local.x-dx*1.63,ground,local.z-dz*1.63,-dx,-dz,-1.55,2.84,.852,.91,1,.29*n)
   }
  }
 }
 function tick(){
  if(!root)setup();
  root.visible=false;slot=0;
  if(!StreetLife.active||camera.position.y-height(camera.position.x,camera.position.z)>44||Venues.current&&walking)return;
  const {x,z}=camera.position;
  const display=Journey.display,car=Journey.car;
  if(Journey.driving&&display){
   const k=display.isTank?{x:Journey.wantLamps,y:car.brake>.16||Math.abs(car.v)<.1,z:Journey.pulse,w:car.gear<0}:display.finish.state.value;
   glow(display.body,car.type,k.y,k.w,k.z,k.x,true,true)
  }
  if(activity)for(const t of RoadFleet.shown){
   if(t.parked||!t.proxy||t.hidden)continue;
   const a=t.proxy;
   const dist=(t.x-x)**2+(t.z-z)**2;
   a.body.updateWorldMatrix(true,false);
   glow(a.body,a.name,t.braking||t.v<.3,false,0,lights!=='day'||winter,false,dist<43**2)
  }
  if(night.value>.04)for(let j=0;j<lamps.length;j+=3){
   const dx=lamps[j]-x,dz=lamps[j+2]-z,r=dx*dx+dz*dz;
   if(r>192**2)continue;
   quad(lamps[j],lamps[j+1],lamps[j+2],0,0,1.4,1.319,1,.632,.246,.523*night.value*(1-r/(192*192)))
  }
  if(slot){
   root.visible=true;geo.setDrawRange(0,slot*6);
   for(const a of [coords,axes,hue]){
    if(a.addUpdateRange){a.clearUpdateRanges();a.addUpdateRange(0,slot*a.itemSize*4)}
    a.needsUpdate=true
   }
  }
 }
 return {tick}
})();
