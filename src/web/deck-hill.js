'use strict';
// Rear terrace and planted cliff. Campus maps show the lower path and
// a right-angle turn below The Deck. Four short flights bridge our game
// terrain. The arrangement down the hill is approximate.
const DeckHill=(()=>{
 const {axis,boards,shellBox:box,ground,deck,soffit,fence}=ArtsLink;
 const {steps,line,plate}=EducationCentre;
 const stone=0xc4bfb3,white=0xeeeeea,taupe=0xaaa89f,ash=0x485151,blue=0x203e53,
   dark=0x344541,wire=0x6f7875,leaf=0x4b6939,ochre=0xcda758,amber=0xddaf53;
 const L=-1.956,low=19.437-37.628;
 function guard(s,r,cycle,front){
  const f=(a,b)=>fence(s,r,a,b,0);
  f(cycle[0],cycle[1]);f(cycle[1],cycle[2]);f(cycle[2],cycle[3]);
  const lerpTo=u=>[u,lerp(-26.176,-24.619,(u-5.153)/(16.313-5.153))];
  f(cycle[3],lerpTo(7.437));f(lerpTo(12.619),cycle[4]);
  f(cycle[7],cycle[8]);
  // Leave the L2 corridor to AS4 open opposite the foot of the stalls.
  const west=z=>[lerp(-18.016,-17.213,(-3.302-z)/20.34),z];
  f(front.at(-1),west(-16.176));f(west(-19.866),cycle[0]);
  fence(s,r,[-.631,31.51],[3.68,32.509],L);
  fence(s,r,[3.68,32.509],[4.279,32.502],L);
  fence(s,r,[6.531,32.498],[8.502,32.491],L);
 }
 function rear(s,r){
  // Parallel flights are offset on the plan to stay inside the verge.
  const {p,q,t,w}=axis(-8.153,30.072,6.753,33.343);
  const uL=2.363,uR=12.842,D=4.175,run=uR-uL;
  const floor=i=>lerp(low,L,i/4);
  const across=(a,b,h)=>deck(s,r,...p(a,D/2),...p(b,D/2),h,D,stone,.212);
  const rail=(a,v,b,u,h)=>fence(s,r,p(a,v),p(b,u),h,ash);
  const landing=(k,left)=>{
   let y=floor(k),a=left?.008:uR-.016,b=left?uL+.021:w-.011;
   across(a,b,y);
   if(k!==4)rail(a,.023,b,.023,y);
   rail(a,D-.037,b,D-.037,y);
   if(k!==0)rail(left?a:b,.011,left?a:b,D-.044,y);
   if(k===0)rail(a,D*.51,a,D-.04,y);
   if(k===4)rail(a,.045,a,D*.49,y);
   for(let h of [.226,.313])r.box(...q((a+b)*.5,y-.133,D+h-.186),b-a,.096,.133,white,-t);
   if(k<3){
    r.part('lamp',...q((a+b)*.5,floor(k+2)-.37,D*.478),1.378,.071,.238,0xfff4df,-t)
   }
   const X=left?a+.116:b-.116;
   if(k>0){
    for(let z of [.538,D-.537])r.box(...q(X,y+.69,z),.081,1.438,.131,ash,-t)
   }
  };
  for(let i=0;i<5;i++)landing(i,i%2===1);
  for(let i=0;i<4;i++){
   const up=i%2===1,a=up?uL:uR,b=up?uR:uL,z=up?3.112:1.057;
   const y=floor(i),h=floor(i+1);
   steps(r,...p(a,z),...p(b,z),y,h,2.011,24,true,stone);
   for(let j=0;j<24;j++){
    let v=lerp(a,b,(j+.076)/24),u=lerp(y,h,(j+1)/24);
    r.box(...q(v,u+.008,z),.085,.016,1.877,j%6===0?amber:0x9b8d72,-t)
   }
   for(let k of [-1,1]){
    const v=z+k*.953;
    r.beam(q(a,y+.752,v),q(b,h+.752,v),.038,ash);
    r.beam(q(a,y-.299,v),q(b,h-.299,v),.284,white);
    for(let j=1;j<24;j+=2)r.beam(q(lerp(a,b,j/24),lerp(y,h,j/24),v),q(lerp(a,b,j/24),lerp(y,h,j/24)+1.015,v),.032,wire)
   }
  }
  for(let u of [.147,uL-.121,uR+.153,w-.151]){
   for(let v of [.109,D-.111]){
    let [x,z]=p(u,v),bottom=ground(s,x,z)-.821,top=L+3.056;
    s.box(x,(top+bottom)*.5,z,.257,top-bottom,.251,white,t);
    box(s,x,bottom+.922,z,.383,1.74,.362,0x837c71,t)
   }
  }
  // The roof extends over the half-landing. Deep fascias and a row of
  // pale blades are visible from the road as well as on the way down.
  soffit(s,r,...p(-.214,2.106),...p(w+.147,2.106),L-.358,4.487,0xdad7c7,false);
  for(let j=0;j<3;j++){
   box(s,...q(w*.5,L+2.79-.236*j,D+.148),w+.502,.139,.216,wire,t)
  }
  deck(s,r,5.403,31.877,5.399,33.989,L,2.317,stone,.201);
  fence(s,r,[4.269,32.497],p(uR,.11),L);
  fence(s,r,[6.531,32.498],p(w,.065),L);
  for(let k of [-1,1]){
   box(s,...q(uL*.51,L-.837,D+k*.073),2.091,1.221,.078,blue,t)
  }
  r.print.sign('The Deck',...q(uL*.51,L-.837,D+.118),2.082,1.211,-t,'#203e53','#f6efde','FACULTY   OF   ARTS');
  boards(r,5.417,L+2.528,31.909,PI,2.278,['Exit   ↓','STAIRS'],['The Deck','AS1    /    AS8']);
  // A solid bottom landing meets the existing DEM. Trim the exposed
  // edge, keeping the right side unobstructed for the service path.
  box(s,...q((uR+w)*.5,low-.574,D*.51),w-uR,.685,D*.975,taupe,t);
  for(let i=0;i<3;i++){
   let x=6.999+i*.408;
   let y=low-i*.067;
   deck(s,r,x-.218,36.151,x+.218,36.151,y,2.497,stone,.249)
  }
 }
 function grove(s,r){
  // Keep trunks and the planting strip outside the road and the base
  // of the stair. Higher canopies frame the view out from the lower hall.
  const points=[[-12.946,31.863,13.55,4.662],[-17.39,28.3,9.869,4.28],
   [-23.376,23.336,17.628,6.145],[-28.897,15.28,13.33,4.294],[-31.62,7.052,14.809,4.764],
   [11.015,36.026,14.613,5.066],[18.857,31.222,18.398,6.673],
   [21.619,20.476,11.731,4.577],[28.773,16.061,17.326,6.404],[37.872,10.156,14.379,5.21]];
  RainTree.stand(s,points.map(([x,z,h,w],i)=>[x,z,h,w,i%2?1:-1,ground(s,x,z),i*2.421]));
  const nursery=courtNursery(s);
  const beds=[[-31.663,6.542],[-28.72,14.873],[-23.332,22.447],[-18.323,26.775],[-12.46,30.461],[-9.311,31.245]];
  const east=[[10.476,33.647],[14.261,32.291],[19.201,29.234],[19.639,22.766],[17.966,18.312],[27.318,13.48],[31.255,9.29],[39.159,8.117]];
  for(let b of [beds,east]){
   for(let i=1;i<b.length;i++){
    let {p,q,t,w}=axis(...b[i-1],...b[i]);
    for(let j=0;j<w;j+=.863){
     let [x,z]=p(j,.299*r.rand()),y=ground(s,x,z),h=.426+.424*r.rand();
     nursery.shrub(x,y+.338,z,.958,h,.66,[0x3b7036,0x466032,0x788b36,0x809449][Math.floor(r.rand()*4)],-t);
     if(r.rand()<.3)nursery.shrub(x+.306,y+.901,z+.178,.374,.269,.213,0x9b544d,-t)
    }
   }
  }
  for(let [x,z,h]of [[-18.463,27.849,7.653],[-21.23,24.853,10.196],[15.47,34.629,11.34],[24.75,20.296,8.761],[25.063,22.158,9.857],[32.861,14.329,9.791]]){
   nursery.palm(x,ground(s,x,z),z,h,1.686,.427)
  }
  nursery.bind(228)
 }
 function build(s,r,north,outline){guard(s,r,north,outline);rear(s,r);grove(s,r)}
 return {build}
})();
