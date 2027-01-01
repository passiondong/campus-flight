'use strict';
// Millimetres relative to the midpoint of the eyes. Sculpt the bind pose once,
// including the separate eyeballs and lashes. All scenes use the same surfaces.
const FaceStudio=(()=>{
 const cast={
  ning:[-0.079,1.83,2.7,3.85,1.16,1.14,13.18,47.4,7.52,4.9,0.25],
  ye:[-0.072,2.26,1.46,1.06,1.208,1.93,15.27,46.1,6.03,5.21,0.29],
  jay:[0.027,2.93,-0.33,3.43,1.04,0.72,10.61,47.8,8.01,4.37,1.37],
  maya:[-0.069,2.31,0.31,1.84,1.166,1.66,15.71,46.62,7.08,5.11,1.03],
  shen:[-0.073,1.28,2.12,2.04,1.082,0.83,13.98,44.34,6.29,4.1,0.28],
  lin:[-0.079,2.98,1.75,1.95,1.241,1.84,15.06,45.32,5.792,5.38,0.86],
  lan:[-0.084,2.25,1.294,2.01,1.196,1.27,15.1,45.26,6.11,5.39,0.93],
  kai:[-0.017,2.38,-0.313,2.95,1.128,0.38,11.67,46.47,6.74,4.33,0.51]
 };
 const female=id=>['lin','lan','ye','maya'].includes(id);
 const peak=(v,m,w)=>Math.exp(-(((v-m)/w)**2));
 const fade=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
 // Three signed 17-bit coordinates form an exact integer key, even
 // on seams shared by separate UV islands. Keep uncommon oversize
 // props out of that key space.
 function seam(p,i,scale){
  const x=Math.round(p.getX(i)*scale),y=Math.round(p.getY(i)*scale),z=Math.round(p.getZ(i)*scale);
  if(Math.abs(x)>=65536||Math.abs(y)>=65536||Math.abs(z)>=65536)return x+'/'+y+'/'+z;
  return (x*131072+y)*131072+z
 }
 function normals(g){
  // Rejoin UV islands when calculating vertex normals. Keep the UVs intact.
  g.computeVertexNormals();
  const p=g.attributes.position,n=g.attributes.normal,h=new Map(),vertices=[];
  for(let i=0;i<p.count;i++){
   const key=seam(p,i,20000);
   let v=h.get(key);if(!v)h.set(key,v=new V());
   vertices[i]=v;v.x+=n.getX(i);v.y+=n.getY(i);v.z+=n.getZ(i)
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
   dx+=eye*(ax-ipd)*(f?.141:.118)*k;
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
    dx-=x*noseBase*(f?.193:id==='jay'?.036:.124);
    dz+=nose*noseBase+.55*nose*peak(y,-16,19)*peak(ax,0,7)*ob;
    dy+=.9*cheekBone+(f?.59:.69)*corner;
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
  const a=geom.index.array,p=geom.attributes.position;
  // The brows sample the same narrow band hundreds of times. Only test
  // triangles that intersect that row, keeping their original order and
  // the signed barycentric tolerance at silhouettes and shared edges.
  const rows=new Map();
  const points=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).sub(origin).multiplyScalar(1000/scale));
  for(let j=0;j<a.length;j+=3){
   const v=points[a[j]],w=points[a[j+1]],u=points[a[j+2]];
   if(Math.max(v.y,w.y,u.y)<-13||Math.min(v.y,w.y,u.y)>30||Math.max(v.z,w.z,u.z)<-8)continue;
   const den=(w.y-u.y)*(v.x-u.x)+(u.x-w.x)*(v.y-u.y);
   if(Math.abs(den)<=1e-7)continue;
   const face=[v,w,u,1/den],lo=Math.min(v.y,w.y,u.y),hi=Math.max(v.y,w.y,u.y);
   const pad=(hi-lo)*.0003+.0001;
   for(let row=Math.floor((lo-pad)/2);row<=Math.floor((hi+pad)/2);row++){
    let band=rows.get(row);
    if(!band)rows.set(row,band=[]);
    band.push(face)
   }
  }
  return (x,y)=>{
   let best=-90;
   const faces=rows.get(Math.floor(y/2));
   if(!faces)return best;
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
  ning:[0.4,2.09,8,4.14,0.27,1.1,1.157,0.44],
  ye:[4.19,0.12,5.3,5.83,1.23,4.14,1.071,0.62],
  jay:[-0.31,1.87,4.5,-1.34,1.72,-3.66,1.083,0.572],
  maya:[-3.92,-5.76,0.622,3.07,0.16,2.1,1.091,0.95],
  shen:[-4.61,-1.18,5.84,2.6,0.22,-0.81,1.135,0.43],
  lin:[-0.55,-0.34,4.82,5.74,0.85,3.23,1.099,0.67],
  lan:[-1.43,0.244,5.25,5.49,0.88,4.02,1.131,1.13],
  kai:[-0.17,2.78,7.21,1.24,1.396,-0.67,1.018,0.652]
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
 return {apply,female,normals,seam,surfaceAt,proportions}
})();
