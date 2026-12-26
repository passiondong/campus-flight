'use strict';
// A single original cast study supplies cheek tone, freckles, lip pigment and
// stubble. The UVs live on the bind mesh; nothing is projected from the
// camera. Keep the sclera, lashes, eyebrows, teeth and inner mouth separate.
const Complexion=(()=>{
 // Eye line, nose base, mouth seam and chin in the 1536 × 1024 atlas.
 // The other four numbers are distances in mm on the fitted head.
 const chart={
  ning:[197,210,60,200,304,19,200,353,53,441,47.7,9.1,24.8,122,1.018,0.991,0.993],
  ye:[581,221,62,583,316,17,583,362,51,439,39.9,8.1,23.6,106,1.034,0.989,0.982],
  jay:[962,203,67,963,288,22,964,346,59,453,46.5,9.8,26.3,124,1.01,0.994,0.98],
  maya:[1345,223,65,1350,311,19,1350,359,57,441,39.5,10.8,26.2,109,0.956,0.925,0.9],
  shen:[201,718,60,202,815,18.8,202,864,53,954,49.6,9.9,24.5,120,1.022,0.968,0.95],
  lin:[583,735,62,585,829,17.3,585,874,50,957,41.2,8.6,22.7,105,1.058,1.046,1.037],
  lan:[964,735,63,965,828,19.6,967,878,54,962,41.5,8.8,22.1,105,1.062,1.035,1.015],
  kai:[1350,717,65,1352,808,21,1353,860,56,967,48.1,10.3,27.6,124,1.015,0.981,0.96]
 };
 const smooth=(lo,hi,x)=>{x=clamp((x-lo)/(hi-lo),0,1);return x*x*(3-2*x)};
 let map=null;
 function fadeBeard(x,y,z,chin){
  return smooth(45,73,y)*smooth(-42,-1,z)*(1-smooth(.882,1.012,Math.hypot(x/76,y/chin)))
 }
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
   const radius=woman?1.98:1.871;
   t=lerp(t,my+radius*(y-seam)-(woman?6.1:4.4)*lift,labial*end);
   const cheek=smooth(-32,8,z)*(1-smooth(50,69,ax))*(1-smooth(41,63,-y))*smooth(-2,10,chin-y);
   const sideburn=smooth(nose+6,seam+5,y)*(1-smooth(43,60,ax))*smooth(-22,12,z);
   // The eyes and brows have their own geometry. Exclude these islands.
   const socket=1-smooth(14,23,Math.abs(ax-eye));
   const brow=1-smooth(17,31,Math.abs(ax-eye));
   const eyeCut=smooth(-12,-7,y)*(1-smooth(woman?6.7:5.9,12,y));
   const browCut=smooth(-31,-23,y)*(1-smooth(-11,-6,y));
   const jawShadow=smooth(.0,id==='maya'?17:12,chin-y-smooth(13,62,ax)*(id==='maya'?44:24));
   const whisker=id==='jay'||id==='kai';
   const beard=whisker?fadeBeard(x,y,z,chin):0;
   const w=Math.max(Math.max(cheek,sideburn)*jawShadow,beard)*(1-Math.max(socket*eyeCut,brow*browCut));
   attrs[3*i]=u/1536;attrs[3*i+1]=1-t/1024;attrs[3*i+2]=w
  }
  face.setAttribute('study',new T.BufferAttribute(attrs,3))
 }
 // Inner brow, arch and tail measured separately on the two sides.
 const arc={
  ning:[182,190,135,176,84,186,212,190,260,176,311,183,31,0.54],
  ye:[559,196,497,183,463,190,605,195,665,183,699,190,28,0.61],
  jay:[938,181,878,170,833,183,985,180,1046,169,1084,182,34,0.31],
  maya:[1324,194,1267,176,1225,181,1370,191,1420,172,1461,175,32,0.35],
  shen:[179,697,125,684,87,692,218,694,272,683,316,692,31,0.527],
  lin:[559,711,495,697,463,706,607,711,669,696,700,701,27,0.593],
  lan:[944,710,884,695,844,701,990,707,1043,693,1083,703,29,0.425],
  kai:[1324,694,1277,682,1230,691,1378,692,1430,679,1472,689,31,0.45]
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
    diffuseColor.a=max(brow.a*(.324+amount*.441),strand*(.425+amount*.611))*strokeFade;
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
  Object.assign(s.uniforms,{studyMap:{value:map},studyTone:{value:new V(...chart[a.fit].slice(-3))},chinHair:{value:a.fit==='jay'?.97:a.fit==='kai'?.668:0}});
  s.vertexShader='attribute vec3 study; varying vec3 atlasCoord;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\natlasCoord=study;');
  s.fragmentShader='varying vec3 atlasCoord; uniform sampler2D studyMap; uniform vec3 studyTone; uniform float chinHair;\n'+s.fragmentShader
   .replace('float surfaceDetail=',`
     vec3 pigment=texture2D(studyMap,atlasCoord.xy).rgb*studyTone;
     float pigmentW=clamp(atlasCoord.z*upperHead,0.,1.);
     float colourW=.966*pigmentW;
     float identity=1.-smoothstep(.014,.039,abs(fy));
     float faceSlope=1.-smoothstep(.024,.062,fx);
     float strength=max(identity*.72,faceSlope);
     vec3 baseSkin=diffuseColor.rgb;
     vec3 grainTone=textureLod(studyMap,atlasCoord.xy,3.7).rgb*studyTone;
     vec3 baseDetail=pigment*(.02+baseSkin)/(.02+grainTone);
     vec3 surface=mix(baseDetail,pigment,.67+.33*strength);
     diffuseColor.rgb=mix(baseSkin,min(surface,vec3(.94)),colourW);
     float filterSocket=(1.-smoothstep(.012,.032,abs(fx-dimensions.x)))*(1.-smoothstep(.01,.027,abs(restPoint.y)))*smoothstep(-.004,.004,restPoint.z);
     diffuseColor.rgb*=1.+vec3(.092,.133,.171)*filterSocket;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.978,.98,.985),smoothstep(.013,.048,restPoint.y));
     // The beard continues round the mandibular angle below the front UV.
     // Evaluate in the undeformed head so the same fibres follow a jaw opening.
     float cheekGuard=0.;
     if (chinHair>.01) {
       float jawD=-restPoint.y;
       float hairX=fx+.31*max(.0,-restPoint.z);
       float lobe=smoothstep(.061,.081,fx)*(1.-smoothstep(-.021,.005,restPoint.z));
       float sideLine=smoothstep(.025,.073,hairX)*(1.-lobe);
       float cheekEdge=dimensions.y+.016-.047*sideLine;
       cheekEdge-=.042*smoothstep(.061,.081,hairX)*smoothstep(-.046,-.037,restPoint.z);
       float throat=(1.-smoothstep(.107,.145,jawD))*smoothstep(-.067,-.032,restPoint.z);
       float guard=1.-smoothstep(.068,.079,fx);
       float rimZone=smoothstep(.026,.049,fx)*(1.-smoothstep(-.07,-.007,restPoint.z));
       float line=mix(cheekEdge,cheekEdge+.009,rimZone);
       vec2 tuft=vec2(restPoint.x+sign(restPoint.x)*(.054-restPoint.z)*.54+.22*jawD,jawD-.47*restPoint.z);
       vec3 noise=texture2D(grainMap,tuft*vec2(5.27,2.13)).rgb;
       float clumps=texture2D(grainMap,tuft*.85).g-.5;
       float cover=smoothstep(-.003,.007,jawD-line+.005*clumps+.0021*(noise.x-.5));
       float atLip=smoothstep(.012,.033,fx);
       float around=smoothstep(.011-.012*atLip,.028-.015*atLip,jawD-dimensions.y);
       float gap=smoothstep(.022,.038,fx);
       float full=max(around,gap);
       float mask=throat*guard*full*cover*upperHead;
       float central=1.-smoothstep(.004,.016,abs(fy));
       mask*=1.-central*(1.-smoothstep(.023,.032,fx));
       float whisker=clamp(.74+.56*noise.b+.294*clumps,.39,1.36);
       float baseL=dot(diffuseColor.rgb,vec3(.25,.62,.13));
       vec3 strand=vec3(.0094,.0067,.0058)*whisker+vec3(.0086,.0061,.004)*noise.r;
       vec3 whiskers=min(diffuseColor.rgb*(1.-.43*chinHair),strand*1.36);
       vec3 fleck=vec3(.013,.009,.007)*pow(noise.g,9.);
       float shadow=clamp(mask*(chinHair+.33*clumps+.21*(noise.z-.5)),.0,.974);
       diffuseColor.rgb=mix(diffuseColor.rgb,whiskers+fleck,shadow);
       cheekGuard=shadow*.73;
     }
     float surfaceDetail=`)
   .replace('float glint=pow(halfLambert,32.);','float glint=pow(halfLambert,32.)*(1.-cheekGuard);')
   .replace('(.216+.549*fresh)','(.216+.549*fresh)*(1.-.886*pigmentW)')
   .replace('(.53+.23*expression.y)','(.53+.23*expression.y)*(1.-.77*pigmentW)');
 }
 return {prepare,shader,hairline}
})();
