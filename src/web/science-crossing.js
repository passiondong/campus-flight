'use strict';
// Lower Kent Ridge Road by car park 10. Reuse the road spline and
// terrain. The crossing is a decal, so it never lifts a vehicle.
const ScienceCrossing=(()=>{
 const {A,base,local,white,stone,steel,grey,smoke,paper,navy,blue,gold,support}=ScienceWay;
 const road=(x,z)=>base(x,z)+.185;
 const c=.95213,d=.30572;
 const pos=(u,v)=>[61.804+c*u+d*v,35.915-d*u+c*v];
 function stripes(s,r){
  const pen=(u,v,x,z,w,col=paper,h=.024)=>MedApproach.mark(s,...pos(u,v),...pos(x,z),w,h,col,road);
  for(let side of [-1,1]){
   const u=side*3.456;
   pen(u,-2.373,u,2.343,4.144,0xbdb6ab,.004);
   for(let i=0;i<5;i++)pen(u+side*(i-2)*.794,-2.326,u+side*(i-2)*.794,2.289,.381,0xf3f1e3,.049);
   pen(u-2.069,-3.964*side,u+2.131,-3.964*side,.244);
   pen(side*5.183,-14.571,side*5.183,-2.414,.086,paper,.054);
   pen(side*1.548,-13.651,side*1.548,5.23,.105,paper,.052);
   const center=side*3.449;
   pen(center,-10.127*side,center,-4.482*side,3.743,0x984c3f,-.025);
   // Narrow, elongated lettering read from the driver's side.
   const glyphs=[[[1,0],[0,0],[0,.5],[1,.5],[1,1],[0,1]],[[0,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[0,1],[0,0]],[[0,0],[.23,1],[.5,.399],[.756,1],[1,0]]];
   for(let [i,p]of glyphs.entries()){
    const pt=([x,y])=>[center-side*((i-1.5)*.816+(x-.5)*.595),side*(-5.467-y*3.697)];
    for(let j=1;j<p.length;j++)pen(...pt(p[j-1]),...pt(p[j]),.119,0xf1eddf,.048)
   }
   const [x,z]=pos(side*5.951,side*2.482),y=base(x,z)+.101;
   for(let j=0;j<7;j++)s.post(x,y+.214+j*.347,z,.059,.36,j%2===0?0x1d2223:paper);
   r.round(x,y+2.507,z,.133,.171,steel);
   r.part('soft',x,y+2.761,z,.218,.218,.218,0xf4edc4)
  }
  const [x,z]=pos(.052,2.718);
  const y=base(x,z);
  s.post(x,y+.932,z,.056,1.859,grey);
  support(s,x,y+.249,z,1.434,.33,.711,0xe4dbba,-.311);
  for(let i=0;i<6;i++)support(s,x+(i-2.5)*.227*c,y+.331,z-(i-2.5)*.227*d,.228,.259,.724,i%2?smoke:white,-.311);
  r.box(x,y+1.643,z,.916,.892,.092,0x245ba5,.311);
  r.print.sign('↙',x+d*.061,y+1.668,z+c*.061,.856,.831,.311,'#2258ae','#fffdef')
 }
 function edge(s,r){
  const path=PavingRibbon.road(s,true,base,local,'Lower Kent Ridge · west footway');
  const pts=[[45.411,15.983],[49.175,20.714],[52.474,28.775],[55.773,38.071],[57.009,45.394],[58.368,56.184],[58.451,64.238]];
  path.path(pts,2.377,0xdacabe,(x,z)=>base(x,z)+.155);
  path.finish();
  for(let i=1;i<pts.length;i++){
   const [x,z]=pts[i-1],[u,v]=pts[i];
   MedApproach.mark(s,x+1.094,z-.244,u+1.094,v-.244,.123,.192,0xb3afa7,base)
  }
  const garden=new GardenKit();
  const palette=[0x507b32,0x4b682a,0x466a35,0x66843a];
  for(let p of [[50.154,37.77,1.318,16.24,.614],[50.972,42.88,.644,8.727,.42],[52.099,46.903,2.411,1.748,.69],[42.209,57.899,1.563,10.602,.932],[46.597,27.725,4.116,1.782,.893],[44.77,25.932,2.812,1.562,.752],[42.216,21.06,2.111,1.315,.81]]){
   garden.bed(s,...p,'hedge',palette,.122)
  }
  garden.build();
  const trees=[[50.458,30.921,3.964,1.136,1],[50.788,34.606,4.241,1.6589999999999998,-1],[51.64,38.472,4.518,1.136,1],[52.211,42.916,3.964,1.6589999999999998,1],[52.46,46.724,4.241,1.136,-1],[72.193,38.982,14.031,8.83,1],[70.761,31.688,13.846,7.734,-1],[73.093,48.393,14.758,8.143,1],[54.493,56.672,12.41,5.633,-1]];
  RainTree.stand(s,trees.map(([x,z,h,w,k],i)=>[x,z,h,w,k,base(x,z),i*2.694+.328]))
 }
 function build(s,r){stripes(s,r);edge(s,r)}
 return {build}
})();
