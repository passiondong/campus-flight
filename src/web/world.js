'use strict';
const T=THREE, $=id=>document.getElementById(id), PI=Math.PI, tau=PI*2, rad=PI/180, V=T.Vector3;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), lerp=(a,b,f)=>a+(b-a)*f;
let D,world,seed,tropic,groundTex,waterTex,foliage,roofMat,wallMaterials,precip,baseColors=[],extra=[],targets=[],directTargets=[];
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function pick(a){return a[Math.floor(rand()*a.length)]}
function height(x,z){
 const n=D.g,u=clamp((x/D.r+1)*(n-1)*.5,0,n-1.0001),v=clamp((z/D.r+1)*(n-1)*.5,0,n-1.0001),i=Math.floor(u),j=Math.floor(v),a=j*n+i,h=D.ht;
 const x0=u-i,z0=v-j;
 return .1*(x0+z0<=1?h[a]*(1-x0-z0)+h[a+1]*x0+h[a+n]*z0:h[a+n+1]*(x0+z0-1)+h[a+n]*(1-x0)+h[a+1]*(1-z0))
}
function canvas(w,h=w,cpu=w>2000){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:cpu})}
function texture(c,repeat=false){
 const t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
// Identical static paint shares the canvas and the uploaded texture. Retire
// the cache with its campus. A moving display must keep a private surface.
const campusSheets=new WeakMap();
function campusSheet(key,draw){
 if(!world)return draw();
 let table=campusSheets.get(world);
 if(!table)campusSheets.set(world,table=new Map());
 if(!table.has(key))table.set(key,draw());
 return table.get(key)
}
// Begin the large, deterministic surface patterns while the first assets are
// decoding. Jobs contain only local drawing functions, no map or user input.
// Fall back to local paint if workers are blocked or the result is late.
const SurfaceBake=(()=>{
 const plan=[],pixels=new Map();
 let worker,complete,finished;
 function prepare(campuses,draw,...args){
  const index=plan.push({campuses,draw,args})-1;
  return ()=>{
   const slab=pixels.get(index);
   if(!slab)return draw(...args);
   pixels.delete(index);
   const c=canvas(slab.width,slab.height);
   c.putImageData(slab,0,0);
   return c
  }
 }
 function stop(){
  worker?.terminate();worker=null;pixels.clear();complete?.();complete=null;finished=false
 }
 function start(key){
  stop();
  if(!window.Worker||!window.OffscreenCanvas||navigator.hardwareConcurrency<4)return;
  const todo=[];
  for(const [id,{campuses,draw,args}]of plan.entries()){
   if(campuses.includes(key))todo.push('['+id+','+draw+','+JSON.stringify(args)+']')
  }
  if(!todo.length)return;
  // Both paths call the same painter. Transfer the opaque sRGB pixels, not
  // a device-specific GPU bitmap, and leave the receiver's transform intact.
  const brush=(w,h=w,cpu=w>2000)=>new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:cpu});
  const setup=jobs=>{
   for(const [id,draw,args]of jobs){
    try{
     const c=draw(...args),slab=c.getImageData(0,0,c.canvas.width,c.canvas.height);
     self.postMessage([id,slab],[slab.data.buffer])
    }catch{}
   }
   self.postMessage([-1]);self.close()
  };
  let url;
  try{
   const helpers='const PI=Math.PI,tau=2*PI,clamp='+clamp+',canvas='+brush+';\n';
   const code=helpers+'('+setup+')(['+todo.join(',\n')+'])';
   url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
   const job=worker=new Worker(url);
   job.onmessage=({data:[id,slab]})=>{
    if(job!==worker)return;
    if(id>=0)pixels.set(id,slab);
    else{finished=true;complete?.();complete=null}
   };
   job.onerror=e=>{e.preventDefault();if(job===worker)stop()}
  }catch{stop()}
  finally{if(url)URL.revokeObjectURL(url)}
 }
 async function collect(){
  if(!worker||finished||document.hidden)return;
  await new Promise(done=>{
   const timer=setTimeout(done,32);
   complete=()=>{clearTimeout(timer);done()}
  })
 }
 return {prepare,start,stop,collect}
})();
function mesh(g,m,cast=true,receive=true){
 const o=new T.Mesh(g,m);o.castShadow=cast;o.receiveShadow=receive;world.add(o);return o
}
function poly(c,rings,color,stroke,w=1){
 c.beginPath();for(let ps of rings){ps.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.closePath()}
 if(color){c.fillStyle=color;c.fill('evenodd')}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function road(c,ps,w,color){
 c.beginPath();ps.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function field(c,rect,sport,kind){
 if(rect.length<4)return;
 const [[x,z],[a,b],[d,e]]=rect;
 let w=Math.hypot(x-a,z-b),h=Math.hypot(d-a,e-b),angle=Math.atan2(b-z,a-x);
 if(h>w){[w,h]=[h,w];angle+=PI/2}
 c.save();c.translate((x+d)/2,(z+e)/2);c.rotate(angle);
 c.strokeStyle='#fffbe8';c.lineWidth=.6;
 if(kind==='track'){
  if(w>65){for(let i=0;i<7;i++){c.beginPath();c.roundRect(-w/2+i*1.16,-h/2+i*1.16,w-i*2.32,h-i*2.32,Math.max(0,h/2-i*1.16));c.lineWidth=.29;c.stroke()}}
 }else if(sport==='soccer'||w>85&&sport!=='tennis'){
  w*=.93;h*=.9;
  c.fillStyle='#ffffff17';for(let i=0;i<12;i+=2)c.fillRect(-w/2+i*w/12,-h/2,w/12,h);
  c.strokeRect(-w/2,-h/2,w,h);road(c,[[0,-h/2],[0,h/2]],.65,'#fffbe8');
  c.beginPath();c.arc(0,0,h*.14,0,tau);c.stroke();
  for(let s of [-1,1]){c.strokeRect(s*w/2,-h*.3,-s*w*.16,h*.6);c.strokeRect(s*w/2,-h*.14,-s*w*.06,h*.28)}
 }else{
  const tennis=sport==='tennis',count=Math.max(1,Math.round(h/(tennis?17:18)));
  for(let j=0;j<count;j++){
   c.save();c.translate(0,(j+.5)*h/count-h/2);
   let a=Math.min(w*.92,tennis?24:28),b=Math.min(h/count*.9,tennis?11:15);
   c.lineWidth=.38;c.strokeRect(-a/2,-b/2,a,b);road(c,[[0,-b/2],[0,b/2]],.38,'#fffbe8');
   if(tennis){c.strokeRect(-a/2,-b*.38,a,b*.76);c.strokeRect(-a*.27,-b*.38,a*.54,b*.76);road(c,[[-a*.27,0],[a*.27,0]],.35,'#fffbe8')}
   else{c.beginPath();c.arc(0,0,b*.12,0,tau);c.stroke();for(let s of [-1,1])c.strokeRect(s*a/2,-b*.15,-s*a*.21,b*.30)}
   c.restore()
  }
 }
 c.restore()
}
function paint(img){
 // This is the wide-area ground wash. Road paint, pavers, tree shadows
 // and close-up grass have their own independent full-detail surfaces.
 const n=FramePace.adaptive&&renderer.capabilities.isWebGL2?(quality?3072:2560):4096;
 const c=canvas(n),r=D.r,scale=n/(2*r);
 c.drawImage(img,360-360*r/2900,360-360*r/2900,720*r/2900,720*r/2900,0,0,n,n);
 c.translate(n/2,n/2);c.scale(scale,scale);
 c.fillStyle=tropic?'#84ac71a3':'#acc47fa6';c.fillRect(-r,-r,2*r,2*r);
 c.lineCap=c.lineJoin='round';
 const order=['wood','grass','square','parking','water','pool','track','pitch'];
 let arr=D.areas.slice().sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0])||b[5]-a[5]);
 for(const [k,p,s,rect,name,area] of arr){
  let col={wood:'#568556b8',grass:'#96c667ab',square:'#dcd3bd',parking:'#9a9b94',water:'#519da2',pool:'#44c1d8',track:'#cc7055',pitch:s==='tennis'?'#558ca2':s==='basketball'?'#c78062':'#68a364'}[k];
  if(k==='track'&&area<100)continue;
  poly(c,p,col,k==='water'?'#bccc9d':k==='pitch'?'#ede3ce':null,1.7);
  if(k==='pitch'&&D.k==='seu'&&(name==='手球场'||name==='排球场'||rect.length===4&&SEUFields.interior((rect[0][0]+rect[2][0])/2,(rect[0][1]+rect[2][1])/2)))continue;
  if(k==='track'||k==='pitch')field(c,rect,s,k)
 }
 sportsPaint(c);squares(c);arenaGround(c);campusGround(c);stadia(c,arr);AdminCourt.ground(c);
 for(let b of D.b)if(b.k!=='cover'&&b.k!=='garden'&&b.id!==1315047648)poly(c,b.p,'#c6bfa6','#cec8b6',7);
 if(D.k==='nus')ArtsForum.ground(c);
 for(let typ of ['river','walk','road']){
  let roads=D.roads.filter(a=>a[0]===typ);
  for(const edge of [true,false])for(const [,w,p] of roads){
   if(typ==='river'&&D.k==='seu'&&SEURim.replaced(p))continue;
   const cut=typ==='walk'&&D.k==='seu'&&p[0][1]< -351&&p[0][1]> -419&&SEUWays.walk(p)==='seuStone';
   if(cut)c.lineCap='butt';
   if(edge)road(c,p,w+(typ==='road'?3:cut?.212:1),typ==='river'?'#86ae99':typ==='road'?'#ccc7b5':'#a9a994');
   else road(c,p,w,typ==='river'?'#559fa2':typ==='road'?'#747979':'#d8d3c1');
   if(cut)c.lineCap='round'
  }
  c.setLineDash([4,5]);if(typ==='road')for(let [,w,p] of roads)if(w>=6.5)road(c,p,.38,'#ffefb8');c.setLineDash([])
 }
 for(let b of D.b){
  if(b.k==='cover'||b.k==='garden'||b.id===1315047648)continue;
  for(let i=3;i>0;i--)poly(c,b.p,null,'#322b2429',i*2.2);
 }
 if(D.k==='xdu'){residentialPaths(c);labsPaving(c)}
 if(D.k==='seu'){lanCourt(c);researchGround(c);institutePaving(c);lessonGround(c);SEUSouth.paint(c);SEUEastBank.paint(c);FutureLab.paint(c);MeiSite.paint(c);SuqianGarden.paint(c);NetworkCentre.paint(c);EastLake.paint(c);Yougu.paint(c)}
 if(D.k==='ntu')WestHill.tiled(c);
 if(D.k==='nus')FrontierLawn.ground(c);
 ambientGround(c);
 groundTex=texture(c);groundTex.anisotropy=8;
}
let outerSkirt;
function terrain(img){
 paint(img);
 let g=new T.PlaneGeometry(D.r*2,D.r*2,D.g-1,D.g-1);g.rotateX(-PI/2);
 const xyz=g.attributes.position.array;
 for(let i=0;i<D.ht.length;i++)xyz[i*3+1]=D.ht[i]/10;
 surfaceNormals(g);EngineSection.cut(g);
 let mat=new T.MeshLambertMaterial({map:groundTex});groundMaterial=mat;partition(mesh(g,mat,false),D.valley?432:D.r*.25);
 let outer=new T.PlaneGeometry(5800,5800,64,64);outer.rotateX(-PI/2);
 let pos=outer.attributes.position;
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i);pos.setY(i,height(x,z)-5)}
 EngineSection.cut(outer);
 const t=new T.Texture(img);t.needsUpdate=true;t.colorSpace=T.SRGBColorSpace;
 const skirt=mesh(outer,new T.MeshLambertMaterial({map:t,color:0xc6d9b0}),false,false);
 skirt.renderOrder=35;outerSkirt=skirt
}
// Quad emitters build millions of scalar entries. Pass coordinates directly
// instead of spreading arrays and creating two temporary UVs per panel.
const batchColor=new T.Color(),unitUV=[0,0,1,0,1,1];
// Repeated facade colours dominate the static panels. Cache only numeric
// sRGB swatches. Editable Three colors must always be read as supplied.
const panelColors=new Map();
function panelColor(v){
 if(v?.isColor)return v;
 if(typeof v!=='number')return batchColor.set(v);
 let c=panelColors.get(v);
 if(!c){
  c=batchColor.set(v).clone();
  if(panelColors.size<2048)panelColors.set(v,c)
 }
 return c
}
class Batch{
 constructor(){this.p=[];this.c=[];this.uv=[];this.ids=[]}
 tri(a,b,c,color,uv=unitUV,id=-1){
  if(a.length===3&&b.length===3&&c.length===3)
   this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
  else this.p.push(...a,...b,...c);
  const {r,g,b:blue}=panelColor(color);
  this.c.push(r,g,blue,r,g,blue,r,g,blue);
  if(uv.length===6)this.uv.push(uv[0],uv[1],uv[2],uv[3],uv[4],uv[5]);else this.uv.push(...uv);
  this.ids.push(id)
 }
 quad(a,b,c,d,col,u=1,v=1,id=-1){
  if(a.length!==3||b.length!==3||c.length!==3||d.length!==3){
   this.tri(a,b,c,col,[0,0,u,0,u,v],id);this.tri(a,c,d,col,[0,0,u,v,0,v],id);return
  }
  this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],
              a[0],a[1],a[2],c[0],c[1],c[2],d[0],d[1],d[2]);
  const {r,g,b:blue}=panelColor(col);
  this.c.push(r,g,blue,r,g,blue,r,g,blue,r,g,blue,r,g,blue,r,g,blue);
  this.uv.push(0,0,u,0,u,v,0,0,u,v,0,v);this.ids.push(id,id)
 }
 build(mat,click=false,cast=true){
  if(!this.p.length)return;
  // Orient the exposed surfaces toward the sky so slope-aware shadow bias
  // works on both clockwise and counter-clockwise roof outlines.
  if(click&&!mat.map)for(let i=0;i<this.p.length;i+=9){
   const a=this.p,ny=(a[i+5]-a[i+2])*(a[i+6]-a[i])-(a[i+3]-a[i])*(a[i+8]-a[i+2]);
   if(ny<-.00001)for(let k=3;k<6;k++)[a[i+k],a[i+k+3]]=[a[i+k+3],a[i+k]]
  }
  const g=new T.BufferGeometry();
  for(let [k,a,n] of [['position',this.p,3],['color',this.c,3],['uv',this.uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));
  if(click&&mat.map)CampusLight.address(g,this.ids);
  surfaceNormals(g);const o=mesh(g,mat,cast);o.userData.staticBatch=true;
  if(click){o.userData.ids=this.ids;targets.push(o)}
  return o
 }
}
class Forms{
 constructor(){this.boxes=[];this.rounds=[]}
 box(x,y,z,w,h,d,color,angle=0){this.boxes.push([x,y,z,w,h,d,color,angle])}
 post(x,y,z,r,h,color){this.rounds.push([x,y,z,r,h,r,color,0])}
 bar(a,b,y,w,h,c){this.box((a[0]+b[0])/2,y,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1]),h,w,c,-Math.atan2(b[1]-a[1],b[0]-a[0]))}
 build(){
  for(const [rows,g] of [[this.boxes,new T.BoxGeometry()],[this.rounds,new T.CylinderGeometry(.9,1,1,7)]]){
   if(!rows.length)continue;
   tileRows(rows,g,CampusLight.panel(new T.MeshLambertMaterial()),{max:1160,form:true})
  }
 }
}
function instances(rows,g,mat,cast=true){
 let o=new T.InstancedMesh(g,mat,rows.length),m=new T.Object3D();
 rows.forEach(([x,y,z,w,h,d,c,angle],i)=>{m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.y=angle;m.updateMatrix();o.setMatrixAt(i,m.matrix);o.setColorAt(i,new T.Color(c))});
 o.castShadow=cast;o.receiveShadow=true;world.add(o);return o
}
async function buildings(forms){
 let walls=(D.k==='nus'?fronts:fronts.slice(0,9)).map(()=>new Batch()),tops=new Batch();
 const place=(b,id)=>{
  delete b.gateways;
  if(b.s===2&&b.l>1&&b.h/b.l>6.4){b.h=Math.round(b.l*4.1*10)/10;b.s=1}
  let pts=b.p[0],ys=pts.map(([x,z])=>height(x,z)),min=Math.min(...ys)-.6,max=Math.max(...ys);
  b.y=(b.admDatum??b.cdeDatum??lerp(Math.max(height(b.x,b.z),min),max,.55))+b.h;
  if(b.parts&&!(D.k==='ntu'&&WestHill.detailed(b))){
   let base=b.y-b.h;
   for(let part of b.parts){
    const top=base+part.h,lo=part.base>0?base+part.base:min;
    const rings=part.p.map(ps=>ps.map(([x,z])=>new T.Vector2(x,z)));
    const indices=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),flat=rings.flat().map(v=>[v.x,top,v.y]);
    for(let [i,j,k] of indices)tops.tri(flat[k],flat[j],flat[i],0xc3c3bb,undefined,id);
    for(let ring of part.p)ring.forEach(([x,z],j)=>{
     let [a,c]=ring[(j+1)%ring.length],l=Math.hypot(a-x,c-z);
     if(l<.08)return;
     walls[part.h>=20?2:0].quad([x,lo,z],[a,lo,c],[a,top,c],[x,top,z],0xfff8ef,Math.max(1,Math.round(l/3.8))/4,Math.max(1,Math.round((top-lo)/4))/4,id);
     if(l>3)forms.bar([x,z],[a,c],top,.42,.66,pearl);
    })
   }
   return
  }
  if(b.n!=='Chinese Pavilion')recordBuilding(b);
  let unique=landmark(b,id,walls,tops,forms);finishBuilding();
  if(unique)return;
  delete b.detailed;
  roofDetails(b,id,walls,tops,forms);
  modelEntry(b,id,walls,tops,forms);
  wallRibs(b,forms);
  const y=b.y,style=b.eastRoof?6:elevation(b),color=new T.Color(wallColor(b,style));
  let roof=pick(b.k==='res'&&tropic&&b.l<7?[0xb97859,0xb8654b,0xd79168]:[0xb9b8ac,0xd3ccbc,0x999d9c,0xbabebd]);
  if(b.roofRGB)roof=b.roofRGB;
  if(b.eastRoof)SEUEastBank.folded(tops,id,pts,b.y,b.eastRoof);
  if(b.k==='cover'){
   min=y-.35;
   if(b.shelterType)addShape(b.p[0],min,y);
   if(['public_transport','shelter','picnic_shelter'].includes(b.shelterType))roof=0x698389
  }
  const rings=b.p.map(ps=>ps.map(([x,z])=>new T.Vector2(x,z)));
  const indices=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),flat=rings.flat().map(v=>[v.x,y,v.y]);
  for(let [i,j,k] of indices)tops.tri(flat[k],flat[j],flat[i],roof,undefined,id);
  for(let ring of b.p)ring.forEach(([x,z],i)=>{
   let [a,c]=ring[(i+1)%ring.length],l=Math.hypot(a-x,c-z);
   if(l<.05)return;
   let e=[x,min,z],f=[a,min,c],g=[a,y,c],h=[x,y,z];
   if(b.k!=='cover'){
    let u=[x,b.y-b.h,z],v=[a,b.y-b.h,c];
    if(u[1]>min+.025)tops.quad(e,f,v,u,0x989b92,1,1,id);
    walls[style].quad(u,v,g,h,color,Math.max(1,Math.round(l/(style===7?3.25:3.68)))/4,Math.max(1,b.l)/4,id)
   }
   else{tops.quad(e,f,g,h,roof,1,1,id);forms.post(x,(y+height(x,z))/2,z,.16,Math.max(1,y-height(x,z)),0xaaa696)}
   if(l>2&&b.k!=='cover'&&b.i)forms.bar([x,z],[a,c],y,.36,.74,0xe2dfd2);
  });
 };
 let next=performance.now()+164,report=0;
 for(let i=0;i<D.b.length;i++){
  place(D.b[i],i);
  const now=performance.now();
  if(now>=next){
   const label=now>=report?'楼宇 '+(i+1)+' / '+D.b.length:null;
   if(label)report=now+352;
   await Arrival.part(label);next=performance.now()+164
  }
 }
 let opts={vertexColors:true,side:T.DoubleSide};
 wallMaterials=walls.map((batch,i)=>{let m=new T.MeshLambertMaterial({...opts,map:facade(i)});m.name=fronts[i];batch.build(m,true);return m});
 roofMat=new T.MeshLambertMaterial(opts);tops.build(roofMat,true)
}
let outskirts=[];
function surroundings(){
 const roofs=new Batch(),faces=[new Batch(),new Batch()];
 outskirts=[];
 for(const [id,h,levels,type,ps] of D.backdrop||[]){
  let ys=ps.map(([x,z])=>height(x,z)),lo=Math.min(...ys)-.45,hi=h+Math.max(...ys);
  const color=type?0xe9d6c1:0xd6dad9,roof=type&&levels<5?0xb88062:0xb6b9b4;
  const flat=ps.map(([x,z])=>[x,hi,z]);
  for(let [i,j,k] of T.ShapeUtils.triangulateShape(ps.map(([x,z])=>new T.Vector2(x,z)),[]))roofs.tri(flat[k],flat[j],flat[i],roof);
  ps.forEach(([x,z],i)=>{
   const [u,v]=ps[(i+1)%ps.length],len=Math.hypot(x-u,z-v);
   if(len>.05)faces[type].quad([x,lo,z],[u,lo,v],[u,hi,v],[x,hi,z],color,Math.max(1,Math.round(len/4))/4,Math.max(1,levels)/4)
  });
  outskirts.push({id,p:[ps],h,y:hi,k:'background'})
 }
 faces.forEach((b,i)=>{const o=b.build(wallMaterials[i],false,false);if(o)o.name='Neighbourhood walls'});
 const o=roofs.build(roofMat,false,false);if(o)o.name='Neighbourhood roofs'
}
async function makeWorld(img){
 resetContact();setupTiles();treeParts=[];seasonNodes=[];targets=[];directTargets=[];dial=null;seed=12345;tropic=['ntu','nus'].includes(D.k);
 world=new T.Group();scene.add(world);
 GardenLamps.reset();Nantah.prepare(D);AdmCourt.prepare(D);TownGreen.level(D);Riady.level(D);CreateCampus.level(D);KentGallery.level(D);ArtsForum.level(D);DeckHouse.prepare(D);ComputingOne.prepare(D);ComputingTwo.prepare(D);BusinessSchool.prepare(D);HonBuilding.prepare(D);BizTwo.prepare(D);ShawHouse.prepare(D);KentGuild.prepare(D);ArtsFour.prepare(D);MedLibrary.prepare(D);Tahir.prepare(D);Frontier.prepare(D);CollegeSouth.prepare(D);CollegeNorth.prepare(D);DesignFour.level(D);DesignCourt.level(D);E4Block.prepare(D);SlopeGarden.align(D);CourtPark.prepare(D);GardenHalls.prepare(D);SEUFields.prepare(D);SEUWays.prepare(D);ValleyLayout.prepare(D);indexStreets();terrain(img);
 await Arrival.part("楼宇");
 await SurfaceBake.collect();
 const forms=new Forms();dormRows=[];GardenHalls.reset();SlopeGarden.start();await buildings(forms);
 await Arrival.part("街道");
 CollegeGarden.finish();SlopeGarden.finish();GardenHalls.finish();balconies();surroundings();bridges(forms);campusDetails(forms);parkFurniture(forms);dressCampus(forms);if(D.k==='nus'||D.k==='ntu'){const before=seed;SingaporeDetail.build(forms,D.k);seed=before}completeLighting();
 await Arrival.part("树木与铺装");
 RainTree.finish();forms.build();woodland();roadSurface();waterBodies();LakeBirds.build();LawnBirds.build();
 await Arrival.part("灯光与视野");
 await Hinterland.attach(outerSkirt);climateSetup();makeMeadow();makeTraces();CampusLight.setup();StreetIndex.setup()
}
// Retire renderer handles before context restoration. Three will build
// fresh buffers and maps from the same scene graph. Only GPU-side state
// is released here, so route, floor and active interactions are preserved.
function retireLostContext(){
 clearOptics();EdgeResolve.clear();
 CampusPrint.reset(true);ContactLight.reset();CampusLight.retire();
 lampAtlas?.dispose();shelterMap.value?.dispose();
 const pending=new Set(),maps=new Set();
 const material=m=>{
  if(!m||pending.has(m))return;
  pending.add(m);
  for(const t of Object.values(m))if(t?.isTexture)maps.add(t);
  if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture)maps.add(u.value)
 };
 scene.traverse(o=>{
  if(o.geometry)pending.add(o.geometry);
  if(o.isInstancedMesh)pending.add(o);
  if(Array.isArray(o.material))o.material.forEach(material);
  else material(o.material);
  if(o.skeleton?.boneTexture)maps.add(o.skeleton.boneTexture);
  if(o.shadow?.map)pending.add(o.shadow.map)
 });
 if(reflectionTarget)pending.add(reflectionTarget);
 for(const handle of pending)handle.dispose();
 for(const map of maps)if(!map.isRenderTargetTexture)map.dispose()
}
function destroyWorld(){
 WaterSight.reset();clearShelter();CampusLight.dispose();
 const materials=new Set(),textures=new Set();
 world.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)materials.add(o.material);if(o.isInstancedMesh)o.dispose()});
 for(let m of wallMaterials)materials.add(m);
 for(let m of materials){for(let t of Object.values(m))if(t?.isTexture)textures.add(t);m.dispose()}
 for(let t of textures)t.dispose();scene.remove(world)
}
