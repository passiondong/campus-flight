'use strict';
// A shared survey origin lets the eight mapped Jiulonghu teaching wings
// meet at the same circulation edges. Lower-level openings are inferred.
function greyHip(t,w,d,h,rise,hip=3.8){
 const low=rectangle(0,0,w+1.67,d+1.5),top=rectangle(0,0,w-hip*2,1.24);
 t.belt(low,low,h-.53,h,0xbebdbb);
 t.belt(low,top,h,h+rise,0x576675);
 t.cap(top,h+rise,0x8b959e);
 t.box(0,h+rise+.084,0,w-hip*2+.19,.23,1.32,0x69757e);
 for(let j of [-1,1]){
  for(let f=-Math.floor((w*.5-hip)/4);f<=Math.floor((w*.5-hip)/4);f++)brace(t,[4*f,h+.07,j*(d*.5+.67)],[4*f,h+rise+.031,j*.61],.054,0x89929c,4);
  t.box(0,h+.02,j*(d*.5+.64),w+1.77,.22,.28,0x747f85)
 }
 let p=low.map(q=>t.pt(...q));
 addShape(p,t.base+h-.45,t.base+h+.11);
 for(let j=0;j<3;j++){
  p=rectangle(0,0,w-hip*(j+.5)*.667,d*(1-(j+.04)/3)).map(q=>t.pt(...q));
  addShape(p,t.base+h,t.base+h+rise*(j+1)/3)
 }
}
function hallSpan(t,start,end,width,h,lo=4.23){
 const pale=0xe0dfd9,grey=0xbec1bf;
 const w=end-start,z=(start+end)/2;
 t.block(0,z,width,w,lo,h-lo,Math.max(1,Math.round((h-lo)/4.1)),0xc0d0d8,grey,2);
 t.cap(rectangle(0,z,width,w),lo-.03,pale);
 for(let i=0;i<=3;i++){
  let x=width*.5;
  t.box(0,lerp(lo,h,i/3),z,width+.96,.46,w+.13,pale);
  for(let j of [-1,1])t.box(j*x,(h+lo)*.5,start+i*w/3,.68,h-lo,.46,grey)
 }
 for(let j of [-1,1])for(let dir of [-1,1])t.box(j*(width/2-.47),lo*.32,z+dir*(w/2-2.25),.63,lo*1.59,.87,pale)
}
const teachingSEU={
 299961605:[1,-54.51,77.34,85.91,18.5,-23.93,44.38,68.27,-86.34],
 299961615:[2,61.8,54.38,84.5,22.02,30.2,19.41,43.5,92.21],
 299961622:[3,-54.25,35.19,85.28,18.46,-24.02,.99,26.07,-86.02],
 299961617:[4,61.51,9.9,84.72,19.49,30.43,-23.89,.29,91.85],
 299961591:[5,-54,-7.84,84.37,17.97,-24.1,-41.86,-16.71],
 299961595:[6,61.83,-33.51,85.3,19.44,30.95,-66.47,-43.12,91.85],
 299961592:[7,-54.38,-54.33,84.42,25.34],
 299961586:[8,61.76,-76.3,85.5,20.13]
};
function classroomSEU(s){
 const [i,x,z,w,d,ax,start,end,bx]=teachingSEU[s.b.id],sign=i%2?-1:1;
 s.x=251;s.z=-104;
 const t=setAxis(s,x,z),top=s.b.h-.65,cream=0xddd9ce,pale=0xe5e1da,slate=0x637483;
 const n=s.b.l,white=0xf1eee5,h=top-1.12;
 lectureElevation(t,w,d,h,n,-sign,x,i);
 greyHip(t,w+.16,d+.2,h+.13,3.73,4.21);
 const ivory=0xe5e0d5,cap=0xd2cfc5,grey=0x969387,rail=0x535e61;
 s.b.sourceLabel='九龙湖教学楼 · 东南大学基本建设处';
 s.b.sourceUrl='https://jbjsc.seu.edu.cn/2012/0530/c7402a68831/page.htm';
 for(const side of [-1,1]){
  const f=setAxis(t,w*.5*side,0,-side*PI/2),main=side===-sign,dy=h/n;
  const ledge=(x,y,z,W,H,D,c)=>f.f.box(...f.v(x,y,z),W,H,D,c,-f.angle);
  const width=d-3.44,attic=h-dy;
  f.block(0,.318,d,.769,-2.11,h+2.11,0,cream,cream);
  f.box(0,.594,.671,d+.141,4.502,.28,0x9a968d);
  // Flank the stair lights with a perforated return and a tall window.
  for(let q of [-1,1]){
   const x=q*(d*.5-1.437);
   f.block(x,.752,1.984,.539,.716,h-.879,n,0xd9e4ef,slate,2);
   for(let k=0;k<n;k++){
    ledge(x,dy*(k+.674),1.057,1.998,.075,.156,rail);
    ledge(x,dy*(k+.228),1.054,1.981,.07,.137,rail)
   }
   ledge(x,h*.52,1.074,.073,h-.672,.135,rail);
   for(const v of [-1,1])ledge(x+v*.996,h*.51,.84,.274,h+.313,.733,pale);
   const u=q*(d*.25+1.303);
   const dx=Math.min(.701,(d*.5-7.118)/3.23);
   for(let j=1;j<n-1;j++){
    for(let a=0;a<2;a++)for(let c=-1;c<=1;c++){
     const X=u+dx*c,Y=dy*(j+.328+a*.312);
     elevationPanel(f,X,Y,.726,.561*dx,.524,0x56636a);
     ledge(X,Y-.016,.778,.82*dx,.068,.223,0xc7bdb0)
    }
   }
  }
  const sill=main?4.368:.66;
  f.block(0,.859,6.758,.436,sill,h-sill,n-(main?1:0),0xa0b5cc,slate,2);
  for(const q of [-1,1]){
   f.box(q*3.635,h*.5,.863,.643,h+.201,1.096,pale);
   ledge(q*1.053,(h+sill)/2,1.179,.149,h-sill,.291,cap)
  }
  for(let l=main?1:0;l<n;l++){
   ledge(0,l*dy+.71,1.084,6.729,.66,.454,0xb7b6b0);
   ledge(0,l*dy+dy*.747,1.147,6.73,.091,.194,rail)
  }
  ledge(0,h*.5,1.168,.069,h,.133,rail);
  if(!main){
   // Recessed square lights, including the double opening high in the
   // middle, on the end of the stair. The glazing wraps both corners.
   const lo=2.917,cell=(attic-lo-.511)/10;
   ledge(0,lo*.5,1.335,7.393,lo,.397,0x958e83);
   ledge(0,(lo+attic)*.5,1.369,7.418,attic-lo,.437,0x535b5f);
   for(let k=-3;k<=3;k++)ledge(k*1.082,(attic+lo)/2,1.761,.474,attic-lo,.566,ivory);
   for(let k=0;k<=10;k++)ledge(0,lo+.224+k*cell,1.758,6.987,.482,.551,pale);
   ledge(0,lo+cell*6.886,2.059,1.949,2.693,.116,ivory);
   ledge(0,lo+cell*6.886,2.161,1.183,1.978,.136,0x847762);
   for(let q of [-1,1]){
    const u=3.535+(d*.5-3.53)*.5,W=(d*.5-3.51);
    ledge(q*u,lo*.5,1.366,W+.02,lo,.654,0x958e83);
    ledge(q*u,(attic+lo)*.5,1.418,W,attic-lo,.566,0x62717c);
    for(let k=0;k<4;k++)ledge(q*(3.62+W*k/3),(attic+lo)*.5,1.768,.107,attic-lo,.266,rail);
    for(let k=0;k<12;k++)ledge(q*u,lo+(attic-lo)*k/12,1.773,W,.113,.288,rail);
    const z=q*(d*.5+.657);
    t.f.box(...t.v(side*(w*.5-.755),(attic+lo)*.5,z),4.151,attic-lo,.366,0x556975,-t.angle);
    for(let j=0;j<11;j++)t.f.box(...t.v(side*(w*.5-.757),lo+(attic-lo)*j/11,z+q*.171),4.176,.122,.148,rail,-t.angle)
   }
   ledge(0,attic+.09,1.581,d+.948,.348,1.271,ivory);
   ledge(0,h-.339,1.691,d+2.519,.754,2.996,cream);
   ledge(0,h+.077,1.676,d+2.616,.146,3.176,pale)
  }
  // Windows around the attic turn the corner below the dark hip tiles.
  for(let q of [-1,1]){
   const W=(width-8.11)*.5,X=q*(width-W)*.5;
   f.block(X,.758,W,.32,attic+.35,dy-.807,1,0xbbc7d3,slate,2);
   for(let l=-1;l<=1;l++)ledge(X+l*W*.336,h-dy*.51,1.004,.131,dy-.24,.272,rail)
  }
  for(const [y,H,z,W,D,col] of [[attic+.273,.33,.847,d+.417,.701,cap],[attic+.051,.19,.87,d+.438,.892,0xb6b1a6],
   [h-.544,.174,.861,d+.654,1.267,rail],[h-.248,.494,.878,d+1.398,1.383,cream],[h+.093,.194,.886,d+1.775,1.53,pale]])
   ledge(0,y,z,W,H,D,col);
  if(!main){
   const W=d+.99,base=h+.162;
   const outline=rectangle(0,-3.776,W,13.555),ridge=rectangle(0,-3.96,4.385,.87);
   f.belt(outline,ridge,base,base+3.741,0x53616e);
   f.cap(ridge,base+3.741,slate);
   for(let a of [-1,1])for(let b of [-1,1])brace(f,[a*W*.5,base+.048,-3.776+b*6.779],[a*2.192,base+3.779,-3.96+b*.435],.092,0x687887,5)
  }
  if(main){
   const y=height(...f.pt(0,2.14))-f.base,roof=y+3.77;
   lobby(f,0,1.324,y+.16,7.262,3,cream,0x38586b,3.46);
   deckSlab(f,0,2.731,10.813,3.97,y+.16,.87,stone);
   f.box(0,roof,2.817,10.544,.405,4.986,slate);
   f.box(0,roof+.236,2.814,10.637,.144,5.071,cap);
   for(let q of [-1,1]){
    f.box(q*4.786,y+1.699,4.786,.536,4.137,.533,ivory);
    f.box(q*4.786,y+.314,4.786,.647,.92,.631,grey)
   }
   f.box(0,roof+.359,5.197,5.488,1.342,.356,0x815244);
   f.sign('教　'+['一','二','三','四','五','六','七','八'][i-1],0,roof+.362,5.396,3.785,1.359,'#ffe6ad')
  }
 }
 if(ax!=null)hallSpan(setAxis(s,ax,0),start,end+.38,5.53,14.93);
 if(bx!=null){
  let col=setAxis(s,bx,(start+end)/2);
  StarsSEU.link(col,bx,h,end-start+.55,i);
  let X=bx+sign*15.9,W=sign<0?23.96:22.57,D0=end-start-3.14;
  const annex=setAxis(s,X,(start+end)/2+.6);
  annex.block(0,0,W,D0,-2.71,15.26,3,0xe4e1d7,slate,0);
  for(let side of [-1,1])for(let j=0;j<6;j++){
   annex.box(side*W*.5,6.2,D0*(j/5-.5),.82,12.67,.79,pale)
  }
  greyHip(annex,W,D0,12.68,3.21,8.62);
  let yard=setAxis(s,bx-sign*30,(start+end)/2);
  for(let j of [-1,1]){
   let v=j*5.68;
   planter(yard,0,height(...yard.pt(0,v))-yard.base-.1,v,22.53,2.54,.41,0xc6b799,0x789444,34);
   for(let k of [-1,1])planted.push([...yard.pt(k*18.15,v),62,1])
  }
 }
 if(i===1){
  StarsSEU.build(s);
  t.block(-.11,13.518,59.91,8.803,-2.61,16.34,3,0xe1ded3,0xc0bfb7,4);
  for(let j=-5;j<=5;j++)t.box(j*5.41,6.48,17.76,.87,14.07,.74,cream);
  greyHip(setAxis(t,0,14.489),60.17,8.365,13.8,2.94,4.18);
  t.box(0,4.07,20.91,18.17,.56,7.31,cream);
  lobby(t,0,18.01,.05,10.6,5,stone,0x536776);
  for(let sign of [-1,1])t.box(sign*8.21,1.86,23.49,.84,5.22,.87,white)
 }
 if(i===7){
  const annex=setAxis(s,-108.31,-50.3);
  annex.block(0,0,24.91,17.06,-2.46,15.24,3,cream,slate);
  greyHip(annex,24.91,17.06,12.91,3.52,6.76);
  const cross=setAxis(s,0,-53.72,-PI/2);
  hallSpan(cross,-12.07,28.56,6.19,15.18,5.24)
 }
}

// Reading the Jiulonghu teaching buildings at eye level: the lower storeys
// have paired punched windows, a line of utility vents and a glazed attic.
// The common streetside pavilion is kept clear of the existing through walk.
function lectureElevation(t,w,d,h,n,side,cx,index){
 const ivory=0xe5e0d5,pale=0xece8db,cream=0xd3cdbd,rail=0x777770,sill=0xb2aea4;
 const trim=(x,y,z,W,H,D,c)=>{const [a,b,f]=t.v(x,y,z);t.f.box(a,b,f,W,H,D,c,-t.angle)};
 const dy=h/n,attic=h-dy,span=w-21.4,bay=span/10;
 t.block(0,0,w,d,-2.78,2.81,0,0xbdb5a8,null);
 const cut=StarsSEU.surface(t,cx,index,w,d,h,n);
 for(let face of [-1,1]){
  const z=face*(d/2+.233),place=(x,y,W,H,c=ivory,D=.566,dz=0)=>trim(x,y,z+face*dz,W,H,D,c),
   wall=(...v)=>cut(place,...v);
  for(let q of [-1,1]){
   const X=(span*.5+5.35)*q;
   wall(X,attic/2,10.71,attic,q===side?cream:ivory);
   wall(X,1.505,10.727,3.166,0xaaa494,.576,.05);
   if(side!==q){
    for(let j=1;j<n-1;j++)for(let k=0;k<4;k++)for(let l=0;l<2;l++){
     const x=X+q*(k*.963-3.874),y=dy*(j+.329+.396*l);
     wall(x,y,.479,.745,0x617179,.12,.282);
     wall(x,y+.38,.616,.067,0xbab6ab,.31,.366)
    }
   }
   wall(q*(w/2-.451),h/2,.976,h,pale,.8,.052)
  }
  // Recessed shadow returns provide depth from oblique angles.
  for(let j=0;j<=10;j++){
   const x=(j-5)*bay;
   wall(x,attic*.5,bay*.255,attic,ivory);
   if(j<10)wall(x+bay*.5,attic*.5,bay*.105,attic,pale);
   wall(x,h-dy*.41,.521,dy*.89,cream,.814,.078);
   if(j===10)continue;
   for(const q of [.232,.768]){
    const u=x+bay*q;
    wall(u,h*.5,.089,h-.105,0x566269,.126,-.106);
    wall(u,h-dy*.47,.164,dy*.673,0xa8a89c,.272,.016)
   }
   wall(x+bay*.5,h-dy*.478,.188,dy*.719,rail,.191,-.083);
   for(const q of [.062,.938])wall(x+bay*q,h-dy*.457,.101,dy*.774,rail,.162,-.106)
  }
  for(let j=0;j<n-1;j++){
   const y=j*dy;
   wall(0,y+dy*.117,span+.21,dy*.238,j?ivory:0xaaa494);
   wall(0,y+dy*.924,span+.21,dy*.163,ivory);
   wall(0,y+dy*.234,span+.2,.136,0xc5bfb2,.652,-.018);
   wall(0,y+dy*.824,span+.2,.084,0xada89f,.389,-.114);
   wall(0,y+dy*.674,span+.2,.087,0x718083,.172,-.175)
  }
  for(const [y,H,D,c] of [[attic-.41,.169,.814,sill],[attic-.19,.39,.76,pale],
   [attic+.23,.48,.925,cream],[attic+.49,.132,1.072,pale],
   [h-.63,.093,2.06,rail],[h-.344,.55,2.19,cream],[h+.029,.238,2.34,pale]])
   wall(0,y,w+D-.15,H,c,D);
  wall(0,h-dy*.328,span+.84,.089,rail,.155,-.128);
  wall(0,2.981,w+.38,.231,sill,.794,.063);
  for(const sign of [-1,1]){
   const x=sign*(w*.5-7.06);
   wall(x,h-dy*.497,5.326,dy*.559,0x485969,.201,-.16);
   for(let v=-1;v<=1;v++)wall(x+v*1.354,h-dy*.492,.106,dy*.659,0xb5b2a8,.291,-.013)
  }
 }
 if(index!==1)return;
 // A lantern above the stair block has a second hipped roof and open sides.
 const X=side*(w/2-4.057),p=setAxis(t,X,0),H=h+2.176;
 p.box(0,h+.195,0,8.96,3.976,d+.579,ivory);
 for(let q of [-1,1]){
  const B=d*.5*q;
  p.box(0,h*.573,B,8.888,h*.94,1.51,ivory);
  p.box(2.64*side,h*.575,B+.787*q,1.445,h*.828,.139,0x586469);
  for(let r=1;r<n;r++){
   p.box(2.64*side,dy*r+.32,B+.861*q,1.68,.91,.247,cream);
   for(let i=0;i<3;i++)p.box(2.64*side,dy*r+1.12+i*.333,B+.892*q,1.449,.052,.135,0xa1a69f)
  }
 }
 p.box(0,H,0,10.17,.56,d+1.888,cream);
 p.box(0,H+.291,0,10.67,.189,d+2.29,pale);
 p.box(0,H+.496,0,9.131,.273,d+.79,0x73797a);
 for(let q of [-1,1])for(let j=-2;j<=2;j++){
  p.box(q*4.12,H+1.39,j*(d+.02)/4,.411,1.68,.416,ivory);
  if(Math.abs(j)<2)p.box(j*2.071,H+1.39,q*d/2,.403,1.68,.419,ivory)
 }
 p.box(0,H+1.36,0,5.615,1.589,d-4.391,0x536270);
 for(let q of [-1,1]){
  p.box(0,H+.773,q*(d*.5+.088),8.39,.22,.34,0xc3bbaf);
  p.box(q*4.123,H+.776,0,.31,.224,d+.372,0xc3bbaf);
  for(let k=1;k<=3;k++)p.box(q*4.088,H+.853+k*.243,0,.068,.056,d+.12,rail)
 }
 p.box(0,H+2.228,0,10.11,.354,d+1.448,pale);
 p.box(0,H+2.504,0,10.282,.262,d+1.661,cream);
 const r=rectangle(0,0,10.449,d+1.918),R=rectangle(0,0,1.319,d-6.142);
 p.belt(r,R,H+2.619,H+4.724,0x485e73);
 p.box(0,H+4.754,0,1.371,.17,d-6.136,0x71828a);
 for(let q of [-1,1])for(let a of [-1,1])
  brace(p,[5.22*q,H+2.682,(d/2+.956)*a],[.66*q,H+4.773,(d/2-3.057)*a],.097,0x83909c,5)
}

// One common fourth-storey level joins the three western wings. The public
// pictures establish the sequence, glazing, lamps and teaching furniture.
// The clearances, classroom position within Building 1 and door spacing are
// an explorable interpretation. Leave both the ground and the roof intact.
const StarsSEU=(()=>{
 const axis=-86.31,floor=10.61,clear=3.254,edge=2.417;
 const cream=0xe2dfd4,metal=0x596165,ivory=0xf4f1e9,oak=0xb18056;
 const fine=s=>(x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const western=[1,3,5];
 function cut(s,x,z,w,d,h,n,i,bridge=false){
  const low=floor-s.base,top=low+clear,l=axis-edge-x,r=(i===1&&!bridge?-71.252:axis+edge)-x;
  const ledge=0xdcdcd4;
  // Split the full-height solid so the walker and camera can actually
  // traverse the link and the room, including through the end walls.
  s.block(0,0,w,d,.01,low-.439,3,ledge,cream,2);
  s.block(0,0,w,d,low-.429,.427,0,ledge,cream);
  s.block(0,0,w,d,top,h-top,1,ledge,cream,2);
  for(const [a,b] of [[-w/2,l],[r,w/2]])if(b>a+.01)
   s.block((a+b)/2,0,b-a,d,low,clear,1,ledge,cream,2);
  if(i===1&&!bridge){
   const a=axis+edge-x;
   s.block((a+r)/2,83.411-z,r-a,6.395,low,clear,1,ledge,cream,2)
  }
 }
 // Clip trim where it meets the passage. Keep the pier heads above
 // it and the sill below. The other five wings remain solid throughout.
 function surface(s,x,i,w,d,h,n){
  if(!western.includes(i)){
   s.block(0,0,w,d,.017,h-.017,n,0xe5e6df,0xa4aba9,2);
   return (place,u,v,W,H,...rest)=>place(u,v,W,H,...rest)
  }
  cut(s,x,i===1?77.34:0,w,d,h,n,i);
  const l=axis-edge-x,r=axis+edge-x,lo=floor-s.base,hi=lo+clear;
  return (place,u,v,W,H,...rest)=>{
   const a=u-W/2,b=u+W/2,c=v-H/2,e=v+H/2;
   const panel=(U,V,A,B)=>{
    if(A>U+.009&&B>V+.009)place((A+U)/2,(B+V)/2,A-U,B-V,...rest)
   };
   if(b<=l||a>=r||c>=hi||e<=lo)return place(u,v,W,H,...rest);
   panel(a,c,Math.min(b,l),e);panel(Math.max(a,r),c,b,e);
   panel(Math.max(a,l),c,Math.min(b,r),Math.min(e,lo));
   panel(Math.max(a,l),Math.max(hi,c),Math.min(b,r),e)
  }
 }
 // A star panel built from layered, seeded light clouds. No photograph
 // or external texture is loaded. One mesh covers the entire ceiling.
 function constellation(t,len){
  const c=canvas(512,1024);
  let k=1976;
  const rand=()=>((k=Math.imul(k,1664525)+1013904223>>>0)/4294967296);
  c.fillStyle='#19275c';c.fillRect(0,0,512,1024);
  c.globalCompositeOperation='lighter';
  const haze=(x,y,r,col,a)=>{
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');
   c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  };
  const lane=y=>238+161*Math.sin(.0072*y+.7)-68*Math.cos(.012*y);
  for(let i=0;i<920;i++){
   const y=rand()*1024,x=lane(y)+(rand()+rand()-1)*338;
   const pal=['#3b79c4','#4d58ab','#865bac','#5f89c0','#d58d81','#7ccef1','#ffc996'];
   haze(x,y,13+rand()**2*137,pal[i%7],.054+rand()*.063)
  }
  for(let i=0;i<5620;i++){
   const y=rand()*1024,x=i%3?rand()*512:lane(y)+(rand()+rand()-1)*211;
   const r=.28+rand()**4*1.48;
   c.fillStyle=['#f7eee1','#afd7ff','#9be9fd','#ffc999'][i%4];
   c.globalAlpha=.28+rand()*.67;
   c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
   if(i%63===0){
    haze(x,y,5+rand()*12,'#9acbff',.75);
    if(i%4===0){
     c.fillStyle='#fff6dc';c.fillRect(x-.5,y-8,1,16);c.fillRect(x-6,y-.5,12,1)
    }
   }
  }
  const map=texture(c,true);
  map.wrapT=T.MirroredRepeatWrapping;map.repeat.y=len/5.634;
  const p=mesh(new T.PlaneGeometry(2.685,len),new T.MeshBasicMaterial({map}),false,false);
  p.position.set(...t.v(0,clear-.123,0));p.rotation.set(PI/2,-t.angle,0,'YXZ');
  p.name='教一至教五 · 星空走廊'
 }
 function passage(s){
  const from=-16.31,to=86.334,len=to-from,mid=(to+from)/2;
  const t=setAxis(s,axis,mid);t.base=floor;
  const ink=0x343940,R=new RoomKit(t,'星空走廊',66);
  const B=(x,y,z,w,h,d,c)=>R.part(c===0xfff6d4?'lamp':c===0xad7955||c===0xbd865b||c===0x96684d?'wood':'stone',x,y,z,w,h,d,c);
  R.part('floor',0,.028,0,4.766,.01,len,0xc9c8c3);
  deckSlab(t,0,0,edge*2+.14,len,.003,.26,0xbebbb6);
  t.box(0,clear+.104,0,edge*2+.18,.334,len,ivory);
  constellation(t,len-.017);
  for(let a of [-1,1]){
   t.box(0,1.621,a*len/2,4.984,3.36,.213,cream);
   B(0,1.139,a*(len/2-.127),4.854,1.827,.12,0xab896c);
   B(0,1.477,a*(len/2-.24),1.91,.673,.127,0x355162);
   t.sign(a<0?'教 五    ·    4 F':'教 一    ·    4 F',0,1.478,a*(len/2-.309),1.57,.366,'#f7eed9',a<0?0:PI);
   for(let i=0;i<4;i++)B(a*(1.435+i*.133),3.037,0,.087,.213,len,i===2?0x7f6b55:0x544940);
   B(a*1.693,3.141,0,.778,.133,len,0x252932);
   B(a*2.179,3.057,0,.699,.265,len,0x393c41);
   if(a<0)B(a*2.324,.114,0,.153,.229,len,ink);
   else for(let [lo,hi] of [[from,73.399],[75.704,to]])B(a*2.324,.114,(lo+hi)/2-mid,.153,.229,hi-lo,ink);
   for(let x of [1.693,1.774,2.298])B(a*x,.031,0,x>2?.166:.035,.015,len,0x848580);
   B(a*.78,.032,0,.016,.013,len,0xa8aaa6)
  }
  const N=21,step=len/N;
  for(let j=0;j<N;j++){
   const z=-len/2+(j+.5)*step,at=z+mid;
   B(0,3.068,z-step/2,4.883,.226,.222,0x3e4147);
   B(0,2.971,z-step/2,3.757,.059,.258,0xab976e);
   for(let m=-1;m<=2;m++)B(0,.034,z+(m-.5)*step/4,4.519,.012,.018,0xadada9);
   for(let a of [-1,1]){
    const b=a*2.334;
    for(let v of [-1.44,1.44]){
     B(a*2.093,2.906,z+v,.186,.064,.174,0x969696);
     B(a*2.093,2.863,z+v,.113,.038,.111,0xfff6d4)
    }
    R.shade(b,0,z-step/2,.657,.421,.77,.5);
    const door=a===1&&Math.abs(at-74.55)<step/2;
    const wood=at<1||at>62;
    const post=z-step/2;
    if(door){
     for(let v of [-1,1]){
      const u=v<0?post:z+step/2,w=Math.abs(u-(74.55-mid+v*1.136));
      if(w>.02)t.box(b,1.52,u-v*w/2,.184,3.04,w,oak);
      t.box(b,1.29,74.55-mid+v*1.159,.448,2.58,.114,metal)
     }
     t.box(b,2.846,74.55-mid,.276,.608,2.365,ink);
     t.sign('智慧教室',b-.153,2.806,74.55-mid,1.546,.325,'#f0e6cf',-PI/2)
    }else{
     t.box(a*2.412,1.512,z,.183,3.079,step+.016,wood?0x976543:0x34434a);
     for(let v of [-1,1]){
      const u=z+v*step*.249;
      B(a*2.294,1.598,u,.071,2.616,step*.493,wood?(j%2?0xad7955:0xbd865b):0x465b63);
      if(wood){
       for(let k=-2;k<=2;k++)B(a*2.249,1.553,u+k*.501,.028,2.682,.014,0x8d644b)
      }else{
       B(a*2.227,.817,u,.064,.053,step*.502,0x9aa5a4);
       R.part('glass',a*2.222,1.489,u,.033,2.576,step*.494,0x9dbece);
       B(a*2.252,2.305,u,.049,.092,step*.493,0x60788b);
       B(a*2.22,2.585,u,.064,.074,step*.502,0x737d81)
      }
     }
     if(wood&&j%2===0){
      B(a*2.217,1.288,z,.116,2.532,1.337,metal);
      B(a*2.168,1.251,z,.118,2.41,1.218,0x96684d);
      B(a*2.087,1.63,z+.196,.073,1.243,.446,0x435765);
      B(a*2.075,.961,z-.445,.114,.041,.244,0xbbb6a7)
     }else B(a*2.234,1.501,z,.091,2.991,.064,metal)
    }
    B(a*2.154,1.452,post,.386,2.922,.295,wood?0x73513c:0x343c46);
    B(a*1.948,1.489,post,.027,2.873,.19,wood?0xb78b60:0x666a68)
   }
  }
  R.finish()
 }

 // A teaching room at the south end, based on the published Building 1
 // fit-out series. Both screens are left idle.
 function teachingRoom(s){
  const t=setAxis(s,-77.64,74.55,PI/2);t.base=floor;
  const R=new RoomKit(t,'教一 · 智慧教室',36),line=0xb6b7b4,trim=0x5c6264;
  const F=(x,y,z,w,h,d,c)=>R.part(c===0xfffef3?'lamp':c===0xc3945f||c===0xc79e6b?'wood':'stone',x,y,z,w,h,d,c);
  R.part('floor',-.209,.029,-.16,11.854,.013,12.529,0xd8d5cc);
  R.box(-.209,3.083,-.16,11.854,.05,12.529,0xf4f4f2);
  R.box(-.207,1.518,-6.095,11.85,3.087,.068,0xf4f3ee);
  R.box(-6.047,1.536,0,.071,3.031,12.298,ivory);
  R.box(5.368,1.536,-.088,.064,3.063,12.384,0xe4dacb);
  deckSlab(t,0,-.15,12.149,12.754,.006,.452,0xc9c7bf);
  t.box(0,3.25,-.11,12.534,.293,12.566,0xf1eee7);
  t.box(0,1.531,-6.234,12.19,3.238,.251,ivory);
  t.box(5.499,1.566,-.014,.233,3.261,12.644,0xe1d8cc);
  t.box(-6.166,1.592,-.091,.201,3.2,12.341,ivory);
  F(0,.132,-6.076,11.946,.221,.093,0x695443);
  F(5.359,.117,-.153,.082,.203,12.267,0x675344);
  for(let i=-7;i<=6;i++){
   F(.79*i,.035,-.068,.013,.016,12.409,0xc3c2bc);
   F(-.206,.035,.789*i,11.646,.016,.014,0xc3c2bc)
  }
  for(let i=0;i<=24;i++)F(5.342,1.618,.488*i-5.945,.079,2.829,.014,0xbeb4a6);
  // Framed glazing and low spandrel. The exterior retains the established
  // elevation trim so the window rhythm continues to the next bay.
  for(let k=-1;k<=1;k++){
   const z=k*3.821;
   F(-6.041,1.853,z,.136,2.243,3.629,0x475965);
   for(let m=-1;m<=1;m++){
    R.lamp(-5.947,1.842,z+m*1.161,.065,1.978,1.098,m===1?0xb5c5c9:0xc6d9df);
    F(-5.885,1.819,z+m*1.161+.574,.141,2.097,.065,metal)
   }
   F(-5.879,2.439,z,.153,.072,3.481,trim);
   F(-5.864,.796,z,.319,.105,3.573,cream);
   F(-5.87,2.966,z,.258,.153,3.833,0xf4f2e6);
   F(-5.937,1.516,z-1.894,.445,3.108,.285,cream)
  }
  for(let a of [-1,1]){
   F(a*1.668,1.743,-6.022,3.164,1.799,.19,0x343e42);
   F(a*1.668,1.756,-5.904,3.047,1.689,.079,0x1c3037);
   F(a*1.668,.844,-5.901,3.26,.078,.203,metal);
   F(a*1.668,2.658,-5.991,3.238,.058,.198,line)
  }
  F(0,2.801,-5.976,7.433,.046,.111,trim);
  F(0,2.894,-5.862,7.104,.071,.184,cream);
  R.shade(0,0,-4.68,1.42,1.05,.58,.437);
  // Lectern with a readout, microphone and cable column.
  t.box(-.06,.467,-4.708,1.274,.928,.662,0xa79d87);
  F(-.06,.988,-4.708,1.381,.096,.776,ivory);
  F(-.06,.486,-4.334,1.013,.681,.067,0xcac6bc);
  F(.138,1.139,-4.49,.473,.238,.077,0x384045);
  brace(t,[-.509,1.051,-4.51],[-.482,1.327,-4.669],.016,metal,5);
  // Light troughs, a recessed air grille and suspended teaching sign.
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const x=3.638*i,z=3.508*j;
   if(i===0){
    F(x,3.066,z,.984,.121,.989,0xcacac4);
    F(x,2.997,z,.844,.043,.844,0x828785);
    F(x,2.974,z,.617,.062,.629,0xd3d1c9);
    for(let a of [-1,1])F(x+.371*a,2.976,z,.032,.063,.778,0x5e6565)
   }else{
    F(x,2.971,z,.541,.09,1.953,0xbabbb5);
    F(x,2.903,z,.469,.055,1.892,0xfffef3);
    for(let a of [-1,1])F(x,3.052,z+a*.776,.038,.152,.052,metal)
   }
  }
  F(0,2.724,-4.476,1.082,.333,.273,0x343b3c);
  t.sign('教 一   4 F',0,2.718,-4.334,.863,.206,'#9ee2c5');
  for(let i of [-1,1])F(i*.417,3.002,-4.476,.031,.322,.056,metal);
  // Three pairs per row. Keep two long aisles and a free landing
  // inside the back door, with real contact volumes at seated height.
  for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
   const x=i*3.26-.35,z=j*1.787-2.392;
   recordPrism(t,[[x-1.056,z-.346],[x+1.056,z-.346],[x+1.056,z+.958],[x-1.056,z+.958]],.046,.751);
   R.shade(x,0,z,1.99,1.054,.54,.411);
   F(x,.756,z,2.13,.063,.693,0xe9e4d5);
   F(x,.709,z,2.118,.052,.679,0x92938b);
   F(x,.501,z-.222,1.828,.312,.069,0xb1b4b1);
   F(x,.598,z-.041,1.982,.043,.493,0xb8b9b4);
   for(let a of [-1,1]){
    F(x+a*.937,.399,z,.065,.705,.083,trim);
    F(x+a*.937,.066,z,.085,.072,.559,metal);
    const u=x+a*.53,v=z+.634;
    R.shade(u,0,v,.477,.464,.51,.283);
    R.action(u,0,v,1.514,'入座听课',()=>Venues.sit(R.v(u,1.252,v),R.site.angle),.24);
    const color=j%3===0?0xc3945f:0xc79e6b;
    F(u,.459,v,.486,.066,.426,color);
    F(u,.747,v+.213,.511,.273,.056,color);
    F(u,.819,v+.245,.114,.029,.019,0x544536);
    for(let k of [-1,1]){
     F(u+k*.198,.08,v,.036,.044,.451,metal);
     F(u+k*.198,.259,v-.177,.034,.407,.043,metal);
     F(u+k*.198,.412,v+.18,.034,.693,.042,metal)
    }
   }
  }
  for(let a of [-1,1]){
   F(a*3.252,1.49,6.142,4.144,3.227,.136,0xeeeae0);
   F(a*1.126,1.292,6.213,.113,2.587,.682,0x626968)
  }
  F(0,2.858,6.224,2.264,.672,.287,cream);
  t.sign('星空走廊',0,2.739,6.069,1.184,.281,'#34505a',PI);
  R.finish()
 }
 function link(t,bx,h,d,i){
  if(i===1||i===3){
   t.block(0,0,12.59,d,-2.7,2.716,0,0xa5a599,cream);
   cut(t,bx,0,12.59,d,h+.08,5,i,true)
  }else t.block(0,0,12.59,d,-2.7,h+2.78,5,0xe1ddd3,0xb3b7ba,4);
  const F=fine(t);
  for(let a of [-1,1]){
   const X=6.403*a;
   for(let j=0;j<=5;j++){
    const y=h*j/5;
    F(X,y+.116,0,.415,.514,d+.146,cream);
    F(X,y-.17,0,.439,.094,d+.23,0x8e908e)
   }
   for(let j=-1;j<=1;j++)F(X,h/2,j*d*.342,.328,h,.428,cream)
  }
  const hi=h+.318;
  F(0,hi,0,12.944,.337,d+.474,0xd0d0c7);
  for(let a of [-1,1])F(a*6.258,hi+.336,0,.278,.641,d+.294,ivory);
  for(let j=-2;j<=2;j++){
   const z=j*d*.172;
   F(2.302,hi+.671,z,4.292,1.028,2.98,0x9c9d96);
   for(let a of [-1,1])F(2.313+a*.993,hi+1.216,z,1.732,.103,2.461,0x6e7979)
  }
 }
 return {link,surface,build(s){passage(s);teachingRoom(s)}}
})();
