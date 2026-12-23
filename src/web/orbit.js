'use strict';
// Ring samples are periodic so that the start and end poses agree. Keep the
// target fixed while clearing roof details, nearby terrain and tree crowns.
function orbitPath(d){
 const {x,z,b,stop}=d;
 const limit=D.r-63-Math.max(Math.abs(x),Math.abs(z));
 if(limit<11)return;
 const ground=height(x,z);
 const aim=stop?ground+stop[6]:b?b.y-b.h*.37:ground+5;
 const span=b?Math.max(1,...b.p[0].map(([u,v])=>Math.hypot(x-u,z-v))):0;
 const r=Math.min(limit,clamp(stop?stop[3]:b?span*1.42+b.h*.49+18:86,32,246));
 const base=stop?ground+stop[5]:Math.max(ground+26,aim+r*.5, (b?.y??ground)+.18*r);
 const n=Math.max(236,Math.ceil(r*tau/.92));
 const a0=d.bearing||0,inc=tau/n,step=inc*r,alt=new Float64Array(n);
 const angular=(a)=>((Math.round((a-a0)/inc)%n)+n)%n;
 const at=i=>((i%n)+n)%n;
 for(let i=0;i<n;i++){
  const a=a0+i*inc,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
  let top=Math.max(solidHeight(u,v),solidHeight(u+1.1,v),solidHeight(u-1.1,v),solidHeight(u,v-1.1),solidHeight(u,v+1.1));
  alt[i]=Math.max(base,top+9.2,height(u,v)+19)
 }
 // Test the inner part of each view ray independently of the camera path.
 // A roof can hide the facade even when the camera clears it comfortably.
 // Angle and distance limits prevent high rise neighbours from turning an
 // oblique view into an abrupt top-down shot.
 const subject=b||D.b.find(o=>o.i&&Math.hypot(o.x-x,o.z-z)<16&&inside(x,z,o.p));
 const lower=aim-Math.min(7,subject?.h*.19||2.8);
 const stride=Math.max(1,Math.round(n/216));
 for(let i=0;i<n;i+=stride){
  const a=a0+i*inc,u=Math.sin(a),v=Math.cos(a);
  let h=alt[i];
  for(let fraction=.965;fraction>.31;fraction-=.041){
   const X=x+u*r*fraction,Z=z+v*r*fraction;
   if(subject&&inside(X,Z,subject.p))continue;
   const y=solidHeight(X,Z)+2.25;
   h=Math.max(h,Math.min(lower+(y-lower)/fraction,aim+r*.98));
  }
  alt[i]=h
 }
 for(let [u,v,size,deck] of visibleTrees){
  if(Math.abs(x-u)>r+15||Math.abs(z-v)>r+15)continue;
  const margin=2.15+size*.055;
  if(Math.abs(Math.hypot(u-x,v-z)-r)>margin)continue;
  const j=angular(Math.atan2(u-x,v-z)),h=(deck??height(u,v))+size*.143+4.1;
  for(let q=-Math.ceil(margin/step);q<=Math.ceil(margin/step);q++){
   const f=at(j+q);alt[f]=Math.max(alt[f],h)
  }
 }
 // If an adjacent tower intervenes, start gaining height well before it and
 // soften the crest. The same pass crosses the seam of the ring both ways.
 const slope=step*.244;
 for(let i=0;i<n*2;i++){let j=i%n;alt[j]=Math.max(alt[j],alt[at(j-1)]-slope)}
 for(let i=n*2-1;i>=0;i--){let j=i%n;alt[j]=Math.max(alt[j],alt[at(j+1)]-slope)}
 const w=Math.ceil(n*.039),ys=alt.map((v,i)=>{
  let sum=0;
  for(let j=-w;j<=w;j++)sum+=alt[at(i+j)];
  return sum/(2*w+1)+slope*w*(w+1)/(2*w+1)
 });
 function sample(t){
  const a=a0+t*tau,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
  const q=n*t,j=Math.floor(q),y=lerp(ys[at(j)],ys[at(j+1)],q-j);
  return {p:new V(u,y,v),yaw:-a,pitch:Math.atan2(aim-y,r)}
 }
 return {name:'环绕 · '+d.title,seconds:Math.round(clamp(23+.069*r,24,39)),sample,ring:{x,z,r}}
}
function orbitTarget(){
 if(!destination)return;
 const route=orbitPath(destination);
 if(!route){notice('离场景边缘过近，换一个目标即可环绕');return}
 beginFlyby(route)
}
function showOrbit(c,w,h,x,z,s){
 const orbit=travel?.route?.ring;
 if(!orbit||sketch.editing)return;
 const u=(orbit.x-x)*s+w*.5,v=(orbit.z-z)*s+h*.5,r=orbit.r*s;
 c.save();c.lineWidth=1.65;c.setLineDash([6,4]);c.strokeStyle='#124d4b';
 c.beginPath();c.arc(u,v,r,0,tau);c.stroke();c.strokeStyle='#d0ffbe';c.lineDashOffset=5;c.stroke();
 c.setLineDash([]);c.fillStyle='#fff1a1';c.strokeStyle='#164736';
 c.beginPath();c.arc(u,v,4,0,tau);c.fill();c.stroke();c.restore()
}
