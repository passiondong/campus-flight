'use strict';
// East of Wireless Valley. Five apartment slabs form two planted courts
// on the retail podium. Two office towers to the south are separate.
// Reference: YHIA, Nanjing Youhu Talent Apartments. Heights and stairs
// estimated from the photographs and the width of the neighbouring street.
const YouhuCourt=(()=>{
 const deck=7.638,level=3.227,ash=0xb1a795,stone=0xbab5aa;
 const rib=0x333b45,flange=0x454d5b,mullion=0x657582,bronze=0x7b6658,pane=0x99bfd6;
 const arms=[-79.68,0,79.68],centres=[-39.84,39.84];
 const rectangle=(x,z,w,d)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+u*w/2,z+v*d/2]);
 const shape=(s,x,z,w,d,h,H,level=null)=>addShape(rectangle(x,z,w,d).map(p=>s.pt(...p)),s.base+h,s.base+H,level);
 const box=(s,x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const paneAt=(s,x,z,w,y,h,n,r,c=pane,a=0)=>WirelessValley.pane(s,x,z,w,y,y+h,n,r,c,a);
 function glazing(sheet,s,x,z,w,y,h,a=0){
  const r=w*Math.cos(a)*.5,t=w*Math.sin(a)*.5;
  sheet.quad(s.v(x-r,y,z-t),s.v(x+r,y,z+t),s.v(x+r,y+h,z+t),s.v(x-r,y+h,z-t),0x8cc3d4)
 }
 function guard(sheet,s,x,z,w,y,block=true){
  // A slim glass balustrade with an independently modelled handrail.
  const n=Math.ceil(w/1.941);
  glazing(sheet,s,x,z,w,y+.196,.92);
  box(s,x,y+.117,z,w,.206,.156,flange);
  box(s,x,y+1.146,z,w,.058,.086,mullion);
  for(let j=0;j<=n;j++)box(s,x+w*(j/n-.5),y+.586,z,.047,1.104,.061,mullion);
  if(block)shape(s,x,z,w,.126,y-.127,y+1.173)
 }
 function plaza(s,glass){
  // Recess the storefronts below a nearly solid stone fascia. Keep
  // the column line open on the west and the south, including the corner.
  s.block(2.67,-1.212,69.538,173.93,-4.48,deck+4.18,0,0x958b7f,0xb1aba2);
  s.box(.725,5.49,0,74.544,3.63,183.111,stone);
  deckSlab(s,.726,0,74.55,183.25,deck,.428,0xbdbcb1);
  for(const [x,z,a,w,n]of [[-36.593,0,PI*.5,182.891,23],[38.046,0,-PI*.5,182.894,23],
    [.682,91.61,0,74.51,10],[.682,-91.61,PI,74.51,10]]){
   const p=setAxis(s,x,z,a);
   const edge=x>36?-.501:z<-91?-3.365:x<-36?-4.392:-5.76;
   const step=w/n;
   // Ground glass recessed between the solid piers.
   paneAt(p,0,edge,w-.51,-3.056,6.763,n*2,1.371,0xc3d4df);
   for(let j=0;j<=n;j++){
    const X=j*step-w*.5;
    const end=j===0||j===n,center=X+step*.5;
    if(!end){
     p.box(X,.083,-.386,.841,7.651,.931,ash);
     box(p,X,3.562,-.323,.951,.246,1.411,mullion)
    }
    if(j===n)continue;
    box(p,center,3.525,edge+.067,step,.321,.124,rib);
    for(let k=0;k<=4;k++)box(p,X+k*step/4,.355,edge+.077,.076,6.513,.144,flange);
    const count=j%4===1?4:3;
    for(let k=0;k<count;k++){
     const u=center+(k-.5*(count-1))*.981;
     box(p,u,5.571,.064,.328,2.342,.125,flange);
     box(p,u,5.579,.146,.171,2.084,.044,0x283644)
    }
    if(quality){
     for(let k=0;k<5;k++)box(p,X+step*k/5,5.566,.053,.022,3.447,.032,0x968e83);
     for(let k=-1;k<=1;k++)box(p,center,5.557+k*.891,.062,step,.023,.034,0xa59c8f)
    }
   }
   box(p,0,3.639,.082,w,.169,.284,0x837e73);
   box(p,0,deck-.104,.069,w,.207,.304,0xcac7be);
   if(x>36){
    // Leave a gate for the outside stair.
    guard(glass,p,5.851,0,170.976,deck);
    guard(glass,p,-89.829,0,3.074,deck)
   }else if(z>91){
    guard(glass,p,-26.495,0,21.092,deck);
    guard(glass,p,13.924,0,26.511*1.741,deck)
   }else guard(glass,p,0,0,w,deck)
  }
  for(const q of [-1,1])s.box(-36.113,.018,q*91.111,.867,7.596,.963,stone);
  // The west service street and southern edge open into a stone plaza.
  for(const [u,v,w,d]of [[-36.912,-1.444,7.937,184.111],[-1.081,98.795,97.417,21.077]]){
   for(let j=0;j<Math.ceil(d/2.164);j++){
    const step=d/Math.ceil(d/2.164),z=v-d/2+step*(j+.5);
    WirelessValley.pave(s,u,z,w,step+.014,j%2?0xb9b7ae:0xc9c6b9,.089)
   }
  }
  for(let j=0;j<41;j++){
   const z=-87.667+j*4.547;
   WirelessValley.pave(s,-46.729,z,4.916,4.593,0xab9a89,.022)
  }
  for(let j=-6;j<=6;j++){
   const z=98.528+j*1.894;
   WirelessValley.pave(s,12.43,z,66.159,1.898,j%2?0xb6b6b2:0xbcbcb7,.12)
  }
  for(let j=-21;j<=21;j++)for(let i=0;i<3;i++){
   const u=-41.816+i*2.015,v=j*4.173+i*.428;
   WirelessValley.pave(s,u,v,.532,.53,i===2?0x968e7e:0x808581,.107)
  }
  for(let j=-10;j<=10;j++){
   const u=-40.721,v=j*8.42;
   if(Math.abs(j)===10||Math.abs(j)===1)continue;
   const b=height(...s.pt(u,v))-s.base;
   WirelessValley.stake(s,u,v,71+6*Math.cos(j),true);
   s.mass(s.ring(u,v,1.589,14),b-.296,.631,0,0xbebcae,0x7e944b);
   s.band(u,v,1.99,1.657,b+.032,b+.391,0xc9c8bf,14);
   s.band(u,v,1.661,1.417,b+.396,b+.411,0xbbb9af,14)
  }
 }
 function arm(s,z,glass){
  // The three crossbars have glass ends, dark horizontal sunshades and
  // setback penthouses. Side screens are kept on the service bays only.
  const g=setAxis(s,10.04,z),w=23.077,d=8.516,h=level*10;
  g.block(0,0,w*2,2*d,deck,h,10,0xcae3fb,0x979994,2);
  for(const q of [-1,1]){
   const f=setAxis(g,0,q*d,q<0?PI:0);
   for(let j=0;j<=18;j++){
    const u=w*(j/9-1);
    box(f,u,deck+h/2,.084,.097,h,.207,rib);
    if(j%3===2)box(f,u,deck+h/2,.187,.572,h,.133,j%2?bronze:0x8e877d)
   }
   for(let j=0;j<10;j++){
    const y=deck+level*j;
    box(f,0,y+.111,.408,2*w+1.896,.273,1.982,flange);
    box(f,0,y+.186,1.412,2*w+1.926,.11,.082,0x73838b);
    for(let k=-1;k<=1;k++){
     const u=k*14.29;
     box(f,u,y+.643,1.299,9.475,.796,.083,0x577281);
     if(quality)glazing(glass,f,u,1.36,9.475,y+1.045,.295)
    }
   }
   const e=setAxis(g,w*q,0,-q*PI*.5);
   for(let i=-3;i<=3;i++)box(e,i*2.246,deck+h*.5,.129,.109,h,.201,rib);
   for(let i=0;i<=10;i++)box(e,0,deck+.11+level*i,.418,d*2+2.737,.261,1.012,flange);
   // Raised concrete strips with the same narrow glass return as in the
   // oblique street photograph, on the shaded side of the block.
   for(let k=0;k<2;k++){
    const u=q*(11.062+k*5.923);
    box(g,u,deck+h*.5,-d-.336,2.726,h+.095,1.003,0xa2998c);
    box(g,u+.762,deck+h*.5,-d-.869,.847,h,.122,0x566672)
   }
   box(g,0,deck+h+.149,q*(d+.155),2*w+1.921,.363,.954,0x626e78)
  }
  g.block(-.391,0,38.121,14.657,deck+h+.031,2.47,1,0x9ab2c3,0x8b8f91,2);
  g.block(-1.173,-1.716,13.736,7.935,deck+h+2.488,1.76,0,0xa7a096,0x949897);
  box(g,-1.173,deck+h+3.262,2.279,9.929,.957,.141,flange);
  for(const q of [-1,1])guard(glass,g,0,q*8.437,2*w,deck+h+.185,false)
 }


 function spine(s,z,glass){
  // Two stair walls stand proud of the open stacked galleries.
  const g=setAxis(s,-21.34,z,-PI*.5),h=level*10;
  const width=12.482,edge=23.531,core=6.643;
  g.block(0,-2.369,46.863,11.295,deck,h,0,ash,0xaaa49a);
  paneAt(g,0,3.312,8.537,deck,h,3,10,0x7396a0);
  for(const q of [-1,1]){
   const x=q*(edge-width/2),u=q*7.833;
   const side=setAxis(g,q*edge,0,-q*PI*.5);
   g.block(x,.276,width,16.111,deck,h,10,0xd4ecfb,0x9b9e9d,2);
   for(let i=-2;i<=2;i++){
    box(g,x+2.327*i,deck+h*.5,8.406,.112,h,.189,rib);
    box(side,2.418*i,deck+h*.5,.167,.104,h,.134,flange)
   }
   for(let j=0;j<=10;j++){
    const y=deck+.139+level*j;
    box(g,x+q*.436,y,8.872,width+1.26,.244,1.323,flange);
    box(side,0,y,.568,18.976,.256,1.377,flange);
    box(g,x,y,-8.238,width+.57,.262,1.129,mullion);
    if(j===10)continue;
    box(g,x-3.82*q,y+level*.455,8.561,1.276,3.237,.532,stone);
    box(g,x-3.83*q,y+level*.465,8.859,.764,1.615,.073,rib);
    box(g,x,y+.574,8.479,width,.741,.11,0x506779)
   }
   // The slit climbs most of the buff stone face. Leave a cap at its head.
   g.block(u,5.706,core,9.726,deck,h+4.17,0,ash,0x918f89);
   box(g,u,deck+h+4.226,5.77,core+.446,.247,10.044,flange);
   const v=u+q*1.691;
   box(g,v,deck+h*.536,10.644,2.11,h*1.004,.219,rib);
   paneAt(g,v,10.781,1.748,deck+1.27,h-.076,1,11,0xe0f0fc);
   box(g,v,deck+h*.537,10.825,.094,h,.127,mullion);
   for(let j=1;j<=10;j++)box(g,v,deck+1.283+2.892*j,10.823,1.911,.102,.131,rib);
   if(quality)for(let j=1;j<=28;j++){
    box(g,u,deck+j*1.253,10.593,core,.021,.037,0x887a71)
   }
   g.block(u,-8.98,5.352,5.873,deck,h+2.739,0,0xafa396,0x7d7c74);
   paneAt(g,u+q*1.057,-11.967,1.513,deck+1.341,h-.513,1,10,0x779baf,PI);
   box(g,u-q*2.464,deck+h+.523,5.647,.92,8.45,.826,rib)
  }
  paneAt(g,0,-8.075,10.312,deck+.096,h,4,10,0xc3dce9,PI);
  for(let j=0;j<=10;j++){
   const y=deck+.121+level*j;
   box(g,0,y,-9.19,10.561,.262,2.614,flange);
   box(g,0,y,6.033,9.071,.239,5.617,flange);
   box(g,0,y+.132,8.857,8.979,.113,.125,0x868f97);
   if(j<10){
    box(g,0,y+3.078,6.003,9.074,.086,5.211,0x8a6e55);
    if(quality)for(let i=-2;i<=2;i++)box(g,i*1.596,y+3.041,6.337+(i%2)*1.34,.881,.03,.099,0xebe6d6)
   }
   if(j)guard(glass,g,0,8.687,8.93,y+.124,false)
  }
  g.block(0,-.93,37.126,12.935,deck+h+.004,2.281,1,0x9bc6dc,0x989592,2);
  for(const q of [-1,1]){
   guard(glass,g,0,q*7.288,46.881,deck+h+.22,false);
   // Bridges between the crossbars and the service backs.
   const wing=setAxis(g,q*31.58,.129,q<0?PI:0);
   wing.block(0,0,16.428,16.412,deck,h,0,0xa69f91,0x909799);
   paneAt(wing,0,8.24,10.171,deck+.273,h-1.023,4,10,0xafccde);
   paneAt(wing,0,-8.26,12.363,deck+.26,h-.557,5,10,0xc2dce9,PI);
   for(let j=0;j<=10;j++)box(wing,0,deck+.083+j*level,8.417,15.762,.3,.692,0x565e67)
  }
 }
 function streetEnds(s,glass){
  const h=level*10;
  // Seen from the street the westernmost range returns round the ends
  // as a square glass oriel. Narrow ledges only on alternate floors on
  // the other side of the blind stone wall.
  for(const q of [-1,1]){
   const g=setAxis(s,-26.76,79.68*q,q>0?0:PI);
   g.block(-q*2.282,-.091,10.628,16.124,deck,h,10,0xdbeaff,0x8b9294,2);
   g.block(q*6.326,-.067,9.451,16.324,deck,h+.871,0,0xb2aa99,0x969492);
   g.block(q*1.843,-2.61,9.37,9.695,deck+h+.855,1.93,0,0x948877,0x838379);
   box(g,q*5.266,deck+h+.942,8.183,11.881,.127,.422,flange);
   for(let j=0;j<=10;j++){
    const y=deck+.194+j*level;
    box(g,-q*3.343,y,8.072,10.698,.264,1.984,flange);
    box(g,-q*7.994,y,.086,1.071,.263,17.968,flange);
    if(j>0&&j%2===0&&j<10){
     box(g,q*10.463,y,8.262,4.471,.343,2.275,rib);
     guard(glass,g,q*10.457,9.218,4.526,y+.144,false)
    }
   }
   for(let i=-2;i<=2;i++){
    box(g,-q*7.614,deck+h*.5,2.728*i,.174,h,.13,mullion);
    box(g,-q*(3.024+1.977*i),deck+h*.5,8.019,.113,h,.184,rib)
   }
   const p=setAxis(s,-34.419,q*64.366,PI*.5);
   p.block(0,-1.863,6.673,6.369,deck,h+3.778,0,0xb8ae99,0x878683);
   box(p,0,deck+h+3.808,-1.908,7.011,.215,6.802,flange);
   paneAt(p,1.721*q,1.362,1.821,deck+.601,h+.421,1,11,0xb3cbdc);
   for(let j=0;j<=10;j++){
    const y=deck+.172+j*level;
    box(p,4.963*q,y,.124,3.316,.332,2.41,flange);
    if(j>0)guard(glass,p,4.978*q,1.209,3.33,y+.156,false)
   }
  }
 }
 function waterfall(s){
  const g=setAxis(s,13.3,-11.147,PI),t=deck+.046;
  // Dark wet stone, a rounded toe and narrow horizontal timber boards.
  g.block(0,0,13.38,.795,t,3.352,0,0x98684b,0x9b744d);
  box(g,0,t+.026,3.433,15.259,.08,6.398,0x856046);
  for(let k=0;k<31;k++)box(g,0,t+.069,.535+k*.203,15.286,.021,.014,0x523f35);
  for(let j=1;j<=24;j++)box(g,0,t+j*.134,.421,13.376,.028,.039,0x66462c);
  box(g,0,t+1.569,.476,10.335,2.716,.083,0x26292b);
  for(let i=-3;i<=3;i++)box(g,i*1.408,t+1.609,.526,.014,2.584,.021,0x424443);
  for(let j=0;j<6;j++)box(g,0,t+.67+.387*j,.526,10.216,.017,.022,0x424343);
  const bend=k=>[t+.817-.661*Math.sin(k*PI/16),1.187-.661*Math.cos(k*PI/16)];
  for(let j=0;j<8;j++){
   const [a,b]=bend(j),[c,d]=bend(j+1);
   g.tops.quad(g.v(-5.167,a,b),g.v(5.167,a,b),g.v(5.167,c,d),g.v(-5.167,c,d),0x343d3f,1,1,s.i)
  }
  box(g,0,t+.13,3.066,10.33,.064,4.515,0x223336);
  for(let j=0;j<103;j++){
   const x=Math.sin(j*2.399)*4.851,z=1.461+3.67*((71*j)%111)/111;
   box(g,x,t+.169,z,.083+.086*(j%5),.015,.026,j%3?0x375358:0x647578)
  }
  shape(g,0,2.84,10.36,5.19,deck-.09,deck+1.073);
  for(let j=-5;j<=5;j+=2)box(g,j*.891,t+3.786,.006,.076,.901,.1,rib);
  g.sign('悠 湖 人 才 公 寓',0,t+3.898,.118,10.293,1.466,'#f45124')
 }


 function pergola(g,glass,w,d,canopy){
  // Freestanding stone uprights, glass screens to the back. The other
  // shelter rests on splayed lattice panels with a timber soffit.
  const steel=canopy?0x4c5556:0x586f71,p=canopy?.379:.055;
  if(canopy){
   for(let i=0;i<3;i++){
    const y=deck+.132+i*.123;
    deckSlab(g,0,0,w+(2-i)*.684,d+(2-i)*.684,y,.14,0xcbc3ac)
   }
   box(g,0,deck+3.582,0,w+.831,.448,d+1.45,steel);
   for(let j=-10;j<=10;j++)box(g,j*w/21,deck+3.328,0,w/21-.034,.099,d+1.229,0x98724e);
   for(const q of [-1,1])for(const side of [-1,1]){
    const x=q*(w/2-.676),z=side*d/2;
    // The lattice is clipped to the two oblique outer members.
    const at=(u,y)=>[x,deck+p+y*2.894,z-side*(.44+u*2.224-y*.899)];
    for(const r of [0,1])brace(g,at(r,0),at(r,1),.154,steel,6);
    for(let k=0;k<9;k++){
     const u=k/8;
     brace(g,at(u,0),at(u,1),.049,0xbf823e,5);
     if(k<8)brace(g,at(0,u),at(1,u+.086),.048,0xd2984f,5)
    }
    shape(g,x,z-side*1.032,.22,2.76,deck+p,deck+3.33)
   }
  }else{
   const l=Math.ceil(w/4.328);
   for(let k=0;k<=l;k++){
    const x=w*(k/l-.5);
    for(let q of [-1,1])g.box(x,deck+1.57,q*d*.5,.143,3.103,.147,steel);
    box(g,x,deck+3.119,0,.134,.173,d+.179,steel)
   }
   for(let q of [-1,1])box(g,0,deck+3.138,q*d*.5,w+.362,.228,.172,steel);
   for(let i=1;i<14;i++)box(g,0,deck+3.082,d*(i/14-.5),w,.083,.057,0x728686);
   glass.quad(...rectangle(0,0,w,d).map(([u,v])=>g.v(u,deck+3.175,v)),0x9acca9);
   guard(glass,g,0,-d*.5,w,deck);
   glazing(glass,g,0,-d*.5,w,deck+1.17,1.877);
   shape(g,0,-d*.5,w,.11,deck,deck+3.1)
  }
 }
 function court(s,v,glass){
  const g=setAxis(s,0,v),lawn=v<0;
  function bed(x,z,w,d,green){
   box(g,x,deck+.071,z,w,.083,d,green);
   for(const q of [-1,1]){
    box(g,x+q*w*.5,deck+.102,z,.113,.152,d+.124,0xc2bdaf);
    box(g,x,deck+.107,z+q*d*.5,w,.131,.116,0xc2bdaf)
   }
  }
  const tree=(x,z,h)=>{
   planted.push([...g.pt(x,z),h,1,g.base+deck+.116]);
   for(let i=0;i<3;i++){
    const t=i*PI*2/3;
    brace(g,[x+Math.cos(t)*.953,deck+.098,z+Math.sin(t)*.953],[x,deck+h*.028,z],.044,0x736146,5)
   }
  };
  function hedge(x,z,w,d,n,berry){
   const tint=berry?[0x842f3e,0x725147,0x655134]:[0x55712d,0x5a813e,0x688e31];
   for(let j=0;j<n;j++){
    const t=(j+.5)/n-.5,k=w>d;
    const u=x+(k?t*w:Math.sin(j)*.155),v=z+(k?Math.sin(j)*.155:t*d),h=.479+.116*Math.sin(j*4.27);
    const r=.385+.076*Math.cos(j*2.24);
    g.band(u,v,r,r*.88,deck+.091,deck+h-.125,tint[(2*j)%3],6);
    g.band(u,v,r*.88,.012,deck+h-.125,deck+h,tint[(j+1)%3],6)
   }
  }
  for(const side of [-1,1]){
   for(const x of [-7.228,29.335])for(let j=0;j<3;j++){
    const z=side*(18.041+4.36*j);
    for(let k=0;k<5;k++){
     const u=x+Math.cos(k*1.247)*.927,v=z+Math.sin(k*1.247)*1.411;
     g.band(u,v,.986,.871,deck+.098,deck+.782,k%2?0x496427:0x466833,7);
     g.band(u,v,.871,.042,deck+.782,deck+.974,k%2?0x657c26:0x65913b,7)
    }
   }
  }
  for(let i=-9;i<=9;i++){
   const z=i*3.041;
   for(let j=0;j<5;j++){
    const u=-6.32+j*8.599;
    box(g,u,deck+.027,z,8.591,.019,3.036,(i+j)%3?0xc1bdae:0xb8b6ae)
   }
  }
  for(let q of [-1,1]){
   for(const [x,w]of [[-2.111,12.314],[24.977,13.441]]){
    bed(x,q*21.38,w,13.197,0x768649);
    for(let i=-1;i<=1;i++)tree(x+i*4.069,21.044*q+Math.cos(i*3.183+v)*3.071,65+5*(q+i)+i*i*8);
    hedge(x,q*15.496,w-.85,.618,17,false);
    hedge(x,q*16.173,w-.85,.741,18,true)
   }
   bed(-6.238,q*8.414,4.375,6.281,0x76894e);
   hedge(-4.619,q*8.439,.549,5.947,9,false);
   tree(-6.684,q*8.182,77+q*5)
  }
  if(lawn){
   // The aerial shows a near-circular lawn within a pale circular edge.
   for(const [r,h,c]of [[12.109,.072,0xd5cdb9],[10.641,.093,0x859756],[10.384,.108,0x7f9649]]){
    g.cap(g.ring(7.427,-1.02,r,41),deck+h,c)
   }
   for(let q of [-1,1])for(let j=0;j<6;j++){
    const a=q*(1.297+.138*j);
    const x=7.427+10.025*Math.cos(a),z=-1.02+10.025*Math.sin(a);
    hedge(x,z,1.22,.46,2,false)
   }
   pergola(setAxis(g,25.311,-4.064,-PI*.5),glass,13.422,4.94,false);
   // The borrowed view between two thin stone slabs.
   const t=setAxis(g,26.944,9.934);
   t.box(0,deck+.605,0,8.015,1.113,.577,0x8a9293);
   t.box(0,deck+1.867,0,8.015,.611,.577,0x879091);
   for(let q of [-1,1])t.box(q*3.577,deck+1.317,0,.856,.681,.577,0x8a9293);
   for(let j=-7;j<=7;j++)box(t,j*.508,deck+.624,.292,.02,1.095,.028,0x777e7d)
  }else{
   // The south court has a central timber pavilion. The planted margin
   // keeps the main route to the lakeside stair clear.
   pergola(setAxis(g,8.18,1.394),glass,11.411,8.787,true);
   pergola(setAxis(g,10.896,-11.256),glass,16.342,4.826,false);
   for(const [x,z,w,d]of [[24.056,1.883,12.055,16.229],[-1.341,8.888,3.558,6.142]]){
    bed(x,z,w,d,0x819349);
    hedge(x-w/2+.668,z,.659,d-.793,Math.round(d*1.48),false);
    hedge(x,z+d/2-.611,w-.756,.779,Math.ceil(w*1.55),true)
   }
   tree(24.852,6.324,86);tree(26.455,-2.499,67);
   tree(20.323,-3.01,57);tree(-1.458,9.09,63);
   for(let x of [1.232,16.374]){
    for(let v of [7.881,15.887,23.652]){
     g.box(x,deck+1.854,v,.13,3.69,.135,flange);
     box(g,x+.534,deck+3.693,v,1.201,.111,.133,flange);
     box(g,x+.736,deck+3.629,v,.633,.048,.118,0xe7d6a9)
    }
   }
  }
 }


 function stair(s){
  const g=setAxis(s,37.989,83.958,-PI*.5);
  const w=8.285,step=.371,n=18,flight=step*n,rest=2.568;
  const bottom=height(...g.pt(0,3*flight+2*rest))-g.base,low=bottom-.711;
  for(let i=0;i<3;i++){
   const a=i*(flight+rest),b=a+flight,high=lerp(deck,bottom,i/3),end=lerp(deck,bottom,(i+1)/3);
   recordStairs(g,0,a+step*.5,w,high,n,step,.076,end);
   for(let j=0;j<n;j++){
    const y=lerp(high,end,j/n),z=a+(j+.5)*step;
    box(g,0,(y+low)*.5,z,w,y-low,step+.003,0xb9b4a9);
    box(g,0,y-.024,z+.18,w,.055,.035,0x837f76)
   }
   if(i<2)deckSlab(g,0,b+rest/2,w,rest+.009,end,end-low,0xbebbb0);
   for(let q of [-1,1]){
    const x=q*(w/2-.037);
    // Solid sided stair with a raised steel handrail.
    const returnZ=i<2?b+rest:b;
    shape(g,x,(a+returnZ)/2,.26,returnZ-a,low,high+1.029);
    for(let offset of [-.122,.122]){
     const u=x+offset;
     const edge=(a,b,h,H)=>g.tops.quad(g.v(u,low,a),g.v(u,low,b),g.v(u,H+.71,b),g.v(u,h+.71,a),stone,1,1,s.i);
     edge(a,b,high,end);
     if(i<2)edge(b,returnZ,end,end)
    }
    for(let y of [.725,1.138]){
     brace(g,[x,high+y,a],[x,end+y,b],y<1?.164:.046,y<1?0xcccabe:mullion,6);
     if(i<2)brace(g,[x,end+y,b],[x,end+y,returnZ],y<1?.164:.046,y<1?0xcccabe:mullion,6)
    }
    for(let j=0;j<=4;j++)box(g,x,lerp(high,end,j/4)+.93,a+flight*j/4,.059,.47,.059,mullion)
   }
  }
 }
 function terrace(s,glass){
  const a=-12.5,b=115.486,w=6.856,d=13.938,z=b-d*.5,span=z-91.605;
  deckSlab(s,a,z-span/2,w,span+.041,deck,.739,0xc7c5b9);
  const g=setAxis(s,0,0,PI*.5);
  for(let q of [-1,1]){
   guard(glass,g,z-span/2,-a+q*w/2,span,deck);
   for(let v of [96.295,106.837])s.post(a+q*2.607,(deck-4)*.5,v,.267,deck+4,0xa09c90)
  }
  const l=-30.88,r=49.907;
  deckSlab(s,(l+r)/2,b,r-l,d,deck,.968,0xc3bba8);
  guard(glass,s,(l+r)/2,b+d/2,r-l,deck);
  guard(glass,g,b,-l,d,deck);
  for(let [u,v]of [[l,a-w*.5],[a+w*.5,r]])guard(glass,s,(u+v)*.5,z,v-u,deck);
  for(let q of [-1,1])for(let j=0;j<7;j++)s.post(-26.694+j*12.101,(deck-4)*.5,b+q*4.609,.427,deck+4,ash);
  for(let q of [-1,1]){
   box(s,(l+r)/2,deck-1.062,b+q*4.609,r-l,.72,1.087,0x9c9585);
   const u=14.274+q*9.355;
   const bed=s.ring(u,b,3.575,27,1.034);
   s.mass(bed,deck+.023,.364,0,0x9d9a92,q<0?0x6d7a35:0x6d8e4b);
   s.band(u,b,3.708,3.349,deck+.415,deck+.458,0xddd6c2,27);
   for(let j=0;j<3;j++)planted.push([...s.pt(u+1.935*Math.cos(2*j),b+1.872*Math.sin(2*j)),48+j*11,1,s.base+deck+.4])
  }
  // A rounded lookout terminates the path towards Youhu.
  const x=r+9.271,v=8.211,R=17.13;
  const end=[[r,b-d*.5],[r+2.371,b-R+.281],[r+15.567,b-R+.281]];
  for(let j=-10;j<=10;j++)end.push([x+5.811+v*Math.cos(j*.152),b+R*Math.sin(j*.152)]);
  end.push([r+15.567,b+R+.281],[r+2.371,b+R+.281],[r,b+d*.5]);
  s.belt(end,end,deck-.914,deck,ash);
  addShape(end.map(p=>s.pt(...p)),s.base+deck-.914,s.base+deck,()=>s.base+deck);
  s.cap(end,deck+.024,0xa87753);s.cap(end,deck-.914,0xbab8b2);
  for(let j=1;j<end.length;j++){
   const [u,v]=end[j-1],[a,z]=end[j];
   const p=setAxis(s,(u+a)*.5,(v+z)*.5,Math.atan2(z-v,a-u));
   guard(glass,p,0,0,Math.hypot(z-v,a-u),deck)
  }
  for(let i=-14;i<=14;i++){
   const f=i*1.064,wd=Math.sqrt(1-(f/R)**2)*v;
   box(s,x+1.071+wd*.5,deck+.029,b+f,wd+11.316,.019,.043,0x6e5143)
  }
  for(const q of [-1,1])for(const k of [-1,1]){
   s.post(x+k*4.721,(deck-4)*.5,b+q*9.715,.442,deck+4,ash)
  }
 }
 function fountain(s){
  const x=580.427-s.x,z=1708.13-s.z,base=height(...s.pt(x,z))-s.base+.064;
  box(s,x,base+.047,z,8.964,.093,4.156,0x919e96);
  box(s,x,base+.104,z,8.417,.034,3.721,0x405457);
  for(let j=0;j<6;j++)s.band(x,z,1.31+.845*j,1.413+j*.847,base+.012,base+.021,0x99c2b9,38);
  for(let j=0;j<27;j++){
   const a=j*2.4,r=.65+.261*(j%5),h=5.014+.532*(j%6);
   const p=t=>[x+Math.cos(a)*t*r,base+4*h*t*(1-t),z+Math.sin(a)*t*r];
   for(let k=0;k<5;k++)brace(s,p(k*.2),p((k+1)*.2),k<2?.053:.032,k%2?0xf0fdf9:0xc9eae6,4);
   brace(s,[x,base+.876,z],[x+r*1.416*Math.cos(a),base+.04,z+r*1.397*Math.sin(a)],.073,0xcbe8e0,4)
  }
 }
 function walks(d,paths){
  const walk=d.roads[707];
  if(!d.valley||walk?.[4]!=='悠湖环湖步道'||!d.b.some(b=>b.id==='wv-n3'))return;
  paths.set(walk[2],'seuJog');
  // Tie the stair and the plaza to the existing lake circuit without
  // substituting a new route for the shoreline in the map source.
  for(const [w,p]of [
   [5.126,[[473.12,1750.953],[493.97,1750.953],[512.19,1755.61],[537.373,1760.441]]],
   [3.74,[[492.83,1750.953],[486.55,1741.116],[477.842,1724.92],[471.47,1700.67],[472.571,1668.52],[483.481,1639.24],[519.441,1616.729],[553.8,1620]]],
   [3.76,[[362.201,1769.317],[416.592,1769.317],[458.11,1769.342],[477.967,1765.712],[493.97,1750.953]]],
   [3.66,[[362.109,1577.927],[374.651,1566.75],[424.672,1566.75],[452.519,1573.614],[483.481,1639.24]]],
   [3.711,[[477.967,1765.712],[485.553,1782.312],[479.113,1814.561],[474.674,1860.464],[496.4,1905.2]]]
  ]){
   paths.set(p,'seuStone');d.roads.push(['walk',w,p,0,'','footway'])
  }
 }
 function grove(){
  const p=D.roads[707][2];
  for(let i=11;i<19;i++){
   const [x,z]=p[i],[u,v]=p[i+1],n=Math.ceil(Math.hypot(u-x,v-z)/8.08);
   for(let j=0;j<n;j++)for(let k of [0,1,2]){
    const t=(j+.435*k)/n;
    const a=lerp(x,u,t),b=lerp(z,v,t);
    const dx=(v-z)/Math.hypot(u-x,v-z),dz=(x-u)/Math.hypot(u-x,v-z);
    const dist=k===0?4.806:k===1?-6.725:-14.227;
    if(b>1896||Math.abs(b-1760)<5||k>0&&b>1890||b<1628)continue;
    planted.push([a+dx*dist,b+dz*dist,64+(7*j+3*i+17*k)%46,1])
   }
  }
  for(let i=0;i<18;i++)for(let j=0;j<4;j++){
   const x=483.576+j*8.556+2.917*Math.cos(2*i+j),z=1585.377+i*8.375+Math.sin(i+j*2.4)*2.61;
   planted.push([x,z,59+(8*i+13*j)%51,1])
  }
  for(let i=0;i<17;i++)for(let j=0;j<3;j++){
   const z=1575.425+i*9.263+Math.sin(j*1.91+i)*2.61,x=455.611+j*8.427+Math.cos(i*9.56)*3.371;
   planted.push([x,z,64+(11*j+i*9)%42,1])
  }
  for(let i=0;i<15;i++)for(let j=0;j<3;j++){
   const z=1802.497+i*8.441+Math.sin(j+i*1.76)*1.927,x=448.689+j*8.271+Math.cos(i)*3.746;
   planted.push([x,z,68+(9*j+i*13)%54,1])
  }
 }
 function build(s){
  const glass=new Batch();
  plaza(s,glass);
  for(const z of arms)arm(s,z,glass);
  for(const z of centres){spine(s,z,glass);court(s,z,glass)}
  streetEnds(s,glass);waterfall(s);stair(s);terrace(s,glass);grove();fountain(s);
  const mesh=glass.build(new T.MeshStandardMaterial({color:0xecfafa,vertexColors:true,transparent:true,
   depthWrite:false,opacity:.381,side:T.DoubleSide,roughness:.341}),false,false);
  partition(mesh,142,447)
 }
 return {walks,build}
})();
