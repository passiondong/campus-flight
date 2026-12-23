'use strict';
// Seven transverse barrel vaults intersect one long vault. Parametrising each
// groin by a common angle gives the two shells exactly the same seam vertices.
function natatorium(s){
 const rx=6.15,rz=20,y0=3.2,dy=10.7,wall=0xe5ded2;
 const glazing=new Batch(),frame=0xa1a8a5;
 const Vtx=p=>s.v(...p);
 const face=(a,b,c,d,col)=>s.tops.quad(Vtx(a),Vtx(b),Vtx(c),Vtx(d),col,1,1,s.i);
 const pts=(l,r,b,t)=>[[l,b],[r,b],[r,t],[l,t]];
 function patch(a,b,c,d,tint){
  let below=p=>[p[0],p[1]-.31,p[2]];
  face(a,b,c,d,tint);face(below(a),below(b),below(c),below(d),0xc9c4bb);
  recordPrism(s,[a,b,c,d].map(p=>[p[0],p[2]]),Math.min(a[1],b[1])-.31,Math.max(a[1],b[1]))
 }
 function cornice(a,b,thick){
  face(a,b,[b[0],b[1]-thick,b[2]],[a[0],a[1]-thick,a[2]],wall)
 }
 function rib(a,b,dx,dz){
  const off=p=>[p[0]+dx,p[1]+.21,p[2]+dz];
  face(a,b,off(b),off(a),0xd2c9c0)
 }
 function windowBay(p,q,bot=0){
  let [x,y,z]=p,[a,h,c]=q;
  if(y<=bot||h<=bot)return;
  glazing.quad(s.v(x,bot,z),s.v(a,bot,c),s.v(a,h,c),s.v(x,y,z),0x6f98a7,1,1);
  let dr=.066,hh=y-bot;
  s.box(x,bot+hh/2,z,dr,hh,dr,frame);
  const minX=Math.min(x,a)-.05,maxX=Math.max(x,a)+.05,minZ=Math.min(z,c)-.05,maxZ=Math.max(z,c)+.05;
  recordPrism(s,pts(minX,maxX,minZ,maxZ),bot,Math.max(y,h))
 }
 const steps=32;
 for(let i=-3;i<=3;i++){
  const x=i*rx*2;
  for(let side of [-1,1]){
   const sample=t=>{
    let a=PI*t/steps-PI/2,sn=Math.sin(a),cs=Math.cos(a),h=y0+dy*cs;
    return {arch:[x+rx*sn,h,side*rz*Math.abs(sn)],
     edge:[x+rx*sn,h,side*(rz+1.2+2.26*cs)],
     face:[x+rx*sn,h-.34,side*19.76],
     field:[x+side*rx*Math.abs(sn),h,rz*sn],
     ridge:[x+side*(rx+(i===side*3?1.8+6.2*cs:0)),h,rz*sn],
     end:[x+side*rx,h-.37,rz*sn]}
   };
   for(let j=0;j<steps;j++){
    const p=sample(j),q=sample(j+1);
    const tint=j%2?0xbc5c44:0xc36147;
    patch(p.arch,q.arch,q.edge,p.edge,tint);
    patch(p.field,q.field,q.ridge,p.ridge,j%2?0xd37957:0xce6e51);
    cornice(p.edge,q.edge,.42);rib(p.arch,q.arch,0,.25*side);
    if(i===side*3){
     cornice(p.ridge,q.ridge,.47);
     windowBay(p.end,q.end);
     if(j%3===1)s.box(p.end[0],p.end[1]*.5,p.end[2],.26,p.end[1],.19,wall)
    }
    windowBay(p.face,q.face,i===0&&side>0&&j>=10&&j<22?4.4:.03);
    if(j%4===0&&j!==0&&!(i===0&&side>0&&j>=10&&j<22)){
     s.box(p.face[0],p.face[1]*.5,p.face[2],.14,p.face[1],.25,wall)
    }
   }
   const z=19.76*side;
   for(let y of [4.35,7.48,10.67]){
    let width=2*rx*Math.sqrt(1-((y-y0)/dy)**2);
    s.box(x,y,z,width,.17,.26,wall)
   }
   s.box(x-rx,1.28,z,.48,4.15,.65,wall);
   if(i===3)s.box(x+rx,1.28,z,.48,4.15,.65,wall);
   if(!(i===0&&side>0))s.box(x,1.82,z,rx*2,.08,.17,wall);
   s.box(x-rx,3.09,z,1,.35,2.8,0x8f8173);
   if(i<3)s.box(x+rx,3.12,z,1.22,.22,3.3,0x92877e);
   for(let a of [5,10]){
    s.post(x,12.75,side*a,.04,1.22,iron);
    s.post(x,12.13,side*a,.35,.14,0xffefce)
   }
  }
 }
 const gm=new T.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:.31,side:T.DoubleSide});
 gm.name='Natatorium glazing';gm.userData.translucent=true;
 glazing.build(gm,false,false);
 s.box(0,5.01,20,8.9,1.34,.45,0x5b625e);
 s.sign('游 泳 馆',0,5.08,20.25,7.76,1.45);
 for(let x of [-3.55,3.55])s.box(x,2.36,19.7,.41,4.27,.37,wall);
 s.stairs(0,20,7.5,.44,4,.52,1);poolDeck(s,pts)
}
