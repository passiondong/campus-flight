'use strict';
// The Deck · FASS canteen. Four public CHS virtual tour views at different
// heights. The roof is a pair of fans around a ring of clerestory lights.
// Stall names and food are illustrative. Slopes are inferred from photos
// and the changing floor numbers on the campus access plan.
const DeckHouse=(()=>{
 const {axis,deck,boards,ground,shellBox:box,fence,soffit}=ArtsLink;
 const {plate,glazing,rail,steps,line}=EducationCentre;
 const X=-339.815765,Z=367.623432,Y=37.628,A=-.463,c=Math.cos(A),s=Math.sin(A);
 const J=0,L=-1.956,U=3.508,N=.91,R=7.996,half=PI/2;
 const white=0xf5f4ec,chalk=0xece9dc,cement=0xb8b3a7,straw=0xc6b399,stone=0x958f82,
  iron=0x333a3d,ash=0x4e5757,ink=0x253337,gold=0xe2ad3f,lime=0xb5c152,
  jade=0x316046,steel=0x8a9291,flame=0xa95433,teal=0x235759;
 const frame=q=>{q.x=X;q.z=Z;q.base=Y;return q};
 function uv(x,z){return [(x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s]}
 const seen=new WeakSet();
 function prepare(d){
  if(d.k!=='nus'||seen.has(d))return;
  seen.add(d);
  const n=d.g,step=2*d.r/(n-1);
  for(let i=0;i<n;i++){
   const x=i*step-d.r;
   if(Math.abs(x-X)>89)continue;
   for(let j=0;j<n;j++){
    const z=j*step-d.r;
    if(Math.abs(z-Z)>88)continue;
    const [u,v]=uv(x,z),k=j*n+i;
    // Raise the campus side of the hill, preserve the road and trail
    // encircling the lower apron. No changes to the Computing Drive grade.
    const delta=clamp(Math.min((u+26)/20,(58-u)/28,(30-v)/26,(v+71)/30),0,1);
    if(delta>0)d.ht[k]=Math.max(d.ht[k],Math.round(lerp(d.ht[k],337,delta*delta*(3-2*delta))))
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>79||Math.abs(z-Z)>88)return false;
  const [u,v]=uv(x,z);
  return Math.hypot(u*.933,v)<34.49||u> -19&&u<21&&v> -62.037&&v< -6||
   u>26&&u<47&&v> -12.707&&v<7.036||u> -13&&u<9&&v>25&&v<37.663
 }
 const radial=(a,d=1)=>[Math.cos(a)*d,Math.sin(a)*d];
 const arc=(a,b,d,n)=>Array.from({length:n+1},(_,i)=>radial(lerp(a,b,i/n),d));
 const loop=(d,n=48)=>arc(0,tau,d,n).slice(0,-1);
 const north=[[-17.213,-23.642],[-13.237,-25.513],[-4.474,-24.672],[5.153,-26.176],
  [16.313,-24.619],[22.314,-19.531],[28.187,-10.819],[29.464,-5.971],
  [37.589,-6.173],[38.629,5.153],[27.161,6.346],[26.829,6.834]];
 const lower=[[26.829,6.834],[23.824,11.647],[20.219,15.077],[13.925,17.55],[17.439,28.673],
  [12.857,31.018],[8.502,32.491],[3.68,32.509],[-.631,31.51],[-7.186,29.697],
  [-13.241,27.23],[-17.519,24.251],[-20.95,20.715],[-25.409,13.557],[-28.424,6.834]];
 const west=[[-30.823,1.871],[-18.016,-3.302]];
 const all=[...north,...lower.slice(1),...west];
 const path1=[...north,...[[-28.424,6.834],...west]];
 const upSouth=[[12.859,-15.137],[18.27,-18.486],[22.416,-18.844],[27.786,-10.796],
  [29.143,-4.939],[37.488,-6.212],[38.371,5.147],[26.956,6.321],[23.716,11.478],
  [20.194,14.836],[13.784,17.424],[8.131,15.281],[7.288,10.391],[7.437,4.014],
  [10.128,-1.255],[10.53,-4.242],[14.66,-4.242],[14.66,-8.418],[10.503,-8.418]];
 function flat(r,s,p,y,thick=.381,col=straw,top=0xdecfb6){
  plate(s,p,[],y-.024,thick,top,chalk,cement,false);
  // Retain the absolute UV origin on adjoining floor pieces. Darker
  // outside border and a pale centre correspond to the two tile colours.
  const tri=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[]);
  for(let f of tri){
   const pts=f.map(j=>p[j]);
   const topRing=pts.map(v=>s.pt(...v));
   addShape(topRing,Y+y-.302,Y+y,()=>Y+y);
   addShape(topRing,Y+y-thick-.114,Y+y-thick+.014)
  }
 }
 class Dining extends EducationCentre.Atrium{
  constructor(s){
   super(s,'The Deck · Arts and Social Sciences',149,1.852,.951,0);
   this.staticMeals=[];this.crowd=[];
   this.viewBounds=[1.15,-2.371,-11.076,43.765,48.174]
  }
  update(dt,p,inside){
   this.ceilingFans?.(dt,Math.hypot(p.x,p.z)<65);
   if(this.skylight)this.skylight.color.setHex(lights==='night'?0x585249:lights==='gold'?0xe5cdaf:0xcac6bb);
   if(Wardrobe.ready&&inside&&MealProps.room!==this)MealProps.prepare(this);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  geometry(k){
   if(k==='stool')return new T.CylinderGeometry(1,1,1,12);
   if(k==='rod')return new T.CylinderGeometry(1,1,1,6,1,true);
   if(k==='shade')return new T.CylinderGeometry(.581,1,1,12);
   if(k==='dish')return new T.CylinderGeometry(1,.651,1,11);
   if(k==='ball')return new T.SphereGeometry(1,8,5);
   return null
  }
  recipe(){return 'arts-deck-meal-1'}
  contains(p){
   if(p.y<L-.523||p.y>R)return false;
   return p.x> -31.39&&p.x<39.07&&p.z> -26.883&&p.z<33.381&&
    (Math.hypot(p.x,p.z)<29.2||p.x> -25&&p.x<18&&p.z>15||
     p.x>15&&p.z<6.954||p.x< -19.7&&p.z> -3.624&&p.z<15.917)
  }
  lit(x,y,z,w,d,col){this.lamp(x,y,z,w,.031,d,col)}
  shade(x,y,z,...args){super.shade(x,0,z,...args)}
  grain(k){
   if(k==='floor'||k==='slab')return `{
    vec2 st=roomPos.xz+roomPos.y*.00001;
    vec2 index=floor(st*2.514);
    vec2 uv=abs(fract(st*2.514)-.5);
    vec2 L=smoothstep(.485-fwidth(st)*1.148,.502+fwidth(st)*1.148,uv);
    float seam=max(L.x,L.y);
    float tileTone=fract(sin(dot(index,vec2(127.13,263.41)))*7614.79);
    diffuseColor.rgb*=1.016-.213*seam-.066*tileTone;
    diffuseColor.rgb*=.869+.283*texture2D(roomSurface,st*.216).r;
   }`;
   return super.grain(k)
  }
  illuminate(k){return `
   vec2 p=roomPos.xz;
   float radius=length(p);
   float day=1.-insideNight;
   float y=roomPos.y;
   float under=1.-smoothstep(-2.6,-1.92,y);
   float ring=1.-smoothstep(4.418,10.31,radius);
   float top=smoothstep(3.349,4.,y);
   float edge=smoothstep(13.,26.,radius);
   float high=(1.-smoothstep(-1.967,1.73,y))*smoothstep(3.158,11.361,p.y);
   float canteen=smoothstep(7.6,9.717,p.x)*(1.-smoothstep(14.,18.,p.y));
   float green=top*canteen;
   float warm=.167+.168*cos(p.x*.972)*cos((p.y+1.427)*1.333);
   float bulbs=.53+.43*cos(p.x*1.542)*cos(p.y*1.453);
   float sunlight=day*(.553+.159*insideGold);
   vec3 a=vec3(1.,.921,.791);
   vec3 b=mix(vec3(.855,.953,1.),a*.966,insideGold);
   vec3 light=b*sunlight*(.298+.593*edge+.861*ring-.286*canteen*(1.-top));
   light+=a*(.187+.315*bulbs+.076*warm)*(.614+.537*insideNight);
   light+=green*(vec3(.129,.195,.058)+a*.135*bulbs);
   light+=b*high*sunlight*.147;
   vec3 nWorld=normalize((vec4(normal,0.)*viewMatrix).xyz);
   float hemi=.818+.152*nWorld.y+.048*nWorld.x+.042*nWorld.z;
   vec2 st=.5+vec2((p.x-cdeOrigin.x)/51.2,(cdeOrigin.z-p.y)/102.4);
   float wall=smoothstep(.0,.039,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
   float floorLight=(1.-smoothstep(.04,.52,min(abs(y),min(abs(y+1.956),abs(y-3.508)))))*wall;
   float ao=mix(1.,texture2D(shadeLow,st).r,floorLight*.816);
   outgoingLight=(outgoingLight*(.357+.243*edge)+hemi*light*diffuseColor.rgb)*ao*(1.-.461*under);
   `}
 }
 // Layered roof. The outer fan is lower on the downhill side and
 // terminates under a row of daylight louvres.
 function solar(s,x,z,a,w,d,y){
  const c=Math.cos(a),si=Math.sin(a),f=(u,v)=>[x+c*u-si*v,z+si*u+c*v];
  const item=(u,v,W,D,h,t,C)=>{const [px,pz]=f(u,v);box(s,px,h,pz,W,t,D,C,a)};
  item(0,0,w+.18,d+.118,y+.082,.164,0x777d78);
  item(0,0,w,d,y+.213,.119,0x1e303b);
  const m=Math.ceil(w/1.172),n=Math.ceil(d/1.698);
  for(let j=0;j<=m;j++)item(lerp(-w*.5,w*.5,j/m),0,.048,d+.046,y+.289,.051,silver);
  for(let j=0;j<=n;j++)item(0,lerp(-d*.5,d*.5,j/n),w+.026,.051,y+.289,.053,0x707675)
 }
 function sunroof(s,r){
  // Between the circular rooflight and the edge, two radii of separate
  // PV tables reflect the irregular outline of the roof as seen from above.
  const edgeRoof=[[-17.005,-23.552],[-5.133,-24.462],[4.536,-25.956],[15.327,-24.623],[21.917,-19.502],
   [28.268,-10.477],[29.889,-4.796],[27.192,6.335],[24.279,10.662],[20.227,15.105],[14.77,18.876],
   ...arc(.968,2.444,23.97,12),[-19.899,13.547],[-18.021,-3.19]];
  plate(s,edgeRoof,[loop(7.228,48)],R,.39,0xd4d3c7,snow,white,false);
  const outside=[[12.723,17.653],...lower.slice(4),[-30.873,1.989],[-17.893,-3.715],[-17.247,3.713],
   ...arc(2.924,.968,18.007,21)];
  // Carve the central space out of the lower roof and avoid a second
  // ceiling in the clerestory. The rim rises in front of a high slot.
  plate(s,outside,[],5.827,.387,0xbdbdb8,white,wallGrey,false);
  for(let j=0;j<14;j++){
   const a=tau*(j+.3)/14;
   const [x,z]=radial(a,11.527);
   solar(s,x,z,a+half,4.228,5.067,R);
   if(Math.cos(a)<-.729)continue;
   const [u,v]=radial(a,19.428);
   solar(s,u,v,a+half,7.372,4.616,R)
  }
  for(let j=0;j<5;j++){
   const a=.571+.452*j,[x,z]=radial(a,26.43);
   if(j===0||j===4)continue;
   solar(s,x,z,a+half,6.677,5.083,5.856)
  }
  for(let [a,b]of [[-17.831,-3.861],[-15.768,7.481],[-13.891,-18.116]]){
   box(s,a,R+.477,b,2.633,.895,4.141,0xc9c5b4);
   for(let i of [-1,1])s.f.post(...s.v(a,R+.976,b+i*1.048),.816,.124,ash)
  }
  const h=1.421;
  for(let i=0;i<48;i++){
   const a=i*tau/48,b=(i+1)*tau/48;
   const node=(f,d,y)=>s.v(...xyz(f,d,y));
   const lo=R+.978;
   // Glazed, faceted cap, with a central painted hub and narrow steel ribs.
   const p=(angle,j)=>node(angle,7.247*(1-j/5),lo+h*(1-(1-j/5)**2));
   for(let j=0;j<5;j++){
    const col=j%2?0x91a9aa:0x798f94;
    s.tops.tri(p(a,j),p(b,j+1),p(b,j),col,undefined,s.i);
    if(j<4)s.tops.tri(p(a,j),p(a,j+1),p(b,j+1),col,undefined,s.i)
   }
   const [x,z]=radial(a,7.219);
   const [xx,zz]=radial((a+b)/2,7.205);
   if(i%3===0){
    s.post(x,R+.337,z,.097,1.693,white);
    r.beam([x,lo+.079,z],[0,lo+h,0],.046,0xc7d1d3)
   }
   r.part('glass',xx,R+.453,zz,.962,1.334,.059,0xd4f0f0,half-(a+b)/2);
   box(s,xx,R+.955,zz,.986,.237,.304,snow,(a+b)/2+half);
   box(s,xx,R-.197,zz,1.013,.462,.299,white,(a+b)/2+half);
   if(i%3===0)r.part('lamp',xx,R-.136,zz,.972,.04,.152,0xd9f1fb,half-(a+b)/2)
  }
  s.f.post(...s.v(0,R+2.418,0),.67,.183,silver)
 }
 function xyz(a,d,y){const [x,z]=radial(a,d);return [x,y,z]}
 const wallGrey=0xbcb8ad,snow=0xffffff,silver=0xabb2ad;
 function basement(s,r){
  const beam=0xada89c;
  // Upper apron and half-level below the big lettered fascia.
  flat(r,s,path1,J,.478,0xd8cdb6,0xddd1b7);
  flat(r,s,lower,L,.437,0xc8b797,0xc2b8a2);
  flat(r,s,upSouth,U,.369,white,0xc2bba7);
  // The tile skin stays slightly above the perimeter plate. The
  // geometries share the walkable surface provided by the plate.
  for(let [x,z,w,d,y,tone]of [[4.631,-9.194,36.382,14.12,J,0xe0d1b7],
   [1.919,1.306,39.348,10.974,J,0xdfd3bc],[1.521,16.956,25.668,17.842,L,0xdbd2bd],
   [19.427,-.012,8.501,22.279,U,0xcfccb3]]){
   r.part('floor',x,y-.029,z,w,.081,d,tone)
  }
  for(let j=0;j<38;j++){
   const t=(j+.5)/38*tau;
   r.box(...xyz(t,5.454,J+.018),.936,.015,.339,0xd2baa1,half-t)
  }
  r.part('stool',.003,J+.018,.196,3.832,.024,3.832,0x736f61);
  r.round(.012,J+.034,.191,3.686,.021,0x56534b);
  // Main flight and a second flight leading up to the green mezzanine.
  steps(r,0,10.787,0,6.781,L,J,6.626,12,true,0xada493);
  for(let u of [-1,0,1]){
   const x=3.181*u;
   r.beam([x,J+.911,6.832],[x,L+.918,10.803],.056,ash);
   for(let i=0;i<4;i++){
    const y=lerp(J,L,i/3);
    r.round(x,y+.412,lerp(6.862,10.731,i/3),.039,1.015,ash)
   }
  }
  r.hit(0,L,8.813,.124,2.845,4.137);
  steps(r,7.672,-6.344,14.727,-6.344,J,U,3.673,21,true,0xb9a588);
  for(let i=0;i<21;i++){
   const y=U*(i+.5)/21,x=lerp(7.672,14.727,(i+.5)/21);
   r.box(x,y*.5,-6.344,.349,Math.max(.11,y-.11),3.632,white)
  }
  // Leave the climbing stair clear, including headroom for the camera.
  for(let p of [[[-28.386,6.77],[-3.341,6.77]],[[3.352,6.77],[26.783,6.77]]]){
   line(r,p[0],p[1],L-.422,J-L+.449,.168,0xb0a086,'stone',true);
   rail(r,p,J,false,false)
  }
  rail(r,upSouth.slice(1,16),U);
  rail(r,[upSouth[17],upSouth[18],upSouth[0],upSouth[1]],U);
  for(let i=0;i<all.length;i++){
   const a=all[i],b=all[(i+1)%all.length],{w,t,p,q}=axis(...a,...b);
   const z=.5*(a[1]+b[1]),lo=i>=11&&i<lower.length+10?L:J;
   const slats=z>3.11;
   const outside=z< -5&&a[0]< -6;
   const n=Math.max(1,Math.floor(w/5.351)),radius=slats?.276:.352;
   for(let j=0;j<n;j++){
    const u=w*j/n,[x,v]=p(u);
    const bot=ground(s,x,v)-1.137,h=lo-bot;
    if(h>.11)s.post(x,bot+h*.5,v,radius,h,white);
    const hi=slats&&v>17.418?5.748:R-.346;
    if(i!==8&&i!==9)s.post(x,(lo+hi)*.5,v,.226,hi-lo,white)
   }
 box(s,...q(w/2,lo-.441),w+.15,.831,.351,chalk,t);
   // Upper and lower shade bands protect an open parking undercroft.
   for(let k=1;k<=3;k++){
    const floor=lo-3.648*k;
    if(k>1&&z<5&&Math.abs(a[0])<19)continue;
    box(s,...q(w/2,floor-.13),w+.082,.437,.747,concrete,t);
    box(s,...q(w/2,floor+.272),w+.133,.526,.331,white,t);
    for(let j=0;j<3;j++)box(s,...q(w/2,floor+.632+j*.176),w+.035,.086,.102,0x77837b,t);
    box(s,...q(w/2,floor+1.537,1.957),w+.364,3.664,.713,0x38484a,t)
   }
   if(z>7.257&&i>10){
    const h=z>16.097?5.127:4.895;
    for(let j=0;j<5;j++)box(s,...q(w/2,h-.247*j),w+.033,.16,.443,0xc9ccc2,t);
    // The outside staircase has an opening centred between the short bays.
    if(i!==17&&i!==18)fence(s,r,a,b,lo)
   }else if(!outside&&z<6.953&&i!==3&&i!==2&&i!==7&&i!==11&&i<all.length-1){
    fence(s,r,a,b,lo)
   }
  }
  // Solid undercroft recess excludes pedestrians from behind the
  // side grilles. Its bottom is below the sloping service road.
  recordPrism(s,all,-23.1,L-.584);
  plate(s,[[27.19,-6.473],[37.61,-6.216],[38.742,5.21],[26.816,6.75]],[],R-.71,.274,white,snow,cement,false)
 }
 const concrete=0xabb1ab;
 function circle(s,r){
  // Round beams of the two overlapping halls. Each rib is a chord, so
  // the hangers see a smooth soffit without needing a texture map.
  function rib(x,z,d,a,b,h,width,deep,col,count=54){
   const l=2*d*Math.sin((b-a)/(2*count)),g=d*Math.cos((b-a)/(2*count));
   for(let i=0;i<count;i++){
    const t=lerp(a,b,(i+.5)/count),[u,v]=radial(t,g);
    r.box(x+u,h,z+v,l+.026,deep,width,col,half-t)
   }
  }
  for(let [y,w,d] of [[7.414,.311,.654],[7.047,.283,.115],[7.789,.482,.236]]){
   rib(0,0,7.158,0,tau,y,w,d,snow)
  }
  for(let i=0;i<12;i++){
   const t=(i+.5)*tau/12,[x,z]=radial(t,7.083);
   const m=i===2||i===3||i===0||i===11;
   const low=m?U+.417:0;
   r.beam([x,low+3.006,z],[x,R-.212,z],.31,white);
   if(!m){
    r.round(x,3.843,z,.201,7.732,white);
    r.hit(x,-.067,z,.412,7.834,.409);
    r.shade(x,0,z,.413,.403,.711,.554)
   }
   r.beam([x,R-.44,z],xyz(t,15.713,R-.437),.422,chalk);
   const a=t-tau/24;
   pendant(r,...xyz(a,4.968,4.522),7.466,.323)
  }
  rib(0,6.344,12.343,.024,PI+.001,4.287,.543,.638,chalk,38);
  rib(0,6.344,12.343,.024,PI+.001,4.001,.659,.146,cement,38);
  for(let [x,z]of [[-9.509,-12.71],[-3.753,-14.333],[4.877,-16.421],[13.716,-13.418],
   [-12.4,-3.178],[-13.544,4.926],[-8.492,9.515],[8.234,9.572],[-11.152,15.46],
   [-4.714,17.571],[4.584,17.8],[11.238,14.199],[-7.883,24.066],[8.371,24.381],
   [15.277,3.369],[23.211,-3.718],[29.71,-2.778]]){
   const y=z>6.834?L:J,h=z>15?5.649:R-.301;
   r.round(x,(h+y)*.5,z,.252,h-y,white);
   r.round(x,y+.102,z,.278,.227,concrete);
   r.shade(x,y,z,.492,.49,.645,.573);
   r.hit(x,y,z,.488,h-y,.491)
  }
 }
 function pendant(r,x,y,z,top=5.231,R=.253){
  r.part('rod',x,(y+top)/2,z,.018,top-y,.018,0x474c48);
  r.round(x,y+.279,z,R*.407,.289,ash);
  r.part('shade',x,y+.091,z,R,.273,R,0xe3e4db);
  r.part('stool',x,y-.074,z,R*.991,.074,R*.991,0x848b80);
  r.lit(x,y-.134,z,R*1.396,R*1.316,0xfff8e5)
 }
 // Accessible link past the lecture theatre. The higher western landing
 // is separated from the through route by the three steps in the FASS
 // direction photos. The shaded pedestrian lane is a continuous grade.
 function approach(s,r){
  const y=N,z=-50.163;
  const x=10.038;
  deck(s,r,x,-56.477,x,-45.931,y,5.244,0x8a775f);
  deck(s,r,x,-46.116,x,-41.071,y,5.24,stone);
  soffit(s,r,x,-55.584,x,-25.241,y-.156,6.113,0xb48331);
  for(let k of [-1,1]){
   const u=x+2.552*k;
   if(k>0)fence(s,r,[u,-56.333],[u,-40.984],y);
   else fence(s,r,[u,-56.342],[u,-53.637],y);
   const n=18;
   for(let j=0;j<n;j++){
    let lo=lerp(-41.112,-25.29,j/n),hi=lerp(-41.112,-25.29,(j+1)/n);
    let mid=(lo+hi)*.5,h=y*(1-(j+.5)/n);
    r.hit(u,h-.079,mid,.094,1.129,hi-lo+.063);
    r.box(u,h+.092,mid,.158,.36,hi-lo+.044,white);
    r.box(u,h+.598,mid,.049,1.021,.048,0x616564)
   }
   for(let h of [-.384,.46,.683,1.106])r.beam([u,y+h,-41.13],[u,h,-25.262],h<0?.583:h===1.106?.073:.035,h<0?white:ash);
   for(let u of [-1,1])r.round(10.024+u*2.772,1.732,-25.088,.187,3.626,white)
  }
  const length=15.86;
  r.part('tile',x,y*.5-.161,-33.188,5.129,.332,Math.hypot(length,y),0x9b8a72,0,Math.atan2(y,length));
  const n=32;
  for(let j=0;j<n;j++){
   const a=lerp(-41.177,-25.179,j/n),b=lerp(-41.177,-25.179,(j+1)/n);
   const ps=[[x-2.61,a],[x+2.61,a],[x+2.61,b],[x-2.61,b]].map(q=>s.pt(...q));
   addShape(ps,Y+y*(1-(j+1)/n)-.42,Y+y*(1-j/n),(xp,zp)=>Y+y*clamp((-25.216-uv(xp,zp)[1])/15.886,0,1))
  }
  // Connect both ends of the graded portion. Short overlaps keep the
  // high-frequency walking collision samples off the mathematical seam.
  deck(s,r,x,-25.489,x,-22.588,0,5.263,stone);
  const b=y+.481;
  deck(s,r,4.389,-53.682,4.389,-41.225,b,4.463,0x796454);
  deck(s,r,1.632,-50.352,1.632,-41.218,b,2.315,0x796454);
  steps(r,7.509,-49.181,6.515,-49.181,N,b,7.821,3,false,0x7c6858);
  fence(s,r,[2.172,-53.601],[7.467,-53.601],b);
  fence(s,r,[6.633,-45.172],[6.648,-41.191],b);
  soffit(s,r,4.465,-53.623,4.465,-42.914,b+.171,6.259,0xb28238,false);
  deck(s,r,4.325,-40.402,4.325,-28.529,b,6.426,0x948571);
  fence(s,r,[7.413,-41.383],[7.427,-28.583],b);
  fence(s,r,[1.152,-28.576],[7.494,-28.578],b);
  soffit(s,r,4.392,-43.104,4.392,-28.489,b+.174,6.674,0xb08538,false);
  // Both LT9 entrances face this upper platform. Continue the porch
  // past the second doorway, separate from the graded through lane.
  for(let v of [-39.26,-29.042]){
   const bottom=ground(s,6.973,v)-.561;
   s.box(6.973,(bottom+b+3.52)/2,v,.455,b+3.52-bottom,.441,white);
   r.box(6.973,b+.208,v,.479,.417,.477,0x8a877d)
  }
  // Covered corner at -41.22 joins the platforms outside LT9.
  deck(s,r,3.888,-41.802,3.888,-39.78,b,5.328,0x948571);
  r.box(2.349,b+1.843,-46.092,.439,3.703,.447,white);
  r.print.sign('LT 9',2.585,b+2.811,-46.09,.784,.388,half,'#183454','#f7f7ed');
  r.box(2.544,b+2.811,-46.09,.063,.444,.833,0x163049);
  r.print.sign('LT 9',2.348,b+2.778,-46.362,.793,.384,PI,'#183454','#f6f8f5');
  // Cream walls and the large, dark message board next to the landing.
  r.wall(1.013,-49.492,.329,7.426,b,3.692,white);
  r.box(1.268,b+1.682,-49.783,.231,3.182,6.309,0x24374a);
  r.print.sign('Think.   Explore.   Discover.',1.399,b+2.743,-49.785,5.782,.812,half,'#23364a','#e5ad73','FACULTY OF ARTS AND SOCIAL SCIENCES');
  for(let j=0;j<3;j++){
   const v=-48.617-1.426*j;
   for(let i=0;i<8;i++){
    const u=.528*i;
    r.box(1.401,b+.747+i*.168,v+.348*Math.sin(u),.049,.102,.127,j%2?0xe5ac6a:0x9bb5b2)
   }
  }
  boards(r,10.056,N+2.664,-47.181,PI,3.639,['↑   The Deck','LT 9    →    /    AS4'],['AS1    /    AS8    ↑','CENTRAL LIBRARY']);
  boards(r,x,2.994,-24.531,PI,3.975,['The Deck','FACULTY OF ARTS AND SOCIAL SCIENCES'],['LT 9     ↑','AS1    /    AS8']);
  // Riser contact with the sloping ground below the public walkway.
  for(let i=0;i<3;i++){
   const z=-50.116+i*6.991,base=ground(s,3.225,z);
   s.box(3.225,(base+b-.586)*.5,z,.492,b-base+.429,.481,white)
  }
 }
 function build(s){
  frame(s);
  const r=new Dining(s);
  basement(s,r);circle(s,r);sunroof(s,r);approach(s,r);DeckKitchen.build(r);DeckCanopy.build(s,r,pendant);DeckHill.build(s,r,north,all);
  r.finish();return true
 }
 return {build,prepare,clear}
})();
