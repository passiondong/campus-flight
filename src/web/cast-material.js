'use strict';
// A single original cast study supplies cheek tone, freckles, lip pigment and
// stubble. The UVs live on the bind mesh; nothing is projected from the
// camera. Keep the sclera, lashes, eyebrows, teeth and inner mouth separate.
const Complexion=(()=>{
 // Eye line, nose base, mouth seam and chin in the 1536 × 1024 atlas.
 // The other four numbers are distances in mm on the fitted head.
 const chart={
  ning:[192.7,220,59,193,310,19,194,357,51,449, 47.7,9.1,24.8,122, 1.05,1.02,1.01],
  ye:  [577.5,229,58,578,317,18,579,362,52,443, 39.9,8.1,23.6,106, 1.02,.982,.95],
  jay: [965,214,60,965.5,301,19,966,350,55,447, 46.5,9.8,26.3,124, 1.17,1.035,.947],
  maya:[1349,232,64,1351,314,21,1352,366,59,454,39.5,10.8,26.2,109,.93,.883,.79],
  shen:[200,720,60,201,811,19,201,861,53,958, 49.6,9.9,24.5,120,1.047,.947,.89],
  lin: [580,736,61,581.5,833,18,581,876,54,957,41.2,8.6,22.7,105,1.102,.966,.878],
  lan: [965.5,735,62,969.5,827,21,969,873,58,956,41.5,8.8,22.1,105,1.092,1.103,1.133],
  kai: [1349,718,61,1350,808,21,1350,859,58.5,964,48.1,10.3,27.6,124,1.098,1.017,.931]
 };
 const smooth=(lo,hi,x)=>{x=clamp((x-lo)/(hi-lo),0,1);return x*x*(3-2*x)};
 let map=null;
 function bind(outfit,id){
  const [ex,ey,ep,nx,ny,nw,mx,my,mw,cy,nose,nostril,mouth,chin]=chart[id];
  const [eye,seam]=Expressions.params[id].map(a=>a*1e3);
  const face=outfit.pieces.find(([n])=>n.endsWith('-skin'))[1];
  const p=face.attributes.position;
  const origin=new V(...outfit.joints.head).add(new V(...outfit.eye));
  const attrs=new Float32Array(p.count*3),v=new V();
  const woman=FaceStudio.female(id);
  const h=ep/eye;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).sub(origin).multiplyScalar(1e3/outfit.faceScale);
   const x=v.x,y=-v.y,z=v.z,ax=Math.abs(x);
   // Keep UVs on both sides of a fade continuous across shared triangles.
   // Separate scales for the upper face, nasal bridge, philtrum and jaw.
   const tip=1-smooth(13,31,ax),end=1-smooth(24,41,ax);
   const centre=smooth(-4,24,y)*(1-smooth(nose,seam,y));
   const nasalX=lerp(h,nw/nostril,tip);
   const lipX=lerp(h,mw/mouth,end);
   const across=smooth(nose+1,seam-5,y)*(1-smooth(seam+3,chin-9,y));
   const scale=lerp(lerp(h,nasalX,centre),lipX,across);
   const u=lerp(lerp(ex,nx,smooth(0,nose,y)),mx,smooth(nose,seam,y))+x*scale;
   const lift=smooth(.25,1,ax/mouth)*(1-smooth(mouth,mouth+12,ax));
   let t;
   if(y<0)t=ey+h*y;
   else if(y<nose)t=ey+(ny-ey)*y/nose;
   else if(y<seam)t=ny+(my-ny)*(y-nose)/(seam-nose);
   else t=my+(cy-my)*(y-seam)/(chin-seam);
   // Pigment follows the mouth opening, with a lighter span at its corners.
   const labial=1-smooth(6,18,Math.abs(y-seam));
   const radius=woman?1.68:1.73;
   t=lerp(t,my+radius*(y-seam)-(woman?4.1:2.5)*lift,labial*end);
   const cheek=smooth(-32,8,z)*(1-smooth(50,69,ax))*(1-smooth(41,63,-y))*smooth(-2,10,chin-y);
   const sideburn=smooth(nose+6,seam+5,y)*(1-smooth(43,60,ax))*smooth(-22,12,z);
   // The eyes and brows have their own geometry. Exclude these islands.
   const socket=1-smooth(14,23,Math.abs(ax-eye));
   const brow=1-smooth(17,31,Math.abs(ax-eye));
   const eyeCut=smooth(-12,-7,y)*(1-smooth(woman?6.7:5.9,12,y));
   const browCut=smooth(-31,-23,y)*(1-smooth(-11,-6,y));
   const jawShadow=smooth(.0,id==='maya'?17:12,chin-y-smooth(13,62,ax)*(id==='maya'?44:24));
   const w=Math.max(cheek,sideburn)*jawShadow*(1-Math.max(socket*eyeCut,brow*browCut));
   attrs[3*i]=u/1536;attrs[3*i+1]=1-t/1024;attrs[3*i+2]=w
  }
  face.setAttribute('study',new T.BufferAttribute(attrs,3))
 }
 // Inner brow, arch and tail measured separately on the two sides.
 const arc={
  ning:[172,192,117,182,78,191,212,192,262,183,306,191,30,.47],
  ye:[557,199,504,191,465,202,601,199,653,191,690,202,27,.52],
  jay:[945,199,890,186,851,198,984,199,1037,186,1079,197,34,.45],
  maya:[1321,198,1269,185,1237,199,1376,198,1426,185,1463,200,35,.22],
  shen:[177,693,129,682,83,695,219,693,269,682,316,694,31,.51],
  lin:[557,701,501,694,457,706,604,701,655,694,698,705,25,.51],
  lan:[941,708,889,695,851,702,993,708,1044,695,1084,704,28,.4],
  kai:[1328,698,1270,686,1230,699,1370,698,1428,686,1469,699,34,.46]
 };
 function brows(id){
  const obj=Portraits.models.get(id).children.find(o=>Expressions.kind(o.material)==='brow');
  if(!obj)return;
  const g=obj.geometry,uv=g.attributes.uv,pos=g.attributes.position;
  const arr=new Float32Array(pos.count*2),q=arc[id];
  for(let j=0;j<pos.count;j++){
   const k=pos.getX(j)>0?6:0;
   const t=uv.getX(j),v=uv.getY(j);
   const u=lerp(q[k],q[k+4],t*1.04-.02);
   const mid=(q[k+2]-q[k])/(q[k+4]-q[k]);
   const w=t<mid?(1-t/mid)**1.63:((t-mid)/(1-mid))**1.44;
   const y=lerp(q[k+3],q[t<mid?k+1:k+5],w)+q[12]*(.5-v);
   arr[2*j]=u/1536;arr[2*j+1]=1-y/1024
  }
  g.setAttribute('arch',new T.BufferAttribute(arr,2));
 }
 function hairline(a,s){
  if(!map)return;
  Object.assign(s.uniforms,{studyMap:{value:map},density:{value:arc[a.fit][13]}});
  s.vertexShader='attribute vec2 arch; varying vec2 archUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\narchUV=arch;');
  s.fragmentShader='varying vec2 archUV; uniform sampler2D studyMap; uniform float density;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec3 stroke=texture2D(studyMap,archUV).rgb;
    float tint=dot(stroke,vec3(.59,.3,.11));
    float area=smoothstep(0.,.074,vMapUv.x)*(1.-smoothstep(.89,1.,vMapUv.x));
    area*=smoothstep(.0,.16,vMapUv.y)*(1.-smoothstep(.85,1.,vMapUv.y));
    float strand=(1.-smoothstep(.023*density,density*.635,tint))*area;
    vec4 brow=diffuseColor;
    float root=smoothstep(.015,.259,vMapUv.x);
    float feather=smoothstep(.053,.283,vMapUv.y)*(1.-smoothstep(.713,.929,vMapUv.y));
    float amount=mix(.38,.81,root)*mix(.47,1.,feather);
    // Soften the ends of the ribbon. Tiny gaps between hairs follow the
    // local direction of growth and fade at portrait-card distance.
    float along=vMapUv.x,vertical=vMapUv.y;
    float flow=along*113.+vertical*mix(-4.7,-21.3,smoothstep(.01,.49,along));
    float fibers=sin(6.283*flow+1.6*cos(flow*2.91)+.79*sin(along*97.));
    float textureFade=1.-smoothstep(.23,1.18,fwidth(flow));
    float strokeFade=smoothstep(.004,.091,along)*(1.-smoothstep(.818,.991,along));
    float tail=smoothstep(.616,.97,along);
    strokeFade*=1.-tail*smoothstep(.117,.463,abs(vertical-.48));
    diffuseColor.a=max(brow.a*(.324+amount*.441),strand*(.369+amount*.562))*strokeFade;
    diffuseColor.a*=1.+fibers*.083*textureFade;
    diffuseColor.rgb=mix(vec3(.031,.018,.017)+.17*stroke,brow.rgb,clamp(brow.a*.773,.07,.82));
    diffuseColor.rgb*=1.-fibers*.079*textureFade;
  `);
 }
 async function prepare(w){
  if(!CFAssets['look-study.webp'])return;
  map=await FleetArt.image('look-study.webp');
  map.name='Cast · original complexion';map.anisotropy=4;
  for(const [id,spec]of w.models){bind(spec,id);brows(id)}
 }
 function shader(a,s){
  if(!map)return;
  Object.assign(s.uniforms,{studyMap:{value:map},studyTone:{value:new V(...chart[a.fit].slice(-3))}});
  s.vertexShader='attribute vec3 study; varying vec3 atlasCoord;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\natlasCoord=study;');
  s.fragmentShader='varying vec3 atlasCoord; uniform sampler2D studyMap; uniform vec3 studyTone;\n'+s.fragmentShader
   .replace('float surfaceDetail=',`
     vec3 pigment=texture2D(studyMap,atlasCoord.xy).rgb*studyTone;
     float pigmentW=clamp(atlasCoord.z*upperHead,0.,1.);
     float colourW=.85*pigmentW;
     float identity=1.-smoothstep(.014,.039,abs(fy));
     float faceSlope=1.-smoothstep(.024,.062,fx);
     float strength=max(identity*.72,faceSlope);
     vec3 baseSkin=diffuseColor.rgb;
     vec3 grainTone=textureLod(studyMap,atlasCoord.xy,3.7).rgb*studyTone;
     vec3 baseDetail=pigment*(.02+baseSkin)/(.02+grainTone);
     vec3 surface=mix(baseDetail,pigment,.38+.62*strength);
     diffuseColor.rgb=mix(baseSkin,min(surface,vec3(.94)),colourW);
     float filterSocket=(1.-smoothstep(.012,.032,abs(fx-dimensions.x)))*(1.-smoothstep(.01,.027,abs(restPoint.y)))*smoothstep(-.004,.004,restPoint.z);
     diffuseColor.rgb*=1.+vec3(.092,.133,.171)*filterSocket;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.978,.98,.985),smoothstep(.013,.048,restPoint.y));
     float surfaceDetail=`)
   .replace('(.216+.549*fresh)','(.216+.549*fresh)*(1.-.596*pigmentW)')
   .replace('(.53+.23*expression.y)','(.53+.23*expression.y)*(1.-.654*pigmentW)');
 }
 return {prepare,shader,hairline}
})();
