async () => {
 // Assemble a standard, self-contained glTF 2.0 binary. No runtime extension required.
 const doc={
  asset:{version:'2.0',generator:'Campus Flight / offline scene builder',copyright:'© OpenStreetMap contributors (ODbL) https://www.openstreetmap.org/copyright · assorted building and road footprints including Overture Maps (see SOURCES.md) · Mapzen Terrain Tiles · Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026) · ESA WorldCover consortium 2021 · Wu (2023) CNBH-10 m · Che et al. 3D-GloBFP v3 · Google Open Buildings 2.5D Temporal v1 (CC BY 4.0). See SOURCES.md for licenses and modifications.'},
  scene:0,scenes:[{name:school.title+' · '+school.sub,nodes:[],extras:{longitude:D.lon,latitude:D.lat,altitudeDatumApproxM:D.base,units:'m',north:'-Z',vertical:'+Y',projection:'local tangent approximation',metersPerDegree:[D.mx,D.my],extentM:D.r*2,season:'Summer',mapDates:D.satDate,scope:'Visual reconstruction. Terrain, height and features approximate. See SOURCES.md.'}}],
  nodes:[],meshes:[],buffers:[{byteLength:0}],bufferViews:[],accessors:[],materials:[],images:[],textures:[],
  samplers:[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497},{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}]
 };
 const chunks=[];let byteLength=0,triangles=0;
 function push(array,target){
  let bytes=new Uint8Array(array.buffer,array.byteOffset,array.byteLength);
  const ix=doc.bufferViews.push({buffer:0,byteOffset:byteLength,byteLength:bytes.length,target})-1;
  chunks.push(bytes);byteLength+=bytes.length;
  const pad=(4-byteLength%4)%4;
  if(pad){chunks.push(new Uint8Array(pad));byteLength+=pad}
  return ix
 }
 function attr(array,size,componentType=5126,position=false,indices=false){
  const a={bufferView:push(array,indices?34963:34962),componentType,count:array.length/size,type:['','SCALAR','VEC2','VEC3','VEC4'][size]};
  if(componentType===5121)a.normalized=true;
  if(position){
   let min=[Infinity,Infinity,Infinity],max=min.map(x=>-x);
   for(let i=0;i<array.length;i++){
    let j=i%3,v=array[i];min[j]=Math.min(min[j],v);max[j]=Math.max(max[j],v)
   }
   a.min=min;a.max=max
  }
  return doc.accessors.push(a)-1
 }
 function addNode(n,parent){
  let ix=doc.nodes.push(n)-1;
  if(parent==null)doc.scenes[0].nodes.push(ix);
  else{let nd=doc.nodes[parent];(nd.children??=[]).push(ix)}
  return ix
 }
 function addMesh(name,primitives,parent,extras){
  primitives=primitives.filter(Boolean);if(!primitives.length)return;
  let mesh=doc.meshes.push({name,primitives})-1;
  return addNode({name,mesh,extras},parent)
 }
 function makePrim(pos,norm,uv,col,indices,material){
  if(indices){
   let w=0;
   for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2];
    if(a===b||b===c||a===c)continue;
    indices[w++]=a;indices[w++]=b;indices[w++]=c
   }
   if(!w)return null;
   indices=indices.subarray(0,w)
  }
  const attributes={POSITION:attr(pos,3,5126,true)};
  if(norm)attributes.NORMAL=attr(norm,3);
  if(uv)attributes.TEXCOORD_0=attr(uv,2);
  if(col)attributes.COLOR_0=attr(col,4,5121);
  let prim={attributes,material};
  if(indices)prim.indices=attr(indices,1,indices instanceof Uint32Array?5125:5123,false,true);
  triangles+=(indices?indices.length:pos.length/3)/3;
  return prim
 }
 // Weld identical attributes only. UV seams, hard edges and per-vertex
 // colour changes remain split. Large runs of box instances lose their four
 // duplicate corner records per side and still load in core glTF readers.
 function indexed(pos,norm,uv,col,indices,material){
  const n=pos.length/3;
  if(n<12||norm&&indices)return makePrim(pos,norm,uv,col,indices,material);
  const attrs=[[pos,3],[norm,3],[uv,2],[col,1]].filter(([a])=>a)
      .map(([a,size])=>[new Uint32Array(a.buffer,a.byteOffset,a.byteLength/4),size]);
  const table=new Uint32Array(2**Math.ceil(Math.log2(n*1.45))),mask=table.length-1;
  const ids=new Uint32Array(n);
  let size=0;
  for(let i=0;i<n;i++){
   let h=0x811c9dc5;
   for(let j=0;j<attrs.length;j++){
    const pair=attrs[j],a=pair[0],stride=pair[1];
    for(let v=0;v<stride;v++)h=Math.imul(h^a[i*stride+v],16777619)
   }
   let at=(h^h>>>16)&mask;
   scan:while(table[at]){
    const q=table[at]-1;
    for(let j=0;j<attrs.length;j++){
     const pair=attrs[j],a=pair[0],stride=pair[1];
     for(let v=0;v<stride;v++)if(a[i*stride+v]!==a[q*stride+v]){
      at=(at+1)&mask;continue scan
     }
    }
    ids[i]=q;break
   }
   if(table[at])continue;
   if(i!==size)for(let j=0;j<attrs.length;j++){
    const pair=attrs[j],a=pair[0],stride=pair[1];
    for(let v=0;v<stride;v++)a[size*stride+v]=a[i*stride+v]
   }
   ids[i]=size;table[at]=++size
  }
  if(size===n)return makePrim(pos,norm,uv,col,indices,material);
  const ix=new (size>=65535?Uint32Array:Uint16Array)(indices?indices.length:n);
  if(indices)for(let i=0;i<ix.length;i++)ix[i]=ids[indices[i]];
  else ix.set(ids);
  return makePrim(pos.slice(0,size*3),norm?.slice(0,size*3),uv?.slice(0,size*2),col?.slice(0,size*4),ix,material)
 }
 const mats=new Map(),textures=new Map();
 const uvTmp=new T.Vector2();
 function texcoord(tex,a,v,dst,j){
  uvTmp.fromBufferAttribute(a,v).applyMatrix3(tex.matrix);
  dst[j]=uvTmp.x;dst[j+1]=tex.flipY?1-uvTmp.y:uvTmp.y
 }
 async function getMat(m,o=null){
  if(mats.has(m))return mats.get(m);
  const alpha=m.userData.translucent||m.transparent&&m.opacity<.999;
  const flat=!m.map&&!alpha&&!m.isShaderMaterial&&(!m.color||m.color.getHex()===0xffffff);
  if(flat&&mats.has('plain'))return mats.get('plain');
  let pbr={metallicFactor:0,roughnessFactor:m.isShaderMaterial?.32:alpha?.29:.91};
  const base={pbrMetallicRoughness:pbr,doubleSided:true};
  if(m.map){
   if(m.map.matrixAutoUpdate)m.map.updateMatrix();
   const signature=m.map.id+':'+Number(m.transparent||m.alphaTest>0);
   if(!textures.has(signature)){
    let c=m.map.image;
    if(m.map.isDataTexture){
     const pixels=c.data;
     if(pixels?.length!==c.width*c.height*4)throw Error('Unsupported pixel format '+m.name);
     const dst=canvas(c.width,c.height);
     dst.putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer,pixels.byteOffset,pixels.byteLength),c.width,c.height),0,0);
     c=dst.canvas;
     if(m.map.userData.printSize)m.map.onUpdate?.()
    }
   const power=n=>2**Math.min(12,Math.max(1,Math.ceil(Math.log2(n))));
   const W=power(c.width),H=power(c.height);
   if(c.width!==W||c.height!==H||!c.toBlob){
    const dst=canvas(W,H);
    dst.imageSmoothingEnabled=true;dst.imageSmoothingQuality='high';
    dst.drawImage(c,0,0,W,H);c=dst.canvas
   }
   let mime=m.transparent||m.alphaTest>0?'image/png':'image/jpeg',blob=await new Promise(ok=>c.toBlob(ok,mime,.94));
   if(!blob)throw Error('Texture bake failed for '+m.name);
   let src=doc.images.push({bufferView:push(new Uint8Array(await blob.arrayBuffer())),mimeType:mime})-1;
   let index=doc.textures.push({sampler:m.map.wrapS===T.RepeatWrapping?0:1,source:src})-1;
    textures.set(signature,{index})
   }
   pbr.baseColorTexture=textures.get(signature);
   if((m.transparent||m.alphaTest>0)&&!alpha){base.alphaMode='MASK';base.alphaCutoff=m.alphaTest||.34}
  }
  if(alpha)base.alphaMode='BLEND';
  if(alpha||m.color&&m.color.getHex()!==0xffffff){
   const tint=m.color?m.color.toArray().map(v=>clamp(v,0,1)):[1,1,1];
   pbr.baseColorFactor=[...tint,alpha?clamp(m.opacity,0,1):1]
  }
  base.name=alpha?(m.name||'Glazing'):m===groundMaterial?'Terrain and roads':m.userData.surface?'Surface · '+m.userData.surface:m.map?(m.name||(m.transparent?'Signage':'Facade '+(wallMaterials.indexOf(m)+1))):m.isShaderMaterial?'Water':'Stone and foliage';
  if(m.isShaderMaterial){
   pbr.baseColorFactor=[.062,.307,.394,.83];base.alphaMode='BLEND';
   if(m===Venues.pool?.water?.material){
    pbr.baseColorFactor=[.016,.45,.596,.485];pbr.roughnessFactor=.168;base.name='Competition pool surface'
   }else if(o&&/curtain wall|glazing|window ribbons/.test(o.name)){
    pbr.baseColorFactor=[.71,.85,.91,1];base.alphaMode='OPAQUE';pbr.metallicFactor=.15;pbr.roughnessFactor=.27;base.name='Reflective window bands'
   }else if(m.uniforms?.basin){
    pbr.baseColorFactor=[.184,.64,.736,1];base.alphaMode='OPAQUE';base.name='Glazed basin'
   }
  }
  let ix=doc.materials.push(base)-1;mats.set(m,ix);if(flat)mats.set('plain',ix);
  return ix
 }
 const buildings=addNode({name:'Buildings'}),context=D.b.some(b=>!b.i)?addNode({name:'Surroundings'}):null,props=addNode({name:'Structures and street furniture'}),plants=addNode({name:'Vegetation'});
 function rgba(dst,i,r,g,b){
  dst.set([Math.round(clamp(r,0,1)*255),Math.round(clamp(g,0,1)*255),Math.round(clamp(b,0,1)*255),255],4*i)
 }
 // Facade and roof primitives are split by building ID so editors can select them.
 const temp=new V(),byBuilding=new Map();
 for(let o of targets){
  const a=o.geometry.attributes,mat=await getMat(o.material),ids=o.userData.ids;
  let byId=new Map();
  for(let j=0;j<ids.length;j++){
   if(!byId.has(ids[j]))byId.set(ids[j],[]);
   byId.get(ids[j]).push(j)
  }
  for(let [id,faces] of byId){
   let n=faces.length*3,pos=new Float32Array(n*3),norm=new Float32Array(n*3),uv=o.material.map?new Float32Array(n*2):null,col=new Uint8Array(n*4),i=0;
   for(let j of faces)for(let v=3*j;v<3*j+3;v++,i++){
    pos.set(a.position.array.subarray(v*3,v*3+3),i*3);
    temp.fromBufferAttribute(a.normal,v).normalize();
    const {x,z}=temp;let y=temp.y;
    if(!x&&!y&&!z)y=1;
    norm.set([x,y,z],i*3);
    if(uv)texcoord(o.material.map,a.uv,v,uv,i*2);
    rgba(col,i,a.color.getX(v),a.color.getY(v),a.color.getZ(v))
   }
   if(!byBuilding.has(id))byBuilding.set(id,[]);
   byBuilding.get(id).push(indexed(pos,norm,uv,col,null,mat))
  }
 }
 function facts(id){
  const b=D.b[id],manual=b.manual||typeof b.id!=='number';
  return {sceneId:D.k+'-'+String(id).padStart(4,'0'),osmType:manual?undefined:b.id<0?'relation':'way',
   osmId:manual?undefined:String(Math.abs(b.id)),modelRef:manual?b.id:undefined,
   lon:D.lon+b.x/D.mx,lat:D.lat-b.z/D.my,approxHeightM:b.h,levels:b.l,
   source:b.method||['estimate','levels','height','remote sensing and type','documented floors','published height'][b.s],
   reference:b.sourceUrl,referenceAlt:b.referenceUrl,subtitle:b.zh,role:b.k,insideOrIntersecting:!!b.i,areaM2:b.a}
 }
 const nodes=new Map(),merged=new Set([314372011,1173229006,1148733066]);
 for(let [id,primitives] of byBuilding){
  const b=D.b[id];if(!b){addMesh('Shared building details',primitives,props);continue}
  nodes.set(id,addMesh((b.n||'Building')+' · '+b.id,primitives,b.i?buildings:context,facts(id)))
 }
 // Repeated meshes are baked in groups. Use the lighter crown geometry at all distances.
 const excluded=new Set([...trafficGroups.map(o=>o[0]),...groupsOfPeople,...targets]);
 // The hall uses temporary aperture masks when strolling in the bowl.
 for(const o of Venues.arena?.shutters||[])excluded.add(o);
 const rooms=new Map();
 if(Venues.rooms.length){
  const facilities=addNode({name:'Walkable interiors'});
  for(const r of Venues.rooms){
   const extras={type:'interior',scope:'Interpretive interior for the game'};
   // Interiors remain separately selectable from the exterior.
   const id=addNode({name:r.title,extras},facilities);
   r.root.traverse(o=>{
    if(o.userData.live||o.isSkinnedMesh)o.traverse(n=>excluded.add(n));
    else if(o.isMesh)rooms.set(o,id)
   })
  }
 }
 for(let t of tiles){if(t.far)excluded.add(t.near);if(t.detail)excluded.add(t.detail)}
 for(let layer of seasonNodes)layer.traverse(o=>excluded.add(o));
 world.updateMatrixWorld(true);
 const objects=[];
 function collect(o){
  const u=o.userData,m=o.material;
  if(u.transient||u.renderTile||u.live||o.isSkinnedMesh||excluded.has(o))return;
  if(o.isMesh&&m.name!=='Facade lamps'&&!u.waterFade&&m.colorWrite!==false&&
    !o.geometry.isInstancedBufferGeometry&&o.geometry.drawRange.count!==0)objects.push(o);
  for(const child of o.children)collect(child)
 }
 collect(world);
 const normalM=new T.Matrix3(),matrix=new T.Matrix4(),col=new T.Color();
 let id=0;
 const batches=[];
 const owned=new Map();
 for(const o of objects){
  const labels=window.offlineOwners?.get(o);
  if(!labels){batches.push([o]);continue}
  const parts=new Map();
  for(let j=0;j<o.count;j++){
   const id=labels[j];
   const key=id>=0&&D.b[id].i&&!merged.has(D.b[id].id)?id:-1;
   if(!parts.has(key))parts.set(key,[]);
   parts.get(key).push(j)
  }
  for(const [key,items]of parts)batches.push([o,items,key])
 }
 for(let [o,items,key=-1] of batches){
  const g=o.geometry,m=o.material;
  if(g.type==='PlaneGeometry'&&g.parameters.width>2*D.r)continue;
  const terrain=m===groundMaterial;
  const a=g.attributes;
  // Internal linings use unlit vertex colours and don't need normals in
  // the game. Reconstruct normals on a private copy for general PBR viewers.
  let normals=a.normal;
  if(!o.isInstancedMesh&&!normals){const c=g.clone();c.computeVertexNormals();normals=c.attributes.normal}
  let count=o.isInstancedMesh?(items?.length??o.count):1,n=a.position.count*count;
  const inst=o.isInstancedMesh;
  if(!n)continue;
  let pos=new Float32Array(n*3),norm=!inst?new Float32Array(n*3):null,uv=m.map?new Float32Array(n*2):null,colors=(a.color||inst)?new Uint8Array(n*4):null;
  let idx=g.index?new (n>=65535?Uint32Array:Uint16Array)(g.index.count*count):null;
  if(inst&&!g.index&&n>2e6)throw Error('Too large instance group');
  if(m.map?.matrixAutoUpdate)m.map.updateMatrix();
  let p=0,q=0;
  for(let j=0;j<count;j++){
   if(inst){o.getMatrixAt(items?items[j]:j,matrix);matrix.premultiply(o.matrixWorld);if(o.instanceColor)o.getColorAt(items?items[j]:j,col);else col.set(0xffffff)}
   else{matrix.copy(o.matrixWorld);normalM.getNormalMatrix(matrix);col.set(0xffffff)}
   if(idx)for(let k=0;k<g.index.count;k++)idx[q++]=p+g.index.getX(k);
   for(let v=0;v<a.position.count;v++,p++){
    temp.fromBufferAttribute(a.position,v).applyMatrix4(matrix).toArray(pos,p*3);
    if(norm){
     temp.fromBufferAttribute(normals,v).applyNormalMatrix(normalM);
     if(temp.lengthSq()<.001)temp.y=1;
     temp.toArray(norm,p*3)
    }
    if(uv)texcoord(m.map,a.uv,v,uv,p*2);
    if(colors)rgba(colors,p,col.r*(a.color?.getX(v)??1),col.g*(a.color?.getY(v)??1),col.b*(a.color?.getZ(v)??1))
   }
  }
  const mat=await getMat(m,o),tree=inst&&(treeParts.some(t=>t.material===m)||g.type==='CylinderGeometry'&&g.parameters?.radialSegments===5);
  const prim=indexed(pos,norm,uv,colors,idx,mat);
  if(!prim)continue;
  if(key>=0){
   if(!owned.has(key))owned.set(key,[]);
   owned.get(key).push(prim)
  }else addMesh(terrain?'Terrain':(o.name||(tree?'Trees':m.transparent&&m.map?'Sign':m.transparent?'Glass':'Detail'))+' '+(++id),[prim],terrain?null:(rooms.get(o)??(tree?plants:props)))
 }
 for(const [id,parts]of owned){
  const b=D.b[id];
  if(nodes.has(id)){
   doc.meshes[doc.nodes[nodes.get(id)].mesh].primitives.push(...parts)
  }else nodes.set(id,addMesh((b.n||'Building')+' · '+b.id,parts,buildings,facts(id)))
 }
 // Some canopies, annexes and underpasses are authored as part of an
 // adjacent structure. Keep their georeferenced point as a named empty
 // instead of duplicating a facade, inventing a box or dropping the ID.
 let shared=0,linked=0,references;
 for(let id=0;id<D.b.length;id++){
  const b=D.b[id];if(!b.i)continue;
  if(nodes.has(id)){linked++;continue}
  references??=addNode({name:'Footprint references · geometry shared with adjoining structures'});
  const extras={...facts(id),geometryScope:'shared',merged:merged.has(b.id)};
  const name=(b.n||'Link')+' · '+b.id+' · location';
  addNode({name,extras,translation:[b.x,b.y-b.h,b.z]},references);shared++
 }
 doc.buffers[0].byteLength=byteLength;
 let json=new TextEncoder().encode(JSON.stringify(doc)),pad=(4-json.length%4)%4;
 const total=12+8+json.length+pad+8+byteLength;
 let bin=new Blob([new Uint32Array([0x46546c67,2,total,json.length+pad,0x4e4f534a]),json,new Uint8Array(pad).fill(32),new Uint32Array([byteLength,0x004e4942]),...chunks],{type:'model/gltf-binary'});
 let url=URL.createObjectURL(bin),link=document.createElement('a');
 link.href=url;link.download=D.k+'.glb';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
 return {triangles,nodes:doc.nodes.length,buildings:linked,shared,images:doc.images.length,bytes:bin.size};
}
