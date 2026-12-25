'use strict';
// Consistent enter / exit across games. Never swallow typing or activation of
// an intentionally keyboard-focused control.
const VehicleAction=Object.freeze({
 label:'F / Enter',
 matches(e){
  return ['KeyF','Enter','NumpadEnter','KeyV'].includes(e.code)
 },
 editing(e){
  const t=e.target;
  return e.defaultPrevented||e.isComposing||e.keyCode===229||e.metaKey||e.ctrlKey||e.altKey||
   !!(t?.isContentEditable||t?.closest?.('input,textarea,select,[role=textbox]'))||
   !!(e.key==='Enter'&&t?.closest?.('button:focus-visible,a:focus-visible,[role=button]:focus-visible'))
 },
 nearest(p,vehicles){
  let best=null,d=Infinity;
  for(const q of vehicles){
   if(!q||!q.pos||q.disabled)continue;
   const dx=p.x-q.pos.x,dz=p.z-q.pos.z;
   const dy=Math.abs((p.y??0)-(q.pos.y??0));
   if(dy>q.ceiling)continue;
   const dist=Math.hypot(dx,dz);
   if(dist>q.range)continue;
   const a=q.anchor||q.pos;
   const rank=Math.hypot(p.x-a.x,p.z-a.z,dy);
   if(rank<d){d=rank;best={...q,rangeNow:dist,doorNow:rank}}
  }
  return best
 },
 key(e,fn){
  if(!this.matches(e)||this.editing(e))return false;
  e.preventDefault();if(!e.repeat)fn();return true
 }
});
