'use strict';
// UTR. A low common podium follows the map, with much slimmer residential
// slabs above. The two west elevations have different window patterns.
function utrWing(s,north){
 const ivory=0xf5f3ed,stone=0xd1d0c9,shadow=0x666e75,deep=0x364351,thin=0xb8c1c2;
 const original=outline(s),height0=s.b.h;
 const x=north?-1.57:1.13,z=north?-2.09:1.632;
 const post=setAxis(s,x,z,PI/2),w=north?21.86:23.42,d=north?41.7:38.6;
 const n=s.b.l-3,deck=9.2,H=height0-.43,dy=(H-deck)/n;
 const low=Math.min(...s.b.p[0].map(p=>height(...p)-s.base))-.72;
 s.mass(original,low,deck-low,3,0xd6e2e3,0xc3c6c3,2);
 s.belt(original,original,deck-.713,deck,ivory);
 for(let i=0;i<original.length;i++){
  const [a,b]=original[i],[c,f]=original[(i+1)%original.length],L=Math.hypot(a-c,b-f);
  if(L<3)continue;
  const m=Math.round(L/4.632);
  for(let j=0;j<m;j++){
   const X=lerp(a,c,j/m),Z=lerp(b,f,j/m);
   s.box(X,(deck+low)/2,Z,.393,deck-low+.161,.54,ivory,Math.atan2(f-b,c-a))
  }
 }
 post.block(0,0,w,d,deck,H-deck,n,0xced9db,0xa8b2b1,2);
 const plate=(x,y,z,W,H,D,c)=>{const [a,b,v]=post.v(x,y,z);post.f.box(a,b,v,W,H,D,c,-post.angle)};
 for(let q of [-1,1]){
  const Y=(H+deck)/2,h=H-deck;
  for(let r of [-1,1]){
   plate(q*(w/2-.811),Y,r*(d/2+.282),2.1,h,.961,ivory);
   plate(r*(w/2+.24),Y,q*(d/2-3.58),.72,h,7.38,ivory)
  }
  const Z=q*d/2;
  if(north){
   for(let j of [-1,1]){
    plate(j*(w/4+1.138),Y,Z+q*.352,w/2-3.144,h,.931,ivory);
    plate(j*2.592,Y,Z+q*.46,.282,h,.94,stone)
   }
   plate(0,Y,Z+q*.34,.39,h,.841,ivory);
   for(let i=0;i<n;i++){
    const y=deck+i*dy;
    plate(0,y+.521,Z+q*.309,5.63,1.029,.782,stone);
    plate(0,y+1.053,Z+q*.481,5.831,.124,.742,ivory)
   }
  }else{
   plate(-w*.198,Y,Z+q*.342,3.947,h,.971,ivory);
   for(let i=0;i<n;i++){
    const y=deck+i*dy;
    plate(3.218,y+.09,Z+q*.582,14.625,.294,1.56,stone);
    plate(3.253,y+1.125,Z+q*1.324,14.699,.105,.122,thin);
    plate(-w*.328,y+.392,Z+q*.29,5.762,.789,.863,ivory)
   }
   for(let j=0;j<6;j++)plate(-2.223+j*2.293,Y,Z+q*1.276,.104,h,.133,thin)
  }
  for(let i=0;i<=n;i++){
   const y=deck+i*dy;
   plate((w*.5+.451)*q,y+.194,.084,1.32,.44,d-8.725,stone);
   plate((w*.5+.764)*q,y+.606,.084,.539,.446,d-9.433,0xe1e0d5)
  }
  for(let i=-3;i<=3;i++)plate((w*.5+.682)*q,Y,i*4.042,.966,h,i%3?.25:.789,ivory);
  plate(0,H-.407,Z+q*.378,w+.69,1.108,1.276,ivory);
  plate(q*w*.5,Y,1.681,1.748,h,2.013,0xb9c2c5)
 }
 post.box(0,H+.244,0,w+2.18,1.056,d+2.42,ivory);
 post.box(0,H+.927,0,w+2.31,.34,d+2.652,shadow);
 post.box(0,H+1.134,0,w+.226,.18,d+.219,0xb9c0bd);
 post.box(.535,H+2.568,-5.31,w*.71,3.074,d*.421,stone);
 for(let j=0;j<4;j++)roofUnit(post,-4.65+j*3.125,8.63,H+1.306);
 if(!north){
  post.box(-w*.27,H-1.274,d/2+.862,w*.41,2.806,.33,0xf3f0e9);
  post.sign('NUS',-w*.27,H-1.313,d/2+1.062,w*.216,1.835,'#202e49')
 }
 const entry=setAxis(post,-3.92,north?28.27:26.212);
 const y=height(...entry.pt(0,1))-entry.base;
 lobby(entry,0,.468,y+.065,5.976,3,thin,0x496371,3.294);
 entry.box(0,y+3.712,1.51,9.107,.761,4.131,ivory);
 entry.box(0,y+4.127,3.554,8.993,1.074,.172,0x505159);
 entry.sign(north?'North Tower':'South Tower',0,y+4.187,3.669,6.373,.947,'#fffcf3');
 for(let q of [-1,1])entry.post(q*3.972,y+1.529,2.897,.224,3.951,stone)
}

// Residential colleges along College Avenue West. Use surveyed outlines
// for all return walls. Projecting window hoods merge into the forms tile.
const westProfiles=[
 [732229040,0,[-1.7,1.56,8.71,-14.08]],
 [732229041,.008,[-10.18,.37,2.87,-13.72]],
 [732229048,.155,[-2.25,16.53,7.71,-.42]],
 [732229053,.125,[-1.38,13.03,8.08,-4.92]],
 [732229054,.125,[.64,9.46,13.94,-1.02]]
];
function collegeWest(s,i){
 const p=outline(s),b=s.b,l=b.l;
 const H=l*3.21+2.4;
 b.y+=H-b.h;b.h=H;
 b.sourceLabel='宿舍群按各层 3.21 米和屋顶构架估算';b.sourceUrl='https://legacy.yale-nus.edu.sg/stories/residential-colleges';
 const base=Math.min(...b.p[0].map(q=>height(...q)-s.base))-.729;
 const cream=0xfffaf0,plaster=0xf1e9dc,warm=0xc7b6a2,bronze=0x8d6553,shade=0x474d51;
 const deck=7.73,cap=H-1.89,N=l-2;
 const plate=(x,y,z,w,h,d,color,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,color,-s.angle-a);
 s.mass(p,base,deck-base,2,0xd7d8d6,0xcfcdca,0);
 s.mass(p,deck,cap-deck,N,cream,0xababa7,10);
 s.belt(p,p,deck-.63,deck+.07,plaster);
 const [x,z,X,Z]=westProfiles[i][2],w=X-x,d=z-Z,ax=(x+X)*.5,az=(z+Z)*.5;
 s.block(ax,az,w-.76,d-.76,cap,2.78,0,0xa39887,0xb5aa9b);
 s.block(ax,az,w*.715,d*.687,cap+2.78,1.11,0,warm,0xafa390);
 const rise=(cap-deck)/N;
 for(let j=0;j<p.length;j++){
  const [u,v]=p[j],[end,finish]=p[(j+1)%p.length],L=Math.hypot(end-u,finish-v);
  const a=Math.atan2(finish-v,end-u),dx=Math.cos(a),dz=Math.sin(a);
  // Rings in this set run clockwise in the x,z plane.
  const strip=(n,y,off,w,h,d,c)=>plate(u+n*dx-dz*off,y,v+n*dz+dx*off,w,h,d,c,a);
  const cols=Math.max(1,Math.round(L/3.6));
  strip(.073,(deck+cap)*.5,.041,.738,cap-deck+.65,.546,plaster);
  if(L<4.4)continue;
  const step=L/cols;
  for(let k=0;k<cols;k++){
   const u=step*(k+.5);
   strip(k*step,(base+deck)*.5,.192,.49,deck-base+.12,.583,plaster);
   if(k>0&&k%2===0)strip(k*step,(deck+cap)*.5,.139,.174,cap-deck,.391,plaster);
   for(let t=0;t<N;t++){
    const h=deck+(t+.884)*rise;
    strip(u,h,.347,.676*step,.094,.813,((k+j+i)%5<3)?shade:bronze)
   }
  }
  strip(L*.5,deck-.13,.142,L+.43,.43,.727,plaster);
  strip(L*.5,cap-.54,.132,L+.121,.142,.722,warm);
  if(N>15&&L>6){
   // Ochre service strip, stopping below the pale crown.
   strip(.38,deck+rise*N*.442,.32,.89,rise*N*.886,.34,bronze)
  }
 }
 for(const j of [-1,1]){
  for(let t=0;t<=3;t++)plate(ax+j*(w*.5-.039),cap+1.698,lerp(Z,z,t/3),.561,4.228,.487,cream);
  for(let t=1;t<=2;t++)plate(lerp(x,X,t/3),cap+1.698,az+j*d*.5,.486,4.228,.561,cream);
  plate(ax+j*w*.5,cap+.143,az,.634,.63,d+.47,plaster);
  plate(ax,cap+.143,az+j*d*.5,w+.42,.63,.596,plaster)
 }
}
