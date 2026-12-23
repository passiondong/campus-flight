'use strict';
// Straight or sloping tubular structure, oriented in building coordinates.
function brace(s,p,q,r,col,n=6,buf=s.tops){
 let a=new V(...s.v(...p)),b=new V(...s.v(...q)),axis=b.clone().sub(a).normalize();
 let u=axis.clone().cross(Math.abs(axis.y)>.9?new V(1,0,0):new V(0,1,0)).normalize().multiplyScalar(r);
 let v=axis.clone().cross(u);
 const off=i=>u.clone().multiplyScalar(Math.cos(tau*i/n)).addScaledVector(v,Math.sin(tau*i/n));
 let x=off(0);
 for(let j=0;j<n;j++){
  let y=off(j+1);
  buf.quad(a.clone().add(x).toArray(),a.clone().add(y).toArray(),b.clone().add(y).toArray(),b.clone().add(x).toArray(),col,1,1,s.i);x=y
 }
}
function deckSlab(s,x,z,w,d,y,h,c){
 s.box(x,y-h/2,z,w,h,d,c);
 const ps=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>s.pt(x+u*w/2,z+v*d/2));
 addShape(ps,s.base+y-h,s.base+y,()=>s.base+y);
 s.cap([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+.02,c)
}
// A short planter has high foliage density close to the camera.
function planter(s,x,y,z,w,d,h,wall,leaf,n=12){
 s.box(x,y+h*.5,z,w,h,d,wall);
 s.box(x,y+h,z,w+.15,.12,d+.15,wall);
 s.box(x,y+h+.06,z,w-.09,.065,d-.09,0x554337);
 for(let j=0;j<n;j++){
  let a=j*2.3999,w1=Math.min(.73,Math.min(d,w)*.55);
  let u=x+(w*.5-.14)*Math.sin(a*1.51),v=z+(d*.5-.14)*Math.cos(a);
  let co=Math.cos(a),si=Math.sin(a),t=s.v(u,y+h,v),height=.46+.28*Math.sin(a*2.45);
  let tip=s.v(u+w1*co,y+h+height,v+w1*si);
  let col=j%3===0?0x91ae4a:leaf;
  for(let r of [-1,1]){
   let mid=s.v(u+w1*co*.6-r*si*.24,y+h+height*.78,v+w1*si*.6+r*co*.24);
   s.tops.tri(t,mid,tip,col,undefined,s.i)
  }
 }
}

