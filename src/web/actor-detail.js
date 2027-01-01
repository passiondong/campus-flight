'use strict';
// A rigid vertex needs one matrix. Keep the original accumulation order
// for weighted joints and preserve the unweighted pelvis and thigh frames
// used by the skirt drape when running or sitting.
T.ShaderChunk.skinbase_vertex=`
#ifdef USE_SKINNING
 mat4 boneMatX=getBoneMatrix(skinIndex.x);
 #ifdef CAMPUS_DRAPE
  mat4 boneMatY=getBoneMatrix(skinIndex.y);
  mat4 boneMatZ=getBoneMatrix(skinIndex.z);
 #else
  mat4 boneMatY=mat4(0.);
  mat4 boneMatZ=mat4(0.);
  if(skinWeight.y!=0.) boneMatY=getBoneMatrix(skinIndex.y);
  if(skinWeight.z!=0.) boneMatZ=getBoneMatrix(skinIndex.z);
 #endif
 mat4 boneMatW=mat4(0.);
 if(skinWeight.w!=0.) boneMatW=getBoneMatrix(skinIndex.w);
#endif
`;
// Cluster small triangles only on actors projected below conversational size.
// Each cluster uses an original vertex, preserving rig weights and UVs. Close-ups,
// the player, swimmers and seated drivers keep all source geometry.
const ActorDetail={
 cache:new WeakMap(),distant:new WeakMap(),wearer:new WeakMap(),caster:new WeakMap(),
 reduce(g,space,cache=this.cache){
  if(cache.has(g))return cache.get(g);
  if(!g.index||g.index.count<(cache===this.distant?900:3500))return g;
  const p=g.attributes.position;
  const n=p.count,cell=new Map(),keep=new Uint32Array(n);
  // Preserve the cell token for the UV pass. Some costumes share a
  // single position between distinct atlas islands and normal seams.
  const Index=n>65535?Uint32Array:Uint16Array;
  const slot=new Index(n);
  const weight=new Float32Array(n);
  const round=Math.round;
  for(let i=0;i<n;i++){
   const x=p.getX(i)/space,y=p.getY(i)/space,z=p.getZ(i)/space;
   const a=round(x),b=round(y),c=round(z);
   const id=(a*1024+b)*1024+c;
   let j=cell.get(id);
   weight[i]=(x-a)**2+(y-b)**2+(z-c)**2;
   if(j===undefined){cell.set(id,i);j=i;keep[j]=j}
   else if(weight[i]<weight[keep[j]])keep[j]=i;
   slot[i]=j;
  }
  const groups=new Map();
  const src=new Index(n),sample=new Index(n),remap=slot;
  const uv=g.attributes.uv,atlas=g.attributes.finishing;
  const color=g.attributes.color;
  const finishes=atlas?new Map():null;
  let tag=0;
  // Split only across texture seams. The selected position and skinning remain
  // identical on both sides, so the surface is closed.
  for(let i=0;i<n;i++){
   const j=keep[slot[i]];
   let key;
   if(atlas){
    // Stage data has contiguous runs of one paint and one atlas tile.
    // Intern that pair once per run. Signed 16-bit UVs in units of 1/1024
    // need only nine bits per rounded coordinate, including negatives.
    if(!i||atlas.getX(i)!==atlas.getX(i-1)||atlas.getY(i)!==atlas.getY(i-1)||
       color.getX(i)!==color.getX(i-1)||color.getY(i)!==color.getY(i-1)||color.getZ(i)!==color.getZ(i-1)){
     const code=[atlas.getX(i),atlas.getY(i),color.getX(i),color.getY(i),color.getZ(i)].join('/');
     if(!finishes.has(code))finishes.set(code,finishes.size);
     tag=finishes.get(code)
    }
    key=((tag*n+j)*512+round(uv.getX(i)*6))*512+round(uv.getY(i)*6)
   }else key=j*256+(uv?(round(uv.getX(i)*5)*8+round(uv.getY(i)*5)):0);
   let k=groups.get(key);
   if(k===undefined){
    groups.set(key,k=groups.size);src[k]=j;sample[k]=i
   }else if(weight[i]<weight[sample[k]])sample[k]=i;
   remap[i]=k
  }
  const out=new T.BufferGeometry(),ids=g.index.array;
  // Reuse the reduced topology across all material variants and actors.
  const IndexOut=groups.size>65535?Uint32Array:Uint16Array;
  const newIndex=new IndexOut(ids.length);
  let count=0;
  for(let i=0;i<ids.length;i+=3){
   const a=remap[ids[i]],b=remap[ids[i+1]],c=remap[ids[i+2]];
   const x=src[a],y=src[b],z=src[c];
   if(x!==y&&x!==z&&y!==z){
    newIndex[count++]=a;newIndex[count++]=b;newIndex[count++]=c
   }
  }
  const size=groups.size;
  for(const [key,attr] of Object.entries(g.attributes)){
   const original=attr.array,s=attr.itemSize;
   const data=new original.constructor(size*s);
   const from=key==='uv'||key==='normal'||atlas&&key!=='position'?sample:src;
   let k=0;
   for(let i=0;i<size;i++){
    const a=from[i]*s;
    for(let h=0;h<s;h++)data[k++]=original[a+h]
   }
   out.setAttribute(key,new T.BufferAttribute(data,s,attr.normalized))
  }
  out.setIndex(new T.BufferAttribute(newIndex.slice(0,count),1));out.computeBoundingSphere();
  cache.set(g,out);return out
 },
 // A single adaptive PN edge pass rounds only the silhouette and the
 // tessellated planes near an eye-level camera. The cache is shared by all
 // instances of a character. Distant versions still use the original mesh.
 fine:new WeakMap(),
 refine(g,kind,actor){
  if(!g.index||!kind)return g;
  const hit=this.fine.get(g);
  if(hit)return hit;
  const skin=kind===1,hair=kind===2,eyes=kind===3;
  const attr=g.attributes,p=attr.position.array,n=attr.normal.array;
  const count=p.length/3,orig=g.index.array;
  const center=actor.center.value;
  const split=new Map(),faces=[],ends=[];
  const index=(a,b)=>a<b?a*count+b:b*count+a;
  // Preserve UV island boundaries. Work in model space so that the decision
  // is identical on both sides of every edge, including texture seams.
  const minY=skin?center.y-center.w*.122:hair?-.068:-1;
  const maxEdge=skin?.00427:hair?.0106:.004;
  const sq=maxEdge*maxEdge;
  const edge=(i,j)=>{
   const a=i*3,b=j*3;
   const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2];
   if(x*x+y*y+z*z<sq||Math.max(p[a+1],p[b+1])<minY)return -1;
   const key=index(i,j);
   let k=split.get(key);
   if(k!==undefined)return k;
   k=count+ends.length/2;ends.push(i,j);split.set(key,k);return k
  };
  const pair=(a,b,c,d,e)=>faces.push(a,d,c,d,e,c,d,b,e);
  for(let i=0;i<orig.length;i+=3){
   const a=orig[i],b=orig[i+1],c=orig[i+2],ab=edge(a,b),bc=edge(b,c),ca=edge(c,a);
   if(ab>=0){
    if(bc>=0){
     if(ca>=0)faces.push(a,ab,ca,b,bc,ab,c,ca,bc,ab,bc,ca);
     else pair(a,b,c,ab,bc)
    }else if(ca>=0)pair(c,a,b,ca,ab);
    else faces.push(a,ab,c,ab,b,c)
   }else if(bc>=0){
    if(ca>=0)pair(b,c,a,bc,ca);
    else faces.push(b,bc,a,bc,c,a)
   }else if(ca>=0)faces.push(c,ca,b,ca,a,b);
   else faces.push(a,b,c)
  }
  const out=new T.BufferGeometry(),total=count+ends.length/2;
  for(const key of Object.keys(attr)){
   const A=attr[key],stride=A.itemSize,origin=A.array,dst=new origin.constructor(total*stride);
   dst.set(origin);
   if(key!=='skinIndex'&&key!=='skinWeight'){
    const integer=!(origin instanceof Float32Array||origin instanceof Float64Array);
    for(let i=0,k=origin.length;i<ends.length;i+=2){
     const a=ends[i]*stride,b=ends[i+1]*stride;
     for(let j=0;j<stride;j++){
      const f=(origin[a+j]+origin[b+j])*.5;
      dst[k++]=integer?Math.round(f):f
     }
    }
   }
   out.setAttribute(key,new T.BufferAttribute(dst,stride,A.normalized))
  }
  // Interpolate *by joint*, as adjacent vertices may use different local
  // orders for their strongest four influences.
  if(attr.skinIndex){
   const b=out.attributes.skinIndex.array,w=out.attributes.skinWeight.array;
   const ids=new Int32Array(8),weights=new Float32Array(8);
   for(let i=0,k=count*4;i<ends.length;i+=2,k+=4){
    let N=0;
    for(let v=0;v<2;v++)for(let j=ends[i+v]*4,end=j+4;j<end;j++){
     if(w[j]<.00001)continue;
     let t=0;while(t<N&&ids[t]!==b[j])t++;
     if(t===N){ids[t]=b[j];weights[t]=0;N++}
     weights[t]+=w[j]
    }
    let sum=0;
    for(let h=0;h<Math.min(N,4);h++){
     let t=0;
     for(let j=1;j<N;j++)if(weights[j]>weights[t])t=j;
     b[k+h]=ids[t];w[k+h]=weights[t];sum+=weights[t];weights[t]=-1
    }
    if(sum>0)for(let h=0;h<4;h++)w[k+h]/=sum
   }
  }
  const pos=out.attributes.position.array,norm=out.attributes.normal.array;
  for(let i=0,k=count*3;i<ends.length;i+=2,k+=3){
   const a=ends[i]*3,b=ends[i+1]*3;
   const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
   const f=x*n[a]+y*n[a+1]+z*n[a+2],h=x*n[b]+y*n[b+1]+z*n[b+2];
   const cos=n[a]*n[b]+n[a+1]*n[b+1]+n[a+2]*n[b+2];
   const inv=1/Math.max(.0001,Math.sqrt(norm[k]**2+norm[k+1]**2+norm[k+2]**2));
   // Attenuate over sharp creases and around the mouth, where morph target
   // contacts take precedence over curvature. Keep the neck seam unchanged.
   let amount=hair?.057:eyes?.063:.121;
   if(skin){
    const m=Math.abs(pos[k]-center.x),v=pos[k+1]-center.y;
    if(m<.051&&Math.abs(v)<.013||m<.033&&v<-.042&&v>-.086)amount*=.34;
    if(v<-.101)amount*=clamp((v+.122)/.021,0,1)
   }
   amount*=clamp((cos+.026)*2.46,0,1);
   for(let j=0;j<3;j++){
    pos[k+j]+=amount*(h*n[b+j]-f*n[a+j]);
    norm[k+j]*=inv
   }
  }
  out.setIndex(faces);out.computeBoundingSphere();
  this.fine.set(g,out);return out
 },
 bind(actor){
  if(!actor.fit)return;
  actor.cuts=[];actor.details=[];
  actor.body.traverse(o=>{
   if(!o.isMesh)return;
   o.frustumCulled=true;
   if(o.isSkinnedMesh){
    // Three checks these in mesh coordinates for each lens, including mirrors.
    o.boundingSphere=new T.Sphere(new V(0,.862,0),1.494);
    const g=o.geometry,name=o.material.name;
    this.caster.set(o,g);
    if(o.material.userData.garment)this.wearer.set(o,actor);
    const pitch=name.endsWith('-skin')?.0124:name==='hands'?.0129:.023;
    actor.cuts.push([o,g,pitch,name.endsWith('-skin')?1:0])
   }else if(o.name==='Fine locks')actor.details.push(o);
   else if(Expressions.kind(o.material)==='hair'){
    actor.cuts.push([o,o.geometry,.0086,2])
   }else if(Expressions.kind(o.material)==='eyes'){
    actor.cuts.push([o,o.geometry,.0086,3]);actor.details.push(o)
   }else if(['brow','lash'].includes(Expressions.kind(o.material))||['Eyewear','Lenses'].includes(o.material.name))actor.details.push(o)
  });
  // StreetPose owns actor.street (book, bench and instruments). Its
  // lifetime is the actor lease, completely independent of lens LOD.
  actor.simple=false;actor.distant=false;actor.macro=false;actor.midDetail=false
 },
 choose(actor,small=false,distant=false,macro=false,street=false){
  if(!actor.cuts||actor.simple===small&&actor.distant===distant&&actor.macro===macro&&actor.midDetail===street&&actor.detailSlot===actor.outfit)return;
  actor.simple=small;actor.distant=distant;actor.macro=macro;actor.midDetail=street;
  // A pooled actor carries summer and winter clothes. Do not build
  // both reduced wardrobes when only one is on screen. A change of
  // outfit invalidates the selection even at the same viewing distance.
  actor.detailSlot=actor.outfit;
  for(const [o,g,pitch,kind] of actor.cuts){
   o.geometry=o.isSkinnedMesh&&!o.visible?g:
    distant?this.reduce(g,pitch*2.04,this.distant):
    small||street&&kind===0?this.reduce(g,pitch):macro&&kind?this.refine(g,kind,actor):g
  }
  for(const o of actor.details)o.visible=!small&&(!street||o.name!=='Fine locks')&&(o.name!=='Race / trim'||actor.outfit===1||(actor.outfit===2||actor.outfit===12||actor.outfit===13)&&actor.fit==='kai')
 },
 update(actor,p){
  if(!actor.cuts)return;
  if(p.self){
   // A walking camera normally frames a full figure. Retain the original
   // face and hair meshes, reserving the extra PN pass for portrait size.
   const follow=FramePace.adaptive&&quality<2&&Avatar.active&&Avatar.ready&&!CampusLens.active&&!SocialView.active&&Avatar.range>2.76;
   this.choose(actor,false,false,!follow);return
  }
  const load=CampusLens.active||SocialView.active?0:FramePace.outdoor;
  const radius=[8.2,12.1,20.3][quality]-load*3.1-(actor.simple?1.35:0);
  const far=[17,24,38][quality]-load*5.48-(actor.distant?2.4:0);
  const close=p.inTalk||p.companion&&Companion.active;
  const macro=[1.1,2.53,3.877][quality]-load*1.19+(actor.macro?.682:0);
  const adaptive=FramePace.adaptive&&quality<2&&!CampusLens.active&&!SocialView.active&&!close;
  const lens=adaptive&&window.Avatar?.active&&Avatar.ready?Avatar.lens:camera;
  const eye=lens.position;
  const d=close?0:(eye.x-p.x)**2+(eye.z-p.z)**2+(eye.y-p.y-1.27)**2;
  if(d>macro*macro&&(D?.k==='nus'||adaptive)){
   // The follow lens sits several metres behind the player. A neighbour
   // beside the player can be 50 pixels high, or fill the frame while
   // running towards the lens. Use actual focal length, not feet distance.
   const scale=clamp(1.56*Math.tan(lens.fov*Math.PI/360),.61,1.38);
   const range=d*scale*scale;
   const locks=[3.72,5.26,9.52][quality]-load*1.39-((actor.midDetail||actor.simple)?.61:0);
   const budget=adaptive?Math.min(4,FramePace.budget):0;
   let small=range>(radius-budget*.567)**2;
   let distant=range>(far-budget*1.06)**2;
   if(budget){
    const pixels=.5*Math.abs(lens.projectionMatrix.elements[5])*renderer.domElement.height;
    const stature=1.81*(actor.root.scale.y||1);
    const px2=(pixels*stature)**2/Math.max(d,.035);
    if(d>4.25**2&&px2<(128+budget*12+(actor.simple?16:0))**2)small=true;
    if(d>8.43**2&&px2<(64+budget*6+(actor.distant?10:0))**2)small=distant=true;
   }
   this.choose(actor,small,distant,false,!small&&range>(locks-budget*.184)**2);return
  }
  this.choose(actor,d>radius*radius,d>far*far,d<macro*macro)
 }
};
