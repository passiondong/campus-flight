'use strict';
// SDE1/3 · adaptive reuse at Kent Ridge. From the west drop-off the side
// entrance faces a planted slot through to the original courtyard. The two
// angles of the brise-soleil are actual folds, not a flat elevation image.
const DesignCourt=(()=>{
 const skin=0xc3aa88,join=0x766e60,stone=0xd8cbbb,pearl=0xf2efe5,white=0xe1dfd9,
  light=0xc4c6bd,ash=0x898983,body=0x333839,bronze=0x947049,glass=0x5d7279;
 const pivot=-6.802,turn=.343,placed=new WeakSet();
 function level(map){
  if(map.k!=='nus'||placed.has(map))return;
  placed.add(map);
  const n=map.g,w=2*map.r/(n-1),c=Math.cos(turn),s=Math.sin(turn);
  for(let j=0;j<n;j++){
   let Z=j*w-map.r-60.9;
   if(Z< -75||Z>53)continue;
   for(let i=0;i<n;i++){
    let X=i*w-map.r+552.8,x=X*c+Z*s,z=Z*c-X*s;
    if(x< -62||x>23||z< -51||z>56)continue;
    const q=clamp(Math.min((62+x)/22,(23-x)/37,(z+51)/29,(56-z)/16),0,1);
    const k=i+j*n,base=11.966-Math.max(0,-x-31)*.0315+Math.max(0,x+26)*.106+Math.max(-11,Math.min(12,-z-6.8))*.021-.077*Math.max(0,z-17);
    map.ht[k]=Math.round(lerp(map.ht[k],base*10,q*q*(3-2*q)))
   }
  }
 }
 function opening(x,z){
  if(D.k!=='nus'||Math.abs(x+552.8)>81||Math.abs(z-60.9)>99)return false;
  const r=x+552.8,h=z-60.9,u=r*.941751+h*.336314,v=h*.941751-r*.336314;
  return u> -55&&u<42&&v> -54&&v<46||u> -62&&u< -16&&v> -75&&v< -31
 }
 // All the folded strips share one mesh. At distance their
 // coverage fades into an averaged metal shade, to avoid moiré and sparkle.
 function wings(s){
  const screen=new Batch(),b=Nantah.facade(s);
  const fold=(left,right,front,l,h,count,flats=false)=>{
   const bay=(right-left)/count,top=l+h,inset=flats?.19:.803;
   b((left+right)*.5,top-.106,front-.756,right-left+.128,.212,1.692,skin);
   b((left+right)*.5,l+.066,front-.833,right-left+.094,.153,1.87,0xb39972);
   b((left+right)*.5,l+.066,front+.057,right-left+.141,.055,.158,0xe6dabd);
   b((left+right)*.5,top-.16,front+.114,right-left+.138,.049,.12,join);
   for(let i=0;i<count;i++){
    const x=left+bay*(i+.5),A=l+.143,B=top-.21;
    b(x,(A+B)*.5,front-inset,.087,B-A,.128,0xb8a88b);
    for(let d of [-1,1]){
     let u=x+d*(bay*.5-.161),z=front-.035;
     b(u,(A+B)*.5,z,.068,B-A,.087,0xbfac90);
     const at=(u,v)=>s.v(x+d*(bay*.5-.171)*u,lerp(A,B,v),lerp(front-inset,z,u));
     let tone=flats?0xd5c7b0:d<0?0xdac8ab:0xc7ae89;
     screen.quad(at(0,0),at(1,0),at(1,1),at(0,1),tone,1,1,s.i);
     if(i===0||d===1)b(x+d*bay*.5,l+h*.5,front-.793,.129,h,1.807,skin);
     if(!flats){
      brace(s,[u,l+.224,front-.102],[x,l+.226,front-1.381],.032,join,4);
      brace(s,[x,l+.224,front-inset],[u,l+.227,front-1.389],.032,join,4)
     }
    }
   }
  };
  const span=(l,r,Y,n,depth=0,h=4.309)=>{
   for(let k=0;k<3;k++)fold(l,r,depth,Y+h*k,h,n,k===2);
   for(let d of [l,r]){
    b(d,Y+h*1.5,depth-.715,.199,3*h,1.801,0xd3bd9e);
    b(d,Y+h*1.5,depth+.188,.113,3*h,.056,0xe1ccb0)
   }
   b((l+r)*.5,Y+3*h+.026,depth-.707,r-l+.427,.202,2.091,0xd1be9d)
  };
  const finish=()=>{
   const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),goldSky={value:0};
   m.customProgramCacheKey=()=>'sde-screen-02';
   m.onBeforeCompile=q=>{
    q.uniforms.led=night;q.uniforms.eveningSky=goldSky;
    q.vertexShader='varying vec2 shadeUV;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshadeUV=uv;');
    q.fragmentShader='varying vec2 shadeUV;uniform float led,eveningSky;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
     float v=shadeUV.y*31.;
     float w=fwidth(v),ch=fract(v),reach=1.-smoothstep(.76,2.63,w);
     float line=1.-smoothstep(.247-.297*w,.247+.293*w+.003,abs(ch-.5));
     if(line<.314&&reach>.28)discard;
     float edge=1.-.34*exp(-shadeUV.x*6.5);
     float fade=1.-smoothstep(.79,.995,shadeUV.y);
     vec3 tint=mix(vec3(.97,.916,.799),vec3(1.,.832,.571),eveningSky);
     vec3 warmLight=vec3(1.,.625,.329)*(.047+.199*fade);
     vec3 body=outgoingLight*.735+diffuseColor.rgb*(.258+.216*fade)*tint;
     body=mix(body,body*.27+warmLight,led);
     outgoingLight=body*edge*mix(.616,1.14,reach)*(.925+.286*reach*(ch-.19));
     #include <opaque_fragment>`)
   };
   let o=screen.build(m,false,false);o.name='Kent Ridge · butterfly sunshades';o.onBeforeRender=()=>{goldSky.value=+(lights==='gold')}
  };
  return {span,finish}
 }
 const roofBase=8.03,room=4.309;
 // The sawtooth canopy has a continuous folded soffit, a narrow white
 // fascia and a pair of round supports at the front of the drive.
 function zigzag(m){
  const n=13,L=-21.142,R=28.847,d=(R-L)/n,b=Nantah.facade(m);
  const p=(j,h,z)=>m.v(L+d*.5*j,5.311+(j%2?.531:0)+h,z);
  const g=m.tops;
  for(let j=0;j<n*2;j++){
   let f=(u,v,q,r,c)=>g.quad(u,v,q,r,c,1,1,m.i);
   f(p(j,0,5.719),p(j+1,0,5.719),p(j+1,0,-5.837),p(j,0,-5.837),j%2?0xceaa77:0xb78e5a);
   f(p(j,.347,5.719),p(j+1,.347,5.719),p(j+1,.347,-5.837),p(j,.347,-5.837),0xc4c0b8);
   for(let z of [5.719,-5.837])for(let [a,c,col] of [[-.007,.107,0xc0945f],[.107,.276,pearl],[.276,.363,0x876c52]]){
    f(p(j,a,z),p(j+1,a,z),p(j+1,c,z),p(j,c,z),col)
   }
   let x=L+(j+.52)*.5*d;
   recordPrism(m,[[x-.974,-5.782],[x+.974,-5.782],[x+.974,5.706],[x-.974,5.706]],5.309,6.114);
   if(j%2===0)for(let z of [1.811,3.773]){
    m.f.post(...m.v(x,5.499,z),.183,.041,0xc2975e);
    m.f.post(...m.v(x,5.472,z),.117,.046,0xffebbd)
   }
  }
  for(let j of [0,2*n])g.quad(p(j,0,5.718),p(j,.347,5.718),p(j,.347,-5.833),p(j,0,-5.833),pearl);
  for(let x of [-3.923,23.06]){
   m.post(x,2.311,.184,.212,6.426,0x343336);
   m.post(x,.237,.184,.261,.352,bronze)
  }
  for(let j=0;j<18;j++){
   let x=-22.38+j*2.778;
   if(Math.abs(x)<3||Math.abs(x+11.46)<4.89||x>7.2&&x<14)continue;
   m.post(x,.441,.048,.075,1.073,0xa18254);
   m.post(x,.856,.048,.082,.081,0xf0e1b2)
  }
 }
 function upper(m,walls){
  let fr=studioGlazing(m),b=Nantah.facade(m),Y=roofBase,T=Y+room*3;
  for(let [left,right,n] of [[-40.853,-4.803,12],[4.734,34.236,10]]){
   const u=(left+right)*.5,w=right-left;
   // The volumes hang free above the stair and glass entrance.
   m.block(u,-13.869,w-.132,23.981,Y+.008,room*3,0,0x313a3d,0xaea99e);
   m.box(u,Y-.131,-13.167,w+.073,.351,26.522,0xc8ad88);
   m.box(u,T+.182,-13.239,w+.177,.234,26.514,ash);
   walls.span(left,right,Y,n);
   for(let j=0;j<3;j++){
    const y=Y+room*j;
    fr.panel(left,-1.744,right,-1.744,y+.127,room-.201,1.423,0x503c2a);
    for(let x of [left,right]){
     b(x,y+2.114,-6.371,.198,4.242,12.08,skin);
     b(x,y+2.124,-19.147,.221,4.214,13.477,white);
     b(x,y+2.115,-3.83,.224,4.228,.037,join)
    }
   }
   for(let j=0;j<2;j++)for(let i=0;i<n;i++){
    const x=left+(i+.5)*w/n,y=Y+.148+j*room;
    if((i+2*j)%5)continue;
    b(x,y+.999,-1.214,2.042,.064,.277,body);
    b(x,y+.233,-1.191,2.041,.161,.626,join)
   }
   // Flat roof with a tiled service alley and two fan decks.
   for(let z of [-6,-21.816])b(u,T+.452,z,w-.231,.42,.133,stone);
   for(let x of [u-5.853,u+5.853]){
    b(x,T+.956,-14.552,5.876,1.393,6.232,0xdad6ce);
    for(let d of [-1,1])for(let i of [-1,1]){
     m.f.post(...m.v(x+d*1.433,T+1.719,-14.531+i*1.553),1.048,.168,0x777e80);
     m.f.post(...m.v(x+d*1.433,T+1.814,-14.531+i*1.553),.23,.089,light)
    }
   }
  }
  fr.commit()
 }
 function base(m){
  const b=Nantah.facade(m),glassWall=studioGlazing(m);
  const flight=(x,z,w,hi,n,step,lo)=>{
   recordStairs(m,x,z,w,hi,n,step,.355,lo);
   for(let j=0;j<n;j++){
    let v=z+j*step,y=lerp(hi,lo,j/n);
    m.box(x,y-.248,v,w,.496,step+.017,stone);
    b(x,y-.037,v+step*.5,w,.068,.036,0x8d8679);
    b(x,y+.008,v+step*.5-.074,w-.158,.027,.039,0xeee3ca)
   }
   for(let side of [-1,1]){
    let u=x+side*(w/2-.095);
    brace(m,[u,hi+.926,z-step*.48],[u,lo+.952,z+step*n],.043,join);
    for(let j=0;j<n;j+=2)m.post(u,lerp(hi,lo,j/n)+.458,z+j*step,.036,.921,0x645d50)
   }
  };
  for(let [x,f] of [[-29.37,22.819],[19.314,29.175]]){
   let r=x-f/2,u=x+f/2;
   m.block(x,-13.369,f,20.914,-5.394,13.174,0,0x334144,0x857960);
   glassWall.panel(r,-2.821,u,-2.821,-1.322,8.771,1.728,0x372f29);
   for(let j=0;j<2;j++){
    b(x,j*3.55+.087,-2.411,f,.181,.288,0x372b21);
    for(let i=0;i<12;i++)b(lerp(r,u,i/11),j*3.55+1.782,-2.727,.091,3.522,.221,0x41362f)
   }
   for(let i=0;i<4;i++){
    let k=lerp(r+1.011,u-1.033,i/3);
    m.post(k,2.044,-1.814,.247,11.638,body);
    m.post(k,7.622,-1.814,.445,.27,0x4f4c49)
   }
  }
  // Folded canopy and inset illuminated lobby.
  for(let x of [8.493,12.696,16.963,21.238,25.547]){
   b(x,1.817,-2.488,3.37,3.553,.059,0x455351);
   for(let k=-2;k<=2;k++)b(x+.656*k,1.91,-2.42,.046,3.508,.151,0x9f8569);
   b(x,3.382,-2.29,3.117,.069,.138,0xffeacb);
   b(x,1.162,-2.291,3.232,.079,.055,0x857965)
  }
  for(let d of [-1,1])b(12.731+.256*d,1.446,-2.273,.038,1.385,.098,pearl);
  b(12.706,3.823,-2.19,5.913,.547,.38,0x554632);
  m.sign('SCHOOL OF DESIGN AND ENVIRONMENT',12.702,3.855,-1.961,5.42,.347,'#fff1cb');
  // The sunken stair and the narrower path beside it are separate.
  for(let [u,w]of [[-17.529,1.668],[-5.681,1.836]]){
   m.box(u,2.28,-12.192,w,11.176,23.21,stone);
   b(u,4.482,-.534,w+.081,.225,.199,0xcac2b5)
  }
  m.box(-11.59,3.64,-20.866,13.341,8.113,11.883,0x404d4f);
  glassWall.panel(-16.961,-14.827,-6.372,-14.827,4.41,3.4,1.477,0x7e7063);
  b(-11.633,7.447,-11.054,9.696,.131,7.933,0xcab093);
  for(let i=0;i<5;i++)b(-11.62,7.338,-13.727+i*1.281,5.833,.073,.126,0xffe6b8);
  deckSlab(m,-10.437,1.306,14.104,.51,.046,.34,0xbab8ac);
  deckSlab(m,-10.469,-.822,14.087,3.932,.219,.567,0xc6c3bc);
  flight(-11.605,-10.433,10.211,4.429,24,.367,.219);
  deckSlab(m,-11.639,-12.763,10.558,4.726,4.429,.348,0xddd9cd);
  b(-11.67,7.246,-14.682,9.539,.488,.168,0x453e37);
  m.sign('SDE  1',-11.622,7.276,-14.533,2.092,.458,'#f2e7cc');
  // Throughway to the light court. Three hanging bridges cross above it.
  deckSlab(m,.311,1.288,7.432,.528,.042,.305,0xb8b8ac);
  deckSlab(m,.35,-2.752,7.393,7.647,.219,.654,0xc8c3b9);
  flight(.227,-12.084,3.691,3.273,17,.377,.219);
  deckSlab(m,.202,-19.273,3.839,14.829,3.273,.393,0xd7cec0);
  for(let i of [-1,1]){
   for(let j=0;j<11;j++){
    const y=.226+.304*j,v=-5.996-j*.632;
    m.box(.193+i*3.274,y-.69,v,2.713,1.466,.64,0x858b78);
    SlopeGarden.tuft(m,.234+i*3.364,y-.191,v,2.414,1.424,j%3?1:0,.6)
   }
   m.box(.185+i*3.223,1.623,-19.48,2.617,3.186,13.768,0x988771);
   SlopeGarden.bed(m,.191+i*3.306,-12.574,.208+i*3.289,-26.248,2.676,1.958,i<0?0:1,3.231);
   SlopeGarden.bed(m,.247+i*3.826,-4.932,.247+i*3.842,-1.328,1.518,1.058,1,.183)
  }
  for(let j=0;j<3;j++){
   const Y=8.132+4.295*j,z=-16.471-j*.387;
   m.box(-.029,Y-.197,z,9.795,.412,3.841,white);
   glassWall.panel(-4.777,z+1.664,4.7,z+1.664,Y,2.856,1.27,0xe2e6dc);
   b(.021,Y+3.153,z,9.969,.512,3.952,white);
   for(let i=-3;i<=3;i++)b(1.352*i,Y+1.536,z+1.834,.104,3.048,.267,white)
  }
  m.sign('SDE1',-5.691,2.381,-.503,1.623,.516,'#50483e');
  glassWall.commit();zigzag(m)
 }
 function garden(s){
  let b=Nantah.facade(s),g=studioGlazing(s);
  // The east return is a long pale rainscreen, interrupted by shaded
  // terraces and a narrow stair. The two connectors meet SDE2 at the rear.
  s.block(19.774,-3.933,27.55,51.869,-6.13,24.893,6,0xcdcdca,0xb1b3ad,2);
  let east=setAxis(s,33.769,-3.871,-PI/2);east.base=s.base;
  for(let j=0;j<4;j++){
   let y=4.266+j*3.641;
   b(19.798,y,-4.159,27.818,.25,51.58,white);
   b(5.834,y,-4.073,.894,.36,51.685,white);
   for(let i=0;i<31;i++)b(5.818,y+1.791,-29.256+i*1.649,.412,3.312,.091,0xbebdb6)
  }
  for(let u of [-20.24,-9.25,1.701,12.227,23.519]){
   let z=1.318;
   east.box(u,12.166,z,7.978,12.894,.257,0x868e8d);
   for(let i=-8;i<=8;i++)east.box(u+i*.452,12.213,z+.326,.135,12.986,.418,light);
   for(let y of [6.039,10.19,14.466,18.561])east.box(u,y,1.462,7.947,.132,.621,pearl)
  }
  // South offices and the rounded landing where the two main volumes meet.
  s.block(12.582,33.706,42.147,23.964,-5.184,22.847,5,0xd6d4cb,0xb3b0a9,2);
  const arc=setAxis(s,-10.707,30.475);arc.base=s.base;
  s.block(-11.662,28.427,15.631,11.079,-4.286,20.58,4,0xdbcfbd,0xa19b93,2);
  arc.mass(arc.ring(0,0,11.891,70),-5.967,21.123,4,0x779099,0xdfc4a8,2);
  for(let [y,dy,r,c] of [[-4.71,6.211,12.154,0x645d55],[1.47,1.799,13.009,0xd8ae87],[5.712,2.224,12.145,0xd9b291],[10.373,1.964,12.145,0xd6af8c],[14.749,1.957,12.135,0xe1bd99]]){
   arc.band(0,0,r,r,y,y+dy,c,68);arc.band(0,0,r,11.759,y+dy,y+dy,c,68);
   arc.band(0,0,r,11.805,y,y,0xb08a6d,68)
  }
  arc.cap(arc.ring(0,0,11.871,68),16.7,0xc5b6a3);
  for(let i=0;i<28;i++){
   let a=i*tau/53-PI/2;
   b(-10.707+11.867*Math.sin(a),9.102,30.475+11.863*Math.cos(a),.109,11.948,.127,0x92785c,-a)
  }
  s.box(-23.172,7.281,29.125,3.046,21.758,7.577,0xb99d7d);
  s.box(-23.171,8.774,32.957,2.2,16.612,.161,0x4a4643);
  for(let i=0;i<52;i++)b(-23.156,.766+i*.316,33.09,2.126,.126,.244,0x887d69);
  for(let i=0;i<57;i++)b(-8.863+i*.753,9.163,45.98,.134,16.611,.678,0xb1ab9d);
  for(let z of [1.597,5.61,9.646,13.704,17.713])b(12.396,z,45.873,42.839,.249,.916,stone);
  // The raised floor of the jungle court returns to a sheltered walk.
  const y=3.273;
  deckSlab(s,.617,-6.657,9.731,4.199,y,.479,0xc9cec7);
  deckSlab(s,.728,8.317,2.516,25.906,y,.361,0xd3cec4);
  for(let d of [-1,1]){
   let x=.631+2.973*d;
   s.box(x,.428,8.37,3.24,5.537,25.619,0xa4a299);
   SlopeGarden.bed(s,x,-4.198,x,20.987,3.185,1.769,d<0?1:3,y);
   for(let j=0;j<7;j++){
    let z=-2.889+j*3.829;
    SlopeGarden.tuft(s,x,y-.081,z,2.895,2.09+.332*(j%4),1,.884);
    if(j%3===0){
     s.post(x,y+3.405,z,.119,7.292,0x584738);
     for(let k=0;k<5;k++){
      let t=k*tau/5,u=x+Math.cos(t)*1.246,v=z+Math.sin(t)*1.395;
      brace(s,[x,y+2.988,z],[u,y+5.468,v],.071,0x604935,4);
      SlopeGarden.tuft(s,u,y+5.187,v,2.816,2.471+.573*Math.sin(k+j),k%2?1:3,.871)
     }
    }
   }
   b(.743+d*1.271,y+.211,8.212,.102,.397,25.648,white)
  }
  for(let j=0;j<3;j++){
   let y0=8.227+j*4.293;
   s.box(.972,y0,19.424,10.803,.372,4.759,pearl);
   g.panel(-3.582,17.074,5.876,17.074,y0+.128,3.61,1.355,0xccc9bf);
   s.box(.914,y0+3.935,19.417,10.787,.549,4.915,0xc9cac2)
  }
  g.commit()
 }
 function first(s){
  s.base=12.037;
  const m=setAxis(s,-30.671,pivot,PI/2);m.base=s.base;
  const shades=wings(m);
  upper(m,shades);
  const lower=setAxis(m,0,-2.623);lower.base=m.base;
  base(lower);garden(s);jungle(s);
  // Join the diagonal teaching wing at the actual bend in the footprint.
  s.mass([[-28.333,-47.707],[-8.683,-66.541],[-3.507,-44.617],[-3.481,-30.224],[-28.288,-30.113]],-1.311,22.406,5,0xabb5b9,light,2);
  shades.finish()
 }
 function third(s){
  s.base=18.744;
  const b=Nantah.facade(s),screens=wings(s);
  s.block(-.219,-1.261,94.355,25.952,-5.75,20.243,4,0xb4b5ac,ash,2);
  const y=1.829,h=4.193;
  screens.span(-47.211,46.614,y,31,14.159,h);
  for(let d of [-1,1]){
   b(46.722*d,8.177,.153,.581,12.789,28.114,0xcab693);
   for(let i=0;i<4;i++)b(46.742*d,1.892+4.213*i,.131,.608,.047,27.946,0x958774)
  }
  for(let i=0;i<4;i++){
   b(0,1.996+i*h,-13.429,94.334,.364,.932,white);
   if(i===3)break;
   for(let j=0;j<=26;j++){
    const x=-46.611+3.571*j;
    b(x,3.993+i*h,-13.722,.156,3.922,1.426,stone)
   }
  }
  for(let i=0;i<6;i++){
   let x=-38.875+i*15.567;
   b(x,14.943,5.537,12.541,.773,3.16,0xcaedea);
   for(let j=0;j<7;j++)b(x-5.904+1.966*j,15.384,5.521,.075,.125,3.198,white);
   b(x,15.23,-6.253,6.446,1.421,4.973,light);
   for(let d of [-1,1])s.f.post(...s.v(x+d*1.512,16.078,-6.255),1.158,.281,ash)
  }
  screens.finish()
 }
 function jungle(s){
  const b=Nantah.facade(s),stack=studioGlazing(s);
  // Deep reveals facing the green slot, ivory fins on the side away from
  // the golden screens. Preserve the clear opening on the centre landing.
  for(let [a,c] of [[-45.384,-11.57],[-2.034,26.737]]){
   let z=(a+c)*.5,L=c-a;
   for(let j=0;j<4;j++){
    const y=3.345+j*4.327;
    s.box(-3.751,y+.171,z,1.113,.354,L,white);
    stack.panel(-3.801,a,-3.801,c,y+.45,3.742,1.804,light);
    for(let i=0;i<Math.floor(L/.623);i++)b(-3.377,y+2.294,a+.295+i*.623,.657,4.012,.076,0xd3cab7)
   }
   b(-3.819,20.987,z,.96,.257,L,stone)
  }
  for(let j=0;j<3;j++){
   let y=6.641+j*4.323;
   s.box(-14.838,y,-6.801,4.043,.373,9.734,pearl);
   s.box(-14.847,y+1.986,-6.82,3.739,3.796,9.711,glass);
   stack.panel(-17.043,-11.642,-17.043,-1.982,y+.203,3.789,1.659,0xe2d9be);
   b(-14.897,y+4.017,-6.813,4.227,.426,9.749,pearl)
  }
  for(let k of [-5.873,3.682,10.172,18.805]){
   const x=k<0?-1.263:4.085;
   let y=3.197,h=k<0?12.486:14.307;
   // These high trees are visible in the gap above the entrance.
   s.post(x,y+h*.408,k,.167,.876*h,0x665237);
   for(let n=0;n<9;n++){
    let a=n*2.392+1,r=1.327+1.496*Math.pow(Math.sin(a),2);
    let u=x+Math.cos(a)*r,v=k+Math.sin(a)*r,b=y+h+.76*Math.cos(n*.93);
    brace(s,[x,y+.633*h,k],[u,b-.431,v],.087,0x4e4b37,5);
    SlopeGarden.tuft(s,u,b-.833,v,3.813,2.339+(n%3)*.354,n%2?1:3,.979)
   }
  }
  stack.commit()
 }
 function greenery(k){
  const s=k.site(-552.8,60.9,.343),m=k.siteAt(s,-30.671,pivot,PI/2),g=k.garden;
  const cluster=[[-26.643,37.736,.687,-1],[-44.773,23.47,.989,-1],[-49.481,10.179,1.077,1],[-55.882,-22,.718,-1],[.543,-13.675,.948,-1],[1.964,9.287,1.216,1],[-37.924,-23.613,.661,-1]];
  for(let t of cluster){
   t.push(k.y(s,t[0],t[1]));
   k.shadow.add(s,t[0],t[1],1.184,1.161,2.21,.423)
  }
  ReflectionCourt.rainFrames(s,0,()=>{},cluster);
  k.pavement(m,2.394,-2.631,54.819,2.782,0xded8c8,.083,1.13);
  k.pavement(m,-12.216,-.954,20.863,1.217,0xd3c9b3,.065,1.41);
  k.pavement(m,20.245,-.787,17.44,1.849,0xd4cbbf,.088,1.119);
  k.pavement(s,-29.941,28.427,3.938,19.371,0xd0c8bb,.082,1.331);
  for(let [x,z,v,w]of [[-28.717,36.317,1.373,5.277],[-24.343,36.024,4.775,1.116],[-26.994,38.292,2.467,6.527],[-31.376,16.753,1.173,5.169],[-32.373,10.811,1.269,4.629],[-37.316,-10.353,1.133,3.39],[-35.436,-22.136,4.611,2.477],[-36.327,-33.357,6.371,12.652],[-46.737,-4.487,1.312,6.672]]){
   g.bed(s,x,z,v,w,.579,'hedge',0x50683a,.069);
   g.bed(s,x-.081,z,v*.914,w*.832,.844,'sedge',0x6b8647,.138);
   g.bed(s,x+.042,z,v*.917,w*.761,.442,'bloom',[0xd7aa67,0xe4d967,0xd8776a],.385)
  }
  // The covered path skirts the forecourt, tying into the two glazed blocks.
  const d=k.siteAt(m,-24.5,-.735);
  for(let j=0;j<4;j++){
   let u=2.551+j*2.547;
   d.box(0,4.258,u,3.194,.223,2.666,0xe6ded2);
   d.box(0,4.146,u,3.32,.196,2.714,0xa4a3a0);
   d.box(0,3.982,u,2.925,.158,2.543,white)
  }
  for(let u of [1.31,10.175]){
   let end=k.y(d,0,u);
   d.post(0,(4+end)/2,u,.189,4.184-end,0xc9c6b9)
  }
  k.pavement(d,0,6.188,3.18,11.249,0xcfccc1,.097,1.153);
  for(let x of [-27.753,-38.786])k.lamp(s,x,35.431,4.56)
 }
 return {first,third,opening,level,greenery}
})();
