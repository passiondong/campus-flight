'use strict';
// A separate lens for a conversation. The body and its logical viewing direction
// stay where the player left them. Switching the lens never changes road contacts.
const SocialView={
 lens:null,subject:null,active:false,lastView:null,
 get inCar(){return !!(which==='talk'&&Journey.driving&&StreetLife.hold?.aboard&&Companion.seat)},
 eye(rig){
  const spec=Wardrobe.models.get(rig.fit);
  let v=spec?new V(...spec.eye):new V(0,.089,.075);
  return rig.bones.head.localToWorld(v)
 },
 frame(dt){
  this.active=false;
  if(which!=='talk'||!StreetLife.hold||mapOpen){SocialMotion.release(dt);this.subject=null;return}
  const person=StreetLife.hold,seated=this.inCar;
  const rig=seated?Companion.seat.person:person.rig;
  if(!rig||!rig.bones.head)return;
  const fresh=this.subject!==person;
  const cam=this.lens??=camera.clone();
  const at=this.eye(rig);
  this.subject=person;
  if(fresh)this.rest=at.clone();
  this.rest.lerp(at,1-Math.exp(-dt*4.62));
  const compact=(innerWidth<=740||matchMedia('(pointer:coarse)').matches)&&!(innerHeight<=500&&innerWidth>=600),ratio=innerWidth/innerHeight;
  const p=this.rest.clone();
  let pos=new V(),FOV;
  if(seated){
   const kind=Journey.car.type,h=kind==='sl63'?1.065:kind==='sport'?.998:kind==='suv'?1.356:1.199;
   const road=Journey.display.body;
   pos.copy(road.localToWorld(new V(.262,h+.082,kind==='sl63'?.185:kind==='sport'?.174:kind==='suv'?.241:.085)));
   FOV=compact?64:49;
   p.y-=.087;
  }else if(person.seated&&person.desk){
   // Leave the camera on the reader's side of the desk partition. When
   // approached from behind it follows the turn of the face, not the chair.
   const gaze=clamp(rig.gaze||0,-.68,.68);
   const angle=rig.heading+gaze+.269*Math.cos(gaze*2.1);
   const d=person.indoor?.766:.978;
   pos.copy(p);pos.x+=Math.sin(angle)*d;pos.z-=Math.cos(angle)*d;
   pos.y+=person.indoor?.084:.129;
   p.y-=compact?.088:.111;
   FOV=2*Math.atan2(compact?.44:.39,d)*180/PI;
   if(Avatar.rig)Avatar.rig.root.visible=false
  }else if(person.vendor){
   const r=Venues.canteen;
   const u=Venues.local(r.site,at);
   pos.copy(r.v(u.x-.116,u.y+.124,u.z+1.01));
   p.y-=.129;FOV=compact?61:50;
   if(Avatar.rig)Avatar.rig.root.visible=false
  }else{
   const toward=new V().subVectors(camera.position,p);
   const dy=toward.y;toward.y=0;
   const d=toward.length();
   if(d<.24)return;
   toward.multiplyScalar(1/d);
   const lean=new V(-toward.z,0,toward.x);
   const range=clamp(d-.23,1.029,1.63);
   let far=0;
   for(let i=.36;i<range+.1;i+=.101){
    const probe=p.clone().addScaledVector(toward,i).addScaledVector(lean,i*.166);
    probe.y+=.059;
    if(solidHeight(probe.x,probe.z,probe.y)>probe.y-.131||ceilingAt(probe.x,probe.z,probe.y)<probe.y+.171)break;
    far=i
   }
   if(far<.553)return;
   pos.copy(p).addScaledVector(toward,far).addScaledVector(lean,far*.166);
   pos.y+=clamp(dy*.29,.04,.154);
   FOV=clamp(2*Math.atan2(.468,far)*180/PI,32.7,64);
   if(compact)FOV+=9;
   p.y-=.154;
   // Only this lens hides the near shoulder, the sky and mirrors remain unaffected.
   if(Avatar.rig)Avatar.rig.root.visible=false
  }
  cam.near=.046;cam.far=camera.far;cam.aspect=ratio;cam.fov=FOV;
  cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(p);
  if(rig.focus&&!SocialMotion.frame(rig,person,pos,dt)){
   const local=rig.bones.head.worldToLocal(pos.clone());
   const target=local.sub(new V(...Wardrobe.models.get(rig.fit).eye)).normalize();
   const g=rig.focus.value;
   const life=rig.elapsed+(rig.seed||.4);
   const aside=clamp((Math.cos(life*1.396)-.89)*11,0,1);
   const gaze=aside*aside*(3-2*aside);
   const side=Math.sin(life*.73)>0?-1:1;
   g.x=clamp(lerp(g.x,.0116*target.x+gaze*.0021*side,.56),-.0042,.0042);
   g.y=clamp(lerp(g.y,.0095*target.y-gaze*.00081,.58),-.0027,.0031)
  }
  const shift=compact?0:-Math.min(232,innerWidth*.146);
  cam.setViewOffset(innerWidth,innerHeight,shift,compact?innerHeight*.14:0,innerWidth,innerHeight);
  cam.updateProjectionMatrix();cam.updateMatrixWorld();
  this.focusLength=Math.max(.33,-at.applyMatrix4(cam.matrixWorldInverse).z);
  this.active=true
 },
 clear(){this.subject=null;this.active=false}
};
