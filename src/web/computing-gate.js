'use strict';
// Computing Drive alignment. Keep the service road and the 2.5 m
// crossing clear in front of the cantilever.
const ComputingGate=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const {spine,corners,H}=ComputingTwo;
 const iron=0x454a4b,edge=0x99978b,cream=0xd1cdbd,white=0xe8e5db;
 function garden(s,r,a){
  const n=courtNursery(s),{q,p,t}=a,c=28.051;
  for(let [u,v,w]of [[2.311,9.114,3.177],[9.183,22.263,1.977],[32.448,37.899,2.108]]){
   const mid=(u+v)*.5,d=w/2+.253,b=ground(s,...p(mid,d));
   box(s,...q(mid,b-.155,d),v-u,.854,w,0xa49e8b,t);
   box(s,...q(mid,b+.275,d),v-u+.112,.125,w+.126,cream,t);
   box(s,...q(mid,b+.351,d),v-u-.136,.051,w-.169,0x594937,t);
   r.hit(...q(mid,b-.152,d),v-u,.661,w,false,t);
   for(let x=u+.43;x<v-.102;x+=.63+r.rand()*.218){
    for(let j of [-1,1]){
     const w=.436+r.rand()*.239,h=.576+r.rand()*.495;
     n.shrub(...q(x,b+.359+h*.383,d+.429*j),w,h,w*.86,[0x34522e,0x305237,0x41643a,0x678246][Math.floor(r.rand()*4)],r.rand()*tau)
    }
   }
   const palms=u<3?[3.586,6.613,7.48]:u<10?[10.66,13.294,16.827,20.528,21.338]:[33.413,36.632];
   for(let i of palms)n.palm(...q(i,b+.245,d),3.521+1.968*r.rand(),1.291+.524*r.rand(),.494*Math.sin(i))
  }
  const trees=[
   [...p(3.159,6.398),11.638,5.229,1],[...p(15.552,12.811),16.362,9.287,1],
   [...p(37.373,13.857),15.645,8.575,-1],[-15.245,-128.002,12.477,6.472,1],
   [-18.207,-102.291,14.179,7.319,-1],[-21.136,-94.552,9.427,4.437,1],
   [-14.507,-62.021,12.797,5.532,-1],[-17.331,-56.833,14.429,7.617,1],
   [-12.626,-40.634,10.66,4.981,-1],[-11.432,-29.355,15.073,6.389,1]
  ];
  RainTree.stand(s,trees.map(([x,z,h,w,d])=>[x,z,h,w,d,ground(s,x,z),r.rand()*tau]));
  for(let [u,v,X,Z]of [[-9.32,-107.529,-9.392,-90.084],[-9.567,-69.302,-9.594,-35.336],[-24.152,-102.912,-24.299,-95.871],[-12.864,-30.997,-1.458,-33.387]]){
   const b=axis(u,v,X,Z);
   for(let i=.327;i<b.w;i+=.857){
    const [x,z]=b.p(i),y=ground(s,x,z),h=.582+r.rand()*.601;
    n.shrub(x,y+h*.45,z,.708,h,.776,r.rand()>.46?0x4b7139:0x647547,i*.941)
   }
  }
  n.bind(223);
  // Two compact litter bins with recessed dark openings.
  for(let u of [c-3.601,c-3.084]){
   const h=ground(s,...p(u,1.477));
   box(s,...q(u,h+.47,1.473),.463,.935,.538,edge,t);
   box(s,...q(u,h+.979,1.473),.512,.093,.554,iron,t);
   box(s,...q(u,h+.722,1.745),.346,.196,.027,0x222727,t)
  }
 }
 function build(s,r){
  const a=axis(...corners[1],...corners[2]),{q,p,t}=a;
  EducationCentre.steps(r,...p(28.051,3.235),...p(28.051,.019),-.394,.016,5.983,3,false,0xb7a898);
  for(let u of [24.983,31.158]){
   box(s,...q(u,-.324,1.663),.186,.574,3.147,cream,t)
  }
  garden(s,r,a)
 }
 return {build}
})();
