'use strict';
// The open edge of each eyelid is a loop in the head mesh. The eyelash bases,
// waterline and lid shading are rebuilt from it so all three share one shape.
const FaceArt=(()=>{
 const tint={
  ning:[.062,.026,.016,-.00009], ye:[.084,.04,.017,.00009],
  jay:[.048,.019,.012,-.00081],maya:[.058,.02,.011,-.00038],
  shen:[.068,.028,.013,-.00032],lin:[.119,.058,.024,.00014],
  lan:[.076,.033,.015,.00004],kai:[.131,.117,.05,-.000768]
 };
 const makeup={
  ning:[.44,.194,.156,.25],ye:[.51,.135,.113,.87],
  jay:[.193,.047,.041,.45],maya:[.264,.062,.046,.6],
  shen:[.47,.181,.138,.27],lin:[.443,.036,.053,.977],
  lan:[.537,.125,.123,.973],kai:[.44,.159,.126,.263]
 };
 function seam(head,body){
  const touched=new Map(),f=new V(),b=new V();
  // Widen the shoulder cut but keep the same normal across the UV boundary.
  function point(p,i){return f.fromBufferAttribute(p,i).toArray().map(v=>Math.round(15000*v)).join('/')}
  for(let i of new Set(body.index.array)){
   const p=body.attributes.position;
   if(p.getY(i)>1.385)touched.set(point(p,i),i)
  }
  const n=head.attributes.normal,m=body.attributes.normal;
  for(let i of new Set(head.index.array)){
   const j=touched.get(point(head.attributes.position,i));if(j===undefined)continue;
   f.fromBufferAttribute(n,i).add(b.fromBufferAttribute(m,j)).normalize();
   m.setXYZ(j,f.x,f.y,f.z);n.setXYZ(i,f.x,f.y,f.z)
  }
 }
 function edges(g,pts){
  const ones=new Set(),indices=g.index.array,d=pts.length;
  const toggle=(a,b)=>{const v=d*Math.min(a,b)+Math.max(a,b);if(!ones.delete(v))ones.add(v)};
  for(let j=0;j<indices.length;j+=3){
   const a=indices[j],b=indices[j+1],c=indices[j+2];
   toggle(a,b);toggle(b,c);toggle(c,a)
  }
  const rim=new Map();
  for(const v of ones)for(const i of [Math.floor(v/d),v%d]){
   const p=pts[i];
   if(p.x>12&&p.x<55&&Math.abs(p.y)<10&&p.z>-3)rim.set(p.toArray().map(k=>k.toFixed(2)).join('/'),p)
  }
  return Array.from(rim.values())
 }
 function lids(g,pts,id,zAt){
  const points=edges(g,pts);
  if(points.length<8)return;
  const center=points.reduce((v,p)=>v.add(p),new V()).multiplyScalar(1/points.length);
  const angle=p=>Math.atan2(p.y-center.y,p.x-center.x);
  points.sort((a,b)=>angle(a)-angle(b));
  let l=0,h=0;
  points.forEach(({x},i)=>{if(x<points[l].x)l=i;if(x>points[h].x)h=i});
  function span(from,to,k){
   const p=[points[from]];
   while(from!==to){from=(from+k+points.length)%points.length;p.push(points[from])}
   return p
  }
  const curves=[span(l,h,-1),span(l,h,1)];
  // The topology seam is inside the eyelid. Project each arc toward the
  // camera-facing lip of the socket before styling it and computing makeup.
  for(const [k,path] of curves.entries()){
   const depth=[];
   for(let i=0;i<path.length;i++){
    const p=path[i]=path[i].clone(),s=Math.sin(PI*i/(path.length-1));
    const lift=k===0?.38:.09;
    p.y+=s*(k===0?(id==='ning'||id==='shen'?-.99:id==='lin'||id==='lan'?-.65:.02):.16);
    const sample=(z)=>zAt(p.x,p.y+(k===0?1:-1)*z);
    depth[i]=Math.max(p.z,sample(lift),sample(.59)-.17,sample(1.18)-.48,sample(2.06)-.72)
   }
   for(let i=0;i<path.length;i++){
    path[i].z=.52*depth[i]+.24*(depth[Math.max(0,i-1)]+depth[Math.min(path.length-1,i+1)])+.124
   }
  }
  const values=new Float32Array(pts.length*3);
  const along=new V(),rel=new V();
  // Distances and membership are calculated once, before the head animates.
  for(let i=0;i<pts.length;i++){
   const p=pts[i].clone();p.x=Math.abs(p.x);
   if(p.x<6||p.x>64||Math.abs(p.y)>20||p.z< -8)continue;
   for(const [k,path] of curves.entries()){
    let d=100;
    for(let m=1;m<path.length;m++){
     const a=path[m-1];along.subVectors(path[m],a);rel.subVectors(p,a);
     rel.addScaledVector(along,-clamp(rel.dot(along)/(along.lengthSq()+1e-7),0,1));
     d=Math.min(rel.length(),d)
    }
    const outer=clamp((p.x-18)*.047,0,1);
    values[3*i+k]=Math.exp(-d*d/(k===0?14:9))*(.64+.36*outer);
    if(k===0&&p.y>center.y+.7)values[3*i+2]=Math.exp(-(((d-3.64)/1.84)**2))
   }
  }
  g.setAttribute('lidColor',new T.Float32BufferAttribute(values,3));
  return curves
 }
 function silk(fm){
  const ctx=canvas(768,192);
  let seed=739182;
  const rnd=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  ctx.lineCap='round';
  // A continuous fine root hides individual cards, with gaps at the tips.
  const grade=ctx.createLinearGradient(0,192,0,100);
  grade.addColorStop(0,'rgba(67,51,45,.98)');grade.addColorStop(.27,'rgba(65,39,31,.72)');grade.addColorStop(1,'rgba(48,34,27,0)');
  ctx.fillStyle=grade;ctx.fillRect(0,99,768,93);
  // Loosely grouped lashes taper from a dark root to a fine tip.
  for(let i=0;i<67;i++){
   const at=(i+rnd()*.47)/67,x0=5+at*730;
   const flow=(at-.32)*.36+rnd()*.063-.031;
   const length=(fm?181:147)*(.62+rnd()*.384)*(.562+.57*at);
   for(let j=0;j<3;j++){
    const x=x0+j*3.5+rnd()*2.6;
    const y=192-length*(j===0?1:.57+.31*rnd());
    const curve=flow+.058*j-.041;
    const width=(1.34+rnd()*1.47)*(j?.78:1.);
    ctx.beginPath();ctx.moveTo(x-width,192);
    ctx.bezierCurveTo(x-3-width,137,x+49*curve-width*.7,y+27,x+141*curve,y);
    ctx.bezierCurveTo(x+49*curve+width*.7,y+28,x-3+width,132,x+width,192);
    ctx.closePath();ctx.fillStyle='rgba(42,29,28,'+(.517+.475*rnd())+')';ctx.fill()
   }
  }
  const tex=texture(ctx);tex.anisotropy=4;tex.name='Portrait · tapered lashes';return tex
 }
 const atlas=new Map();
 function lashes(o,id,paths){
  const pos=[],uv=[],roots=[],indices=[],fm=FaceStudio.female(id);
  if(!atlas.has(fm))atlas.set(fm,silk(fm));
  for(const side of [-1,1])for(const [k,curve] of paths.entries()){
   const path=new T.CatmullRomCurve3(curve),bot=k===1,divisions=38;
   for(let i=0;i<=divisions;i++){
    const u=i/divisions,p=path.getPointAt(u),x=p.x*side;
    const strength=Math.pow(Math.sin(PI*u),.54)*(.57+.79*u);
    const height=strength*(fm?8.134:3.632)*(bot?-.337:1);
    for(let j=0;j<=3;j++){
     const v=j/3,z=p.z+.59+strength*(bot?1.89:fm?6.31:4.39)*v;
     roots.push(x*.001,p.y*.001,p.z*.001);
     pos.push((x+v*side*strength*(u-.156)*(bot?1.43:3.34))*.001,.045+(p.y+height*v*(.27+.73*v))*.001,.063+z*.001);
     uv.push(u,v);
     if(i&&j){
      const b=pos.length/3-1;
      indices.push(b-5,b-1,b,b-5,b,b-4)
     }
    }
   }
  }
  const g=o.geometry=new T.BufferGeometry();
  for(const [name,arr,w] of [['position',pos,3],['uv',uv,2],['lashRoot',roots,3]])g.setAttribute(name,new T.Float32BufferAttribute(arr,w));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  const m=o.material;m.map=m.emissiveMap=atlas.get(fm);m.color.set(0xd0bdbc);m.emissiveIntensity=.021
 }
 function prepare(w){
  for(const [id,spec] of w.models){
   const head=Portraits.models.get(id),g=spec.pieces.find(([k])=>k.endsWith('-skin'))[1];

   const p=g.attributes.position,origin=new V(...spec.joints.head).add(new V(...spec.eye));
   const pts=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).sub(origin).multiplyScalar(1000/spec.faceScale));
   const paths=lids(g,pts,id,FaceStudio.surfaceAt(g,origin,spec.faceScale)),obj=head.children.find(o=>Expressions.kind(o.material)==='lash');
   if(paths&&obj)lashes(obj,id,paths)
  }
 }
 // Re-seat the brow ribbons on the final skin. The temporal end otherwise
 // disappears into the newly fitted head when the person smiles.
 function groom(spec,id){
  const g=spec.pieces.find(([k])=>k.endsWith('-skin'))[1];
  const obj=Portraits.models.get(id).children.find(o=>Expressions.kind(o.material)==='brow');
  const origin=new V(...spec.joints.head).add(new V(...spec.eye));
  if(obj){
   const zAt=FaceStudio.surfaceAt(g,origin,spec.faceScale);
   const a=obj.geometry.attributes.position;
   for(let i=0;i<a.count;i++){
    const z=zAt(a.getX(i)*1000,(a.getY(i)-.045)*1000);
    if(z> -41)a.setZ(i,.063+(z+.57)*.001)
   }
   obj.geometry.computeVertexNormals();obj.geometry.computeBoundingSphere()
  }
  if(id==='kai'){
   // The short cut exposes the temple. Remove baked shadows of the
   // previous hairline, leaving the occlusion of the current hairstyle.
   const {clothAO:occlusion,position:p}=g.attributes;
   for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)-origin.x),y=p.getY(i)-origin.y;
    const exposed=clamp((x-.038)/.019,0,1)*clamp((.089-x)/.014,0,1)
     *clamp((y+.076)/.029,0,1)*clamp((.042-y)/.029,0,1);
    occlusion.setX(i,lerp(occlusion.getX(i),1,exposed))
   }
  }
 }
 return {prepare,groom,tint,makeup,seam}
})();
