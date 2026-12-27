'use strict';
// Science Drive 2. The S9 facade has two projecting bands which
// wrap the same corner. The break aligns with the elevated bridge
// in the photograph from the Frontier side (NUS green finance, 2021).
const WetSciences=(()=>{
 const {white,silver,slate,shade,steel,ink,support}=Tahir;
 const pewter=0x87919b,glass=0x254461,dark=0x1e2938,smoke=0x556273,edge=0xf0f1ef;
 const Y=10.462,H=4.155,top=16*H+1.307,lip=H*5,fl=-51.059,ex=-48.661;
 const axis=(s,y=Y)=>{s.x=Tahir.X;s.z=Tahir.Z;s.base=y;return s};
 function prep(b){b.h=top+.772;b.l=16;b.s=1;b.cdeDatum=Y;delete b.doorHint}
 // Continuous glazing, with one UV cell per mullion/floor.
 function panes(s){
  const b=new Batch();
  const face=(x,z,u,v,y,h,n,j,a=0,v0=0)=>{
   let A=s.v(x,y,z),B=s.v(u,y,v),C=s.v(u,y+h,v),D=s.v(x,y+h,z);
   b.tri(A,B,C,white,[a,v0,a+n,v0,a+n,v0+j]);b.tri(A,C,D,white,[a,v0,a+n,v0+j,a,v0+j])
  };
  function cube(x,z,w,d,y,h,n,j,a=0,t=0){
   const l=x-w/2,r=x+w/2,f=z-d/2,v=z+d/2,k=Math.max(1,Math.round(n*d/w));
   face(r,f,l,f,y,h,n,j,a,t);
   face(l,f,l,v,y,h,k,j,a+n,t);
   face(l,v,r,v,y,h,n,j,a+n+k,t);
   face(r,v,r,f,y,h,k,j,a+n+k+n,t)
  }
  function finish(style=true){return TahirSkin.install(b,'S9 · ventilated curtain wall',style)}
  return {face,cube,finish}
 }
 // Quarter-arc casing formed in the vertical plane. Adjacent bands
 // share joints, so a raking shadow follows the rolled top of the trim.
 function arc(s,x,z,y,signX,signY,depth,th,R,side='x',col=edge){
  const p=(rad,a,t)=>{
   let u=rad*Math.cos(a)*signX,v=rad*Math.sin(a)*signY;
   return side==='x'?s.v(x+u,y+v,z+t):s.v(x+t,y+v,z+u)
  };
  const q=(a,b,c,d,tone=col)=>s.tops.quad(a,b,c,d,tone,1,1,s.i);
  for(let i=0;i<11;i++){
   let a=PI*.5*i/11,b=PI*.5*(i+1)/11;
   const A=p(R,a,0),B=p(R,b,0),C=p(R,b,depth),D=p(R,a,depth);
   const e=p(R-th,a,0),f=p(R-th,b,0),g=p(R-th,b,depth),h=p(R-th,a,depth);
   q(A,B,C,D);q(A,B,f,e);q(C,D,h,g);q(e,f,g,h,0xbfc0bd);
   if(i%5===0)q(p(R+.005,a,0),p(R+.005,a+.009,0),p(R+.005,a+.009,depth),p(R+.005,a,depth),0x949da3)
  }
 }
 function screen(s,x,z,width,angle,low,high,count,col,bars=5){
  const c=Math.cos(angle),sn=Math.sin(angle);
  for(let j=0;j<count;j++){
   let y=lerp(low,high,(j+.5)/count);
   support(s,x,y,z,width,.077,.258,j%3?col:0xa9b2b9,angle)
  }
  for(let j=0;j<=bars;j++){
   let d=(j/bars-.5)*width;
   support(s,x+c*d,(low+high)*.5,z+sn*d,.078,high-low,.263,0x626c73,angle)
  }
 }
 function frame(s,b,lo,hi,short=false){
  const X=ex+.244,Z=fl-.388,L=X-12.976,V=Z+11.297,th=.941,R=1.371;
  const grid0=lo+.9,grid1=hi-.78,H=hi-lo,n=short?3:11;
  const box=(x,y,z,w,h,d,c)=>support(s,x,y,z,w,h,d,c);
  const bodyY=lo+.31;
  // A projecting return on both elevations, glazed through the break.
  s.block(X-6.925,Z+5.874,12.481,10.117,bodyY,H-.876,0,dark,steel);
  b.face(X-.439,Z+.618,L+.629,Z+.618,bodyY,H-1.056,8,n,14);
  b.face(X-.313,V-.739,X-.313,Z+.417,bodyY,H-.913,7,n,38);
  b.face(L+.46,Z+.531,L+.46,V-.394,bodyY,H-.813,7,n,65);
  for(let j=0;j<=n;j++){
   let y=lerp(grid0,grid1,j/n);
   box(X-.239,y,Z+5.421,.168,.143,10.07,0x8a939e);
   box(L+6.43,y,Z+.548,11.695,.128,.224,0x757e85)
  }
  for(let i=0;i<7;i++)box(X-.209,(lo+hi)/2,Z+1.166+i*1.507,.127,H-.965,.065,silver);
  // Shadow recess and fine blade screen, only across part of the end.
  screen(s,L+6.592,Z+.283,11.87,0,grid0,grid1,short?24:105,0x818d97,8);
  screen(s,X-.109,V-2.921,4.792,PI*.5,grid0,grid1-(short?0:3.766),short?22:97,0x959c9e,3);
  box(X-th/2,(lo+hi)/2,Z+th/2,th,H-R*2,th,edge);
  box(L+th/2,(lo+hi)/2,Z+th/2,th,H-R*2,th,white);
  box(X-th/2,(lo+hi)/2,V-th/2,th,H-2*R,th,white);
  for(let j of [-1,1]){
   let y=j<0?lo+th/2:hi-th/2,ctr=j<0?lo+R:hi-R;
   const w=X-L-2*R,d=V-Z-2*R;
   box((X+L)/2,y,Z+.335,w+.024,th,1.421,j<0?shade:white);
   box(X-.324,y,(V+Z)/2,1.263,th,d+.018,j<0?0xdbdcd9:edge);
   arc(s,X-R,Z-.336,ctr,1,j,11.291,th,R);
   arc(s,L+R,Z-.356,ctr,-1,j,1.324,th,R);
   arc(s,X+.315,Z+R,ctr,-1,j,-12.354,th,R,'z');
   if(short||j<0)arc(s,X+.308,V-R,ctr,1,j,-1.342,th,R,'z');
   if(j<0){
    box((X+L)/2,y,(V+Z)/2,X-L-R*2,th,V-Z-.104,0xc9cbc8);
    for(let i=0;i<9;i++)box(L+1.671+i*1.18,lo-.008,(V+Z)*.5,.021,.017,V-Z-.3,silver)
   }
  }
  for(let j=0;j<(short?7:21);j++){
   const y=lerp(lo+2.129,hi-2.129,j/(short?6:20));
   box(X+.007,y,Z+.434,.027,.025,.816,0x98a2ab)
  }
  if(!short){
   box(X-.281,hi-2.468,Z+4.996,.271,3.612,7.96,0xaaafb0);
   for(let k=0;k<8;k++)box(X-.126,hi-2.723,Z+1.624+.988*k,.045,3.264,.042,0x667582);
   s.sign('S9',X+.023,hi-2.661,Z+3.878,3.189,2.74,'#29374b',PI/2);
   // Folded aluminium hood above the signage, with the dark slats
   // behind it. The centre line rises above the rear parapet.
   for(let j=0;j<9;j++)box(X-.563,hi-.981,Z+1.269+j,1.46,.184,.126,steel);
   box(X-1.348,hi-.144,Z+4.768,3.018,.714,7.657,edge);
   for(let j=0;j<13;j++){
    const t=j/12;
    box(X-.487,hi-5.09+4.131*t,V-.756-.427*t-1.375*t*t,.971,.473,.967,edge)
   }
  }
 }
 function tower(s,b){
  const hi=top-1.263,west=-104.134,l=-68.826,n=-64.332,south=-9.421;
  const back=[[-104.401,-50.48],[-103.66,-54.719],[-101.119,-59.287],[-97.627,-62.313],[-93.586,n],[l,n],[l,-51.181],[-66.199,-50.802],[-66.199,south],[west,south]];
  const lo=4.973;
  s.mass(back,lo,hi-lo,0,0x1f3549,0xa4aaae);
  for(let i=0;i<back.length;i++){
   const p=back[i],q=back[(i+1)%back.length];
   const dx=q[0]-p[0],dz=q[1]-p[1],w=Math.hypot(dx,dz),nx=.087*dz/w,nz=-.087*dx/w;
   const a=p[0]+nx,c=p[1]+nz,u=q[0]+nx,v=q[1]+nz;
   b.face(a,c,u,v,lo,hi-lo,Math.round(w/1.503),15,5*i);
   for(let y of [lo-.26,lo+4.155,lo+8.31,hi-4.04,hi])
    support(s,(a+u)/2+nx,y,(c+v)/2+nz,w+.252,.528,.383,y<15?white:pewter,Math.atan2(dz,dx))
  }
  s.mass([[-103.298,-49.276],[-102.687,-54.668],[-97.617,-60.683],[-92.589,-62.304],[-70.725,-62.304],[-67.523,-42.317],[-67.444,-10.871],[-103.236,-10.771]],-3.219,8.321,1,0x6e7779,0x899094,5);
  s.block(-59.039,-39.491,18.387,19.993,4.329,56.85,0,0x283443,0x829099);
  b.cube(-59.069,-39.569,18.717,20.411,4.45,56.98,14,14,3);
  // Vertical strip of plant screens, flush at the rear. Light on
  // the outside lip of the white casings, silver at the grille.
  support(s,-49.478,34.853,-34.817,.716,61.232,10.74,pewter);
  screen(s,-49.071,-34.82,10.632,PI/2,4.327,65.421,166,0x8b9298,9);
  for(let j=0;j<8;j++)support(s,-48.874,34.325,-39.335+1.31*j,.185,61.866,.069,steel);
  support(s,-54.922,63.382,-36.012,11.328,4.843,13.327,smoke);
  support(s,-59.44,hi-3.463,-42.28,17.498,1.011,14.716,pewter);
  frame(s,b,5.871,18.86,true);frame(s,b,22.971,top+.328);
  // Four offset glass protrusions along the long elevation. Adjacent
  // frames have a common sill reveal and a narrow zinc perimeter.
  const face=(p,q,py,hh,depth,tint)=>{
   s.block((p+q)*.5,n-depth*.5,q-p,depth,py,hh,0,0x1e2f45,steel);
   b.cube((p+q)*.5,n-depth*.5,q-p+.173,depth+.214,py+.051,hh-.092,Math.round((q-p)/1.57),Math.round(hh/H),tint);
   for(let y of [py,py+hh])support(s,(p+q)*.5,y,n-depth*.53-.017,q-p+.331,.231,depth+.431,y===py?0xe2e2dd:silver);
   for(let x of [p-.071,q+.071])support(s,x,py+hh*.5,n-depth-.108,.128,hh,.131,0xb3bcc1);
   let k=Math.round((q-p)/1.688);
   for(let i=1;i<k;i++)support(s,lerp(p,q,i/k),py+hh*.5,n-depth-.119,.071,hh,.133,silver)
  };
  face(-83.951,-73.543,lo+11*H,2*H,1.784,8);
  face(-98.144,-87.572,lo+8*H,3*H,1.649,9);
  face(-93.189,-81.822,lo+5*H,3*H,1.841,10);
  face(-98.617,-88.574,lo+2*H,3*H,1.586,11);
  for(let k=0;k<18;k++){
   const x=-93.438+1.436*k;
   support(s,x,hi-1.804,n-.192,1.387,3.497,.183,0x6c7478);
   support(s,x,hi-1.771,n-.296,.041,3.59,.028,smoke)
  }
  s.block(-85.179,-35.143,29.327,44.63,hi,1.366,0,0x899094,0xa5a7a5);
  for(let j=0;j<5;j++)for(let k=0;k<3;k++){
   let x=-94.178+8.774*k,v=-50.748+7.633*j;
   support(s,x,hi+1.982,v,5.998,1.368,4.726,steel);
   for(let l of [-1,1]){
    s.post(x+1.503*l,hi+2.777,v,1.306,.237,0xbabbb8);
    s.post(x+1.503*l,hi+2.898,v,1.166,.111,0x333e46)
   }
  }
 }
 function crossing(s,b){
  const low=18.967,high=22.908;
  b.cube(-54.945,-45.743,12.32,10.126,low,high-low,8,1,51);
  const link=[[-49.31,-39.747],[-49.313,-29.572],[-49.213,-27.147],[-48.844,-24.975],[-48.366,-22.714],[-48.119,-20.878],[-48.081,-17.338]];
  for(let i=0;i<link.length-1;i++){
   let [x,z]=link[i],[u,v]=link[i+1],len=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x),w=6.417;
   let h=low-.15-i*.063,t=high-i*.071;
   s.box((x+u)/2-w/2,(t+h)/2,(z+v)/2,len+.167,t-h,w,0x222e3d,a);
   for(let [y,d,c]of [[h,.974,white],[t,.672,white]])support(s,(x+u)/2-w/2,y,(z+v)/2,len+.184,d,w+.708,c,a);
   for(let j=0;j<11;j++)support(s,(x+u)/2+.202,h+.736+j*.272,(z+v)/2,len+.169,.117,.297,0x76818b,a);
   support(s,x+.199,h+1.979,z,.159,3.364,.133,pewter)
  }
  // Open two-storey recess on the canteen approach. Keep a clear
  // line under the elevated glass pavilion, along the recessed doors.
  for(let x of [-60.233,-51.222])for(let v of [-49.289,-41.416]){
   s.box(x,2.251,v,1.164,7.43,1.161,0xadafaf);
   support(s,x,.579,v,1.296,1.61,1.326,smoke)
  }
  s.block(-58.414,-34.323,15.16,8.315,-1.949,7.84,0,dark,smoke);
  b.cube(-58.413,-34.313,15.294,8.437,.234,5.703,9,1,45);
  for(let j=0;j<10;j++)support(s,-50.684,2.86,-38.387+.854*j,.141,5.83,.078,silver);
  for(let z of [-43.32,-29.743])support(s,-58.22,5.297,z,16.65,.434,.681,shade);
  support(s,-50.248,4.051,-35.05,2.29,.176,6.41,silver);
  support(s,-50.425,3.403,-35.05,.374,.876,2.67,0x203250);
  s.sign('S9',-50.222,3.413,-35.059,1.211,.643,'#f5f4eb',PI*.5)
 }
 function build(s){
  axis(s);
  const b=panes(s);
  tower(s,b);crossing(s,b);b.finish();return true
 }
 return {prep,axis,panes,build,screen}
})();
