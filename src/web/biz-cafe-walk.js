'use strict';
// Two different levels face the same end of COM3. Approaching from
// the third floor of BIZ2, take the stairs. On the fourth, walk straight.
const BizCafeWalk=(()=>{
 const {L,U}=BizTwo;
 const {axis,deck,fence,boards,shellBox:box}=ArtsLink;
 const warm=0xf1efea,cap=0xb2b4b0,hand=0x646e72,bar=0x807773,soot=0x454845,cream=0xe6e1cd;
 function build(s,r){
  const x=42.899,a=47.541;
  deck(s,r,x,-89.427,x,-99.591,U,4.534,cap,.388);
  r.part('quarry',x,U-.033,-94.416,4.426,.094,10.177,0x92624d);
  for(let k of [-1,1]){
   const u=x+k*2.116;
   fence(s,r,[u,-89.456],[u,-99.569],U,hand);
   for(let v of [-92.877,-98.947]){
    BbaLink.pier(s,r,u,v,U+3.376,.238);
    r.beam([u,U+2.611,v],[u-k*.893,U+3.106,v],.072,hand)
   }
  }
  deck(s,r,a,-89.369,a,-90.941,L,3.681,cap,.368);
  deck(s,r,a,-98.428,a,-99.631,U,3.689,cap,.359);
  EducationCentre.steps(r,a,-90.932,a,-98.478,L,U,3.587,21,true,0xb9ac98);
  for(let k of [-1,1]){
   const u=a+k*1.731;
   fence(s,r,[u,-89.44],[u,-90.948],L,hand);
   fence(s,r,[u,-98.391],[u,-99.611],U,hand);
   if(k===1)for(let z of [-92.816,-98.934]){
    BbaLink.pier(s,r,u+.026,z,U+3.329,.217);
    r.beam([u,U+2.654,z],[u-.721,U+3.149,z],.074,hand)
   }
  }
  const lo=40.414,hi=49.71,m=(lo+hi)/2;
  // Closed cheeks between the landing and the adjacent staircase.
  for(let j=0;j<12;j++){
   const z=-89.924-j*.789;
   const y=L+Math.max(0,Math.min(3.65,(-z-90.93)*.485));
   const h=Math.max(.038,U-y);
   r.box(45.355,y+h*.5-.112,z,.456,h+.174,.841,0xbcb8ac);
   r.hit(45.355,y-.142,z,.421,h+.251,.812)
  }
  fence(s,r,[45.071,-99.536],[45.812,-99.536],U,hand);
  fence(s,r,[45.114,-89.622],[45.733,-89.622],L,hand);
  box(s,m,U+3.443,-94.883,hi-lo,.331,10.969,warm);
  r.hit(m,U+3.28,-94.882,hi-lo,.522,10.969);
  box(s,m,U+3.668,-94.877,hi-lo-.261,.17,10.952,cap);
  for(let u of [x,a]){
   for(let j=0;j<3;j++){
    const z=-91.706-j*3.241;
    r.box(u,U+3.229,z,.188,.122,1.213,bar);
    r.lamp(u,U+3.148,z,.134,.059,1.167,0xfff7d5)
   }
  }
  for(let u of [lo+.1,hi-.1]){
   box(s,u,U+3.279,-94.881,.243,.682,10.994,warm);
   box(s,u,U+3.694,-94.881,.357,.114,11.124,hand)
  }
  for(let j=0;j<34;j++){
   const z=-89.718-j*.311;
   r.wood(m,U+3.229,z,hi-lo-.307,.084,.057,j%3?0xb28152:0x9c724a)
  }
  boards(r,x,U+2.627,-97.936,0,3.578,['THE TERRACE   ↑','COM3    /    LEVEL 1'],['LT19    ↑','BIZ2    /    LEVEL 4']);
  boards(r,a,L+2.661,-89.382,0,2.803,['STAIRS    ↑','COM3   /   CANTEEN'],['BIZ2   /   LEVEL 3','COM2   /   B1']);
  for(let k of [-1,1]){
   const t=k*2.056;
   r.box(x+t,U+.626,-95.657,.074,.368,1.317,soot);
   r.print.sign('COM3',x+t-.053*k,U+.623,-95.658,1.183,.321,-k*PI/2,'#2d373b','#fff6e1','LEVEL   1')
  }
 }
 return {build}
})();
