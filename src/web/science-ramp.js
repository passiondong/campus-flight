'use strict';
// Lower Kent Ridge Road to C4. The two runs and change of direction
// follow the NUS walking guide and the mapped switchback. Height and
// approach widths are fitted to the local terrain, not a survey.
const ScienceRamp=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const m=Math.SQRT1_2,a=PI/4;
 const low=7.862-Y,top=L+.014,mid=(low+top)*.5;
 const plane=(u,v)=>[60.495+(u-v)*m,-26.501+(u+v)*m];
 const st=(x,z)=>[(x-60.495+z+26.501)*m,(z+26.501-x+60.495)*m];
 const pt=(u,y,v)=>{let [x,z]=plane(u,v);return [x,y,z]};
 function build(s,r){
  const path=PavingRibbon.road(s,true,low,uv,'LT27 · C4 access ramp'),g=0xd7d6cf;
  const slope=(y0,y1)=>(x,z)=>lerp(y0,y1,clamp((st(x,z)[0]-4.018)/9.331,0,1));
  const next=slope(mid,low),end=slope(mid,top);
  const flat=(u,v)=>low;
  const plate=(l,h,p,q,f=low,c=0xf5f0ea)=>path.lane([[plane(l,p),plane(l,q)],[plane(h,p),plane(h,q)]],c,f);
  const solid=(u,l,v,w,h,d,c=white,rot=0,hit=false)=>{
   const [x,z]=plane(u,v);
   support(s,x,l+h/2,z,w,h,d,c,a+rot);
   if(hit)r.hit(x,l,z,w,h,d,false,a+rot)
  };
  const side=(p,q,v,f,both)=>{
   const n=Math.ceil((q-p)/1.442);
   for(let i=0;i<=n;i++){
    const u=lerp(p,q,i/n),h=f(...plane(u,v));
    for(let k of (both?[-1,1]:[-1])){
     const off=v+.112*k;
     r.round(...pt(u,h+.489,off),.026,.933,steel);
     if(i<n)r.beam(pt(u,h+.946,off),pt(u+(q-p)/n,f(...plane(u+(q-p)/n,v))+.946,off),.053,silver)
    }
   }
  };
  plate(-.741,16.435,-1.243,1.122);
  plate(13.349,16.435,1.122,3.274);
  plate(4.018,13.349,1.122,3.274,next);
  plate(1.727,4.018,1.122,5.318,mid);
  plate(4.018,13.349,3.274,5.318,end);
  plate(13.349,15.934,3.274,5.318,top);
  // The doorway meets the canteen just beyond the vending machines.
  path.path([[67.41,-12.877],[65.761,-11.214],[62.358,-8.791],[56.507,-8.786]],2.451,0xe1ddd2,top);
  path.finish();
  // The plinth remains below both runs. In plan the roof continues
  // across the corner through the footprint of the service annex.
  solid(8.398,low-3.624,1.947,16.123,3.585,6.383,cement);
  solid(8.232,top+3.359,2.031,17.386,.347,7.188,white);
  solid(8.232,top+3.674,2.031,17.436,.215,7.209,smoke);
  solid(17.742,low-3.269,1.833,2.683,top-low+7.137,6.992,coat);
  solid(19.397,low-3.518,1.401,6.711,top-low+7.358,6.412,stone,PI/2,true);
  solid(19.397,top+3.608,1.401,6.978,.355,6.459,smoke);
  solid(16.487,low-.192,2.073,.224,4.213,6.818,white,0,true);
  solid(8.741,low-.435,-1.248,15.836,1.43,.176,white,0,true);
  solid(11.157,low-.569,1.109,6.523,1.406,.132,white);
  for(let [u,v,t]of [[7.24,1.108,12.397],[8.672,3.269,9.513],[7.317,5.353,11.361]]){
   let h=v<2?low:v<5?mid:top;
   solid(u,low-.442,v,t,h-low+1.524,.132,white,0,true);
   solid(u,h+1.046,v,t+.018,.057,.197,cement)
  }
  solid(1.723,mid-.261,3.263,.187,1.363,4.208,white,0,true);
  side(1.25,15.664,-1.062,flat,false);side(4.065,13.35,1.347,next,true);
  side(4.107,13.307,3.243,next,false);side(4.107,13.307,5.224,end,false);
  for(let i=0;i<4;i++){
   let u=1.017+i*4.798;
   for(let v of [-1.389,5.487])solid(u,low-.375,v,.168,top-low+3.79,.158,smoke);
   for(let v of [.021,2.196,4.241]){
    solid(u,top+3.297,v,1.722,.064,.198,smoke);
    r.part('lamp',...pt(u,top+3.281,v),1.537,.041,.095,0xfff8e8,-a)
   }
  }
  const sign=(txt,u,y,v,w,h,dir=0,c='#2a3e56')=>r.print.sign(txt,...pt(u,y,v),w,h,dir-a,c,'#fefbf4');
  solid(16.132,low+.352,.149,.194,2.732,2.437,0x2f4a68);
  sign('C4   /   FRONTIER',16.022,low+2.223,.124,2.168,.534,-PI/2);
  sign('↑    RAMP',16.022,low+1.627,.11,2.168,.534,-PI/2,'#1b695e');
  solid(14.628,top+2.646,5.27,2.417,.751,.184,navy);
  sign('THE  FRONTIER',14.628,top+3.021,5.165,2.312,.717,PI);
  for(let v of [4.003,6.58])solid(15.977,top+.019,v,.123,3.224,.171,silver);
  // Door frame and the painted edge strips either side of the turn.
  for(let u of [13.257,15.956])solid(u,top+.014,5.533,.128,3.268,.278,smoke);
  for(let v of [-.368,.411,1.872,2.56,3.986,4.703]){
   for(let u of [4.077,13.326]){
    let y=v<1?low:v<3?(u<5?mid:low):(u<5?mid:top);
    solid(u,y+.011,v,.524,.017,.727,0xebbf5b)
   }
  }
 }
 return {build,low,plane}
})();
