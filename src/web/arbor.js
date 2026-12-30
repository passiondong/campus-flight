'use strict';
// Crown space is centred at 73% of a tree's nominal height. A unit in x
// and z spans one crown radius. Keep this frame across the street model,
// the photographic boughs and the two distant orthographic projections.
const Arbor=(()=>{
 const names=['plane','camphor','willow','rain','angsa','ginkgo'];
 const size=[
  [1.72,-1.04,1.68],[1.72,-1.14,1.791],[1.78,-1.94,1.46],
  [1.86,-1.08,1.53],[1.74,-1.16,1.63],[1.43,-1.21,1.812]
 ];
 let sheets,swags;
 const {polar,noise:r}=Grove;
 function hangingBoughs(){
  // Four different sprays of long, narrow willow leaves.
  const el=document.createElement('canvas');el.width=768;el.height=768;
  const c=el.getContext('2d');
  Grove.begin(9838047);
  const step=(x,y,d,a)=>[x+Math.sin(a)*d,y-Math.cos(a)*d];
  function branch(x,y,angle,length,width){
   const count=Math.ceil(length/9);
   let a=angle;
   const start=[x,y],pts=[];
   for(let i=0;i<count;i++){
    a=.927*a+r()*.214-.107;
    [x,y]=step(x,y,length/count,a);
    pts.push([x,y,a])
   }
   c.beginPath();c.moveTo(...start);
   for(const [u,v] of pts)c.lineTo(u,v);
   c.lineJoin='round';c.lineCap='round';c.lineWidth=width;
   c.strokeStyle='#675b2b';c.stroke();
   const shades=['#708934','#617f2f','#879e37','#82923c','#91a34b','#89943a','#5d7438'];
   for(let k=0;k<pts.length;k++){
    const [u,v,f]=pts[k];
    const a=f+(k%2?1:-1)*(.36+r()*.657);
    const l=10+r()*22;
    const [A,B]=step(u,v,l,a*.76);
    const [U,K]=step(u,v,l*.583,a+.364);
    const [M,N]=step(u,v,l*.49,a-.26);
    c.fillStyle=shades[Math.floor(r()*shades.length)];c.beginPath();c.moveTo(u,v);
    c.quadraticCurveTo(U,K,A,B);c.quadraticCurveTo(M,N,u,v);
    c.fill()
   }
  }
  for(let i=0;i<4;i++){
   c.save();c.translate(384*(i%2),384*(i>>1));
   c.beginPath();c.rect(8,8,368,368);c.clip();
   for(let j=0;j<14;j++){
    const a=1.19*(j/13-.5)*2.26;
    branch(193+r()*32-16,364-r()*38,a,(256+59*r())*(1-.165*Math.abs(a)),1.26+r()*.86)
   }
   c.restore()
  }
  const t=new T.CanvasTexture(el);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t
 }
 function tassel(g,A,reach,bearing,tone){
  // Leaves hang in the direction of gravity. Roll the curtain around
  // the stem and flex its surface to avoid flat cutout silhouettes.
  const u=.5*(r()>.5),v=.5*(r()>.5),w=.133+r()*.093;
  const j=g.p.length/3,drag=.065+r()*.172;
  for(let y=0;y<=3;y++){
   const f=y/3,fall=-reach*f;
   const offset=polar(bearing,drag*(1.-Math.exp(-5*f))-.06*f*f,fall);
   offset.x+=.038*Math.sin(f*7);
   for(const x of [-1,1]){
    const p=A.clone().add(offset).add(polar(bearing+1.57+f*.42,w*x*(.925-.23*f),0));
    const n=new V(A.x,.42-.43*f,A.z).normalize();
    g.point(p,n,u+(x===1?.495:.005),v+.006+f*.488,tone*(1.121-.23*f))
   }
   if(y<3){const i=j+y*2;g.i.push(i,i+1,i+2,i+2,i+1,i+3)}
  }
 }

 // A continuous loop of bark crosses the root collar, trunk and fork. The
 // lateral swell of the collar follows each buttress, including on hills.
 function trunk(g,foot,thick,joint,top,quality){
  const steps=quality?12:5,start=new V(-.029,foot,.013);
  const a=new V(-.011,foot+.129,.017);
  const b=a.clone().lerp(joint,.56);b.x-=.022;b.z+=.027;
  const points=quality?[
   [start.clone().add(new V(0,-.124,0)),.097,.551],
   [start,.083,.717],[a,.061,1.012],[b,.05,1.19],
   [new V(.027,-.921,.004),.045,1.263],
   [joint,.041,1.21],[joint.clone().lerp(top,.375),.034,1.146],
   [joint.clone().lerp(top,.712),.021,1.256],[top,.006,1.28]
  ]:[[start.clone().add(new V(0,-.062,0)),.075,.561],[joint,.041,1.09],[top,.01,1.18]];
  const base=g.p.length/3;
  for(let k=0;k<points.length;k++){
   const [center,radius,shade]=points[k];
   for(let j=0;j<=steps;j++){
    const u=j/steps,theta=u*2*Math.PI;
    const bump=1+.096*Math.sin(theta*3+k*.37)+.052*Math.cos(theta*7+k*.254);
    const spread=radius*bump*thick*(1+(quality&&k<3&&j%2===0?.2:0));
    const n=polar(theta,1,k===1?.19:0).normalize();
    const p=center.clone().add(polar(theta,spread,0));
    g.point(p,n,u*.77+.368,(center.y-foot)*1.775,shade*(1+.092*Math.sin(theta*3)));
    if(k&&j){
     const t=base+(k-1)*(steps+1)+(j-1);
     g.i.push(t,t+1,t+steps+1,t+1,t+steps+2,t+steps+1)
    }
   }
  }
  if(quality)for(let j=0;j<6;j++){
   const a=j*Math.PI/3;
   const P=start.clone().add(polar(a,.035,.095));
   const Q=start.clone().add(polar(a,.086*thick,-.004));
   const R=start.clone().add(polar(a+.149,.152*thick+.064*Math.cos(3*a),-.036));
   g.wood(P,Q,.0291*thick,.034*thick,5,.961);
   g.wood(Q,R,.034*thick,.012*thick,4,.646)
  }
 }
 function frame(kind){
  switch(kind){
   case 'rain':return [.676,.291,1.32];
   case 'willow':return [.719,.339,1.07];
   case 'ginkgo':return [.704,.386,.805];
   case 'plane':return [.714,.365,.984];
   default:return [.708,.369,.951]
  }
 }
 function build(kind){
  const number=names.indexOf(kind);
  if(number<0)throw Error('Tree species unavailable: '+kind);
  const rain=kind==='rain',willow=kind==='willow',plane=kind==='plane',narrow=kind==='ginkgo';
  const neat=kind==='camphor',flame=kind==='angsa';
  const g=new Grove.MeshBuilder(),detail=new Grove.MeshBuilder(),winter=new Grove.MeshBuilder();
  const fall=willow?new Grove.MeshBuilder():null;
  if(willow)swags??=hangingBoughs();
  Grove.begin(1659201+1033*number);
  const bend=(a,b,d,m=5,f=.976)=>{
   const radius=d*(.905+r()*.16);
   const w=radius*(m>5?.679:.55);
   detail.wood(a,b,radius,w,m,f);
   if(m>=6)winter.wood(a,b,radius*1.32,w,3,1.)
  };
  const shade=neat?.84:rain?.922:willow?.997:flame?1.01:1.06;
  const density=narrow?13:plane?8:rain?8:flame?9:willow?9:8;
  function spray(P,Q,az,cover,flow){
   const rad=flow*cover;
   const Z=Q.clone().sub(P);
   const n=willow?3:rain?6:neat?6:5;
   for(let k=0;k<n;k++){
    const a=az+(k-.5*(n-1))*1.09+r()*.46;
    const v=(r()-.41)*(narrow?.24:.423)+(rain?.058:.095);
    const E=polar(a,rad*(.136+r()*.18),v*cover).add(Q);
    const U=P.clone().addScaledVector(Z,.14+.68*r());
    const dir=E.clone().sub(U).normalize();
    const A=U.clone().addScaledVector(dir,-.132*rad);
    const B=E.clone().addScaledVector(dir,(.089+.097*r())*rad);
    const col=(.73+.51*r()+.18*Q.y)*shade;
    g.spray(A,B,(.46+r()*.219)*rad,(r()-.5)*2.68,false,col);
    if(k===0||k===2){
     g.spray(A,B,(.46+r()*.178)*rad,.34+r()*.68,false,col*1.047);
     bend(U,E,.0061*flow,3,1.44)
    }
   }
  }
  const junct=new V(.044,-.664,-.027);
  const tip=new V(.084*(r()-.42),narrow?.996:rain?.057:.604,.10*(r()-.52));
  const [level,by,thick]=frame(kind),foot=-level/by;
  const stick=new Grove.MeshBuilder();
  trunk(detail,foot,thick,junct,tip,true);
  trunk(winter,foot,thick,junct,tip,false);
  stick.wood(new V(-.022,foot-.054,0),junct,.063*thick,.041*thick,4);
  for(let j=0;j<density;j++){
   const u=j/(density-1);
   const a=j*2.39996+(r()-.5)*.467+number*.391;
   const split=rain?.038+.33*u:plane?.08+.57*u:narrow?.036+.913*u:.065+.71*u;
   const root=junct.clone().lerp(tip,split);
   const width=narrow?.813-.299*u:rain?1.094-.156*u:neat?.763:willow?.732:.905-.14*u;
   const r1=(.771+r()*.383)*width;
   const rise=rain?.24+.54*u:plane?.26+.669*u:willow?.251+.29*u:narrow?root.y+.141+r()*.134:root.y+.412+r()*.262;
   const end=polar(a,r1,rise+(r()-.5)*.245);
   const joint=root.clone().lerp(end,neat?.44:.331);
   joint.add(polar(a+.84,(r()-.5)*.16,rain?-.104:plane?.068:.019));
   const elbow=joint.clone().lerp(end,.53+r()*.23);
   elbow.add(polar(a-1,.119,willow?.14:rain?-.167:.062));
   const stem=(1.-(narrow?.71:.443)*u)*(rain?.043:plane?.032:.029);
   bend(root,joint,stem,7,1.04);bend(joint,elbow,.734*stem,6,1.18);
   bend(elbow,end,.46*stem,5,1.27);
   const scale=(narrow?.79:willow?.91:neat?1.08:1.018)*(.935+r()*.099);
   const sides=rain||neat?4:narrow?2:3;
   for(let i=0;i<sides;i++){
    const D=i===0?end:i===1?elbow:joint.clone().lerp(elbow,r()*.73);
    const Y=rain?.195:willow?.085:narrow?.19:neat?.203:.171;
    const turn=a+((i+.5)/sides-.5)*3.741;
    const u1=(narrow?.168:.234)+.223*r();
    const distal=D.clone().add(polar(turn,(D===end?.492:.94)*u1,Y+(r()-.57)*.273));
    bend(D,distal,.0147*scale,4,1.33);
    spray(D,distal,turn,scale,neat?.941:.977);
    if(willow){
     for(let l=-1;l<=1;l++){
      const A=distal.clone().add(polar(a+l*1.55,r()*.185,.076*r()));
      const L=Math.min(A.y+1.64,(l?.75:1.07)+r()*.932);
      tassel(fall,A,L,a+r()*1.782-.829,.95+.46*r())
     }
    }
   }
  }
  // Inner shoots close small gaps below the top of the crown.
  for(let i=0;i<(rain?5:6);i++){
   const U=junct.clone().lerp(tip,.51+.398*r()),a=i*2.48;
   const top=rain?.56:neat?.795:willow?.625:plane?.88:narrow?1.01:.805;
   const E=polar(a,.109+r()*.239,top+(r()-.51)*.328);
   const K=U.clone().lerp(E,.69);
   bend(U,K,.0168,4,1.19);bend(K,E,.0095,4,1.44);spray(K,E,a,.865,.903)
  }
  const out={crown:Grove.needles(g,false),limbs:Grove.hardwood(detail),sticks:winter.build(),stick:stick.build()};
  if(willow){
   const hanging=Grove.needles(fall,false);
   hanging.mat.map=swags;hanging.mat.alphaTest=.222;hanging.mat.userData.leafCards='willow';
   hanging.distance=87;out.hanging=hanging
  }
  return out
 }

 async function load(){
  if(!CFAssets['leaf-shapes.webp'])return;
  sheets=await FleetArt.image('leaf-shapes.webp');
  sheets.wrapS=T.ClampToEdgeWrapping;sheets.wrapT=T.ClampToEdgeWrapping
 }
 function portrait(kind){
  if(!sheets)return Grove.middle(false);
  const id=names.indexOf(kind),[radius,low,high]=size[id];
  const g=new Grove.MeshBuilder(),v=(names.length-1-id)/names.length;
  // A low resolution canopy projects in two vertical directions and one
  // horizontal direction. The third view keeps trees solid in a flyover.
  for(let j=0;j<3;j++){
   const o=g.p.length/3;
   const a=j*Math.PI*.5+.194,dir=new V(Math.cos(a),0,Math.sin(a));
   const top=kind==='rain'?.62:kind==='willow'?.43:.74;
   for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++){
    const p=j===2
     ?new V(x*radius,top-.361*(x*x+z*z),-z*radius)
     :dir.clone().multiplyScalar(x*radius);
    if(j<2)p.y=lerp(low,high,(z+1)*.5);
    let N=j===2?new V(.425*x,1,-.425*z):dir.clone().multiplyScalar(x*.855);
    if(j<2)N.y=.49+.516*z;
    const tint=j===2?1.072:1.068+.142*z;
    g.point(p,N.normalize(),(j+.5+x*.4961)/3,v+(.5+z*.4961)/names.length,tint)
   }
   for(let cell of [0,1,3,4]){
    const k=cell+o;g.i.push(k,k+1,k+3,k+3,k+1,k+4)
   }
  }
  const mat=new T.MeshLambertMaterial({map:sheets,vertexColors:true,side:T.DoubleSide,alphaTest:.223,alphaToCoverage:true});
  mat.userData.leafCards='elm';mat.userData.sway=1;
  return {geometry:g.build(),material:mat,receiveShadow:true}
 }
 // At long range a tree can occupy less than ten pixels. Use a single
 // rounded cap facing its own sightline. Reuse the atlas of this species
 // and the original instance colours, without drawing three intersecting
 // silhouettes (or the full faceted crown) into the same handful of pixels.
 function skyline(kind){
  if(!sheets)return;
  const natural=kind==null;
  const type=kind||(tropic?'rain':'plane'),i=names.indexOf(type);
  if(i<0)return;
  const [radius,lo,hi]=size[i];
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0,0,0,1],3));
  geometry.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);
  const material=new T.ShaderMaterial({
   name:'Canopy · distant profile',fog:true,
   uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),
    portrait:{value:sheets},level:{value:new T.Vector4(natural?1.57:radius,natural?1.22:(hi-lo)*.5,natural?.12:(hi+lo)*.5,(5-i)/6)},
    daylight:{value:new T.Color()},overcast:{value:new T.Color()},solar:{value:new V()},winter:snowAmount,dark:night,ordinary:{value:natural?1:0}},
   vertexShader:`
    #include <common>
    #include <fog_pars_vertex>
    uniform vec4 level;
    uniform vec3 daylight,overcast,solar;
    uniform float dark,ordinary;
    varying vec2 st;
    varying vec3 tint;
    void main(){
     vec3 centre=instanceMatrix[3].xyz;
     float height=abs(instanceMatrix[1].y);
     centre.y+=level.z*height;
     vec3 eye=normalize(cameraPosition-centre);
     float horizontal=max(.00001,length(eye.xz));
     vec3 right=horizontal>.001?vec3(eye.z,0.,-eye.x)/horizontal:vec3(1.,0.,0.);
     vec3 up=cross(eye,right);
     float radius=level.x*sqrt(length(instanceMatrix[0].xyz)*length(instanceMatrix[2].xyz));
     float tall=length(vec2(radius*eye.y,level.y*height*horizontal));
     vec3 leaf=centre+right*(position.x*radius*1.092)+up*(position.y*tall*1.086)+eye*(position.z*radius*.282);
     vec4 mvPosition=viewMatrix*vec4(leaf,1.);
     gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
     float variation=fract(.1381*centre.x+.5273*centre.z);
     float page=abs(eye.y)>.57+.181*variation?2.:step(.5,variation);
     st=vec2((page+.5+position.x*.481)/3.,level.w+(.5+position.y*.483)/6.);
     vec3 n=normalize(vec3(0.,1.34,0.)+right*(position.x*.94)+up*(position.y*.37)+eye*.313);
     float shine=.135+.613*smoothstep(.31,1.,-dot(eye,solar));
     vec3 base=vec3(.43,.58,.94)+instanceColor*vec3(.91,1.19,.77);
     float contrast=.917+variation*.148;
     tint=base*(overcast+daylight*max(0.,dot(n,solar))+shine*(1.-.912*dark))*contrast*
          (1.017+position.y*.192+position.z*.176)*vec3(1.039,1.,1.222);
     tint*=mix(vec3(1.),vec3(.828,1.064,1.159),ordinary);
    }`,
   fragmentShader:`
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D portrait;
    uniform float winter;
    varying vec2 st;
    varying vec3 tint;
    void main(){
     vec4 col=texture2D(portrait,st);
     if(col.a<.187)discard;
     // Restore a little of the leaf colour lost to transparent texels in
     // the distant mip levels, avoiding an ink outline on the horizon.
     col.rgb*=1.+.236*(1.-col.a);
     gl_FragColor=vec4(mix(tint*col.rgb,vec3(.385,.433,.512),winter*.526),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     #include <fog_fragment>
    }`
  });
  const u=material.uniforms;
  return {geometry,material,receiveShadow:false,refresh(){
   u.daylight.value.copy(sun.color).multiplyScalar(sun.intensity/PI);
   u.overcast.value.copy(skyLight.color).lerp(skyLight.groundColor,.177).multiplyScalar(skyLight.intensity/PI);
   u.solar.value.copy(sun.position).sub(sun.target.position).normalize()
  }}
 }
 return {build,names,size,portrait,load,frame,skyline}
})();
