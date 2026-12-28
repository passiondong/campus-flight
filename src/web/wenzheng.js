'use strict';
// Axes are the existing mapped building's. The architectural details are a
// visual study of the two elevations of Li Wenzheng Library, not survey data.
const Wenzheng=(()=>{
 const stone=0xecebe6,white=0xf4f4ee,sun=0xf6f7f5,pale=0xe1e0d6,sill=0xb8b6ad,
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
 // The small end pavilions each have a stair and a single tall, narrow
 // roof over the external wall. They are exterior stops only.
 function pavilion(s,q){
  const g=setAxis(s,0,0,-q*PI/2),b=detail(g),concrete=0xdddace;
  g.block(0,94.31,39.83,9.416,-1.925,25.981,0,concrete,0x9c9b8e);
  for(const [y,w,h,d,c] of [[23.367,40.481,.491,10.318,stone],
   [23.774,41.166,.331,11.089,white],[24.146,41.819,.437,11.738,stone],
   [24.602,40.539,.601,10.523,0x8c8b7a],[25.042,42.011,.274,11.802,white]])
   g.box(0,y,94.33,w,h,d,c);
  b(0,25.221,94.33,39.83,.105,9.93,0x85816e);
  for(let i=-12;i<=12;i++)b(1.579*i,24.547,99.822,.147,.708,.148,white);
  const frame=0x788181;
  for(const a of signs){
   const side=19.95*a;
   // Tall slot windows on the returns.
   b(side,11.698,96.853,.191,22.147,3.244,0x314952);
   for(let j=0;j<5;j++){
    b(side+a*.084,2.972+j*4.416,96.842,.069,4.144,3.012,glass);
    b(side+a*.112,.809+j*4.416,96.87,.13,.218,3.255,pale)
   }
   b(side+a*.13,11.753,96.83,.14,22.21,.103,frame);
   for(let i of [9.419,11.818,14.208]){
    const x=a*i;
    b(x,12.573,99.096,.923,3.598,.191,lead);
    b(x,12.57,99.211,.611,3.343,.076,glass);
    b(x,10.734,99.307,1.045,.158,.657,white);
    b(x,13.47,99.298,.847,.1,.117,lead)
   }
   for(let x of [6.929,17.142])b(a*x,11.533,99.206,.701,23.19,.665,stone);
   for(let i=1;i<=7;i++)b(a*13.491,i*2.996,99.039,12.478,.037,.082,sill)
  }
  b(0,10.019,99.143,13.284,16.233,.304,black);
  for(let j=0;j<=2;j++){
   const y=6.021+j*4.353;
   for(let i=-3;i<=3;i++)
    b(i*1.86,y+1.008,99.307,1.764,3.334,.091,[0x57717a,0x4f686e,0x516c7a][j]);
   for(const i of [-1,1])b(i*4.98,y,99.499,3.062,.754,.744,pale);
   b(0,y-.927,99.357,13.162,.234,.228,frame)
  }
  for(let j=-3;j<=2;j++)b((j+.5)*1.861,10.085,99.418,.117,15.956,.228,frame);
  for(const a of signs){
   b(4.975*a,5.499,99.706,3.051,9.805,1.121,stone);
   b(3.491*a,6.178,99.745,.574,8.338,1.203,white);
   b(3.227*a,3.648,99.482,.116,2.658,.124,lead);
   for(let i=0;i<2;i++){
    const x=a*(.766+1.537*i);
    b(x,3.65,99.431,1.467,2.609,.108,0x415864);
    b(x,3.516,99.494,1.404,.118,.077,0x868985)
   }
  }
  b(0,5.76,99.842,7.819,.538,1.864,pale);
  b(0,6.234,99.836,7.963,.407,2.143,sun);
  b(0,17.986,99.513,13.497,.481,.877,white);
  // The paths at either end are at different grades. Keep the risers
  // comparable in height and stop well short of the outer walk.
  const top=2.342,n=q<0?19:13,step=.342,from=101.472,end=from+n*step;
  const ground=height(...g.pt(0,end))+.055-g.base;
  const at=i=>lerp(top,ground,i/n);
  deckSlab(g,0,100.235,11.211,2.473,top,4.312,concrete);
  recordStairs(g,0,from+step/2,7.207,top,n,step,0,ground);
  for(let a of signs){
   g.box(4.643*a,1.014,100.331,2.005,4.481,2.329,pale);
   b(a*4.645,3.338,100.344,2.111,.166,2.422,white);
   const post=(j,h)=>[3.802*a,h+.771,from+j*step];
   brace(g,post(-.25,top),post(n-.25,ground),.066,lead,6)
  }
  for(let i=0;i<n;i++){
   const z=from+(i+.5)*step,t=at(i);
   b(0,(t-2.35)/2,z,7.22,t+2.35,step+.003,0xbab8af);
   b(0,t-.031,z+.01,7.214,.062,step+.02,pale);
   for(let a of signs){
    const x=a*3.851;
    g.box(x,(t-1.977)/2,z,.484,t+2.723,step,sill);
    b(x,t+.395,z,.538,.087,step+.003,stone);
    if(!(i%3)||i===n-1)b(a*3.802,t+.529,z,.084,.431,.082,lead)
   }
  }
 }
 function wing(s,b,q){
  const x=q*77.436;
  s.block(x,0,26.477,32,-1.93,22,4,0xdce1df,0x899495,2);
  for(let j=1;j<=4;j++){
   const h=5*j;
   s.box(x,h,0,26.56,.729,33.46,stone);
   b(x,h-.416,0,26.444,.148,33.15,0x736f67)
  }
  s.box(x,20.63,0,26.771,1,34,pale);
  for(const a of signs){
   tower(s,b,q*61.49,a);
   for(let j=0;j<6;j++)b(q*(67.85+j*3.845),10.04,16.28*a,.358,20.09,.51,pale);
   for(let j=0;j<4;j++)b(q*63.89,12.46,a*(18.32+j*4.014),2.64,26.44,1.56,stone);
   s.box(x,21.571,a*16.646,25.673,1.306,.475,stone);
   b(x,22.296,a*16.65,25.928,.162,.559,white);
   if(q>0){
    const L=Math.hypot(18.326,15.519);
    b(79.127,21.789,7.76*a,L,.962,.579,stone,-a*.70266);
    b(79.129,22.306,7.76*a,L+.087,.119,.657,sun,-a*.70266)
   }else{
    for(let j=0;j<4;j++){
     const z=1.92+j*3.91;
     b(x,21.286,a*z,23.588,.195,3.493,0xab9984);
     b(x,21.893,a*z,24.215,.194,.431,white);
     for(let i=-1;i<=1;i++)b(x+i*7.821,21.585,a*z,.323,.733,.314,sill)
    }
   }
  }
  if(q>0)b(77.171,21.188,0,24.565,.111,32.516,0xa46b51);
  else for(let i=-1;i<=1;i++)b(x+i*7.821,21.932,0,.37,.119,30.714,white);
  pavilion(s,q)
 }
 function row(s,b,a,q){
  for(let j=0;j<=6;j++){
   const x=q*pier(j);
   // Two full height square piers separated by an open shadow joint.
   for(let u of signs){
    const X=x+u*.866;
    s.box(X,12.71,48.44*a,1.424,28.11,3.285,stone);
    b(X,26.334,48.47*a,1.533,.296,3.448,white);
    b(X,26.588,48.46*a,1.616,.215,3.65,sun);
    b(X,5.949,48.457*a,1.544,.17,3.454,pale);
    b(X,6.113,48.467*a,1.613,.201,3.452,white);
    if(quality)for(let i=0;i<15;i++){
     const y=6.723+i*1.333;
     b(X,y,50.089*a,1.412,.018,.018,0xbebbb1)
    }
   }
   b(x,12.927,48.63*a,.366,27.15,.269,0x77796f);
   if(j===6)continue;
   const X=x+q*pitch*.5;
   // Shorter secondary blades float in the glazing with one square light.
   s.box(X,16.181,48.101*a,2.084,16.689,2.479,pale);
   b(X,23.01,49.393*a,1.34,1.45,.164,0x888984);
   b(X,23.01,49.501*a,1.172,1.263,.079,0x73929c);
   b(X,23.666,49.547*a,1.292,.061,.114,white);
   b(X,22.353,49.553*a,1.299,.09,.143,stone);
   b(X,7.805,48.12*a,2.096,.164,2.54,0x88857d);
   // The windows are set back from the paired outer piers. Open
   // steel rails sit over the horizontal limestone transoms, in
   // contrast to the flush square lights in the shorter blades.
   for(let side of signs){
    const u=X+side*1.659;
    b(u,16.435,a*48.11,1.214,18.637,.144,0x243839);
    for(let j=0;j<4;j++){
     const y=7.913+4.466*j;
     const dark=(j*11+3*side+q*7)%5;
     b(u,y+1.979,a*48.221,.973,3.462,.135,dark===0?0x4d646c:dark===1?0x35454c:0x31464e);
     b(u+.297,y+1.891,a*48.31,.052,3.256,.128,0x8c989a);
     b(u,y+2.821,a*48.343,1.147,.089,.086,0x809394);
     b(u,y,a*48.751,1.266,.454,1.251,pale);
     b(u,y+.237,a*49.334,1.258,.107,.28,white);
     for(let v of [.56,.934,1.218])b(u,y+v,49.292*a,1.245,.042,.06,0x7a8280);
     b(u-.133,y+.756,49.302*a,.046,.976,.057,lead)
    }
   }
   if(quality)for(let j=1;j<14;j++)b(X,7.763+1.174*j,49.357*a,2.066,.021,.023,0xbab8ad);
   for(let q of signs)b(X+.695*q,22.99,49.531*a,.063,1.449,.157,stone);
   if(j>0){
    s.box(X,2.56,48.05*a,4.628,6.709,2.31,0xd2ccbe);
    b(X,3.296,49.232*a,2.612,2.906,.129,0x586973);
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
  for(let u of signs){
   b(u*2.806,19.677,49.237*a,.106,10.126,.081,pale);
   const x=4.433*u;
   b(x,20.796,47.31*a,2.918,10.433,.148,0x477488);
   for(let j of [-1,1]){
    const z=j*.715+x;
    b(z,21.281,47.407*a,1.376,5.306,.115,j>0?0x6592a3:0x4c809c);
    b(z,16.884,47.433*a,1.381,2.661,.113,0x416e80)
   }
   for(let h of [15.233,18.376,22.448,24.126,25.987])b(x,h,47.506*a,2.918,.088,.134,0x354955);
   for(let v of [-1,0,1])b(x+v*1.424,20.577,47.52*a,.076,10.334,.138,0x394850);
   for(let y of [18.692,19.13,19.531])b(x,y,47.661*a,2.921,.043,.106,0x91a6a4)
  }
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
 }
 // Roof plan from the SEU overlook, checked against the two oblique
 // views. The courts really interrupt the upper floors. The shared
 // ceiling below stays at the datum of the public two-level interior.
 function upper(s){
  const mass=(x,z,w,d)=>s.block(x,z,w,d,9.45,18.55,4,0xdce0d8,0xbab9b1,2);
  mass(0,0,27,45.6);
  for(let a of signs){
   mass(0,a*34.9,129,24.2);
   mass(a*55.55,0,17.9,45.6);
   s.box(a*30.05,9.383,0,33.108,.148,45.633,0x99988c);
   // A curved stair enclosure projects into each court.
   const g=setAxis(s,0,0,a*PI/2),b=detail(g);
   const edge=x=>-40.214-Math.pow(x/15.8,2)*3.911;
   const curve=Array.from({length:21},(_,i)=>{
    const x=15.8*(i/10-1);
    return [x,edge(x)]
   });
   g.mass([[-15.8,-46.776],[15.8,-46.776],...curve.reverse()],9.436,18.566,0,pale,0xc2c0b4);
   for(let i=1;i<curve.length;i++){
    const [[x,z],[X,Z]]=[curve[i-1],curve[i]],u=(x+X)*.5,v=(z+Z)*.5,
     L=Math.hypot(x-X,z-Z),a=Math.atan2(z-Z,x-X);
    b(u,28.337,v,L+.09,.714,.28,stone,a);
    b(u,28.738,v,L+.117,.103,.437,white,a)
   }
   for(let q of signs){
    b(q*.566,18.878,-40.163,.457,18.208,.212,0x324951);
    for(let j=0;j<4;j++)b(q*.566,13.93+4.413*j,-40.024,.496,.129,.117,lead);
    b(q*15.804,19.057,-45.347,.177,18.997,2.505,stone);
   }
  }
 }
 // Flat concrete roofs, narrow service walks and low, framed roof panels.
 // Their finish varies with lighting. Do not assume a specific use.
 function roof(s,b){
  const plants=[];
  for(const a of signs)for(let i=0;i<5;i++){
   const x=a*(17.93+i*5.366);
   for(const j of signs){
    const z=14.11*j;
    b(x,9.659,z,4.21,.48,2.551,stone);
    let [u,y,v]=s.v(x,10.233,z);
    plants.push([u,y,v,2.069,.554,1.236,i%2?0x638142:0x456634,-s.angle])
   }
   b(x,9.47,0,.089,.047,42.45,0x827a70)
  }
  Understory.row(plants,{max:247});
  const panel=(x,z,w,d,n,m,y=28.409)=>{
   b(x,y-.139,z,w,.328,d,0x777871);
   b(x,y+.089,z,w-.328,.151,d-.317,0x8d8e87);
   for(let i=0;i<=n;i++){
    const u=x+w*(i/n-.5);
    b(u,y+.227,z,.173,.192,d+.213,i%3?0x6c706a:pale)
   }
   for(let j=0;j<=m;j++){
    const v=z+d*(j/m-.5);
    b(x,y+.237,v,w,.216,.177,j%3?0x686c68:stone)
   }
  };
  for(let a of signs){
   for(let j of signs){
    // Horizontal bands sit inside the courtyard reveals.
    const x=30.04*a;
    for(let i=0;i<=4;i++){
     const y=9.728+4.472*i;
     b(x,y,22.528*j,33.201,.451,.641,pale);
     b(x,y+.337,22.559*j,33.219,.218,.572,stone)
    }
    for(let i=-2;i<=2;i++)b(x+6.158*i,18.678,j*22.617,.527,18.624,.524,stone);
    b(x,28.512,22.743*j,33.381,.98,.437,stone);
    b(x,29.069,22.737*j,33.451,.169,.56,white)
   }
   for(let i=0;i<4;i++){
    const y=10.171+4.443*i;
    b(13.65*a,y,0,.648,1.06,45.631,stone);
    b(13.797*a,y+.679,0,.711,.329,45.426,pale)
   }
   for(let i=-2;i<=2;i++)b(13.638*a,18.829,5.571*i,.49,18.674,.439,pale);
   s.box(0,29.651,16.838*a,27.996,3.522,11.442,stone);
   b(0,31.483,16.838*a,28.203,.175,11.713,white);
   b(0,31.622,16.838*a,26.597,.174,10.074,sill);
   b(0,29.751,22.61*a,19.712,.828,.23,0x9a9689);
   panel(0,16.831*a,25.966,9.816,6,3,31.663);
   for(let q of signs){
    b(13.807*q,29.57,16.832*a,.499,3.48,11.854,white);
    b(13.968*q,28.832,16.827*a,.358,2.294,8.329,lead);
    for(let i=-1;i<=1;i++)b(14.166*q,28.811,16.832*a+i*2.743,.103,2.48,.128,sill)
   }
   // Long panels cover the parapet strip, not the openings.
   panel(55.623*a,.103,15.026,28.322,4,7);
   panel(26.392*a,30.944,51.392,13.737,10,4);
   panel(26.208*a,40.676,51.108,5.13,10,2);
   panel(27.426*a,-42.347,53.88,4.986,10,2);
   if(a>0){
    panel(31.646,-30.327,34.323,12.654,7,3);
    panel(7.169,-30.327,12.726,12.654,3,3)
   }else{
    panel(-10.449,-30.411,18.475,12.769,5,3);
    for(let j=0;j<5;j++){
     const u=-24.198-j*6.721;
     s.box(u,28.968,-30.835,4.106,1.819,12.468,0xbcb6a6);
     b(u,29.988,-30.835,4.307,.245,12.86,pale);
     for(let k=-1;k<=1;k++)b(u,30.13,-30.84+k*4.028,3.637,.091,3.529,0x6d7774)
    }
   }
   b(a*64.476,28.654,0,.352,1.151,74.887,stone);
   b(a*64.483,29.299,0,.558,.175,74.788,white);
   for(let i of signs)b(i*13.406,28.507,a*5.482,.379,.897,11.189,white)
  }
  panel(0,.018,24.974,19.736,6,6);
  s.box(0,28.857,0,4.575,.903,19.832,0x7b8381);
  b(0,29.375,0,4.179,.161,19.573,0x849ea0);
  for(let j=-4;j<=4;j++)b(0,29.49,j*2.133,4.407,.104,.149,white)
 }
 // Door photographs show two distinct breaks of slope. Count the
 // treads to fit the model's south threshold, about 6 m above the apron.
 function runs(s,draw){
  const run=.335,levels=[[13,26.5,0],[16,28.17,1.369],[7,30.743,1.598]];
  let start=56.849,n=0;
  const bottom=height(...s.pt(0,71.876))+.077-s.base;
  const level=i=>lerp(4.7,bottom,i/36);
  for(const [count,w,d]of levels){
   const z=start+d,end=z+count*run;
   draw({z,end,index:n,count,w,d,run,lo:level(n+count),hi:level(n)});
   n+=count;start=end
  }
 }
 function stair(s,b){
  s.box(0,1.878,51.925,45,5.644,9.85,pale);
  // The stair is inset between the two flower beds. Its landing
  // remains full-width under both pairs of pillars.
  for(const a of signs){
   s.box(a*17.934,4.962,56.704,6.747,1.054,.588,stone);
   b(a*17.928,5.549,56.704,6.798,.138,.629,white);
   s.box(a*21.25,4.97,51.985,2.47,1.071,9.892,stone);
   b(a*21.25,5.555,51.985,2.612,.14,9.907,white);
   for(let x of [4.46,6.831]){
    const X=a*x;
    s.post(X,4.99,54.987,.366,.576,0x726653);
    b(X,5.294,54.987,.846,.106,.846,0x9c895e);
    b(X,5.361,54.987,.725,.038,.725,0x493b2a)
   }
  }
  const stoneColors=[0xd5cfbf,0xd8d1bf,0xd3cab8,0xddd6c6,0xdad2bd,0xd5cdbb,0xcfc7b8,0xd4cfbf,0xd3cdbd];
  const previous=[];
  runs(s,({z,end,index,count,w,d,run,lo,hi})=>{
   recordStairs(s,0,z+run/2,w,hi,count,run,d||10,lo);
   const base=-2.485,half=w*.5;
   if(d){
    b(0,(hi+base)/2,z-d*.5,w,hi-base,d+.005,0xc9c2b2);
    for(let j=0;j<16;j++)b(w*((j+.5)/16-.5),hi+.006,z-d*.5,w/16-.016,.012,d-.018,stoneColors[(index+j*5)%9])
   }
   const tiles=w>29?18:16;
   for(let j=0;j<count;j++){
    const y=lerp(hi,lo,j/count),Z=z+run*(j+.5);
    b(0,(y+base)/2,Z,w,y-base,run+.002,0xada596);
    for(let i=0;i<tiles;i++){
     const x=w*((i+.5)/tiles-.5),a=i<tiles/2?-1:1,n=(j*17+i*7+index+(a+1)*3)%9;
     b(x,y+.006,Z,w/tiles-.015,.012,run-.009,stoneColors[n]);
     b(x,y-.059,Z+run*.5,w/tiles-.008,.076,.027,n%3?0xb9af9c:0xb0a690)
    }
   }
   for(const a of signs){
    const piece=(x,t,y)=>s.v(x*a,y,t),metal=0x636465;
    const segment=(l,r,H,Y)=>{
     const X=half+.62;
     recordPrism(s,[[(half-.039)*a,l],[(half+1.192)*a,l],[(half+1.192)*a,r],[(half-.039)*a,r]],base,H+1.251);
     for(const [u,v,y1,y2,color]of [[-.048,1.191,null,1.174,stone],[-.104,1.247,1.174,1.273,white],[-.062,.029,1.043,1.103,sill]]){
      const P=(x,f,y)=>piece(half+x,f?r:l,y===null?base:(f?Y:H)+y);
      const A=P(u,0,y1),B=P(v,0,y1),C=P(v,1,y1),D=P(u,1,y1),E=P(u,0,y2),F=P(v,0,y2),G=P(v,1,y2),J=P(u,1,y2);
      for(const p of [[A,D,J,E],[B,F,G,C],[E,J,G,F],[D,C,G,J],[A,E,F,B]])s.tops.quad(...(a>0?p:p.reverse()),color,1,1,s.i)
     }
     b(X*a,(H+1.172+base)*.5,l,1.259,H+1.172-base,.023,0xaea699)
    };
    if(d)segment(z-d,z,hi,hi);
    const m=Math.ceil(count/3);
    for(let j=0;j<m;j++)segment(lerp(z,end,j/m),lerp(z,end,(j+1)/m),lerp(hi,lo,j/m),lerp(hi,lo,(j+1)/m));
    // Stainless handrail with a short return at each landing and
    // rectangular recessed lights set below the joint in the coping.
    const rail=(u,y,v)=>[a*(half-.211+u),y+.858,v];
    const i=a>0?1:0;
    if(previous[i]){
     const p=previous[i],m=[p[0],p[1],z-.838];
     brace(s,p,m,.048,metal);brace(s,m,rail(0,hi,z-.446),.048,metal)
    }
    brace(s,rail(0,hi,z-.446),rail(0,hi,z),.048,metal);
    brace(s,rail(0,hi,z),rail(0,lo,end),.051,metal);
    if(count===7){
     brace(s,rail(0,lo,end),rail(0,lo,end+.317),.048,metal);
     brace(s,rail(0,lo,end+.317),rail(.173,lo,end+.317),.048,metal)
    }
    previous[i]=rail(0,lo,end);
    for(let j=1;j<count;j+=3){
     const Z=z+run*(j+.5),y=lerp(hi,lo,(j+.5)/count),x=half-.079;
     b(a*x,y+.335,Z,.104,.196,.264,0x716e68);
     b(a*(x-.064),y+.343,Z,.044,.11,.176,0xfff1c5);
     brace(s,rail(-.002,y,Z),rail(.176,y-.112,Z),.026,metal,5)
    }
   }
  })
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
   runs(s,({z,count,w,run,lo,hi})=>{
    for(let i=1;i<count;i+=3){
     const Z=z+run*(i+.5),y=lerp(hi,lo,(i+.5)/count);
     k.strip(s,(w/2-.164)*a,y+.337,Z,.147,.044,0xffda9d,.19)
    }
   })
  }
 }
 return {clad,garden,upper}
})();
