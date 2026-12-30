'use strict';
// 2017 completion photograph and the School of Transportation's east view.
// The 14- and 16-storey slabs meet a much lower three-storey gallery.
function civilTowers(s){
 Object.assign(s.b,{sourceLabel:'土木交通两塔 · 东南大学基本建设处',
  sourceUrl:'https://jbjsc.seu.edu.cn/2017/0920/c18724a198634/page.htm'});
 const white=0xf2f1ee,ivory=0xe2e3e1,stone=0x81848a,steel=0x4f5e63,tile=0x65717b;
 const trim=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const cages=[];
 const south=setAxis(s,-2.26,44.19),north=setAxis(s,-14.23,-53.32);
 for(const [t,w,d,h,n,m] of [[south,78.86,17.721,56.133,14,8.5],[north,61.14,16.68,64.331,16,8]]){
  const floor=h/n,low=2*floor,label=t===south?'交通学院':'陈锦石楼',z=d*.5;
  const span=w-(t===south?13.863:6.151),ax=t===south?-.693:1.059;
  t.block(0,0,w,d,-2.62,2.64,0,stone,null);
  t.block(0,0,w,d,.006,h-.006,n,0xb5cfdb,tile,2);
  for(const rev of [0,1]){
   const face=setAxis(t,0,0,rev*PI),C=rev?-ax:ax;
   const bar=(x,y,a,b,c=white,depth=.537,off=.255)=>trim(face,x,y,z+off,a,b,depth,c);
   // Alternating wide piers and narrow dividers frame pairs of
   // deeply inset windows. Retain the opening at all draw distances.
   const lights=m*2,step=span/lights,apron=0xd8d8d1,glazing=0x405965;
   const P=(u,y,off,W,H,c)=>elevationPanel(face,u,y,z+off,W,H,c);
   P(C,-.67,.084,span+.108,low+.671,stone);
   P(C,low,.093,span+.108,h-low,ivory);
   for(let i=0;i<=lights;i++){
    const x=C+step*(i-lights*.5),thin=(rev?lights-i:i)%2;
    const width=thin?.56:1.052;
    bar(x,(low+h-floor)*.5,width,h-floor-low,white,1.329,.677);
    bar(x,low*.5-.551,thin?.393:1.013,low+1.14,thin?ivory:stone,.982,.541);
    bar(x,h-floor*.472,thin?.563:1.039,floor-.138,thin?ivory:0x68717b,1.191,.657);
    if(!thin&&quality)for(let q=-8;q<=8;q++)bar(x,h-.487*floor+q*.198,.992,.053,0x989e9f,.137,1.246);
    if(i===lights)break;
    const u=x+.5*step+(thin?-.117:.117),B=step-.949;
    for(let k=0;k<n;k++){
     const y=k*floor,last=k===n-1,ret=k<2,shut=(k*7+i*11+(rev?3:1))%19;
     const a=y+(ret?.613:last?.756:1.049),H=ret?floor-1.004:last?floor-1.211:floor-1.354;
     P(u,a-.026,.128,B+.169,H+.097,0x344955);
     P(u,a+.069,.171,B-.008,H-.119,[0x364957,0x435d6e,0x36505b,0x476474,0x537082][shut%5]);
     if(shut<7)P(u+(shut%2?1:-1)*B*.211,a+.106,.203,B*.43,H-.205,shut<3?0x97a9b1:0x7e949b);
     bar(u,a+H*.647,B+.06,.068,0x95a2a5,.131,.258);
     bar(u,a+H*.5,.074,H,steel,.149,.251);
     if(ret||last){
      bar(u,y+.358,B+.169,.793,ret?ivory:apron,.696,.413);
      if(last)bar(u,a+.047,B+.084,.065,steel,.119,.871);
      continue
     }
     // Short AC consoles sit on the southern side. The court-facing
     // windows have a continuous masonry apron in the 2015 photographs.
     P(u,y+.237,.433,step-.082,.914,white);
     bar(u,y+.619,B+.191,.613,rev?white:apron,.909,.661);
     if(!rev){
      const X=u+(thin?-.422:.469);
      P(X,y+.693,1.41,1.228,.829,0x9e9b8f);
      cages.push([...face.v(X,y+.66,z+1.292),1,1,1,0xfdfbf7,-face.angle]);
      bar(u,y+1.531,B+.193,.042,0x848784,.113,1.344)
     }
    }
   }
   for(let i=0;i<n;i++){
    const y=i*floor;
    bar(C,y+.27,span+.477,i===0?1.12:i===2?.845:.66,i<2?stone:white,1.162,.66);
    if(i>1){
     bar(C,y-.041,span+.634,.121,ivory,1.427,.645);
     bar(C,y+.075,span+.657,.056,0xc1c1bc,.096,1.363)
    }
   }
   bar(C,h-.057,span+.766,.466,white,1.462,.671);
   bar(C,h-.397,span+.51,.162,0x9a9e9c,1.344,.614);
   bar(C,h-floor+.179,span+.798,.254,white,1.673,.651);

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
     if(W<3.77)continue;
     const X=u+.844*k2;
     for(let i=0;i<n-1;i++){
      const y=(i+.525)*floor;
      P(X,y-1.137,.769,.751,2.347,0x405663);
      bar(X,y,.712,2.371,0x405663,.082,.762);
      if(!rev&&(i+2*k2+3)%3===0){
       const points=[[-1,.372,1.149],[1,.372,1.149],[1,1.122,.838],[-1,1.122,.838]]
        .map(([r,a,b])=>face.v(X+r*.319,y+a,z+b));
       s.tops.quad(...points,0x56676e,1,1,s.i)
      }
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
     elevationPanel(end,x,y-1.384,.609,2.477,2.714,0xb5b8ba);
     elevationPanel(end,x,y-1.244,.643,2.196,2.473,(i+col)%4===0?0x57717a:0x354b5c);
     out(x,y,2.516,2.824,0xb5b8ba,.101,.558);
     out(x,y,2.272,2.566,i===n-1?0x344655:0x425d6d,.091,.626);
     out(x,y,2.353,.075,0x323e45,.072,.693);
     out(x,y,.082,2.62,0x323e45,.072,.693)
    }
   }
   if(!rev)for(let j=0;j<4;j++)end.sign(label[j],-sign*5.56,h-10.24-4.042*j,.793,3.211,3.546,'#482f25');
   out(0,h-floor,d+.829,.279,white,.937,.597)
  }
  // Two shallow roof steps, deep eaves, and a louvred service storey.
  for(const q of [-1,1]){
   trim(t,0,h-.02,q*(z+1.106),w+1.861,.389,.639,white);
   trim(t,0,h+.211,q*(z+1.219),w+1.982,.115,.687,0xd9d9cf);
   trim(t,q*(w*.5+.599),h+.011,0,.762,.391,d+2.57,white);
   trim(t,q*(w*.5+.678),h+.268,0,.761,.116,d+2.573,0xd4d5cc)
  }
  for(let k=-1;k<=1;k++){
   const x=16.086+k*5.122;
   if(t===south){
    trim(t,x,8.318,z+4.327,1.171,.754,.769,0xc4c4bc);
    for(let j=-2;j<=2;j++)trim(t,x,8.337+.115*j,z+4.748,1.031,.048,.078,0x8c9693)
   }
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
  for(let q of [-1,1]){
   trim(gate,q*5.41,3.472,.629,4.55,7.184,.528,0x334954);
   trim(gate,q*5.41,3.573,.966,4.618,.117,.423,0xaab9b9);
   trim(gate,q*5.41,3.573,.989,.139,7.261,.251,0xaab9b9)
  }
  gate.sign(label,0,7.418,5.681,5.864,1.076,'#2a2823')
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
 // The three-storey link reads as a glazed hall with a recessed
 // entrance below a broad band of grey stone in the completion view.
 for(let q of [-1,1]){
  const t=q===1?side:setAxis(side,0,0,PI),v=8.477;
  for(let i=-4;i<=4;i++){
   const x=i*8.79;
   elevationPanel(t,x,8.302,v+.159,7.531,4.521,0x344e5a);
   for(let j=-1;j<=1;j++){
    const u=x+2.468*j;
    elevationPanel(t,u,8.431,v+.193,2.23,4.254,(i+j)%3===1?0x506675:0x425965);
    trim(t,u,10.466,v+.252,.079,4.327,.122,0x879598)
   }
   trim(t,x,10.267,v+.242,7.677,.097,.157,0x9eaaa8);
   trim(t,x,9.01,v+.364,7.612,.098,.187,0xbabdb8);
   for(let j of [-1,1]){
    trim(t,x+j*4.065,10.361,v+.252,.748,4.982,.683,white);
    trim(t,x+j*1.239,10.676,v+.299,.133,4.482,.261,0xb3bec0)
   }
  }
  for(const h of [8.128,13.094])trim(t,0,h,v+.27,L+.671,.655,1.057,white)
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
 if(cages.length){
  const part=new ModelParts();
  part.cuboid(0,.425,0,1.289,.894,.679,0xe2e0d8);
  part.cuboid(0,.438,.358,1.193,.754,.077,0x7f8686);
  for(let i=-3;i<=3;i++)part.cuboid(0,.432+.095*i,.411,1.198,.038,.066,0xc3c7c4);
  for(let x of [-.626,-.196,.262,.626])part.cuboid(x,.497,.461,.059,1.071,.083,0xadaea7);
  part.cuboid(0,1.031,.442,1.337,.077,.116,0x96998f);
  tileRows(cages,part.geometry(),new T.MeshLambertMaterial({vertexColors:true}),{span:83,max:136,cast:false})
 }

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
