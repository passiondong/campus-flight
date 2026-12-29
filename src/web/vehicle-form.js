'use strict';
// A small, local-space body builder. Coordinates in metres. +Z is forward,
// +X is the driver's left. A batch belongs to a moving part, not a primitive.
// Curves are evaluated at construction time and never run in the render loop.
const VehicleForm=(()=>{
 const {PI,sin,cos,abs,pow,sqrt,min,max}=Math,TAU=PI*2;
 const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1);
 const vec=a=>a.isVector3?a.clone():new T.Vector3(...a);
 const rot=a=>!a?new T.Quaternion():a.isQuaternion?a:new T.Quaternion().setFromEuler(new T.Euler(...a));
 const interp=(a,b,t)=>a+(b-a)*t;
 const mix=(a,b,t)=>a.map((x,i)=>interp(x,b[i],t));
 const bound=x=>max(0,min(1,x));
 const fade=t=>(t=bound(t))*t*(3-2*t);
 const smooth=(a,b,x)=>fade((x-a)/(b-a));
 const spow=(x,k)=>Math.sign(x)*pow(abs(x),k);
 const cat=(points,closed=false,tension=.5)=>{
  const path=new T.CatmullRomCurve3(points.map(vec),closed,'catmullrom',tension);
  return t=>path.getPoint(bound(t)).toArray()
 };
 // Non-uniform cubic interpolation through a table of station measurements.
 function section(table,x){
  const end=table.length-1;
  if(x<=table[0][0])return table[0].slice(1);
  if(x>=table[end][0])return table[end].slice(1);
  let i=0;while(i<end-1&&x>table[i+1][0])i++;
  const a=table[i],b=table[i+1],l=table[max(0,i-1)],r=table[min(end,i+2)];
  const w=b[0]-a[0],t=(x-a[0])/w,s=t*t*(3-2*t),u=w*t*(1-t);
  return a.slice(1).map((v,n)=>{
   const k=n+1;
   const left=(b[k]-l[k])/(b[0]-l[0]),right=(r[k]-a[k])/(r[0]-a[0]);
   return interp(v,b[k],s)+u*(left*(1-t)-right*t)
  })
 }
 function loop(a,b,c,d,r,n=5){
  const xy=[];
  for(let k=0;k<4;k++){
   const x=k===0||k===3?c-r:a+r,y=k<2?d-r:b+r;
   for(let j=0;j<=n;j++){
    const t=(k+j/n)*PI/2;
    xy.push([x+cos(t)*r,y+sin(t)*r])
   }
  }
  return xy
 }
 const colorCache=new Map();
 function col(c){
  if(c?.isColor)return c;
  if(!colorCache.has(c))colorCache.set(c,new T.Color(c));
  return colorCache.get(c)
 }
 class Batch{
  constructor(node,owner){
   this.node=node;this.owner=owner;this.low=owner.low;this.groups=new Map()
  }
  child(name,xyz=[0,0,0],angle=null){return this.owner.branch(name,this.node,xyz,angle)}
  add(m,g,p=null,q=null,size=null){
   if(p||q||size)g.applyMatrix4(new T.Matrix4().compose(vec(p||[0,0,0]),rot(q),vec(size||[1,1,1])));
   const mat=m.surface||m,cc=col(m.tint??0xffffff);
   let s=this.groups.get(mat);
   if(!s)this.groups.set(mat,s={xyz:[],normals:[],uv:[],colors:[],indices:[]});
   const start=s.xyz.length/3,A=g.attributes;
   if(!A.normal)g.computeVertexNormals();
   for(let i=0;i<A.position.count;i++){
    s.xyz.push(A.position.getX(i),A.position.getY(i),A.position.getZ(i));
    s.normals.push(A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i));
    if(A.color)s.colors.push(cc.r*A.color.getX(i),cc.g*A.color.getY(i),cc.b*A.color.getZ(i));
    else s.colors.push(cc.r,cc.g,cc.b);
    if(A.uv)s.uv.push(A.uv.getX(i),A.uv.getY(i));else s.uv.push(0,0)
   }
   if(!g.index)for(let i=0;i<A.position.count;i++)s.indices.push(i+start);
   else for(let i=0;i<g.index.count;i++)s.indices.push(g.index.getX(i)+start);
   g.dispose();return this
  }
  // Sample a smooth patch. A fourth coordinate optionally carries baked occlusion.
  patch(m,nu,nv,fn,flip=false,wrap=false){
   const g=new T.BufferGeometry(),xyz=[],uv=[],rgb=[],indices=[];
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const u=i/nu,v=j/nv,l=fn(u,v,i,j);
    xyz.push(l[0],l[1],l[2]);uv.push(u,v);
    const c=l[3]??1;
    if(typeof c==='number')rgb.push(c,c,c);else rgb.push(...c);
    const a=i+j*(nu+1),b=a+nu+1;
    if(j<nv&&i<nu){
     if(!flip)indices.push(a,a+1,b,a+1,b+1,b);
     else indices.push(a,b,a+1,a+1,b,b+1)
    }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);
   g.computeVertexNormals();
   if(wrap){
    const normals=g.attributes.normal;
    for(let j=0;j<=nv;j++){
     const a=j*(nu+1),b=a+nu;
     const n=new T.Vector3().fromBufferAttribute(normals,a).add(new T.Vector3().fromBufferAttribute(normals,b)).normalize();
     normals.setXYZ(a,n.x,n.y,n.z);normals.setXYZ(b,n.x,n.y,n.z)
    }
   }
   this.add(m,g);return this
  }
  // A rounded cuboid with analytic normals all the way across the seams.
  box(m,p,size,r=0,q=null,k=1){
   const h=size.map(a=>a*.5);
   r=Math.min(r,...h)*.998;
   if(this.low){k=1;if(r<.009)r=0}
   if(r<.00009)return this.add(m,new T.BoxGeometry(...size),p,q);
   const xyz=[],normal=[],uv=[],ids=[];
   const g=new T.BufferGeometry(),N=2*k+1;
   const coord=(i,d)=>i<=k?-h[d]+r*i/k:h[d]-r*(N-i)/k;
   for(let axis=0;axis<3;axis++)for(let side of [-1,1]){
    const b=(axis+1)%3,c=(b+1)%3;
    for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
     const x=[];x[axis]=h[axis]*side;x[b]=coord(i,b);x[c]=coord(j,c);
     const edge=x.map((a,i)=>Math.max(-h[i]+r,Math.min(h[i]-r,a)));
     const n=new T.Vector3().fromArray(x).sub(new T.Vector3().fromArray(edge)).normalize();
     const l=xyz.length/3,o=l+N+1;
     xyz.push(edge[0]+r*n.x,edge[1]+r*n.y,edge[2]+r*n.z);
     normal.push(n.x,n.y,n.z);uv.push(i/N,j/N);
     if(j<N&&i<N){
      if(side>0)ids.push(l,l+1,o,l+1,o+1,o);
      else ids.push(l,o,l+1,l+1,o,o+1)
     }
    }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);
   return this.add(m,g,p,q)
  }
  tube(m,a,b,r,rb=r,sides=10,open=false){
   const v=vec(a),w=vec(b),d=w.clone().sub(v),h=d.length();
   if(h<1e-6)return this;
   if(this.low&&sides>5)sides=Math.max(5,Math.round(sides*.72));
   const q=new T.Quaternion().setFromUnitVectors(Y,d.normalize());
   return this.add(m,new T.CylinderGeometry(rb,r,h,sides,1,open),w.lerp(v,.5),q)
  }
  wire(m,path,r,sides=6,n=0,closed=false,tension=.5){
   const points=path.map(vec);
   if(this.low){
    const count=n||points.length*2;
    if(count>5)n=Math.max(closed?9:4,Math.round(count*(r<.02?.595:.789)));
    sides=Math.min(sides,r<.009?4:r<.023?5:7)
   }
   if(points.length===2)return this.tube(m,path[0],path[1],r,r,sides,true);
   const curve=new T.CatmullRomCurve3(points,closed,'catmullrom',tension);
   return this.add(m,new T.TubeGeometry(curve,n||points.length*2,r,sides,closed))
  }
  ring(m,p,radius,thickness,angle=null,n=36,k=6){
   if(this.low){n=Math.max(12,Math.round(n*.68));k=Math.min(5,k)}
   return this.add(m,new T.TorusGeometry(radius,thickness,k,n),p,angle)
  }
  oval(m,p,r,angle=null,n=16,k=10){
   if(this.low){n=Math.max(7,Math.round(n*.71));k=Math.max(5,Math.round(k*.75))}
   return this.add(m,new T.SphereGeometry(1,n,k),p,angle,r)
  }
  // Extruded planar polygon, local XY normal +Z.
  prism(m,p,xy,depth,angle=null,bevel=0){
   const shape=new T.Shape(xy.map(v=>new T.Vector2(...v)));
   const geo=new T.ExtrudeGeometry(shape,{depth:Math.max(.0001,depth-2*bevel),bevelEnabled:bevel>0,
    bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:1});
   geo.translate(0,0,-depth/2+bevel);return this.add(m,geo,p,angle)
  }
  quad(m,a,b,c,d,flip=false){
   return this.patch(m,1,1,(u,v)=>v?(u?c:d):(u?b:a),flip)
  }
  // Planar and nearly planar convex contours.
  panel(m,vertices,flip=false){
   const g=new T.BufferGeometry(),ids=[],xyz=[];
   for(let i=0;i<vertices.length;i++){
    xyz.push(...vertices[i].slice(0,3));
    if(i>1){if(flip)ids.push(0,i,i-1);else ids.push(0,i-1,i)}
   }
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(ids);g.computeVertexNormals();
   return this.add(m,g)
  }
  plane(m,p,w,h,angle=null){
   return this.add(m,new T.PlaneGeometry(w,h),p,angle)
  }
  finish(parent=null,transform=null){
   for(let [material,group] of this.groups){
    const geo=new T.BufferGeometry();
    const put=(key,a,k)=>geo.setAttribute(key,new T.Float32BufferAttribute(a,k));
    put('position',group.xyz,3);put('normal',group.normals,3);
    put('color',group.colors,3);
    if(material.map||material.userData.surfaceUV)put('uv',group.uv,2);
    geo.setIndex(group.indices);
    if(parent){
     geo.applyMatrix4(transform);
     parent.add(material,geo);
     continue
    }
    geo.computeBoundingBox();geo.computeBoundingSphere();
    const part=new T.Mesh(geo,material);
    part.name=this.node.name+' · '+material.name;
    part.castShadow=part.receiveShadow=!material.transparent;
    part.renderOrder=material.transparent?2:-5;
    this.node.add(part);this.owner.owned.push(geo);
    this.owner.triangles+=group.indices.length/3;this.owner.batches++
   }
   this.groups.clear();
  }
 }
 class Form{
  constructor(label,low=false){
   this.low=low;this.owned=[];this.sets=[];this.triangles=this.batches=0;this.stock={};
   this.body=this.branch(label);this.root=this.body.node
  }
  branch(name,parent,xyz=[0,0,0],angle=null){
   const node=new T.Group();node.name=name;node.position.set(...xyz);
   if(angle)node.quaternion.copy(rot(angle));
   if(parent)parent.add(node);
   const b=new Batch(node,this);this.sets.push(b);return b
  }
  material(name,c,r=.48,metal=0,options={}){
   const Class=options.basic?T.MeshBasicMaterial:'clearcoat' in options?T.MeshPhysicalMaterial:T.MeshStandardMaterial;
   const params={name,side:T.DoubleSide,vertexColors:true,color:c,...options};
   if(!params.basic){params.roughness=r;params.metalness=metal}
   delete params.basic;
   const m=new Class(params);this.owned.push(m);
   this.stock[name]=m;return m
  }
  decal(name,w,h,paint,options={}){
   const e=document.createElement('canvas');e.width=w;e.height=h;
   const c=e.getContext('2d');paint(c,w,h);
   const tex=new T.CanvasTexture(e);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   this.owned.push(tex);
   return this.material(name,0xffffff,.49,.09,{map:tex,alphaTest:.38,...options})
  }
  finish(animated=[]){
   const steps=this.flatten(animated);while(!steps.next().done){}
   return this.root
  }
  *flatten(animated){
   // Rigid subassemblies are flattened once. Retain original attachment
   // transforms for the signals, hinges and live instrumentation.
   this.root.updateMatrixWorld(true);
   const keep=new Map(this.sets.filter(b=>b.node===this.root||animated.includes(b.node)).map(b=>[b.node,b]));
   let n=0;
   for(const b of this.sets)if(!keep.has(b.node)){
    let ancestor=b.node.parent;
    while(!keep.has(ancestor))ancestor=ancestor.parent;
    b.finish(keep.get(ancestor),ancestor.matrixWorld.clone().invert().multiply(b.node.matrixWorld));
    if(!(++n%10))yield
   }
   for(let b of keep.values()){b.finish();yield}
   this.sets.length=0;this.root.updateMatrixWorld(true);
   return this.root
  }
  // Preserve metre coordinates in Float32. Only unit normals and linear
  // reflectance colours need less precision. Unpacked floats are available
  // to offline tools that expect unquantized glTF normals.
  compact(){
   const steps=this.compress();while(!steps.next().done){}
  }
  *compress(){
   let before=0,after=0;
   for(const geo of this.owned){
    if(!geo.isBufferGeometry)continue;
    for(const [k,attribute] of Object.entries(geo.attributes)){
     const src=attribute.array;
     before+=src.byteLength;
     if(!attribute.normalized&&(k==='normal'||k==='color')){
      const color=k==='color',max=color?65535:32767;
      const dst=color?new Uint16Array(src.length):new Int16Array(src.length);
      let valid=true;
      for(let i=0;i<src.length;i++){
       const v=src[i];
       if(v>1.00002||v<(color?0:-1.00002)||!Number.isFinite(v)){valid=false;break}
       dst[i]=Math.min(max,Math.max(-max,Math.round(v*max)))
      }
      if(valid)geo.setAttribute(k,new T.BufferAttribute(dst,attribute.itemSize,true))
     }
     after+=geo.attributes[k].array.byteLength
    }
    if(geo.index){before+=geo.index.array.byteLength;after+=geo.index.array.byteLength}
    yield
   }
   this.bytes={before,after}
  }
  release(){
   this.root.removeFromParent();for(const r of this.owned)r.dispose();this.owned.length=0
  }
 }
 return {Form,cat,vec,rot,interp,mix,bound,smooth,fade,spow,section,loop,TAU,X,Y,Z,
  dye:(m,color)=>({surface:m,tint:color}),list:(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))}
})();
