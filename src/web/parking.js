'use strict';
// Predict the two tracks of the rear corners of the vehicle. The independent
// variable is signed rear axle travel in metres, not a fixed number of frames.
const ReversePath={
 pose(car,distance){
  const a=car.spec.rear;
  const k=Math.tan(car.steer)/(a+car.spec.front);
  const theta=-distance*k;
  const s=Math.sin(theta),c=Math.cos(theta);
  const side=Math.abs(k)<1e-7?0:(1-c)/k;
  const along=Math.abs(k)<1e-7?-distance:s/k;
  // The low-speed tyre solver caps lateral speed to 32% of longitudinal
  // speed. At full lock the instantaneous rotation centre shifts forward.
  const offset=Math.min(a,.32/Math.max(1e-7,Math.abs(k)));
  const [x,z]=car.local(side+offset*s,along+(c-1)*offset);
  const angle=car.h+theta;
  return {x,z,angle,dx:Math.sin(angle),dz:-Math.cos(angle)}
 },
 edge(p,right,end){
  return [p.x-p.dz*right-p.dx*end,p.z+p.dx*right-p.dz*end]
 },
 sense(car,contact){
  for(let n=1;n<=25;n++){
   const d=n*.18,p=this.pose(car,d);
   const id=contact(p.x,p.z,p.angle,car);
   if(!id)continue;
   let lo=d-.18,hi=d;
   for(let k=0;k<4;k++){
    const mid=.5*(lo+hi),q=this.pose(car,mid);
    if(contact(q.x,q.z,q.angle,car))hi=mid;else lo=mid
   }
   return {d:lo,id}
  }
  return null
 }
};
class ParkingCamera{
 constructor(cabin){
  this.cabin=cabin;
  this.due=0;this.on=false;this.hud=$('parkCamera');
  const target=this.target=new T.WebGLRenderTarget(480,270);
  target.texture.wrapS=T.RepeatWrapping;target.texture.repeat.x=-1;target.texture.offset.x=1;
  this.camera=new T.PerspectiveCamera(73,16/9,.085,4200);
  // Use the exact same target for the instrument panel and the small HUD.
  this.plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({
   color:0xffffff,map:target.texture,depthTest:false,depthWrite:false,toneMapped:false
  }));
  this.plane.frustumCulled=false;
  this.flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
  this.flat.position.z=.5;
  this.view=new T.Vector4();
  const g=new T.BufferGeometry();
  this.pos=new T.BufferAttribute(new Float32Array(2048*3),3).setUsage(T.DynamicDrawUsage);
  this.tint=new T.BufferAttribute(new Float32Array(2048*3),3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position',this.pos);g.setAttribute('color',this.tint);
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,
   polygonOffsetUnits:-2,polygonOffsetFactor:-2,toneMapped:false,fog:false});
  this.tracks=new T.Mesh(g,m);this.tracks.visible=false;this.tracks.frustumCulled=false;
  // The opaque road batches draw at 18 and terrain at 27. Lay the
  // trajectory on top of paving while keeping real obstacles in front.
  m.userData.parkingGuide=true;
  this.tracks.name='倒车 · 轮廓线';this.tracks.renderOrder=47;
  scene.add(this.tracks);
  this.palette=[0xff3f2f,0xffde41,0x65ffc6,0x18252c].map(v=>new T.Color(v));
  cabin.resources.push(target,this.plane.geometry,this.plane.material,g,m)
 }
 mark(car){
  const half=car.spec.w+.047,end=car.spec.end;
  const pos=this.pos,tint=this.tint;
  let n=0;
  function point(p,u,e=end){
   const [x,z]=ReversePath.edge(p,u,e);
   return [x,Journey.roads.surface(x,z)+.048,z]
  }
  function quad(a,b,c,d,t){
   for(const p of [a,b,c,a,c,d]){
    pos.setXYZ(n,...p);tint.setXYZ(n,t.r,t.g,t.b);n++
   }
  }
  const swatch=d=>this.palette[d<=1?0:d<=2.21?1:2];
  // Count in tenths of metres, keeping a gap at each cross bar.
  let prev=ReversePath.pose(car,.3);
  for(let i=4;i<=47;i++){
   const d=i*.1,p=ReversePath.pose(car,d);
   for(const side of [-1,1]){
    const x=half*side;
    const w=.018+d*.0057;
    const a=point(prev,x-w),b=point(prev,x+w),c=point(p,x+w),e=point(p,x-w);
    quad(a,b,c,e,swatch(d));
    if(i===7||i===19||i===40){
     const a=point(p,x,end-.017-d*.009),b=point(p,x-.35*side,end-.017-d*.009);
     const e=point(p,x,end+.017+d*.009),c=point(p,x-.35*side,end+.017+d*.009);
     quad(a,b,c,e,swatch(d))
    }
   }
   prev=p
  }
  this.tracks.geometry.setDrawRange(0,n);
  for(const a of [pos,tint]){a.clearUpdateRanges();a.addUpdateRange(0,n*3);a.needsUpdate=true}
  const sensed=this.warning=ReversePath.sense(car,Journey.contact);
  const label=sensed?sensed.id+' · '+(sensed.d<.1?'请停车':sensed.d.toFixed(1)+' m'):'观察车后';
  if(this.label!==label){
   this.label=label;
   $('parkHint').textContent=label;
   this.hud.dataset.level=!sensed?'ready':sensed.d<1.16?'close':'warn'
  }
 }
 stop(){
  if(!this.on)return;
  this.on=false;this.hud.hidden=true;document.body.classList.remove('reversing');
  if(this.cabin.reverseScreen)this.cabin.reverseScreen(null);
  else{const map=this.cabin.items[3];map.o.material.map=map.tex}
  this.cabin.cooldown=0
 }
 frame(dt){
  const car=this.cabin.car;
  if(!Journey.driving||car.gear!==-1||mapOpen||SocialView.inCar||which)return this.stop();
  if(!this.on){
   this.on=true;this.hud.hidden=false;document.body.classList.add('reversing');
   this.due=0;
   if(this.cabin.reverseScreen)this.cabin.reverseScreen(this.target.texture);
   else this.cabin.items[3].o.material.map=this.target.texture
  }
  this.due-=dt;
  if(this.due>0&&Math.abs(this.lastSteer-car.steer)<.046)return;
  this.due=[.087,.058,.042][quality];this.lastSteer=car.steer;
  const w=[352,480,640][quality];
  if(w!==this.target.width)this.target.setSize(w,w*9/16);
  const r=this.camera,display=this.cabin.display;
  const y=car.type==='suv'?1.02:car.type==='sport'?.722:.853;
  r.position.copy(display.body.localToWorld(new V(0,y,-car.spec.end+.048)));
  r.quaternion.copy(display.root.quaternion);r.rotateX(-.53);r.updateMatrixWorld();
  this.mark(car);
  const old=renderer.getRenderTarget(),sunState=renderer.shadowMap.needsUpdate;
  const body=display.body.visible,skyPos=sky.position.clone();
  try{
   renderer.shadowMap.needsUpdate=false;display.body.visible=false;
   this.tracks.visible=true;sky.position.copy(r.position);
   renderer.setRenderTarget(this.target);renderer.clear();StreetView.render(r,1)
  }finally{
   renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=sunState;
   display.body.visible=body;sky.position.copy(skyPos);this.tracks.visible=false
  }
 }
 show(){
  if(!this.on||this.hud.hidden||document.body.classList.contains('clean')||renderer.getRenderTarget())return;
  const b=this.hud.getBoundingClientRect();
  if(!b.width||!b.height)return;
  const oldClear=renderer.autoClear,reset=renderer.info.autoReset;
  renderer.getViewport(this.view);
  try{
   renderer.info.autoReset=false;renderer.autoClear=false;
   renderer.setViewport(b.left,innerHeight-b.bottom,b.width,b.height);
   renderer.render(this.plane,this.flat)
  }finally{
   renderer.setViewport(this.view);renderer.autoClear=oldClear;renderer.info.autoReset=reset
  }
 }
 dispose(){this.stop();this.tracks.removeFromParent()}
}
