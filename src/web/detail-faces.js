'use strict';
// Millimetres relative to the midpoint of the eyes. Sculpt the bind pose once,
// including the separate eyeballs and lashes. All scenes use the same surfaces.
const FaceStudio=(()=>{
 const cast={
 // jaw, cheek lift, nose, chin, eye opening, eye tilt, brow rise, length, width, arch, lip depth
  ning:[-.066,1.73,2.9,3.4,1.057,1.25,14.22,44.3,6.31,3.89,.42],
  ye:  [-.046,1.86,1.62,1.5,1.079,1.38,15.64,44.6,5.31,3.99,.65],
  jay: [-.028,1.44,.39,2.95,1.006,.39,10.89,45.1,6.84,3.4,.63],
  maya:[-.048,1.11,.73,1.2,1.021,.82,14.31,43.55,6.18,4.83,.63],
  shen:[-.026,.59,1.82,1.16,1.001,.16,14.57,43.32,6.15,4.32,.36],
  lin: [-.083,2.7,1.97,2.21,1.091,1.29,16.36,44.23,4.94,4.61,.89],
  lan: [-.037,1.77,1.61,2.81,1.105,1.04,14.35,44.19,5.38,5.12,1.01],
  kai: [-.014,1.97,.82,3.17,1.057,.52,11.46,43.59,6.91,3.26,.45]
 };
 const female=id=>['lin','lan','ye','maya'].includes(id);
 const peak=(v,m,w)=>Math.exp(-(((v-m)/w)**2));
 const fade=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
 function normals(g){
  // Rejoin UV islands when calculating vertex normals. Keep the UVs intact.
  g.computeVertexNormals();
  const p=g.attributes.position,n=g.attributes.normal,h=new Map(),vertices=[];
  for(let i=0;i<p.count;i++){
   const key=[p.getX(i),p.getY(i),p.getZ(i)].map(k=>Math.round(k*20000)).join('/');
   if(!h.has(key))h.set(key,new V());
   vertices[i]=h.get(key);vertices[i].add(new V().fromBufferAttribute(n,i))
  }
  for(let i=0;i<n.count;i++){
   const v=vertices[i].normalize();n.setXYZ(i,v.x,v.y,v.z)
  }
  n.needsUpdate=true;g.computeBoundingSphere()
 }
 function sculpt(g,id,scale,origin,surface){
  const p=g.attributes.position,cfg=cast[id],f=female(id);
  const [jaw,cheek,nose,chin,openness,tilt,,,,,lip]=cfg;
  const seam=-1000*Expressions.params[id][1],ipd=1000*Expressions.params[id][0];
  const step=.001*scale,pt=new V();
  for(let i=0;i<p.count;i++){
   const {x,y,z}=pt.fromBufferAttribute(p,i).sub(origin).multiplyScalar(1/step);
   const ax=Math.abs(x),k=Math.sign(x);
   let dx=0,dy=0,dz=0;
   const ob=fade(-8,10,z),zone=fade(24,12,Math.abs(ax-ipd))*fade(18,5,Math.abs(y));
   const eye=surface?zone*ob:zone;
   dy+=eye*(y*(openness-1)+(ax-ipd)*tilt/17);
   dx+=eye*(ax-ipd)*(f?.081:.067)*k;
   const lower=peak(y,-3.46,3.12)*peak(ax,ipd,9.38);
   const topLid=peak(y,3.1,3.3)*peak(ax,ipd+1.8,11.6);
   const outer=peak(ax,ipd+10.3,6.8)*peak(y,-.12,6.1);
   // A slight bow through the lower lid. Avoid the round, permanently
   // alert look that results from exposing both edges of the iris.
   const rest=id==='ye'?.64:id==='maya'?.46:id==='shen'?.59:id==='jay'?.25:.31;
   dy+=eye*(outer*(id==='jay'?.22:f?.249:-.14)+lower*(id==='lin'||id==='lan'?-.12:.082)-rest*topLid);
   dz+=eye*peak(y,-5.,3.5)*.46;
   if(surface&&!(id==='lan'&&p.getY(i)<1.468||id==='kai'&&p.getY(i)<1.574)){
    const lipArea=peak(y,seam,14)*fade(38,15,ax)*ob;
    const corner=peak(y,seam,12)*peak(ax,21,8)*ob;
    const chinBase=peak(y,seam-25,15)*peak(ax,0,28)*fade(-32,20,z);
    const bone=peak(y,-61,42)*peak(ax,46,19)*fade(-32,25,z);
    const jawShape=peak(y,seam-6,35)*fade(-77,2,z)*fade(83,63,ax);
    dx+=x*jawShape*jaw;
    const cheekBone=peak(y,-26,19)*peak(ax,37,22)*ob;
    const noseBase=peak(y,-34,20)*peak(ax,0,13)*ob;
    dx-=x*noseBase*(f?.126:.072);
    dz+=nose*noseBase+.55*nose*peak(y,-16,19)*peak(ax,0,7)*ob;
    dy+=.9*cheekBone+(f?1.1:.76)*corner;
    dz+=cheek*cheekBone-.97*bone+chin*chinBase;
    dy+=chinBase*(id==='ning'?-1.45:f?1.22:-.52);
    dx+=k*(.78*corner+.18*lipArea);
    dy+=lipArea*(seam-y)*(f?.046:.139);
    dz+=lipArea*lip-.57*corner;
    // Keep the central ridge and shallow groove above the upper lip readable.
    dz+=peak(y,seam+10,6)*ob*(.57*peak(ax,3.1,1.64)-.31*peak(ax,0,1.5));
    dz+=.49*peak(y,11,7)*peak(ax,ipd,17)*ob
   }
   p.setXYZ(i,origin.x+(x+dx)*step,origin.y+(y+dy)*step,origin.z+(z+dz)*step)
  }
  p.needsUpdate=true;normals(g)
 }
 function surfaceAt(geom,origin,scale){
  const a=geom.index.array,p=geom.attributes.position,faces=[];
  const points=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).sub(origin).multiplyScalar(1000/scale));
  for(let j=0;j<a.length;j+=3){
   const v=points[a[j]],w=points[a[j+1]],u=points[a[j+2]];
   if(Math.max(v.y,w.y,u.y)<-13||Math.min(v.y,w.y,u.y)>30||Math.max(v.z,w.z,u.z)<-8)continue;
   const den=(w.y-u.y)*(v.x-u.x)+(u.x-w.x)*(v.y-u.y);
   if(Math.abs(den)>1e-7)faces.push([v,w,u,1/den])
  }
  return (x,y)=>{
   let best=-90;
   for(const [v,w,u,inv] of faces){
    const l=((w.y-u.y)*(x-u.x)+(u.x-w.x)*(y-u.y))*inv;
    if(l<-.0001||l>1.0001)continue;
    const h=((u.y-v.y)*(x-u.x)+(v.x-u.x)*(y-u.y))*inv;
    if(h>=-.0001&&h+l<=1.0001)best=Math.max(best,v.z*l+w.z*h+u.z*(1-h-l))
   }
   return best
  }
 }
 const browMaps=new Map();
 function hairs(id){
  const fm=female(id),key=fm?1:0;
  if(browMaps.has(key))return browMaps.get(key);
  const ctx=canvas(512,128);
  let state=73031;
  const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  // Build a tapered brow out of individual soft strokes. Taper comes from
  // density at the tail, and from the height of the underlying ribbon.
  ctx.lineCap='round';
  for(let i=0;i<(fm?828:1153);i++){
   const t=r(),u=24+439*t;
   const y=67+(r()-.5)*32,angle=lerp(-1.01,.164,fade(0,.74,t));
   const dx=15+34*t,dy=(angle+.4*r()-.18)*(24+16*r());
   const shade=27+Math.floor(r()*41);
   ctx.strokeStyle='rgba('+shade+','+Math.round(.711*shade)+','+Math.round(.591*shade)+','+(.105+.513*r())+')';
   ctx.lineWidth=.81+1.88*r();
   ctx.beginPath();ctx.moveTo(u,y);ctx.quadraticCurveTo(u+dx*.38,y+dy*.87-3,u+dx,y+dy);ctx.stroke()
  }
  const tex=texture(ctx);tex.anisotropy=4;tex.name='Portrait · brow fibers';browMaps.set(key,tex);return tex
 }
 function eyebrows(id,obj,zAt){
  const [,,,,,,rise,len,width,arch]=cast[id];
  const pos=[],uv=[],idx=[],sx=female(id)?11.8:10.19;
  for(const k of [-1,1]){
   const first=pos.length/3;
   let last=11;
   for(let i=0;i<=40;i++){
    const u=i/40,x=k*(sx+len*u);
    const y=rise+(female(id)?.139:.156)+(k<0?.37:-.16)+arch*(female(id)?1:.82)*Math.sin(Math.PI*clamp((u-.06)*.93,0,1))-(female(id)?2.1:1.06)*u**4;
    const span=width*(female(id)?2.235:1.816)*(.373+.627*fade(1.0,.608,u));
    for(let j=0;j<=5;j++){
     const v=j/5,h=y+span*(v-.512);
     let depth=zAt(x,h);if(depth< -35)depth=last;last=depth;
     pos.push(x/1e3,.045+h/1e3,.063+(depth+.49)/1e3);
     uv.push(u,v);
     if(i&&j){
      const q=first+i*6+j;
      if(k>0)idx.push(q-7,q-1,q,q-7,q,q-6);else idx.push(q-7,q,q-1,q-7,q-6,q)
     }
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();obj.geometry=g;
  obj.material=obj.material.clone();obj.position.set(0,0,0);
  obj.material.map=hairs(id);obj.material.emissiveMap=obj.material.map;obj.material.emissiveIntensity=.083;
  obj.material.color.set(female(id)?0xf5e3e2:0xd4c4bb);
  obj.material.transparent=false;obj.material.alphaTest=.104;
 }
 // Fit the local proportions to the eight fictional studies. The inputs
 // below are deliberately partial changes: the source illustration has a
 // different lens and face depth. Never scale an eyeball or a neck seam.
 // temple; jaw; chin; nose length and wing; mouth drop, scale and corner.
 const profiles={
  ning:[.98,2.73,6.89,2.7,.91,.66,1.143,.52],
  ye:  [6.23,2.91,7.16,6.66,1.92,5.03,1.191,1.91],
  jay: [1.15,2.09,5.64,2.1,1.08,-.17,1.079,.19],
  maya:[-2.19,-2.98,2.61,2.87,.11,1.69,1.123,1.88],
  shen:[-4.19,-3.71,4.71,.84,.65,-1.56,1.137,.46],
  lin: [2.11,1.58,5.78,6.23,1.23,4.16,1.234,2.07],
  lan: [1.06,1.92,6.13,5.46,1.59,4.14,1.285,2.86],
  kai: [2.86,5.13,9.21,3.02,1.14,2.75,1.091,.37]
 };
 function proportions(outfit,id){
  const [wide,jaw,chin,length,wing,drop,lip,smile]=profiles[id];
  const geo=outfit.pieces.find(([k])=>k.endsWith('-skin'))[1],p=geo.attributes.position;
  const origin=new V(...outfit.joints.head).add(new V(...outfit.eye));
  const scale=.001*outfit.faceScale;
  const seam=Expressions.params[id][1]*1000,nose=female(id)?39.58:48.11;
  for(let i=0;i<p.count;i++){
   const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);
   const x=(X-origin.x)/scale,y=(origin.y-Y)/scale,z=(Z-origin.z)/scale;
   const ax=Math.abs(x),k=Math.sign(x);
   if(y< -62||y>146||z< -93)continue;
   const front=fade(-18,7,z),neck=fade(-61,-7,z)*fade(142,104,y);
   const cheek=fade(42,64,ax)*fade(82,67,ax)*fade(-53,-12,y)*fade(seam+2,24,y)*fade(-82,-23,z);
   const lower=fade(19,51,ax)*peak(y,seam-3,32)*fade(84,64,ax)*fade(-63,-11,z);
   const tip=fade(13,32,y)*fade(seam-2,nose,y)*fade(29,12,ax)*front;
   const band=fade(26,10,Math.abs(y-seam))*fade(45,24,ax)*front;
   const corners=peak(ax,22,9)*peak(y,seam,13)*front;
   const jawline=fade(seam+7,seam+27,y)*neck*fade(62,19,ax);
   const dx=k*(wide*cheek+jaw*lower+wing*tip*peak(ax,13,8))+(lip-1)*x*band;
   const dy=length*tip*peak(y,nose,18)+drop*band+chin*jawline-smile*corners;
   const dz=.34*length*tip*peak(ax,0,12)+.198*chin*jawline-.552*corners;
   if(dx||dy||dz)p.setXYZ(i,X+scale*dx,Y-scale*dy,Z+scale*dz)
  }
  // Teeth follow the new relaxed mouth position before the speech rig
  // opens the lower jaw. Each person needs a separate copy of the geometry.
  const teeth=outfit.teeth=outfit.teeth.clone();
  teeth.geometry=teeth.geometry.clone();
  teeth.geometry.scale(1+.662*(lip-1),1,1);
  teeth.geometry.translate(0,-drop*.001,0);
  Expressions.params[id][1]=.001*(seam+drop);
  p.needsUpdate=true;normals(geo);
  if(id==='lan'||id==='kai')FaceArt.seam(geo,outfit.pieces[0][1])
 }
 function apply(wardrobe){
  for(const [id,spec] of wardrobe.models){
   const head=Portraits.models.get(id),base=new V(0,.045,.063);
   if(!head||!cast[id])continue;
   const face=spec.pieces.find(([tag])=>tag.endsWith('-skin'))[1];
   const origin=new V(...spec.joints.head).add(new V(...spec.eye));
   sculpt(face,id,spec.faceScale,origin,true);
   const depth=surfaceAt(face,origin,spec.faceScale);
   for(let o of head.children.slice(1)){
    const kind=Expressions.kind(o.material);
    if(kind==='brow')eyebrows(id,o,depth);
    if(kind==='lash'||kind==='eyes'){
     o.geometry=o.geometry.clone();sculpt(o.geometry,id,1,base,false)
    }
    if(kind==='lash'){o.material=o.material.clone();o.material.color.set(0x291e22)}
   }
  }
 }
 return {apply,female,normals,surfaceAt,proportions}
})();
