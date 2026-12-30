'use strict';
// The same curved glass and interior stay on the vehicle in all three views.
// Rain, rear video surfaces and a small dynamic instrument atlas are overlays.
class SLWindshield extends RainGlass{
 point(x,v,offset=0){
  const t=v/.952,q=x/(.853-.147*t);
  return [q*(.79-.135*t),.865+.478*t-(.009+.027*t)*q*q+offset,
   .717-.831*t-.15*q*q*(1-.52*t)-.021*Math.sin(PI*t)+offset-.003]
 }
}
class SLDash{
 constructor(display,car){
  this.display=display;this.car=car;this.resources=[];
  this.wake=this.cooldown=-1;
  const sl=display.roadster;
  this.instruments=sl.screen;
  this.fullPanel=sl.screen.map;
  this.shell=new T.Group();this.shell.name='SL · cockpit overlays';
  sl.body.add(this.shell);this.shell.visible=false;
  this.glass=new SLWindshield(this);
  this.mirrors=[];
  const surface=(parent,p,s)=>{
   const m=new T.Group();
   m.position.set(...p);m.scale.set(...s);m.visible=false;
   parent.add(m);this.mirrors.push(m);return m
  };
  this.mirrorPlane=surface(sl.rearMirror,[0,0,-.002],[.849,.819,1]);
  this.mirrorSlots=sl.slots.map(frame=>surface(frame,[0,-.007,-.078],[.966,.875,1]));
  this.track=c=>this.navigation(c)
 }
 mirror(dt){RoadCockpit.prototype.mirror.call(this,dt)}
 reverseScreen(tex){
  if(!this.rearLCD&&tex){
   const m=new T.MeshBasicMaterial({map:tex,toneMapped:false});
   const g=new T.PlaneGeometry(.18,.103);
   const o=this.rearLCD=new T.Mesh(g,m);
   o.rotation.y=PI;o.position.set(0,.004,-.024);
   this.display.roadster.console.node.add(o);this.resources.push(g,m)
  }
  if(this.rearLCD)this.rearLCD.visible=!!tex
 }
 navigation(c){
  const b=this.car;
  c.save();c.translate(814,282);c.rotate(-b.h);
  const scale=1.52;
  for(const e of Journey.roads.edges){
   const x=e.a.x-b.x,z=e.a.z-b.z;
   if(x*x+z*z>276*276)continue;
   c.lineCap='round';c.lineWidth=Math.max(3,scale*e.w);c.strokeStyle=e.name?'#436270':'#2d4956';
   c.beginPath();c.moveTo(x*scale,z*scale);c.lineTo((e.b.x-b.x)*scale,(e.b.z-b.z)*scale);c.stroke()
  }
  const route=Journey.route;
  if(Journey.objective&&route){
   c.lineJoin='round';c.beginPath();c.moveTo(0,0);
   for(const e of route.edges){
    if(e.t+e.l<(route.progress||0))continue;
    if(e.t>(route.progress||0)+290)break;
    c.lineTo((e.x+e.c*e.l-b.x)*scale,(e.z+e.s*e.l-b.z)*scale)
   }
   c.lineWidth=11;c.strokeStyle='#5deadc';c.stroke()
  }
  c.restore()
 }
 // In the chase view the entire dashboard fits in a few dozen pixels.
 // Keep the same animated gauges and route at 1/16 the upload size. Do
 // not resize a live WebGL texture or touch the original cockpit atlas.
 refreshPanel(full=true){
  const car=this.car,sl=this.display.roadster;
  if(!full&&!this.smallPanel){
   const c=document.createElement('canvas');c.width=256;c.height=128;
   c.getContext('2d').scale(.25,.25);
   this.smallPanel=new T.CanvasTexture(c);
   this.smallPanel.colorSpace=this.fullPanel.colorSpace;
   this.smallPanel.anisotropy=this.fullPanel.anisotropy
  }
  this.instruments.map=full?this.fullPanel:this.smallPanel;
  sl.drawScreen(Math.abs(car.v*3.6),car.rpm,car.gear<0?-1:car.ratio,this.track,lights==='night')
 }
 frame(dt,inside){
  const car=this.car,sl=this.display.roadster;
  inside=inside&&!key.has('KeyQ');
  if(inside!==this.shell.visible){
   this.shell.visible=inside;for(const o of this.mirrors)o.visible=inside;
   this.cooldown=this.wake=-1
  }
  if(car.gear<0&&!this.parking)this.parking=new ParkingCamera(this);
  this.parking?.frame(dt);
  this.cooldown-=dt;
  if(this.cooldown<=0&&(inside||Journey.cam===0&&sl.roof<.72)){
   this.cooldown=inside?(quality===0?.108:.066):.54;
   this.refreshPanel(inside||!FramePace.adaptive||quality===2)
  }
  if(!inside)return;
  this.glass.frame(dt,car.v);
  this.mirror(dt)
 }
 dispose(){
  this.instruments.map=this.fullPanel;
  this.smallPanel?.dispose();this.smallPanel=null;
  this.picture?.dispose();this.parking?.dispose();this.rearLCD?.removeFromParent();
  for(const o of this.mirrors)o.removeFromParent();
  FleetArt.detach(this.shell,this.resources)
 }
}
