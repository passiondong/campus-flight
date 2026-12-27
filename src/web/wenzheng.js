'use strict';
// Axes are the existing mapped building's. The architectural details are a
// visual study of the two elevations of Li Wenzheng Library, not survey data.
const Wenzheng=(()=>{
 const stone=0xe2dfd7,white=0xefeee7,sun=0xf5f5f1,pale=0xd2d0c8,sill=0xb8b6ad,
  soffit=0x9a968b,shade=0x65635c,black=0x33383b,lead=0x5b6568,glass=0x587482;
 const pitch=7.72,pier=j=>7.54+j*pitch,signs=[-1,1];
 // Keep trim out of the walker's contact grid. Structural piers and slabs,
 // the stairs and the boundary of the parapet have their own contact shapes.
 function detail(s){
  return (x,y,z,w,h,d,c,a=0)=>{
   const [u,v,t]=s.v(x,y,z);s.f.box(u,v,t,w,h,d,c,-s.angle-a)
  }
 }
 function tower(s,b,x,a){
  const z=43*a;
  s.block(x,z,11.94,13.42,-1.42,32.9,0,0xe0dbce,0xa49f96);
  // A very narrow slot wrapping around the corner pilaster.
  for(const i of signs){
   const u=x+i*3.676;
   b(u,15.76,49.788*a,.63,29.95,.184,black);
   b(u,15.78,49.89*a,.318,29.89,.067,0x52717b);
   b(u+i*.339,15.7,49.937*a,.14,29.78,.45,white);
   b(x+i*5.995,15.36,z-a*1.63,.1,30.66,.557,0x475258);
   b(x+i*6.014,15.36,z-a*1.56,.151,30.68,.18,0x283136);
   for(let j=1;j<=8;j++)b(u,j*3.37+1.458,49.935*a,.547,.085,.056,0x9da9a6);
  }
  for(const [y,w,h,d,c] of [
   [30.13,12.58,.5,14.12,0xc8bfac],[30.57,13.77,.411,15.24,0xe7dfcc],
   [30.87,15.1,.28,16.48,0xc5bead],[31.183,15.38,.356,16.72,white],
   [31.9,12,.931,13.52,0x93958b],[32.362,14.59,.166,16.02,shade],
   [32.726,15.33,.611,16.77,0xe0dcd2],[33.102,15.52,.157,16.94,sun]
  ])s.box(x,y,z,w,h,d,c);
  for(const i of signs){
   for(let j=-7;j<=7;j++){
    b(x+.939*j,31.79,z+i*7.721,.126,1.05,.114,lead);
    b(x+6.95*i,31.79,z+1.01*j,.114,1.05,.126,lead)
   }
   b(x,32.053,z+i*7.728,13.99,.083,.075,lead);
   b(x+6.958*i,32.053,z,.075,.083,15.51,lead)
  }
 }
 function wing(s,b,q){
  const x=q*81;
  s.block(x,0,34,32,-1.8,22,4,0xdce1df,0x899495,2);
  for(let j=1;j<=4;j++){
   const h=5*j;
   s.box(x,h,0,35.7,.729,33.46,stone);
   b(x,h-.416,0,35.04,.148,33.15,0x736f67)
  }
  s.box(x,20.63,0,36,1,34,pale);
  for(const a of signs){
   const X=q*94,Z=a*12;
   s.box(X,11.81,Z,7,26,9,pale);
   b(X+q*1.58,12.36,Z+a*4.54,.501,24.37,.088,lead);
   b(X+q*3.525,12.36,Z-a*.96,.081,24.37,.512,lead);
   s.box(X,24.94,Z,9,.756,11,stone);
   s.box(X,25.53,Z,8,.568,10,shade);
   s.box(X,26,Z,10,.68,12,white);
   tower(s,b,q*61.49,a);
   for(let j=0;j<6;j++)b(q*(67.85+j*3.845),10.04,16.28*a,.358,20.09,.51,pale);
   for(let j=0;j<4;j++)b(q*63.89,12.46,a*(18.32+j*4.014),2.64,26.44,1.56,stone)
  }
 }
 function row(s,b,a,q){
  for(let j=0;j<=6;j++){
   const x=q*pier(j);
   // Two full height square piers separated by an open shadow joint.
   for(let u of signs){
    const X=x+u*.866;
    s.box(X,12.71,48.44*a,1.347,28.11,3.285,stone);
    b(X+u*.579,16.44,50.108*a,.076,20.08,.056,0xece9df);
    b(X,26.334,48.47*a,1.533,.296,3.448,white);
    b(X,26.588,48.46*a,1.616,.215,3.65,sun);
    b(X,5.949,48.457*a,1.544,.17,3.454,pale);
    b(X,6.113,48.467*a,1.613,.201,3.452,white)
   }
   b(x,12.927,48.63*a,.41,27.15,.269,0x363a37);
   if(j===6)continue;
   const X=x+q*pitch*.5;
   // Shorter secondary blades float in the glazing with one square light.
   s.box(X,16.609,48.074*a,1.871,15.674,2.266,pale);
   for(let k of signs){
    let m=X+1.613*k;
    // Inset charcoal window reveals give the pale hanging blades depth.
    b(m,15.892,47.332*a,1.399,19.501,.119,0x354248);
    for(let y of [6.231,9.097,13.561,17.887,22.311]){
     const hi=y<8?2.728:y>22?3.281:4.237;
     b(m,y+hi*.5,47.416*a,1.283,hi-.163,.134,j%3===1?0x445059:0x3c4a50);
     b(m,y+hi*.5,47.489*a,.042,hi-.161,.048,0x2d3538);
     b(m,y+.789,47.511*a,1.305,.064,.046,0x293434);
    }
    b(X+.925*k,16.612,49.194*a,.062,15.657,.111,0xb3b1a8)
   }
   b(X,23.01,49.393*a,1.34,1.45,.164,0x888984);
   b(X,23.01,49.501*a,1.172,1.263,.079,0x455965);
   b(X,23.01,49.542*a,.052,1.269,.053,0x7c878a);
   b(X,23.666,49.547*a,1.292,.061,.114,white);
   b(X,22.353,49.553*a,1.299,.09,.143,stone);
   b(X,8.724,48.12*a,1.934,.164,2.291,0x847e71);
   if(j>0){
    s.box(X,2.56,48.05*a,4.628,6.709,2.31,0xd2ccbe);
    b(X,3.296,49.232*a,2.978,2.947,.129,0x35474f);
    b(X,4.092,49.296*a,2.969,.11,.092,0x78898e);
    b(X,3.291,49.32*a,.094,3.09,.117,0x969e99);
    b(X,1.786,49.307*a,2.879,.121,.326,sill)
   }
  }
  s.box(q*37.762,5.743,48.34*a,36.648,.54,3.591,stone);
  b(q*37.731,6.08,48.455*a,36.617,.137,3.642,white)
 }
 function elevation(s,b,a){
  for(const q of signs)row(s,b,a,q);
  // Dark horizontal spandrels stay behind the stone screen.
  for(let y of [9.46,13.733,18.144,22.578,26.19]){
   b(0,y,47.093*a,112,.165,.191,0x334752);
   b(0,y+.16,47.108*a,112,.134,.237,0x8a9696)
  }
  for(let i=-4;i<=4;i++)b(i*1.427,17.96,47.16*a,.095,17.106,.227,lead);
  // The pale central inset is distinct from the shaded panes on either side.
  s.box(0,19.658,48.055*a,5.893,10.25,2.331,0xdedacb);
  b(0,22.659,49.233*a,2.011,2.09,.174,0xc2b9aa);
  b(0,22.659,49.357*a,1.603,1.627,.118,0x74929d);
  b(0,21.762,49.366*a,1.898,.125,.365,sill);
  for(let u of signs)b(u*2.806,19.677,49.237*a,.106,10.126,.081,pale);
  for(const [y,h,d,z,c] of [
   [26.722,.3,4.29,48.965,soffit],[27.061,.421,5.384,49.372,white],
   [27.352,.263,5.746,49.416,0xc2bcaf],[27.768,.613,5.98,49.464,pale],
   [28.112,.171,6.107,49.506,sun],[29.369,.236,1.02,52.039,0xd2cabc],
   [29.559,.234,1.233,52.101,white]
  ])s.box(0,y,a*z,113.66,h,d,c);
  // Pierced limestone balustrade with a real gap behind the coping.
  for(let i=-29;i<=29;i++){
   b(i*1.92,28.736,51.957*a,.396,1.15,.946,white);
   b(i*1.92,28.77,51.393*a,.143,1.201,.099,0x787977)
  }
  b(0,28.905,51.363*a,111.881,.083,.089,0x5b605e)
 }
 function entry(s,b,a){
  const bottom=a>0?4.7:.18;
  // Three roof blades separated by actual light wells. Two solid returns
  // connect the rear mullions to the piers at the front of the landing.
  for(const [x,w] of [[-13.069,7.693],[0,11.887],[13.069,7.693]]){
   s.box(x,14.532,51.23*a,w,.874,8.52,0xd5cfc0);
   b(x,14.041,51.234*a,w-.13,.122,8.344,0xbab8af);
   for(let i=0;i<6;i++){
    const X=x+w*(i-2.5)/6;
    b(X,13.977,51.059*a,.048,.051,7.697,shade)
   }
   for(const dir of signs){
    const X=x+dir*(w*.5-.819);
    b(X,13.954,51.084*a,.26,.09,7.636,0x484c4b);
    b(X,13.889,51.094*a,.168,.048,7.193,0xe2dccc)
   }
  }
  for(let q of signs)for(let j of [0,1]){
   const x=q*pier(j);
   for(let i of signs){
    s.box(x+i*.866,(14.36+bottom)/2,52.168*a,1.424,14.36-bottom,4.31,stone);
    b(x+i*.866,bottom+.19,52.168*a,1.46,.39,4.34,sill)
   }
   b(x,14.275,52.15*a,3.137,.364,4.319,0xbbb6a8)
  }
  s.box(0,14.621,55.205*a,33.839,1.224,.675,white);
  b(0,14.054,55.541*a,33.83,.077,.038,0x939490);b(0,15.247,55.39*a,33.879,.059,.414,0xe0e2dc);
  for(let i=-11;i<=11;i++)b(i*1.445,14.574,55.556*a,.035,1.034,.046,0x969996);
  for(let i=-2;i<=2;i++){
   b(i*2.145,10.137,47.244*a,.083,1.786,.235,0x93a5a3);
   b(i*2.145,13.667,47.24*a,.083,1.163,.236,0x93a5a3)
  }
  for(let y of [9.545,10.831,13.169])b(0,y,47.169*a,12.03,.087,.296,0x516066);
  if(a>0){
   s.box(0,12.04,47.347,11.134,2.285,.497,0x333232);
   b(0,12.042,47.598,10.786,2.098,.062,0x262a2d);
   libraryPlaque(s);portico(s,b)
  }else{
   // Long low gallery framing the lower entrance on the garden side.
   s.box(0,5.045,-50.943,33.864,.575,7.859,pale);
   b(0,5.306,-54.872,33.9,.256,.257,white)
  }
 }
 function portico(s,b){
  // The pale reveal frames the working doors. The upper strip of glass
  // is fixed to vertical fins by pairs of small steel point supports.
  const clip=0xa1acaa,black=0x242b2d;
  for(let side of signs){
   s.box(5.224*side,6.407,47.486,.445,3.411,.588,white);
   b(4.969*side,6.423,47.409,.076,3.366,.551,black);
   b(5.224*side,4.94,47.535,.46,.468,.551,0x979891);
   for(const h of [5.85,7.066])b(side*5.224,h,47.794,.43,.024,.038,0x8d8f8e);
   for(let j of [0,1])for(let i of signs){
    const x=side*pier(j)+.866*i;
    b(x,5.029,54.369,1.449,.626,.142,0xbab8b0);
    b(x,5.353,54.391,1.449,.066,.16,0xaaa8a1);
    b(x,9.68,54.334,.024,8.624,.043,0xa2a29d);
    for(let r=1;r<10;r++)b(x,5.006+r*.912,54.329,1.427,.021,.031,0xb5b6b0);
    b(x,14.036,54.63,1.454,.124,1.081,sill)
   }
   // Dark returns on the side bays. Shadow gaps split the paired columns.
   for(let j=0;j<5;j++)b(side*(9.37+j*1.034),7.49,47.316,.072,5.376,.355,0x293536);
   for(let j=0;j<2;j++)b(side*pier(j),9.57,53.39,.326,8.728,.123,0x797a78)
  }
  b(0,7.884,47.474,10.909,.41,.618,white);
  b(0,7.658,47.478,10.024,.069,.528,black);
  for(let i=-4;i<=4;i++)b(i*1.177,7.88,47.796,.022,.394,.034,0x96998e);
  b(0,8.286,47.37,10.789,.434,.221,0x292c28);
  s.sign('南 门    ·    二 层 大 厅',0,8.291,47.511,3.196,.324,'#f4e6c6');
  for(let k=-2;k<=2;k++){
   const x=2.104*k;
   b(x,9.7,47.319,2.10,2.491,.079,[0x485d60,0x44595b,0x45595c,0x42575a,0x475b60][k+2]);
   for(let h of [8.642,9.747,10.774])for(let q of signs){
    b(x+q*.915,h,47.408,.082,.079,.147,clip);
    b(x+q*.979,h,47.383,.162,.026,.027,0x767f7d)
   }
   for(let q of signs)b(x+q*1.044,9.704,47.355,.024,2.51,.127,0x758684)
  }
  b(0,10.935,47.446,10.634,.087,.217,black);
  // Longer runs visibly separate the five panels of each soffit.
  for(let [x,w] of [[-13.069,7.693],[0,11.887],[13.069,7.693]]){
   for(let dir of signs){
    const u=x+dir*w*.33;
    b(u,13.964,51.161,.143,.083,8.203,0x393d40);
    b(u+dir*.59,13.959,51.161,.07,.077,8.19,0x414343)
   }
   for(let j=0;j<5;j++)b(x,13.973,47.825+j*1.513,w-.16,.038,.042,0x8d8d89);
   b(x,13.987,47.495,w-.183,.073,.165,black)
  }
  // Low polished handrails return down the two side walls of the flight.
  const low=Math.min(4.52,height(...s.pt(0,57+26.5*.42))-s.base);
  for(const a of signs){
   const x=a*19.727,z=56.939;
   for(let i=0;i<=9;i++){
    const u=z+1.251*i,y=lerp(4.7,low,i/9);
    b(x,y+.539,u,.076,1.101,.083,clip);
    b(x,y+.049,u,.156,.099,.139,0x6f7778)
   }
   for(const h of [.76,1.076]){
    brace(s,[x,4.7+h,z],[x,low+h,z+11.258],h>.8?.053:.028,0xb5bdbc,8);
    b(x,4.7+h,55.196,.093,.098,3.53,clip);
    b(x,low+h,68.608,.084,.089,.849,clip)
   }
   b(x,low+.539,68.976,.079,1.092,.082,clip)
  }
 }
 // The official 4F and 5F visitor charts agree with the oblique aerials:
 // two open courts separate the outer reading rooms from a narrower centre spine.
 function upper(s){
  const w=129,d=94,gap=22.16;
  for(let t of signs){
   s.block(0,t*34.58,w,24.84,9.45,18.55,4,0xdce0d8,0xd0c4b0,2);
   s.block(t*57.44,0,14.12,44.32,9.45,18.55,4,0xe4e1d8,0xd3c8b7,2)
  }
  s.block(0,0,26.89,gap*2,9.45,18.55,4,0xccdbdb,0xbdb7aa,2);
  for(let t of signs)s.block(31.913*t,0,36.976,gap*2,9.446,1.216,0,0xcccec4,0xbeb6a6)
 }
 function roof(s,b){
  const seal=0xc1b4a4,trim=0xe3dcd0,col=0x676e70,sill=0xd9d6c9;
  function parapet(x,z,w,d){
   b(x,28.386,z,w,.802,d,seal);b(x,28.81,z,w+.107,.123,d+.107,trim)
  }
  const plants=[];
  for(let t of signs){
   // The vertical reveals read as two deep wells from the library lawn.
   for(let k of [-1,1]){
    parapet(t*31.88,k*22.32,37.53,.294);
    for(let n=0;n<5;n++){
     let y=10.764+n*4.245;
     b(t*31.91,y,k*21.863,36.954,.474,.667,trim);
     if(n===4)continue;
     for(let j=0;j<13;j++){
      const x=t*(13.653+j*3.035);
      b(x,y+2.142,k*21.941,.333,3.981,.416,0xc1bbb1);
      b(x+.262,y+2.142,k*21.832,.103,3.981,.123,col)
     }
    }
    for(let j=0;j<8;j++){
     const x=t*(15.829+4.534*j);
     b(x,28.045,k*34.606,.052,.056,23.476,0xa69d90)
    }
    for(let j=0;j<8;j++)b(0,28.045,k*(23.315+j*2.952),128.423,.038,.047,0xb8a997);
    b(t*54.9,28.23,k*30.1,7.13,.502,8.071,0xa5a199);
    for(let j=0;j<5;j++)b(t*54.9,28.636,k*(27+j*1.514),6.851,.351,.887,j%2?sill:0xc4c6bf)
   }
   for(let x of [13.32,50.49]){
    parapet(t*x,0,.296,44.96);
    for(let j=-7;j<=7;j++){
     let z=2.913*j;
     b(t*(x+(x<14?.29:-.29)),19.21,z,.591,17.39,.281,0xc9c9bf);
     if(j%3===1)b(t*(x+(x<14?.585:-.585)),20.7,z,.072,4.21,.23,col)
    }
    for(let k=0;k<5;k++)b(t*(x+(x<14?.39:-.39)),10.86+k*4.21,0,.856,.518,44.411,sill)
   }
   // Tall curved reading-room bay within each courtyard.
   let arc=[];
   for(let j=-9;j<=9;j++){let z=j*1.443;arc.push([t*(50.39-3.713*Math.sqrt(Math.max(0,1-(z/13.12)**2))),z])}
   arc.push([t*50.421,13.04],[t*50.421,-13.04]);
   s.mass(arc,10.67,13.543,3,0xc5ced2,0xf3f2ee,2);
   for(let j=0;j<19;j++)b(arc[j][0],17.381,arc[j][1],.164,13.381,.146,0xab9781);
   for(let j=0;j<5;j++){
    const x=t*(19.63+j*5.41);
    for(let z of [-14.11,14.11]){
     b(x,10.92,z,4.21,.48,2.551,trim);
     let [u,y,v]=s.v(x,11.339,z);
     plants.push([u,y,v,2.069,.554,1.236,j%2?0x638142:0x456634,-s.angle])
    }
    b(x,10.692,0,.089,.047,42.45,0x958778)
   }
   parapet(t*63.968,0,.366,75.05);
   b(0,28.108,t*44.354,111.43,.244,1.309,seal);
   for(let u of [22.8,30.1,38.2,45.1]){
    b(u*t,28.352,37.582,4.942,.692,1.732,0x9a9d94);
    for(let j=-1;j<2;j++)b((u+j*1.47)*t,28.77,37.582,1.03,.328,1.176,0xb0b0a8)
   }
  }
  for(let j=-3;j<=3;j++)for(let i=-5;i<=5;i++){
   b(j*3.124,28.096,i*3.655,3.067,.179,3.585,(i+j)%3?0xc5b9a6:0xcfc4b0)
  }
  for(let j of [-1,1]){
   b(j*12.056,28.224,0,1.711,.382,41.662,0x607d84);
   for(let n=-10;n<=10;n++)b(j*12.058,28.464,2.011*n,1.839,.128,.101,stone)
  }
  // Skylight over the central reading stair. Keep the lower rooms playable.
  b(0,28.391,-6.21,7.083,.66,10.631,0xadb0a5);
  b(0,28.812,-6.21,6.5,.319,10.12,0x718c92);
  for(let j=-2;j<=2;j++)b(j*1.52,28.98,-6.21,.162,.171,10.221,sill);
  for(let j=-4;j<=4;j++)b(0,28.98,-6.21+1.199*j,6.51,.174,.135,trim);
  Understory.row(plants,{max:247})
 }
 function stair(s,b){
  s.box(0,1.878,51.925,45,5.644,9.85,pale);
  const low=s.stairs(0,57,40,4.7,27,.42,10);
  for(const a of signs){
   s.box(a*21.25,4.97,51.985,2.47,1.071,9.892,stone);
   b(a*21.25,5.555,51.985,2.612,.14,9.907,white);
   // The inclined side walls are planar, not stacks of vertical bars.
   const piece=(x,z,y)=>s.v(x*a,y,z);
   for(let j=0;j<9;j++){
    const z=56.795+j*1.26,Z=z+1.26,y=.816+lerp(4.7,low,j/9),Y=.816+lerp(4.7,low,(j+1)/9);
    const mid=20.641;
    // Collision stays back from the unobstructed width of the steps.
    recordPrism(s,[[19.956*a,z],[21.34*a,z],[21.34*a,Z],[19.956*a,Z]],low-.51,y+.16);
    for(const [l,r,h1,h2,color] of [[19.95,21.33,null,0,stone],[19.889,21.395,0,.133,white],[20.007,20.082,-.128,-.059,0x928c7b]]){
     const v=(X,d,k)=>piece(X,d?Z:z,k===null?low-.56:(d?Y:y)+k);
     const A=v(l,0,h1),B=v(r,0,h1),C=v(r,1,h1),D=v(l,1,h1),
      E=v(l,0,h2),F=v(r,0,h2),G=v(r,1,h2),H=v(l,1,h2);
     for(const p of [[A,D,H,E],[B,F,G,C],[E,H,G,F],[D,C,G,H],[A,E,F,B]])
      s.tops.quad(...(a>0?p:p.reverse()),j%3===1&&h1===null?0xe1dbcc:color,1,1,s.i)
    }
    b(a*mid,(y+low-.56)*.5,z,1.391,y-low+.772,.024,0xb8b1a0)
   }
   for(let j=0;j<27;j++){
    const y=lerp(4.7,low,j/27),z=57+j*.42;
    b(a*19.392,y-.067,z,1.149,.152,.421,0xbcb5a4);
    for(let x of [2.9,11.406])b(x*a,y+.004,z,.37,.009,.417,0xd4ccba)
   }
   for(let x of [4.46,6.831]){
    const X=a*x;
    s.post(X,4.99,54.987,.366,.576,0x726653);
    b(X,5.294,54.987,.846,.106,.846,0x9c895e);
    b(X,5.361,54.987,.725,.038,.725,0x493b2a)
   }
  }
 }
 function clad(s){
  const b=detail(s);
  for(let sign of signs){
   wing(s,b,sign);
   elevation(s,b,sign);
   entry(s,b,sign)
  }
  roof(s,b);stair(s,b)
 }
 function garden(k){
  const anchor=Venues.library.site,s=k.site(anchor.x,anchor.z,anchor.angle);
  s.base=anchor.base;
  const low=Math.min(4.52,k.y(s,0,57+26.5*.42));
  for(let a of signs){
   for(let x of [4.46,6.831]){
    const [u,y,v]=s.v(a*x,5.353,54.987);
    k.garden.add('palm',u,y,v,2.797,1.202,2.797,0x35542d,s.angle+a)
   }
   for(let q of signs)for(let j=0;j<=6;j++)for(let i of signs){
    k.strip(s,pier(j)*q+i*.866,6.256,50.143*a,.481,.062,0xffdf9f)
   }
   for(let [x,w] of [[-13.069,7.693],[0,11.887],[13.069,7.693]])for(let q of signs){
    for(let j=0;j<3;j++)k.strip(s,x+q*(w/2-.819),13.859,(48.927+j*2.156)*a,.136,0,0xffefd0,1.868)
   }
   k.strip(s,0,27.77,52.485*a,112.961,.053,0xffdfb3);
   k.strip(s,0,14.06,55.578*a,33.791,.038,0xffedd0);
   for(let i=2;i<27;i+=4){
    const z=57+i*.42+.249,y=lerp(4.7,low,i/27)-.048;
    k.strip(s,19.395*a,y,z,.53,.044,0xffda9d)
   }
  }
 }
 return {clad,garden,upper}
})();
