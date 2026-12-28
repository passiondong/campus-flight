'use strict';
// Find an exit before gaining altitude. Re-use the demonstrated paths in halls,
// then search for a direct way out of covered walkways and porticos.
function clearSky(p,r=.7){
 if(solidHeight(p.x,p.z)>p.y-.48)return false;
 if(!r)return true;
 for(let [x,z] of [[r,0],[-r,0],[0,r],[0,-r]])if(solidHeight(p.x+x,p.z+z)>p.y-.28)return false;
 return true
}
function freePoint(x,y,z){
 return y>=height(x,z)+1.42&&solidHeight(x,z,y+.13)<y-.56&&ceilingAt(x,z,y)>y+.1
}
function walkableChord(a,b,width=.19){
 const n=Math.ceil(a.distanceTo(b)/.29);
 for(let j=1;j<=n;j++){
  const f=j/n,x=lerp(a.x,b.x,f),z=lerp(a.z,b.z,f),y=lerp(a.y,b.y,f);
  if(!freePoint(x,y,z))return false;
  if(!width||j===1)continue;
  if(!freePoint(x+width,y,z)||!freePoint(x-width,y,z)||!freePoint(x,y,z+width)||!freePoint(x,y,z-width))return false
 }
 return true
}
function exitThroughDoor(p){
 for(let route of flybys[D.k]){
  if(route.campus)continue;
  const b=D.b.find(b=>b.id===route.id);
  if(!b||Math.hypot(p.x-b.x,p.z-b.z)>150)continue;
  const sample=flightCurve(route),n=140;
  let ps=Array.from({length:n+1},(_,i)=>sample(i/n).p);
  let ix=ps.map((pt,i)=>[i,pt.distanceTo(p)]).filter(v=>v[1]<39).sort((a,b)=>a[1]-b[1]);
  if(!ix.length)continue;
  let nearest=ix.find(([i,d])=>walkableChord(p,ps[i]));
  if(!nearest)continue;
  const start=nearest[0];
  let exits=[];
  for(let delta of [-1,1]){
   let path=[p],d=0;
   for(let j=start;j>=0&&j<=n;j+=delta){
    let a=ps[j],prev=path.at(-1);
    if(!walkableChord(prev,a,.16))break;
    d+=a.distanceTo(prev);path.push(a);
    if(clearSky(a,1.7)){exits.push({d,path});break}
   }
  }
  if(exits.length)return exits.sort((a,b)=>a.d-b.d)[0].path
 }
 return null
}
function exitPath(p,other){
 if(clearSky(p,0))return [p];
 let through=exitThroughDoor(p);
 if(through)return through;
 let initial=Math.atan2(other.z-p.z,other.x-p.x),best=null,limit=90;
 for(let j=0;j<40;j++){
  let a=initial+(j%2?1:-1)*Math.ceil(j/2)*tau/40,dx=Math.cos(a),dz=Math.sin(a),prev=p;
  for(let d=.58;d<limit;d+=.58){
   const x=p.x+d*dx,z=p.z+d*dz;
   const q=new V(x,Math.max(p.y,height(x,z)+1.85),z);
   if(!walkableChord(prev,q,.14))break;
   if(clearSky(q,1.3)&&walkableChord(p,q,.16)){limit=d;best=q;break}
   prev=q
  }
 }
 return best?[p,best]:null
}
function corridor(points){
 let dl=[0];
 for(let i=1;i<points.length;i++)dl.push(dl.at(-1)+points[i].distanceTo(points[i-1]));
 const L=dl.at(-1);
 const at=t=>{
  let d=clamp(t,0,1)*L,i=1;
  while(i<dl.length-1&&dl[i]<d)i++;
  return points[i-1].clone().lerp(points[i],(d-dl[i-1])/Math.max(.00001,dl[i]-dl[i-1]))
 };
 return {time:L>.01?clamp(.64+L/19,.65,4.12):0,at}
}
const smoothFlight=u=>u*u*(3-2*u);
function overflight(A,B){
 // The first and last parts of this curve are vertical. This leaves room for
 // climbing past parapets even when the start point is very close to a wall.
 let d=Math.hypot(A.x-B.x,A.z-B.z),peak=Math.min(113,d*.164);
 const n=Math.max(18,Math.ceil(d/1.28));
 for(let j=1;j<n;j++){
  let t=j/n,u=.126+.748*t;
  let x=lerp(A.x,B.x,t),z=lerp(A.z,B.z,t);
  let clearance=solidHeight(x,z)+Math.min(8,d*.16+1.65);
  peak=Math.max(peak,(clearance-lerp(A.y,B.y,t))/Math.sin(PI*u))
 }
 return t=>{
  let u=clamp((t-.126)/.748,0,1);
  let p=A.clone().lerp(B,u);p.y+=Math.sin(PI*t)*peak;return p
 }
}
function planTravel(v,seconds){
 const start=camera.position.clone(),end=v.p,y0=yaw,p0=pitch;
 const dy=Math.atan2(Math.sin(v.yaw-yaw),Math.cos(v.yaw-yaw));
 let a=exitPath(start,end),b=exitPath(end,start);
 // A viewpoint saved with collision disabled can be inside a solid mesh.
 // In that case cut to the view, avoiding a fly-through of the wall.
 if(!a||!b)return {t:0,duration:.24,cut:true,sample:t=>t<.5?{p:start,yaw:y0,pitch:p0}:v};
 const A=corridor(a),B=corridor(b),sky=overflight(a.at(-1),b.at(-1));
 const duration=seconds+A.time+B.time;
 return {t:0,duration,exit:A.time,entry:B.time,sample(t){
  let now=t*duration,u=clamp((now-A.time)/seconds,0,1);
  let p;
  if(A.time&&now<A.time)p=A.at(smoothFlight(now/A.time));
  else if(B.time&&now>duration-B.time)p=B.at(smoothFlight((duration-now)/B.time));
  else p=sky(A.time||B.time?smoothFlight(u):lerp(u,smoothFlight(u),.55));
  const s=smoothFlight(.3*t+.7*u);
  return {p,yaw:y0+dy*s,pitch:lerp(p0,v.pitch,s)-Math.sin(PI*u)*.115}
 }}
}

