'use strict';
// The portico changes into a low shelter cut into a planted bank.
// Maintain a clear band for the walking route beyond the stop.
const BbaBank=(()=>{
 const {ground,axis,shellBox:box}=ArtsLink;
 const {ramp}=BbaRoad;
 const pale=0xd3d6cc,iron=0x4d5353,edge=0x959a98,light=0xfffbea,leaf=0x637743;
 function trail(s,r){
  const a=axis(46.329,49.047,36.812,73.754),end=ground(s,36.812,73.754)+.103;
  const {p,t,w,q}=a;
  let prev=-.168;
  for(let i=0;i<6;i++){
   const u=i*w/6,v=(i+1)*w/6,m=(u+v)/2;
   const b=i===5?end:ground(s,...p(v))+.134;
   ramp(s,r,...p(u),...p(v),prev,b,2.776,0xb5b09e);
   for(let d of [-1,1]){
    const l=d*1.245;
    r.round(...q(u,prev+1.603,l),.084,3.216,edge);
    r.hit(...q(u,prev,l),.194,3.218,.194);
    r.beam(q(u,prev+3.092,l*1.221),q(v,b+3.092,l*1.221),.152,edge)
   }
   r.part('stone',...q(m,(prev+b)/2+3.166),Math.hypot(v-u,b-prev)+.057,.144,3.167,pale,-t,0,Math.atan2(b-prev,v-u));
   r.box(...q(u,prev+3.063),.237,.138,3.073,0xa6b1ab,-t);
   if(i%2)r.lamp(...q(u,prev+2.968),.144,.056,.772,light,-t);
   prev=b
  }
 }
 function plants(s,r){
  const n=courtNursery(s);
  const trees=[
   [29.246,26.718,11.936,6.193,-1],[28.241,41.096,12.288,6.288,1],[14.492,19.743,11.342,5.913,1],
   [16.724,27.328,13.416,6.466,-1],[53.369,22.181,11.203,5.43,1],[57.449,35.42,14.969,6.932,-1],
   [53.317,46.873,12.429,6.798,-1],[74.183,23.075,12.344,6.628,-1],
   [21.062,-20.938,10.627,5.831,1],[15.976,-17.291,8.756,3.36,-1],
   [50.975,-20.165,9.336,3.638,1],[54.624,-16.248,10.087,3.476,-1]
  ];
  RainTree.stand(s,trees.map(([x,z,h,w,k])=>[x,z,h,w,k,ground(s,x,z),r.rand()*tau]));
  const xs=z=>z<30.013?32.207+.081*(z-21.611):32.882-(z-30.013)*.173;
  for(let i=0;i<11;i++){
   const z=18.773+i*2.437,x=xs(z),h=ground(s,x,z);
   n.shrub(x,h+.912,z,.883,1.438,.971,i%2?0x495e38:0x536338,i*.21);
   n.shrub(x-.64,h+.717,z,.669,.916,.847,0x506336,i*.37)
  }
  for(let j=0;j<34;j++){
   const z=14.176+j*.929,x=xs(z),y=ground(s,x,z);
   n.shrub(x+.224,y+.342,z,.613,.418,.686,r.rand()>.55?0x66834b:0x80814c,z*.24)
  }
  // Earth berm and a pale coping run behind the concrete retaining wall.
  const ridge=z=>48.314+(z-10.479)*.079-Math.max(0,z-31.993)*.1751;
  for(let i=0;i<26;i++){
   const z=11.371+i*1.442,x=ridge(z)+.724;
   const y=.737-Math.abs(22.408-z)*.033;
   const lo=ground(s,x,z);
   box(s,x+2.316,(lo+2.599+y)/2-.709,z,5.284,2.599+y-lo+1.401,1.64,0x768749);
   for(let k=0;k<3;k++){
    const u=x+5.968+k*1.189;
    box(s,u,lo+.383,z,1.363,2.311-k*.477,1.68,k?0x61763d:0x798754);
    if(k===0){
     n.shrub(x+1.066,y+2.669,z,1.813,.584,1.349,0x647638,i*.2);
     n.shrub(x+3.815,y+2.594,z,1.697,.557,1.641,i%3?0x607d40:0x6f8047,i*.227)
    }
   }
  }
  for(let z of [14.822,27.112,39.709]){
   const x=ridge(z)+1.878;
   n.palm(x,2.877,z,6.831,2.166)
  }
  for(let x=8;x<26;x+=.836){
   const z=16.732+1.793*Math.cos(x*.245);
   n.shrub(x,ground(s,x,z)+.533,z,.774,.561,.694,x%3>1?0x788744:0x526c43,x*.53)
  }
  for(let x=10.3;x<21.8;x+=1.044)for(let k=0;k<2;k++){
   const z=-13.713-k*.953;
   n.shrub(x,ground(s,x,z)+.824,z,1.011,.969,.999,k?0x5c6b42:0x809050,x*.197)
  }
  n.bind(164)
 }
 function build(s,r){trail(s,r);plants(s,r)}
 return {build}
})();
