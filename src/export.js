async () => {
 // Assemble a standard, self-contained glTF 2.0 binary. No runtime extension required.
 const doc={
  asset:{version:'2.0',generator:'Campus Flight / offline scene builder',copyright:'© OpenStreetMap contributors (ODbL) https://www.openstreetmap.org/copyright · Mapzen Terrain Tiles · Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026) · ESA WorldCover consortium 2021 · Wu (2023) CNBH-10 m · Che et al. 3D-GloBFP v3 · Google Open Buildings 2.5D Temporal v1 (CC BY 4.0). See SOURCES.md for licenses and modifications.'},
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
  if(!primitives.length)return;
  let mesh=doc.meshes.push({name,primitives})-1;
  return addNode({name,mesh,extras},parent)
 }
 function makePrim(pos,norm,uv,col,indices,material){
  const attributes={POSITION:attr(pos,3,5126,true)};
  if(norm)attributes.NORMAL=attr(norm,3);
  if(uv)attributes.TEXCOORD_0=attr(uv,2);
  if(col)attributes.COLOR_0=attr(col,4,5121);
  let prim={attributes,material};
  if(indices)prim.indices=attr(indices,1,indices instanceof Uint32Array?5125:5123,false,true);
  triangles+=(indices?indices.length:pos.length/3)/3;
  return prim
 }
 const mats=new Map();
 async function getMat(m){
  if(mats.has(m))return mats.get(m);
  const alpha=m.userData.translucent||m.transparent&&m.opacity<.999;
  const flat=!m.map&&!alpha&&!m.isShaderMaterial&&(!m.color||m.color.getHex()===0xffffff);
  if(flat&&mats.has('plain'))return mats.get('plain');
  let pbr={metallicFactor:0,roughnessFactor:m.isShaderMaterial?.32:alpha?.29:.91};
  const base={pbrMetallicRoughness:pbr,doubleSided:true};
  if(m.map){
   let c=m.map.image;
   const power=n=>2**Math.min(13,Math.ceil(Math.log2(n)));
   const W=power(c.width),H=power(c.height);
   if(c.width!==W||c.height!==H||!c.toBlob){
    const dst=canvas(W,H);
    dst.imageSmoothingEnabled=true;dst.imageSmoothingQuality='high';
    dst.drawImage(c,0,0,W,H);c=dst.canvas
   }
   let mime=m.transparent||m.alphaTest>0?'image/png':'image/jpeg',blob=await new Promise(ok=>c.toBlob(ok,mime,.96));
   if(!blob)throw Error('Texture bake failed for '+m.name);
   let src=doc.images.push({bufferView:push(new Uint8Array(await blob.arrayBuffer())),mimeType:mime})-1;
   let index=doc.textures.push({sampler:m.map.wrapS===T.RepeatWrapping?0:1,source:src})-1;
   pbr.baseColorTexture={index};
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
   }else if(m.uniforms?.basin){
    pbr.baseColorFactor=[.184,.64,.736,1];base.alphaMode='OPAQUE';base.name='Glazed basin'
   }
  }
  let ix=doc.materials.push(base)-1;mats.set(m,ix);if(flat)mats.set('plain',ix);
  return ix
 }
 const buildings=addNode({name:'Buildings'}),context=addNode({name:'Surroundings'}),props=addNode({name:'Structures and street furniture'}),plants=addNode({name:'Vegetation'});
 function rgba(dst,i,r,g,b){
  dst.set([Math.round(clamp(r,0,1)*255),Math.round(clamp(g,0,1)*255),Math.round(clamp(b,0,1)*255),255],4*i)
 }
 // Facade and roof primitives are split by building ID so editors can select them.
 let byBuilding=new Map();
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
    let x=a.normal.getX(v),y=a.normal.getY(v),z=a.normal.getZ(v);
    if(!x&&!y&&!z)y=1;
    norm.set([x,y,z],i*3);
    if(uv)uv.set([a.uv.getX(v),1-a.uv.getY(v)],i*2);
    rgba(col,i,a.color.getX(v),a.color.getY(v),a.color.getZ(v))
   }
   if(!byBuilding.has(id))byBuilding.set(id,[]);
   byBuilding.get(id).push(makePrim(pos,norm,uv,col,null,mat))
  }
 }
 for(let [id,primitives] of byBuilding){
  const b=D.b[id];if(!b){addMesh('Shared building details',primitives,props);continue}
  addMesh((b.n||'Building')+' · '+b.id,primitives,b.i?buildings:context,{sceneId:D.k+'-'+String(id).padStart(4,'0'),osmType:b.manual?undefined:b.id<0?'relation':'way',osmId:b.manual?undefined:String(Math.abs(b.id)),modelRef:b.manual?b.id:undefined,lon:D.lon+b.x/D.mx,lat:D.lat-b.z/D.my,approxHeightM:b.h,levels:b.l,source:b.method||['estimate','levels','height','remote sensing and type','documented floors','published height'][b.s],reference:b.sourceUrl,referenceAlt:b.referenceUrl,subtitle:b.zh,role:b.k,insideOrIntersecting:!!b.i,areaM2:b.a})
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
   // The canteen was replaced completely by a custom shell and room kit,
   // so its identifier belongs on the selectable group, not a dummy face.
   if(r===Venues.canteen){
    const index=D.b.findIndex(b=>b.id===171399649),b=D.b[index];
    if(b&&!byBuilding.has(index)){
     Object.assign(extras,{sceneId:D.k+'-'+String(index).padStart(4,'0'),osmType:'way',osmId:String(b.id),
      lon:D.lon+b.x/D.mx,lat:D.lat-b.z/D.my,approxHeightM:b.h,levels:b.l,source:'levels',role:b.k,
      insideOrIntersecting:!!b.i,areaM2:b.a});
     byBuilding.set(index,[])
    }
   }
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
 const objects=[];world.traverse(o=>{if(o.isMesh&&!o.userData.transient&&!o.userData.renderTile&&!excluded.has(o))objects.push(o)});
 const temp=new V(),normalM=new T.Matrix3(),matrix=new T.Matrix4(),col=new T.Color();
 let id=0;
 for(let o of objects){
  const g=o.geometry,m=o.material;
  if(g.type==='PlaneGeometry'&&g.parameters.width>2*D.r)continue;
  const terrain=m===groundMaterial;
  const a=g.attributes;
  // Internal linings use unlit vertex colours and don't need normals in
  // the game. Reconstruct normals on a private copy for general PBR viewers.
  let normals=a.normal;
  if(!o.isInstancedMesh&&!normals){const c=g.clone();c.computeVertexNormals();normals=c.attributes.normal}
  let count=o.isInstancedMesh?o.count:1,n=a.position.count*count;
  const inst=o.isInstancedMesh;
  if(!n)continue;
  let pos=new Float32Array(n*3),norm=!inst?new Float32Array(n*3):null,uv=m.map?new Float32Array(n*2):null,colors=(a.color||inst)?new Uint8Array(n*4):null;
  let idx=g.index?new (n>=65535?Uint32Array:Uint16Array)(g.index.count*count):null;
  if(inst&&!g.index&&n>2e6)throw Error('Too large instance group');
  let p=0,q=0;
  for(let j=0;j<count;j++){
   if(inst){o.getMatrixAt(j,matrix);matrix.premultiply(o.matrixWorld);if(o.instanceColor)o.getColorAt(j,col);else col.set(0xffffff)}
   else{matrix.copy(o.matrixWorld);normalM.getNormalMatrix(matrix);col.set(0xffffff)}
   if(idx)for(let k=0;k<g.index.count;k++)idx[q++]=p+g.index.getX(k);
   for(let v=0;v<a.position.count;v++,p++){
    temp.fromBufferAttribute(a.position,v).applyMatrix4(matrix).toArray(pos,p*3);
    if(norm){
     temp.fromBufferAttribute(normals,v).applyNormalMatrix(normalM);
     if(temp.lengthSq()<.001)temp.y=1;
     temp.toArray(norm,p*3)
    }
    if(uv)uv.set([a.uv.getX(v),1-a.uv.getY(v)],p*2);
    if(colors)rgba(colors,p,col.r*(a.color?.getX(v)??1),col.g*(a.color?.getY(v)??1),col.b*(a.color?.getZ(v)??1))
   }
  }
  const mat=await getMat(m),tree=inst&&(treeParts.some(t=>t.material===m)||g.type==='CylinderGeometry'&&g.parameters?.radialSegments===5);
  addMesh(terrain?'Terrain':(o.name||(tree?'Trees':m.transparent&&m.map?'Sign':m.transparent?'Glass':'Detail'))+' '+(++id),[makePrim(pos,norm,uv,colors,idx,mat)],terrain?null:(rooms.get(o)??(tree?plants:props)))
 }
 doc.buffers[0].byteLength=byteLength;
 let json=new TextEncoder().encode(JSON.stringify(doc)),pad=(4-json.length%4)%4;
 const total=12+8+json.length+pad+8+byteLength;
 let bin=new Blob([new Uint32Array([0x46546c67,2,total,json.length+pad,0x4e4f534a]),json,new Uint8Array(pad).fill(32),new Uint32Array([byteLength,0x004e4942]),...chunks],{type:'model/gltf-binary'});
 let url=URL.createObjectURL(bin),link=document.createElement('a');
 link.href=url;link.download=D.k+'.glb';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
 return {triangles,nodes:doc.nodes.length,buildings:Array.from(byBuilding.keys()).filter(k=>D.b[k]).length,bytes:bin.size};
}
