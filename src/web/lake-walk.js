'use strict';
// Shore detail for the five surveyed basins and the waterfall at Yunnan
// Garden. The fountain is an interpretation of the landscape photographs.
const LakeWalk=(()=>{
 const L=ArchitecturalLight,honey=0xffb560,linen=0xffedc9;
 function edge(s,at,len,spans){
  // Sample the sloping deck itself for the pool of light. A flat decal
  // on a bank would clip the planks at one end and hover at the other.
  const n=Math.max(1,Math.round(len/6.5));
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,d=i%2?-1:1;
   if(spans&&!spans(d).some(([p,q])=>f>=p&&f<=q))continue;
   const lamp=at(f,d*1.138,.246);
   s.f.post(...s.v(...lamp),.062,.244,0x716758);
   s.f.post(...s.v(...at(f,d*1.138,.317)),.068,.087,0xffda88);
   L.patch((u,v)=>s.v(...at(clamp(f+u*2.973/len,.002,.998),d*(.514+v*.669),.02)),honey,.58);
   L.glow(s,...at(f,d*1.111,.316),.273,.263,linen,.775);
   for(let k of [-1,1])L.strip(s,at(clamp(f-.28/len,.01,.99),d*1.133,.269+k*.075),at(clamp(f+.28/len,.01,.99),d*1.133,.269+k*.075),.054,honey,.331)
  }
 }
 function waterGarden(s,beds,levels){
  let z=41657;
  const random=()=>((z=Math.imul(z,16807)>>>0)/4294967296);
  const stones=[],strands=[],leaves=[];
  const margin=D.areas.filter(a=>levels.has(a[1]));
  const roads=D.roads.filter(a=>a[2].some(([x,z])=>x>150&&x<322&&z>196&&z<539));
  const paths=[];
  for(let [kind,w,p]of roads)for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[u,v]=p[i];
   if(Math.min(x,u)>325||Math.max(x,u)<151||Math.min(z,v)>535||Math.max(z,v)<195)continue;
   const a=u-x,b=v-z;
   paths.push([x,z,a,b,1/Math.max(.0001,a*a+b*b),Math.max(1.912,w*.5+.674)**2])
  }
  function path(x,z){
   for(let [u,v,a,b,inv,r2]of paths){
    const dx=x-u,dz=z-v,h=clamp((a*dx+b*dz)*inv,0,1);
    if((dx-h*a)**2+(dz-h*b)**2<r2)return true
   }
   return false
  }
  for(let [,shape]of margin){
   const p=shape[0],w=levels.get(shape);
   for(let i=0;i<p.length;i++){
    const [x,z]=p[i],[u,v]=p[(i+1)%p.length];
    const length=Math.hypot(x-u,z-v);
    if(length<.3)continue;
    const a=Math.atan2(v-z,u-x),n=Math.max(1,Math.round(length/.943));
    for(let k=0;k<n;k++){
     const t=(k+.144+random()*.696)/n;
     const X=lerp(x,u,t),Z=lerp(z,v,t);
     if(Z>518||path(X,Z))continue;
     const r=.871+.335*Math.sin(X*2.53+Z*.62);
     const off=inside(X+Math.sin(a)*.293,Z-Math.cos(a)*.293,shape)?1:-1;
     const sx=Math.sin(a)*off,sz=-Math.cos(a)*off;
     if(random()<.421){
      const sc=.438+.521*random();
      stones.push([X,w-.078,Z,sc,sc*(.335+random()*.45),sc*.879,[0x797664,0x96927e,0x958370,0x676657][Math.floor(4*random())],a+random()])
     }
     if(random()<.315){
      const [h,j]=[X-.666*sx,Z-.666*sz];
      beds.push([h,Math.max(height(h,j),w)+.157,j,r,.299+random()*.47,.772,random()<.5?0x667b3c:0x698d37,-a])
     }
     if(Math.sin(.283*Z+.226*X)+.941*random()<.288)continue;
     for(let j=0;j<(random()<.56?3:2);j++){
      const f=-.3+random()*1.24;
      const px=X+f*sx,pz=Z+f*sz;
      const sc=.532+r*random();
      strands.push([px,w-.11,pz,.732,sc,.621,[0x879c42,0x778e33,0x679431,0x688146][i%4],random()*tau])
     }
     if(random()<.32){
      for(let j=0;j<4;j++){
       const f=.368+random()*2.89;
       const px=X+f*sx+random()-.5,pz=Z+f*sz+random()-.5;
       if(!inside(px,pz,shape)||path(px,pz))continue;
       const d=.102+random()*.297;
       leaves.push([px,w+.039+random()*.037,pz,d,1,d*.935,[0x678d4c,0x6e8e3e,0x688d38,0x466c41][j],tau*random()])
      }
     }
    }
   }
  }
  const reeds=new ModelParts();
  for(let k=0;k<13;k++){
   const a=k*2.395,d=Math.sqrt(.11+k*.065),h=.591+.444*random()-.116*d;
   const tip=(f,v)=>[Math.sin(a)*d*(.166+f*f*.437)+v*Math.cos(a),h*f,Math.cos(a)*d*(.166+f*f*.437)-v*Math.sin(a)];
   reeds.quad(tip(0,-.035),tip(.575,-.031),tip(.575,.031),tip(0,.035),0xadb79a);
   reeds.tri(tip(.575,-.031),tip(.981,0),tip(.575,.031),k%2?0xfff5b3:0xcedc9b)
  }
  const grass=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  if(strands.length)tileRows(strands,reeds.geometry(),grass,{span:63,cast:false,max:143,lowDetail:true});
  if(stones.length)tileRows(stones,new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),{span:108,max:233,cast:false});
  if(leaves.length){
   const pad=new ModelParts();
   for(let i=0;i<11;i++){
    const p=k=>[Math.sin(.222+k*.53),.027+.011*Math.sin(k*4),Math.cos(.222+k*.53)];
    pad.tri([0,0,0],p(i),p(i+1),i%2?0xffffff:0xf1ecce)
   }
   tileRows(leaves,pad.geometry(),grass,{span:74,max:119,cast:false})
  }
 }
 function trellis(s,x,z,y,h,r){
  L.glow(s,x,y+.84,z,.825,1.676,honey,.431);
  L.pool(s,x,h-.165,z,r,r,linen,.597);
  L.pool(s,x,.073,z,3.791,3.661,honey,.496,true);
  for(let j=0;j<8;j++){
   const a=j*PI*.25;
   L.glow(s,x+Math.cos(a)*r*.779,h-.124,z+Math.sin(a)*r*.779,.445,.429,linen,.507)
  }
 }
 function aerator(){
  const point=new V(203.83,11.953,368.244);
  // The air-water interface is two primitives. Ballistic droplets are
  // integrated in the vertex shader, with a separate thin impact ring.
  let z=91276;
  const random=()=>((z=Math.imul(z,16807)>>>0)/4294967296);
  const points=new T.BufferGeometry(),p=[],params=[];
  for(let j=0;j<3464;j++){
   const a=random()*tau,u=random(),pulse=random();
   const spread=1.694+.24*Math.sin(a*14)+.819*u;
   p.push(Math.sin(a)*spread,2.734+random()*.609-.578*u,Math.cos(a)*spread);
   params.push(random(),pulse,.654+random()*.559,random())
  }
  points.setAttribute('position',new T.Float32BufferAttribute(p,3));
  points.setAttribute('fall',new T.Float32BufferAttribute(params,4));
  points.boundingSphere=new T.Sphere(new V(0,1.324,0),4.112);
  const uniforms={t:phase,dark:night};
  const spray=new T.Points(points,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
   vertexShader:`
    uniform float t,dark;
    attribute vec4 fall;
    varying float density;
    void main(){
     float apex=position.y;
     float period=sqrt(8.*apex/9.81);
     float f=fract(fall.x+t/period),v=f*f;
     float mist=smoothstep(.4,1.,f);
     vec3 p=vec3(position.x*f,4.*apex*f*(1.-f),position.z*f);
     p.xz+=vec2(.25*sin(fall.y*55.+t*.937),.14*cos(t*.93+fall.w*36.))*v;
     vec4 eye=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*eye;
     gl_PointSize=clamp((32.+mist*16.)*fall.z*projectionMatrix[1][1]/max(2.,-eye.z),1.,13.);
     density=(.312+.348*fall.w)*(1.-.33*dark)*(1.-smoothstep(68.,174.,-eye.z));
    }`,fragmentShader:`
    varying float density;
    uniform float dark;
    void main(){
     float d=length(gl_PointCoord-.5);
     gl_FragColor=vec4(mix(vec3(1.32,1.44,1.49),vec3(.314,.672,.741),dark),density*(1.-smoothstep(.035,.487,d)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}));
  spray.renderOrder=3;spray.position.copy(point);spray.name='Nanyang Lake · fan fountain';
  spray.userData.waterFade=174;spray.userData.rippleReach=73;world.add(spray);
  const pool=mesh(new T.PlaneGeometry(10,10).rotateX(-PI*.5),new T.ShaderMaterial({
   uniforms,transparent:true,depthWrite:false,
   vertexShader:`
    varying vec2 cap;
    void main(){
     cap=position.xz;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 cap;
    uniform float t,dark;
    void main(){
     float d=length(cap);
     float noise=.124*sin(cap.x*13.+t*5.)*cos(cap.y*17.+t*2.);
     float rim=1.-smoothstep(.073,.931,abs(d-2.064+noise));
     float wave=pow(.5+.5*sin(16.*d-6.*t+noise),4.);
     float foam=.369*rim+.209*wave*(1.-smoothstep(2.,4.34,d));
     gl_FragColor=vec4(mix(vec3(.852,1.,.98),vec3(.196,.612,.635),dark),foam);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),false,false);
  pool.position.copy(point);pool.userData.waterFade=-1;pool.userData.rippleReach=0;pool.renderOrder=2;
  pool.name='Nanyang Lake · ripple'
 }
 return {edge,waterGarden,trellis,aerator}
})();
