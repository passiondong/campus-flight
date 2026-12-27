'use strict';
// NUS Techno Edge · To-Gather. The published walk, the rock garden
// photographs and the canteen roof set out the two connected levels.
// Movement and the arrangement of furniture on L3 are approximations.
const ToGather=(()=>{
 const y=5.991,cream=0xf2eee5,white=0xf0f0ea,concrete=0xc3beb0,grey=0x888b8c,
  steel=0x646764,black=0x1f2b31,brass=0xe0b870,teal=0x205653,cedar=0x96604b;
 function edge(s,roof,voids){
  const boards=new Batch();
  for(let j=0;j<roof.length;j++){
   const k=(j+1)%roof.length,vs=[roof[j],roof[k],voids[k],voids[j]];
   const v=vs.map(t=>s.v(t[0],y-.004,t[1]));
   for(const ii of [[0,1,2],[2,3,0]])boards.tri(...ii.map(i=>v[i]),0xb9a795,ii.flatMap(i=>vs[i]))
  }
  const mat=new T.MeshStandardMaterial({roughness:.662,metalness:.057,vertexColors:true,side:T.DoubleSide});
  mat.customProgramCacheKey=()=> 'te-garden-boards';
  mat.onBeforeCompile=q=>{
   q.vertexShader='varying vec2 pl;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npl=uv;');
   q.fragmentShader=`varying vec2 pl;
   float tePl(vec2 p){vec3 k=fract(p.xyx*vec3(.1775,.1928,.1231));k+=dot(k,k.yzx+32.23);return fract((k.x+k.y)*k.z);}
   float teNoise(vec2 p){
    vec2 d=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(tePl(d),tePl(d+vec2(1.,0.)),f.x),mix(tePl(d+vec2(0.,1.)),tePl(d+1.),f.x),f.y);
   }
   `+q.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 g=vec2(pl.x*5.176,pl.y*.553);
    g.y+=floor(g.x)*.379;
    float v=tePl(floor(g));
    vec2 st=abs(fract(g)-.5),expand=fwidth(g)+.00001;
    vec2 line=1.-smoothstep(.5-expand*.883,.5+expand*.613,st+vec2(.008,.00086));
    float loose=.79+.23*v;
    float age=teNoise(pl*vec2(74.,1.883));
    float wood=teNoise(pl*vec2(138.88,6.44)+.311*age);
    float grain=mix(.5,.553*age+.447*wood,1.-smoothstep(.057,.631,expand.x));
    float radial=length((pl-vec2(12.49,4.18))*vec2(.747,.914));
    float shade=1.-smoothstep(2.1,3.66,radial);
    float shadow1=1.-smoothstep(.0,.736,abs(pl.x-18.471));
    diffuseColor.rgb*=loose*(.736+.514*grain)*(.641+.359*min(line.x,line.y))*(1.-.211*shade-.266*shadow1);
   `)
  };
  const surf=boards.build(mat,false,true);surf.name='Rock Garden · timber deck';
  const line=(x,z,u,v,inset)=>{
   const d=Math.hypot(x-u,z-v),a=Math.atan2(v-z,u-x);
   if(d<.003)return;
   const X=(x+u)/2,Z=(z+v)/2;
   // Two clear gaps: one into the coffee arcade, one at lift lobby 2.
   if(!inset&&X>17.986&&Z> -7.653&&Z< -3.108)return;
   if(!inset&&Z< -14.701&&X> -14.072&&X<12.79)return;
   if(!inset){
    const bar=(h,v,col)=>s.f.box(...s.v(X,y+h,Z),d+.012,v,.074,col,-a-s.angle);
    bar(1.018,.059,0x9f9f90);bar(.219,.063,grey);
    s.f.box(...s.v(X,y+.075,Z),d+.023,.222,.158,0xb6b5ac,-a-s.angle);
    const n=Math.max(1,Math.ceil(d/.162));
    for(let j=0;j<n;j++){
     const q=s.v(lerp(x,u,j/n),y+.593,lerp(z,v,j/n));
     s.f.box(...q,.031,.857,.054,0x918e80,-s.angle-a)
    }
   }
   const ax=Math.sin(a)*.071,az=-Math.cos(a)*.071;
   addShape([[x+ax,z+az],[u+ax,v+az],[u-ax,v-az],[x-ax,z-az]].map(p=>s.pt(...p)),s.base+y-.013,s.base+y+1.079)
  };
  for(let j=0;j<roof.length;j++){
   const k=(j+1)%roof.length,p=[roof[j],roof[k],voids[k],voids[j]].map(t=>s.pt(...t));
   const hi=s.base+y;
   addShape(p,hi-.497,hi,()=>hi);
   const [x,z]=roof[j],[u,v]=roof[k],span=Math.hypot(u-x,v-z),n=Math.max(1,Math.ceil(span/.614));
   for(let i=0;i<n;i++){
    line(lerp(x,u,i/n),lerp(z,v,i/n),lerp(x,u,(i+1)/n),lerp(z,v,(i+1)/n),false)
   }
   line(...voids[j],...voids[k],true)
  }
 }
 function link(s,r){
  const ax=11.036,A=-56.756,B=-18.091,peak=-25.932;
  const start=3.921,end=y,high=y+.291;
  const at=z=>z<peak?lerp(start,high,T.MathUtils.smoothstep(z,A,peak)*.137+.863*clamp((z-A)/(peak-A),0,1)):
    lerp(high,end,clamp((z-peak)/(B-peak),0,1));
  const pieces=44;
  for(let j=0;j<pieces;j++){
   const a=lerp(A,B,j/pieces),b=lerp(A,B,(j+1)/pieces);
   const u=at(a),v=at(b),mid=(a+b)/2,mh=(u+v)/2,span=Math.hypot(b-a,u-v);
   const tilt=-Math.atan2(v-u,b-a);
   r.part('tile',ax,mh-.151,mid,3.767,.302,span+.006,0xa9aea9,0,tilt);
   r.part('soffit',ax,mh+3.232,mid,4.14,.223,span+.012,white,0,tilt);
   const flight=(x,z)=>s.base+at((z-s.z)*s.c-(x-s.x)*s.s);
   r.hit(ax,Math.min(u,v)-.319,mid,3.764,Math.abs(v-u)+.32,b-a+.004,flight);
   r.hit(ax,mh+3.126,mid,4.123,.274,b-a+.003);
   for(let k of [-1,1]){
    let x=ax+k*1.814;
    r.part('stone',x,mh-.186,mid,.216,.453,span+.016,cream,0,tilt);
    r.part('stone',x,mh+3.27,mid,.32,.594,span+.041,cream,0,tilt);
    r.hit(x,Math.min(u,v),mid,.149,1.131,b-a+.014);
    for(let h of [.172,.94,1.076])r.beam([x,u+h,a],[x,v+h,b],.042,grey);
    for(let t of [0,.2,.4,.6,.8])r.box(x,lerp(u,v,t)+.538,lerp(a,b,t),.033,.988,.032,0x888b82)
   }
   if(j%5===2){
    r.lamp(ax,mh+3.098,mid,.427,.044,.423);
    r.round(ax+.947,mh+3.083,mid,.121,.073,white)
   }
  }
  for(let j=0;j<=6;j++){
   let z=lerp(A+1.851,B-1.474,j/6),h=at(z),base=height(...s.pt(ax,z))-s.base-.719;
   for(let side of [-1,1]){
    const x=ax+side*1.934;
    r.wall(x,z,.328,.427,base,h+3.276-base,white);
    r.box(x,h+.303,z,.347,.608,.436,0x8e938f)
   }
   s.box(ax,h-.428,z,4.321,.431,.599,white)
  }
  // Keep the overpass silhouette from the air even beyond interior LOD.
  for(let [z,Z]of[[A,peak],[peak,B]]){
   for(let k=0;k<8;k++){
    let a=lerp(z,Z,k/8),b=lerp(z,Z,(k+1)/8);
    const p=(x,z)=>s.v(x,at(z)+3.457,z);
    s.tops.quad(p(ax-2.166,a),p(ax+2.166,a),p(ax+2.166,b),p(ax-2.166,b),0xc8c7c1)
   }
  }
  r.buttonSign('↑    TECHNO EDGE    •    03','TO-GATHER     /     ROCK GARDEN',ax,at(A+3.184)+2.609,A+3.184,2.821,.483,PI);
  r.buttonSign('↑      E1    /    E4','PITSTOP     •      E-CUBES',ax,at(A+3.184)+2.609,A+3.299,2.788,.483,0)
 }
 function lifts(s,r){
  const x=21.236,z=-5.482;
  const Y1=0;
  for(let h of [Y1,y]){
   r.floor(19.611,z,3.743,4.707,h+.012,.311,0xbcb7ad,'tile');
   r.wall(19.583,z-2.156,3.612,.191,h,.973,white);
   r.wall(19.683,z+2.152,3.618,.184,h,1.011,white);
   r.box(19.676,h+1.067,z-2.152,3.668,.079,.063,grey);
   r.box(19.692,h+1.094,z+2.154,3.684,.082,.068,grey);
   r.panel(21.453,z,5.827,4.779,h+3.257,.291,0xe3dbcd,'soffit');
   r.lamp(19.766,h+3.232,z,.612,.037,.627);
   r.print.sign('LIFT    2',20.921,h+1.797,z+1.492,.587,.322,-PI/2,'#544234','#efe6cd');
   r.buttonSign(h?'↑     L1   /   CANTEEN':'↑     L3   /   TO-GATHER','TECHNO    EDGE      •      LIFT   2',19.083,h+2.736,z,2.562,.418,-PI/2)
  }
  s.box(24.422,3.055,z,.312,13.386,4.354,concrete);
  for(let k of [-1,1]){
   s.box(22.715,3.021,z+k*2.079,3.369,13.354,.264,0xd3c6b6);
   s.box(21.324,3.044,z+k*1.925,.218,13.593,.222,white)
  }
  s.box(21.215,4.656,z,.239,2.724,4.177,0xd6cbbd);
  s.box(21.217,-1.358,z,.237,2.697,4.218,0xd9cdb9);
  s.box(22.611,9.719,z,4.861,.389,5.139,0xe6e1d7);
  for(let i=0;i<11;i++)s.box(24.618,3.154,z+.371*(i-5),.184,12.879,.119,i%3?0x896753:0x795f4d);
  new GalleryLift(r,x,z,PI/2,'TE',['L1','L3'],[Y1,y],[4.019,4.017],[.21,-.78])
 }
 function deck(s,r){
  r.floor(-.512,-11.562,27.941,13.707,y+.017,.298,0xc1b9ac,'tile');
  r.floor(7.845,-21.556,10.426,6.818,y+.014,.26,0xb8b2a3,'tile');
  s.box(1.066,5.178,-21.509,13.944,1.138,14.911,0x9a8976);
  s.box(-3.773,5.283,-12.321,19.594,1.344,10.639,0xb7b4ac);
  s.box(8.615,5.157,-21.564,7.91,1.167,6.893,white);
  // The brown fins stop short of the central opening. The entrance
  // faces the seating area and the landscaped deck.
  r.panel(.526,-12.231,25.322,10.649,y+3.568,.327,0xe2ded1,'soffit');
  r.panel(-1.617,-9.325,26.941,6.276,y+3.488,.088,0xf1f0e7,'soffit');
  for(let [x,z,b,d]of[[-13.629,-12.328,.316,11.456],[-7.588,-18.225,12.196,.342],[3.219,-23.551,.287,6.664]]){
   r.wall(x,z,b,d,y,3.669,0xd2cbbd)
  }
  r.wall(11.732,-18.587,.47,1.076,y,3.661,white);
  r.wall(7.935,-17.64,.482,1.212,y,3.661,white);
  r.wall(8.539,-23.806,1.183,10.609,y,3.674,0xc2b7a9);
  r.wall(5.892,-26.991,6.107,.299,y,3.686,white);
  r.wall(5.9,-23.087,4.939,7.442,y,3.674,0x355351);
  r.wall(12.844,-17.411,.383,4.619,y,1.191,white);
  r.wall(12.926,-20.644,.327,1.864,y,1.149,cream);
  r.box(12.824,y+1.156,-18.466,.461,.091,6.195,grey);
  r.buttonSign('LIFT    2    →','←   COFFEE     •    ROCK  GARDEN    ↑',10.302,y+2.886,-15.63,3.166,.507,PI);
  const bed=courtNursery(s);
  for(let x of [-12.247,-6.686,5.31,10.778]){
   r.wall(x,-6.859,.678,.727,y,3.682,white);
   r.box(x,y+.211,-6.858,.698,.412,.748,0xbbb6ab);
   r.lamp(x-.8,y+3.45,-7.569,.156,.057,.171)
  }
  for(let [x,z]of[[-12.244,-7.012],[-6.478,-6.917],[10.719,-7.181]]){
   r.round(x,y+.422,z,.718,.867,0xb4aa94);
   r.round(x,y+.852,z,.755,.093,0xd9d0bf);
   bed.palm(x+.096,y+.66,z,1.637,1.093,.11);
   for(let i=0;i<7;i++)bed.shrub(x+.391*Math.sin(i),y+1.061,z+.416*Math.cos(i),.467,.287,.471,i%2?0x62833d:0x548848,i*.745);
   r.hit(x,y,z,1.518,.999,1.561)
  }
  bed.bind(118);
  for(let j of [-1,1])for(let i=0;i<17;i++){
   const x=(j<0?-11.993:5.942)+.289*i;
   r.wood(x,y+1.824,-6.675,.112,3.544,.264,0x976e54,.343)
  }
  r.hit(-9.656,y,-6.674,5.064,3.562,.274);
  r.hit(8.223,y,-6.671,4.924,3.567,.286);
  for(let z of [-14.93,-10.728,-7.803])for(let x=-11.341;x<10.7;x+=2.611){
   r.lamp(x,y+3.397,z,.118,.038,.113);
   r.round(x,y+3.443,z,.084,.071,0xd9d0bd)
  }
  for(let k=0;k<10;k++)r.lamp(-11.683+k*2.189,y+3.438,-6.456,.154,.041,.152)
 }
 function cafe(r){
  r.wall(-1.943,-17.741,11.717,.474,y,3.529,0x463628,'wood');
  r.wall(-6.477,-15.403,.355,4.714,y,3.536,0x494039);
  r.wood(-1.551,y+3.091,-14.336,10.91,.369,5.622,0x96744c);
  r.wood(-1.557,y+2.943,-11.428,11.139,.221,.286,0xbb925e);
  r.box(-1.552,y+2.818,-11.444,11.068,.063,.221,0x6f593f);
  r.lamp(-1.539,y+2.779,-11.382,10.983,.051,.057,0xffe2a6);
  r.print.sign('S T A R B U C K S',-.691,y+3.067,-11.283,4.273,.438,0,'#856242','#fff9ef','',1.164);
  r.box(-.692,y+3.074,-11.349,4.561,.569,.09,0x88634c);
  for(let x of [-6.446,3.517]){
   r.wall(x,-13.591,.516,.747,y,2.978,0x3d4642);
   r.box(x,y+1.028,-13.506,.195,1.68,.591,0x755237)
  }
  r.wall(-1.556,-12.603,9.358,1.542,y,.982,0xb7895b,'wood');
  r.box(-1.573,y+1.001,-12.596,9.536,.124,1.669,0xe1d5bd);
  r.box(-1.569,y+.16,-11.807,9.352,.219,.105,0x302c27);
  for(let j=0;j<54;j++)r.wood(-6.066+j*.172,y+.552,-11.787,.031,.726,.031,0x745234);
  for(let j=0;j<5;j++){
   let x=-5.236+j*1.786;
   r.wood(x,y+1.828,-17.459,1.755,1.651,.27,0xb78e6b);
   r.box(x,y+2.034,-17.244,1.639,1.212,.178,j<3?0x262e2c:0x94543e);
   r.print.sign(['COFFEE','BREW','TEA','ICE','BAKERY'][j],x,y+2.414,-17.142,1.387,.238,0,j<3?'#252b2a':'#995942','#ffedce');
   for(let c of [-1,1])for(let i=0;i<8;i++){
    r.box(x+.322*c,y+1.591+.084*i,-17.144,.289+.144*r.rand(),.021,.019,i%4?0xd6caae:0xffd280)
   }
   r.box(x,y+.502,-16.807,1.771,.992,.891,0x4e4c45);
   r.box(x,y+1.031,-16.751,1.798,.069,1.001,0xaca798);
   for(let i=0;i<4;i++){
    let u=x-.524+i*.338;
    r.round(u,y+1.257,-16.692,.124,.371,[0xe1dbbe,0x674534,0x383931,0x886241][i]);
    r.round(u,y+1.483,-16.692,.097,.079,black)
   }
   r.lamp(x,y+2.866,-14.283,.125,.067,.141)
  }
  // Espresso group, grinders, paper cup stacks and the display case.
  r.box(.927,y+1.299,-12.444,1.414,.473,.624,0x595f63);
  r.box(.914,y+1.389,-12.086,1.432,.193,.118,0x252b2c);
  for(let j of [-1,0,1]){
   let x=.908+j*.418;
   r.box(x,y+1.627,-12.487,.28,.222,.372,0x282828);
   r.round(x,y+1.801,-12.515,.116,.162,0xbeb29d);
   r.round(x,y+1.898,-12.515,.127,.039,black);
   r.box(x,y+1.379,-12.004,.238,.038,.057,0xa7bfbd)
  }
  for(let j=0;j<6;j++){
   const x=-1.213+j*.231;
   r.round(x,y+1.174,-12.341,.084,.226,j%2?cream:0x5e402f);
   r.round(x,y+1.289,-12.341,.097,.032,white)
  }
  const a=-4.253;
  for(let j of [0,1,2]){
   const h=y+1.103+j*.237;
   r.box(a,h,-12.234,2.701,.038,.73,0x6e624a);
   for(let i=0;i<7;i++)r.part('pastry',a-1.079+i*.355,h+.083,-12.118,.143,.086,.103,[0xd2954b,0xbc733b,0x7c512b,0xdda565][(j+i)%4]);
   r.lamp(a,h+.198,-12.428,2.494,.021,.024,0xffdc96)
  }
  r.part('glass',a,y+1.427,-11.843,2.643,.762,.018,0xf4fff7);
  r.box(a,y+1.808,-12.202,2.729,.073,.786,0x6a645b);
  for(let i of [-1,0,1])r.box(a+i*1.332,y+1.422,-11.797,.04,.763,.051,steel);
  r.box(2.556,y+1.311,-12.078,.506,.333,.124,0x2d3634);
  r.box(2.58,y+1.119,-12.102,.141,.128,.087,steel);
  r.npcAt('tecafeA',-.722,y+.033,-13.834,PI,'walker','Alex','咖啡师');
  r.npcAt('tecafeB',2.322,y+.03,-10.916,.167,'hiker','Tessa','等咖啡的同学');
  r.shade(-1.411,y,-12.371,9.576,1.827,.832,.974)
 }
 function stoneLantern(s,r,x,z,a){
  const color=0xe5dfcc;
  const t=setAxis(s,x,z,a*.93);t.base=s.base+y;
  t.band(0,0,.334,.312,.115,.21,color,23);
  t.band(0,0,.303,.197,.21,.271,0xcbc9b4,24);
  if(a){
   // A stone light on a curved neck, seen to the left of the rock bed.
   let last=[0,.218,-.032];
   for(let i=0;i<=12;i++){
    const t=PI*(.5+i/12),p=[-.431*Math.cos(t),.682-.472*Math.sin(t),-.03];
    r.beam([x+last[0],y+last[1],z+last[2]],[x+p[0],y+p[1],z+p[2]],.083,color,'round');
    last=p
   }
  }else{
   for(let j=0;j<3;j++){
    let a=tau*j/3;
    t.post(.194*Math.cos(a),.344,.194*Math.sin(a),.084,.352,0xceccb9)
   }
   t.band(0,0,.331,.256,.471,.523,color,7)
  }
  let h=a?1.135:.527;
  t.band(0,0,.19,.286,h,h+.091,0xd8d6c7,8);
  r.lamp(x,y+h+.211,z,.321,.218,.298,0xffdf96);
  for(let k=0;k<6;k++)t.post(.199*Math.cos(k*PI/3),h+.212,.199*Math.sin(k*PI/3),.033,.262,color);
  t.band(0,0,.337,.361,h+.32,h+.369,0xb9b7ac,9);
  t.band(0,0,.361,.126,h+.367,h+.497,color,9);
  t.band(0,0,.116,.06,h+.502,h+.613,color,11);
  t.band(0,0,.071,.017,h+.601,h+.753,color,10)
 }
 function pergola(s,r,x,z,width,len,table){
  const shade=0x202b30;
  for(let k of [-1,1]){
   const u=x+k*width/2,v=z+k*len/2;
   for(let j of [-1,1]){
    s.box(u,y+1.541,z+j*len/2,.168,3.079,.164,shade);
    s.box(u,y+.121,z+j*len/2,.203,.251,.221,0x31393c)
   }
   s.box(u,y+2.991,z,.205,.296,len+.19,shade);
   s.box(x,y+2.991,v,width+.206,.301,.204,shade);
   r.lamp(u-k*.176,y+2.891,z,.056,.038,len-.374,0xffefcd)
  }
  const n=Math.floor(len/.196);
  for(let i=0;i<n;i++){
   let v=z+len*((i+.5)/n-.5);
   s.f.box(...s.v(x,y+3.035,v),width-.093,.162,.092,black,-s.angle)
  }
  r.hit(x,y+2.867,z,width,.291,len);
  r.shade(x,y,z,width-.911,len-.541,.552,.613);
  if(table){
   r.wall(x,z,.96,len-.898,y,.912,0xe3e2d5);
   r.box(x,y+.969,z,1.11,.119,len-.78,0xf3ede0);
   for(let i of [-1,1])for(let j of [-1,1]){
    let v=z+j*(len-.661)*.288,u=x+i*.981;
    r.chair(u,v,i<0?-PI*.5:PI*.5,0x41483f,true);
    r.hit(u,y,v,.482,.716,.458)
   }
   r.round(x,y+1.172,z,.177,.34,0x9e8875);
   for(let i=0;i<9;i++)r.beam([x,y+1.251,z],[x+.215*Math.sin(i*1.785),y+1.398+.267*r.rand(),z+.232*Math.cos(i*1.785)],.051,i%2?0x557932:0x74874b)
  }else{
   for(let j of [-1,1]){
    const u=x+j*(width/2-.459);
    r.wall(u,z,.683,len-.764,y,.411,cedar,'wood');
    for(let j of [-1,0,1])r.wood(u+.227*j,y+.437,z,.209,.087,len-.659,0xa5714f);
    r.action(u,y,z,1.263,'在凉棚下休息',()=>Venues.sit(r.v(u,y+1.246,z),s.angle-j*PI*.5),.062,.483)
   }
  }
 }
 function stoneSurface(s,r,rim,scale){
  // Separate, narrow chips at ground level. Fine-scale variation stays
  // on the surface shader instead of tessellating every pebble.
  const q=new Batch();
  for(let [k,H,col] of [[1,.033,0xf1eee2],[.954,.044,0x43484a],[.872,.061,0xcccabe]]){
   const pts=scale(k);
   for(let [a,b,c]of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])){
    const vs=[pts[c],pts[b],pts[a]];
    q.tri(...vs.map(([x,z])=>s.v(x,y+H,z)),col,vs.flat())
   }
  }
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  mat.customProgramCacheKey=()=> 'te-garden-small-stones';
  mat.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec2 stoneUv;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstoneUv=uv;');
   sh.fragmentShader=`varying vec2 stoneUv;
    float teHash(vec2 v){
     vec3 a=fract(v.xyx*vec3(.1031,.1033,.0973));
     a+=dot(a,a.yzx+33.33);
     return fract((a.x+a.y)*a.z);
    }
   `+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 tile=stoneUv*vec2(43.,53.);
    tile.x+=step(1.,mod(floor(tile.y),2.))*.5;
    float key=teHash(floor(tile));
    float key2=teHash(floor(stoneUv*13.67));
    float key3=teHash(floor(stoneUv*7.424+vec2(17.,13.)));
    float gain=1.-smoothstep(.39,1.33,max(fwidth(tile).x,fwidth(tile).y));
    float d=length((fract(tile)-.48)*vec2(1.-.19*key,.92+.17*key));
    float chip=(.5+1.087*key)*(1.-smoothstep(.354,.66,d-.077*key)*.476);
    float lit=mix(.926,chip,gain)*(.779+.259*key2+.227*key3);
    float front=1.-smoothstep(.947,1.854,length((stoneUv-vec2(12.329,2.58))*vec2(.526,1.297)));
    float edge=1.-smoothstep(.184,.732,min(distance(stoneUv,vec2(14.81,2.904)),distance(stoneUv,vec2(10.07,2.441))));
    float sun=smoothstep(0.,.10,abs(stoneUv.y-2.614));
    diffuseColor.rgb*=lit*(1.-.201*front-.36*edge)*(1.-.166*(1.-sun)*front);
   `)
  };
  q.build(mat,false,false).name='Rock Garden · gravel';
  r.box(9.441,y+.461,2.841,.113,.897,.117,black);
  r.lamp(9.438,y+.801,2.783,.056,.049,.019);
  r.shade(9.446,y,2.746,.124,.136,.87,.152)
 }
 function blades(s,r,beds){
  // Folded tapering leaves with a midrib. The outer leaves droop.
  const foliage=new Batch();
  for(let [x,z,scale]of [[14.452,3.811,1.046],[9.835,4.383,.799],[13.912,3.838,.597],[9.753,8.661,.917],[10.413,16.128,1.109],[13.138,17.994,.803]]){
   for(let j=0;j<42;j++){
    const t=j*2.39996,ca=Math.cos(t),sa=Math.sin(t);
    const q=scale*(.928+r.rand()*.174),f=(j+.5)/42;
    const out=(.143+f*.86)*q,up=q*(1.293-.462*f+ .232*r.rand());
    const tone=[0x487232,0x405931,0x334c24,0x657845,0x354f25][j%5];
    const width=q*(.048+.064*r.rand());
    const point=(v,k)=>{
     const o=out*(.147+.928*v),d=width*k*(.28+.72*Math.sin(v*PI))*(1.-Math.pow(v,5.7));
     const a=t+.16*Math.sin(v*PI);
     return s.v(x+o*Math.cos(a)-sa*d,y+.127+up*(v+.232*Math.sin(v*PI)*f)-.043*Math.abs(k),z+o*Math.sin(a)+ca*d)
    };
    for(let k of [-1,1])for(let i=0;i<6;i++){
     const u=i/6,v=(i+1)/6;
     const p=[point(u,k),point(u,0),point(v,0),point(v,k)];
     const c=i<2?0x2c4321:k>0?tone:i===5?0x90a557:0x58703c;
     if(k>0)p.reverse();foliage.quad(...p,c)
    }
   }
   beds.shrub(x,y+.291,z,.436,.483,.551,0x597636,1.12)
  }
  const o=foliage.build(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.716,metalness:.02}),false,true);
  o.name='To-Gather · rosettes'
 }
 function cafeLife(s,r){
  // Outdoor fans hang below the leading edge of the canopy.
  const fans=[];
  const whiteMat=new T.MeshStandardMaterial({color:0xf0ede3,roughness:.472,metalness:.152});
  for(let x of [-9.113,2.316,8.147]){
   let z=-8.714;
   r.round(x,y+3.183,z,.042,.611,steel);
   r.round(x,y+2.894,z,.191,.278,0xd6d3c9);
   const blades=new T.Group();blades.position.set(x,y+2.894,z);r.root.add(blades);
   for(let j=0;j<3;j++){
    const a=tau*j/3,b=new T.Mesh(new T.BoxGeometry(.917,.027,.173),whiteMat);
    b.rotation.order='YXZ';b.rotation.set(.147,-a,0);b.position.set(Math.cos(a)*.611,0,Math.sin(a)*.611);
    blades.add(b)
   }
   fans.push(blades)
  }
  r.update=dt=>{for(let [j,a] of fans.entries())a.rotation.y-=dt*(4.454+j*.528)};
  // Community tables and laptop users on the sheltered side.
  for(let [j,x,z]of [[0,-9.752,-14.73],[1,-9.391,-4.118],[2,-9.393,-1.615],[3,8.033,-2.579]]){
   const tone=[0x5a6d63,0x98704c,0x687774];
   let w=j?2.417:3.776;
   r.deck=y+.012;
   r.desk(x,z,w,.911,.768,j?0xab7951:0x9a8261);
   r.hit(x,y,z,w+.277,.856,2.193);
   for(let k of [-1,1])for(let side of [-1,1]){
    let u=x+w*.229*k,v=z+.898*side;
    r.chair(u,v,side>0?PI:0,tone[(j+1)%3]);
    if((j===0||j===3)&&side>0&&k===1||j===2&&side<0&&k===-1){
     r.npcAt('tegarden'+j,u,y+.03,v,side>0?0:PI,j===3?'hiker':'walker',['Ravi','Yong','Ash','Mia'][j],'在三层自习','reading');
     r.box(u,y+.811,z+.161*side,.322,.033,.216,0x9c9f9b);
     r.part('stone',u,y+.932,z+.057*side,.322,.224,.024,0x405059,0,-side*.222);
     r.round(u-.293,y+.917,z+.246*side,.063,.203,0xd7bc9a);
     r.round(u-.293,y+1.031,z+.246*side,.073,.035,0x594531)
    }else if(k===1)r.action(u,y,v,1.457,'咖啡区入座',()=>Venues.sit(r.v(u,y+1.239,v),s.angle+(side>0?0:PI)),.374,.219)
   }
  }
  // Steel shelving integrated in the left-hand wall of the lounge.
  for(let k=0;k<5;k++){
   let v=-15.691+k*1.182;
   r.wood(-13.154,y+1.862,v,.661,3.19,1.181,0x9d7651);
   for(let i=0;i<4;i++){
    const h=y+1.035+i*.511;
    r.box(-12.921,h,v,.261,.484,1.129,0x3d413b);
    r.wood(-12.716,h-.242,v,.456,.043,1.166,0xb68958);
    for(let j=0;j<6;j++){
     let a=.183+.226*r.rand();
     r.box(-12.715,h-.207+a*.5,v-.462+j*.182,.23,a,.164,[0xbeb195,0xd0b174,0x758575,0x46665b,0x954437,0x9c6644][(i+j+2*k)%6]);
     r.box(-12.59,h-.103,v-.461+j*.182,.018,.049,.123,cream)
    }
   }
  }
  r.box(-8.183,y+1.849,-18.026,5.773,1.458,.081,teal);
  r.print.sign('TO-GATHER',-8.186,y+1.86,-17.974,4.682,1.094,0,'#205653','#fff5de','STUDENT  LIFE     /     CDE');
  r.deck=y
 }
 function garden(s,r){
  const beds=courtNursery(s);
  r.deck=y;
  const rim=easedCorners([[10.684,1.081],[14.474,1.079],[16.419,2.751],[16.016,20.826],[14.427,22.191],[9.286,20.021],[8.022,15.041],[8.745,3.94]],3.241,9);
  const scale=t=>rim.map(([x,z])=>[12.194+(x-12.194)*t,11.108+(z-11.108)*t]);
  stoneSurface(s,r,rim,scale);
  for(let i=0;i<rim.length;i++){
   const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length];
   const a=Math.atan2(v-z,u-x);
   r.box((x+u)*.5,y+.072,(z+v)*.5,Math.hypot(u-x,v-z)+.028,.132,.126,0xe4e3db,-a)
  }
  // Gravel grain and the path of grey, irregular stepping stones.
  for(let i=0;i<1485;i++){
   const x=8.01+r.rand()*8.88,z=1.212+r.rand()*19.709;
   if(!inRing(x,z,rim))continue;
   const f=.014+.022*r.rand(),k=Math.abs(x-12.32)>3.087||z<1.972;
   r.part('gravel',x,y+(k?.049:.067),z,f,.014+f*.331,f*.774,k?0x434844:i%4?0xe7e6dc:0xacb3ac,i*2.14)
  }
  for(let j=0;j<18;j++){
   const x=12.476+1.241*Math.cos(j*.29+.881),z=4.127+j*.861;
   r.part('pebble',x,y+.057,z,.416,.067,.393,j%3?0x919996:0x6f7c79,j*.534)
  }
  const gravel=[[11.722,2.69,.364,.581,.327],[12.386,2.529,.503,.782,.474],[13.041,2.855,.392,.371,.293],[10.167,3.871,.354,.336,.487],[14.917,8.163,.471,.49,.553],[9.871,15.116,.547,.991,.436],[10.228,15.179,.363,.422,.488]];
  for(let [j,[x,z,w,h,d]] of gravel.entries()){
   r.part('pebble',x,y+.111,z,w,h,d,[0xabae9e,0x8d9081,0xb6b1a1,0xbdb9b1][j%4],j*1.981,.088*j);
   r.shade(x,y,z,w,d,.733,.237)
  }
  stoneLantern(s,r,14.811,2.898,1);stoneLantern(s,r,10.078,2.422,0);
  // A single planted patch contains the lanterns and foreground rocks.
  r.hit(12.363,y+.067,2.634,5.075,1.287,1.928);
  blades(s,r,beds);
  for(let j=0;j<109;j++){
   let z=2.118+18.268*r.rand(),x=(j%2?9.371:14.862)+.381*Math.sin(j);
   if(z<3.72)x=11.098+r.rand()*3.117;
   if(z>6&&z<11.1||z>15.578)continue;
   beds.shrub(x,y+.139,z,.312,.227+.344*r.rand(),.289,j%4?0x6b8a45:0x3f6840,r.rand()*tau)
  }
  pergola(s,r,9.973,7.182,3.146,4.831,true);
  pergola(s,r,14.729,10.906,3.318,5.462,false);
  pergola(s,r,10.193,18.058,3.452,4.728,false);
  pergola(s,r,14.639,18.716,3.451,4.484,true);
  pergola(s,r,1.661,23.686,5.333,3.317,false);
  for(let i=0;i<5;i++){
   let z=-.348+i*5.406;
   r.wall(-13.129,z,1.316,4.993,y,.594,0xa7805b,'wood');
   r.box(-13.13,y+.649,z,1.414,.113,5.097,white);
   for(let j=0;j<12;j++)beds.shrub(-13.078+.289*Math.sin(j),y+.904,z+.393*j-2.131,.508,.478,.493,j%2?0x82a044:0x619338,i+j*.88);
   if(i%2===1)beds.palm(-13.17,y+.662,z,3.31,1.664,.212)
  }
  for(let [x,z]of [[-8.327,18.087],[-8.327,10.563],[-8.381,3.273],[-3.463,21.011]]){
   r.wall(x,z,3.659,2.151,y,.632,0xb49a7a,'wood');
   r.box(x,y+.66,z,3.765,.078,2.262,white);
   r.box(x,y+.706,z,3.494,.066,2.016,0x433d2c);
   for(let j=0;j<18;j++){
    const u=x+(j%6-2.51)*.536,v=z+Math.floor(j/6)*.574-.562;
    beds.shrub(u,y+.838,v,.362,.19+r.rand()*.265,.362,[0x94ac4e,0x7a9a38,0x526d32][j%3],j*1.4)
   }
   for(let k of [-1,1])for(let l of [-1,1])r.round(x+1.463*k,y+1.366,z+.791*l,.034,1.479,0x766b49);
   if(z<6||z>20){
    const u=x+.517;
    r.wood(u,y+1.111,z+1.072,.074,1.286,.076,0x765739);
    r.box(u,y+1.584,z+1.06,1.965,.392,.043,0x315646);
    r.print.sign('COMMUNITY    GARDEN',u,y+1.589,z+1.086,1.931,.361,0,'#315646','#fcffed')
   }
  }
  beds.bind(146)
 }
 class Town extends CDECommons{
  recipe(){return 'teDeck'}
  geometry(k){
   if(k==='pastry')return new T.DodecahedronGeometry(1,1);
   if(k==='pebble'){
    const g=new T.DodecahedronGeometry(1,1),p=g.attributes.position;
    for(let i=0;i<p.count;i++){
     const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
     const f=.941+.115*Math.sin(x*11.66+z*3.13+y*9.823)+.081*Math.sin(y*4.43+z*13.01+x*8.57);
     p.setXYZ(i,x*f-.237*y,Math.min(.875,y)*f,z*f+.134*y)
    }
    g.computeVertexNormals();return g
   }
   if(k==='gravel')return new T.OctahedronGeometry(1);
  }
  grain(k){
   if(k!=='pebble')return super.grain(k);
   return `
    vec2 xz=vec2(roomPos.x+.371*roomPos.y,roomPos.z-.682*roomPos.y);
    float a=texture2D(roomSurface,xz*1.187).r;
    float b=texture2D(roomSurface,xz*4.497).g;
    float wet=1.-smoothstep(.0,.162,roomPos.y-6.043);
    float band=cos(126.172*(roomPos.x+.588*roomPos.z)+41.32*roomPos.y+a*39.443+b*14.216);
    diffuseColor.rgb*=vec3(.621,.633,.685)*(.626+1.108*a+1.02*b)*(.877+.096*band)*(1.-.456*wet);
   `
  }
  illuminate(k){
   return super.illuminate(k)+`
    float terrace=smoothstep(-13.,-4.75,roomPos.z);
    float trim=1.-smoothstep(.025,.397,abs(roomPos.y-5.991));
    float back=1.-smoothstep(-13.,-6.3,roomPos.z);
    float rear=smoothstep(-27.,-20.,roomPos.z)*back;
    float fall=smoothstep(3.1,8.,roomPos.x);
    vec3 hue=mix(vec3(1.129,.979,.834),vec3(.977,1.,1.028),terrace);
    float daylight=(1.-insideNight);
    outgoingLight*=hue*(.78+.38*terrace*daylight+.16*daylight-.083*rear);
    outgoingLight+=diffuseColor.rgb*vec3(.161,.112,.058)*rear*(1.-.7*fall);
   `
  }
 }
 function build(s){
  s.b.sourceLabel='CDE 三层照片、Forum Architects 与室内摄影。栈桥坡度、天井和家具布置按游戏地形估算';
  s.b.sourceUrl='https://cde.nus.edu.sg/student-life/resources/cde-to-gather/';
  const r=new Town(s,'Techno Edge · To-Gather',158,2.055,2.19,y);
  link(s,r);lifts(s,r);deck(s,r);cafe(r);cafeLife(s,r);garden(s,r);
  r.finish()
 }
 return {edge,build}
})();
