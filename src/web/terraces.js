'use strict';
// Jiulonghu · stepped lake-front massing. The university's 87 m figure is
// used for the upper edge. The individual setbacks are estimated in plan.
function rectangle(x,z,w,d){
 return [[x-w*.5,z-d*.5],[x+w*.5,z-d*.5],[x+w*.5,z+d*.5],[x-w*.5,z+d*.5]]
}
function griddedMass(s,ps,y,top,n,spacing=2.11,tint=0xe1e8ef,frame=0xe8e8e4){
 const h=top-y,stone=0xd4d4d2;
 s.mass(ps,y,h,n,tint,0x797974,2);
 if(y>1)s.cap(ps,y-.021,stone);
 for(let j=0;j<ps.length;j++){
  let [x,z]=ps[j],[a,b]=ps[(j+1)%ps.length];
  const L=Math.hypot(x-a,z-b),m=Math.round(L/spacing);
  if(L<.3)continue;
  const angle=Math.atan2(b-z,a-x);
  for(let k=0;k<=n;k++){
   let level=lerp(y,top,k/n);
   const recess=n===16&&j===3&&level>40&&level<68;
   if(recess){
    s.box(x,level,-26.56,16.6,.31,1.12,frame,angle);
    continue
   }
   s.box((x+a)*.5,level,(z+b)*.5,L+.21,k===0||k===n?.57:.36,1.21,frame,angle);
   if(k<n&&s.b.id===1056927538){
    // A recessed silver-grey spandrel below each ribbon of dark windows.
    // The second vertical behind a white fin is the slim opening light.
    const u=(b-z)/L,v=(x-a)/L,depth=.207;
    const t=Math.min(1.537,(top-y)/n*.316);
    const cx=(x+a)*.5+u*depth,cz=(z+b)*.5+v*depth;
    s.box(cx,level+t*.5,cz,L,t,.16,0xc0c5c5,angle);
    s.box(cx+.111*u,level+t+.031,cz+.111*v,L,.153,.313,0x6d7a7d,angle);
    if(k+1<n)s.box(cx+.246*u,level+(top-y)/n-.21,cz+.246*v,L,.102,.16,0x727d81,angle)
   }else if(k<n&&k%3===0)s.box((x+a)*.5,level+.87,(z+b)*.5,L,.87,.67,0xb7c1c8,angle)
  }
  for(let i=0;i<m;i++){
   const r=i/m;
   if(n===16&&j===3&&lerp(z,b,r)>-18.41){
    for(let [lo,hi]of[[y,40.04],[68.74,top]])s.box(x,(lo+hi)*.5,lerp(z,b,r),.221,hi-lo,1.755,frame,angle);
    continue
   }
   s.box(lerp(x,a,r),(y+top)*.5,lerp(z,b,r),i%3===0?.32:.147,h+.29,1.65,i%3?stone:frame,angle)
   if(s.b.id===1056927538){
    let u=(b-z)/L,v=(x-a)/L;
    if(i%3===2||m<13){
     const j=(i+.53)/m;
     s.box(lerp(x,a,j)+.098*u,(y+top)*.5,lerp(z,b,j)+.098*v,.068,h,.151,0x6b787d,angle)
    }
    s.box(lerp(x,a,r)+.817*u,(y+top)*.5,lerp(z,b,r)+.817*v,i%3===0?.32:.147,h+.28,.083,0xf6f6ef,angle)
   }
  }
 }
}
function terraceBorder(s,x,z,w,d,y,green=true){
 if(green&&s.b.id===1056927538){
  // Paved maintenance walk on the inside of each narrow planted roof.
  const greenDeck=y>25;
  const W=w-5.436,D=d-5.436;
  s.box(x,y+.071,z,w-4.386,.105,d-4.344,greenDeck?0x766153:0xbeb8a3);
  if(greenDeck){
   for(let v=-D/2+.251;v<D*.5;v+=.487)s.box(x,y+.139,z+v,W-.465,.016,.027,0x413b39);
   if(d>27||w>25){
    const m=Math.min(9.56,W*.52);
    for(let a of [-1,1]){
     s.box(x+3.26,y+.453,z+1.635*a,m,.698,.189,0xece9de);
     s.box(x+3.26+a*m/2,y+.453,z,.189,.698,3.332,0xece9de)
    }
    s.box(x+3.26,y+.32,z,m-.356,.56,3.07,0x77803d);
    for(let i=.682;i<m;i+=1.21)for(let side of [-1,1])SlopeGarden.tuft(s,x+3.26-m*.5+i,y+.53,z+.721*side,1.861,.87,i%1<.21?2:0)
   }
  }
  for(let side of [-1,1]){
   const a=x+side*W*.5,b=z+side*D*.5;
   s.box(x,y+.31,b,W,.472,.216,0xd9d5c9);
   s.box(a,y+.31,z,.216,.472,D,0xd9d5c9);
   s.box(x,y+.142,b-side*.673,W-1.07,.038,.117,0x988f7f);
   s.box(a-side*.677,y+.142,z,.117,.038,D-1.074,0x988f7f);
   for(let i=0;i<W;i+=1.235)SlopeGarden.tuft(s,x-W*.5+i,y+.396,b+side*.915,1.86,.695,0);
   for(let i=0;i<D;i+=1.191)SlopeGarden.tuft(s,a+side*1.011,y+.401,z-D*.5+i,1.831,.752,1)
  }
  if(!greenDeck)for(let i=-W*.5+2.5;i<W*.5-1;i+=2.5)s.box(x+i,y+.135,z,.034,.015,D-1.274,0xa59d8a);
  if(!greenDeck)for(let i=-D*.5+2.5;i<D*.5-1;i+=2.5)s.box(x,y+.135,z+i,W-1.274,.015,.032,0xa59d8a)
 }
 for(let side of [-1,1]){
  s.box(x,y+.28,z+side*(d/2-.38),w,.75,.61,pearl);
  s.box(x+side*(w/2-.38),y+.28,z,.61,.75,d,pearl);
  if(green){
   s.box(x,y+.3,z+side*(d/2-1.59),w-2,.51,1.94,0x727934);
   s.box(x+side*(w/2-1.48),y+.28,z,1.67,.49,d-2.71,0x737c3c)
  }
 }
}
function roofUnit(s,x,z,y,span=2.64){
 let color=0xacb1b0;
 s.box(x,y+.43,z,span,.83,2.28,color);
 s.post(x,y+.9,z,.82,.17,0x697679);
 s.post(x,y+1,z,.34,.14,0x9b9f99)
}
function screenRed(s,x,z,rx,rz,y,h,n=55){
 const color=0xc26942;
 s.mass(s.ring(x,z,rx-1.183,n,(rz-1.183)/(rx-1.183)),y,h,2,0x76878d,0x9c9b91,2);
 const ps=s.ring(x,z,rx-.516,n,(rz-.516)/(rx-.516));
 for(let v of [.75,5.769,10.162,13.386])s.belt(ps,ps,v,v+.148,0x4d4744);
 s.mass(s.ring(x,z,rx-.337,n,(rz-.337)/(rx-.337)),y,.528-y,0,0x85766d,0x746154);
 for(let i=0;i<n;i++){
  let a=tau*i/n,c=Math.cos(a),m=Math.sin(a);
  let rot=Math.atan2(m/rz,c/rx)-.136;
  s.box(x+rx*c,y+h*.5,z+rz*m,1.059,h+.34,.372,i%4===0?0xaf5238:color,rot);
  if(i%2===0)s.box(x+rx*c+.533*Math.cos(rot),y+h*.5,z+rz*m+.533*Math.sin(rot),.03,h+.32,.354,0xcf7855,rot)
 }
}
function humanities(s){
 lakeForecourt(s);
 const stone=0xd4d4cc,iron=0x636e74;
 // The upper eighteen-storey range extends east of the lower wings.
 griddedMass(s,rectangle(27.1,-21.9,68.8,25.6),-.48,76.58,16,2.16);
 griddedMass(s,rectangle(49.1,14.62,24.42,47.11),13.54,63,11,2.15);
 s.block(49.1,14.62,24.4,47.17,-2.55,16.1,3,0xaeb4b7,0x9fa6a2,8);
 s.block(22.95,-1.2,18.11,16.23,-1.78,61.85,14,0xc6d4e0,0x828c8c,2);
 for(let j=0;j<14;j++)s.box(23.17,4.5*j,7.06,18.3,.46,1.11,0xc3c4be);
 terraceBorder(s,49.1,14.62,24.4,47.11,63);
 terraceBorder(s,27.1,-21.9,68.8,25.6,76.58,false);
 humanitiesCrown(s);
 // Three storey bands recede toward the higher south-east volume.
 for(let [x0,x1,h,n] of [[-19,2.18,28.1,3],[2.18,19.54,41.65,6],[19.54,36.93,54.82,9]]){
  let x=(x0+x1)/2,w=x1-x0;
  griddedMass(s,rectangle(x,26.82,w,22.81),13.54,h,n,2.22);
  terraceBorder(s,x,26.82,w,22.81,h);
  for(let j=0;j<2;j++)roofUnit(s,x+3.77,20.21+j*2.6,h)
 }
 screenRed(s,-3.04,29.65,14.71,8.66,-1.61,15.41,72);
 griddedMass(s,[[-19.02,38.18],[-62.33,-10.68],[-40.14,-10.71],[-18.95,15.47]],13.54,28.1,3);
 for(let j of [-1,1]){
  let a=13.18+j*5;
  s.post(a,5.96,33.18,.53,15.3,pearl);
  s.post(-33+j*7.46,5.96,6+j*8.81,.43,15.3,pearl);
  let m=-13.59+j*5.16;
  s.box(m,9.23,43.96,.54,6.78,16.61,iron)
 }
 s.block(-13.74,44.31,9.96,15.91,6.28,6.87,1,0xd1e2e8,0x7c898e,2);
 s.box(-13.74,6.31,44.22,10.39,.43,16.5,pearl);
 // West gallery on a dark plinth over the shore.
 griddedMass(s,rectangle(-34.87,-22.64,55.17,23.43),13.54,40,6);
 terraceBorder(s,-34.87,-22.64,55.17,23.43,40);
 s.block(-53,-22.61,11.83,6.12,39.91,3.24,1,pearl,stone,6);
 s.block(-34.71,-22.69,12.9,23.14,-2.62,16.47,3,0xc9d9e0,xTin,2);
 s.block(-14.64,-22.74,15.25,23.6,-2.62,16.42,2,0xeaf0ed,stone,2);
 humanitiesQuay(s);
 lakeGallery(s);artsGarden(s);
 terraceBorder(s,-82.34,-22.27,43.7,24.74,24.22);
 s.box(-82,24.42,-22.27,29.14,.3,13.77,0xc5d1d6);
 for(let i=0;i<9;i++)s.box(-82.43,24.64,-28.86+1.624*i,28.965,.157,.063,0xedecea);
 for(let k=-6;k<=6;k++)s.box(-82+2.21*k,24.6,-22.3,.18,.21,14,pearl);
 s.box(-82.61,1.3,-22.34,48.7,1.61,28.32,0x60504b);
 lobby(s,-14.52,-10.73,.4,11.3,5,0xb7bfc0);
 lobby(s,48.7,38.49,.12,13.84,6,0xc1c6c6);
 s.box(48.71,4.71,39.37,16.89,.36,2.14,iron)
}
// The crown in the two 2024 university aerials is an open mechanical
// court. Two curved returns and a slot in the west elevation are visible
// even from the bridge. Heights between parapets are visual estimates.
function humanitiesCrown(s){
 const snow=0xecece7,rib=0xdcdcd9;
 const y=76.58,h=10.4;
 // Two folded return screens. The ribs follow the tangent of each run.
 const rows=[[[6.5,-32.8],[56,-32.8],[56,-12.8],[27,-12.8]],
             [[8.486,-12.8],[-5.22,-12.8],[-5.22,-23.4]]];
 const arc=(a,b,c,n=12)=>{
  let result=[];
  for(let i=1;i<=n;i++){
   const t=i/n,r=1-t;
   result.push([r*r*a[0]+2*r*t*b[0]+t*t*c[0],r*r*a[1]+2*r*t*b[1]+t*t*c[1]])
  }
  return result
 };
 // Bend the outer walls toward the air-handling equipment.
 const left=rows[1],right=rows[0];
 left.push(...arc(left.at(-1),[-5.22,-32.9],[5.83,-32.89],10));
 left.unshift([17.391,-22.16],...arc([17.391,-22.16],[18.11,-15.73],[14.73,-14.65],8));
 right.push(...arc(right.at(-1),[20.55,-12.8],[20.55,-20.23],8),[20.55,-23.36]);
 function run(line,paint,offset=.0){
  let dist=0;
  for(let i=1;i<line.length;i++){
   const [x,z]=line[i-1],[u,v]=line[i],a=Math.atan2(v-z,u-x),d=Math.hypot(u-x,v-z);
   const n=Math.max(1,Math.round(d/.98));
   const cx=(u+x)*.5,cz=(v+z)*.5;
   for(const level of [y+.55,y+4.27,y+7.672,y+10.107])s.box(cx,level,cz,d+.106,.16,.242,0x605553,a);
   s.box(cx,y+h-.071,cz,d+.164,.152,.67,0xba947b,a);
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,p=lerp(x,u,t),q=lerp(z,v,t);
    const tone=paint[(dist++*7+i)%paint.length];
    s.box(p,y+h*.5,q,.356,h,.768,tone,a+.137+offset);
    if(i<3&&j%4===1)s.box(p+.387*Math.sin(a),y+h*.5,q-.387*Math.cos(a),.062,h,.043,0xd98c60,a)
   }
  }
 }
 run(left,[0x904433,0xab583f,0xb86343,0x8e4934,0xb8593a]);
 run(right,[0xbc6547,0x995342,0xa25540,0xb45337,0xb85b42,0xc56a4e],-.207);
 s.box(27,76.76,-21.9,60.74,.286,19.338,0xaaa39a);
 // Stagger the mechanical rooms, stair house and roof ducts behind the fins.
 for(let [x,z,w,d,H] of [[4.1,-19,13.47,8.173,8.11],[31,-24.18,14.11,10.02,8.96],[45.78,-21.77,13.14,15.31,7.77],[20,-27.92,10.99,3.36,6.11]]){
  s.block(x,z,w,d,76.77,H,0,rib,snow);
  for(let side of [-1,1]){
   s.box(x,76.75+H,z+side*(d*.5-.17),w,.454,.277,snow);
   s.box(x+side*(w*.5-.16),76.75+H,z,.291,.454,d,snow);
   s.box(x,77.28+H*.5,z+side*d*.507,w*.72,H*.64,.19,0x7c8585);
   for(let k=0;k<8;k++)s.box(x,77.28+H*(.2+k*.082),z+side*(d*.5+.132),w*.72,.188,.296,0xa2a4a3)
  }
 }
 for(let i=0;i<4;i++)roofUnit(s,7.71+3.594*i,-24.522,76.93);
 for(let i=0;i<5;i++)roofUnit(s,23.75+i*3.15,-16.99,76.93,2.297);
 // Narrow bay of dark, recessed glazing cut into the cantilever.
 s.box(-7.418,54.2,-13.827,.229,28.88,8.721,0x34525d);
 for(let k=0;k<11;k++)s.box(-7.603,54.048,-18.004+.787*k,.161,28.53,.061,0x658086);
 for(let k=0;k<9;k++)s.box(-7.653,40.024+k*3.514,-13.841,.136,.137,8.337,0x76919a);
 s.box(-7.72,68.671,-13.796,.975,.511,8.421,rib);
 // Height at the curved crown remains below the university's 87 m.
}
// Recessed gallery facing the lake. The white frame steps out over a
// taller, dark glass volume across the western end and the south return.
function lakeGallery(s){
 const warm=0xe5e4dd,mullion=0x536975;
 griddedMass(s,rectangle(-70.33,-22.27,19.68,24.74),10.14,24.22,3,2.02);
 griddedMass(s,rectangle(-92.176,-22.27,24,24.74),19.551,24.22,1,2.02);
 const panel=new Batch(),y=19.48,x=-102.277,z=-12.314;
 s.block(-90.341,-22.69,21.428,17.964,10.097,9.46,2,0x8ca9b1,0x2f424c,2);
 for(let a of [-32.18,-12.37]){
  s.box(-91.12,19.289,a,22.29,.401,.589,0x575d5b);
  for(let j=0;j<5;j++){
   s.box(-100.73+j*4.723,14.789,a-.319,.219,9.326,.219,0x475961)
  }
 }
 const row=[10.148,14.913,19.463];
 glassPortal(s,panel,[x,z],[x,-32.651],10.074,y,row,1.39,0x6898a5,mullion,.082);
 glassPortal(s,panel,[x,z],[-80.219,z],10.074,y,row,1.46,0x6d95a9,mullion,.067);
 glassPortal(s,panel,[x,-32.651],[-80.219,-32.651],10.074,y,row,1.46,0x61889b,mullion,.066);
 glassPanelMesh(panel,'Jiulonghu · recessed upper salon',.552);
 s.box(-102.61,19.39,-22.33,3.52,.295,24.66,0xbfc3bd);
 s.box(-104.19,19.453,-22.33,.772,.527,24.94,warm);
 s.box(-92.22,19.484,-9.96,24.112,.452,1.172,warm);
 s.box(-92.22,19.484,-34.526,24.144,.453,1.172,warm);
 for(let j=0;j<4;j++){
  s.box(-103.815,14.851,-32.415+j*1.71,.562,9.483,.163,0xdfe3dc)
 }
 for(let k=0;k<7;k++){
  const u=-103.824+k*3.399;
  s.box(u,19.41,-11.195,.039,.196,1.824,0xa5a699)
 }
 // The base of the gallery is set back like a glazed lantern above the plinth.
 s.box(-80.19,14.873,-11.43,.39,9.884,3.29,warm);
 s.box(-104.368,10.213,-30.893,.611,.473,7.62,warm);
 s.box(-102.606,10.216,-27.169,3.734,.471,.367,warm);
 s.box(-102.46,10.194,-22.603,2.943,.326,20.529,0x54656c);
 for(let i=0;i<5;i++)s.box(-104.211,10.389,-30.03+i*3.757,.257,.313,1.181,0x627b81)
}
function artsGarden(s){
 const pathY=28.1;
 function point(x,z){return [-62.33+x*.6633+z*.74836,-10.68+.74836*x-.6633*z]}
 function bar(a,b,w,h,y,c){
  let [x,z]=a,[u,v]=b;
  s.box((x+u)*.5,y,(z+v)*.5,Math.hypot(u-x,v-z),h,w,c,Math.atan2(v-z,u-x))
 }
 // The oblique link has a slim green border and a dark deck which
 // continues into the adjacent terraces, visible in the roof photograph.
 let poly=[[-19.033,38.154],[-62.301,-10.625],[-40.038,-10.657],[-18.95,15.455]];
 s.cap(poly,pathY+.09,0x776155);
 // A thin, elevated walking surface leaves the covered passage open below.
 const y=s.base+pathY+.09;
 addShape(poly.map(p=>s.pt(...p)),y-.274,y,()=>y);
 for(let i of [0,2]){
  let [x,z]=poly[i],[u,v]=poly[(i+1)%4],n=Math.ceil(Math.hypot(u-x,v-z)/2.23);
  bar(poly[i],poly[(i+1)%4],.061,.061,pathY+1.089,0x818887);
  for(let j=0;j<=n;j++)s.box(lerp(x,u,j/n),pathY+.812,lerp(z,v,j/n),.057,.572,.056,0x959b98)
 }
 for(let i=0;i<4;i++){
  const a=poly[i],b=poly[(i+1)%4],cx=-35.256,cz=8.252;
  let inset=(p,q)=>[lerp(p[0],cx,q),lerp(p[1],cz,q)];
  if(i!==3)bar(a,b,.45,.641,pathY+.315,0xedece4);
  if(i===1||i===3)continue;
  let u=inset(a,.154),v=inset(b,.154);
  bar(u,v,2.085,.387,pathY+.263,0x737941);
  bar(inset(a,.262),inset(b,.262),.227,.617,pathY+.336,0xe9e5dc);
  let n=Math.floor(Math.hypot(u[0]-v[0],u[1]-v[1])/1.227);
  for(let j=0;j<n;j++)SlopeGarden.tuft(s,lerp(u[0],v[0],j/n),pathY+.37,lerp(u[1],v[1],j/n),1.827,.83,j%8?0:1)
 }
 for(let k=2;k<64;k++){
  const a=Math.max(.708,(k-48.55)*.874),b=Math.min(15.21,k*1.102);
  if(b>a+.361)bar(point(k,a),point(k,b),.037,.029,pathY+.103,k%4===0?0xb48659:0x544a45)
 }
 for(const [x,w,z,d]of [[29,9.31,8.591,4.71],[42.232,6.42,8.82,5.16]]){
  for(let j of [-1,1]){
   bar(point(x-w*.5,z+j*d/2),point(x+w*.5,z+j*d/2),.241,.681,pathY+.383,0xe9e5da);
   bar(point(x+w*.5*j,z-d/2),point(x+w*.5*j,z+d/2),.231,.677,pathY+.377,0xe9e5da)
  }
  bar(point(x-w*.5,z),point(x+w*.5,z),d-.354,.52,pathY+.328,0x607233);
  for(let i=.66;i<w;i+=1.471)for(let j of [-1,.376,1.48]){
   let [u,v]=point(x-w*.5+i,z+j);
   SlopeGarden.tuft(s,u,pathY+.527,v,1.756,.724+(i%1)*.244,i<2?1:0)
  }
 }
 // Low service screen and recessed units. They fit behind the white lip.
 const angle=.84575;
 for(let j=0;j<4;j++){
  const [u,v]=point(17.45+j*1.59,8.11);
  s.box(u,28.805,v,1.37,1.29,1.464,0xc8cecc,angle);
  s.post(u,29.47,v,.539,.142,0x5e6665);
  s.post(u,29.594,v,.14,.121,0x9d9d95)
 }
 for(let z of [7.147,9.128])bar(point(16.63,z),point(23.48,z),.228,1.318,28.834,0xe7e3d8)
}
function humanitiesQuay(s){
 const white=0xe2e4df,metal=0x5a6f77,plinth=0x554c47;
 const walls=new Batch(),row=[2.28,4.846,7.45,10.122];
 const surface=2.241;
 deckSlab(s,-81.78,-22.534,51.87,29.397,surface,2.05,plinth);
 for(let i=0;i<=15;i++)s.box(-105.863+i*3.392,surface+.024,-22.61,.033,.015,28.946,0x766256);
 // Two glass skins are offset from the projecting upper gallery.
 s.block(-75.72,-22.528,21.22,21.54,2.251,7.91,2,0xaac4c9,0x567079,2);
 const x0=-104.017,x1=-86.257,z0=-32.495,z1=-12.428;
 glassPortal(s,walls,[x0,z0],[x0,z1],2.25,10.1,row,1.556,0x6798ac,metal,.081);
 for(let z of [z0,z1]){
  const side=z<-22?-1:1;
  glassPortal(s,walls,[x0,z],[x1,z],2.25,10.102,row,1.499,0x6f9dae,metal,.079);
  for(let k=0;k<3;k++){
   const a=x0+6*k;
   brace(s,[a,2.286,z-.223*side],[a+5.86,10.054,z-.223*side],.061,0x93a4a7);
   brace(s,[a+5.86,2.286,z-.253*side],[a,10.054,z-.253*side],.051,metal)
  }
 }
 for(let k=0;k<4;k++){
  const z=z0+1.82+k*5.513;
  s.post(-102.19,6.146,z,.254,7.754,0xb5c2c4);
  s.post(-89.89,6.146,z,.226,7.754,0xc4c1b5);
  s.box(-95.77,9.746,z,17.17,.453,.264,metal);
  s.box(-95.77,9.677,z+.206,17.17,.116,.106,white);
  for(let side of [-1,1])brace(s,[-102.163,6.3,z],[-102.23,9.81,z+side*1.989],.112,0xb5c2c4)
 }
 for(let j=0;j<10;j++){
  s.box(-87.335,5.876,-31.39+1.978*j,.451,6.953,.462,j%2?0xa88259:0x997c55,.215);
  if(j%2===0){
   s.box(-98.37,3.177,-31.216+1.922*j,1.155,1.768,1.563,0xe4dbca);
   s.box(-98.37,4.384,-31.216+1.922*j,.851,.781,1.061,0x867b66)
  }
 }
 for(let j=0;j<9;j++)s.box(-99.407,9.88,-31.464+2.164*j,6.512,.122,.122,0xf6e7c8);
 glassPanelMesh(walls,'Jiulonghu · waterfront double curtain wall',.515);
 // Projecting box frame wraps around the end wall on all four sides.
 for(let z of [-34.459,-10.096])s.box(-104.55,17.136,z,1.16,14.238,.592,white);
 s.box(-104.53,24.27,-22.295,1.27,.596,25.19,white);
 for(let i=0;i<4;i++)s.box(-101.76,9.863,-30.456+i*5.472,4.616,.126,.127,0x94a4a6);
 for(let x of [-106.944,-86.9,-65.21]){
  s.box(x,.921,-7.412,.453,1.668,.732,0x796355)
 }
 // Granite arcades and a warm timber edge to the public promenade.
 for(let i=0;i<4;i++){
  const z=-33.623+7.478*i,x=-110.62;
  for(let a of [-1,1])s.box(x,.387,z+a*1.022,.261,.37,.171,metal);
  for(let q of [-1,0,1])s.box(x+q*.172,.629,z,.157,.102,2.746,q===0?0x9d6748:0x8c573f);
  s.box(x+.188,.854,z,.096,.441,2.746,0x945b43)
 }
}
