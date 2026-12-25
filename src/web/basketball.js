'use strict';
// Free throw dynamics in the local court frame. Relative y=0 is the floor.
// Time is integrated at a fixed 240 Hz even on the low-power rendering preset.
const FreeThrow={
 gravity:9.80665,dt:1/240,
 zones:[['罚球线',0,7.91],['左侧肘区',-2.512,7.872],['右侧肘区',2.512,7.872],['侧翼',-4.791,8.401],['弧顶三分',0,5.173]],
 stance(i,sign){
  const [name,x0,z0]=this.zones[Math.min(4,i>>1)];
  const x=-x0*sign,z=z0*sign;
  const a=Math.atan2(-x,z-sign*BASKET.z),range=Math.hypot(x,z-sign*BASKET.z);
  return {x,z,a,sign,name,range}
 },
 point(spot,x,y,z){
  const c=Math.cos(spot.a),s=Math.sin(spot.a);
  return {x:spot.x-x*c+z*s,y,z:spot.z-x*s-z*c}
 },
 launch(spot,delta){
  const b=this.point(spot,-.134,2.054,.428);
  const x=-b.x,z=BASKET.z*spot.sign-b.z,h=BASKET.rim-b.y;
  const d=Math.hypot(x,z),t=1.033+(d-4)*.058;
  const vx=x/t,vy=h/t+.5*this.gravity*t,vz=z/t;
  // No trajectory correction after release. A small timing error changes
  // extension, a very late release sends the ball past the backboard.
  const gain=1+Math.sign(delta)*Math.pow(Math.abs(delta),1.34)*.696;
  return {...b,vx:gain*vx,vy:vy*(1+.59*(gain-1)),vz:vz*gain,
   spin:11.09*gain,angle:0,clock:0,ticks:0,elapsed:0,hitBoard:false,hitRim:0,
   rimReady:false,score:false,floor:0,apex:b.y,sign:spot.sign,delta}
 },
 tick(b,dt){
  b.clock+=Math.max(dt,0);
  const n=Math.floor((b.clock+1e-8)/this.dt);
  for(;b.ticks<n;b.ticks++)this.integrate(b,this.dt)
 },
 bump(b,x,y,z,r,elastic,friction=.987){
  const a=b.x-x,c=b.y-y,d=b.z-z;
  const k=a*a+c*c+d*d;
  if(k>=r*r||k<1e-12)return false;
  const l=Math.sqrt(k),X=a/l,Y=c/l,Z=d/l;
  b.x=x+X*r;b.y=y+Y*r;b.z=z+Z*r;
  const v=b.vx*X+b.vy*Y+b.vz*Z;
  if(v>=0)return false;
  const imp=v*(elastic+friction);
  b.vx=b.vx*friction-X*imp;b.vy=b.vy*friction-Y*imp;b.vz=b.vz*friction-Z*imp;
  b.spin*=.824;return true
 },
 integrate(b,dt){
  const g=this.gravity,r=BASKET.ball,H=BASKET.rim,i=b.sign,goal=i*BASKET.z;
  const before=b.y;b.elapsed+=dt;b.angle+=dt*b.spin;
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt-.5*g*dt*dt;b.vy-=g*dt;
  b.apex=Math.max(b.y,b.apex);
  // Rectangular glass with rounded collision at the edges. Test the rim as
  // a torus by projecting onto its centreline, rather than a 2D target.
  const u=clamp(b.x,-.9,.9),v=clamp(b.y,2.889,3.951);
  if(this.bump(b,u,v,i*BASKET.board,r+.018,.661,.942))b.hitBoard=true;
  let rho=Math.hypot(b.x,b.z-goal);
  if(Math.abs(b.y-H)<.179&&rho>.001){
   const t=BASKET.hoop/rho;
   if(this.bump(b,b.x*t,H,goal+(b.z-goal)*t,r+BASKET.tube,.526,.907))b.hitRim++;
   rho=Math.hypot(b.x,b.z-goal)
  }
  if(!b.score&&!b.floor){
   if(before>H&&b.y<=H&&b.vy<0&&rho<BASKET.hoop-r+.006)b.rimReady=true;
   if(b.rimReady){
    if(b.y>H+.003||rho>BASKET.hoop)b.rimReady=false;
    else if(b.y<H-.059&&b.vy<0){
     b.score=true;b.timeMade=b.elapsed;b.vx*=.41;b.vz*=.41;b.vy*=.81
    }
   }
  }
  if(b.score&&b.y>H-.537&&b.y<H){
   b.vx*=1-17*dt;b.vz*=1-17*dt;
   b.vx-=b.x*18*dt;b.vz-=(b.z-goal)*18*dt;
   b.vy*=1-1.34*dt
  }
  if(b.y<r&&b.vy<0){
   b.y=r+(r-b.y)*.767;b.vy=-.767*b.vy;
   b.vx*=.891;b.vz*=.891;b.spin*=.688;if(!b.floor)b.firstBounce=b.elapsed;b.floor++
  }
  // Padded support and bleacher limits, for short rebounds and overshoots.
  if(i*b.z>15.286-r&&i*b.vz>0&&Math.abs(b.x)<.91&&b.y<1.29){
   b.z=i*(15.286-r);b.vz*=-.421
  }
  if(Math.abs(b.z)>19.44&&b.z*b.vz>0){b.z=Math.sign(b.z)*19.44;b.vz*=-.27}
  if(Math.abs(b.x)>11.26&&b.x*b.vx>0){b.x=Math.sign(b.x)*11.26;b.vx*=-.27}
 }
};
