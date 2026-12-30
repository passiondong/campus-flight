'use strict';
// Some glazed buildings put both the outside wall and the contents of the
// room in the same group. Once the room is out of range keep the actual
// structural bays, mullions and glazing. Never reconstruct a solid block
// across a staircase or a walkable opening. No extra model data is loaded.
const StreetShells=(()=>{
 // A mullion as narrow as 55 mm is often less than a pixel across.
 // Widen only its thin axis and attenuate its contrast as coverage falls.
 // Keep the original ends, including the rounded corner bays.
 function frameMaterial(){
  const m=new T.MeshLambertMaterial(),pixels={value:640};
  m.customProgramCacheKey=()=> 'street-lintel-1';
  m.onBeforeRender=(gl,sc,cam)=>{
   pixels.value=.5*Math.abs(cam.projectionMatrix.elements[5])*(gl.getRenderTarget()?.height||gl.domElement.height)
  };
  m.onBeforeCompile=s=>{
   s.uniforms.shellPixels=pixels;
   s.vertexShader='uniform float shellPixels;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 widths=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    float limit=length(instanceMatrix[3].xyz-cameraPosition)/max(1.,shellPixels);
    float lengthwise=max(max(widths.x,widths.y),widths.z);
    float narrow=min(min(widths.x,widths.y),widths.z);
    float across=widths.x+widths.y+widths.z-lengthwise-narrow;
    if(across<.236){
     vec3 coverage=clamp((1.224*limit)/max(widths,vec3(.01)),1.,3.167);
     transformed*=coverage;
     float lost=1.-inversesqrt(max(max(coverage.x,coverage.y),coverage.z));
     vColor.xyz=mix(vColor.xyz,vec3(.297,.355,.383),lost*.672);
    }
   `)
  };
  return m
 }
 const groups=[];
 function prepare(){
  groups.length=0;
  const glass=[],masonry=[],size=new V(),p=new V(),mat=new T.Matrix4(),box=new T.Box3();
  const pick=(o,i)=>{
   o.getMatrixAt(i,mat);size.setFromMatrixScale(mat);
   return size
  };
  for(const r of Venues.rooms){
   if(r.outlineLOD||r.shutterLOD||!r.root.visible)continue;
   const parts=r.root.children.filter(o=>o.isInstancedMesh&&o.geometry.type==='BoxGeometry'&&o.name.startsWith('室内 · '));
   const panes=parts.find(o=>o.name==='室内 · glass');
   if(!panes)continue;
   let area=0;
   for(let i=0;i<panes.count;i++){
    const a=pick(panes,i);
    if(a.y>1.77)area+=a.y*Math.max(a.x,a.z)
   }
   if(area<102)continue;
   // Preserve offsets of corridors that share a surveyed building origin.
   r.root.updateWorldMatrix(true,true);box.makeEmpty();
   const wall=[],skin=[];
   for(const o of parts){
    const glazed=o===panes,k=o.name.slice(5);
    if(!glazed&&!/^(stone|brick|tile|soffit|metal|granite|limestone|copper|wood|floor|lamp|velvet|render|lobbytile|frTile|frWalk)$/.test(k))continue;
    for(let i=0;i<o.count;i++){
     const {x:w,y:h,z:d}=pick(o,i);
     const L=Math.max(w,h,d),S=Math.min(w,h,d),B=w+h+d-L-S;
     const vertical=h>2.05&&B>.037,beam=L>3.15&&B>.075;
     if(glazed? h<1.39||L<1.6:!vertical&&!beam&&!(L>1.91&&B>.91))continue;
     if(k==='wood'&&L<3.16||k==='velvet'&&B<1.61)continue;
     if(k==='lamp'&&B<.11)continue;
     mat.premultiply(o.matrixWorld);
     const t=.52*Math.hypot(w,h,d);
     p.setFromMatrixPosition(mat);
     box.expandByPoint(p); // expanded by the maximum half-diagonal below
     const weight=Math.max(.62*Math.sqrt(B*L),.83*B,.078*L);
     const col=o.instanceColor.array;
     (glazed?skin:wall).push([weight,mat.clone(),col[3*i],col[3*i+1],col[3*i+2],t])
    }
   }
   if(!skin.length)continue;
   const sphere=box.getBoundingSphere(new T.Sphere());
   let extra=0;
   for(const list of [wall,skin])for(const v of list)extra=Math.max(extra,v[5]);
   sphere.radius+=extra;
   if(wall.length)masonry.push(row(r,sphere,wall));
   glass.push(row(r,sphere,skin))
  }
  if(!glass.length)return;
  function row(r,sphere,items){
   items.sort((a,b)=>b[0]-a[0]);
   const n=items.length,m=new Float32Array(16*n),c=new Float32Array(3*n),weight=new Float32Array(n);
   for(let i=0;i<n;i++){
    const [score,matrix,x,y,z]=items[i];
    weight[i]=score;matrix.toArray(m,16*i);
    c[3*i]=x;c[3*i+1]=y;c[3*i+2]=z
   }
   return {r,sphere,m,c,weight,n:0}
  }
  function pass(rows,clear){
   if(!rows.length)return;
   const n=rows.reduce((sum,q)=>sum+q.weight.length,0);
   const surface=clear?CampusLight.theatre(new T.MeshLambertMaterial({transparent:true,opacity:.26,depthWrite:false}),'pane'):
    frameMaterial();
   const o=new T.InstancedMesh(new T.BoxGeometry(),surface,n);
   o.name=clear?'Street · curtain wall':'Street · structure';
   o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3*n),3);
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.instanceColor.setUsage(T.DynamicDrawUsage);
   o.receiveShadow=!clear;o.frustumCulled=false;o.userData.transient=true;
   o.visible=false;o.count=0;world.add(o);groups.push({rows,o})
  }
  pass(masonry,false);pass(glass,true)
 }
 function show(cam,view,inFrustum,temporary){
  if(!groups.length||view===3)return;
  const pixels=.5*Math.abs(cam.projectionMatrix.elements[5])*(renderer.getRenderTarget()?.height||renderer.domElement.height);
  const threshold=(view?4.84:quality===2?.788:1.083+.395*Math.min(4,FramePace.budget))/Math.max(1,pixels);
  for(const {rows,o} of groups){
   let k=0,dirty=false;
   for(const q of rows){
    const {r,sphere,m,c,weight}=q;
    const {center:p,radius}=sphere;
    let n=0;
    if(!r.root.visible&&inFrustum(p.x,p.y,p.z,radius)&&!RoomDepth.hidden(p.x,p.y,p.z,radius)){
     const far=Math.max(0,p.distanceTo(cam.position)-radius);
     if(far<(view?247:quality===2?1120:752)){
      let end=weight.length;
      const minimum=Math.floor(6*far*threshold)/6;
      while(n<end){
       const j=(n+end)>>1;
       if(weight[j]>=minimum)n=j+1;else end=j
      }
     }
    }
    if(q.n!==n){q.n=n;dirty=true}
    if(!n)continue;
    if(dirty){
     o.instanceMatrix.array.set(m.subarray(0,n*16),k*16);
     o.instanceColor.array.set(c.subarray(0,n*3),k*3)
    }
    k+=n
   }
   o.count=k;o.visible=k>0;
   if(!k)continue;
   if(dirty)for(const a of [o.instanceMatrix,o.instanceColor]){
    a.clearUpdateRanges();a.addUpdateRange(0,k*a.itemSize);a.needsUpdate=true
   }
   temporary.push(o)
  }
 }
 return {prepare,show}
})();
