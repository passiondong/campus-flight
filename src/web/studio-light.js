'use strict';
// The fitting room leases a real walking rig, including the seasonal layers,
// hands, facial controls and the same foot solver used in the campus scene.
const PortraitStudio={
 lights(scene){
  scene.add(new T.HemisphereLight(0xfff9ed,0xdac9c7,1.31));
  for(const [tone,power,x,y,z] of [
   [0xffeddf,2.36,-3.4,4.2,5.58],[0xb0eaff,2.47,2.1,2.5,-3.1],
   [0xd9e9ff,.624,3.1,1.16,2.11],[0xffc9ab,.69,-2.5,2,-1.31]
  ]){
   const l=new T.DirectionalLight(tone,power);
   l.position.set(x,y,z);scene.add(l)
  }
 },
 release(room){
  if(room.model)ActorArt.release(room.model);
  room.model=null;room.person=null
 },
 select(room,face,accent){
  if((room.model?.guest||room.model?.fit)===face){
   room.person.accent=accent;room.model.clothing.value.set(accent);
   room.person.outfit=room.outfit??0;room.model.dress();
   return
  }
  this.release(room);
  const model=Wardrobe.models.get(face),id=PlayerStyle.ids.indexOf(face);
  const p=room.person={id:'preview',self:true,face,name:PlayerStyle.names[id],model:'walker',
   outfit:room.outfit??0,indoor:!!(typeof walking!=='undefined'&&walking&&Venues.current),
   x:0,y:0,z:0,h:PI,step:.22+id*.169,accent,shadow:false,studio:true,studioFocus:{x:0,y:0},
   pose:'idle',pace:0,gaitSpeed:0,cycle:0,tilt:0,strafe:0,front:1,strength:0};
  const a=room.model=ActorArt.get('walker',p);
  a.style(p);room.scene.add(a.root);
  p.frameScale=clamp(a.legScale,.81,1.14);
  p.bodyHeight=model.joints.head[1]+.183*model.faceScale;
  room.nextWave=0;
  this.pose(room,0,true);
  a.mood.value.set(0,0,.616,.176);

 },
 pose(room,dt,reset=false){
  const p=room.person,a=room.model;if(!p)return;
  const near=room.pose===1,run=room.pose===2,walk=room.pose===3;
  const rate=run?5.31:walk?1.46:0;
  const t=room.hold?0:dt*(room.slow?.33:1);
  if(reset||t>0){
   if(reset){
    p.gaitSpeed=p.pace=rate;p.strength=Number(rate>0);p.jog=run?1:0;
   }else{
    p.pace=Motor.blend(p.pace,rate,16,t);
    if(!rate&&p.pace<.049)p.pace=0;
    Kinesthetics.advance(p,p.pace*t,t,0)
   }
   p.gallery=room.pose===5;
   room.galleryTime=p.gallery?(room.galleryTime||0)+t:0;
   p.galleryTime=room.galleryTime;
   if(room.pose===4){
    room.nextWave=Math.max(0,(room.nextWave||0)-t);
    if(!room.nextWave&&p.pace<.381){
     a.wave();a.waving=2.86;room.nextWave=3.94
    }
   }else a.waving=0;
   const look=Math.atan2(Math.sin(room.angle),Math.cos(room.angle));
   const visible=clamp(1.94-Math.abs(look),0,1);
   const ease=near?.473:run?.077:walk?.162:.265;
   p.headTurn=visible*clamp(look*ease,-.256,.256);
   p.studioFocus.x=-.00279*Math.sin(look)*visible*(near?1:.61);
   p.studioFocus.y=near?.00018:.00007;
   a.frame(reset?.032:t,p);a.interior.value=0;
   if(reset&&a.mood.value.x>.5){a.elapsed+=.26;a.frame(.016,p)}
  }
 },
 view(room,dt){
  const {model:a,person:p,cam:c}=room;if(!a||!p)return;
  this.pose(room,dt);
  const near=room.pose===1,run=room.pose===2,walk=room.pose===3,wave=room.pose===4,photo=room.pose===5;
  const face=Posture.pos(a,'head');
  const zoom=room.zoom||1;
  const pan=clamp(room.pan||0,-.54,.54)*(1-1/zoom);
  const reserve=room.reserve??.106;
  const manual=1-1/zoom;
  const x=near?face.x:0,z=near?face.z+.012:run?.051:0;
  // Keep the shoes above the mode strip on short displays. For poses,
  // fill the unoccluded frame from the upper thigh to just above the hair.
  const base=run?1.331:wave?1.402:1.258;
  const minH=run?1.192:wave?1.233:1.119;
  const wide=run?.915:wave?.832:walk?.716:.537;
  const frame=near?Math.max(.509,.296/c.aspect)/p.bodyHeight:
   photo?Math.max(.739/(1-reserve),.578/c.aspect):Math.max(base,minH/(1-reserve),wide/c.aspect);
  const span=frame*p.bodyHeight/zoom;
  const y=near?face.y+.018+.316*pan:
   p.bodyHeight*((photo?.696:wave?.539:run?.483:.5)+pan+(photo?.165:.228)*manual);
  const target=y-.5*reserve*span;
  const d=span*.5/Math.tan(c.fov*Math.PI/360);
  let look=room.center;
  if(!look){look=room.center=new V(x,target,z);room.orbit=d}
  const e=1-Math.exp(-dt*(near?15:11));
  look.x=lerp(look.x,x,e);look.y=lerp(look.y,target,e);look.z=lerp(look.z,z,e);
  room.orbit=lerp(room.orbit,d,e);
  c.position.set(look.x-Math.sin(room.angle)*room.orbit,look.y+(near?.036:.184),look.z+Math.cos(room.angle)*room.orbit);
  c.lookAt(look);
  room.r.render(room.scene,c)
 }
};
