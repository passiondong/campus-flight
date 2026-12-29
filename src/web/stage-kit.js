'use strict';
// Acoustic Guitar, Electric Guitar, Guitar Amp and Microphone on Stand
// by vinish.dev (https://vinish.dev/free-3d-models/musical-instruments).
// CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
// Adaptation: quantized vertices and shared texture atlases. One indexed
// draw per instrument. Finger and mic placement use the original GLB axes.
const StageKit=(()=>{
 const shapes=new Map();
 let loading,mat;
 function surface(map,normalMap,cols,rows){
  map.flipY=normalMap.flipY=false;
  const m=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,normalScale:new T.Vector2(.681,.681),
   roughness:1,metalness:1,envMapIntensity:.67,side:T.DoubleSide});
  m.name='Courtyard instruments';
  m.customProgramCacheKey=()=> 'strings-1';
  m.onBeforeCompile=s=>{
   const patch='varying vec4 stageTile;\n';
   s.vertexShader='attribute vec4 finishing;\n'+patch+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstageTile=finishing;');
   s.fragmentShader=patch+s.fragmentShader
    .replace('#include <map_fragment>',`
     vec2 sizeOfTile=vec2(1./${cols}.,1./${rows}.);
     vec2 onStage=(stageTile.xy+mix(vec2(.005),vec2(.995),fract(vMapUv)))*sizeOfTile;
     vec4 baseTint=texture2D(map,onStage);
     diffuseColor.rgb*=baseTint.rgb;
    `)
    .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replaceAll('texture2D( normalMap, vNormalMapUv )','texture2D(normalMap,onStage)'))
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=stageTile.z;')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=stageTile.w;')
  };
  return m
 }
 async function read(){
  const bytes=await PackedMesh.data('instruments.bin'),data=new DataView(bytes);
  const n=data.getUint32(0,true);
  const header=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,n)));
  let at=n+4;
  const block=(type,count)=>{
   const len=type.BYTES_PER_ELEMENT*count;
   const part=at%type.BYTES_PER_ELEMENT?new type(bytes.slice(at,at+len)):new type(bytes,at,count);
   at+=len;return part
  };
  const image=(name,count,srgb)=>{
   CFAssets[name]=block(Uint8Array,count).slice();
   const task=FleetArt.image(name,srgb);delete CFAssets[name];return task
  };
  const maps=Promise.all([image('stage-color.webp',header.base,true),image('stage-normal.webp',header.norm,false)]);
  for(const [name,layers,title] of header.models){
   const size=layers.reduce((s,a)=>s+a[0],0),count=layers.reduce((s,a)=>s+a[1],0);
   const pos=new Float32Array(size*3),norm=new Int8Array(size*3),uv=new Float32Array(2*size);
   const color=new Float32Array(3*size),finishing=new Float32Array(4*size),indices=new Uint16Array(count);
   let v=0,k=0;
   for(const [num,q,tile,rgb,rough,metal]of layers){
    const p=block(Int16Array,num*3);
    for(let i=0;i<3*num;i++)pos[v*3+i]=p[i]/20000;
    norm.set(block(Int8Array,num*3),v*3);
    const f=block(Uint16Array,q);
    for(let i=0;i<q;i++)indices[k++]=f[i]+v;
    if(tile){
     const p=block(Int16Array,num*2);
     for(let i=0;i<p.length;i++)uv[v*2+i]=p[i]/1024
    }
    const paint=[tile%header.cols,Math.floor(tile/header.cols),Math.max(.167,rough),Math.min(.74,metal)];
    for(let i=0;i<num;i++,v++){
     color.set(rgb,v*3);finishing.set(paint,v*4)
    }
   }
   const g=new T.BufferGeometry();
   for(const [key,a,b,normalize] of [['position',pos,3],['normal',norm,3,true],['uv',uv,2],['color',color,3],['finishing',finishing,4]])g.setAttribute(key,new T.BufferAttribute(a,b,!!normalize));
   g.setIndex(new T.BufferAttribute(indices,1));
   g.name=title;
   g.computeBoundingSphere();
   shapes.set(name,g)
  }
  if(at!==bytes.byteLength)throw Error('Instrument data truncated');
  mat=surface(...await maps,header.cols,header.rows);
  return true
 }
 function prepare(){
  if(!CFAssets['instruments.bin']||!window.DecompressionStream)return;
  return loading??=read().catch(e=>{console.warn('Using compact stage props',String(e));return false})
 }
 function part(key){
  const o=new T.Mesh(shapes.get(key),mat);
  o.name=shapes.get(key).name;o.receiveShadow=true;
  return o
 }
 function mount(a,p,u){
  if(!mat)return false;
  const electric=p.serial%3===1;
  const body=u.prop=new T.Group();body.name=electric?'Electric session':'Acoustic session';
  const guitar=part(electric?'electric-guitar':'acoustic-guitar');
  guitar.rotation.z=-Math.PI*.5;
  guitar.scale.setScalar(electric?1.088:1);
  guitar.position.set(electric?-.214:-.267,0,electric?.024:.006);
  u.electric=electric;u.guitar=guitar;body.add(guitar);
  const mic=u.mic=part('microphone'),amp=u.amp=part('guitar-amp');
  // The boom points diagonally in over the instrument, leaving the face
  // visible from the path. Its cable runs left to the portable amplifier.
  mic.rotation.y=Math.PI-.993;
  const ref=Wardrobe.models.get(a.fit).joints.head;
  const tall=ref[1]-.009;
  mic.scale.set(1,tall/1.396,1);
  mic.position.set(-.517,.003,.565);
  amp.position.set(-.917,.003,.083);
  amp.rotation.y=.319;amp.scale.setScalar(.792);
  const base=u.base=new T.Group();
  base.name='Open mic';base.add(mic,amp);
  const shadow=u.shadow=FleetArt.shadow(.872,.493,.74);
  shadow.position.copy(amp.position);shadow.position.y=.014;shadow.rotation.y=.319;base.add(shadow);
  a.root.add(base);
  return true
 }
 function level(a,p,u,d){
  if(!u.mic)return;
  u.base.visible=d<22.6;
  u.amp.visible=u.shadow.visible=d<15.28;
  if(d>16.6)return;
  const x=a.root.worldToLocal(Posture.pos(a,'head'));
  u.mic.scale.y=clamp((x.y-.027)/1.394,.951,1.32);
  // Extend just the folding boom above the same point on the pavement.
  u.mic.position.x=-.516+.022*clamp(x.x*4,-1,1)
 }
 return {prepare,mount,level,shapes,preview:()=>mat?new T.Mesh(shapes.get('acoustic-guitar'),mat):null}
})();
