'use strict';
// Axes are the existing mapped building's. The architectural details are a
// visual study of the two elevations of Li Wenzheng Library, not survey data.
const Wenzheng=(()=>{
 const stone=0xecebe6,white=0xf4f4ee,sun=0xf6f7f5,pale=0xe1e0d6,sill=0xb8b6ad,
  soffit=0x9a968b,shade=0x65635c,black=0x33383b,lead=0x5b6568,glass=0x587482;
 const pitch=7.296,pier=j=>5.847+j*pitch,signs=[-1,1];
 // Keep trim out of the walker's contact grid. Structural piers and slabs,
 // the stairs and the boundary of the parapet have their own contact shapes.
 function detail(s){
  return (x,y,z,w,h,d,c,a=0)=>{
   const [u,v,t]=s.v(x,y,z);s.f.box(u,v,t,w,h,d,c,-s.angle-a)
  }
 }
 // The two high ends of the south elevation each have a *single* blue
 // stair light. The divided side light is set back under the return eave.
 function tower(s,b,x,a){
  const z=43*a;
  s.block(x,z,8.56,13.42,-1.6,29.845,0,stone,sill);
  b(x,15.118,49.782*a,.939,26.129,.176,black);
  for(let j=0;j<28;j++){
   const y=2.567+j*.929;
   b(x,y,49.898*a,.714,.876,.096,j%5===3?0x688493:0x475e72);
   b(x,y-.46,49.947*a,.752,.045,.064,lead);
   if(quality)for(let i of signs)b(x+i*2.378,y-.46,49.733*a,3.752,.026,.065,0xc2c4c1)
  }
  b(x,15.092,49.963*a,.043,26.091,.073,lead);
  for(let i of signs){
   b(x+i*.482,15.091,49.925*a,.084,26.179,.371,0xd1d1c8);
   b(x+i*4.315,14.756,z-a*1.64,.139,28.471,.645,0x465a65);
   b(x+i*4.384,14.756,z-a*1.63,.108,28.453,.087,0x283136);
   if(quality)for(let j=1;j<4;j++)b(x+i*(.48+j*.946),14.812,49.729*a,.026,27.388,.052,0xc8c9c4);
   for(let j of signs){
    b(x+i*3.638,28.437,z+7.076*j,.4,1.113,1.174,sill);
    b(x+i*3.638,28.752,z+7.368*j,.506,.554,1.81,pale);
    b(x+i*4.632,28.617,z+5.917*j,1.168,.917,.42,sill);
    b(x+i*4.945,28.804,z+5.917*j,1.829,.547,.496,pale)
   }
  }
  for(const [y,w,h,d,c] of [
   [28.377,8.678,.49,13.659,0xbec0bb],[28.915,9.277,.518,14.121,pale],
   [29.236,11.635,.173,16.494,soffit],[29.403,13.942,.189,17.814,white],
   [29.599,13.391,.213,17.356,0xd0ccc3],[29.848,11.322,.306,15.869,pale],
   [30.594,8.602,1.246,13.413,stone],[31.263,8.653,.092,13.571,sill]
  ])s.box(x,y,z,w,h,d,c);
  for(let i of signs){
   for(let j=-5;j<=5;j++){
    b(x+.773*j,30.59,z+i*6.721,.038,1.221,.06,sill);
    b(x+.773*j,29.795,z+i*7.927,.064,.384,1.294,0xaaa89f)
   }
   for(let j=-7;j<=7;j++)b(x+4.31*i,30.59,z+.87*j,.065,1.227,.031,sill)
  }
 }
 // The small end pavilions each have a stair and a single tall, narrow
 // roof over the external wall. They are exterior stops only.
 function pavilion(s,q){
  const g=setAxis(s,0,0,-q*PI/2),b=detail(g),concrete=0xdddace;
  g.block(0,94.31,39.83,9.416,-1.925,23.251,0,concrete,0x9c9b8e);
  for(const [y,w,h,d,c] of [[20.637,40.481,.491,10.318,stone],
   [21.044,41.166,.331,11.089,white],[21.416,41.819,.437,11.738,stone],
   [21.872,40.539,.601,10.523,0x8c8b7a],[22.312,42.011,.274,11.802,white]])
   g.box(0,y,94.33,w,h,d,c);
  b(0,22.491,94.33,39.83,.105,9.93,0x85816e);
  for(let i=-12;i<=12;i++)b(1.579*i,21.817,99.822,.147,.708,.148,white);
  const frame=0x788181;
  for(const a of signs){
   const side=19.95*a;
   // Tall slot windows on the returns.
   b(side,10.286,96.853,.191,19.717,3.244,0x314952);
   for(let j=0;j<5;j++){
    b(side+a*.084,2.418+j*3.915,96.842,.069,3.631,3.012,glass);
    b(side+a*.112,.468+j*3.915,96.87,.13,.218,3.255,pale)
   }
   b(side+a*.13,10.228,96.83,.14,19.727,.103,frame);
   for(let i of [9.419,11.818,14.208]){
    const x=a*i;
    b(x,12.573,99.096,.923,3.598,.191,lead);
    b(x,12.57,99.211,.611,3.343,.076,glass);
    b(x,10.734,99.307,1.045,.158,.657,white);
    b(x,13.47,99.298,.847,.1,.117,lead)
   }
   for(let x of [6.929,17.142])b(a*x,10.124,99.206,.701,20.303,.665,stone);
   for(let i=1;i<=6;i++)b(a*13.491,i*2.996,99.039,12.478,.037,.082,sill)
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
  s.block(x,0,26.477,32,-1.93,19.57,4,0xdce1df,0x899495,2);
  for(let j=1;j<=4;j++){
   const h=4.359*j;
   s.box(x,h,0,26.56,.729,33.46,stone);
   b(x,h-.416,0,26.444,.148,33.15,0x736f67)
  }
  s.box(x,17.995,0,26.771,1,34,pale);
  for(const a of signs){
   tower(s,b,q*61.49,a);
   // Three upper ribbons of paired casements behind a broad limestone
   // face. The recessed ground floor has much taller panes.
   for(let j=0;j<3;j++){
    const y=6.637+j*4.317;
    b(x,y-1.604,16.891*a,25.098,1.997,.619,stone);
    for(let k=0;k<6;k++){
     const u=q*(67.111+3.934*k);
     b(u,y+.575,16.595*a,3.696,2.439,.283,0x456070);
     b(u,y+.56,16.78*a,.073,2.4,.193,lead);
     b(u,y+1.013,16.772*a,3.739,.056,.153,0x889797);
     b(u,y-.697,16.946*a,3.734,.152,.571,white);
     b(u+1.963*q,y+.636,16.871*a,k%2?1.131:.316,2.57,.653,stone)
    }
   }
   for(let j=0;j<=3;j++)b(q*(65.16+j*7.856),1.594,16.757*a,.826,5.894,.933,stone);
   b(x,17.51,16.937*a,25.411,1.919,.692,pale);
   for(let j=0;j<4;j++)b(q*63.89,10.426,a*(18.32+j*4.014),2.64,22.45,1.56,stone);
   s.box(x,18.934,a*16.646,25.673,1.306,.475,stone);
   b(x,19.659,a*16.65,25.928,.162,.559,white);
   if(q>0){
    const L=Math.hypot(18.326,15.519);
    b(79.127,19.152,7.76*a,L,.962,.579,stone,-a*.70266);
    b(79.129,19.669,7.76*a,L+.087,.119,.657,sun,-a*.70266)
   }else{
    for(let j=0;j<4;j++){
     const z=1.92+j*3.91;
     b(x,18.649,a*z,23.588,.195,3.493,0xab9984);
     b(x,19.256,a*z,24.215,.194,.431,white);
     for(let i=-1;i<=1;i++)b(x+i*7.821,18.948,a*z,.323,.733,.314,sill)
    }
   }
  }
  if(q>0)b(77.171,18.551,0,24.565,.111,32.516,0xa46b51);
  else for(let i=-1;i<=1;i++)b(x+i*7.821,19.295,0,.37,.119,30.714,white);
  pavilion(s,q)
 }
 // A split pier alternates with a shorter stone blade. The three open
 // levels end above a continuous glazed gallery, with a clear band below.
 function row(s,b,a,q){
  for(let j=0;j<=6;j++){
   const x=q*pier(j);
   for(let u of signs){
    const X=x+u*.849;
    s.box(X,10.423,48.435*a,1.302,23.643,3.276,stone);
    b(X,22.081,48.477*a,1.367,.213,3.402,white);
    b(X,3.825,48.449*a,1.336,.166,3.377,pale);
    if(quality)for(let i=0;i<19;i++)b(X,4.447+i*.925,50.08*a,1.294,.022,.038,0xc1c0b6)
   }
   b(x,11.074,48.504*a,.418,22.284,.549,0x999990);
   b(x,21.147,49.783*a,.081,2.521,1.237,sill);
   b(x,21.983,50.414*a,.092,.847,1.631,0xadaea7);
   const X=x+q*pitch*.5;
   s.box(X,13.982,48.1*a,2.034,12.953,2.477,stone);
   b(X,19.044,49.406*a,1.058,1.069,.169,0xd2cfc5);
   b(X,19.045,49.49*a,.824,.829,.099,0x8eaec4);
   b(X,18.54,49.534*a,1.049,.068,.149,sill);
   b(X,7.437,48.153*a,2.049,.16,2.571,0xbfbbae);
   if(quality){
    for(let j=1;j<14;j++)b(X,7.421+.929*j,49.353*a,2.02,.022,.045,0xc0bfb8);
    for(let v of [-1,0,1])b(X+.647*v,13.025,49.354*a,.018,10.898,.047,0xc7c6be)
   }
   b(X,20.961,47.955*a,4.356,1.566,.203,0x526c79);
   for(let side of signs){
    const u=X+side*1.579;
    b(u,14.221,a*48.11,1.179,13.389,.144,0x273645);
    for(let k=0;k<3;k++){
     const y=7.594+4.361*k,n=(j*11+3*side+q*7+k)%5;
     b(u,y+2.121,a*48.213,1.062,3.512,.13,n===0?0x5f7381:n===1?0x475e6b:0x8198a4);
     b(u+.291,y+2.136,a*48.301,.049,3.473,.126,lead);
     b(u,y+2.871,a*48.318,1.133,.081,.109,lead);
     b(u,y,a*48.725,1.247,.651,1.305,pale);
     b(u,y+.346,a*49.331,1.244,.069,.284,white);
     for(let v of [.582,.897,1.229])b(u,y+v,49.292*a,1.221,.042,.071,0x85908f);
     b(u-.192,y+.796,49.309*a,.05,.931,.058,lead)
    }
   }
   // Double-height entry recess behind the porch. There are no low
   // punched windows at this level on the public stair landing.
   if(j===0)continue;
   s.box(X,3.906,48.033*a,4.31,7.113,1.674,0x415e70);
   b(X,5.721,48.92*a,4.318,2.979,.13,0x517385);
   b(X,3.656,48.089*a,4.339,.695,2.846,pale);
   b(X,3.977,48.271*a,4.377,.098,2.798,white);
   for(let k of [-1,0,1]){
    b(X+k*1.391,5.572,49.046*a,.069,3.137,.159,lead);
    b(X+k*1.391,4.501,49.455*a,.056,.987,.062,lead)
   }
   for(let y of [4.246,4.482,4.718,4.98])b(X,y,49.47*a,4.348,.042,.083,0xa3aead);
   b(X,1.774,48.953*a,2.67,2.983,.276,0x465761);
   b(X,1.764,49.126*a,.079,2.95,.117,0x969e99);
   b(X,.282,49.135*a,2.81,.14,.51,pale)
  }
  const X=q*56.308;
  s.box(X,10.28,48.136*a,1.823,23.343,2.394,pale);
  for(let y of [4,7.718,11.988,16.291,20.577]){
   b(X,y,49.424*a,1.802,.44,.328,white);
   b(X,y-.328,49.523*a,1.795,.15,.117,sill)
  }
 }
 function elevation(s,b,a){
  for(const q of signs)row(s,b,a,q);
  // A curtain wall shows in the narrow strips between the central
  // tiled spandrel and the first pairs of piers.
  for(let i=-3;i<=3;i++){
   const x=i*1.282;
   b(x,17.234,47.259*a,1.275,9.734,.298,i%2?0x547c91:0x466e83);
   b(x+.641,17.245,47.441*a,.057,9.707,.094,0x364f61)
  }
  for(let h of [14.256,15.543,16.824,18.103,19.386,20.666])b(0,h,47.451*a,9.119,.063,.094,0x354955);
  for(let y of [17.066,17.408,17.771])b(0,y,47.658*a,8.991,.042,.105,0x92a7a8);
  s.box(0,17.12,48.351*a,4.639,6.578,2.186,stone);
  for(let i=-2;i<=2;i++)b(i*.778,17.169,49.446*a,.025,6.57,.044,0xc7c6bc);
  for(let j=1;j<8;j++)b(0,13.855+j*.826,49.456*a,4.614,.022,.042,0xc6c6bc);
  b(0,18.693,49.481*a,1.741,1.715,.195,0xd4d1c7);
  b(0,18.691,49.622*a,1.191,1.2,.103,0xe3e0d5);
  b(0,18.683,49.719*a,.909,.918,.091,0x7295ac);
  b(0,17.811,49.549*a,1.756,.083,.351,sill);
  for(const [y,h,d,z,c] of [
   [21.526,1.331,1.59,47.647,0xc8c8c0],[22.3,.243,4.416,49.002,soffit],
   [22.548,.259,5.65,49.499,white],[22.773,.195,5.995,49.515,0xb7b5ac],
   [23.027,.318,5.697,49.4,pale],[23.233,.108,4.69,49.03,sun],
   [24.723,.227,.721,51.237,white]
  ])s.box(0,y,a*z,114.72,h,d,c);
  for(let i=-46;i<=46;i++){
   b(i*1.231,23.975,51.204*a,.297,1.45,.527,stone);
   if(quality)b(i*1.231,23.096,51.874*a,.051,.315,.86,0xb4b0a6)
  }
 }
 const roofSlots=[[-9.738,5.765],[0,8.727],[9.738,5.765]];
 function entry(s,b,a){
  const bottom=a>0?4.7:.18;
  // Each opening in the canopy continues to the facade. A shallow
  // longitudinal channel houses the lights on either edge of the deck.
  for(const [x,w] of roofSlots){
   s.box(x,13.61,51.23*a,w,.921,8.52,0xdad7ce);
   b(x,13.073,51.234*a,w-.098,.156,8.353,0xc3c0b8);
   for(let i=1;i<6;i++)b(x+w*(i/6-.5),12.977,51.094*a,.039,.048,8.019,shade);
   for(let dir of signs){
    for(let j of [.624,.953])b(x+dir*j,12.948,51.093*a,.084,.058,8.068,0x56595a);
    const X=x+dir*(w*.5-.688);
    b(X,12.975,51.084*a,.211,.093,8.078,0x44494b);
    b(X,12.911,51.094*a,.117,.047,7.813,0xeae7da)
   }
   for(let j=0;j<5;j++)b(x,12.981,(47.825+j*1.513)*a,w-.16,.043,.036,0x949490)
  }
  for(let q of signs)for(let j of [0,1]){
   const x=q*pier(j);
   for(let i of signs){
    if(j&&i===q)continue;
    const X=x+i*.849;
    s.box(X,(13.343+bottom)/2,52.16*a,1.302,13.343-bottom,4.322,stone);
    b(X,bottom+.231,52.187*a,1.336,.463,4.349,0xc5c4bb);
    for(let k=1;k<=8;k++){
     const y=4.928+k*.922;
     b(X,y,54.328*a,1.304,.024,.044,0xb4b5b1);
     if(quality)for(let u of signs)b(X+u*.653,y,52.156*a,.028,.023,4.298,0xb9bab5)
    }
    b(X,12.948,54.504*a,1.356,.111,.858,sill)
   }
   if(!j)b(x,(13.067+bottom)/2,53.696*a,.424,13.067-bottom,.127,0x969893)
  }
  s.box(0,13.662,55.205*a,25.336,1.306,.675,white);
  b(0,13.042,55.54*a,25.336,.077,.038,0x9c9c96);
  b(0,14.34,55.39*a,25.391,.061,.414,0xe4e5e1);
  for(let i=-10;i<=10;i++)b(i*1.215,13.66,55.556*a,.035,1.272,.046,0xa3a4a2);
  if(a>0)portico(s,b);
  else{
   // Preserve the lower garden entrance and its connecting gallery.
   s.box(0,5.045,-50.943,27.174,.575,7.859,pale);
   b(0,5.306,-54.872,27.21,.256,.257,white)
  }
 }
 function portico(s,b){
  const clip=0xa1acaa;
  // Keep the automatic leaves and threshold. Only the fixed side
  // panels are recessed behind the deep stone jambs.
  for(let side of signs){
   const x=side*3.184;
   s.box(x,5.994,47.492,.35,2.633,.559,0xb4aa9e);
   b(x,4.863,47.546,.378,.344,.557,0x87877f);
   b(side*3.932,6.414,47.392,1.126,3.393,.31,0x364b55);
   b(side*4.239,6.441,47.587,.052,3.424,.103,0x78868d);
   for(let j=0;j<4;j++){
    const u=side*(7.846+j*1.088);
    b(u,8.706,47.536,1.087,7.965,.248,j%2?0x415c68:0x415a65);
    b(u+side*.543,8.774,47.716,.041,8.013,.14,0x6c8187)
   }
   for(let y of [7.714,10.79,12.389])b(9.47*side,y,47.742,4.393,.076,.151,0x435057)
  }
  b(0,7.328,47.484,6.729,.383,.627,0xb7ada0);
  b(0,7.092,47.473,6.042,.082,.521,0x2e373b);
  for(let i=-3;i<=3;i++)b(i*.945,7.32,47.803,.023,.349,.034,0x8b8983);
  b(0,7.951,47.42,6.737,.883,.325,0x384954);
  for(let k=-2;k<=2;k++){
   const x=1.749*k;
   b(x,9.188,47.349,1.747,3.336,.123,[0x3b515d,0x415963,0x455d69,0x445b66,0x3a505b][k+2]);
   for(let h of [7.858,9.074,10.232])for(let q of signs){
    b(x+q*.754,h,47.488,.081,.079,.163,clip);
    b(x+q*.818,h,47.479,.151,.026,.035,0x85908c)
   }
   b(x+.873,9.104,47.407,.034,3.181,.21,0x72868d)
  }
  b(0,10.367,47.491,7.382,.846,.245,0x1f2b31);
  s.box(0,11.367,47.347,7.874,1.652,.497,0x303031);
  b(0,11.36,47.598,7.694,1.54,.062,0x242427);
  b(0,12.339,47.442,8.821,.259,.48,0x4a4b49);
  for(let i=-3;i<=3;i++)b(i*1.246,12.555,47.401,.084,.681,.348,0x82918f);
  libraryPlaque(s)
 }
 // Roof plan from the SEU overlook, checked against the two oblique
 // views. The courts really interrupt the upper floors. The shared
 // ceiling below stays at the datum of the public two-level interior.
 function upper(s){
  const mass=(x,z,w,d)=>s.block(x,z,w,d,9.45,13.75,3,0xdce0d8,0xbab9b1,2);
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
   g.mass([[-15.8,-46.776],[15.8,-46.776],...curve.reverse()],9.436,13.772,0,pale,0xc2c0b4);
   for(let i=1;i<curve.length;i++){
    const [[x,z],[X,Z]]=[curve[i-1],curve[i]],u=(x+X)*.5,v=(z+Z)*.5,
     L=Math.hypot(x-X,z-Z),a=Math.atan2(z-Z,x-X);
    b(u,23.537,v,L+.09,.714,.28,stone,a);
    b(u,23.938,v,L+.117,.103,.437,white,a)
   }
   for(let q of signs){
    b(q*.566,16.28,-40.163,.457,13.676,.212,0x324951);
    for(let j=0;j<3;j++)b(q*.566,13.929+4.459*j,-40.024,.496,.129,.117,lead);
    b(q*15.804,16.37,-45.347,.177,13.736,2.505,stone);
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
  const panel=(x,z,w,d,n,m,y=23.609)=>{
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
    for(let i=0;i<=3;i++){
     const y=9.728+4.406*i;
     b(x,y,22.528*j,33.201,.451,.641,pale);
     b(x,y+.337,22.559*j,33.219,.218,.572,stone)
    }
    for(let i=-2;i<=2;i++)b(x+6.158*i,16.376,j*22.617,.527,13.844,.524,stone);
    b(x,23.712,22.743*j,33.381,.98,.437,stone);
    b(x,24.269,22.737*j,33.451,.169,.56,white)
   }
   for(let i=0;i<3;i++){
    const y=10.171+4.443*i;
    b(13.65*a,y,0,.648,1.06,45.631,stone);
    b(13.797*a,y+.679,0,.711,.329,45.426,pale)
   }
   for(let i=-2;i<=2;i++)b(13.638*a,16.419,5.571*i,.49,13.832,.439,pale);
   s.box(0,24.121,16.838*a,27.996,2.062,11.442,stone);
   b(0,25.223,16.838*a,28.203,.175,11.713,white);
   b(0,25.362,16.838*a,26.597,.174,10.074,sill);
   b(0,24.241,22.61*a,19.712,.828,.23,0x9a9689);
   panel(0,16.831*a,25.966,9.816,6,3,25.41);
   for(let q of signs){
    b(13.807*q,24.04,16.832*a,.499,2.02,11.854,white);
    b(13.968*q,23.971,16.827*a,.358,1.95,8.329,lead);
    for(let i=-1;i<=1;i++)b(14.166*q,23.971,16.832*a+i*2.743,.103,2.208,.128,sill)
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
     s.box(u,24.168,-30.835,4.106,1.819,12.468,0xbcb6a6);
     b(u,25.188,-30.835,4.307,.245,12.86,pale);
     for(let k=-1;k<=1;k++)b(u,25.33,-30.84+k*4.028,3.637,.091,3.529,0x6d7774)
    }
   }
   b(a*64.476,23.854,0,.352,1.151,74.887,stone);
   b(a*64.483,24.499,0,.558,.175,74.788,white);
   for(let i of signs)b(i*13.406,23.707,a*5.482,.379,.897,11.189,white)
  }
  panel(0,.018,24.974,19.736,6,6);
  s.box(0,24.057,0,4.575,.903,19.832,0x7b8381);
  b(0,24.575,0,4.179,.161,19.573,0x849ea0);
  for(let j=-4;j<=4;j++)b(0,24.69,j*2.133,4.407,.104,.149,white)
 }
 // Door photographs show two distinct breaks of slope. Count the
 // treads to fit the model's south threshold, about 6 m above the apron.
 function runs(s,draw){
  const run=.335,levels=[[13,21.02,0],[16,22.99,1.369],[7,25.43,1.598]];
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
   s.box(a*16.43,4.962,56.704,9.67,1.054,.588,stone);
   b(a*16.43,5.549,56.704,9.73,.138,.629,white);
   s.box(a*21.25,4.97,51.985,2.47,1.071,9.892,stone);
   b(a*21.25,5.555,51.985,2.612,.14,9.907,white);
   for(let x of [5.769,6.963]){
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
   // Each slab has three exposed surfaces. The underside and both
   // concealed ends used to be drawn twice as complete solid boxes.
   // Retain the supporting course and the original collision profile.
   const tiles=16,unit=w/tiles;
   for(let j=0;j<count;j++){
    const y=lerp(hi,lo,j/count),Z=z+run*(j+.5),front=Z+run*.5,back=Z-run*.5;
    const riser=lerp(hi,lo,(j+1)/count);
    b(0,(y+base)*.5,Z-.007,w,y-base,run-.006,0x8e8579);
    for(let i=0;i<tiles;i++){
     const l=-half+i*unit+.004,r=l+unit-.008;
     const n=(j*17+i*7+index+(i<tiles*.5?0:6))%9;
     const line=(x,f)=>s.v(x,y+.013,f);
     const lip=x=>s.v(x,y-.007,front+.006);
     const toe=x=>s.v(x,riser+.009,front+.006);
     const left=line(l,front-.014),right=line(r,front-.014),a=lip(l),c=lip(r);
     const tone=stoneColors[n];
     s.tops.quad(line(l,back),left,right,line(r,back),tone,1,1,s.i);
     s.tops.quad(a,c,right,left,i%3?0xe4decc:0xdcd5be,1,1,s.i);
     // Darken each joint where the upright meets the lower tread.
     // Bake it into the existing six vertex colours. Both triangles
     // interpolate to the same value along the diagonal.
     const colors=s.tops.c,start=colors.length;
     s.tops.quad(toe(l),toe(r),c,a,n%3?0xccc4b3:0xc0b8a7,1,1,s.i);
     const soot=.518+Math.sin(i*5.118+(index+j)*1.743)*.087;
     for(const v of [0,3,9])for(let k=0;k<3;k++)colors[start+v+k]*=soot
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
   for(let x of [5.769,6.963]){
    const [u,y,v]=s.v(a*x,5.353,54.987);
    k.garden.add('palm',u,y,v,2.797,1.202,2.797,0x35542d,s.angle+a)
   }
   for(let q of signs)for(let j=0;j<=6;j++)for(let i of signs){
    k.strip(s,pier(j)*q+i*.849,3.983,50.143*a,.481,.062,0xffdf9f)
   }
   for(let [x,w] of roofSlots)for(let q of signs){
    for(let j=0;j<3;j++)k.strip(s,x+q*(w/2-.688),12.887,(48.927+j*2.156)*a,.136,0,0xffefd0,1.868)
   }
   k.strip(s,0,22.545,52.379*a,114.647,.053,0xffdfb3);
   k.strip(s,0,13.054,55.578*a,25.309,.038,0xffedd0);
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
