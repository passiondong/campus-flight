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
 lectureElevation(t,w,d,h,n,-sign);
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
  // Windows around the attic turn the corner below the dark hip tiles.
  for(let q of [-1,1]){
   const W=(width-8.11)*.5,X=q*(width-W)*.5;
   f.block(X,.758,W,.32,attic+.35,dy-.807,1,0xbbc7d3,slate,2);
   for(let l=-1;l<=1;l++)ledge(X+l*W*.336,h-dy*.51,1.004,.131,dy-.24,.272,rail)
  }
  for(const [y,H,z,W,D,col] of [[attic+.273,.33,.847,d+.417,.701,cap],[attic+.051,.19,.87,d+.438,.892,0xb6b1a6],
   [h-.544,.174,.861,d+.654,1.267,rail],[h-.248,.494,.878,d+1.398,1.383,cream],[h+.093,.194,.886,d+1.775,1.53,pale]])
   ledge(0,y,z,W,H,D,col);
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
  col.block(0,0,12.59,end-start+.55,-2.7,h+2.78,n,0xe1ddd3,0xb3b7ba,4);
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
  t.block(-.11,13.11,59.91,9.12,-2.61,16.34,3,0xe1ded3,0xc0bfb7,4);
  for(let j=-5;j<=5;j++)t.box(j*5.41,6.48,17.76,.87,14.07,.74,cream);
  greyHip(setAxis(t,0,13.19),60.17,8.95,13.8,2.94,4.18);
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
function lectureElevation(t,w,d,h,n,side){
 const ivory=0xe5e0d5,pale=0xece8db,cream=0xd3cdbd,rail=0x777770,sill=0xb2aea4;
 const trim=(x,y,z,W,H,D,c)=>{const [a,b,f]=t.v(x,y,z);t.f.box(a,b,f,W,H,D,c,-t.angle)};
 const dy=h/n,attic=h-dy,span=w-21.4,bay=span/10;
 t.block(0,0,w,d,-2.78,2.81,0,0xbdb5a8,null);
 t.block(0,0,w,d,.017,h-.017,n,0xe5e6df,0xa4aba9,2);
 for(let face of [-1,1]){
  const z=face*(d/2+.233),wall=(x,y,W,H,c=ivory,D=.566,dz=0)=>trim(x,y,z+face*dz,W,H,D,c);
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
