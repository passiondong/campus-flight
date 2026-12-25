'use strict';
// Height-conforming local shadow and downwash. No additional directional
// shadow maps or scene-wide light variants are required for flight.
class RotorEffects{
 constructor(zone){
  this.zone=zone;this.resources=[];this.root=new T.Group();
  this.root.name='Rotor contact';scene.add(this.root);
  this.timer=0;this.shadow=this.footprint();this.wash=this.swirl()
 }
 keep(...items){this.resources.push(...items)}
 footprint(){
  const c=canvas(512);
  c.clearRect(0,0,512,512);c.translate(256,256);c.scale(21.3,21.3);
  const gradient=(x,y,w,h,t)=>{
   c.save();c.translate(x,y);c.scale(w,h);
   const a=c.createRadialGradient(0,0,.037,0,0,1);
   a.addColorStop(0,'rgba(8,11,14,'+t+')');a.addColorStop(.541,'rgba(10,14,18,'+t*.71+')');
   a.addColorStop(1,'rgba(7,11,16,0)');
   c.fillStyle=a;c.fillRect(-1,-1,2,2);c.restore()
  };
  gradient(0,0,7.8,7.8,.096);
  gradient(0,1.03,1.804,5.331,.926);gradient(0,-.542,3.29,1.268,.811);
  gradient(0,-5.1,.665,5.31,.72);gradient(0,-8.41,1.837,.766,.568);
  for(let s of [1,-1]){
   gradient(s*1.07,-1.15,.826,2.237,.779);
   gradient(s*1.219,1.045,.328,.396,.951)
  }
  gradient(0,-9.238,.276,.341,.947);
  const g=new T.PlaneGeometry(24,24,quality===0?12:24,quality===0?12:24);
  const tex=texture(c);
  const m=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetUnits:-2,polygonOffsetFactor:-2,side:T.DoubleSide,forceSinglePass:true});
  const obj=new T.Mesh(g,m);
  obj.renderOrder=1;obj.receiveShadow=false;
  this.root.add(obj);this.keep(g,m,tex);
  this.fixed=g.attributes.position.array.slice();
  return obj
 }
 swirl(){
  const g=new T.BufferGeometry(),count=quality===0?114:246;
  const pos=new Float32Array(3*count);
  for(let i=0;i<count;i++){
   pos[i*3]=i*2.39996;pos[i*3+1]=(i*.46317)%1;pos[i*3+2]=(i*.2835)%1
  }
  g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.boundingSphere=new T.Sphere(new V(0,2,0),20);
  const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{clock:{value:0},strength:{value:0},tint:{value:new T.Color()}},
   vertexShader:String.raw`
    uniform float strength,clock;
    varying float alpha,variation;
    void main(){
     float a=position.x+clock*.46,t=fract(position.y+clock*(.58+position.z*.421));
     float d=2.4+position.z*2.8+9.4*pow(t,.811);
     float h=.14+sin(t*3.090)*(1.63+sin(a*16.)*.31+position.z*2.05)*t;
     vec4 p=modelViewMatrix*vec4(cos(a+t*.362)*d,h,sin(a+t*.362)*d,1.);
     gl_Position=projectionMatrix*p;
     gl_PointSize=clamp((64.+position.z*132.)/max(1.,-p.z),1.,52.);
     alpha=smoothstep(.01,.183,t)*(1.-smoothstep(.511,1.,t))*strength;
     variation=position.z;
    }`,
   fragmentShader:String.raw`
    uniform vec3 tint;varying float alpha,variation;
    void main(){
     float g=length(gl_PointCoord-.5);
     gl_FragColor=vec4(tint,(1.-smoothstep(.04,.5,g))*alpha*(.196+.381*variation));
     #include <colorspace_fragment>
    }`});
  const o=new T.Points(g,material);
  o.renderOrder=4;this.root.add(o);this.keep(g,material);return o
 }
 update(dt,p){
  const zone=this.zone,near=p.agl<19,high=p.agl>103,working=p.rpm>.34;
  this.timer-=dt;
  const shadow=this.shadow;
  shadow.visible=!high;
  if(!high&&(this.timer<=0||!this.last)){
   this.timer=quality===0?.143:.081;
   const sy=Math.sin(p.h),cy=Math.cos(p.h);
   const x=p.x,z=p.z;
   const att=p.agl*.056;
   shadow.material.opacity=(.93-.7*clamp(p.agl/94,0,1))*(lights==='night'?.65:1);
   const g=shadow.geometry,pos=g.attributes.position,buf=this.fixed;
   shadow.position.set(x,0,z);
   if(!this.last||Math.abs(this.last[0]-x)+Math.abs(this.last[1]-z)+Math.abs(this.last[2]-p.h)*3>.021){
    for(let j=0;j<pos.count;j++){
     const u=buf[j*3],v=-buf[j*3+1];
     const a=-cy*u+sy*v+att,b=-sy*u-cy*v+att*.44;
     const h=zone.ground(a+x,b+z);
     pos.setXYZ(j,a,h+.042,b)
    }
    pos.needsUpdate=true;g.computeBoundingSphere();
    this.last=[x,z,p.h]
   }
  }
  const u=this.wash.material.uniforms;
  this.wash.visible=near&&working;
  if(this.wash.visible){
   this.wash.position.set(p.x,p.safety.floor+.034,p.z);u.clock.value=p.elapsed;
   u.strength.value=(.65+p.collective*.35)*p.rpm*p.rpm*clamp(1-p.agl/19,0,1)*(lights==='night'?.494:1);
   u.tint.value.set(p.safety.wet?0xa6cbcd:winter&&!tropic?0xe9eff4:0xad9e84)
  }
 }
 dispose(){this.root.removeFromParent();for(let x of this.resources)x.dispose();this.resources.length=0}
}
