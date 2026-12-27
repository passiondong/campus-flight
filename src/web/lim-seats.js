'use strict';
// LT27 slopes down from the entry doors. Every arc is laid out from
// the same virtual centre, so both the seating and the radial stairs
// turn as they climb. The seating plan is estimated from event views.
const LimSeats=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby,seats,rise,step,focus,first,last,upper,lower,head,polar}=LimTjoe;
 const {tread,seat}=ScienceLecture;
 const carpet=0x56575b;
 const spacing=.584,inner=1.249,outer=1.354,middle=13,half=spacing*middle/2;
 const seatY=j=>(j+1)*rise;
 const width=j=>spacing*seats[j]/2+inner;
 function at(j,k,v=.5){const R=first+(j+v)*step;return polar(R,k/R)}
 function bank(r,j,x0,n){
  const R=first+(j+.5)*step,h=seatY(j);
  for(let i=0;i<n;i++){
   const t=(x0+(i+.5)*spacing)/R,[x,z]=polar(R+.022,t),a=PI+t;
   const patch=(j===3||j===4||j===11||j===12)&&((i<2&&x0>-.11)||(i>n-3&&x0<0))||(j===7||j===8)&&(x0===-half&&i<4);
   const tone=patch?0x93a667:[0xbdb7b2,0xc2bfb9,0xb9b5b1,0xbcb8b2][(i*3+j*7)%4];
   const end=i===0?1:i===n-1?-1:0;
   seat(r,27,j,i,x,h,z,a,tone,spacing,end,false);
  }
  const m=Math.ceil(n/3);
  for(let k=0;k<m;k++){
   const arc=spacing*n/m,t=(x0+(k+.5)*arc)/R,[x,z]=polar(R,t),a=PI+t;
   tread(r,x,h,z,a,arc,step+.029,rise,carpet);
   r.hit(x,h-.066,z,arc-.025,1.041,.689,false,a);
   r.box(x,h+.242,z,arc+.013,.113,.157,black,-a)
  }
 }
 function row(r,j){
  const n=(seats[j]-middle)/2,R=first+j*step,y=seatY(j),side=width(j);
  bank(r,j,-half,middle);
  bank(r,j,half+inner,n);bank(r,j,-side,n);
  for(let d of [-1,1]){
   for(let [base,w]of [[half,inner],[side,outer]]){
    for(let i of [0,1]){
     const b=j===0||base===half?base:lerp(width(j-1),side,(i+.5)*.5);
     let m=R+(i+.5)*step*.5;
     const t=d*(b+w*.5)/m,[x,z]=polar(m,t);
     const dw=w+(base===half?0:Math.abs(side-b));
     tread(r,x,y-(1-i)*rise*.5,z,PI+t,dw+.031,step*.5+.026,rise*.5,0x58595c,true)
    }
   }
   // A continuous carpet under the turns fills the outer fan between
   // the aisle and the stepped lining, without sealing the rear landing.
   for(let k=0;k<2;k++){
    const R=first+(j+.5)*step,t=d*(side+outer+.614+1.202*k)/R;
    const [x,z]=polar(R,t);
    if(Math.abs(x)>Math.min(12.63+Math.max(0,z-6.297)*.861,20.136-(z-13.146)*.954)-.721)continue;
    tread(r,x,y,z,PI+t,1.231,step+.045,rise,carpet)
   }
  }
 }
 function lobby(s,r){
  const p=[[-12.929,.056],[12.957,.056],[13.101,4.737]];
  for(let i=12;i>=-12;i--)p.push(polar(last-.137,i*.026));
  p.push([-13.124,4.639]);
  seaPlate(s,[p],upper-.397,upper,shadow,carpet,linen);
  const shoe=(x,z,d)=>r.floor(x,z,2.387,d,upper,.347,carpet,'carpet');
  for(let i of [-1,1]){
   shoe(11.723*i,1.927,3.377);
   r.wall(11.59*i,.233,2.62,.178,upper,4.937,copper,'wood');
   r.print.sign('LT27',i*11.472,upper+2.259,.348,2.441,.899,0,'#383636','#ffeace','LIM SENG TJOE');
   r.print.sign('EXIT',i*12.827,upper+3.112,2.037,1.036,.364,-i*PI/2,'#117053','#f1ffed')
  }
  r.floor(13.092,1.992,.877,2.612,upper,.266,stone,'tile');
  r.wall(0,.321,18.425,.241,upper,4.619,0x282931,'limFelt');
  for(let i of [-1,1]){
   for(let k=0;k<5;k++)r.part('limFelt',i*(3.516+1.209*k),upper+2.265,.482,1.193,4.481,.074,0x30323b);
   r.lamp(i*7.926,upper+2.499,.546,.782,.128,.042,0xfff6de);
   r.box(i*3.884,upper+2.342,.561,1.061,.563,.093,0x1d2023);
   for(let j=0;j<7;j++)r.box(i*3.884,upper+2.111+.073*j,.618,1.033,.023,.012,0x4d5051)
  }
  r.box(0,upper+1.691,.505,5.985,2.421,.178,0x161e24);
  for(let k of [-1,0,1]){
   r.box(k*1.893,upper+1.801,.603,1.844,1.832,.061,0x38434f);
   r.box(k*1.893-.274,upper+1.997,.646,.069,1.438,.026,0x505966);
   r.box(k*1.893,upper+2.253,.657,.619,.052,.039,0xa2aaac);
   r.box(k*1.893+.207,upper+1.226,.665,.921,.583,.048,0x212528);
   r.lamp(k*1.893+.611,upper+1.001,.698,.044,.032,.012,0x74cc9d)
  }
  r.box(0,upper+.889,.642,5.86,.092,.252,0x161819);
  r.box(0,upper+1.728,.631,5.679,.073,.077,0x1c1d1e)
 }
 function build(s,r){
  lobby(s,r);
  for(let j=0;j<seats.length;j++)row(r,j)
 }
 return {build,width,first,last,inner,outer,half,spacing,at}
})();
