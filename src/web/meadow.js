'use strict';
// The small grass and flower geometry is generated in a moving square.
// Seed and ground height are fixed to world coordinates, so the plants stay
// put when the viewer turns. No per-frame CPU readback from the 4K map.
let meadow=null;
function makeMeadow(){
 meadow=null;
 if(!renderer.capabilities.isWebGL2||renderer.capabilities.maxVertexTextures<2)return;
 const mask=canvas(2048);
 mask.drawImage(groundTex.image,0,0,2048,2048);
 mask.translate(1024,1024);mask.scale(1024/D.r,1024/D.r);
 for(const [type,p] of D.areas){
  if(['pitch','track','water','pool','parking','square'].includes(type))poly(mask,p,'#000','#000',.7)
 }
 for(const b of D.b)poly(mask,b.p,'#000','#000',2.06);
 for(const [t,w,p] of D.roads)road(mask,p,w+1.1,'#000');
 const map=new T.CanvasTexture(mask.canvas);
 map.flipY=false;map.minFilter=map.magFilter=T.LinearFilter;map.generateMipmaps=false;
 const heights=new Float32Array(D.ht.length);
 for(let i=0;i<heights.length;i++)heights[i]=D.ht[i]*.1;
 const dem=new T.DataTexture(heights,D.g,D.g,T.RedFormat,T.FloatType);
 dem.magFilter=dem.minFilter=T.NearestFilter;dem.needsUpdate=true;
 const g=new T.InstancedBufferGeometry(),pts=[],colors=[];
 for(let i=0;i<9;i++){
  const a=i*2.39996,t=i/9,L=.14+.058*Math.sin(i*1.53+.32);
  const x=Math.sin(a)*.21*t,z=Math.cos(a)*.21*t,w=.012+.007*Math.cos(i*5);
  const w1=w*Math.cos(a),w2=-w*Math.sin(a);
  pts.push(x+w1,-.03,z+w2, x-w1,-.03,z-w2, x+Math.sin(a)*.078,L,z+Math.cos(a)*.078);
  const color=new T.Color(tropic?(i%2?0x5c963f:0x78a947):(i%3?0x7aac52:0x9fbf61));
  for(let k of [.56,.62,1.32])colors.push(k*color.r,k*color.g,k*color.b)
 }
 const attr=(name,arr,n=3)=>g.setAttribute(name,new T.Float32BufferAttribute(arr,n));
 attr('position',pts);attr('color',colors);
 const normals=pts.map((_,i)=>i%3===1?1:0);attr('normal',normals);
 const idx=[];
 // Compact offsets are shared by successive frames. Their order exposes
 // smaller rings first so the standard preset can submit fewer instances.
 for(let r=0;r<=110;r++)for(let i=-r;i<=r;i++){
  idx.push(i,-r);
  if(r)idx.push(i,r);
  if(Math.abs(i)<r)idx.push(-r,i,r,i)
 }
 const origin=new T.InstancedBufferAttribute(new Int16Array(idx),2);
 g.setAttribute('cell',origin);g.instanceCount=origin.count;
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 mat.fieldMap=map;mat.elevations=dem;
 const field={positions:origin,extent:{value:36},focus:{value:new T.Vector2()},length:D.g};
 const helpers=`
 attribute vec2 cell;
 uniform vec2 anchor;
 uniform float span,limit,gridSize,grassTime,showers;
 uniform sampler2D fieldMap,altitudes;
 vec3 hashGrass(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  a+=dot(a,a.yxz+19.19);
  return fract((a.xxy+a.yzz)*a.zyx);
 }
 float sampleElevation(vec2 uv){
  vec2 xy=clamp(uv,vec2(.000001),vec2(.999999))*(gridSize-1.);
  vec2 f=fract(xy),ij=floor(xy);
  bool back=f.x+f.y>1.;
  vec2 a=back?1.-f:f;
  vec2 delta=back?vec2(-1.):vec2(1.);
  vec2 centre=(ij+(back?vec2(1.5):vec2(.5)))/gridSize;
  float u=texture2D(altitudes,centre).r;
  float v=texture2D(altitudes,centre+vec2(delta.x/gridSize,0.)).r;
  float w=texture2D(altitudes,centre+vec2(0.,delta.y/gridSize)).r;
  return u*(1.-a.x-a.y)+v*a.x+w*a.y;
 }
 `;
 const blades=`
 vec2 code=anchor+cell;
 vec3 phaseG=hashGrass(code);
 vec2 root=(code+phaseG.xy*.89)*.39;
 vec2 tex=root/(span*2.)+.5;
 vec3 col=texture2D(fieldMap,tex).rgb;
 float pigment=min(col.g-col.r,col.g-col.b);
 float size=smoothstep(.036,.089,pigment)*smoothstep(.26,.51,col.g);
 float phi=phaseG.z*6.283;
 mat2 rot=mat2(cos(phi),sin(phi),-sin(phi),cos(phi));
 vec2 point=root+rot*position.xz;
 float floorH=sampleElevation(point/(span*2.)+.5);
 float dist=distance(cameraPosition,vec3(root.x,floorH,root.y));
 float fade=1.-smoothstep(limit*.48,limit,dist);
 float variation=.77+.12*sin(root.x*.53+root.y*.47)+.12*cos(root.y*.66)+.57*phaseG.y;
 float blade=position.y*variation*size*fade;
 float breeze=sin(grassTime*2.3+root.x*.61+root.y*.43)*.24+.11*cos(4.69*grassTime+.9*root.y+phi*.5);
 vec3 transformed=vec3(point.x+blade*breeze,floorH+blade-.013,point.y+blade*breeze*.35);
 vColor*=mix(vec3(1.),vec3(.65,.88,.79),showers)*(.76+phaseG.x*.34);
 `;
 function shader(m,mode,extra=''){
  m.customProgramCacheKey=()=>mode;
  m.onBeforeCompile=program=>{
   Object.assign(program.uniforms,{fieldMap:{value:map},altitudes:{value:dem},limit:field.extent,anchor:field.focus,
    span:{value:D.r},gridSize:{value:D.g},grassTime:phase,showers:rainAmount});
   program.vertexShader=helpers+program.vertexShader.replace('#include <begin_vertex>',blades+extra)
  }
 }
 shader(mat,'meadow');
 const grass=mesh(g,mat,false,true);grass.frustumCulled=false;
 grass.name='Grass • local detail';grass.userData.transient=true;
 const flowerGeo=new T.InstancedBufferGeometry(),buds=[],petals=[],stem=[.095,.27,.064];
 function tri(a,b,c,col){
  buds.push(...a,...b,...c);
  for(let i=0;i<3;i++)petals.push(...col)
 }
 tri([-.012,-.021,0],[.012,-.021,0],[.004,.235,0],stem);
 tri([0,-.021,-.01],[0,-.021,.01],[0,.235,.004],stem);
 for(let j=0;j<6;j++){
  let a=tau*j/6,c=Math.cos(a),s=Math.sin(a);
  tri([0,.226,0],[.043*c-.014*s,.241,.043*s+.014*c],[.043*c+.014*s,.241,.043*s-.014*c],[1,.91,.69])
 }
 tri([-.013,.241,-.013],[.018,.241,-.01],[0,.241,.018],[1,.49,.03]);
 flowerGeo.setAttribute('position',new T.Float32BufferAttribute(buds,3));
 flowerGeo.setAttribute('normal',new T.Float32BufferAttribute(buds.map((_,i)=>i%3===1?1:0),3));
 flowerGeo.setAttribute('color',new T.Float32BufferAttribute(petals,3));
 flowerGeo.setAttribute('cell',origin);
 const flowersM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 shader(flowersM,'meadowFlowers',`
   if(phaseG.z<.81||dist>limit*.62||sin(root.x*.41+.53*root.y)+cos(root.y*.62)<.72)transformed.y-=.69;
   if(color.g>.8&&phaseG.y<.36)vColor*=vec3(1.,.4,.58);
 `);
 const flower=mesh(flowerGeo,flowersM,false,true);
 flower.name='Wildflowers • local detail';flower.frustumCulled=false;flower.userData.transient=true;
 meadow={...field,grass,flower};
 grass.visible=flower.visible=false
}
function updateMeadow(){
 if(!meadow)return;
 const p=camera.position,{focus,extent,grass,flower}=meadow;
 const full=quality===2;
 const visible=quality>0&&!snowAmount.value&&p.y-height(p.x,p.z)<(full?39:25);
 grass.visible=flower.visible=visible;
 if(!visible)return;
 focus.value.set(Math.floor(p.x/.39),Math.floor(p.z/.39));
 extent.value=full?41:25;
 grass.geometry.instanceCount=(full?221:135)**2;
 flower.geometry.instanceCount=(full?137:95)**2
}
