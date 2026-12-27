'use strict';
function inSpineCourt(x,z){
 const a=x+147.2,b=z-599;
 if(Math.abs(a)+Math.abs(b)>270)return false;
 const u=.7024*a+.7118*b,v=.7024*b-.7118*a;
 return u>=-165&&u<47&&v>=-22.7&&v<15.4
}
function southSpine(s){
 const white=spineWhite,trim=spineTrim,roof=spineRoof,low=-9.7,top=20.5;
 // The SE return and two long arms share a roof line. The terrain falls towards the Hive.
 roundLibrary(s,80,-4.42,34.65,1,low,top);
 s.block(73.96,-4.36,12.5,66.9,low,top-low,6,white,roof,4);
 s.block(56.51,.03,24.6,28.86,low,top-low,6,white,roof,4);
 for(let y of [-3.7,.31,4.32,8.33,12.34,16.35,20.36]){
  s.box(73.98,y,-4.36,13.58,.65,67.92,white);
  s.box(56.61,y,.11,25.45,.65,29.63,white)
 }
 s.sign('S O U T H    S P I N E',44.07,6.31,-1,17.66,2.31,'#f6ead1',-PI/2);
 solarRoof(s,72.48,-4.41,21.01,9.7,58.15,5,27);
 solarRoof(s,55.68,-.06,21.01,19.25,24.28,9,12);
 for(let side of [1,-1]){
  let outside=side===1?30.37:38.63,inner=side===1?14.48:23.23;
  let start=side===1?-106.84:-84.32,end=80,L=end-start,center=(outside+inner)*side*.5,X=(start+end)*.5;
  const W=outside-inner;
  s.block(X,center,L,W,low,top-low,7,0xe4e9e7,roof,4);
  for(let j=0;j<=6;j++){
   let y=top-j*4.15;
   s.box(X,y,side*outside,L+.22,.84,1.3,white);
   s.box(X,y,side*(inner-.6),L+.2,.66,2.36,white);
   if(j){
    s.box(X,y+.92,side*(inner-1.6),L,.11,.13,0x9fa4a0);
    s.box(X,y+.49,side*(inner-1.6),L,.72,.18,trim)
   }
  }
  let m=Math.round(L/6.43);
  for(let j=0;j<m;j++){
   const x=start+(j+.5)*L/m;
   s.box(x,7.36,side*(outside-.1),j%4?.32:.67,26.24,.62,white);
   s.box(x,7.42,side*(inner-.69),.51,26.12,1.45,white)
  }
  const f=side>0?5:4;
  for(let j=0;j<f;j++){
   let w=L/f,x=start+(j+.5)*w;
   solarRoof(s,x,side*(outside-5.53),top+.51,w-3.11,8.43,Math.round(w/2.3),4);
   s.box(x,top+.71,side*(inner+2.39),w*.42,1.34,3.94,trim);
   for(let k of [-1,0,1])s.box(x+3.7*k,top+1.58,side*(inner+2.39),2.72,.39,2.52,0x74818b)
  }
 }
 // The shorter NW extension steps up next to block S1.
 // The low link turns beside the glass auditorium, below the curving roof.
 s.block(-143.33,17.76,72.8,11.72,-4.5,7.25,2,white,roof,2);
 deckSlab(s,-143.33,17.76,72.8,11.72,3.16,.43,0xc8b8a1);
 s.box(-143.33,9.51,17.76,72.8,.458,12.94,0xdeddda);
 for(let x=-175;x<-106;x+=7){
  for(let z of [12.62,22.93]){
   s.post(x,6.245,z,.241,6.354,0xc7cccb)
  }
 }
 s.block(-173.36,4.02,11.98,18.47,-4.5,13.83,3,white,roof,2);
 s.box(-173.36,9.53,4.02,12.41,.601,19.24,white);
 s.block(-66.26,8.94,55.13,12.28,-5.42,25.92,6,white,roof,4);
 s.block(11.91,11.75,22.46,6.75,low,top-low,6,white,roof,4);
 s.block(33.64,5.97,21.81,19.5,low,top-low,6,white,roof,4);
 for(let [x,z] of [[-127.76,12.05],[-104.69,12.22],[-30.79,14.54],[-7.54,14.53],[-78.8,-22.56],[-55.7,-22.66],[16.6,-22.44],[40.65,-22.51]]){
  let ring=s.ring(x,z,4.84,14);
  s.mass(ring,-8.5,29.22,7,0xe4e1dc,white,4);
  for(let y of [4.1,12.28,20.68])s.mass(s.ring(x,z,5.01,14),y,.41,0,white,trim);
  s.post(x,21.18,z,2.16,.87,0xb8bab4)
 }
 solarRoof(s,-139,17.9,9.897,58.31,7.31,27,4);
 solarRoof(s,-66.37,9.4,20.87,52.4,7.96,25,4);
 // Three datum levels for the long open court, served by stairs.
 const bays=[[-158,-95,3.17,-2.3,22.43],[-86,-30,1.21,-8.75,20.45],[-21,29,-1.39,-7.58,23.4]];
 const stair=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-PI/2);
 let prior=null;
 for(let [a,b,y,z,d] of bays){
  deckSlab(s,(a+b)/2,z,b-a,d,y,9,0xb9b2a9);
  for(let j=0;j<4;j++)s.box((a+b)/2,y+.04,z+(j-1.5)*3.65,b-a,.045,.18,0xe0d7be);
  if(prior){
   let [px,py]=prior;
   for(let i=0;i<14;i++){
    let h=lerp(py,y,(i+1)/15),step=(a-px)/14;
    deckSlab(s,px+step*(i+.5),-6,step+.004,13.6,h,7,trim)
   }
   for(let z of [-12.62,.61])brace(s,[px,py+1.13,z],[a,y+1.1,z],.071,iron)
  }
  for(let j=0;j<4;j++){
   let x=a+6.58+(b-a-12)*j/3;
   for(let side of [-1,1]){
    let v=z+side*(d/2-2.03);
    if(x>21&&side===1)continue;
    planter(s,x,y+.07,v,6.82,1.6,.64,white,0x598943,22);
    planted.push([...s.pt(x,v),66+j*5,side>0?2:1,s.base+y+.52])
   }
  }
  prior=[b,y]
 }
 stair.stairs(7.72,29.18,11.84,-1.39,29,.42,.71);
 s.b.zh='南区教学长廊'
}

