'use strict';
// L1: Eight numbered fabric carrels, tables, a timber MPR and the small
// collection behind the quiet room. The photo references show two types
// of seating: tubular black chairs and a compact wheeled study chair.
const HonStudy=(()=>{
 const {F,W,M,U,R}=HonBuilding;
 const {axis,boards}=ArtsLink;
 const {cup,laptop}=EducationCentre;
 const ivory=0xf6f4ee,white=0xeeeae6,light=0xd9dee0,ash=0xa2a5a6,steel=0x868987,iron=0x33363b,
  blue=0x243b52,navy=0x193452,ink=0x24272c,oak=0xd4b691,wood=0xac7450,teak=0x996344,
  cloud=0xb7b8b4,olive=0x70804f,green=0x567450;
 function lid(r,x,z,y,w,d,n,m,col=ivory){
  // Soft T-grid. The strip at the edge of each cell is a return slot.
  r.part('tile',x,y,z,w,.079,d,col);
  const l=x-w*.5,u=z-d*.5,px=w/n,pz=d/m;
  for(let j=0;j<=n*3;j++)r.box(l+j*px/3,y-.047,z,.022,.018,d-.034,0xa6a6a6);
  for(let i=0;i<=m*3;i++)r.box(x,y-.048,u+i*pz/3,w-.034,.018,.018,0xacb0ae);
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){
   const a=l+(j+.5)*px,b=u+(i+.5)*pz;
   r.box(a,y-.076,b,1.097,.068,.391,light);
   for(let k of [-1,1])r.lamp(a,y-.119,b+k*.089,1.05,.019,.13,0xf5ffff);
   if((i+j)%3!==1){
    r.box(a+px*.352,y-.066,b,.386,.042,.393,ash);
    for(let k=0;k<4;k++){const s=.326-k*.071;r.box(a+px*.352,y-.09-k*.014,b,s,.014,s,k%2?light:steel)}
   }
  }
 }
 function glazing(r,x,z,X,Z,y,h,n=0,c=0xc6d9d5){
  const {w,t,q}=axis(x,z,X,Z),l=w*.5;
  n=n||Math.ceil(w/1.617);
  r.part('glass',...q(l,y+h*.5),w,h,.038,c,-t);
  r.hit(...q(l,y),w,h,.089,false,t);
  for(let j=0;j<=n;j++)r.box(...q(w*j/n,y+h*.5),.063,h+.005,.089,white,-t);
  for(let k of [.066,h-.083])r.box(...q(l,y+k),w+.091,.125,.111,ivory,-t);
  r.box(...q(l,y+1.016),w,.031,.057,steel,-t)
 }
 function chair(r,x,y,z,side=1,guest=null,wheels=false,label='坐下自习'){
  const a=side>0?0:PI;
  if(wheels){
   r.round(x,y+.273,z,.051,.401,iron);
   for(let i=0;i<5;i++){
    const b=i*tau/5,u=x+Math.cos(b)*.286,t=z+Math.sin(b)*.286;
    r.beam([x,y+.124,z],[u,y+.078,t],.042,ink);
    r.part('soft',u,y+.043,t,.041,.04,.034,ink)
   }
  }else for(let k of [-1,1]){
   const u=x+k*.214;
   r.beam([u,y+.017,z-.136*side],[u,y+.448,z-.152*side],.023,ink,'rod');
   r.beam([u,y+.017,z+.252*side],[u,y+.451,z+.164*side],.021,ink,'rod')
  }
  for(let k of [-1,1]){
   const u=x+k*.201;
   r.beam([u,y+.396,z+.182*side],[u,y+.889,z+.247*side],.025,ink,'rod');
   if(wheels){
    r.box(u+k*.036,y+.533,z,.024,.249,.093,iron);
    r.box(u+k*.038,y+.667,z,.056,.054,.325,ink)
   }
  }
  r.box(x,y+.418,z,.447,.084,.363,ink);
  r.part('soft',x,y+.468,z,.248,.057,.224,0x303236);
  for(let i of [-1,0,1])r.part('fabric',x+i*.151,y+.777,z+(.243-.023*i*i)*side,.161,.319,.055,0x33343a,a+i*.238*side,.126);
  r.hit(x,y,z,.428,.792,.519);
  if(guest)KentReading.readerAt(r,x,y,z,a,...guest);
  else r.action(x,y,z+side*.356,1.431,label,()=>Venues.sit(r.v(x,y+1.224,z),r.site.angle+a),.117,.234)
 }
 function carrels(r,y){
  const z=5.419,w=2.761;
  for(let j=0;j<4;j++){
   const x=7.253+j*w;
   for(let d of [-1,1]){
    const n=1+j+(d===1?4:0),v=z+d*.514;
    const colour=j%2?0x929392:0x878b89;
    r.wood(x,y+.738,v,2.597,.067,1.003,0xd0b595);
    r.wood(x,y+.518,z+.102*d,2.417,.994,.044,0xc8b090);
    r.hit(x,y,v,2.625,.797,1.031);
    const k=x-1.199*d;
    // Soft wide end with two rounded edges and an open return.
    r.part('fabric',k,y+.678,z+.834*d,.182,1.356,1.624,colour);
    r.round(k,y+.68,z+1.63*d,.092,1.347,colour);
    r.part('fabric',x-.821*d,y+.678,z+1.665*d,.817,1.356,.135,colour);
    r.round(x-.421*d,y+.678,z+1.665*d,.069,1.349,colour);
    r.hit(k,y,z+.829*d,.192,1.371,1.651);
    r.hit(x-.793*d,y,z+1.661*d,.889,1.373,.146);
    r.print.sign('0'+n,x-.82*d,y+1.167,z+1.744*d,.412,.228,d>0?0:PI,'#39404a','#f9f7f1');
    const reader=n===2?['hsread-b','Zoe']:n===7?['hsread-c','Irfan']:null;
    chair(r,x+.272*d,y,z+1.265*d,d,reader,true,'自习隔间 0'+n+' · 入座');
    if(reader)KentReading.openBook(r,x+.286*d,y+.773,z+.726*d,d);
    else if(n===5||n===8)laptop(r,x+.22*d,y+.774,z+.538*d,d);
    else r.wood(x-.617*d,y+.789,z+.631*d,.237,.047,.313,n%2?0x354963:0x916342);
    r.box(x+.655*d,y+1.136,z+.127*d,.23,.162,.076,light);
    for(let k of [-1,1])r.box(x+.655*d+k*.061,y+1.147,z+.173*d,.051,.053,.018,iron)
   }
   r.part('fabric',x,y+.671,z,w-.041,1.341,.171,0x9e9f9b);
   r.hit(x,y,z,w-.037,1.331,.167);
   r.box(x,y+1.352,z,w-.026,.026,.164,0xc4c4c0)
  }
  for(let x of [5.925,16.905]){
   r.part('fabric',x,y+.69,z,.112,1.38,2.849,cloud);r.hit(x,y,z,.109,1.337,2.844)
  }
 }
 function mpr(r,x,z,y,count,rows){
  const w=1.238;
  for(let i=0;i<rows;i++){
   const v=z+i*3.657,end=x+(count-1)*w*.5;
   r.wood(end,y+.993,v,count*w+.041,.823,.074,wood);
   r.hit(end,y+.01,v,count*w+.061,1.381,.084);
   for(let j=0;j<=count;j++){
    const u=x+w*(j-.5);
    r.wood(u,y+.739,v,.058,1.457,1.553,j%2?wood:teak);
    r.wood(u,y+1.444,v,.08,.057,1.581,0xc89565);
    r.hit(u,y,v,.084,1.483,1.549);
    if(j===count)break;
    for(let k of [-1,1]){
     const a=u+w*.5;
     r.wood(a,y+.728,v+k*.369,1.213,.06,.696,0xc5966c);
     r.wood(a,y+1.174,v+k*.197,1.221,.059,.327,0xc1926f);
     r.box(a,y+.543,v+k*.141,1.137,.256,.029,0x8c583a);
     r.box(a+.454*k,y+.902,v+k*.071,.165,.119,.051,iron);
     const reader=y===F&&((j===1&&i===1&&k===1)||(j===count-2&&i===0&&k<0));
     const name=reader?(i===1?['hsmpr-a','Kaya']:['hsmpr-b','Ian']):null;
     chair(r,a,y,v+k*.953,k,name,false,'在木桌前自习');
     if(name)KentReading.openBook(r,a,y+.757,v+k*.437,k);
     else if((i+j+k)%5===1)r.wood(a-.13,y+.786,v+.398*k,.321,.051,.292,0x936a55);
     else if((i+j+k)%5===3)cup(r,a+.399,y+.754,v+k*.436)
    }
   }
   r.hit(end,y,v,w*count,.756,1.368)
  }
 }
 function students(r){
  // The uninterrupted line to the stacks runs along z=0.
  r.part('ashFloor',9.428,-.043,.136,33.734,.107,18.894,0xb59b80);
  r.part('ashFloor',19.952,-.044,16.624,13.353,.108,14.51,0xc0a387);
  r.part('ashFloor',29.171,-.048,.325,8.919,.115,16.812,0xd0b8a3);
  lid(r,13.621,.002,3.255,40.074,19.323,9,5);
  lid(r,19.911,16.532,3.254,12.559,13.55,3,3);
  for(let u of [-1.41,5.151,12.913,20.582,28.067]){
   for(let z of [-7.923,9.297]){
    r.wall(u,z,.472,.482,F,3.413,ivory);
    r.box(u,.089,z,.494,.187,.502,steel)
   }
  }
  carrels(r,F);
  for(let j=0;j<3;j++){
   for(let i=0;i<2;i++){
    const x=5.246+i*5.828+j*1.391;
    const v=-4.561;
    if(j===1)r.hit(x,0,v,4.127,.761,1.388);
    r.wood(x,.736,v,1.391,.076,1.366,0xceaf82);
    r.part('fabric',x,.929,v,1.377,.389,.061,0x595850);
    for(let k of [-1,1]){
     const guest=j===2&&i===0&&k<0?['hsread-a','Lynn']:null;
     r.box(x+.599*k,.365,v,.081,.682,.946,light);
     chair(r,x,F,v+.967*k,k,guest);
     if(guest)KentReading.openBook(r,x,.777,v-.424,-1);
     else if((j+i+k)%3===0)laptop(r,x,.78,v+.374*k,k)
    }
   }
  }
  glazing(r,3.28,-9.426,20.759,-9.426,0,3.249);
  glazing(r,3.28,9.55,14.27,9.55,0,3.249);
  glazing(r,20.773,-9.518,20.773,-1.659,0,3.217);
  glazing(r,20.773,2.399,20.773,9.594,0,3.217);
  r.box(20.748,2.963,.365,.249,.571,4.083,white);
  r.print.sign('QUIET STUDY AREA',20.887,2.955,.373,3.99,.53,PI/2,'#eeeae6','#273336');
  r.print.sign('01    –    08',20.618,2.935,.373,3.94,.512,-PI/2,'#31495e','#fefbea');
  r.wall(14.191,14.983,.251,9.378,0,3.303,ivory);
  glazing(r,14.232,19.644,14.232,23.608,0,3.263);
  glazing(r,14.245,10.242,17.377,10.242,0,3.241);
  glazing(r,20.101,10.242,26.144,10.242,0,3.241);
  r.box(18.723,2.836,10.298,2.91,.863,.206,white);
  r.print.sign('MPR',18.719,2.863,10.177,2.777,.768,PI,'#f5f5f0','#203c54','MULTI-PURPOSE  ROOM');
  mpr(r,16.464,14.377,0,7,2);
  for(let x of [17.204,21.167,24.962]){
   r.wood(x,.76,23.328,2.116,.07,.822,oak);
   r.box(x,.352,23.529,1.896,.737,.154,ivory);
   r.hit(x,0,23.32,2.069,.785,.814);
   for(let a of [-.547,.547])chair(r,x+a,F,22.541,-1)
  }
  // Full-height reading wall and career handouts beside the lift.
  r.wall(-1.683,8.696,3.433,.22,F,3.247,white);
  r.wood(-1.731,1.656,8.503,2.757,1.549,.202,teak);
  r.box(-1.683,1.659,8.377,2.61,1.461,.082,blue);
  for(let i=-2;i<=2;i++){
   const x=-1.654+i*.493;
   r.box(x,1.567,8.288,.417,.62,.112,ivory);
   r.box(x,1.687,8.221,.384,.342,.052,[olive,navy,0xb6492c][(i+3)%3])
  }
  r.print.sign('HSS  /  EVENTS',-1.667,2.124,8.256,2.276,.291,PI,'#243b52','#f7f7f4');
  boards(r,-.422,2.687,.447,PI/2,3.782,['HSSML Collection    ↑','→   LIFT    /    ←   STAIRS'],['↑   Quiet Study Area','MPR    →    /    EXIT    ↑'])
 }
 function build(s,r){
  r.fresh();students(r)
 }
 return {build,lid,glazing,chair,mpr,carrels}
})();
