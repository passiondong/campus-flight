'use strict';
// Long teaching wings branching off the two spines. Offsets of the openings
// come from intersections of their mapped road and building geometries.
const academicWings={
 49967805:[-.785,192,22,[-84.5,-7.7],'S3'],
 49967806:[-.786,192,22,[-87.5],'S4'],
 49967820:[-.782,191,21.5,[-10.5,7],'S2'],
 49967822:[-.798,194,23.8,[],'S1'],
 49967875:[-.004,191,23.4,[-12,5],'N3'],
 49967883:[.002,194,22.1,[],'N4'],
 49967975:[.01,190,27.35,[-8,17],'N1'],
 49968075:[.007,192,23.6,[-31.6,-7,18],'N2']
};
function raisedLink(s,lecture=false){
 const p=s.b.p[0].map(([x,z])=>[x-s.x,z-s.z]),lo=lecture?4.79:4.47,h=s.b.h;
 const rim=0xe0dbce,metal=0x4c6165;
 s.mass(p,lo,h-lo,lecture?4:1,lecture?0xe3d4bb:0xe3edef,0xafb4ad,lecture?4:2);
 s.cap(p,lo-.027,0xbbbbb5);
 for(let j=0;j<p.length;j++){
  let [x,z]=p[j],[X,Z]=p[(j+1)%p.length],L=Math.hypot(X-x,Z-z);
  if(L<.42)continue;
  for(let y of [h+.09,lo+.03])s.f.bar(s.pt(x,z),s.pt(X,Z),s.base+y,.57,.38,rim);
  let n=Math.ceil(L/(lecture?2.21:2.64));
  for(let i=0;i<n;i++){
   let t=i/n;
   s.box(lerp(x,X,t),(h+lo)*.5,lerp(z,Z,t),.19,h-lo,.23,lecture?rim:metal)
  }
 }
 if(lecture){
  for(let j of [-1,1])for(let m of [-1,1]){
   s.post(j*7.83,1.97,m*8.36,.59,5.98,0xe4dac6)
  }
  s.block(.46,.56,8,8.6,-2.3,7.1,1,0xdce3e9,0x969a99,2)
 }else{
  for(let x of [-32,-23,9,22,32]){
   let z=x<0?-6.4:-3.3,g=height(...s.pt(x,z))-s.base;
   s.post(x,(lo+g-.38)*.5,z,.39,lo-g+.5,0xc8c4b6);
   s.box(x,lo-.22,z,1.36,.37,2.42,0xc8c4b6)
  }
  for(let x=-18;x<33;x+=2.81)s.box(x,lo-.07,-3.46,.21,.15,8.46,0x849399)
 }
}
function teachingWing(s,data){
 const [,w,d,roads,number]=data;
 const H=s.b.h,white=0xe9e8e2,trim=0xd0d2cc,steel=0x63717a,dark=0x435058;
 const pitch=4.09,lo=4.1;
 const rowH=(H-lo)/(s.b.l-1);
 s.block(0,0,w,d-1.74,lo,H-lo,s.b.l-1,0xf1f2ed,0xb3b7b3,4);
 s.box(0,lo,0,w+.45,.56,d+.52,trim);
 // Basement segments are omitted where streets run under a raised bay.
 const openings=roads.map(t=>[t-6.8,t+6.8]);
 let last=-w/2;
 for(let [x,z] of [...openings,[w/2,w/2]]){
  let l=x-last;
  if(l>1){
   let X=last+l/2;
   let high=lo,low=Math.min(...[last,x,X].flatMap(u=>[-d*.5,0,d*.5].map(v=>height(...s.pt(u,v))-s.base)))-.8;
   low=Math.min(low,-.3);
   s.block(X,0,l,d-5,low,high-low,Math.max(1,Math.ceil((high-low)/pitch)),0xdce0de,trim,4)
  }
  last=z
 }
 for(let x of roads){
  for(let j of [-1,1])for(let r of [-1,1]){
   let a=x+6.33*j,b=r*(d/2-2.01),y=height(...s.pt(a,b))-s.base-.55;
   s.box(a,(lo+y)/2,b,.83,lo-y,1.3,trim);
   s.box(a,y+2.1,b,.92,.47,1.39,0xcda154);
   s.box(a,y+1.48,b,.92,.56,1.39,0x3a4448)
  }
  s.box(x,lo-.48,0,1.41,.46,d+.54,spineWhite);
  for(let z of [-5.3,.1,5.52])s.box(x,lo-.79,z,3.04,.17,.33,0xffecc6)
 }
 for(let j=0;j<s.b.l;j++){
  let y=lo+j*rowH;
  for(let f of [-1,1]){
   s.box(0,y-.01,d/2*f,w+.54,.82,2.42,white);
   s.box(0,y+.51,(d/2+.93)*f,w+.45,.22,.45,trim);
   if(y<H-1)s.box(0,y+1.14,(d/2+1.08)*f,w+.11,.08,.11,steel)
  }
 }
 let n=26;
 for(let i=0;i<=n;i++){
  let x=-w*.5+i*w/n,y=height(...s.pt(x,0))-s.base-.73;
  for(let side of [-1,1]){
   s.box(x,(lo+H)/2,side*(d/2-.46),.44,H-lo,1.22,trim);
   if(roads.every(t=>Math.abs(t-x)>6.91)){
    let bottom=Math.min(y,height(...s.pt(x,d/2*side))-s.base-.52,lo-.1);
    s.box(x,(lo+bottom)/2,side*(d/2-.92),.61,lo-bottom,.95,white)
   }
  }
 }
 const cap=H+.74;
 for(let x of [-61,0,61]){
  for(let side of [-1,1])solarRoof(s,x,(d*.5-4.6)*side,cap,54.4,6.98,25,3);
  s.box(x,H+.91,0,30,1.62,4.74,spineTrim);
  for(let j=0;j<7;j++){
   s.box(x-11+j*3.7,H+1.82,0,2.95,.83,3.18,white);
   s.post(x-11+j*3.7,H+2.24,0,1.08,.19,dark)
  }
 }
 const side=(s.b.id%2)?-1:1;
 for(let sign of [-1,1]){
  let x=sign*(w*.5-3.08);
  s.block(x,0,6.18,d-5.88,lo, H-lo+2.2,Math.max(1,s.b.l-1),0xe6e5dd,trim,6);
  s.box(x+sign*3.27,H*.55,0,.58,H*.91,5.4,trim);
  s.box(x+sign*3.6,H-2.61,0,.2,4.65,5.08,0x284459);
  s.sign(number,x+sign*3.73,H-2.59,0,4.32,4.12,'#f7faff',sign*PI/2)
 }
}

