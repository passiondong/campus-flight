'use strict';
const xSand=0xe0bb93,xBurnt=0xc88860,xLime=0xf2e3ca,xTin=0x97a4a6,xSlate=0x3e555e;
function bridgeBay(s,x,z1,z2,w,h=20.76,low=7.16){
 const z=(z1+z2)/2,d=z2-z1,n=Math.max(1,Math.round((h-low)/4.26));
 s.block(x,z,w,d,low,h-low,n,0xc4d2d6,0x82a4b4,2);
 s.box(x,low-.04,z,w+.61,.21,d+.14,0xd2d5cd);
 for(let j of [-1,1]){
  for(let i=0;i<=n;i++)s.box(x+j*(w*.5+.16),lerp(low,h,i/n),z,.61,.28,d+.13,xTin);
  for(let k=z1+.32;k<z2;k+=3.65)s.box(x+j*(w*.5+.12),(h+low)*.5,k,.35,h-low,.28,iron)
 }
 for(let i=z1;i<z2;i+=2.88)s.box(x,h+.17,i,w+.71,.33,.11,pearl)
}
function stairScreens(s,x,z,w=10,h=19.26,dir=-1){
 s.block(x,z,w,5.46,.14,h,4,0x99a8ad,0x748183,2);
 for(let i=0,n=Math.round(h/.99);i<=n;i++){
  let y=.48+i*h/n;
  s.box(x,y,z+2.99*dir,w+.93,.24,1.38,xTin);
  for(let j of [-1,1])s.box(x+j*w/2,y,z,.88,.24,6.15,xTin)
 }
 for(let j of [-1,1])s.box(x+j*(w/2-.26),h*.5,z+2.83*dir,.16,h,.2,xSlate)
}
function lectureWing(s,w,letter){
 const d=29.1,h=21.86,side=letter==='F'?1:-1;
 s.block(0,0,w,d,-1.51,h+1.51,5,xSand,0xc7bdac,0);
 s.block(0,0,w+.39,6.64,-1.49,25.1,6,0x9baeb4,0xbacace,2);
 // Recessed classroom bays. The two long fronts have projecting sunshades.
 for(let f of [-1,1]){
  let z=f*14.71,n=Math.round(w/8.5);
  for(let j=0;j<=n;j++){
   let x=-w*.5+w*j/n;
   s.box(x,10.74,z,j%2?.73:1.15,22.5,.66,0xe3b98e)
  }
  for(let i=0;i<5;i++){
   const y=h*(i+1)/5;
   s.box(0,y-.31,z,w+.61,1.1,.78,xSand);
   if(i<4)s.box(0,y-.85,z,w,.095,.91,0xb1866e)
  }
  for(let j of [-1,1]){
   s.box(j*(w/2-2.21),h/2,z,4.43,h,.69,xSand);
   s.box(j*w/2,h*.51,f*9.01,.61,h,11.67,xSand);
   s.box(j*w/2,h*.5,f*3.32,.73,h,.34,xSlate)
  }
  s.box(f*(w/2+.4),3.92,0,3.19,.28,9.51,iron);
  s.sign(letter,2.75*f+f*(w*.5-2.3),18.36,-11.31*f,2.71,3.17,'#704831',f*PI/2);
  for(let j=-4;j<=4;j++)s.box(f*(w*.5+.43),11.96,j*.71,.14,23,.18,xSlate);
  s.box(0,h+.27,f*14.59,w,.67,.35,xLime)
 }
 // Metal stair tower with exterior landings. The double row of
 // projecting fins is distinct from the small inset classroom bays.
 const {box,panel}=ShaanxiDetail.detail(s);
 for(let f of [-1,1]){
  for(let i=1;i<=5;i++){
   const y=4.441*i;
   box(f*(w*.5+.478),y,0,.354,.209,6.975,0x92a2a4);
   for(let k of [-1,1])box(f*(w*.5+.541),y+.27*k,0,.157,.095,6.986,xSlate)
  }
  for(let k=1;k<24;k++)panel(f*(w*.5+.521),.114+k*.953,0,6.92,.081,0x4d6265,-f*PI/2);
  for(let k of [-1,1]){
   box(f*(w*.5+.33),11.494,k*3.512,.543,23.037,.356,0x435760);
   box(f*(w*.5+.53),11.463,k*3.572,.244,23.124,.156,0x94a5a5)
  }
 }
 // Pale sills and low aluminium guards reveal the recess depth from
 // either end of the avenue. Batch flat rails in the static facade.
 for(let i=0;i<4;i++){
  const y=i*4.372+1.675;
  for(let f of [-1,1]){
   for(let k of [0,.315,.616])panel(0,y+k,f*15.209,w-9.11,.058,k===.616?0x978979:0xbba792,f<0?PI:0);
   box(0,y-.164,f*15.107,w-8.916,.114,.439,0xc19975)
  }
 }
 for(let u of [-1,0,1]){
  const x=u*w*.284;
  box(x,19.374,-15.847,11.15,.361,7.426,0x788b8e);
  for(let f of [-1,1]){
   const t=x+f*5.016;
   box(t,9.737,-18.691,.341,19.416,.323,0x566465);
   box(t,9.762,-19.494,.136,19.365,.131,0xb4bdbb)
  }
 }
 for(let j of [-1,0,1])stairScreens(s,j*w*.284,-15.76,9.84,18.8);
 for(let j of [-1,1]){
  s.box(0,23.73,j*3.32,w+.78,.33,.64,xSlate);
  s.box(0,22.42,j*3.48,w,.11,.25,iron);
  for(let i=0;i<5;i++){
   let x=(i-2)*w*.2;
   s.box(x,22.51,j*6.25,4.36,1.47,3.57,0xd5d0c3);
   s.post(x,23.25,j*6.25,1.16,.22,iron)
  }
 }
 for(let i=-w/2;i<w/2;i+=3.65)s.box(i,23.87,0,.092,.23,6.29,pearl);
 const x=letter==='A'?32:letter==='F'?-17:-14;
 s.box(x,4.21,16.35,14.6,.58,4.93,xTin);
 lobby(s,x,14.86,0,10.9,4,xLime,xSlate,3.95);
 s.sign(letter+' 楼',x,5.42,15.19,5.47,1.76,'#6f4530');
 if(letter==='A'){
  // A short paved approach carries the inner loop road into the recess
  // under the bridge. Follow the local grade, keeping the asphalt clear.
  const floor=(u,v)=>s.v(u,height(...s.pt(u,v))-s.base+.063,v);
  for(let j=0;j<13;j++)for(let i=-5;i<5;i++){
   const v=15.12+1.186*j,u=x+i*1.08;
   s.tops.quad(floor(u,v),floor(u,v+1.186),floor(u+1.081,v+1.186),floor(u+1.081,v),i===-5||i===4?0x978e80:(i+j)%3?0xd6cbb9:0xcec4b6,1,1,s.i)
  }
  box(x,4.403,18.878,14.72,.137,.224,0xe5decf);
  box(x,3.95,18.878,14.715,.124,.213,0x746c5c);
  for(let i of [-1,1]){
   const u=x+i*5.034;
   box(u,1.791,18.237,.451,4.423,.489,0xacaead);
   box(u,.314,18.237,.554,.89,.581,0x746f69);
   for(let t=0;t<5;t++)box(x+i*(.476+t*.994),3.879,17.668,.481,.039,.232,0xfff6d2)
  }
  box(x,4.565,18.753,5.812,1.287,.319,0x635647);
  s.sign('教学楼  A  楼',x,4.573,18.926,4.852,1.094,'#fff7dd')
 }
 bridgeBay(s,x,14.1,letter==='A'?47:letter==='F'?47:44,7.45);
 if(letter==='C')bridgeBay(s,65.6,14.1,47,6.46);
 if(letter==='F')bridgeBay(s,49.6,14.1,46.4,6.48)
}
function bWing(s){
 // The hall row is lifted above the pavement, separated by two courts.
 const wall=0xd6ac88,frame=0xd6d6d1,low=-1.91;
 s.block(-.92,6.18,301.26,18.99,low,22.8,5,wall,0xbab3a0);
 for(let j of [-1,1]){
  const z=6.18+j*9.67;
  for(let i=0;i<=5;i++){
   s.box(-.91,i*4.23,z,301.41,.73,1.01,xSand);
   if(i)s.box(-.91,i*4.23-.45,z,301.75,.16,1.19,0xc09d84)
  }
  for(let x=-151.12;x<=150;x+=8.36)s.box(x,10.31,z,.78,21.33,.82,0xd4b296);
  s.box(-.91,21.42,z,301.61,.58,.56,xLime);
  s.block(j*149.77,5.85,3.74,8.81,low,25.46,6,0xa3bac1,xTin,2)
 }
 s.block(-.93,4.42,296.71,5.08,20.88,2.61,1,0xacc0c6,0xbecacc,2);
 for(let i=-146;i<147;i+=4.17)s.box(i,23.54,4.42,.21,.18,5.27,xLime);
 for(let i=0;i<8;i++){
  let x=-133.8+i*38.33;
  s.block(x,9.54,8.34,12.27,-1.11,24.16,5,0xabc4cc,0x7e8d93,2);
  s.box(x,23.34,9.54,9.36,.52,13,xLime);
  for(let r of [-1,1]){
   s.box(x+r*4.1,11.28,16.08,.62,23,.74,wall);
   let u=x+r*6.97;
   s.box(u,21.83,10.61,4.27,1.81,3.84,0xdddacb);
   s.post(u,22.68,10.64,1.51,.29,0x616868)
  }
 }
 let x1=-57.34,interval=26.61;
 for(let j=0;j<5;j++){
  const x=x1+10.72+interval*j;
  s.block(x,-13.86,21.48,21.26,5.07,14.21,2,0xe4e8e7,0xa4a29e,2);
  for(let f of [-1,1]){
   const u=x+f*10.61;
   s.box(u,12.21,-13.8,.68,14.7,21.74,frame);
   s.box(u-.12*f,1.34,-23.41,.88,7.64,1.07,frame);
   s.box(u-.12*f,1.34,-6.6,.88,7.64,1.07,frame);
   if(j>0&&f<0)bridgeBay(s,u-2.73,-20.1,-5.93,5.46,17.59,6.87)
  }
  s.box(x,5.03,-13.95,21.98,.61,21.91,frame);
  for(let y of [5.74,12.24,19.3])s.box(x,y,-24.8,22.2,1.36,.93,frame);
  // B block. Each paired teaching room has a deep outer frame, a
  // recessed projecting window grid, and a sheltered passage below.
  const {box,panel}=ShaanxiDetail.detail(s);
  for(const y of [8.911,15.783]){
   for(let k=0;k<=7;k++){
    const u=x+(k-3.5)*2.684;
    box(u,y,-24.657,.139,5.313,.279,0x334147);
    if(k>0&&k<7)panel(u+.068,y,-24.825,.068,5.083,0x6d777c)
   }
   for(let h of [-1.16,.323,1.484])box(x,y+h,-24.704,19.787,.148,.288,0x354247);
   for(let m of [-1,1]){
    const u=x+m*4.017;
    box(u,y-.14,-24.86,5.13,.111,.59,0x758080);
    box(u+m*2.456,y+.23,-24.894,.085,.921,.216,0x262e2e);
    box(u-m*2.456,y+.23,-24.894,.085,.921,.216,0x262e2e);
    panel(u,y+.27,-24.95,4.72,.364,0x52717a)
   }
  }
  for(let u of [-1,1]){
   box(x+u*10.228,12.391,-24.696,1.103,14.829,1.376,0xdbdad4);
   box(x+u*9.613,12.292,-24.734,.154,13.11,.778,0x797b7b)
  }
  for(let y of [5.752,12.222,19.112]){
   box(x,y-.594,-24.993,20.425,.23,.887,0xa2a7a4);
   for(let k=-4;k<=4;k++)panel(x+k*2.259,y,-25.293,.031,1.258,0x868a87)
  }
  for(let k=-2;k<=2;k++){
   box(x+k*4.224,4.647,-14.66,.179,.235,19.812,0x848982);
   for(let z of [-18.4,-10.1])box(x+k*4.224,4.625,z,1.737,.089,.374,0xefe6c5)
  }
  for(let z of [-20.66,-13.83,-6.563])box(x,4.56,z,21.07,.296,.621,0x969594);
  if(j<4){
   // The grey spandrel breaks up the bridges between each of the halls.
   const u=x+interval*.5;
   for(let i=0;i<=9;i++)box(u,7.128+i*1.172,-20.244,4.918,.223,.23,0xadb2b2);
   box(u,16.788,-20.233,4.92,1.638,.607,0xcac8c3)
  }
  for(let z of [-19.5,-13.61,-7.22])s.box(x,19.61,z,21.2,.15,.13,0x727879);
  for(let u of [-5.4,0,5.4])s.box(x+u,19.61,-13.92,.15,.15,20.94,0x7a7b79)
 }
 for(let x of [-100.6,2.43,105.02]){
  lobby(s,x,15.94,0,11.6,4,stone,xSlate,3.88);
  s.box(x,4.25,17.15,15.94,.53,4.51,xTin);
  s.sign('B 楼',x,5.89,16.31,5.28,1.81,'#723d26')
 }
}

