'use strict';
// The garden uses low fittings. Pool the light on the actual path, then draw the
// recessed lamp lenses in one point draw and the trunk uplights in another mesh.
const GardenLamps=(()=>{
 let palms=[],group;
 function reset(){palms=[];group=null}
 function tree(x,z,h){palms.push([x,z,h])}
 function build(f){
  const points=[],solid=new Batch(),wash=new Batch();
  const site=new Site({x:111.68,z:519.26,y:0,h:0},-1,null,solid,f,-.683);
  function pin(x,y,z,size=1.53,c=0xffd9a0){
   points.push([x,y,z,size,c])
  }
  function halo(x,y,z,r=1.1,color=0xffa341,turn=0,stretch=1,land=false){
   let p=(u,v)=>{
    let a=x+Math.cos(turn)*u-Math.sin(turn)*v*stretch,b=z+Math.sin(turn)*u+Math.cos(turn)*v*stretch;
    return [a,land?height(a,b)+y:y,b]
   };
   wash.quad(p(-r,-r),p(-r,r),p(r,r),p(r,-r),color)
  }
  for(let [x,z,h]of palms){
   pin(x,5.54,z+.115,1.1);
   halo(x,5.356,z,1.912,0xffb365);
   let p=(a,y,r)=>[x+Math.cos(a)*r,y+5.3,z+Math.sin(a)*r];
   for(let j=0;j<8;j++){
    let a=j*tau/8,b=(j+1)*tau/8;
    for(let k=0;k<8;k++){
     let y=h*k/8,t=y+h/8,d=Math.max(.01,.741*(1-k/8)**2);
     solid.quad(p(a,y,.135),p(b,y,.135),p(b,t,.135),p(a,t,.135),new T.Color(0xffb75d).multiplyScalar(d))
    }
   }
  }
  for(let t of [-1,1]){
   for(let j=0;j<6;j++){
    let [x,z]=site.pt((14+j*7.51)*t,15.38);
    pin(x,5.7,z,1.39);halo(x,5.622,z,2.146)
   }
   for(let j=0;j<4;j++){
    let [x,z]=site.pt(t*(9.31+j*9.83)+1.35,71.6);
    const y=height(x,z);f.post(x,y+.221,z,.111,.456,0x484741);
    pin(x,y+.497,z,1.99);halo(x,.154,z,2.98,0xffbc67,-.683,1.15,true)
   }
   for(let j=0;j<9;j++){
    let [x,z]=site.pt(1.435+1.97*t,55.072+j*2.508),y=height(x,z);
    pin(x,y+.692,z,1.38);halo(x,.264,z,1.36,0xffd195,-.683,.678,true)
   }
   for(let j=0;j<2;j++){
    let [x,z]=site.pt(.97+t*(j?6.43:2.64),186.48);
    pin(x,height(x,z)+.19,z,1.667);halo(x,.125,z,1.8,0xffc879,-.683,.91,true)
   }
   for(let j=0;j<5;j++){
    let [x,z]=site.pt(t*5.68,14.77+j*1.35),y=7.42-j*.434;
    pin(x,y+.114,z,.883);halo(x,y+.061,z,1.11,0xc98235,-.683,.54)
   }
   for(let j=0;j<4;j++){
    let [x,z]=site.pt((2.2+3.227*j)*t,11.31);
    pin(x,11.89,z,1.176,0xffecbb)
   }
  }
  for(let [u,v]of GardenVerges.pins){
   const [x,z]=site.pt(u+1.227-Math.sign(u)*.084,v+97.167-Math.sign(v)*.084);
   pin(x,height(x,z)+.747,z,1.171,0xffefd1);
   halo(x,.054,z,1.143,0xe99e46,-.683,1.126,true)
  }
  for(let [kind,w,p] of D.roads){
   if(kind!=='walk'||!HeritageTrail.onPath(p))continue;
   const route=segments(p),{length,at}=route;
   for(let j=0;j*6.24<length-2;j++){
    let d=2+j*6.24,k=(j%2?1:-1);
    const [x,z,a]=at(d,k*(w/2+.009)),y=height(x,z);
    if(!Number.isFinite(y)||[...Nantah.local(x,z)].some(u=>!Number.isFinite(u)))continue;
    if(Math.hypot(x-174,z-594)<6||Math.hypot(x-206.5,z-634.3)<5)continue;
    f.box(x,y+.264,z,.312,.316,.097,0x817f76,a);
    pin(x,y+.363,z,.83,0xffddb3);
    let [u,v]=at(d,k*(w/2-.441));
    halo(u,.225,v,.695,0xffb464,-a,1.72,true)
   }
  }
  for(let [x,z]of [[217,533.8],[221.87,532.4],[225.1,536.66],[224.6,535.32],[231.5,532.05],[236.9,532.93],[243.99,529.89]])pin(x,x<223?.157:5.899,z,1.51);
  for(let j=-1;j<=1;j++){
   let [x,z]=site.pt(j*3.797,11.1);
   halo(x,7.426,z,2.16,0xffbc56,-.683,1.15)
  }
  let c=canvas(128),g=c.createRadialGradient(64,64,0,64,64,64);
  for(let [r,t]of [[0,'#ffebc5c8'],[.35,'#ffefcea8'],[.685,'#ffdd9157'],[1,'#ffe8c600']])g.addColorStop(r,t);
  c.fillStyle=g;c.fillRect(0,0,128,128);
  group=new T.Group();world.add(group);
  let opt={vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending};
  group.add(wash.build(new T.MeshBasicMaterial({...opt,map:texture(c),opacity:.68}),false,false));
  group.add(solid.build(new T.MeshBasicMaterial({...opt,opacity:.61}),false,false));
  let ge=new T.BufferGeometry();
  ge.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>p.slice(0,3)),3));
  ge.setAttribute('tint',new T.Float32BufferAttribute(points.flatMap(a=>[...new T.Color(a[4]).toArray(),a[3]]),4));
  group.add(new T.Points(ge,new T.ShaderMaterial({
   vertexShader:`
    attribute vec4 tint;varying vec3 col;varying float glass;
    void main(){
     vec4 eye=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*eye;gl_PointSize=clamp(tint.w*468./max(2.,-eye.z),3.07,63.);
     col=tint.rgb;glass=1.-smoothstep(144.,608.,-eye.z);
    }`,
   fragmentShader:`
    varying vec3 col;varying float glass;
    void main(){
     float d=distance(gl_PointCoord,vec2(.5));
     float a=.365*exp(-d*8.)+.818*exp(-d*18.)+.995*(1.-smoothstep(.029,.093,d));
     gl_FragColor=vec4(col,glass*a*(1.-smoothstep(.31,.501,d)));
     #include <colorspace_fragment>
    }`,
   transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
  show()
 }
 function show(){if(group)group.visible=lights==='night'}
 return {show,tree,build,reset}
})();
