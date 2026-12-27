'use strict';
// From the opening in the back of BIZ1 L2, over the driveway to the
// visitor landing of HSS. Two bends keep all columns clear of the lane.
const HonWalk=(()=>{
 const {W}=HonBuilding;
 const {axis,shellBox:box,boards}=ArtsLink;
 const steel=0x655f58,rail=0x999599,light=0xefede4,grey=0x949593;
 // Offset both edges to meet on a common mitre. On a bend the two
 // handrails and the inside floor must leave the same clear width.
 const path=[[-35.075,35.185],[-29.163,29.445],[-20.171,29.443],[-16.427,25.944],[-16.423,23.989]];
 function outline(ps,off){
  const edge=ps.slice(1).map((p,i)=>axis(...ps[i],...p));
  return ps.map(([x,z],i)=>{
   const a=edge[i-1]||edge[0],b=edge[i]||edge.at(-1);
   const m=off/(1+a.c*b.c+a.s*b.s);
   return [x-(a.s+b.s)*m,z+(a.c+b.c)*m]
  })
 }
 function build(s,r){
  const ring=w=>[...outline(path,w),...outline(path,-w).reverse()];
  seaPlate(s,[ring(1.676)],W-.396,W+.004,0xc3c0b4,0xc4b9a8,light);
  seaPlate(s,[ring(1.869)],W+3.214,W+3.392,grey,0x929899,light,false);
  for(let k of [-1,1]){
   const outer=outline(path,1.546*k);
   for(let i=1;i<outer.length;i++){
    const {w,q,t}=axis(...outer[i-1],...outer[i]);
    const n=Math.ceil(w/1.399),x=w/2;
    r.hit(...q(x,W),w,1.114,.132,false,t);
    box(s,...q(x,W+.096),w+.078,.217,.174,light,t);
    box(s,...q(x,W-.332,k*.141),w+.144,.438,.254,0x858383,t);
    box(s,...q(x,W+3.192,k*.252),w+.183,.346,.159,light,t);
    box(s,...q(x,W+3.343,k*.261),w+.189,.058,.187,rail,t);
    for(let f of [.304,.481,.679,.922,1.078])r.beam(q(0,W+f),q(w,W+f),f>1?.068:.036,f>1?steel:rail);
    for(let j=0;j<n;j++){
     const u=w*(j+.098)/n,h=j===0||i===2&&j===3?3.331:1.11,d=h>2?.126:.058;
     box(s,...q(u,W+h*.5),d,h,d,steel,t)
    }
    for(let j=0;j<n;j+=2)r.lamp(...q(w*(j+.456)/n,W+3.174,-k*.646),.188,.069,.319,0xf2f9f6)
   }
  }
  // Piers are on the landings, not in the turning circle.
  for(let [x,z]of [[-28.89,28.219],[-21.558,27.153],[-17.029,25.95]]){
   const l=ArtsLink.ground(s,x,z)-.276;
   s.box(x,(W+l)/2,z,.479,W-l,.543,0xa7aaab);
   box(s,x,W-.541,z+(x===-21.558?.671:0),.661,.459,x===-21.558?2.488:.757,steel)
  }
  boards(r,-25.037,W+2.541,29.446,-PI/2,2.651,['↑   HSS    /    2F','LIBRARY   •   BIZ2'],['↑   BIZ1   /   Level 2','MOCHTAR RIADY BUILDING']);
  for(let z of [25.471,26.079]){
   const q=axis(-16.993,z,-15.771,z);
   for(let j=0;j<14;j++){
    const u=(j+.5)*q.w/14;r.round(...q.q(u,W+.022),.027,.017,0xd4a736)
   }
  }
 }
 return {build,path,outline}
})();
