'use strict';
// One compact mesh per region, in local metric coordinates. The foreground remains
// on the walkable map. Mountains outside it translate with the actual eye,
// including on the opposite side of the campus and in the mirror camera.
const Hinterland=(()=>{
 const enabled=new URLSearchParams(location.search).get('relief')!=='0';
 const vert=`${RegionalDepth}
  varying vec3 rock;
  varying vec2 uvSlope;
  uniform vec4 area;
  void main(){
   vec4 eye=modelViewMatrix*vec4(position,1.);
   float r=length(eye.xyz);
   gl_Position=regionalClip(position,eye.xyz,r);
   rock=position;
   uvSlope=(position.xz-area.xy)/area.zw;
  }`;
 // The same road tint, vegetation grain and colour grading run on both
 // sides of the boundary. The playable terrain keeps its local texture
 // until the narrow outer band, including in mirrors and camera mode.
 const landscape=`
  float noiseCell(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
  }
  float cover(vec2 p){
   vec2 q=floor(p),u=fract(p);
   u=u*u*(3.-2.*u);
   return mix(mix(noiseCell(q),noiseCell(q+vec2(1.,0.)),u.x),
              mix(noiseCell(q+vec2(0.,1.)),noiseCell(q+1.),u.x),u.y);
  }

  uniform sampler2D coast,localMap,roadMask;
  uniform vec4 crop;
  uniform float ring,extent;
  vec3 sitePalette(vec2 xz,float edge,out vec2 road){
   float hi=max(abs(xz.x),abs(xz.y));
   vec2 coord=(xz-crop.xy)/crop.zw;
   vec2 limit=abs(coord-.5);
   float outside=smoothstep(.44,.5,max(limit.x,limit.y));
   vec3 albedo=texture2D(coast,coord).rgb*vec3(.666,.773,.682);
   albedo=mix(albedo,vec3(.109,.162,.093),outside);
   vec3 localColor=texture2D(localMap,.5+xz*vec2(1.,-1.)/5800.).rgb;
   float nearMap=1.-smoothstep(-121.,327.,edge);
   albedo=mix(albedo,localColor*vec3(.312,.381,.241)+vec3(.057,.091,.024),nearMap*.717);
   vec3 lines=texture2D(roadMask,.5+xz/(2.*extent)).rgb;
   float fading=1.-smoothstep(.9*extent,extent,hi);
   road=clamp(vec2(.42*lines.r+.58*lines.g,lines.b),0.,1.)*fading;
   // Use a fainter local weave on grass. Suppress the pattern on open water.
   float leaf=smoothstep(.001,.052,min(albedo.g-albedo.r,albedo.g-albedo.b));
   float ripples=cover(xz*.157)+.74*cover(xz*.049+.267);
   float shrubs=.117+leaf*.436;
   albedo*=1.+(ripples-.87)*shrubs;
   albedo=mix(albedo,mix(vec3(.103,.115,.119),vec3(.283,.278,.266),leaf),smoothstep(.025,.836,road.x)*.757);
   return albedo*clamp(1.-.814*road.y,.42,1.);
  }`;
 const frag=aerialTransmittance+`
  varying vec3 rock;
  varying vec2 uvSlope;
  uniform sampler2D relief;
  uniform float fog;
  uniform vec3 lightDir,horizon;
  uniform float snow,rain,dusk,dark;
  ${landscape}
  void main(){
   vec3 delta=rock-cameraPosition;
   float r=length(delta);
   float edge=max(abs(rock.x),abs(rock.z))-ring;
   if(edge< -80.)discard;
   float warm=dusk*(1.-dark);
   vec2 road;
   vec3 albedo=sitePalette(rock.xz,edge,road);
   float ND=albedo.g-albedo.r;
   float water=smoothstep(.0,.055,albedo.b-albedo.r);
   float mask=(1.-smoothstep(.013,.067,ND))*(1.-water);
   #ifdef STRAIT
   // Fine highlights across the strait stay in the static landscape pass.
   vec3 along=normalize(delta);
   float side=1.-max(.0,-along.y);
   float seaGlint=cover(rock.xz*vec2(.021,.092)+cover(rock.xz*.004));
   float streak=pow(max(0.,dot(normalize(vec3(along.x,-along.y,along.z)),lightDir)),8.);
   vec3 teal=mix(vec3(.039,.141,.179),vec3(.089,.262,.289),seaGlint*.6);
   teal+=vec3(.085,.121,.141)*side*side*.641+streak*(.14+.803*seaGlint);
   albedo=mix(albedo,teal,water*.771);
   #endif
   vec3 base=mix(albedo,vec3(.621,.715,.789),snow*(.683-.329*water));
   base*=mix(vec3(1.082,1.1,1.016),vec3(1.18,.722,.512),warm)*(1.-.34*rain);
   vec3 town=vec3(.003,.008,.022)+albedo*vec3(.046,.081,.128);
   float row=cover(rock.xz*.092);
   float street=road.x*(.149+.461*row)+mask*smoothstep(.54,.924,row)*(.31+.69*smoothstep(.176,.4,albedo.r));
   town+=mix(vec3(1.,.39,.066),vec3(.26,.46,.81),smoothstep(.59,.81,cover(rock.xz*.009)))
     *street*(1.-smoothstep(4100.,14600.,r));
   vec3 outLight=mix(base,town,dark);
   float shadow=0.;
   #ifdef QINLING
   float ridge=smoothstep(31.,134.,rock.y)*smoothstep(.0,.06,uvSlope.y);
   if(ridge>.001){
   vec3 surface=texture2D(relief,uvSlope).rgb;
   vec2 slope=(surface.rg-.5)*1.74;
   vec3 n=vec3(slope.x,sqrt(max(.036,1.-dot(slope,slope))),slope.y);
   float open=clamp(surface.b*1.38-.16,.16,1.);
   vec2 land=rock.xz+rock.y*vec2(.53,.49);
   float grain=cover(land*.033)*.44+.56*cover(land*.127);
   float canopy=(grain-.5)*(1.-smoothstep(4300.,12700.,r));
   float field=cover(land*.0091);
   float sun=max(0.,dot(n,lightDir));
   float t=clamp(.51+.24*field+.45*canopy-.4*slope.y,0.,1.);
   vec3 bark=mix(vec3(.013,.044,.037),vec3(.109,.196,.077),t);
   vec3 stone=mix(bark,vec3(.161,.167,.13),(1.-smoothstep(.392,.702,n.y))*.68);
   float frost=snow*clamp(.227+smoothstep(15.,1030.,rock.y)*.68+.21*canopy+.1*field,0.,1.);
   stone=mix(stone,vec3(.62,.73,.86),frost*clamp(n.y*1.17-.06,0.,1.));
   vec3 skylight=mix(vec3(.214,.325,.43),vec3(.221,.216,.366),warm);
   vec3 gleam=mix(vec3(1.31,1.24,1.02),vec3(1.99,1.06,.522),warm);
   float spot=smoothstep(.047,.82,open)*(.925+.22*field);
   vec3 lit=stone*(skylight*(.365+.685*open)+sun*gleam*spot*(1.-.71*rain));
   lit*=clamp(.925+canopy*.602,.56,1.23);
   lit=mix(lit,vec3(.002,.004,.01)+lit*vec3(.051,.069,.121),dark);
   shadow=.025*(1.-open)*ridge;
   outLight=mix(outLight,lit,ridge);
   }
   #endif
   // The first band continues the scene fog at the edge. Recover contrast
   // gradually at altitude, using a second, bluer layer for distant ridges.
   vec3 air=mix(vec3(.137,.264,.404),vec3(.583,.342,.289),warm);
   air=mix(air,horizon,.22+.59*max(snow,rain));
   air=mix(air,vec3(.012,.021,.049),dark);
   float low=1.-smoothstep(15.,122.,rock.y);
   float band=smoothstep(.0,1053.,edge);
   float haze=1.-exp(-max(0.,r-525.)*(.000070+.000218*rain+.000107*snow+.000034*warm));
   haze=clamp(haze+shadow+.09*low,0.,.972);
   float eyeDepth=max(0.,-(viewMatrix*vec4(delta,0.)).z);
   float mist=1.-campusAir(eyeDepth,fog);
   float join=(1.-band)*(.5+.5*low);
   float farFade=smoothstep(7800.,16200.,r)*(1.-smoothstep(64.,232.,rock.y));
   #ifdef QINLING
   // Qinling rises from a plain up to 14 km away. The old lowland
   // cutoff turned the foothills white, especially from the Xidian clock.
   // Keep valley haze with the mountains, fading to sky near the side edges.
   float border=smoothstep(.742,1.,abs(uvSlope.x*2.-1.));
   float plain=smoothstep(-.235,.147,uvSlope.y);
   farFade=mix(farFade,border*.79,plain);
   #endif
   vec3 result=mix(outLight,air,haze*(1.-join));
   result=mix(result,horizon,farFade);
   gl_FragColor=vec4(result,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   // The scene's standard fog is applied after the display transform.
   vec3 mistColor=linearToOutputTexel(vec4(horizon,1.)).rgb;
   gl_FragColor.rgb=mix(gl_FragColor.rgb,mistColor,mist*join);
  }`;
 const sources=new Map();
 async function decode(raw){
  if(!raw)return null;
  const img=new Image();
  img.src='data:image/webp;base64,'+raw;
  await img.decode();return img
 }
 async function decodeRegion(data){
  const [ground,slope]=await Promise.all([decode(data.ground),decode(data.slope)]);
  const binary=Uint8Array.from(atob(data.geometry),x=>x.charCodeAt(0));
  return {ground,slope,pos:new Int16Array(binary.buffer,0,data.count*3),idx:new Uint16Array(binary.buffer,data.count*6)}
 }
 function layer(img,name,colour=false){
  if(!img)return null;
  const t=new T.Texture(img);
  t.name=name;t.flipY=false;t.anisotropy=colour?8:2;
  if(colour)t.colorSpace=T.SRGBColorSpace;
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return t
 }
 // The far depth remap preserves the four side planes. Group triangles by
 // centre bearing, testing their FULL extent in five radial bands. At the
 // shore or in a reflection even a very wide triangle can span the eye.
 // A wrapped index buffer draws the shortest enclosing arc in one submission.
 function sectors(mesh,positions,idx,ring){
  const N=36,B=5,buckets=Array.from({length:N},()=>[]);
  const cells=Array.from({length:N*B},()=>new T.Box3());
  const p=new V();
  const step=(ring-80);
  for(let i=0;i<idx.length;i+=3){
   let x=0,z=0,local=true;
   for(let j=i;j<i+3;j++){
    p.fromArray(positions,idx[j]*3);
    x+=p.x;z+=p.z;
    if(Math.abs(p.x)>=step||Math.abs(p.z)>=step)local=false
   }
   if(local)continue;
   const a=Math.floor((Math.atan2(z,x)+PI)*(N/(2*PI)))%N;
   const r2=(x*x+z*z)/9;
   const b=r2<1800**2?0:r2<3300**2?1:r2<6400**2?2:r2<11200**2?3:4;
   for(let j=i;j<i+3;j++){
    buckets[a].push(idx[j]);cells[a*B+b].expandByPoint(p.fromArray(positions,idx[j]*3))
   }
  }
  const offsets=new Int32Array(2*N+1);
  for(let i=0;i<2*N;i++)offsets[i+1]=offsets[i]+buckets[i%N].length;
  const packed=new Uint16Array(offsets[2*N]);
  for(let i=0;i<2*N;i++)packed.set(buckets[i%N],offsets[i]);
  const geo=mesh.geometry;
  geo.setIndex(new T.BufferAttribute(packed,1));geo.setDrawRange(0,offsets[N]);
  const fr=new T.Frustum(),M=new T.Matrix4(),seen=new Uint8Array(N);
  function intersects(box){
   if(box.isEmpty())return false;
   const {min:l,max:h}=box;
   for(let i=0;i<4;i++){
    const plane=fr.planes[i],n=plane.normal;
    if(n.x*(n.x<0?l.x:h.x)+n.y*(n.y<0?l.y:h.y)+n.z*(n.z<0?l.z:h.z)+plane.constant< -3)return false
   }
   return true
  }
  mesh.onBeforeRender=(gl,sc,cam)=>{
   fr.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(mesh.matrixWorld));
   for(let i=0;i<N;i++){
    seen[i]=0;
    for(let j=0;j<B;j++)if(intersects(cells[i*B+j])){seen[i]=1;break}
   }
   let gap=0,start=0;
   for(let a=0,b=0;b<2*N;b++){
    if(seen[b%N])a=b+1;
    else if(b-a<N&&offsets[b+1]-offsets[a]>gap){
     start=(b+1)%N;gap=offsets[b+1]-offsets[a]
    }
   }
   geo.setDrawRange(offsets[start],offsets[N]-gap)
  }
 }
 async function attach(skirt){
  const id=D.k==='nwpu'||D.k==='xdu'?'xian':D.k==='seu'?'nanjing':'singapore';
  const data=window.RegionData?.[id];
  active=null;
  if(!enabled||!data)return;
  let source=sources.get(id);
  const strip=data.streets[D.k];
  const loaded=decode(strip[1]).catch(()=>null);
  if(!source){
   try{source=await decodeRegion(data)}catch{return}
   sources.set(id,source)
  }
  const mask=layer(await loaded,"Overture · roads and contact");
  if(!mask)return;
  mask.anisotropy=4;
  const [lon,lat]=data.origin,[mx,my]=data.metres;
  const ox=(D.lon-lon)*mx,oz=(lat-D.lat)*my;
  const bounds=([x,z,x1,z1])=>new T.Vector4(x-ox,z-oz,x1-x,z1-z);
  const vertices=new Float32Array(source.pos.length);
  for(let i=0;i<vertices.length;i+=3){
   const u=vertices[i]=source.pos[i]-ox,v=vertices[i+2]=source.pos[i+2]-oz;
   let y=source.pos[i+1]-D.base;
   const edge=Math.max(Math.abs(u),Math.abs(v))-D.r;
   if(edge<385)y=lerp(height(u,v)-3.65,y,T.MathUtils.smoothstep(edge,0,385));
   vertices[i+1]=y
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(vertices,3));
  const ground=layer(source.ground,'ESA WorldCover · land and water',true);
  const tex=layer(source.slope,'Qinling · slope and sky visibility');
  const day=sky.material.uniforms;
  const m=new T.ShaderMaterial({
   defines:tex?{QINLING:1}:id==='singapore'?{STRAIT:1}:{},
   uniforms:{
    coast:{value:ground},crop:{value:bounds(data.region)},localMap:{value:skirt.material.map},
    roadMask:{value:mask},extent:{value:strip[0]},
    ring:{value:D.r},fog:{get value(){return scene.fog.density}},
    relief:{value:tex},area:{value:bounds(data.bounds)},
    lightDir:day.lightDir,horizon:day.horizon,snow:snowAmount,rain:rainAmount,
    dusk:{get value(){return +(lights==='gold')}},dark:day.nightness
   },vertexShader:vert,fragmentShader:frag,side:T.FrontSide
  });
  // Register maps with destroyWorld's texture retirement path.
  active=m.uniforms;
  m.reliefData=tex;m.groundData=ground;m.roadData=mask;
  const mesh=new T.Mesh(geo,m);
  sectors(mesh,vertices,source.idx,D.r);
  mesh.frustumCulled=false;mesh.renderOrder=938;
  mesh.name='Terrarium · '+id;
  mesh.userData.transient=true;
  skirt.visible=false;
  world.add(mesh);world.userData.region=id;
  District.attach(data,m.uniforms);PasirPanjang.build(m.uniforms)
 }
 let active=null;
 function border(shader){
  if(!active)return;
  for(const k of ['coast','localMap','roadMask','crop','ring','extent','snow','rain','dusk','dark'])shader.uniforms[k]=active[k];
  const declarations=landscape+'\nuniform float snow,rain,dusk,dark;\n';
  shader.fragmentShader=declarations+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float margin=max(abs(vPlace.x),abs(vPlace.z))-ring;
    if(margin> -242.){
     vec2 road;
     vec3 paint=sitePalette(vPlace.xz,margin,road);
     float wet=smoothstep(.0,.055,paint.b-paint.r);
     vec3 borderColor=mix(paint,vec3(.621,.715,.789),snow*(.683-.329*wet));
     borderColor*=mix(vec3(1.082,1.1,1.016),vec3(1.18,.722,.512),dusk)*(1.-.34*rain);
     vec3 town=vec3(.003,.008,.022)+paint*vec3(.046,.081,.128);
     town+=vec3(.287,.147,.044)*road.x;
     borderColor=mix(borderColor,town,dark);
     outgoingLight=mix(outgoingLight,borderColor,smoothstep(-242.,-4.,margin));
    }
    #include <opaque_fragment>
  `)
 }
 let density=null;
 function weather(){
  density=scene.fog.density;adjust()
 }
 function adjust(){
  if(!world?.userData.region||density===null)return;
  const flying=T.MathUtils.smoothstep(camera.position.y,14,183);
  const wet=Math.max(rainAmount.value,snowAmount.value);
  scene.fog.density=density*(.895+.105*wet-flying*(.496-.202*wet))
 }
 return {attach,weather,adjust,border}
})();
