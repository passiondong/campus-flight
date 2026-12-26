'use strict';
// Retarget a solved TeamPose onto the same fitted costumes used on foot.
// All joint matrices are expressed in the rig's local space. The skeleton
// applies the inverse bind just once, including for separate cloth layers.
class ActionLook{
 constructor(parent,id,color){
  this.guest=GuestIdentity.resolve(id)!==id?id:null;
  this.fit=id=GuestIdentity.resolve(id);this.field=true;this.brightness=1;
  const spec=this.spec=Wardrobe.models.get(id);
  this.root=new T.Group();this.root.name='Field / '+id;parent.add(this.root);this.root.matrixAutoUpdate=false;
  this.elapsed=0;this.seed=.217;this.talk=0;
  this.clothing={value:new T.Color(color)};this.interior={value:0};
  this.s=1.621/spec.joints.head[1];
  this.bones={};this.bind={};
  const bones=Wardrobe.bones.map(n=>{
   const b=this.bones[n]=new T.Bone();
   b.name=n;b.matrixAutoUpdate=false;this.root.add(b);
   this.bind[n]=new V(...spec.joints[n]);b.matrix.makeTranslation(...spec.joints[n]);return b
  });
  this.skin=new T.Skeleton(bones,bones.map(b=>b.matrix.clone().invert()));
  for(const [tag,g,slot] of Atelier.pieces(spec,true)){
   const obj=new T.SkinnedMesh(g,Wardrobe.materials.get(tag));obj.name=tag;
   Atelier.layer(this,obj,slot);
   obj.bind(this.skin,new T.Matrix4());this.root.add(obj)
  }
  const face=new T.Group(),f=spec.faceScale;
  for(const o of Portraits.models.get(id).children.slice(1)){
   const copy=o.clone();face.add(copy);Atelier.accessory(this,copy)
  }
  this.outfitOwner={self:true};Atelier.change(this,this.outfitOwner);
  this.teeth=spec.teeth.clone();face.add(this.teeth);this.teeth.visible=false;
  face.position.copy(new V(...spec.eye)).sub(new V(0,.045,.063).multiplyScalar(f));face.scale.setScalar(f);
  if(typeof ReadingFrames!=='undefined')ReadingFrames.attach(face,id);
  this.bones.head.add(face);this.portrait=face;
  Expressions.setup(this);
  if(this.guest)GuestCast.dress(this);
  this.materials=[];
  this.root.traverse(o=>{
   if(!o.isMesh)return;
   o.frustumCulled=false;o.receiveShadow=true;
   const m=o.material=o.material.clone();this.materials.push(m);Wardrobe.shade(this,m);if(this.guest)GuestCast.surface(this,m)
  });
  if(this.kit)TeamKit.set(this,{self:true});
  this.fingers=Wardrobe.bones.filter(n=>n.includes('_0'));
  this.a=new V();this.b=new V();this.c=new V();this.d=new V();this.e=new V();
  this.r=new T.Quaternion();this.k=new T.Matrix4();
  this.up=new V(0,1,0);this.one=new V();
  this.scale=new V(this.s,this.s,this.s)
 }
 set(id,color){
  if((this.guest||this.fit)===id){this.clothing.value.set(color);return this}
  const root=this.root.parent;this.dispose();return new ActionLook(root,id,color)
 }
 orient(n,q,i,o,sz=this.s){
  const f=q.frames,a=i*12;
  const m=this.bones[n].matrix;
  m.set(f[a],f[a+4],f[a+8],o.x,f[a+1],f[a+5],f[a+9],o.y,f[a+2],f[a+6],f[a+10],o.z,0,0,0,1);
  m.scale(this.one.setScalar(sz));return m
 }
 shaft(n,n2,start,end,hand=false){
  const dir=this.a.subVectors(this.bind[n2],this.bind[n]);
  const to=this.b.subVectors(end,start),ratio=hand?this.s:to.length()/Math.max(.001,dir.length());
  this.r.setFromUnitVectors(dir.normalize(),to.normalize());
  const m=this.bones[n].matrix;
  m.makeRotationFromQuaternion(this.r);
  // Scale only along the long axis. The two transverse axes keep their
  // thickness when a reach extends to the wheel or a rail.
  const x=dir.x,y=dir.y,z=dir.z,k=clamp(ratio,.73,1.51)-this.s,S=this.s;
  this.k.set(S+k*x*x,k*x*y,k*x*z,0,k*y*x,S+k*y*y,k*y*z,0,k*z*x,k*z*y,S+k*z*z,0,0,0,0,1);
  m.multiply(this.k);m.setPosition(start);return m
 }
 carry(n,base){
  const b=this.bones[base].matrix;
  const o=this.e.subVectors(this.bind[n],this.bind[base]).applyMatrix4(b);
  this.bones[n].matrix.copy(b).setPosition(o)
 }
 draw(q,dt,brightness=1){
  const h=this.bind.hips,s=this.s,root=this.root;
  root.matrix.copy(q.root);root.matrixWorldNeedsUpdate=true;root.visible=true;
  this.orient('hips',q,0,q.pelvis);
  for(const n of ['spine','spine1','chest','shoulder_L','shoulder_R']){
   const offset=this.c.subVectors(this.bind[n],h);
   q.transform(1,offset.x*s,offset.y*1.08*s,offset.z*s*.575,this.d);
   this.orient(n,q,1,this.d)
  }
  q.transform(2,0,-.057,-.01,this.d);this.orient('neck',q,2,this.d);
  q.transform(3,0,-.047,-.014,this.d);
  this.orient('head',q,3,this.d);
  for(const l of q.side){
   const u=l.k<0?'_R':'_L';
   this.shaft('thigh'+u,'calf'+u,l.hip,l.knee);
   this.shaft('calf'+u,'foot'+u,l.knee,l.ankle);
   this.orient('foot'+u,q,l.i+2,l.ankle);
   this.carry('toe'+u,'foot'+u);
   q.transform(1,l.k*.191,.458,0,this.c);
   this.shaft('upperarm'+u,'forearm'+u,this.c,l.elbow);
   this.shaft('forearm'+u,'hand'+u,l.elbow,l.wrist);
   this.shaft('hand'+u,'middle_01'+u,l.wrist,l.tip,true)
  }
  for(const n of this.fingers)this.carry(n,'hand'+n.slice(-2));
  Atelier.change(this,this.outfitOwner);
  this.elapsed+=dt;this.brightness=brightness;Expressions.frame(this,null,dt)
 }
 dispose(){
  this.root.removeFromParent();for(const m of this.materials)m.dispose();
  this.skin.dispose()
 }
}
