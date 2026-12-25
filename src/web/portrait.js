'use strict';
// Mount the head on the existing live skeleton. Geometry and individual texture islands
// are shared across nearby pedestrians. Brows, eyes, hair and lashes stay separate.
const Portraits={
 ready:false,models:new Map(),bodies:new Map(),materials:new Map(),prep:null,proto:null,
 load(){
  if(!this.prep)this.prep=this.build().catch(e=>{
   console.warn('Using built-in pedestrian heads:',String(e))
  });
  return this.prep
 },
 async build(){
  if(!('DecompressionStream' in window))return;
  const buffer=await PackedMesh.data('profile.bin');
  const dv=new DataView(buffer),n=dv.getUint32(0,true),start=4+n;
  const table=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,n)));
  const names=[...new Set(Object.values(table).flat().map(m=>m[0]))];
  await Promise.all(names.map(async name=>{
   const map=await FleetArt.image('cast-'+name+'.webp');map.anisotropy=2;
   const kind=name.endsWith('-skin')?'face':name.startsWith('eye-')?'eye':name.startsWith('eyebrow')?'brow':name==='lash'?'lash':'hair';
   const mask=kind==='hair'||kind==='brow'||kind==='lash';
   const m=new T.MeshStandardMaterial({map,roughness:kind==='face'?.7:kind==='eye'?.24:.84,metalness:0,
    color:kind==='brow'?0x65544f:kind==='lash'?0x382b2c:kind==='hair'?0xa49b96:kind==='face'?0xfff2ea:0xf9f5ec,
    alphaTest:mask?kind==='hair'?.305:.182:0,side:mask?T.DoubleSide:T.FrontSide,envMapIntensity:kind==='hair'?.19:.31});
   m.name='People · '+name;m.emissiveMap=map;
   m.emissive.set(kind==='hair'?0x655b58:kind==='eye'?0xede3df:0xffeee8);m.emissiveIntensity=.043;
   this.materials.set(name,m)
  }));
  const geometry=(len,count,off)=>{
   const g=new T.BufferGeometry();let p=off+start;
   const sample=(size,width,fn,scale)=>{
    let a=new Float32Array(size);
    for(let i=0;i<size;i++,p+=width)a[i]=dv[fn](p,true)/scale;
    return a
   };
   g.setAttribute('position',new T.BufferAttribute(sample(len*3,2,'getInt16',50000),3));
   g.setAttribute('normal',new T.BufferAttribute(sample(len*3,1,'getInt8',127),3));
   g.setAttribute('uv',new T.BufferAttribute(sample(len*2,2,'getUint16',65535),2));
   const idx=new Uint16Array(count);
   for(let i=0;i<count;i++,p+=2)idx[i]=dv.getUint16(p,true);
   g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere();return g
  };
  for(const [key,data] of Object.entries(table)){
   const root=new T.Group();root.name='Portrait · '+key;
   for(const [name,len,count,off] of data){
    const m=this.materials.get(name),o=new T.Mesh(geometry(len,count,off),m);
    o.name=name;o.receiveShadow=true;root.add(o)
   }
   this.models.set(key,root)
  }
  this.ready=true
 },
 pick(person){
  if(person.face)return person.face;
  if(person.id==='pool-coach')return 'jay';
  if(person.id==='pool-tutor')return 'ye';
  const special={lin:'lin',xu:'ning',gate:'jay',librarian:'shen',reader:'ye',reader2:'ning',reader3:'maya',reader4:'lin',arrive:'ning',arrive2:'shen',roadside:'ye'};
  if(special[person.id])return special[person.id];
  const id=person.id||'';
  let i=0;for(let ch of id)i+=ch.charCodeAt(0);
  const list=person.model==='walker'||person.model==='dog-walker'?['ning','jay','ning','shen']:['lin','ye','maya','ye'];
  return list[i%list.length]
 },
 truncate(type,m){
  if(this.bodies.has(type)){m.geometry=this.bodies.get(type);return}
  const g=m.geometry,idx=g.index,attrs=g.attributes,kept=[],mask=new Uint8Array(attrs.position.count);
  for(let i=0;i<mask.length;i++){
   const x=attrs.position.getX(i),y=attrs.position.getY(i),z=attrs.position.getZ(i);
   const bones=attrs.skinIndex,weights=attrs.skinWeight;
   let head=0;
   for(let j=0;j<4;j++){
    const slot=bones.array[4*i+j];
    if(/^(head|eye_L|eye_R|jaw)$/.test(m.skeleton.bones[slot]?.name))head+=weights[["getX","getY","getZ","getW"][j]](i)
   }
   mask[i]=(head>.54&&y>.655||y>.724&&Math.abs(x)<.17&&z>-.248)?1:0
  }
  for(let i=0;i<idx.count;i+=3){
   const a=idx.getX(i),b=idx.getX(i+1),c=idx.getX(i+2);
   if(!mask[a]&&!mask[b]&&!mask[c])kept.push(a,b,c)
  }
  const out=new T.BufferGeometry();
  for(const [k,a] of Object.entries(attrs))out.setAttribute(k,a);
  out.setIndex(kept);out.computeBoundingSphere();this.bodies.set(type,out);m.geometry=out
 },
 wear(rig,person){
  if(!this.ready)return;
  const face=this.pick(person);
  if(face===rig.faceId)return;
  rig.portrait?.removeFromParent();
  const o=this.models.get(face).clone();
  rig.bones.head.add(o);rig.portrait=o;rig.faceId=face;
  o.scale.set(1.065,1,1);
  o.position.set(0,.003,0)
 },
 illumination(){
  const v=Venues.current?.title?.length?1:0;
  const power=v?(lights==='night'?.725:.29):lights==='night'?.22:.061;
  for(const m of this.materials.values())m.emissiveIntensity=power
 }
};
