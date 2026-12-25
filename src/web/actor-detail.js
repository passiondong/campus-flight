'use strict';
// Cluster small triangles only on actors projected below conversational size.
// Each cluster uses an original vertex, preserving rig weights and UVs. Close-ups,
// the player, swimmers and seated drivers keep all source geometry.
const ActorDetail={
 cache:new WeakMap(),distant:new WeakMap(),
 reduce(g,space,cache=this.cache){
  if(cache.has(g))return cache.get(g);
  if(!g.index||g.index.count<(cache===this.distant?900:3500))return g;
  const p=g.attributes.position;
  const n=p.count,cell=new Map(),keep=new Uint32Array(n);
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
  }
  const groups=new Map();
  const remap=new Uint16Array(n);
  const uv=g.attributes.uv;
  // Split only across texture seams. The selected position and skinning remain
  // identical on both sides, so the surface is closed.
  for(let i=0;i<n;i++){
   const id=(round(p.getX(i)/space)*1024+round(p.getY(i)/space))*1024+round(p.getZ(i)/space);
   const j=keep[cell.get(id)];
   const key=j*256+(uv?(round(uv.getX(i)*5)*8+round(uv.getY(i)*5)):0);
   if(!groups.has(key))groups.set(key,{j,i,k:groups.size});
   const group=groups.get(key);
   if(weight[i]<weight[group.i])group.i=i;
   remap[i]=group.k
  }
  const out=new T.BufferGeometry(),ids=g.index.array,newIndex=[];
  const anchors=Array.from(groups.values());
  for(let i=0;i<ids.length;i+=3){
   const a=remap[ids[i]],b=remap[ids[i+1]],c=remap[ids[i+2]];
   const x=anchors[a].j,y=anchors[b].j,z=anchors[c].j;
   if(x!==y&&x!==z&&y!==z)newIndex.push(a,b,c)
  }
  for(const [key,attr] of Object.entries(g.attributes)){
   const original=attr.array,s=attr.itemSize;
   const data=new original.constructor(anchors.length*s);
   let k=0;
   for(const {i,j} of anchors){
    const a=(key==='uv'||key==='normal'?i:j)*s;
    for(let h=0;h<s;h++)data[k++]=original[a+h]
   }
   out.setAttribute(key,new T.BufferAttribute(data,s,attr.normalized))
  }
  out.setIndex(newIndex);out.computeBoundingSphere();
  cache.set(g,out);return out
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
    const pitch=name.endsWith('-skin')?.0124:name==='hands'?.0129:.023;
    actor.cuts.push([o,g,pitch])
   }else if(Expressions.kind(o.material)==='hair'){
    actor.cuts.push([o,o.geometry,.0086])
   }else if(['brow','lash','eyes'].includes(Expressions.kind(o.material))||['Eyewear','Lenses'].includes(o.material.name))actor.details.push(o)
  });
  actor.simple=false;actor.distant=false
 },
 choose(actor,small=false,distant=false){
  if(!actor.cuts||actor.simple===small&&actor.distant===distant)return;
  actor.simple=small;actor.distant=distant;
  for(const [o,g,pitch] of actor.cuts)o.geometry=distant?this.reduce(g,pitch*2.04,this.distant):small?this.reduce(g,pitch):g;
  for(const o of actor.details)o.visible=!small
 },
 update(actor,p){
  if(!actor.cuts||p.self)return;
  const radius=[8.2,12.1,20.3][quality]-(actor.simple?1.67:0);
  const far=[17,24,38][quality]-(actor.distant?3:0);
  const d=p.inTalk||p.companion&&Companion.active?0:(camera.position.x-p.x)**2+(camera.position.z-p.z)**2+(camera.position.y-p.y-1.27)**2;
  this.choose(actor,d>radius*radius,d>far*far)
 }
};
