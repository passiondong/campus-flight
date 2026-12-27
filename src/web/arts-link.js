'use strict';
// FASS ridge. AS8 L4, AS6 L2, the central library's L4 landing and
// AS1 L3 form a single path on the OSA accessibility plan. The grades
// between them are inferred. The local frame is the one used by AS8.
const ArtsLink=(()=>{
 const Y=24.299,M=14.763,J=14.239,S=14.763,N=14.239;
 const half=PI/2;
 const shell=0xf1f0e5,edge=0xc8c5ba,pillar=0xe6e5de,white=0xfaf8f2,
  brick=0x9b553b,black=0x242c2e,zinc=0x536266,blue=0x1d3446,
  stone=0xb9b2a7,sand=0xc5b7a1,glaze=0x345052,lime=0x818b51,
  mustard=0xc09836,gold=0xe2ab42,iron=0x514d4a,railTint=0x7d7d74;
 const axis=(x,z,X,Z)=>{
  const w=Math.hypot(X-x,Z-z),c=(X-x)/w,s=(Z-z)/w,t=Math.atan2(s,c);
  const p=(u,v=0)=>[x+c*u-s*v,z+s*u+c*v];
  const q=(u,y,v=0)=>[x+c*u-s*v,y,z+s*u+c*v];
  return {w,c,s,t,p,q}
 };
 function base(s){
  s.x=-357.5;s.z=216.1;s.base=Y;return s
 }
 const shellBox=(s,x,y,z,w,h,d,col,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,col,-s.angle-a);
 const ground=(s,x,z)=>height(...s.pt(x,z))-s.base;
 function grade(d,point){
  const n=d.g,step=d.r*2/(n-1);
  for(let j=0;j<n;j++){
   const z=j*step-d.r;
   if(z<184||z>406)continue;
   for(let i=0;i<n;i++){
    const x=i*step-d.r;
    if(x< -405||x> -184)continue;
    let [u,v]=point(x,z),k=j*n+i;
    // Retain the car park west of AS1. A small wooded rise terminates at
    // the shaded tables. It tapers away before Computing Drive.
    const hill=(u,v,l,w,h,peak)=>{
     const a=Math.min((u-l)/w,(h-u)/w,(v+6)/19,(99-v)/29,(152-u-v*.57)/32);
     return clamp(a,0,1)*peak
    };
    const add=hill(u,v,29,22,123,9.517);
    if(add>0)d.ht[k]=Math.min(375,d.ht[k]+Math.round(add*10))
   }
  }
 }
 function clear(u,v){
  return u>31&&u<44.356&&v> -9&&v<95||
   u>34&&u<95&&v> -13.51&&v<.811||
   u>77&&u<99&&v> -43&&v< -5||
   u> -24&&u<42&&Math.abs(u*.986+v-116.886)<12.834||
   u>27&&u<65&&Math.abs(v-u-59.127)<8.397||
   u>78&&u<147&&Math.abs(u-v-89.611)<14.738
 }
 // One continuous walkable deck with a separate vertical clearance plane.
 function deck(s,r,x,z,X,Z,h,w,col=0xbeb8ac,depth=.365){
  const {w:l,t,q,p}=axis(x,z,X,Z);
  const pos=q(l/2,h-depth/2);
  r.part('tile',...pos,l+.022,depth,w,col,-t);
  r.hit(...q(l/2,h-depth),l+.026,depth,w,true,t);
  r.hit(...q(l/2,h-depth-.091),l+.02,.119,w,false,t);
  shellBox(s,...q(l/2,h-depth-.042),l+.011,.138,w+.015,edge,t)
 }
 // Railings alternate pairs of silver tubes with white concrete ends.
 function fence(s,r,a,b,y,tint=zinc,solid=true){
  const {w,t,p,q}=axis(...a,...b);
  const n=Math.max(2,Math.round(w/1.513));
  if(solid)r.hit(...q(w/2,y),w,1.142,.096,false,t);
  r.beam(q(0,y+1.094),q(w,y+1.094),.068,tint);
  shellBox(s,...q(w/2,y+.13),w,.26,.21,pillar,t);
  for(let h of [.413,.65,.893])r.beam(q(0,y+h),q(w,y+h),.033,tint);
  for(let i=0;i<=n;i++)r.box(...q(w*i/n,y+.618),.05,.931,.057,tint,-t)
 }
 function boards(r,x,y,z,a,w,f,b){
  r.box(x,y,z,w,.637,.081,blue,a);
  for(let k of [-1,1])r.round(x+Math.cos(a)*k*w*.373,y+.524,z-Math.sin(a)*k*w*.373,.026,.441,zinc);
  const draw=(m,v)=>r.print.sign(m[0],x+Math.sin(v)*.049,y,z+Math.cos(v)*.049,w,.634,v,'#142d47','#f4f2df',m[1]);
  draw(f,a);if(b)draw(b,a+PI)
 }
 function soffit(s,r,x,z,X,Z,y,w,tint=mustard,posts=true){
  const {w:l,t,p,q}=axis(x,z,X,Z),h=y+3.371;
  shellBox(s,...q(l/2,h+.147),l+.023,.253,w+.028,white,t);
  r.hit(...q(l/2,h+.02),l,.233,w,false,t);
  shellBox(s,...q(l/2,h+.331),l,.137,w-.424,0xb1b6b5,t);
  // Gridded square enamel panels, with recessed diffuse light fittings.
  r.part('tile',...q(l/2,h),l,.062,w-.086,tint,-t);
  const m=Math.ceil(l/5.833);
  for(let k of [-1,1]){
   const v=k*(w/2-.102);
   for(let off of [0,-.14])shellBox(s,...q(l/2,h+.205+off,v),l,.182,.213,k<0?white:shell,t);
   if(posts)for(let i=0;i<m;i++){
    const u=(i+.524)*l/m,[a,b]=p(u,v-k*.161),bot=ground(s,a,b)-.267;
    const high=h-bot;
    s.box(a,bot+high/2,b,.432,high,.375,pillar,t);
    r.box(a,y+.257,b,.451,.514,.392,0xaaa99f,-t);
    r.box(a,h-.181,b,.521,.352,.452,white,-t)
   }
  }
  for(let j=0;j<=m*2;j++){
   const u=(j+.01)*l/(m*2+.019);
   r.box(...q(u,h-.044),.013,.023,w-.153,0x786737,-t)
  }
  for(let i=0;i<m;i++){
   const u=(i+.503)*l/m;
   r.box(...q(u,h-.047),.714,.05,.682,railTint,-t);
   r.part('lamp',...q(u,h-.078),.581,.026,.56,0xfff8eb,-t);
   for(let j=-2;j<=2;j++)r.box(...q(u+.091*j,h-.101),.016,.034,.595,0xa3a298,-t)
  }
 }
 function junction(s,r,kit){
  const {ramp,guard,strip}=kit;
  const v=-5.933;
  // The ramp in the faculty's picture has tactile strips at both ends,
  // an open left side and a red hose reel on the right-hand pier.
  ramp(r,34.521,v,40.461,v,M,J,3.157,0xbdb2a2);
  for(let [x,y]of [[34.043,M],[40.83,J]]){
   for(let i=0;i<3;i++)for(let j=0;j<22;j++)
    r.round(x+.116*(i-1),y+.016,v+(j-10.5)*.129,.034,.021,0xc9c4b1)
  }
  for(let k of [-1,1]){
   const z=v+k*1.388;
   r.beam([34.551,M+.949,z],[40.422,J+.949,z],.063,0xb1b4b0);
   for(let j=0;j<=4;j++){
    const x=34.561+j*1.463,y=lerp(M,J,j/4);
    r.beam([x,y+.879,z+k*.16],[x,y+.955,z],.039,zinc)
   }
  }
  // Arrivals from AS8 descend before the turn instead of running
  // straight into the edge of the transverse gallery.
  strip(r,40.449,44.001,-9.182,-1.813,J,.463,0xbfb4a8);
  strip(r,34.571,40.461,-9.182,-7.517,J,.463,edge);
  strip(r,34.571,40.455,-4.356,-1.817,J,.463,edge);
  for(const z of [-9.166,-1.932])fence(s,r,[34.562,z],[z< -5?44.021:35.27,z],J,iron);
  for(const z of [-9.087,-2.127]){
   s.box(40.854,J-3.626,z,.581,14.438,.574,white);
   r.box(40.851,J+.163,z,.59,.326,.598,stone)
  }
  let x=40.513;
  r.box(x+.121,J+1.183,-3.493,.35,2.367,1.763,0xd4d1ca);
  r.part('round',x-.191,J+1.33,-3.648,.497,.186,.497,0xa92921,0,0,half);
  r.part('round',x-.292,J+1.33,-3.648,.162,.033,.162,0x9c9b97,0,0,half);
  r.print.sign('FIRE HOSE',x-.071,J+2.037,-3.661,.89,.208,-half,'#b12018','#fff8ea');
  r.hit(x+.076,J,-3.43,.41,2.28,1.65);
  r.box(x,J+1.626,-2.884,.115,3.246,.092,0xb6392d);
  soffit(s,r,34.525,-5.738,44.103,-5.738,J+.326,8.804,shell,false);
  boards(r,41.905,J+2.826,v,-half,3.548,['↑   AS6    /    Central Library','AS1    •    LT 9    •    THE DECK     →'],['AS8     ↑','LIFTS    /    KENT RIDGE CRESCENT']);
  // Green strip flanking the ramp, with a shallow raised planter.
  r.box(37.626,J+.33,-8.439,5.776,.708,1.091,0xafa899);
  const g=courtNursery(s);
  for(let j=0;j<13;j++)g.shrub(35.015+.431*j,J+.763,-8.661,.316,.479,.414,j%3===1?0x82a444:0x54833e,j*1.762);
  g.bind(126)
 }
 // Covered public portion, ending at the facade of AS6 and AS1.
 function arcades(s,r){
  const u=38.446,v=-5.91;
  deck(s,r,43.96,v,62.939,v,J,6.45,0xbab7aa);
  soffit(s,r,44.001,v,62.421,v,J,6.812,0xe4e1d6);
  for(let k of [-1,1]){
   const z=v+k*3.085;
   fence(s,r,[43.996,z],[62.291,z],J);
   if(k>0)fence(s,r,[44,-1.856],[44,z],J);
   shellBox(s,53.131,J-.418,z,18.367,.848,.174,white);
   shellBox(s,53.123,J-.688,z+.083*k,18.357,.102,.136,0xafa595)
  }
  r.box(43.666,J-.721,-5.493,.613,.647,7.354,white);
  deck(s,r,39.632,-1.842,39.632,1.943,J,8.732,0xb6ac9a);
  fence(s,r,[44.012,-1.831],[44.012,1.972],J);
  fence(s,r,[44.012,1.973],[41.467,1.973],J);
  deck(s,r,u,1.911,u,40.117,N,6.272,0x8c8277);
  soffit(s,r,u,-1.662,u,40.126,N,6.715,mustard);
  soffit(s,r,42.839,-1.689,42.839,1.891,N,2.066,mustard,false);
  for(let k of [-1,1]){
   const x=u+k*3.017;
   fence(s,r,[x,k<0?-1.839:1.869],[x,40.094],N);
   shellBox(s,x,N-.497,19.137,.218,.964,42.183,white);
   shellBox(s,x+k*.092,N-.696,19.141,.089,.089,42.182,edge);
   for(let j=0;j<7;j++){
    let z=1.311+j*5.994;
    shellBox(s,x,N-1.028,z,.326,.543,.492,edge)
   }
   const v=u+k*2.613;
   r.box(v,N+.011,21.03,.12,.013,37.83,0x605748)
  }
  r.box(39.097,N-.422,1.896,6.935,.824,.173,white);
  boards(r,u,N+2.813,2.908,PI,3.471,['↑    AS1     /     LT 9','THE DECK     •     FASS'],['←   AS8          AS6   →','CENTRAL LIBRARY     →']);
  // Picnic tables on the inside of the colonnade overlook the bank.
  for(let i=0;i<6;i++){
   const x=40.138,z=6.672+i*5.826;
   const e=i%5===1?0x585448:0x4b5047;
   for(let k of [-1,1]){
    r.box(x,N+.375,z+k*.857,.169,.742,.133,black);
    r.box(x,N+.364,z+k*.857,1.824,.081,.131,black);
    for(let l of [-1,1])r.box(x+.789*l,N+.219,z+k*.857,.122,.424,.138,black);
    r.wood(x+.777*k,N+.449,z,.378,.091,2.374,0x584e37)
   }
   for(let a=-2;a<=2;a++)r.wood(x+a*.163,N+.775,z,.157,.086,2.51,e);
   r.hit(x,N,z,1.811,.805,2.431);
   for(let j of [-1,1]){
    const v=z+.516*j;
    r.action(x-.782,N,v,1.45,'坐在连廊的长凳上',()=>Venues.sit(r.v(x-.806,N+1.291,v),r.site.angle-half,true),.194,.146)
   }
   if(i===1||i===4){
    r.wood(x-.044,J+.842,z,.376,.071,.281,0x4c7b78);
    r.box(x-.048,J+.877,z,.392,.017,.291,0xe0d7be);
    EducationCentre.cup(r,x-.216,J+.829,z-.321)
   }
  }
  for(let [k,x,z] of [[1,40.753,37.835],[-1,35.975,20.653]]){
   r.box(x,J+1.441,z,.163,2.836,1.391,0x284459);
   r.print.sign(k>0?'AS1':'AS8',x-.088*k,J+1.85,z,1.216,.721,-k*half,'#243b55','#ffffff',k>0?'LEVEL   3':'LEVEL   4');
   for(let j=0;j<3;j++)r.box(x-.081*k,J+1.117-j*.173,z,.056,.082,1-j*.204,j===0?0xffb45d:0xe7ecf0)
  }
 }
 // A short dogleg at the external lift. Coordinates of the far landing
 // follow the CLB grid (same rotation, origin translated 64.06, -80.44).
 function toForum(s,r){
  const x=82.583,X=92.895;
  const part=(x,z,X,Z,roof=true)=>{
   deck(s,r,x,z,X,Z,S,4.227,0xbab4a6);
   if(roof)soffit(s,r,x,z,X,Z,S,4.547,0xe6e3d6,false)
  };
  const z=-24.229;
  part(x,-10.054,x,z);
  part(x,z,X,z);
  part(X,z,X,-40.82);
  // Turn below the library's south balcony. It has its own parapet.
  // Mitered fasciae carry on around the two exterior corners.
  for(let u of [x,X]){
   deck(s,r,u,z-2.137,u,z+2.137,S-.012,4.277,sand);
   shellBox(s,u,S+3.632,z,4.57,.243,4.574,shell)
  }
  for(let k of [-1,1]){
   const u=x+2.053*k,v=z+2.053*k,f=X+2.053*k;
   const chain=[[u,-10.108],[u,v],[f,v],[f,-40.746]];
   for(let i=1;i<chain.length;i++){
    const a=chain[i-1],b=chain[i];
    fence(s,r,a,b,S);
    const m=axis(...a,...b);
    shellBox(s,...m.q(m.w/2,S-.377),m.w+.114,.742,.212,shell,m.t);
    shellBox(s,...m.q(m.w/2,S+3.482),m.w+.14,.37,.182,shell,m.t);
    const num=Math.ceil(m.w/6.3);
    for(let j=0;j<num;j++){
     const [xx,zz]=m.p(j*m.w/num);
     s.box(xx,S+1.696,zz,.235,3.459,.225,pillar,m.t)
    }
   }
  }
  for(let [u,v] of [[x,-17.537],[x,z],[X,z],[X,-32.877]]){
   const bot=ground(s,u,v)-.35,ht=S-bot;
   s.box(u,bot+ht*.5,v,.592,ht,.602,shell);
   shellBox(s,u,S-.655,v,2.076,.616,1.195,edge)
  }
  boards(r,86.692,S+2.764,z,-half,3.083,['←   Central Library','FORUM   /   LIFT'],['AS6    →','LEVEL   2']);
  boards(r,x,S+2.758,-12.715,0,3.463,['↑   Central Library','FORUM   /   EXTERNAL  LIFT'],['AS6    •    LEVEL 2','AS8    →       ←   LT14']);
  boards(r,X,S+2.754,-38.998,0,3.403,['Central Library    ←','FORUM   /   LIFT    ↑'],['AS6     /     AS8     ↑','FACULTY OF ARTS AND SOCIAL SCIENCES'])
 }
 class Walk extends EducationCentre.Atrium{
  constructor(s,name,cx,cz,hw,hd,y){
   super(s,name,239,cx,cz,y);
   this.viewBounds=[cx,y,cz,hw,hd]
  }
  recipe(){return 'arts-galleries-1'}
  contains(p){
   const [x,y,z,w,d]=this.viewBounds;
   if(Math.abs(p.x-x)>w||Math.abs(p.z-z)>d||p.y<y-.12||p.y>y+4.052)return false;
   // Don't capture visitors walking through the trees on the hillside.
   return p.x>35.141&&p.x<41.551&&p.z<80&&p.z>0||
    p.x>34.712&&p.x<89.119&&p.z< -2.63&&p.z> -9.447||
    p.x>80.157&&p.x<95&&p.z< -9.218&&p.z> -40.651||
    p.x>81.211&&p.x<137.532&&Math.abs(p.x-p.z-93.882)<4.112||
    p.x> -18&&p.x<39.59&&Math.abs(p.x+p.z-116.88)<3.244
  }
  illuminate(k){
   return `
    vec2 here=roomPos.xz;
    float v=roomPos.y-cdeOrigin.y;
    vec3 nWorld=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float hemi=.743+.124*nWorld.y-.05*nWorld.z+.08*nWorld.x;
    float covered=smoothstep(-.35,.201,v)*(1.-smoothstep(3.5,4.151,v));
    float stripes=pow(.525+.474*cos(here.y*1.064),4.);
    float warm=smoothstep(-1.,2.,here.y)*(1.-smoothstep(44.,50.,here.x));
    vec3 glow=mix(vec3(.906,.984,1.),vec3(1.,.852,.632),warm);
    float day=1.-insideNight;
    float light=.079+day*.27+(.09+.194*stripes)*(.49+.538*insideNight);
    outgoingLight=outgoingLight*mix(.628,.419,covered)+hemi*diffuseColor.rgb*glow*light;
   `
  }
 }
 function bridge(s){
  base(s);
  const r=new Walk(s,'FASS · AS8 / AS1 / AS6',59.34,.1,37.252,45.637,J);
  junction(s,r,ArtsForum);arcades(s,r);toForum(s,r);
  r.finish()
 }
 return {bridge,grade,clear,Walk,base,deck,soffit,axis,ground,shellBox,fence,boards}
})();
