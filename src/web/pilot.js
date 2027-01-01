'use strict';
// Optional walk-through links let a browser user walk with W alone.
// Ctrl+W is reserved by desktop browsers. Standard game links stay unchanged.
const campusWalkPace=new URLSearchParams(location.search).get('pace')==='walk';
let solid=true,walking=false,boost=.9,tiltBank=0,joystickLook=false,walkPhase=0;
const solidHeight=(x,z,eye=Infinity,sweep=null)=>{
 let y=EngineSection.ground(x,z,eye);
 const spans=sweep?sweep.parts:partsIndex?.get(partCell(x,z));
 if(spans)for(let p of spans){
  if(p.x>x||p.X<x||p.z>z||p.Z<z)continue;
  if(p.bot>eye+.36){
   if(sweep&&!p.deck&&p.bot-.38<eye+.2&&inRing(x,z,p.p))return Infinity;
   continue
  }
  if(inRing(x,z,p.p))y=Math.max(y,p.deck?p.deck(x,z):p.top)
 }
 for(let b of sweep?sweep.buildings:nearby(x,z)){
  if(b.detailed||!inside(x,z,b.p))continue;
  if(b.parts){
   for(let f of b.parts)if(inside(x,z,f.p))y=Math.max(y,b.y-b.h+f.h);
   continue
  }
  y=Math.max(y,b.y+(b.id===158043094?2:1.5))
 }
 if(D.k==='ntu'){
  let a=(x-229.25)*.775-(z-662.36)*.631,b=(z-662.36)*.775+(x-229.25)*.631;
  if(Math.abs(b)<.7&&(Math.abs(Math.abs(a)-2.64)<.47||Math.abs(Math.abs(a)-6.43)<.47))y=Math.max(y,height(229.25,662.36)+8.8);
  if(Math.hypot(x-173.96,z-593.86)<2.52)y=Math.max(y,height(173.96,593.86)+10);
 }
 if(D.k==='xdu'){
  let d=Math.hypot(x-clockPoint[0],z-clockPoint[1]);
  if(d<1.12&&eye>height(...clockPoint)+47)y=Math.max(y,height(...clockPoint)+74.8)
 }
 return y
};
function walkMode(enable){
 if(!enable&&Venues.lift?.moving)Venues.lift.abort();
 if(QuickTravel.active){if(enable)QuickTravel.dock.choose('walk');else QuickTravel.leave();return}
 if(RotorFlight.active){if(enable)CampusAccess.act();else RotorFlight.dismiss();return}
 if(window.Hoops?.active)Hoops.exit(true);
 if(window.Riding?.active)Riding.stop();
 if(window.Aquatics?.active)Aquatics.finish(false,true);
 if(Journey.driving){CampusAccess.act();return}
 Venues.stand();
 walking=enable;
 if(walking)Avatar.start();else Avatar.clear();
 Journey.hud();
 $('walk').classList.toggle('active',walking);
 $('walk').title=walking?'恢复飞行 (G)':'落地漫步 (G)';
 if(!walking)return;
 manual();let p=camera.position;
 let y=height(p.x,p.z);
 if(!validLanding(p.x,p.z,p.y)){
  let free;
  for(let r=2;r<=340&&!free;r+=r<40?2:6){
   for(let i=0;i<20;i++){
    let a=i*tau/20+yaw,u=p.x+Math.sin(a)*r,w=p.z-Math.cos(a)*r;
    if(validLanding(u,w)){free=[u,w];break}
   }
  }
  if(free){p.x=free[0];p.z=free[1]}
  else{walkMode(false);notice('附近没有合适的落点，请飞到岸边再试');return}
 }
 p.y=pedestrianY(p.x,p.z,true,p.y)+1.78;pitch=-.06;velocity.set(0,0,0);speed=0;prev.copy(p);
 notice('漫步模式　·　按 G 或 E 恢复飞行')
}
function collide(position,delta){
 const steps=Math.min(150,1+Math.floor(delta.length()/(walking?.31:1.8)));
 const dx=delta.x/steps,dy=delta.y/steps,dz=delta.z/steps;
 let block=false;
 for(let i=0;i<steps;i++){
  let x=position.x,z=position.z;
  let top=solidHeight(x,z,position.y),base=height(x,z);
  let limit=position.y+.16;
  let allowed=(a,b)=>{
   if(!solid&&!walking)return true;
   if(walking){
    if(Venues.contact(a,b,position.y)||window.StreetLife?.blocked?.(a,b,position.y))return false;
    let h=pedestrianY(a,b,true,position.y);
    if(h===null||Math.abs(h+1.78-position.y)>.65)return false;
    const obstacle=solidHeight(a,b,h+1.78);
    return obstacle<h+.43
   }
   let next=solidHeight(a,b,position.y);
   if(next<height(a,b)+.28||next+.48<limit)return true;
   return next<=top+.1&&top>base+1&&top>position.y
  };
  if(allowed(x+dx,z+dz)){position.x+=dx;position.z+=dz}
  else if(allowed(x+dx,z)){position.x+=dx;block=true}
  else if(allowed(x,z+dz)){position.z+=dz;block=true}
  else block=true;
  if(walking)position.y=(pedestrianY(position.x,position.z,true,position.y)??height(position.x,position.z))+1.78;
  else{
   let floor=height(position.x,position.z)+1.8;
   let upper=Infinity;
   if(solid){
    floor=Math.max(floor,solidHeight(position.x,position.z,position.y)+1.26);
    if(dy>0)upper=ceilingAt(position.x,position.z,position.y)
   }
   position.y=clamp(position.y+dy,floor,Math.max(floor,upper))
  }
 }
 return block
}
function pilotStep(dt,u,v,h,turn){
 if(WalkUp.step(dt,u||v||h||turn))return;
 if(walking&&Venues.lift?.moving){Venues.lift.step(dt);return}
 if(window.Hoops?.active){Hoops.step(dt);return}
 if(Riding.active){Riding.tick(dt,u,v,h);return}
 if(window.Aquatics?.active){Aquatics.step(dt,u,v);return}
 if(Venues.seat){
  if(u||v||h)Venues.stand();
  else{velocity.set(0,0,0);camera.position.copy(Venues.seat.point);return}
 }
 if(walking&&h>0)walkMode(false);
 const pos=camera.position;
 let fast=stick.turbo||key.has('ShiftLeft')||key.has('ShiftRight');
 const slow=key.has('ControlLeft')||key.has('ControlRight');
 let sp=walking?(Mealtime.carrying?(fast?2.08:slow?1.04:1.583):slow?1.44:fast?5.91:campusWalkPace?1.44:Venues.current?1.71:3.28):boost*(fast?146:clamp((pos.y-height(pos.x,pos.z))*.32+12,12,68));
 let aim=(joystickLook||flyAhead)&&!walking;
 let f=aim?Math.cos(pitch):1;
 const target=new V(Math.sin(yaw)*v*f+Math.cos(yaw)*u,walking?0:h+(aim?v*Math.sin(pitch):0),Math.sin(yaw)*u-Math.cos(yaw)*v*f);
 target.clampLength(0,1).multiplyScalar(sp);
 velocity.lerp(target,1-Math.exp(-(walking?12:8)*dt));
 if(velocity.lengthSq()<.0001)velocity.set(0,0,0);
 const move=velocity.clone().multiplyScalar(dt);
 if(move.lengthSq()>.000001||walking)collide(pos,move);
 if(walking)walkPhase+=Math.hypot(move.x,move.z)*2.8;
 tiltBank=lerp(tiltBank,walking?0:clamp(-u*.024-turn*.014,-.05,.05),1-Math.exp(-dt*5))
}
function scrollMove(e){
 if(Venues.lift?.moving){e.preventDefault();return}
 if(QuickTravel.active){e.preventDefault();return}
 if(window.Hoops?.active){e.preventDefault();return}
 if(Riding.active){e.preventDefault();return}
 if(window.Aquatics?.active){e.preventDefault();return}
 if(!window.ready||e.ctrlKey||e.metaKey)return;
 if(RotorFlight.active){e.preventDefault();RotorFlight.zoom=clamp(RotorFlight.zoom+e.deltaY*.00093,.62,2.5);return}
 if(Journey.driving){e.preventDefault();Journey.zoom=clamp(Journey.zoom+e.deltaY*.00084,.71,1.52);return}
 e.preventDefault();manual();
 let p=camera.position;
 if(walking)walkMode(false)
 let delta=camera.getWorldDirection(new V()).multiplyScalar(-clamp(e.deltaY,-150,150)*clamp((p.y-height(p.x,p.z))*.0014,.03,.58));
 collide(p,delta);velocity.set(0,0,0)
}
function photo(){
 if(!window.ready)return;
 reflectWater(performance.now(),true);drawScene();
 const link=document.createElement('a');
 link.download=school.en+'-'+(winter?'winter':'summer')+'-'+lights+'-'+Date.now()+'.png';
 renderer.domElement.toBlob(blob=>{
  if(!blob){notice('无法保存当前画面');return}
  let url=URL.createObjectURL(blob);link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),4000);notice('已生成无界面截图')
 },'image/png')
}
function lockFlight(){
 if(document.pointerLockElement){document.exitPointerLock();return}
 if(!el.requestPointerLock){notice('当前浏览器支持拖动环视');return}
 el.requestPointerLock()?.catch(()=>notice('鼠标锁定不可用，可拖动环视'))
}
function pilotSetup(){
 $('walk').onclick=()=>walkMode(!walking);
 $('photo').onclick=photo;
 document.addEventListener('pointerlockchange',()=>{
  joystickLook=document.pointerLockElement===el;
  $('reticle').hidden=!joystickLook;
  if(joystickLook){manual();drag=null;closePanel();notice('鼠标控制航向　·　Esc 退出')}
 });
 document.addEventListener('mousemove',e=>{
  if(!joystickLook)return;
  if(RotorFlight.active){RotorFlight.orbit(e.movementX*.66,-e.movementY*.66);return}
  yaw+=e.movementX*.0025;pitch=clamp(pitch-e.movementY*.0025,-1.52,1.43);manualTime=performance.now()
 });
 document.addEventListener('pointerlockerror',()=>notice('请使用拖动环视'));
}
