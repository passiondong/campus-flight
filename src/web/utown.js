'use strict';
function createTower(s){
 const ps=s.b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
 const white=0xf0f0e9,steel=0xb2c2c6,slate=0x476572;
 // The mapped outline includes the low podium and its curved edge.
 s.mass(ps,-5,17.35,3,0xe2eff3,0xadb9b7,2);
 CreatePlaza.podium(s);
 s.belt(ps,ps,11.6,12.8,white);
 s.block(-9,-5,65,27,12.32,53.3,13,0xfafbfc,0xa1aba8,2);
 s.block(3,11.4,38.8,12,12.32,37,9,0xdfedee,0xa4aeaa,2);
 s.block(-37,1,11.6,22,12.32,53.3,12,0xe0eaf2,0xafb8b6,2);
 for(let j=0;j<14;j++){
  let y=12.3+j*4.1;
  for(let a of [-1,1]){
   s.box(-9,y,-5+a*13.31,65.6,.79,.58,0xc8d4d2);
   s.box(-9,y-.49,-5+a*13.69,65.5,.123,1.29,slate)
  }
  if(j<=9){
   s.box(3,y,17.56,39,.72,.43,0xc6d5d2);s.box(3,y-.49,17.97,39,.14,1.34,slate);
   s.box(22.94,y,11,1.56,.145,14,slate)
  }
 }
 for(let j=0;j<17;j++){
  let x=-41+j*4;
  s.box(x,38.9,-18.84,.34,53.55,.55,steel);
  if(j<6||j>15)s.box(x,38.9,8.95,.38,53.55,.57,steel)
 }
 s.box(-25.4,39,9.3,6.5,52,.7,0x477057);
 for(let j=0;j<10;j++)s.box(-28+j*.58,39,9.61,.41,52,.44,[0x54864b,0x6c8e51,0x46714b][j%3]);
 s.box(-13.9,66.55,-4,47.7,2.2,21,0x8f9c9b);
 for(let x of [-34,-17,0])solarRoof(s,x,-5,67.77,15.6,15.56,11,8);
 // The four triple-height loggias face the plaza. Keep a clear opening
 // between the pale columns instead of a solid wall across the trees.
 for(let j=0;j<=4;j++){
  const y=13.1+j*12.6;
  s.box(29,y,-.9,12.8,.56,22.6,white);
  if(j===4)break;
  for(let x of [24,33.8])for(let z of [-9.34,7.49])s.post(x,y+6.3,z,.378,12.6,white);
  for(let h of [.19,1.175])s.box(35.226,y+.28+h,-.9,.094,.086,22.361,steel);
  for(let i=-4;i<=4;i++)s.box(35.211,y+.907,-.9+i*2.69,.066,1.154,.066,slate);
  for(let z of [-5.7,-.94,3.816]){
   s.box(29.5,y+.57,z,3.36,.64,2.688,0x919f8e);
   s.post(29.5,y+1.885,z,.112,2.137,0x6c5c43)
  }
 }
 // A narrow screened core rises beside the gardens. Keep the slats
 // independent of the glass so the return remains legible at an angle.
 s.block(25.13,-15.49,4.54,6.18,12.342,53.189,13,0xbac9cc,slate,2);
 for(let i=0;i<65;i++)s.box(27.614,12.834+i*.812,-15.49,.656,.127,6.55,0x54616a);
 for(let z of [-18.655,-12.325])s.box(27.711,39.003,z,.278,53.29,.177,slate);
 for(let j=0;j<7;j++)s.box(21.3+j*2.7,65.2,-.5,.27,.55,25.7,white);
 for(let j=0;j<10;j++)s.box(29.45,65.5,-12.7+j*2.7,16.6,.28,.25,white);
 // Tilt the upper frame out over the roof plant and tie it back to the
 // main roof. The longer spars remain visible against the sky.
 for(let i=0;i<14;i++){
  const x=-31.414+i*4.963;
  if(x>23.5){
   s.box(x,64.515,-11.477,.31,1.971,.31,white);
   s.box(x,65.274,-14.96,.344,.39,7.51,white)
  }
  brace(s,[x,65.441,-18.461],[x,73.392,-21.378],.212,white);
  brace(s,[x,73.26,-21.331],[x,73.26,-11.477],.179,white);
  if(i%3===0||i===13)brace(s,[x,65.521,-11.477],[x,73.26,-11.477],.184,white)
 }
 for(let i=0;i<=3;i++)s.box(.846,65.68+i*2.556,-18.544-i*.935,64.94,.298,.345,white);
 s.box(.846,73.26,-11.477,64.94,.274,.345,white);
 s.box(-16.523,32.62,11.9,1.36,41.03,13.362,white);
 for(let i=0;i<17;i++)s.box(-15.632+i*2.381,31.343,17.721,.08,37.09,.131,slate);
 s.box(2.2,48.19,18.65,25.2,2.78,.48,0xcbcfca);s.sign('C R E A T E',2.2,48.23,18.95,19,3.1,'#a13936');
 for(let j=0;j<12;j++)s.box(-38+j*5.74,4.3,-22.75,.61,16.15,.61,white)
}
function gardenTerraces(s,step){
 let ps=s.b.p[0].map(([x,z])=>[x-s.x,z-s.z]);
 const white=0xe8e7df,roof=0x7d9e55,h=s.b.h;
 const scale=(ring,k,dx=0,dz=0)=>ring.map(([x,z])=>[x*k+dx,z*k+dz]);
 let base=scale(ps,.967);
 // Long white edges frame recessed glass floors and a planted upper terrace.
 s.mass(base,-6,h+5.9,s.b.l,0xf1f9f7,roof,2);
 for(let level=1;level<=s.b.l;level++){
  let y=h*level/s.b.l,edge=scale(ps,1-(level%2)*.007);
  s.belt(base,edge,y-.61,y-.61,0x9eafa9);
  s.belt(edge,edge,y-.61,y+.15,white);
  s.belt(base,edge,y+.15,y+.15,level===s.b.l?0xd7d4c8:0xd7dcd1);
  if(level<s.b.l)s.belt(edge,edge,y+.13,y+.39,0xb1c5bf)
 }
 const top=scale(ps,.92);
 s.cap(top,h+.17,step?0x8ca15d:0x76994d);
 s.belt(scale(ps,.967),top,h+.16,h+.17,0xc0bda7);
 for(let i=0;i<ps.length;i++){
  let p=ps[i],q=ps[(i+1)%ps.length],a=s.pt(...p),b=s.pt(...q);
  const L=Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(L<2)continue;
  if(!step||Math.min(p[1],q[1])>-40||Math.max(p[0],q[0])< -21)s.f.bar(a,b,s.base+h+.49,.28,.29,white);
  const n=Math.max(1,Math.ceil(L/7.8));
  for(let j=0;j<n;j++){
   const x=lerp(p[0],q[0],j/n),z=lerp(p[1],q[1],j/n);
   s.post(x*.993,h*.5-2,z*.993,.186,h+4,white)
  }
 }
 if(step){
  const pool=D.areas.find(a=>a[4]==='UTown Pool');
  let shape=pool[1][0].map(([x,z])=>[x-s.x,z-s.z]);
  s.box(-14.6,h-.08,-58.4,22.6,.8,36.37,0xd2cebd,-.057);
  const shell=shrink(shape,1.093,-10,-59);
  s.mass(shell,h-1.18,1.54,0,0xf1eeea,0xeae4d4);
  for(let k=0;k<5;k++){
   let z=-48-k*5.85;
   s.post(-22.7,h+1.48,z,.06,2.38,iron);
   s.band(-22.7,z,1.57,.16,h+2.5,h+3.1,k%2?0xf6f4e7:0x86d3ce,12)
  }
  for(let j=0;j<6;j++){
   let z=-42.9-j*6.62;
   s.box(-5.9,h*.5-2.31,z,.39,h+3.85,.48,white)
  }
  s.cap(shape,h+.385,0x399fb8);
  for(let i=0;i<shape.length;i++){
   let a=s.pt(...shape[i]),b=s.pt(...shape[(i+1)%shape.length]);
   s.f.bar(a,b,s.base+h+.47,.52,.26,white)
  }
  for(let i=0;i<6;i++){
   let z=-42.8-i*5.77;
   s.box(-19.96,h+.62,z,2,.45,1.1,white,.16);s.post(-21.2,h+1.5,z,.053,2.2,stone)
  }
  s.block(-15,-12,30,16,h+.16,1.58,0,0xbdbfba,0xc4c7c5);
  solarRoof(s,-15,-12,h+1.78,28,14,18,8);
  s.block(-52,-54,29,20,h,2.1,0,0xc6c7b9,0xcdd6c7);
  s.box(11.2,h+1.65,17,33,2.9,14,0xa6b8b9,.59);
  for(let i=0;i<12;i++)s.box(-1.9+i*2.31,h+3.17,8.35+i*1.54,.35,.18,14.2,white,.59);
  s.box(34,h+.66,43,15,1.08,28,0x9ba87c,.58)
 }else{
  s.block(-5,-5,27,33,h+.12,2.55,1,0xe8f3f2,roof,2);
  s.box(-4,h+2.73,-5,27.4,.42,33.4,0xc0c4b8);
  s.box(-4,h+3,-5,25.75,.22,31.7,0x81a856);
  for(let j=0;j<10;j++)s.box(-15+j*2.5,h+3.16,-8,.31,.21,11.4,0x9cba6f);
  s.box(-4,4,51,35,.44,9.2,white,.18);
 }
}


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

// At the top of the hill the end views face the Green. The setback between
// wings is real space. Keep the bridge slabs clear of the lower colonnade.
function collegeHill(s,group){
 const south=group<2,tem=group===0,p=outline(s);
 const lo=Math.min(...s.b.p[0].map(q=>height(...q)-s.base))-.6;
 const n=s.b.l-2,deck=5.87;
 if(group===2){
  // Match the northern hall's residential floor spacing.
  const h=18*3.15;s.b.y+=h-s.b.h;s.b.h=h;
  s.b.sourceLabel='宿舍楼层按 3.15 米近似换算';s.b.sourceUrl='https://blog.nus.edu.sg/reslife/2022/07/19/3-lesser-known-facts-about-utowns-design/'
 }
 const top=s.b.h-1.37,storey=(top-deck)/n;
 const wall=0xfffefc,snow=0xf8f8f3,shadow=0xd9dad8,grille=0x9ea6a7;
 const ink=0x334151,grey=0x838685,sill=south?0x596471:0x935e49;
 const center=(deck+top)/2;
 const pane=(x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const wing=tem?[[-22.43,-13.3],[21.04,-13.3],[21.04,-2.31],[-22.43,-2.31]]:
   group===1?[[-22.44,-13.02],[23.03,-13.02],[23.03,-2.08],[-22.44,-2.08]]:
   group===2?[[-28.65,-9.76],[29,-9.76],[29,-3.22],[-28.65,-3.22]]:
   [[-27.03,-9.72],[27.04,-9.72],[27.04,-3.46],[-27.03,-3.46]];
 const [[L,v],[R],[,u]]=wing;
 const w=R-L,X=.5*(L+R),d=-v,gap=-u,e=top-deck;
 const b0=south?3.84:3.49;
 // The lowest storey follows the sloping road.
 s.mass(p,lo,b0-lo,0,0xcbc8c2,0xc1c2bb);
 s.mass(p,b0,deck-b0,1,0xdce3e0,0xb5b8b1,2);
 s.belt(p,p,deck-.5,deck+.091,snow);
 for(let i of [-1,1]){
  const z=i*(d+gap)*.5;
  const left=i>0&&tem?L+.13:L,right=R;
  s.block(X,z,w,d-gap,deck,e,n,wall,shadow,9);
  s.block(X,z,w,d-gap,top,1.38,0,south?0x909291:0xe1ddd4,grey);
  pane(X,top+1.23,z,w+.35,.23,d-gap+.27,shadow);
  const cols=Math.round(w/3.6),span=w/cols;
  for(let j=0;j<=cols;j++){
   const x=left+j*span;
   if((j+1)%2===1)pane(x,(deck+lo)/2,i*(d+.248),.322,deck-lo+.04,.74,snow);
   if(j%4===0||j===cols)pane(x,center,i*(d+.064),.23,e,.25,snow);
   if(j===cols)continue;
   for(let k=0;k<n;k++){
    const a=deck+(k+.89)*storey;
    // Thin horizontal brise-soleil. Texture carries the contact shadow.
    pane(x+span/2,a,i*(d+.317),span*.729,.095,.849,sill);
    if(!south&&j%3!==0)
     pane(x+span*.851,a-storey*.312,i*(d+.208),.118,storey*.694,.692,sill)
   }
  }
  for(let j of [-1,1]){
   const side=j<0?L:R,sw=d-gap;
   const face=side+j*.151;
   if(south){
    // Central vertical slit and solid blade piers facing the sunset.
    pane(face,center,i*(gap+sw*.301),.56,e,sw*.6+.13,snow);
    pane(face,center,i*(d-.625),.62,e,1.406,snow);
    pane(side+j*.48,center,i*(gap+sw*.606),.831,e,.329,shadow);
    for(let k=1;k<n;k++){
     const y=deck+storey*k;
     pane(face,y+.03,i*(gap+sw*.735),.692,.287,sw*.313,shadow);
     pane(side+j*.209,y+.11,i*(gap+sw*.247),.56,.142,sw*.399,grille)
    }
   }
   if(south)for(const k of [Math.round(.38*n),Math.round(.66*n)]){
    const y=deck+k*storey;
    pane(face,y,i*(gap+sw*.5),1.32,.334,sw+.97,ink);
    pane(face,y+.289,i*(gap+sw*.5),.975,.163,sw+.59,grey)
   }
   pane(side+j*.136,center,i*(d-.115),.459,e+.52,.581,snow)
  }
 }
 // Exposed access galleries on the ends, one bridge per floor. Avoid
 // inventing enclosed interiors at the top of the towers.
 const A=tem?-11.94:group===1?-8.14:L+5.61;
 const B=tem?R-.67:group===1?1.9:R-6.34;
 s.block((A+B)*.5,0,B-A,gap*2+.016,deck,e,n,0xaeb4b6,grey,6);
 for(const j of [-1,1]){
  const x=j===1?B:A,bd=j===1?R:L;
  for(let k=0;k<n;k++){
   const y=deck+k*storey,a=bd-j*.57;
   const width=Math.abs(a-x)+.24;
   pane((x+a)*.5,y+.013,0,width,.245,2*gap+.051,shadow);
   pane(a,y+.541,0,.104,1.03,2*gap+.027,0xb4bab9);
   pane(a,y+1.139,0,.143,.088,2*gap+.175,ink)
  }
  pane(bd-j*.41,top-.072,0,.98,.28,2*gap+.49,snow)
 }
 s.block((A+B)*.5,0,Math.min(11.04,B-A+.452),2*gap+.723,top,2.254,0,grille,grey);
 for(let k=0;k<5;k++)pane((A+B)*.5,top+1.49+k*.124,0,Math.min(11.44,B-A+.63),.062,2*gap+.847,ink)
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
