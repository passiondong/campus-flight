'use strict';
// 2017 completion photograph and the School of Transportation's east view.
// The 14- and 16-storey slabs meet a much lower three-storey gallery.
function civilTowers(s){
 Object.assign(s.b,{sourceLabel:'土木交通两塔 · 东南大学基本建设处',
  sourceUrl:'https://jbjsc.seu.edu.cn/2017/0920/c18724a198634/page.htm'});
 const white=0xf2f1ee,ivory=0xe2e3e1,stone=0x81848a,steel=0x4f5e63,tile=0x65717b;
 const trim=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const south=setAxis(s,-2.26,44.19),north=setAxis(s,-14.23,-53.32);
 for(const [t,w,d,h,n,m] of [[south,78.86,17.721,56.133,14,14],[north,61.14,16.68,64.331,16,11]]){
  const floor=h/n,low=2*floor,label=t===south?'交通学院':'陈锦石楼',z=d*.5;
  const span=w-14.16,bay=span/m,ax=-.734;
  t.block(0,0,w,d,-2.62,2.64,0,stone,null);
  t.block(0,0,w,d,.006,h-.006,n,0xb5cfdb,tile,2);
  for(const rev of [0,1]){
   const face=setAxis(t,0,0,rev*PI),C=rev?-ax:ax;
   const bar=(x,y,a,b,c=white,depth=.537,off=.255)=>trim(face,x,y,z+off,a,b,depth,c);
   // Deep white loggias have a projecting sill and one recessed AC
   // screen per bay. A darker band of piers finishes the attic.
   for(let i=0;i<=m;i++){
    const x=C+bay*(i-m*.5);
    bar(x,(low+h-floor)*.5,.61,h-floor-low,white,1.262,.6);
    bar(x,h-floor*.48,.912,floor,stone,1.142,.536);
    bar(x,low*.5-1,.62,low+1.99,stone,.89,.382);
    if(!i)continue;
    const u=x-bay*.5;
    bar(u,h*.5,.085,h,steel,.109,.091);
    if(rev)continue;
    for(let k=2;k<n-1;k++){
     const y=k*floor+.76;
     bar(u-.824,y+.143,1.134,.893,0xb2b6b5,.52,.775);
     bar(u-.824,y+.154,.959,.687,0x848889,.064,1.051);
     bar(u-.824,y+.173,.94,.105,0xbcbeba,.065,1.105)
    }
   }
   for(let i=0;i<n;i++){
    const y=i*floor;
    bar(C,y+.246,span+.432,i===0?1.28:.671,i<2?stone:white,1.109,.553);
    bar(C,y+floor*.752,span,.081,steel,.112,.131);
    if(i>1&&i<n-1)bar(C,y+1.225,span,.078,0x9b9e9e,.064,1.132);
    if(!i||i>1)bar(C,y-.065,span+.39,.184,i<2?stone:ivory,1.341,.595)
   }
   for(const k of [-1,1]){
    const W=(w-span)*.5-k*C,u=k*(w-W)*.5;
    bar(u,(h+low)/2,W+.21,h-low,white,.776,.342);
    bar(u,low*.5-.82,W+.202,low+1.64,stone,.806,.319);
    for(let i=1;i<n;i++){
     const y=i*floor;
     bar(u,y,W+.244,.043,i>1?0xc9ccca:0x666967,.851,.343);
     if(i===n-1)bar(u,y+floor*.47,W-1.933,floor*.678,steel,.096,.767)
    }
    for(const k2 of [-1,1]){
     const X=u+.844*k2;
     for(let i=0;i<n-1;i++){
      const y=(i+.525)*floor;
      bar(X,y,.712,2.371,0x405663,.082,.762);
      bar(X,y+.491,.746,.067,0xccd4d1,.102,.812)
     }
    }
   }
   // Narrow end returns. The vertical signs occupy opposite corners of the
   // photographed east ends. West ends repeat the punched window pattern.
   const end=setAxis(t,rev?-w*.5:w*.5,0,rev?PI/2:-PI/2);
   const out=(x,y,a,b,c,L=.118,p=.587)=>trim(end,x,y,p,a,b,L,c);
   out(0,(h+low)*.5,d+.692,h-low,white,.717,.157);
   out(0,low*.5-.88,d+.684,low+1.76,stone,.763,.141);
   const sign=t===south?1:-1;
   for(let i=0;i<n;i++){
    const y=(i+.548)*floor;
    out(0,i*floor,d+.632,.036,i<2?0x6b7177:0xc4c8c7,.055,.54);
    for(const col of [-1,1]){
     const x=sign*1.204+col*1.983;
     out(x,y,2.516,2.824,0xb5b8ba,.101,.558);
     out(x,y,2.272,2.566,i===n-1?0x344655:0x425d6d,.091,.626);
     out(x,y,2.353,.075,0x323e45,.072,.693);
     out(x,y,.082,2.62,0x323e45,.072,.693)
    }
   }
   if(!rev)for(let j=0;j<4;j++)end.sign(label[j],-sign*5.56,h-10.24-4.042*j,.793,3.211,3.546,'#482f25');
   out(0,h-floor,d+.829,.279,white,.937,.597)
  }
  greyHip(t,w+.832,d+1.422,h+.446,2.657,7.479);
  if(t===south){
   t.block(24.1,-1.772,11.46,10.7,h+.04,6.038,0,ivory,white);
   greyHip(setAxis(t,24.1,-1.772),11.68,10.867,h+6.23,2.64,5.677)
  }
  const gate=setAxis(t,t===south?14.311:3.51,z);
  const y=height(...gate.pt(0,5.22))-gate.base+.138;
  deckSlab(gate,0,3.12,16.6,4.552,y,.965,0xc2c3bc);
  lobby(gate,0,1.326,y,10.59,4,ivory,0x3e555e,3.615);
  gate.box(0,7.489,3.202,16.687,1.136,4.898,stone);
  for(const j of [-1,1])for(const f of [2.846,7.701]){
   gate.box(j*f,3.152,4.831,.976,7.769,1.608,stone);
   trim(gate,j*f-.272,3.27,5.641,.093,7.177,.042,0xb2af9f)
  }
  gate.sign(label,0,7.418,5.681,4.752,.955,'#2a2823')
 }

 // The dark east colonnade is open in front of the glazed reception wing.
 const side=setAxis(s,8.437,-4.798,-PI/2),L=80.188;
 side.block(0,0,L,16.848,-2.198,15.543,3,0xd4dee3,0x647075,2);
 for(const k of [-1,1]){
  for(let i=0;i<=28;i++){
   const x=L*(i/28-.5);
   trim(side,x,6.811,k*8.504,.119,13.06,.192,steel);
   if(i%2===0)trim(side,x,6.492,k*8.721,.9,13.409,.656,i%4?white:ivory)
  }
  for(const y of [.371,4.292,8.486,12.945]){
   trim(side,0,y,k*8.64,L+.44,y<1?.966:.412,.65,y<8.5?stone:white)
  }
 }
 greyHip(side,L+.56,17.67,13.66,2.787,6.829);
 const front=setAxis(s,16.825,-7.882,-PI/2),top=8.588;
 const y=height(...front.pt(0,5.326))-front.base+.124;
 front.box(0,top-.63,3.02,47.32,1.24,5.054,stone);
 for(let j=0;j<=5;j++){
  const x=9.15*(j-2.5);
  front.box(x,3.328,4.046,1.57,9.101,2.81,stone);
  front.box(x,3.799,2.226,.992,7.629,1.714,ivory)
 }
 deckSlab(front,0,3.559,46.933,5.732,y,.823,0xc2c5bf);
 lobby(front,0,.977,y,7.281,3,white,0x4e616a);
 front.block(-40.693,4.678,5.294,9.942,-2.404,10.722,2,0xa1b6bf,0x647075,2);
 front.box(-40.781,8.367,4.59,5.605,.252,10.551,ivory);
 for(let i=0;i<3;i++)planter(s,-21.7,height(...s.pt(-21.7,-25+i*15))-s.base,-25+i*15,22,5.5,.46,0xc3bba8,0x699840,44)
}

// The four connected test bays west of the twin towers. The SEU image
// shows a light end bay with a vertical blue inscription, deep grey reveals,
// air-conditioning screens and a line of small exhaust caps. The west service
// doors and exact window counts are inferred.
function trialsHall(s){
 const grey=0x8d9090,stone=0xded9cd,pearl=0xf1efe9,slate=0x616568,roof=0xe6e5df,steel=0x566366;
 const ps=[[-36,-56],[31,-56],[31,56],[-35,56],[-35,19],[-24,19],[-24,-24],[-36,-24]];
 Object.assign(s.b,{sourceLabel:'四联跨试验大厅 · 东南大学基本建设处',
  sourceUrl:'https://jbjsc.seu.edu.cn/2017/0920/c18724a198634/page.htm'});
 s.mass(ps,-2.87,18.11,4,0xd0dce0,0xc6c2b8,2);
 const H=15.94;
 const trim=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 function front(t,W,modules,door=-1){
  const edge=5.783,span=W-2*edge,bay=span/modules;
  const bar=(x,y,w,h,col=slate,d=.497,z=.221)=>trim(t,x,y,z,w,h,d,col);
  bar(0,.184,W+.087,1.287,0x747678,.753);
  bar(0,H-.628,W+.227,1.426,slate,.871,.386);
  bar(0,H+.107,W+.352,.178,pearl,.918,.42);
  bar(0,H+.231,W,.132,grey,.328,.145);
  for(let q of [-1,1]){
   const u=q*(W-edge)*.5;
   bar(u,7.83,edge+.117,16.511,stone,.881,.223);
   for(let k=0;k<4;k++){
    const x=u-q*1.49,y=k*3.713+2.091;
    bar(x,y,1.236,2.207,0x364c5a,.086,.683);
    bar(x,y+.174,1.08,1.631,k%2?0x67818d:0x78929c,.064,.744);
    bar(x,y+.384,1.21,.085,grey,.097,.799);
    bar(x,y+.357,.061,1.796,0x4b5b5d,.103,.787);
    bar(u,y+1.713,edge,.045,0xb3b0a7,.058,.686);
    if(q<0&&k>0&&k<3)bar(x-.764,y+.317,.221,1.859,0x5c7379,.078,.708)
   }
  }
  for(let k=0;k<4;k++){
   const y=k*3.713;
   bar(0,y+.365,span+.08,.826,k?0xa3a2a0:slate,.381,.145);
   bar(0,y+3.356,span+.08,.434,slate,.213,.087);
   bar(0,y+2.597,span,.082,steel,.116,.131)
  }
  for(let i=0;i<=modules;i++){
   const x=bay*(i-modules*.5);
   bar(x,7.29,bay*.347,15.26,slate,.938,.354);
   bar(x+.214*bay,7.508,.184,14.201,grey,.412,.154);
   if(i===modules)continue;
   const u=x+bay*.5;
   bar(u,7.4,.077,14.326,steel,.137,.154);
   for(let k=0;k<4;k++){
    const y=k*3.713;
    bar(u,y+.722,bay*.686,.164,pearl,.931,.34);
    if(k>0&&(i+k)%4!==1){
     bar(u-.273,y+.994,bay*.364,.431,pearl,.296,.456);
     for(let j=0;j<3;j++)bar(u-.273,y+.865+j*.11,bay*.335,.05,0x999b99,.07,.627)
    }
    if(k)bar(u,y+1.309,bay*.684,.068,pearl,.112,.789)
   }
  }
  if(door>=0){
   const x=(door+.5-modules/2)*bay;
   t.box(x,1.757,.466,8.371,5.128,.92,grey);
   t.box(x,4.291,1.14,9.723,.491,2.436,slate);
   t.box(x,4.303,2.371,9.721,.131,.135,stone);
   lobby(t,x,1.014,height(...t.pt(x,1.45))-t.base+.072,7.139,4,0xa6a49c,0x3b505c,3.751)
  }
 }
 // Eastern frontage looks onto the service lane and the office court.
 const east=setAxis(s,31,0,-PI/2);
 front(east,112,25);
 front(setAxis(s,-2,56),66,14,5);
 front(setAxis(s,-2.5,-56,PI),67,14);
 const corner=setAxis(east,-53.65,.718);
 columnSign(corner,'交通学院试验中心',0,10.37,.045,.997,7.642,'#163b79');
 for(let i=0;i<4;i++){
  const z=(i-1.5)*28,w=i===0?67:i===3?66:55,x=31-w/2;
  const p=rectangle(x,z,w-.09,27.967),ridge=rectangle(x,z,w-2.778,2.16);
  s.belt(p,ridge,15.261,15.849,roof);
  s.box(x,15.821,z,w-2.75,.168,2.387,grey);
  for(let j=-3;j<=3;j++){
   s.box(x+j*6.263,15.966,z,5.771,.199,1.72,0x79868b);
   trim(s,x+j*6.263,16.098,z,5.724,.114,.117,0xe5edec)
  }
  for(const j of [-1,1]){
   s.box(x,15.63,z+j*13.879,w+.091,.737,.331,grey);
   for(let k=0;k<7;k++){
    const u=x+(k-3)*(w-8.24)/6,v=z+j*10.87;
    s.post(u,15.81,v,.241,.982,0x81807b);
    s.post(u,16.33,v,.421,.19,0x5f666b)
   }
  }
  const r=setAxis(s,x-w/2,z,PI/2),W=i===1?18.49:i===2?22.37:25.819;
  const V=i===1?4.12:i===2?-2.82:0;
  r.box(V,7.11,.164,W,17.21,.446,grey);
  r.box(V,3.648,.413,11.441,7.515,.314,0x47596c);
  for(let j=0;j<12;j++)trim(r,V,.424+j*.596,.621,11.51,.111,.151,0xbcc1c1);
  r.box(V,7.784,1.175,12.147,.391,2.286,pearl);
  for(let j=-3;j<=3;j++){
   trim(r,V+j*2.151,11.237,.452,1.883,3.63,.166,0x5d7682);
   trim(r,V+j*2.151,11.992,.571,1.938,.089,.12,0x333f48)
  }
 }
 for(const [x,z,l] of [[-35.028,36.97,36.18],[-36.04,-40,32],[-24.041,-2.5,43]])s.box(x,15.563,z,.456,.809,l,stone)
}
function researchGround(c){
 function local(id,a,fn){
  const b=D.b.find(b=>b.id===id);
  c.save();c.translate(b.x,b.z);c.rotate(a);fn();c.restore()
 }
 local(1056927536,-.056,()=>{
  c.fillStyle='#dbd8ce';c.fillRect(31,-20,61,68);
  c.fillRect(-21,57,40,8);
  c.fillStyle='#babfc0';
  for(let k=0;k<9;k++)c.fillRect(38.61+k*6.23,-17,1.51,63);
  c.fillStyle='#84994e';for(let k=0;k<4;k++)c.fillRect(42.25+k*6.21,-3.2,2.83,32.74);
  c.fillRect(67.4,-1.26,8.4,35.5);
  road(c,[[14,47],[51,47],[72,62]],3.6,'#cdcbbd')
 });
 local(1056927537,-.076,()=>{
  c.fillStyle='#dddcd9';c.fillRect(-29,38,58,15.9);c.fillRect(-7,51,14,22);
  c.fillStyle='#96babc';c.fillRect(-27,39.45,17.23,9.1);c.fillRect(9,39.45,16.91,9.1)
 });
 local(549677715,-.055,()=>{
  c.fillStyle='#d3d1c9';c.fillRect(-34,-43,34.3,76.23);
  c.fillStyle='#839858';for(let k=0;k<3;k++)c.fillRect(-33,-28+k*15,22,6)
 })
}
