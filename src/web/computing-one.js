'use strict';
// NUS School of Computing. The long axis of the faculty floor guide runs
// along Computing Drive. The car porch is on +z. Levels and the change in
// grade across the valley are inferred from aerial and walk-through views.
const ComputingOne=(()=>{
 const X=-181.1,Z=337.2,Y=18.015,A=PI*.5-.682,c=Math.cos(A),sn=Math.sin(A);
 const {axis,shellBox:box,ground,fence}=ArtsLink;
 const H=4.277,U=8.561,R=12.806,B=-4.374,wall=0xede8dc,pearl=0xfaf8f3,
  pink=0xc98d78,rust=0x8e5543,shadow=0x313a3a,sea=0x487070,grey=0x989a93,steel=0x606a66,
  blue=0x212f42,lime=0x798456;
 const point=(x,z)=>[(x-X)*c+(z-Z)*sn,(z-Z)*c-(x-X)*sn];
 const done=new WeakSet();
 function prepare(d){
  if(d.k!=='nus'||done.has(d))return;
  done.add(d);
  const n=d.g,step=d.r*2/(n-1);
  for(let i=0;i<n;i++){
   let x=i*step-d.r;
   if(Math.abs(x-X)>105)continue;
   for(let j=0;j<n;j++){
    let z=j*step-d.r;
    if(Math.abs(z-Z)>105)continue;
    let [u,v]=point(x,z);
    if(u< -76||u>66||v< -40||v>51)continue;
    let k=j*n+i,y=d.ht[k],p=clamp((v-1.7)/15.6,0,1);
    const edge=(a,b,t)=>{let f=clamp((t-a)/(b-a),0,1);return f*f*(3-2*f)};
    // Terrace at L1 for the drop-off. Further east the ridge falls away
    // and the basement wall emerges. Keep the uphill road to the north.
    let lo=clamp((-u-27.5)/21.6,0,1);
    const cut=178+42*lo;
    let top=lerp(y,Math.min(y,cut),edge(-69,-27,u)*edge(-37,-21,v));
    let street=edge(-51,-24,u)*edge(47,36,v)*edge(46,20,u)*p;
    let grade=178+Math.max(-71,Math.min(0,(17-u)*2.24))+34*lo;
    let h=lerp(top,grade,street);
    if(v> -25&&v<28&&u> -32&&u<35)h=Math.min(h,cut);
    d.ht[k]=Math.round(h)
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>107||Math.abs(z-Z)>107)return false;
  const [u,v]=point(x,z);
  return u> -42&&u<41&&v> -23&&v<44||v> -24&&v<10&&u> -62&&u<56
 }
 class Hall extends EducationCentre.Atrium{
  recipe(){return 'com1-white'}
  geometry(k){
   if(k==='tub')return KentReading.tubShell();
   if(k==='cushion')return new T.CylinderGeometry(1,1,1,28);
   return null
  }
  contains(p){
   if(p.y<-.16||p.y>R||p.z< -20.38)return false;
   return p.x> -32.24&&p.x<35.14&&p.z<24||
    p.x> -58.512&&p.x<52.64&&p.z<.82
  }
  grain(k){
   if(k==='rose')return `
    vec2 p=vec2(roomPos.x+roomPos.z,roomPos.y);
    vec2 t=p*vec2(.86,1.67);
    float ct=fract(sin(dot(floor(t),vec2(70.63,8.775)))*935.711);
    float m=texture2D(roomSurface,p*2.5).r;
    float n=texture2D(roomSurface,p*.42).r;
    float z=fract(sin(dot(floor(p*236.),vec2(47.81,39.73)))*6361.71);
    vec2 a=(1.-smoothstep(vec2(.0),.004+fwidth(t),abs(fract(t+.5)-.5)))*min(vec2(1.),.10/(.0001+fwidth(t)));
    diffuseColor.rgb*=.582+.537*m+.688*n+.181*z+.095*ct-.48*max(a.x,a.y);
   `;
   if(k==='chips')return `
    vec2 p=roomPos.xz;float z=fract(sin(dot(floor(p*212.),vec2(62.574,91.84)))*1627.363);
    float m=texture2D(roomSurface,p*.76).r;
    diffuseColor.rgb*=.622+.34*z+.76*m;
   `;
   return super.grain(k)
  }
  illuminate(k){return `
   vec2 d=roomPos.xz-cdeOrigin.xz;
   vec2 uv=.5+vec2(d.x/51.2,-d.y/102.4);
   float falloff=smoothstep(.0,.045,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
   float top=step(3.79,roomPos.y),y=roomPos.y-top*4.277;
   float local=mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,top);
   float ao=1.-(1.-local)*falloff*(1.-smoothstep(.01,.63,y));
   vec2 lane=abs(roomPos.xz-vec2(1.49,2.075))-vec2(32.37,19.721);
   float outer=smoothstep(1.92,3.4,max(lane.x,lane.y));
   float grid=.5+.5*cos(roomPos.x*2.315)*cos(roomPos.z*1.838);
   vec3 day=mix(vec3(.481,.472,.458),vec3(.48,.355,.243),insideGold);
   vec3 amb=mix(day,vec3(.096,.087,.084),insideNight);
   amb+=vec3(.354,.271,.155)*(.47+.21*smoothstep(1.4,3.4,y)+.64*insideNight)*(.354+.64*grid);
   vec3 house=outgoingLight*.236+diffuseColor.rgb*amb;
   float glass=smoothstep(10.,24.,roomPos.z)*(1.-smoothstep(24.,31.,roomPos.z))*(1.-smoothstep(.02,.157,abs(y)));
   float cross0=abs(fract((roomPos.x+roomPos.z*.045-1.981)*.282)-.5);
   float cross1=smoothstep(.035,.088,cross0);
   house+=vec3(.159,.201,.233)*glass*cross1*(1.-insideNight)*(.27+.69*grid);
   outgoingLight=mix(house,outgoingLight+diffuseColor.rgb*(.22-.159*insideNight),outer)*(.231+.769*ao);
  `}
 }
 // Recess the glass within each bay. Pale blue top-hung canopies shade
 // the alternate rows on Computing Drive and the return walls.
 function bays(s,r,x,z,X,Z,y,rows,n,tone,visor=true){
  const {q,t,w:l}=axis(x,z,X,Z),span=l/n,brick=tone===pink,h=H*rows;
  const skin=(i,y,k,w,b,d,C,granite=false)=>{
   let a=q(i,y,k);
   if(granite)r.part('rose',...a,w,b,d,C,-t);
   else box(s,...a,w,b,d,C,t)
  };
  const dx=brick?span*.361:span*.244;
  let a=q(0,y,-.227),b=q(l,y,-.227);
  s.walls[2].quad(s.v(...a),s.v(...b),s.v(...q(l,y+h,-.227)),s.v(...q(0,y+h,-.227)),0x85aaae,n*.25,rows*.25,s.i);
  r.hit(...q(l/2,y,-.09),l,h,.292,false,t);
  for(let i=0;i<=n;i++){
   const u=i*span,j=i===0?dx*.25:i===n?-dx*.25:0;
   skin(u+j,y+h/2,0,i===0||i===n?dx*.5:dx,h,.476,tone,brick);
   if(i<n)skin(u+span*.5,y+h*.5,-.121,.073,h,.095,0x23403e)
  }
  for(let j=0;j<rows;j++){
   const v=y+j*H;
   skin(l/2,v+.281,.001,l,.573,.382,tone,brick);
   skin(l/2,v+H-.452,.006,l,.914,.395,tone,brick);
   skin(l/2,v+2.392,-.117,l,.077,.071,0x255053);
   skin(l/2,v+.572,-.031,l,.059,.319,grey);
   if(visor)for(let i=0;i<n;i++){
    const u=span*(i+.5),width=span-dx-.041;
    r.part('stone',...q(u,v+2.816,.319),width,.047,.901,0x43858a,-t,.273);
    skin(u,v+2.697,.736,width,.043,.081,0x375863);
    for(let k of [-1,1])r.beam(q(u+width*.432*k,v+2.692,.712),q(u+width*.432*k,v+3.296,-.089),.021,0x263a3e)
   }
  }
 }
 function skin(s,r){
  // Three floors face the car porch. Four storeys are visible looking
  // back from the valley. The south and north ends step back separately.
  bays(s,r,-32.547,24.851,-19.778,24.851,0,3,3,pink);
  bays(s,r,-1.22,24.076,34.962,24.076,0,3,9,wall);
  // Covered passages between COM1 and COM2 share this short end.
  bays(s,r,34.962,24.076,34.962,15.281,B,4,2,wall);
  bays(s,r,34.962,11.345,34.962,5.897,B,4,2,wall);
  bays(s,r,34.962,15.281,34.962,11.345,B,1,1,wall,false);
  for(let y of [0,H,U]){
   r.wall(34.96,13.336,.269,4.084,y+3.122,1.125,wall);
   r.print.sign('COM2     ↑',34.807,y+3.461,13.33,2.33,.489,-PI/2,'#1e3653','#fff5df')
  }
  bays(s,r,34.962,5.897,52.861,5.897,B,4,5,wall);
  bays(s,r,52.861,-20.165,20.477,-20.165,H,2,9,wall,false);
  bays(s,r,20.477,-20.165,-58.451,-20.165,B,4,21,wall,false);
  bays(s,r,-58.451,-20.165,-58.451,-2.066,0,3,5,wall);
  bays(s,r,-58.451,-2.066,-32.547,-2.066,0,3,7,wall);
  bays(s,r,-32.547,-2.066,-32.547,10.186,0,3,3,wall,false);
  bays(s,r,-32.547,15.719,-32.547,24.851,0,3,2,pink);
  bays(s,r,-32.547,10.186,-32.547,15.719,U,1,1,wall,false);
  // Granite portal and its two short return walls.
  r.wall(-19.772,24.742,1.537,1.169,-.268,R+.693,pink,'rose');
  r.wall(-.79,24.014,1.899,1.321,-.21,R+.416,pink,'rose');
  r.wall(-.812,30.746,1.719,1.18,-.26,R+.438,pink,'rose');
  r.panel(-.771,27.82,1.736,6.692,11.887,1.366,pink,'rose');
  r.panel(-10.81,23.968,19.4,.433,U,R-U,0xacc0ba);
  bays(s,r,-18.997,24.069,-1.683,24.069,U,1,5,wall,false);
  for(let [x0,x1,z0,z1]of [[-58.451,-32.547,-20.165,-2.066],[-32.547,34.96,-20.165,24.076],[34.96,52.861,-20.165,5.897]]){
   const x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
   s.box(x,R-.237,z,w,.488,d,0xb7b4ab);
   box(s,x,R+.046,z,w-.54,.081,d-.57,0x999992);
   r.panel(x,z,w,d,-6.334,1.668,0xb7b4ab);
   if(x1<0)box(s,x,-3.487,z,w,2.484,d,0x8e8981);
   else box(s,x,-5.879,z,w,2.694,d,0x8e8981);
   for(let t of [-1,1]){
    box(s,x,R+.25,z+t*d*.5,w+.246,.54,.205,wall);
    box(s,x+w*t*.5,R+.235,z,.207,.536,d+.21,wall)
   }
   const ns=Math.floor((w-3)/2.042),ms=Math.floor((d-1.708)/3.05);
   for(let j=0;j<ms;j++)for(let i=0;i<ns;i++){
    if(Math.abs(z+(j-ms*.5)*3.05)<2.2||i===Math.floor(ns*.5))continue;
    const a=x+(i-ns*.5+.5)*2.044,b=z+(j-ms*.5+.5)*3.05;
    box(s,a,R+.201,b,2.018,.108,2.533,i%4?0x374554:0x414f5e);
    if(i%4===0)box(s,a,R+.143,b,.114,.297,1.811,grey)
   }
  }
  // The floor on top of each wing is intentionally a quiet office strip.
  // Preserve the window reveals so the lower spaces do not leak sky.
  for(let [x0,x1,z0,z1]of [[-58.34,-32.381,-19.908,-2.213],[-32.412,34.81,-7.358,23.783],
   // The third-floor slab wraps around the two-storey seminar room.
   [-32.412,-8.496,-19.908,-7.358],[11.572,34.81,-19.908,-7.358],[-8.496,11.572,-19.908,-19.743],[34.8,52.701,-19.9,5.744]]){
   box(s,(x0+x1)/2,U-.201,(z0+z1)/2,x1-x0,.408,z1-z0,0xcfcfc6)
  }
  s.box(-13.449,13.929,16.475,10.298,2.224,8.917,0xddd9cd);
  s.box(-13.449,15.091,16.475,10.713,.168,9.136,0xbdbbad);
  for(let i=0;i<6;i++)roofUnit(s,-11.045+6.543*i,.728,12.874);
  for(let [x0,x1,z]of [[-58.417,-32.59,-2.183],[-32.389,-20.212,24.74],[-20.27,34.937,23.913],[34.998,52.58,5.625]]){
   box(s,(x0+x1)/2,-2.398,z,x1-x0,4.795,.326,0xbab3a7)
  }
  for(let z of [-3.757,1.368])box(s,52.675,-2.137,z,.63,4.319,.598,pearl);
  box(s,52.814,-2.486,-7.28,.26,4.818,26.053,0xcfc7b8)
 }
 function porch(s,r){
  const {veil,raised}=CampusWindow;
  const x0=-19.167,x1=-1.142,ctr=(x1+x0)*.5,z=31.835,lo=5.857,hi=12.444,w=x1-x0;
  // Suspended screen fixed to horizontal outriggers. It covers the road,
  // not the whole court. No hidden block between the sidewalk and lobby.
  for(let j=0;j<=8;j++){
   const u=x0+w*j/8;
   box(s,u,lo+.047,27.916,.146,.188,7.938,steel);
   box(s,u,(lo+hi)*.5,z-.121,.048,hi-lo,.194,shadow);
   box(s,u,hi-.081,27.907,.128,.134,7.882,steel);
   r.beam([u,lo+.133,z-.211],[u,lo+1.487,z-1.794],.088,0x394748);
   if(j%2===1)for(let v of [26.21,29.012])r.lamp(u,lo-.073,v,.298,.068,.314)
  }
  for(let j=0;j<=3;j++){
   let y=lerp(lo,hi,j/3);
   box(s,ctr,y,z-.133,w,.044,.138,shadow);
   for(let u of [x0,x1])box(s,u,y,27.847,.115,.058,7.901,steel);
   for(let i=0;i<=8;i++)r.box(x0+w*i/8,y,z+.031,.063,.064,.053,grey)
  }
  box(s,ctr,hi+.089,27.895,w+.13,.174,7.896,0x6b7b7c);
  for(let x of [x0,x1]){
   box(s,x,9.212,27.222,.078,6.416,.068,steel);
   r.part('glass',x,(lo+hi)*.5,27.936,.039,hi-lo,7.782,0x236568)
  }
  r.part('glass',ctr,lo+.211,27.933,w,.054,7.722,0x447572);
  r.part('glass',ctr,(lo+hi)*.5,z-.03,w,hi-lo,.041,0x205664);
  r.hit(ctr,lo,z,w,hi-lo,.118);
  veil(r,x0,x1,z,lo,hi);
  raised(r,ctr,7.767,z+.152,15.681,1.556,'NUS School of Computing','#f5f9ff',0,600);
  raised(r,-24.065,3.899,25.168,2.971,.811,'COM1','#d9d9cf');
  for(let [j,txt]of ['13','COMPUTING','DRIVE'].entries())raised(r,-19.763,3.998-j*.268,25.37,1.377,.279,txt,'#ffefdf');
  r.floor(-9.453,25.127,19.147,2.412,-.043,.313,0xc2b8a4,'lobbytile');
  r.floor(-8.863,26.331,20.347,.165,-.059,.334,0xdedace,'stone');
  for(let k of [-1,1])r.floor(-9.5+10.892*k,25.703,3.166,1.198,-.049,.342,0xc1b8a5,'lobbytile');
  // The drive itself is the map's existing carriageway and remains usable
  // at the exact terrain height. A narrow raised bed splits the two lanes.
  r.wall(-4.963,31.075,10.516,1.266,-.297,.318,0xb8b0a7);
  r.box(-4.976,.052,31.063,10.487,.106,1.316,pearl);
  r.box(-5.03,.124,31.039,10.099,.092,1.043,0x49382a);
  const n=courtNursery(s);
  for(let i=0;i<17;i++){
   let u=-9.766+.597*i;
   n.shrub(u,.684,31.066,.541,.551,.563,i%3?0x506c2d:0x678631,i*.419);
   if(i%4!==2)continue;
   r.round(u,1.108,31.083,.086,2.119,0x60503a);
   for(let j=0;j<4;j++){
    let a=2.271*j+i*.719,v=u+Math.sin(a)*.393,t=31.063+Math.cos(a)*.233;
    const h=1.9+.31*j+r.rand()*.407;
    r.beam([u,.675,31.002],[v,h,t],.052,0x695442);
    n.shrub(v,h,t,.734,1.063,.703,j%2?0x254a2a:0x406f31,a)
   }
   r.hit(u,0,31.059,1.37,2.721,1.316)
  }
  for(let i=0;i<12;i++)n.shrub(-32.56+i*.732,.384,25.897,.767,.697,.491,i%3?0x405c2b:0x556d2f,i);
  n.bind(197);
  RainTree.stand(s,[[-26.529,39.039,18.621,12.268,.938,ground(s,-26.529,39.039),237],
   [10.86,39.529,19.481,13.651,1.14,ground(s,10.86,39.529),192],
   [-39.562,17.391,12.393,7.33,.76,ground(s,-39.562,17.391),133]])
 }
  // The lift opens to the east. The stair beside the windows doubles
 // back between levels, with a real opening in the second-floor slab.
 function stair(s,r){
  const x=-15.807,n=13,l=.284*n,half=H/2,far=x-l,start=20.902,end=23.975;
  const dims=(u,v,w,d,y)=>r.floor(u,v,w,d,y,.206,0xcabdad,'tile');
  dims(far-.841,22.438,1.703,3.073,half);
  r.wall(far-1.72,22.438,.188,3.14,-.084,H+2.937,wall);
  for(let k of [0,1]){
   const v=21.672+k*1.536,x0=k?far:x,sign=k?1:-1,y=k*half;
   for(let i=0;i<n;i++){
    const u=x0+(i+.5)*.284*sign,h=y+(i+1)*half/n;
    r.floor(u,v,.286,1.547,h,.243,0xd4cec1,'tile');
    r.box(u-sign*.103,h+.011,v,.048,.019,1.526,0x555955)
   }
   for(let side of [-1,1]){
    const z=v+.747*side;
    r.beam([x0,y+1.019,z],[x0+sign*l,y+half+1.019,z],.064,0x71503e);
    r.beam([x0,y+.394,z],[x0+sign*l,y+half+.394,z],.035,0x91877c);
    for(let i=0;i<=6;i++){
     const u=x0+sign*l*i/6,h=y+half*i/6;
     r.box(u,h+.545,z,.041,.99,.055,0x69655d);
     if(side===(k?1:-1))r.hit(u,h-.89,z,.661,1.823,.043)
    }
   }
  }
  for(let i=0;i<=6;i++)r.hit(x-l*i/6,-.052,22.439,.637,H+.645,.037);
  const h=far-1.631;
  for(let v of [start,end])r.beam([h,half+1.019,v],[far,half+1.019,v],.068,0x7b5a46);
  r.hit(h+.723,half-.16,start,1.654,1.195,.093);
  fence(s,r,[far-.712,start],[x-.048,start],H);
  // Solid under-stair skirting. A dark glass strip overlooks the drive.
  r.box(far-.705,1.017,22.422,1.585,2.248,3.028,pearl);
  r.box(far+1.956,.08,22.459,3.911,.15,3.154,0xd3d0c5);
  for(let j=0;j<9;j++){
   const t=(j+.5)/9,v=lerp(far,x,t),h=lerp(half,.1,t);
   r.box(v,h*.5,21.669,.437,h,1.539,wall);
   r.box(v,H-lerp(half,.1,t)-.423,23.205,.439,.656,1.543,wall)
  }
 }
 function hall(s,r){
  const floor=(l,a,b,c,d,tint=0xc9c4b7,t='tile',h=.343)=>{
   if(b<=a||d<=c)return;
   r.floor((a+b)*.5,(c+d)*.5,b-a,d-c,l,h,tint,t);
   r.box((a+b)*.5,l-h-.041,(c+d)*.5,b-a,.081,d-c,pearl)
  };
  // Interval delimiters coincide with structural axes, keeping seams
  // out of the level thresholds and the bay occupied by stair 4.
  for(let y of [0,H]){
   floor(y,-58.32,-32.419,-20.17,-2.136);
   if(y===0){
    floor(y,-32.419,20.451,-20.17,16.046,0xb4a18d);
    floor(y,20.451,34.968,-10.943,16.046,0xb4a18d)
   }else floor(y,-32.419,34.968,-20.17,16.046,0xd6d3cd);
   floor(y,34.968,52.901,y?-20.17:-10.943,5.884);
   floor(y,-32.419,-20.971,16.046,24.832);
   floor(y,-20.971,-16.81,16.046,20.921);
   floor(y,-16.81,-15.75,16.046,20.921);
   floor(y,-15.75,-3.346,16.046,y?19.287:24.054,y?0xd9d5d0:0xc9af94,'chips');
   floor(y,-3.346,34.962,16.046,24.043);
   if(y===0)floor(y,-20.971,-15.75,20.921,24.043,0xc0a18a,'chips');
   else floor(y,-15.75,-14.148,19.287,24.052);
   r.wall(-16.714,16.047,.138,.277,y,3.794,pearl);
   r.box(-16.775,y+3.641,18.823,.233,.847,4.635,wall);
   r.wall(-20.326,18.463,.43,4.747,y,H,wall);
   for(let v of [16.453,20.681])r.wall(-18.714,v,3.629,.254,y,H,wall);
   // Far return windows below the main L2 foyer.
   for(let [u,w,col]of [[-26.42,11.627,0xeee8db],[14.183,34.774,wall]])r.wall(u,16.017,w,.332,y,H,col);
   r.wall(-22.622,21.164,.307,6.736,y,H,wall);
   r.wall(-3.346,20.038,.301,7.988,y,H,pearl)
  }
  r.wall(-16.789,20.946,.423,.61,.014,H*2,pearl);
  new GalleryLift(r,-16.754,18.552,-PI/2,'COM1',['L1','L2','L3'],[0,H,U],[3.012,3.158,2.955],[.021,-1.074,-.096],
   [['玻璃门厅','计算机展柜和车道'],['开放学习区','彩柱前厅和 Computing Gallery'],['三楼连廊','COM2 三楼和休息长椅']]);
  stair(s,r);
  // Guard over the void, with a dark hardwood handrail.
  for(let [a,b,c,d]of [[-14.096,19.261,-3.463,19.261],[-14.096,19.261,-14.096,23.898]]){
   let {w,q,t}=axis(a,b,c,d),n=Math.ceil(w/1.472);
   r.beam(q(0,H+1.121),q(w,H+1.121),.105,0x61392b);
   r.beam(q(0,H+.097),q(w,H+.097),.091,grey);
   r.part('glass',...q(w/2,H+.573),w,1.106,.048,0x88b1ad,-t);
   r.hit(...q(w/2,H),w,1.111,.088,false,t);
   for(let j=0;j<=n;j++)r.box(...q(w*j/n,H+.603),.038,1.01,.038,grey)
  }
  // Full-height window, including the clear glass over the front doors.
  for(let x of [-19.153,-15.844,-11.786,-7.634,-3.475]){
   r.wall(x,24.095,.417,.508,-.021,U+.1,wall);
   r.box(x,5.151,24.349,.054,5.12,.033,steel)
  }
  for(let [a,b]of [[-19.062,-15.962],[-15.736,-11.887],[-11.654,-7.774],[-7.49,-3.619]]){
   const u=(a+b)*.5,w=b-a;
   for(let y of [3.324,7.947])r.box(u,y,24.069,w+.027,.443,.381,wall);
   for(let v of [3.563,5.421,7.704])r.box(u,v,24.187,w,.074,.086,shadow);
   for(let t of [0,1,2])r.box(a+t*w*.5,5.65,24.149,.066,4.246,.089,shadow);
   r.part('glass',u,5.582,24.116,w,4.305,.04,0x74a5a4);
   r.hit(u,3.181,24.101,w,5.152,.109);
   if(a===-11.654||a===-15.736)glassDoor(r,u,24.074,2.064,3.087,w);
   else{
    r.part('glass',u,1.546,24.112,w,3.087,.04,0x6b979b);
    r.box(u,.082,24.125,w,.182,.123,grey);
    r.hit(u,0,24.123,w,3.099,.126)
   }
  }
  // Inner sliding security line and an illuminated cove turning above it.
  r.wall(-14.112,16.054,5.534,.382,0,H,pearl);
  r.wall(-4.223,16.054,1.753,.392,0,H,pearl);
  r.box(-8.237,3.236,16.041,6.313,.804,.368,pearl);
  glassDoor(r,-8.236,16.064,2.16,2.827,6.316,true);
  for(let i=0;i<24;i++){
   const u=-14.586+(i+.5)*.472,v=17.375+1.811*Math.cos((u+8.684)*.263),d=v-15.98;
   r.box(u,3.274,15.98+d*.5,.478,.522,d,pearl);
   r.lamp(u,3.093,v+.084,.488,.074,.222,0xffdfb2);
   if(i%4===1)r.lamp(u,3.017,16.713,.209,.043,.186,0xfff8df)
  }
  r.wall(-2.082,21.13,2.37,5.781,0,U,0xe1dace);
  r.wall(-3.425,20.023,.201,8.095,0,U-.146,pearl);
  r.box(-10.78,8.121,21.361,15.741,.422,5.462,pearl);
  for(let v of [20.007,22.757]){
   for(let x of [-14.05,-10.633,-7.062,-4.232])r.lamp(x,7.883,v,.334,.058,.331,0xfff1d6);
   r.box(-10.281,7.786,v,13.703,.084,.092,0x8b4a35)
  }
  for(let [x,z,w]of [[-7.978,16.947,2.87],[-9.771,23.113,3.044],[-13.866,23.175,2.881]])r.box(x,.011,z,w,.022,1.464,0x2e363d);
  for(let k of [-1,1])r.box(-9.471,.016,24.17+k*.177,11.635,.02,.053,steel);
  r.round(-11.818,.424,23.551,.203,.864,0x445158);
  r.round(-11.818,.857,23.551,.208,.05,iron);
  r.round(-11.818,.882,23.551,.106,.016,0x232926);
  r.hit(-11.818,0,23.551,.373,.889,.397);
  r.box(-9.691,3.402,23.807,.714,.238,.092,0x174c3a);
  r.print.sign('EXIT',-9.691,3.403,23.752,.714,.236,PI,'#0e7850','#fff9ea');
  r.box(-7.673,3.394,23.751,.117,.174,.282,0xdddbcd)
 }
 function glassDoor(r,x,z,w,h,span,inner=false){
  let door={x,y:0,z,w,parts:[],open:0,side:1};
  r.doors.push(door);
  const base=new T.BoxGeometry(),mat=new T.MeshLambertMaterial({transparent:true,opacity:.22,color:0x74979c,depthWrite:false}),
    ink=new T.MeshStandardMaterial({color:0x3f4846,roughness:.253,metalness:.379}),
    amber=new T.MeshBasicMaterial({color:0xe89125});
  for(let k of [-1,1]){
   const width=(span-w)/2,u=x+k*(w+width)/2;
   r.part('glass',u,h*.5,z,width,h,.046,0x8ba8a8);
   r.hit(u,0,z,width,h,.084);
   r.box(u,.051,z,width,.069,.067,steel);
   for(let [v,s,col]of [[1.035,.123,0xe78421],[1.136,.041,0x26344f]])r.box(u,v,z,width,s,.057,col);
   r.box(x+k*w*.5,h*.5,z,.046,h,.116,grey);
   const a=new T.Group();
   a.name='COM1 · entrance';a.position.set(x+k*w*.25,0,z+.098);
   door.parts.push([k,a]);r.root.add(a);
   const add=(u,y,v,w,h,d,m)=>{
    let mesh=new T.Mesh(base,m);mesh.position.set(u,y,v);mesh.scale.set(w,h,d);a.add(mesh)
   };
   add(0,h*.5,0,w*.5,h,.03,mat);
   add(0,.039,0,w*.5,.068,.052,ink);
   add(0,1.036,0,w*.5,.124,.041,amber);
   add(0,1.135,0,w*.5,.043,.04,ink);
   add(0,h-.053,0,w*.5,.079,.068,ink);
   if(!inner)add(-k*(w*.25-.111),1.034,.055,.026,.787,.04,ink)
  }
 }
 function make(s){
  s.base=Y;
  const r=new Hall(s,'COM1 · NUS School of Computing',171,-6.978,4.01,0);
  r.viewBounds=[-2,4,2,61.5,32.398];
  skin(s,r);porch(s,r);hall(s,r);ComputingHistory.lobby(r);ComputingFoyer.make(s,r);ComputingLink.upper(s,r);ComputingLink.back(r);ComputingLink.third(r);
  r.finish();ComputingBasement.build(s);ComputingTutorial.build(s);return true
 }
 return {prepare,clear,make,point,Hall}
})();
