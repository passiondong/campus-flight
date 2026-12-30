'use strict';
// A few building-scale strips share geometry, one shader, and the same
// occluders as the normal scene, so water and glass reflect the illumination.
const ArchitecturalLight=(()=>{
 const energy={value:0};
 let current=null;
 function group(){
  const owner=world.userData;
  if(!owner.facadeLights)owner.facadeLights=[];
  current=new Batch();return current
 }
 // U spans a run of lamps. V carries the width of the soft pool.
 function strip(t,a,b,half,colour,intensity=1,cells=0){
  const left=t.v(...a),right=t.v(...b);
  const off=([x,y,z],sign)=>[x,y+sign*half,z];
  const c=new T.Color(colour).multiplyScalar(intensity);
  const p=off(left,-1),q=off(right,-1),r=off(right,1),s=off(left,1),end=cells||1;
  current.tri(p,q,r,c,[0,-1,end,-1,end,1]);
  current.tri(p,r,s,c,[0,-1,end,1,0,1])
 }
 function glow(t,x,y,z,w,h,colour,intensity=1){
  const c=new T.Color(colour).multiplyScalar(intensity);
  current.tri(t.v(x-w,y-h,z),t.v(x+w,y-h,z),t.v(x+w,y+h,z),c,[-2,-1,-1,-1,-1,1]);
  current.tri(t.v(x-w,y-h,z),t.v(x+w,y+h,z),t.v(x-w,y+h,z),c,[-2,-1,-1,1,-2,1])
 }
 // Put light on a plaza or an elevated deck using the same batch as
 // the nearby wall lamps. Sample terrain at each vertex on sloped sites.
 function pool(t,x,y,z,w,d,colour,intensity,terrain=false){
  const c=new T.Color(colour).multiplyScalar(intensity),n=terrain?Math.min(8,Math.max(1,Math.ceil(Math.max(w,d)/2.38))):1;
  const p=(i,k)=>{
   const u=2*i/n-1,v=2*k/n-1,[a,b,h]=t.v(x+u*w,y,z+v*d);
   return [[a,terrain?height(a,h)+y:b,h],-1.5+.5*u,v]
  };
  const tri=(a,b,d)=>current.tri(a[0],b[0],d[0],c,[a[1],a[2],b[1],b[2],d[1],d[2]]);
  for(let i=0;i<n;i++)for(let k=0;k<n;k++){
   const a=p(i,k),b=p(i,k+1),v=p(i+1,k),h=p(i+1,k+1);
   tri(a,b,h);tri(h,v,a)
  }
 }
 // Four-corner patch for inclined decks. map(u,v) returns world metres.
 function patch(map,colour,intensity=1){
  const c=new T.Color(colour).multiplyScalar(intensity);
  const a=map(-1,-1),b=map(-1,1),d=map(1,-1),e=map(1,1);
  current.tri(a,b,e,c,[-2,-1,-2,1,-1,1]);
  current.tri(e,d,a,c,[-1,1,-1,-1,-2,-1])
 }
 function finish(name,gain=1){
  if(!current?.p.length){current=null;return}
  const mat=new T.ShaderMaterial({
   uniforms:{state:energy,gain:{value:gain}},vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`
    varying vec3 hue;
    varying vec2 shape;
    varying float range;
    void main(){
     vec4 eye=modelViewMatrix*vec4(position,1.);
     hue=color;shape=uv;range=length(eye.xyz);
     gl_Position=projectionMatrix*eye;
    }`,
   fragmentShader:`
    varying vec3 hue;
    varying vec2 shape;
    varying float range;
    uniform float state,gain;
    void main(){
     float d=abs(shape.y);
     float alpha;
     if(shape.x<-.5){
      vec2 p=vec2(shape.x*2.+3.,shape.y);
      alpha=pow(max(0.,1.-dot(p,p)),2.7);
     }else{
      float aa=min(.61,fwidth(shape.y)*.45);
      float pin=1.-smoothstep(.128,.255+aa,d);
      alpha=(.73*pin+.27*max(0.,1.-d))*(1.-.43*aa);
     }
     gl_FragColor=vec4(hue,alpha*state*gain*(1.-smoothstep(258.,994.,range)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  });
  mat.name='Facade lamps';mat.forceSinglePass=true;
  const obj=current.build(mat,false,false);
  obj.name=name;obj.receiveShadow=false;obj.renderOrder=1;obj.visible=false;
  world.userData.facadeLights.push(obj);current=null
 }
 function update(){
  energy.value=lights==='night'?.962:lights==='gold'?.156:0;
  for(const o of world.userData.facadeLights||[])o.visible=energy.value>0
 }
 return {group,strip,glow,pool,patch,finish,update}
})();
