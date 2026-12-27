'use strict';
// Western return, air-conditioned Phase 1. Ground footprint adapted
// from OpenStreetMap way 1186359926. The west corridor uses a different
// (45 degree) axis; collision and dining share the C4 reference frame.
const FrontierWest=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,local,L,H,Y}=Frontier;
 const angle=PI/4;
 const ends=[[-62.607,-74.61],[-73.954,-74.58],[-110.49,-74.47],[-110.272,-81.063],[-109.166,-81.12],[-93.919,-81.824],[-94.047,-84.832],[-93.241,-84.86],[-86.194,-85.263],[-77.307,-85.771],[-73.989,-90.498]];
 const bank=ends.map(p=>local(...p));
 const pad=[[-14.077,-12.906],...bank.slice().reverse(),[-14.081,6.087]];
 const roof=[[-13.42,-13.23],...localRing([[-77.54,-87.121],[-86.232,-87.197],[-91.487,-91.111],[-106.906,-85.371],[-110.39,-75.055],[-62.84,-74.18]]),[-13.483,6.682]];
 function localRing(ps){return ps.map(p=>local(...p))}
 function atrium(s,r){
  seaPlate(s,[pad],-2.661,-.016,cement,0xafa99d,grey);
  seaPlate(s,[pad],L-.338,L-.021,stone,0xb3b2a9,steel);
  seaPlate(s,[roof],H-.523,H-.072,smoke,0x8c9193,dark);
  for(let y of [H-.203,L-.211]){
   const p=y>6?roof:pad;
   edges(p,(x,z,w,t)=>support(s,x,y,z,w+.032,.425,.334,y>6?smoke:stone,t),false)
  }
  for(let j of [0,1]){
   const y=j?L:0;
   for(let u of [-109.832,-99.912,-93.456,-85.869,-78.237,-70.585,-64.178]){
    let [x,z]=local(u,-74.922);FrontierShell.posts(s,r,x,z,y,j?H-.239:L-.251,.238)
   }
   for(let [x,z,w,d]of [[-87.258,-77.949,45.83,6.664],[-85.331,-81.627,16.472,4.317],[-73.178,-80.916,6.899,7.497]]){
    let [a,b]=local(x,z);
    r.part('soffit',a,y+(j?4.012:4.632),b,w,.151,d,j?0x706c62:0x5a5b5c,-angle);
    r.part(j?'frWalk':'frTile',a,y-.006,b,w-.087,.043,d-.117,j?0xc4c4bc:0xc6c4b9,-angle)
   }
   for(let i=0;i<15;i++)for(let k of [-1,1]){
    const u=-108.242+i*2.978,v=-78.039+k*1.428,[x,z]=local(u,v);
    r.lamp(x,y+(j?3.908:4.53),z,1.37,.046,.139,0xffeed5)
   }
  }
  // Sliding glass doors to the eastern stair; a second entry opens
  // towards S9 on the lawn side and the sheltered approach to S10.
  for(let y of [0,L]){
   const z1=-12.912,z2=6.156,x=-14.116;
   for(const [v,V] of [[z1,.806],[4.371,z2]])glazing(r,[[x,v],[x,V]],y+.002,y+4.017,1.443,smoke,null,false);
   r.sideDoor(x,y,2.588,3.494,2.952,1,y?'C4-02-01   /   MPR':'AIR-CON   /   FRONTIER',y?'LEVEL 2':'PHASE   1');
   r.wall(x,2.602,.178,3.565,y+3.451,.753,cement)
  }
  for(let [l,h]of [[-110.427,-102.179],[-99.206,-77.977],[-74.299,-62.642]]){
   const a=local(l,-74.56),b=local(h,-74.56);
   glazing(r,[a,b],.063,4.436,1.662,dark,null,false);
   for(let y of [.386,.983,2.48,3.899])slat(r,a,b,y,.063,.12,0x647479)
  }
  for(let [u,w]of [[-76.113,3.568],[-100.692,2.977]]){
   const [x,z]=local(u,-74.563);
   r.box(x,3.622,z,w,1.736,.218,cement,-angle);
   r.print.sign('FRONTIER',x-.126,3.427,z+.126,w-.251,.596,-angle,'#233745','#fff5e1','A I R    C O N D I T I O N E D')
  }
  for(let i=2;i<bank.length-1;i++)slat(r,bank[i],bank[i+1],-.036,L-.164,.206,stone,'stone',true);
  slat(r,bank.at(-1),[-14.124,-12.741],-.043,4.884,.251,stone,'stone',true);
  for(let [u,v] of [[-96.181,-80.932],[-102.31,-80.737],[-107.682,-80.843]]){
   let [x,z]=local(u,v);
   r.part('wood',x,.47,z,3.946,.967,.493,wood,-angle);
   r.box(x,.957,z,3.996,.083,.686,stone,-angle);
   r.hit(x,0,z,3.913,1.01,.56,false,angle)
  }
  // Open gallery and railings facing the long garden walk.
  const g=bank.slice(0,3);edgePosts(s,r,g);
  edgePosts(s,r,[bank[2],...bank.slice(3)]);
  for(let u of [-74]){
   let [x,z]=local(u,-77.725);
   r.part('wood',x,L+.421,z,4.768,.199,.554,ash,-angle);
   for(let k of [-1,1]){
    let [a,b]=local(u+k*1.951,-77.725);
    r.box(a,L+.159,b,.084,.327,.566,ink,-angle)
   }
   r.hit(x,L,z,4.796,.523,.57,false,angle)
  }
 }
 function edgePosts(s,r,ps){
  FrontierShell.edge(s,r,ps,L,true,steel,.227);
  edges(ps,(x,z,w,t)=>support(s,x,L+.027,z,w+.093,.106,.171,stone,t),false)
 }
 function build(s,r){atrium(s,r)}
 return {build,bank,roof}
})();
