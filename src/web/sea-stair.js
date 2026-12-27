'use strict';
// Light well at COM3. Three occupied landings inside a round roof light.
// The flight has a solid inner string, solid treads and two working rails.
const SeaStair=(()=>{
 const x=-3.864,z=-10.925,B=4.322,F=8.63,M=12.887,R=17.325;
 const r0=.648,r1=2.664,enter=2.947,turn=tau-1.311,N=26;
 const wood=0xbb885f,warm=0xe3c59f,oak=0x876045,dark=0x303b42,
  bright=0xe7e5dc,shade=0xd3cec2,tint=0x858e8e,glass=0xc1dfe1;
 // Export the same tread, load-bearing skirt and rail profile for the
 // smaller stair in the Alumni House concourse.
 function spiral(x,z,r0,r1,enter,turn,N){
 const at=(a,d)=>[x+d*Math.cos(a),z+d*Math.sin(a)];
 const p=(a,d,y)=>[x+d*Math.cos(a),y,z+d*Math.sin(a)];
 function tread(s,r,a,b,l,h,d,D,mode=0){
  const q=[at(a,d),at(b,d),at(b,D),at(a,D)];
  s.cap(q,h,mode===2?shade:0xccc6b9);
  s.cap(q,l,mode===2?bright:wood);
  s.belt(q,q,l,h,shade);
  addShape(q.map(v=>s.pt(...v)),s.base+l,s.base+h,()=>s.base+h);
  if(mode===0){
   r.beam(p(a+.024,d+.077,h+.002),p(a+.024,D-.065,h+.002),.025,tint);
   r.beam(p(a+.045,d+.089,h+.004),p(a+.045,D-.071,h+.004),.017,0x756150)
  }
 }
 function skirt(s,r,a,b,w,y,t,side,full=true){
  const q=(u,d,h)=>s.v(...p(u,d,h));
  let c=side===1?0xd8b696:0xc69972;
  if(full){
   const lo=y-.279,hi=t-.279,face=side*.087;
   for(let d of [w,w+face]){
    s.tops.quad(q(a,d,lo),q(b,d,hi),q(b,d,t+.137),q(a,d,y+.137),c,1,1,s.i)
   }
   s.tops.quad(q(a,w,lo),q(b,w,hi),q(b,w+face,hi),q(a,w+face,lo),oak,1,1,s.i)
  }
  r.beam(p(a,w,y+1.086),p(b,w,t+1.086),.078,dark);
  r.beam(p(a,w,y+1.128),p(b,w,t+1.128),.069,oak,'wood');
  r.beam(p(a,w,y+.251),p(b,w,t+.251),.032,wood);
  const k=side>0?4:2;
  for(let j=0;j<k;j++){
   let u=lerp(a,b,j/k),h=lerp(y,t,j/k);
   r.box(...p(u,w,h+.58),.036,1.053,.029,side<0?wood:0xc99566,-u)
  }
  const begin=at(a,w),end=at(b,w),{q:pos,t:rot,w:span}=ArtsLink.axis(...begin,...end);
  r.hit(...pos(span/2,Math.min(y,t)-.163),span+.024,1.254,.051,false,rot)
 }
 function flight(s,r,lo,hi){
  for(let i=0;i<N;i++){
   const a=enter+turn*i/N,b=enter+turn*(i+1)/N,y=lerp(lo,hi,i/N),l=lerp(lo,hi,(i+1)/N);
   tread(s,r,a-.00032,b+.00013,y-.167,l,r0,r1);
   skirt(s,r,a,b,r0,y,l,-1);skirt(s,r,a,b,r1,y,l,1)
  }
 }
 return {tread,skirt,flight,at,p}
 }
 const {tread,skirt,flight,at,p}=spiral(x,z,r0,r1,enter,turn,N);
 function level(s,r,y,i){
  const base=enter+turn-tau;
  if(i>0){
   for(let j=0;j<9;j++){
    const a=lerp(base,enter,j/9),b=lerp(base,enter,(j+1)/9);
    tread(s,r,a,b,y-.317,y,r0,2.818,2);
    skirt(s,r,a,b,r0,y,y,-1,false)
   }
  }
  if(i===2){
   for(let j=0;j<N;j++){
    const a=enter+turn*j/N,b=enter+turn*(j+1)/N;
    skirt(s,r,a,b,2.839,y,y,1,false)
   }
   for(let j=0;j<8;j++){
    const a=lerp(base,enter,j/8),b=lerp(base,enter,(j+1)/8);
    skirt(s,r,a,b,r0,y,y,-1,false)
   }
   r.beam(p(enter,r0,y+1.095),p(enter,2.843,y+1.095),.08,dark);
   for(let j=0;j<=14;j++){
    r.box(...p(enter,r0+.154*j,y+.55),.046,1.112,.047,warm);
    if(j%2===0)r.hit(...p(enter,r0+.154*j,y),.177,1.114,.179)
   }
  }
  if(i===0){
   for(let a of [base,enter])r.box(...p(a,r0,y+.526),.078,1.088,.086,wood)
  }
  for(let a of [base,enter]){
   r.box(...p(a,r1,y+.523),.127,1.12,.119,oak,-a)
  }
  const col=at(.753,4.083),[u,v]=col;
  r.round(u,y+2.075,v,.323,4.254,bright);
  r.hit(u,y,v,.619,4.178,.624);
  r.print.sign(['B1','L1','L2'][i],u-.176,y+1.962,v+.28,.49,.321,-.56,'#e9e6dc','#163554');
  for(let j=0;j<10;j++){
   const a=enter+j*.628;
   r.lamp(...p(a,3.322,y+3.676),.168,.053,.145,0xffefd6)
  }
 }
 function build(s,r){
  flight(s,r,B,F);flight(s,r,F,M);
  for(let [i,y]of [B,F,M].entries())level(s,r,y,i);
  for(let d of [2.786,3.684]){
   for(let y of [F,M]){
    s.band(x,z,d,d,y-.585,y-.03,bright,64);
    s.band(x,z,d,d+.397,y-.552,y-.537,0xfff7ec,64)
   }
  }
  // Laminated observation glazing and a pale rim under the garden.
  for(let j=0;j<42;j++){
   const a=2.965+j*tau/42,b=a+tau/42;
   if(j>=34)continue;
   const {q,t,w}=ArtsLink.axis(...at(a,3.792),...at(b,3.792));
   r.part('glass',...q(w/2,M+1.866),w,3.74,.039,glass,-t);
   r.hit(...q(w/2,M),w+.018,3.371,.048,false,t);
   r.box(...q(0,M+1.861),.021,3.766,.027,0xacb9b8,-t);
   r.box(...q(w/2,M+.099),w,.144,.092,shade,-t)
  }
  s.band(x,z,3.886,3.886,R-.837,R+.023,bright,64)
 }
 return {build,spiral}
})();
