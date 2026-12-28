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

// The delivery photographs show a recessed court, a low planted
// island and a flight of stairs rising to a curved second-floor walk.
// Local dimensions are estimates from the visible column bays.
// Keep both the ground route and the existing flight path through the atrium.
function humanitiesCourt(s){
 const y=.232,top=5.776,pale=0xe0dfd9,white=0xebece8,stone=0xc7c4bc,steel=0x657077;
 const joint=0xa8a8a2,bronze=0xb66547,ochre=0xe1ad47;
 const trim=(x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const strip=(x,z,u,v,w,h,col)=>trim((x+u)/2,h,(z+v)/2,Math.hypot(x-u,z-v),.013,w,col,Math.atan2(v-z,u-x));
 const glass=new Batch();
 deckSlab(s,-5.49,1.583,38.447,22.672,y,.893,pale);
 deckSlab(s,11.277,14.171,19.397,4.619,y,.895,pale);
 deckSlab(s,24.977,22.949,25.344,34.18,y,1.019,pale);
 for(let i=0;i<=31;i++){
  const x=-24.128+i*1.204;
  trim(x,y+.026,1.584,.022,.016,22.281,joint)
 }
 for(let i=0;i<=30;i++){
  const z=-9.317+i*.736;
  trim(-5.554,y+.025,z,38.062,.014,.019,joint)
 }
 for(let i=0;i<=19;i++)trim(24.747,y+.026,7.31+i*1.692,24.951,.015,.023,joint);
 for(let i=0;i<=15;i++)trim(12.578+i*1.56,y+.026,24.016,.023,.013,31.419,joint);
 // Inlaid yellow hatched box in front of the stairs.
 for(let x of [-19.12,-14.53])strip(x,-8.821,x,12.852,.115,y+.042,ochre);
 for(let z of [-8.707,8.693,11.653])strip(-19.161,z,-14.521,z,.123,y+.042,ochre);
 for(let j=0;j<10;j++){
  const x=-19.111,z=-8.687+2.197*j,u=Math.min(4.542,11.651-z),r=Math.min(4.542,z+8.687);
  if(u>.1)strip(x,z,x+u,z+u,.102,y+.045,ochre);
  if(r>.1)strip(-14.574,z,-14.574-r,z-r,.092,y+.043,ochre)
 }
 for(let x of [-13.383,-10.646])strip(x,8.411,x,15.314,.105,y+.042,ochre);
 // Rounded triangular outline; the rim is continuous, the soil sits
 // below it. Only the raised planter itself blocks the avatar.
 const cx=.469,cz=3.011;
 const ring=r=>Array.from({length:48},(_,i)=>{
  const a=tau*i/48,f=r*(1+.086*Math.cos(3*a-.63));
  return [cx+Math.cos(a)*f*.959,cz+Math.sin(a)*f*1.126]
 });
 const root=ring(4.936),out=ring(5.182),inner=ring(4.543);
 s.belt(ring(5.473),root,.277,.278,0x565552);
 s.belt(root,root,.271,.583,0x636561);
 s.belt(root,out,.574,.595,0x9f9d97);
 s.belt(out,out,.591,.781,stone);
 s.belt(out,inner,.785,.789,0xdbd9cc);
 s.belt(inner,inner,.788,.674,0x929386);
 s.cap(inner,.678,0x889352);
 recordPrism(s,out,.19,.782);
 for(let j=0;j<48;j+=2)strip(...out[j],...inner[j],.023,.798,0x979687);
 for(let k=0;k<104;k++){
  const a=k*2.39996,r=4.22*Math.sqrt((k+.6)/104),x=cx+.961*Math.cos(a)*r,z=cz+Math.sin(a)*r*1.126;
  trim(x,.704+.039*Math.sin(4.44*k),z,.784,.108,.502,[0x858b57,0x728347,0x7a8642,0x878047][k%4],a)
 }
 // Terracotta fins stop above the open stair. Columns are set toward
 // the edges of each landing so that both sides remain accessible.
 s.box(-9.59,10.92,-7.23,24.35,5.379,1.844,0x4d5961);
 WirelessValley.pane(s,-9.59,-6.237,24.237,8.335,13.397,7.782,1.394,0xc5d8de);
 for(let i=0;i<18;i++){
  const x=-21.486+i*1.392;
  s.box(x,10.901,-6.133,.266,5.243,.854,[bronze,0xc76c43,0xb66139][i%3]);
  for(let j=0;j<8;j++)trim(x,8.541+.658*j,-5.694,.254,.027,.015,0x8f492d);
  if(i%2===1)trim(x+.692,10.837,-6.112,.066,4.978,.105,0x374448)
 }
 for(let h of [8.351,13.407])s.box(-9.593,h,-6.563,24.327,.263,1.795,bronze);
 for(let x of [-18.827,-11.479,-5.306,.729])s.post(x,4.259,-6.889,.337,8.157,white);
 // A 32-riser stair in three runs. The glass parapet follows the
 // treads, then continues around the curved elevated walk.
 const lane=-4.871,w=4.073,step=.339,lo=-12.63;
 const t=setAxis(s,0,0,PI*.5),ry=(top-y)/32,side=lane+w/2;
 const leg=(x,u,h,H)=>{
  for(let q of [-1,1]){
   const z=lane+q*w*.5,f=q<0?.645:.986;
   const at=(v,a)=>s.v(lerp(x,u,v),lerp(h,H,v)+a,z);
   s.tops.quad(at(0,-f),at(1,-f),at(1,.132),at(0,.132),q<0?stone:white,1,1,s.i);
   s.tops.quad(at(0,-f),at(1,-f),s.v(u,H-f,z-q*.448),s.v(x,h-f,z-q*.448),stone,1,1,s.i);
   brace(s,[x,h+1.111,z],[u,H+1.111,z],.052,steel,6);
   brace(s,[x,h+.854,z],[u,H+.854,z],.032,0x869191,5);
   const n=Math.ceil((u-x)/1.09);
   for(let j=0;j<=n;j++)s.post(lerp(x,u,j/n),lerp(h,H,j/n)+.567,z,.036,1.087,0x899397);
   // Keep the side of the stringer inaccessible from below.
   recordPrism(s,[[x,z-.076],[u,z-.076],[u,z+.076],[x,z+.076]],h-f,H+1.096)
  }
 };
 let a=lo,level=y;
 for(let [k,count]of [11,11,10].entries()){
  const b=a+step*count,Y=level+count*ry;
  recordStairs(t,lane,-b+step*.5,w,Y,count,step,.028,level);
  for(let i=0;i<count;i++){
   const x=a+(i+.5)*step,h=level+(i+1)*ry;
   trim(x,h-.422,lane,step+.012,.844,w,stone);
   trim(x,h-.021,lane,step+.013,.046,w,i%2?0xd9d6d1:pale);
   trim(x-step*.5,h-.051,lane,.03,.063,w-.061,0x756e65)
  }
  leg(a,b,level,Y);
  level=Y;a=b;
  if(k<2){
   deckSlab(s,b+.733,lane,1.47,w,level,.866,pale);
   leg(b,b+1.466,level,level);
   a+=1.466
  }
 }
 const rail=(x,z,u,v)=>{
  glassPortal(s,glass,[x,z],[u,v],top+.025,top+1.113,[top+.11,top+.933],1.252,0xa3cad1,0x909ba0,.04);
  brace(s,[x,top+1.115,z],[u,top+1.115,v],.05,0x687577,6)
 };
 const deck=(p)=>{
  s.mass(p,top-1.047,1.047,0,0xdedfdc,0xdad9d0);
  s.cap(p,top-1.049,0xb5b6b4);
  addShape(p.map(v=>s.pt(...v)),s.base+top-1.047,s.base+top,()=>s.base+top)
 };
 const x0=3.916,r=4.208,centerZ=side+r;
 deck([[a-.033,side-w],[x0,side-w],[x0,side],[a-.033,side]]);
 for(let z of [side-w,side])rail(a,z,x0,z);
 const arc=(a,v)=>[x0+Math.sin(a)*v,centerZ-Math.cos(a)*v];
 for(let i=0;i<12;i++){
  const A=Math.PI*i/24,B=Math.PI*(i+1)/24;
  deck([arc(A,r),arc(A,r+w),arc(B,r+w),arc(B,r)]);
  for(let v of [r,r+w])rail(...arc(A,v),...arc(B,v))
 }
 const left=x0+r,right=left+w,end=19.761;
 deck([[left,centerZ-.023],[right,centerZ-.023],[right,end],[left,end]]);
 for(let x of [left,right])rail(x,centerZ,x,end);
 // The public walk joins the side lobby. Its indoor portion is
 // represented by a closed glass entrance, not a second staircase.
 deck([[left,end-.026],[right,end-.026],[right,20.212],[left,20.212]]);
 glassPortal(s,glass,[left,20.093],[right,20.093],top,9.357,[top+.039,8.113,9.295],1.017,0x798d90,0x4c5e65,.068);
 for(let x of [10.036,10.297])s.post(x,6.847,19.957,.036,.678,pale);
 for(let x of [9.261,11.166])s.post(x,2.522,16.631,.271,4.815,pale);
 s.post(9.794,2.616,1.673,.398,4.988,pale);
 s.post(4.988,2.584,-5.157,.41,4.838,pale);
 // A recessed glazed wall behind the walk, with its reveals and a
 // continuous dark soffit behind the metal ribs at the upper landing.
 s.box(13.105,6.884,-.744,1.778,13.993,15.041,0x37434b);
 WirelessValley.pane(s,12.164,-.694,15.157,.2,13.532,4.377,3,0xa1c5d3,PI*.5);
 for(let i=0;i<11;i++)trim(12.076,6.926,-8.191+1.492*i,.123,13.304,.089,0x344143);
 for(let v of [1.064,3.095,5.787,8.661,10.783,13.42])trim(12.046,v,-.728,.212,.119,15.187,0x47565c);
 s.box(10.244,11.44,20.876,8.176,4.314,1.738,0xa25537);
 for(let j=0;j<8;j++)trim(10.236,9.603+.525*j,19.989,8.198,.034,.047,0x7a442c);
 for(let i of [-1,1])s.box(10.249+3.183*i,6.632,20.467,1.76,13.854,1.303,0xac5e3c);
 s.box(10.244,6.884,20.457,7.189,13.546,.488,0x40515b);
 for(let j=0;j<4;j++)trim(7.79+j*1.629,7.629,20.177,.093,3.79,.158,0x647279);
 trim(10.206,9.492,20.118,7.035,.217,.179,0x899395);
 for(let j=0;j<31;j++)trim(11.319,13.327,15.647+.521*j,15.427,.263,.207,j%4?0x636662:0x464a4d);
 // Further glass curves away behind the stair. An elevated wing
 // bridges between the two blocks, leaving the south exit clear.
 const face=[];
 for(let k=0;k<=10;k++){
  const a=-1.57+1.572*k/10;
  face.push([14.939+6.11*Math.sin(a),6.357+5.882*Math.cos(a)])
 }
 const shell=[...face,[16.166,12.245],[16.166,6.357]];
 s.mass(shell,.213,4.511,1,0x738d98,0x616c75,2);
 for(let k=1;k<face.length;k++){
  const [x,z]=face[k-1],[u,v]=face[k],a=Math.atan2(v-z,u-x);
  trim(x-.05,2.488,z+.069,.077,4.426,.123,0x46525a,a);
  for(let y of [.447,2.942,4.338])trim(.5*(x+u)-.032,y,.5*(z+v)+.065,1.058,.075,.142,0x56636d,a)
 }
 s.box(11.591,19.517,5.118,4.159,12.071,26.046,0xabaeb0);
 for(let i=0;i<11;i++){
  const z=-7.192+i*2.385;
  for(let level=0;level<3;level++){
   const y=13.821+3.903*level;
   WirelessValley.pane(s,9.493,z,2.176,y+1.223,y+3.649,.87,.66,0x9fb3bd,PI*.5);
   trim(9.408,y+1.167,z,.389,.103,2.14,0xc8c8c1);
   trim(9.469,y+2.986,z,.128,.064,2.143,steel);
   trim(9.441,y+2.464,z-.171,.109,2.535,.061,steel);
   if(i%4===level)trim(9.323,y+2.756,z+.396,.413,.119,.937,steel)
  }
  for(let u of [0,.624])trim(9.363,19.44,z+1.142+u,.936,11.916,u?.095:.191,white)
 }
 for(let y of [13.738,17.66,21.542,25.451])s.box(9.366,y,5.173,.933,.272,26.196,white);
 s.box(11.544,13.418,5.155,4.726,.309,26.136,0x495155);
 for(let k=0;k<75;k++)trim(11.541,13.244,-7.591+k*.343,4.748,.097,.069,0x717574);
 s.post(11.781,9.511,1.67,.269,7.844,white);
 s.post(10.112,2.551,15.443,.262,4.814,pale);
 glassPanelMesh(glass,'人文楼 · 内院连廊扶手',.257)
}
function humanities(s){
 lakeForecourt(s);
 humanitiesCourt(s);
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
 humanitiesWindow(s);artsGarden(s);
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

// The end of the lake-facing cantilever is a single tall sheet of blue
// glass. The white grid stops short of that end on the south elevation.
function humanitiesWindow(s){
 const frost=0xe3e5df,zinc=0xaeb9ba,dark=0x415562;
 const x=-104.181,z=-34.64,d=-9.901,u=-60.48;
 const h=10.137,top=24.22,ledge=20.479;
 const outer=rectangle((u+x)/2,(d+z)/2,u-x,d-z),skin=new Batch();
 s.mass(outer,h,.424,0,frost,0x596671);
 s.cap(outer,h-.036,0x696866);
 s.mass(outer,ledge,top-ledge,1,0xc8d6df,0xbdc1c0,2);
 // The rear buffer, tall mullions and tint keep the glass visually distinct
 // from the smaller repeating office bays of the north and east ranges.
 s.block(-79.55,-22.536,38.94,19.291,h+.348,10.152,0,0x283b48);
 for(let j=0;j<16;j++){
  const a=z+.397+j*1.493;
  s.box(-100.137,15.462,a,.181,9.926,.135,j%3===0?0x978c7b:0x6d8089);
  s.box(-100.414,15.907,a,.157,8.75,1.197,[0x314b5d,0x3c5660,0x263e50,0x284660][j%4])
 }
 glassPortal(s,skin,[x,z],[x,d],h+.339,ledge,[h+.52,ledge-.229],1.527,0xc0e2f8,0x567788,.074);
 for(let k=0;k<2;k++){
  const v=k===0?z:d,sign=k===0?-1:1;
  glassPortal(s,skin,[x,v],[u,v],h+.267,ledge,3,1.727,0xcee7fb,dark,.064);
  s.box(-82.348,ledge+.076,v,44.177,.341,.938,frost);
  s.box(-82.348,top-.081,v,44.738,.47,1.14,frost);
  for(let i=0;i<=22;i++){
   const t=lerp(x,u,i/22),whole=!k||i>9;
   if(whole)s.box(t,15.374,v+.268*sign,i%3===0?.295:.145,10.583,1.447,frost);
   else s.box(t,15.374,v+.214,.116,10.571,.254,zinc);
   s.box(t,22.326,v,.206,3.653,1.096,frost)
  }
  s.box(-82.341,h+.211,v,44.293,.522,.902,frost);
  s.box(-72.119,15.338,v+.24*sign,23.347,.314,.995,frost);
  if(k===0)s.box(-93.408,15.338,v+.24*sign,22.333,.309,.999,frost);
  // Recessed blade returns at the lake end.
  s.box(x-.434,15.171,v,.958,10.261,.377,frost);
  s.box(x-.459,15.16,v+.318*sign,.762,9.893,.209,zinc)
 }
 s.box(x-.168,ledge+.063,-22.271,1.548,.525,25.54,frost);
 s.box(x-.123,h+.194,-22.271,1.454,.451,25.436,frost);
 for(let j=0;j<=16;j++){
  const v=lerp(z,d,j/16);
  s.box(x-.347,22.354,v,1.129,3.705,.154,frost);
  if(j%2===0)s.box(x-.167,15.389,v,.209,10.174,.062,0x9cb2b9)
 }
 // A continuous pane reflects the same shoreline as the other glass.
 const image=canvas(512,256),tint=image.createLinearGradient(0,0,0,256);
 for(const [p,c]of [[0,'#172e40'],[.16,'#385878'],[.59,'#20456c'],[.96,'#364b5a'],[1,'#142936']])tint.addColorStop(p,c);
 image.fillStyle=tint;image.fillRect(0,0,512,256);
 for(let i=0;i<16;i++){
  const v=32*i;
  image.fillStyle=i%3?'#7795ac22':'#93c2dc44';image.fillRect(v+.1,0,2.6,256);
  image.fillStyle='#081c2c30';image.fillRect(v+26,0,5,256)
 }
 const m=CampusLight.theatre(new T.MeshLambertMaterial({map:texture(image,true),vertexColors:true,side:T.DoubleSide}));
 const panes=skin.build(m,false,false);panes.name='九龙湖畔 · 人文楼挑窗';
 terraceBorder(s,-82.34,-22.27,43.7,24.74,24.22,false);
 // The oblong skylight is close to the uphill edge, inside the pale
 // maintenance terrace, leaving a broad unbroken area to the west.
 s.box(-82.389,24.303,-22.285,41.726,.148,22.94,0x64686b);
 s.box(-82.241,24.43,-22.613,34.745,.164,17.973,0xe3e4da);
 for(let j=0;j<7;j++){
  const X=-76.439+j*.975;
  s.box(X,24.856,-22.341,.942,.353,10.45,0x909fa4);
  s.box(X,25.063,-22.341,.062,.157,10.521,frost)
 }
 for(let j=-3;j<=3;j++)s.box(-73.516,25.056,-22.339+1.714*j,6.941,.126,.075,frost);
 for(let i=0;i<3;i++){
  const a=-100.373-i*.835;
  s.box(a,24.383,-22.306,.133,.178,19.214,frost);
  s.box(a+.377,24.361,-22.306,.62,.13,19.142,i===1?0x676c47:0x6e7c41)
 }
 for(const v of [-32.559,-12.417]){
  s.box(-82.374,24.32,v,32.767,.178,.643,0x6b7746);
  s.box(-82.374,24.46,v-.39,32.883,.115,.091,frost)
 }
}
