'use strict';
// Ground cover is rooted in a regular world lattice. Cull empty cells from a
// small CPU occupancy map before submitting blades and flowers. Positions and
// colours stay stable when turning around or changing quality in motion.
let meadow=null;
function lawnMask(){
 const n=2048,m=canvas(n);
 m.drawImage(groundTex.image,0,0,n,n);
 m.translate(n/2,n/2);m.scale(n*.5/D.r,n*.5/D.r);
 for(const [type,p] of D.areas)if(['pitch','track','water','pool','parking','square'].includes(type))poly(m,p,'#000','#000',.72);
 for(const b of D.b)poly(m,b.p,'#000','#000',2.12);
 for(const [,w,p] of D.roads)road(m,p,w+1.14,'#000');
 m.fillStyle='#000';
 if(D.k==='ntu'){
  m.save();m.translate(111.68,519.26);m.rotate(-.683);
  m.fillRect(-57,22.35,116.6,7.77);m.fillRect(-18,9,36,39);m.fillRect(-58,46.1,118,9.5);
  m.fillRect(-54,61,108,12.4);m.restore()
 }
 if(D.k==='nus'){
  m.save();m.translate(-210.1,-388.9);m.rotate(.315);m.fillRect(-39.4,22.4,27.684,22.138);m.restore();
  m.save();m.translate(-376.5,-65.7);m.rotate(.345);
  m.fillRect(-32,15,48,11);m.fillRect(-17.65,24,11.3,11);m.fillRect(-15.81,32.5,7.62,22);
  m.restore();
  m.save();m.translate(-76,-51.2);m.rotate(-.437);
  m.fillRect(-19.8,-45,17,14);m.fillRect(-14,-66,5.3,24);m.restore()
 }
 for(let [a,b,angle,x,z,w,d] of stoneAprons){
  m.save();m.translate(a,b);m.rotate(angle);
  m.fillRect(x-w/2-.76,z-d/2-.76,w+1.52,d+1.52);m.restore()
 }
 const raw=m.getImageData(0,0,n,n).data,ok=new Uint8Array(n*n);
 for(let i=0,j=0;i<raw.length;i+=4,j++){
  const green=raw[i+1],f=green-Math.max(raw[i],raw[i+2]);
  if(f>9&&green>68)ok[j]=Math.min(255,(f-9)*16,(green-68)*5)
 }
 return {n,ok,s:n*.5/D.r}
}
function tuftMap(){
 let state=734675;
 const r=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)>>>7)/33554432;
 const c=canvas(1024,256);
 for(let j=0;j<4;j++){
  c.save();c.translate(j*256,0);c.beginPath();c.rect(3,3,250,252);c.clip();
  for(let k=0;k<49;k++){
   const x=r()*224+13,y=256-r()*4,w=.523+1.727*r();
   const h=(.34+.64*r())*(1.-.52*Math.abs(x-128)/128)*239;
   const lay=(r()-.46)*134+(x-128)*.188;
   const alpha=.61+.39*r(),tone=198+Math.floor(r()*57);
   c.fillStyle='rgba('+[tone,tone,tone,alpha].join(',')+')';
   c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x+lay*.119-w*.28,y-h*.81,x+lay,y-h);
   c.quadraticCurveTo(x+lay*.22+w,y-h*.76,x+w,y);c.fill()
  }
  c.restore()
 }
 const map=texture(c);map.anisotropy=2;map.name='Lawn · bent grass';return map
}
function makeMeadow(){
 meadow=null;
 if(!renderer.capabilities.isWebGL2)return;
 const field=meadow={...lawnMask(),extent:{value:21.5},wake:{value:new T.Vector4(0,0,.1,0)},motion:{value:new T.Vector4(1,0,0,0)},forward:new V(),last:null};
 function parts(name,pos,col,uv,capacity,flowers,fine=false){
  const g=new T.InstancedBufferGeometry();
  const vectors=pos.map((v,i)=>i%3===1?1:0);
  const attr=(n,a,l)=>g.setAttribute(n,new T.Float32BufferAttribute(a,l));
  attr('position',pos,3);attr('normal',vectors,3);attr('color',col,3);
  if(uv)attr('uv',uv,2);
  for(let id of ['rootAt','growth']){
   const row=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4);
   row.setUsage(T.DynamicDrawUsage);g.setAttribute(id,row)
  }
  g.instanceCount=0;
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  m.name=name;
  if(!flowers){m.map=tuftMap();m.alphaTest=.276;m.alphaToCoverage=!!renderer.getContext().getContextAttributes()?.antialias}
  m.customProgramCacheKey=()=>fine?'fine-lawn06':flowers?'herbs05':'clipped-lawn06';
  m.onBeforeCompile=pg=>{
   Object.assign(pg.uniforms,{sunTime:phase,showers:rainAmount,lawnRange:field.extent,lawnWake:field.wake,lawnMotion:field.motion},ContactLight.vegetation);
   pg.vertexShader='attribute vec4 rootAt,growth;uniform float sunTime,showers,lawnRange,castLawn;uniform vec4 lawnWake,lawnMotion;uniform sampler2D castLawnMap;uniform mat4 castLawnSpace;\n'+pg.vertexShader
    .replace('#include <begin_vertex>',`
     float a=rootAt.w;
     vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz;
     float d=distance(rootAt.xyz,cameraPosition);
     float fade=1.-smoothstep(lawnRange*.19,lawnRange*.863,d);
     float blade=max(position.y,0.)*growth.z*fade+min(position.y,0.);
     vec3 transformed=rootAt.xyz+vec3(p.x,dot(p,growth.xy)+blade-.007,p.y);
     float stream=sin(sunTime*2.+rootAt.x*.61+rootAt.z*.43);
     transformed.xz+=blade*vec2(stream*.19+.064*cos(3.129*sunTime+rootAt.z+a),stream*.064);
     vec2 axis=lawnMotion.xy;
     vec2 gap=rootAt.xz+p-lawnWake.xy;
     gap-=lawnMotion.z*dot(gap,vec2(-axis.y,axis.x))*vec2(-axis.y,axis.x);
     float gust=1.-smoothstep(lawnWake.z*.19,max(.01,lawnWake.z),length(gap));
     float jet=lawnMotion.w;
     float lean=lawnWake.w*gust*mix(1.,.871+.12*sin(13.*sunTime-length(gap)*4.+a),jet);
     vec2 direct=gap*inversesqrt(dot(gap,gap)+.005);
     direct+=vec2(-direct.y,direct.x)*(.52*jet);
     transformed.xz+=direct*blade*lean;
     transformed.y-=lean*max(.0,blade)*.652;
     vColor.rgb*=growth.w*mix(vec3(1.),vec3(.73,.79,.706),showers)*(1.-.191*lean);
     vec2 castUV=(castLawnSpace*vec4(transformed,1.)).xy;
     float pad=max(abs(castUV.x),abs(castUV.y));
     float imprint=castLawn*texture2D(castLawnMap,.5+.5*castUV).r*(1.-smoothstep(.68,.99,pad));
     vColor.rgb*=1.-vec3(.995,.936,.811)*imprint;
    `);
   if(fine){
    pg.vertexShader=pg.vertexShader.replace('lawnRange*.19,lawnRange*.863,d','3.,9.,d');
    pg.fragmentShader=pg.fragmentShader.replace('#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\nnormal*=faceDirection;')
   }
   if(!flowers){
    pg.vertexShader=pg.vertexShader.replace('#include <uv_vertex>',`
     #include <uv_vertex>
     vMapUv.x=fract(vMapUv.x+.25*floor(rootAt.w*1.56));
    `);
    pg.fragmentShader=pg.fragmentShader.replace('#include <map_fragment>',
     `
     // A small negative bias retains the gaps between blades as the
     // tuft shrinks. Taper the ends before the silhouette is cut.
     float opacityBlade=texture2D(map,vMapUv,-.517).a;
     float border=abs(fract(vMapUv.x*4.)-.5);
     diffuseColor.a*=opacityBlade*(1.-smoothstep(.32,.506,border));
     `).replace('#include <normal_fragment_begin>',`
     #include <normal_fragment_begin>
     normal*=faceDirection;
    `).replace('#include <opaque_fragment>',`
     outgoingLight+=diffuseColor.rgb*.069;
     #include <opaque_fragment>`)
   }
  };
  const o=mesh(g,m,false,true);o.name=name;o.userData.transient=true;o.frustumCulled=false;o.visible=false;
  return o
 }
 const pos=[],rgb=[],uv=[];
 for(let i=0;i<3;i++){
  const a=i*2.393,v=Math.sin(a),u=Math.cos(a),x=.063*v,z=-.063*u,w=.252;
  const base=new T.Color(tropic?[0x689743,0x80a447,0x789948][i]:[0x839b47,0xa5ad62,0x8ea256][i]),L=(.086+.026*i)*(tropic?1.12:1.);
  for(let [side,top] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){
   pos.push(x+w*side*u+.031*v*top,top?L:-.023,z+w*side*v-.031*u*top);
   const f=top?1.07:.606;
   rgb.push(base.r*f,base.g*f,base.b*f);
   uv.push((i+(side<0?.021:.979))*.25,top?.989:.009)
  }
 }
 field.grass=parts('Grass • local detail',pos,rgb,uv,20384,false);
 // Fine bent blades make a ragged silhouette at shoe height, never a full-field cost.
 const cut=[],cutColor=[];
 for(let i=0;i<23;i++){
  const a=i*2.39996,x=.269*Math.sin(a)*Math.sqrt(i/23),z=.263*Math.cos(a)*Math.sqrt(i/23);
  const dx=Math.cos(i*53.1),dz=Math.sin(i*53.1),w=.0037+.0029*Math.abs(dx);
  const rise=.079+.055*Math.abs(dz),drag=.033+.048*Math.abs(dx);
  const p=(f,k)=>[x+dx*k*w*(1.-f*.68)+dz*drag*f*f,-.012+rise*f,z+dz*k*w*(1.-f*.68)-dx*drag*f*f];
  const A=p(0,-1),B=p(0,1),C=p(.66,.84),D=p(.66,-.84),E=p(1,0);
  cut.push(...A,...B,...C,...A,...C,...D,...D,...C,...E);
  const tint=new T.Color(i%4===2?0x96b855:0x709f3e);
  for(let f of [.17,.16,.86,.17,.86,.96,.96,.86,1.6])cutColor.push(tint.r*f,tint.g*f,tint.b*f)
 }
 field.tips=parts('Lawn • fine blades',cut,cutColor,null,1932,true,true);
 const buds=[],petals=[],stem=[.091,.241,.071];
 function tri(a,b,c,color){
  buds.push(...a,...b,...c);for(let i=0;i<3;i++)petals.push(...color)
 }
 tri([-.006,-.021,0],[.006,-.021,0],[.004,.173,0],stem);
 tri([0,-.021,-.006],[0,-.021,.006],[0,.173,.004],stem);
 for(let j=0;j<6;j++){
  const a=tau*j/6,c=Math.cos(a),u=Math.sin(a);
  tri([0,.167,0],[.025*c-.011*u,.18,.025*u+.011*c],[.025*c+.011*u,.18,.025*u-.011*c],[1,.966,.811])
 }
 tri([-.009,.178,-.009],[.013,.178,-.007],[0,.178,.013],[1,.49,.03]);
 field.flower=parts('Wildflowers • local detail',buds,petals,null,816,true)
}

// Use the same movement cylinders as the current travel mode. The
 // displacement is evaluated on blades only, not every terrain pixel.
 function meadowWake(field){
  const a=field.wake.value,b=field.motion.value;
  a.w=0;
  if(RotorFlight.active&&RotorFlight.plane){
   const p=RotorFlight.plane;
   const force=p.rpm*p.rpm*(1.-T.MathUtils.smoothstep(p.agl,2.35,17.5));
   if(force>.013){a.set(p.x,p.z,7.7+.33*Math.max(0,p.agl),force);b.set(1,0,0,1)}
  }else if(Journey.driving&&Journey.car){
   const q=Journey.car;
   if(Math.abs(q.y-height(q.x,q.z))>2.5)return;
   a.set(q.x,q.z,1.59,.981);b.set(Math.cos(q.h),Math.sin(q.h),.617,0)
  }else if(walking&&!Venues.seat&&!SocialView.active&&!CampusLens.active){
   const q=Avatar.rig?.root?.visible&&Avatar.active?Avatar.rig.root.position:camera.position;
   if(Math.abs(q.y-height(q.x,q.z))<2.62){
    a.set(q.x,q.z,.486+.034*Math.min(5.77,speed),.71);
    b.set(Math.cos(yaw),Math.sin(yaw),.29,0)
   }
  }
 }
function updateMeadow(){
 if(!meadow)return;
 const field=meadow,lens=Avatar.camera||camera,p=lens.position;
 meadowWake(field);
 const {grass,tips,flower,extent,forward,last,n,s,ok}=field;
 const above=p.y-height(p.x,p.z);
 const visible=!snowAmount.value&&!Venues.current&&above<[8,19,31][quality];
 if(!visible){grass.visible=tips.visible=flower.visible=false;field.last=null;return}
 lens.getWorldDirection(forward);
 if(last&&last.q===quality&&last.load===FramePace.level&&Math.abs(last.fov-lens.fov)<2&&last.aspect===lens.aspect&&
  forward.dot(last.dir)>.996&&last.pos.distanceToSquared(p)<.323)return;
 field.last={q:quality,load:FramePace.level,fov:lens.fov,aspect:lens.aspect,pos:p.clone(),dir:forward.clone()};
 const L=extent.value=([10.2,21.7,34.1][quality]-11.5*FramePace.outdoor)*(1-.061*FramePace.level),step=.439,bound=Math.ceil(L/step)+2;
 const cx=Math.floor(p.x/step),cz=Math.floor(p.z/step),rr=(bound-.2)**2;
 const h=Math.hypot(forward.x,forward.z),a=Math.atan(lens.aspect*Math.tan(lens.fov*PI/360));
 const limit=h*Math.cos(Math.min(PI,a+.226+Math.abs(forward.y)*1.61));
 const g=grass.geometry,f=flower.geometry,da=g.attributes.rootAt.array,db=g.attributes.growth.array;
 const fa=f.attributes.rootAt.array,fb=f.attributes.growth.array;
 const G=D.g,H=D.ht,factor=(G-1)/(2*D.r);
 const ta=tips.geometry.attributes.rootAt.array,tb=tips.geometry.attributes.growth.array;
 let i=0,j=0,k=0;
 scan:for(let dx=-bound;dx<=bound;dx++)for(let dz=-bound;dz<=bound;dz++){
  let dist=dx*dx+dz*dz;
  if(dist>rr||(h>.29&&dx*forward.x+dz*forward.z<limit*Math.sqrt(dist)-5.9))continue;
  let key=Math.imul(dx+cx,73856093)^Math.imul(dz+cz,19349663);
  key=Math.imul(key^(key>>>14),0x45d9f3b);key^=key>>>16;
  const x=(cx+dx+(key&255)/285)*step,z=(cz+dz+((key>>>8)&255)/285)*step;
  const c=ok[((x*s+n*.5)|0)+n*((z*s+n*.5)|0)];
  if(!c)continue;
  const t=(x+D.r)*factor,b=(z+D.r)*factor,X=t|0,Z=b|0,m=X+Z*G;
  const u=t-X,v=b-Z,below=u+v<=1;
  const du=.1*(below?H[m+1]-H[m]:H[m+G+1]-H[m+G]);
  const dv=.1*(below?H[m+G]-H[m]:H[m+G+1]-H[m+1]);
  const y=below?.1*H[m]+du*u+dv*v:.1*H[m+G+1]+du*(u-1)+dv*(v-1);
  const twist=((key>>>16)&255)/40.6,colour=(key>>>24)*.00142+.806;
  const scale=(.644+.435*((key>>>18)&1023)/1023+.125*Math.sin(.784*x+.419*z))*c/255;
  da[i]=x;da[i+1]=y;da[i+2]=z;da[i+3]=twist;
  db[i]=du*factor;db[i+1]=dv*factor;db[i+2]=scale;db[i+3]=colour;
  // Retain individually bent blades near shoes. Shrink only their extra
  // layer as the projected grass width drops below a pixel.
  if(quality>0&&above<8&&dist<480-FramePace.outdoor*411&&k<ta.length){
   ta[k]=x;ta[k+1]=y;ta[k+2]=z;ta[k+3]=twist;
   tb[k]=du*factor;tb[k+1]=dv*factor;tb[k+2]=scale;tb[k+3]=colour;
   k+=4
  }
  if((key>>>24)<16&&dist<rr*.63&&Math.sin(x*.91+.53*z)+Math.cos(z*.713)>.871&&j<fa.length){
   fa[j]=x;fa[j+1]=y;fa[j+2]=z;fa[j+3]=twist;
   fb[j]=du*factor;fb[j+1]=dv*factor;fb[j+2]=scale;fb[j+3]=colour*1.18;
   j+=4
  }
  i+=4;
  if(i>=da.length)break scan
 }
 const write=(o,total)=>{
  const g=o.geometry;g.instanceCount=total/4;o.visible=total>0;
  if(total)for(const b of [g.attributes.rootAt,g.attributes.growth]){
   b.clearUpdateRanges();b.addUpdateRange(0,total);b.needsUpdate=true
  }
 };
 write(grass,i);write(flower,j);write(tips,k)
}
