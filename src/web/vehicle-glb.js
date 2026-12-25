'use strict';
// glTF 2.0 binary writer, scoped to the two procedural, rigid vehicles.
// Uses standard PBR material slots and embedded PNG images. There is no
// network dependency, plugin, browser storage or 3-D library beyond THREE.
const VehicleGLB=(()=>{
 const filenames={sl63:'Mercedes-AMG-SL63.glb',apache:'AH-64E-Apache.glb'};
 const nameOf=s=>s.replace(/\s*·\s*/g,' / ');
 const sq=x=>x*x;
 class Document{
  constructor(name){
   this.root={
    asset:{version:'2.0',generator:'Campus Flight · Vehicle Workshop'},
    scene:0,scenes:[{name,nodes:[],extras:{up:'+Y',front:'+Z',units:'metre',note:'Original, unofficial illustration for a campus exploration game.'}}],
    nodes:[],meshes:[],materials:[],textures:[],images:[],samplers:[
     {magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}
    ],accessors:[],bufferViews:[],buffers:[{byteLength:0}],animations:[],extensionsUsed:[]
   };
   this.nodes=new Map();this.materials=new Map();this.meshes=new Map();
   this.size=0;this.chunks=[]
  }
  push(typed,target){
   const data=new Uint8Array(typed.buffer,typed.byteOffset,typed.byteLength);
   const offset=this.size;
   this.chunks.push([offset,data]);this.size+=(data.length+3)&~3;
   return this.root.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.length,target})-1
  }
  accessor(typed,k,componentType=5126,target,normalized=false,ranges=false){
   const a={bufferView:this.push(typed,target),componentType,count:typed.length/k,type:['','SCALAR','VEC2','VEC3','VEC4'][k]};
   if(normalized)a.normalized=true;
   if(ranges){
    const min=a.min=Array(k).fill(Infinity),max=a.max=Array(k).fill(-Infinity);
    for(let j=0;j<typed.length;j++){
     const i=j%k;
     min[i]=Math.min(min[i],typed[j]);max[i]=Math.max(max[i],typed[j])
    }
   }
   return this.root.accessors.push(a)-1
  }
  texture(tex){
   const image=tex.image;
   const buffer=document.createElement('canvas');
   buffer.width=2**Math.round(Math.log2(image.width));
   buffer.height=2**Math.round(Math.log2(image.height));
   const ctx=buffer.getContext('2d');
   ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,buffer.width,buffer.height);
   const blob=buffer.toDataURL('image/png').split(',')[1];
   const file=atob(blob),bytes=new Uint8Array(file.length);
   for(let i=0;i<file.length;i++)bytes[i]=file.charCodeAt(i);
   const bufferView=this.push(bytes);
   const source=this.root.images.push({bufferView,mimeType:'image/png'})-1;
   let sampler=0;
   if(tex.wrapS===T.RepeatWrapping){
    if(!this.root.samplers[1])this.root.samplers.push({magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497});
    sampler=1
   }
   return {index:this.root.textures.push({source,sampler})-1}
  }
  material(m){
   if(this.materials.has(m))return this.materials.get(m);
   const pbr={baseColorFactor:[...m.color.toArray(),m.opacity],metallicFactor:m.metalness??0,roughnessFactor:m.roughness??1};
   const slot={name:nameOf(m.name),pbrMetallicRoughness:pbr,doubleSided:m.side===T.DoubleSide};
   const extend=(key,data)=>{
    if(!this.root.extensionsUsed.includes(key))this.root.extensionsUsed.push(key);
    slot.extensions??={};slot.extensions[key]=data
   };
   if(m.map)pbr.baseColorTexture=this.texture(m.map);
   if(m.opacity<.9999)slot.alphaMode='BLEND';
   else if(m.alphaTest){slot.alphaMode='MASK';slot.alphaCutoff=m.alphaTest}
   if(m.emissive&&m.emissiveIntensity>.0001){
    const rgb=m.emissive.toArray().map(x=>x*m.emissiveIntensity);
    const gain=Math.max(1,...rgb);
    if(Math.max(...rgb)>0){
     slot.emissiveFactor=rgb.map(x=>x/gain);
     if(gain>1.0001)extend('KHR_materials_emissive_strength',{emissiveStrength:gain})
    }
   }
   if(m.isMeshBasicMaterial)extend('KHR_materials_unlit',{});
   if(m.clearcoat)extend('KHR_materials_clearcoat',{clearcoatFactor:m.clearcoat,clearcoatRoughnessFactor:m.clearcoatRoughness});
   const index=this.root.materials.push(slot)-1;
   this.materials.set(m,index);return index
  }
  mesh(o){
   const g=o.geometry;
   if(this.meshes.has(g))return this.meshes.get(g);
   const {position:p,normal:n,uv,color:c}=g.attributes;
   const attrs={POSITION:this.accessor(p.array,3,5126,34962,false,true)};
   const normals=new Float32Array(n.count*3);
   for(let j=0;j<n.count;j++){
    const x=n.getX(j),y=n.getY(j),z=n.getZ(j);
    const d=Math.sqrt(sq(x)+sq(y)+sq(z));
    normals[3*j]=d>.00001?x/d:0;normals[3*j+1]=d>.00001?y/d:1;normals[3*j+2]=d>.00001?z/d:0
   }
   attrs.NORMAL=this.accessor(normals,3,5126,34962);
   if(c){
    const colors=new Uint16Array(c.count*4);
    let tinted=false;
    for(let j=0;j<c.count;j++){
     for(let k=0;k<3;k++){
      const a=Math.max(0,Math.min(1,c.getComponent(j,k)));
      colors[4*j+k]=Math.round(a*65535);
      if(a<.99998)tinted=true
     }
     colors[4*j+3]=65535
    }
    if(tinted)attrs.COLOR_0=this.accessor(colors,4,5123,34962,true)
   }
   if(uv&&o.material.map){
    const a=new Float32Array(uv.array);
    if(o.material.map.flipY)for(let j=1;j<a.length;j+=2)a[j]=1-a[j];
    attrs.TEXCOORD_0=this.accessor(a,2,5126,34962)
   }
   const indices=this.accessor(g.index.array,1,g.index.array.BYTES_PER_ELEMENT===4?5125:5123,34963);
   const i=this.root.meshes.push({name:nameOf(o.name),primitives:[{attributes:attrs,indices,material:this.material(o.material)}]})-1;
   this.meshes.set(g,i);return i
  }
  tree(obj){
   if(obj.name.endsWith(' exposure'))return;
   const children=obj.children.map(c=>this.tree(c)).filter(i=>i!==undefined);
   if(!obj.isMesh&&!children.length)return;
   const node={name:nameOf(obj.name||obj.type)};
   if(children.length)node.children=children;
   if(obj.isMesh)node.mesh=this.mesh(obj);
   if(obj.position.lengthSq()>.0000000001)node.translation=obj.position.toArray();
   if(Math.abs(obj.quaternion.w)<.99999999)node.rotation=obj.quaternion.clone().normalize().toArray();
   if(!obj.visible||obj.scale.toArray().some(a=>Math.abs(a-1)>.000001))node.scale=this.scale(obj);
   const id=this.root.nodes.push(node)-1;this.nodes.set(obj,id);return id
  }
  scale(node){return node.visible?node.scale.toArray():[.00001,.00001,.00001]}
  clip(name,nodes,duration,steps,tick){
   const frames=nodes.map(o=>({node:this.nodes.get(o),translation:[],rotation:[],scale:[]}));
   const times=[];
   for(let i=0;i<=steps;i++){
    const u=i/steps;times.push(u*duration);tick(u);
    nodes.forEach((o,j)=>{
     const f=frames[j];
     f.translation.push(...o.position.toArray());
     f.rotation.push(...o.quaternion.clone().normalize().toArray());
     f.scale.push(...this.scale(o))
    })
   }
   const input=this.accessor(new Float32Array(times),1,5126,undefined,false,true);
   const anim={name,samplers:[],channels:[]};
   frames.forEach(f=>{
    if(f.node===undefined)throw Error('Missing joint '+name);
    for(let path of ['translation','rotation','scale']){
     const k=path==='rotation'?4:3,seq=f[path];
     if(!seq.some((v,j)=>Math.abs(v-seq[j%k])>1e-7))continue;
     const output=this.accessor(new Float32Array(seq),k);
     const sampler=anim.samplers.push({input,output,interpolation:'LINEAR'})-1;
     anim.channels.push({sampler,target:{node:f.node,path}})
    }
   });
   if(!anim.channels.length)throw Error('No motion '+name);
   this.root.animations.push(anim)
  }
  write(){
   this.root.buffers[0].byteLength=this.size;
   const json=new TextEncoder().encode(JSON.stringify(this.root)),k=(json.length+3)&~3;
   const out=new Uint8Array(28+k+this.size),header=new DataView(out.buffer);
   const wr=(a,b)=>header.setUint32(a,b,true);
   wr(0,0x46546c67);wr(4,2);wr(8,out.length);
   wr(12,k);wr(16,0x4e4f534a);
   out.fill(32,20,20+k);out.set(json,20);
   wr(20+k,this.size);wr(24+k,0x004e4942);
   for(let [a,b] of this.chunks)out.set(b,28+k+a);
   return out
  }
 }
 function make(id,color=0,low=false){
  const air=id==='apache';
  const options={color,low,raw:true};
  const o=air?new Apache(options):new SLRoadster(options);
  const doc=new Document(o.body.name);
  try{
   if(!air)o.light({beams:true});
   doc.root.scenes[0].nodes.push(doc.tree(o.body));
   if(air){
    doc.clip('Rotors', [o.spinner,o.tailFan],1.15,192,u=>o.setRotor(1,u*10*Math.PI));
    doc.clip('Camera gimbal',[o.head],5.6,64,u=>o.head.rotation.set(.22*(1-Math.cos(u*2*Math.PI)),.64*Math.sin(u*2*Math.PI),0))
   }else{
    const top=[...o.leaves,...o.quarters.flatMap(q=>[q.front,q.quarter])];
    doc.clip('Raise soft top',top,3.85,88,u=>o.setRoof(u));
    doc.clip('Stow soft top',top,3.85,88,u=>o.setRoof(1-u));
    doc.clip('Open doors',o.doors.map(d=>d.node),3.2,32,u=>o.setOpen(Math.sin(Math.PI*u)**2));
    doc.clip('Wheel spin',o.wheels.map(w=>w.wheel),1.42,48,u=>o.previewWheels(Math.PI*6*u,0));
    doc.clip('Rear spoiler',[o.aero],2.4,32,u=>{
     o.spoiler=Math.sin(Math.PI*u)**2;o.airflow(0,0)
    })
   }
   return doc.write()
  }finally{o.form.release()}
 }
 function download(id,color=0,low=false){
  const blob=new Blob([make(id,color,low)],{type:'model/gltf-binary'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=filenames[id];document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),15000);return blob.size
 }
 return {make,download,filenames}
})();
