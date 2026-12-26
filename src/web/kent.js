'use strict';
// South elevation of SDE4, high eaves over a sequence of shaded studio terraces.
function solarRoof(s,x,z,y,w,d,cols,rows){
 const dx=w/cols,dz=d/rows;
 s.box(x,y-.11,z,w+.6,.20,d+.6,0x98a4aa);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  let X=x-w*.5+i*dx+.046,Z=z-d*.5+j*dz+.045;
  let u=X+dx-.084,v=Z+dz-.08;
  let palette=[0x344964,0x304660,0x384d6b,0x314772,0x3b536d,0x385075];
  const col=palette[(i*23+j*17+i*j)%6];
  s.tops.quad(s.v(X,y+.1,Z),s.v(u,y+.1,Z),s.v(u,y+.024,v),s.v(X,y+.024,v),col,1,1,s.i)
 }
}
// The studio facade and recessed lobbies share a daylight reflection pass.
// Blinds, drafting boards and diffuse ceiling strips sit behind the mullions.
function studioGlazing(s){
 const panes=new Batch(),c=canvas(1024,384);
 const grad=c.createLinearGradient(0,0,0,384);
 grad.addColorStop(0,'#314043');grad.addColorStop(.21,'#657678');
 grad.addColorStop(.52,'#496069');grad.addColorStop(1,'#2b4146');
 c.fillStyle=grad;c.fillRect(0,0,1024,384);
 for(let i=0;i<16;i++){
  let n=i*64;
  c.fillStyle=i%4===0?'#293333be':'#415051a3';
  c.fillRect(n,53,i%4===0?16:8,299);
  c.fillStyle='#c9ba9355';c.fillRect(n+9,32,45,2);
  c.fillStyle='#2331368c';c.fillRect(n+11,208+(i%5)*11,42,64);
  c.fillStyle='#9f8968cc';c.fillRect(n,267+i%2*6,64,9);
  c.fillStyle='#1c2e34';c.fillRect(n+11,277,4,42);
  if((i*17+7)%11<4){
   const H=101+(53*i)%184;
   c.fillStyle='#c8c0ab88';c.fillRect(n,0,64,H);
   c.fillStyle='#595e5773';c.fillRect(n,H,64,5)
  }
 }
 const panel=(x,z,X,Z,y,h,span=1.62,frame=0x89938f,tone=0xf7fbff)=>{
  const l=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),n=Math.ceil(l/span);
  const nx=Math.sin(a)*-.067,nz=Math.cos(a)*.067;
  panes.quad(s.v(x,y,z),s.v(X,y,Z),s.v(X,y+h,Z),s.v(x,y+h,z),tone,n/7,1);
  for(let i=0;i<=n;i++){
   const u=lerp(x,X,i/n)+nx,v=lerp(z,Z,i/n)+nz;
   s.box(u,y+h*.5,v,i%4?.067:.118,h,.129,frame,a)
  }
  for(let H of [.118,h-.875,h-.09])s.box((x+X)/2+nx,y+H,(z+Z)/2+nz,l,.095,.11,frame,a)
 };
 const commit=()=>{
  const mat=CampusLight.theatre(new T.MeshLambertMaterial({map:texture(c,true),vertexColors:true,side:T.DoubleSide}));
  const o=panes.build(mat,false,false);
  if(o)o.name='Sun shades · studio curtain wall'
 };
 return {panel,commit}
}

function sdeOutside(x,z){
 if(D.k!=='nus'||Math.abs(x+572.7)>66||Math.abs(z-132.4)>77)return false;
 const a=(x+572.7)*.947012+(z-132.4)*.321210,b=(z-132.4)*.947012-(x+572.7)*.321210;
 return b>16&&b<49&&a> -20&&a<(b<33?34:25)
}

// Folded perforated rainscreens on the two narrow elevations. Normals and
// depth change with each fold. The holes are a mipmapped coverage texture.
function sdeScreen(s){
 const skin=new Batch(),c=canvas(256,512);
 c.fillStyle='#fffcf6';c.fillRect(0,0,256,512);
 c.fillStyle='#887664';
 for(let i=0;i<16;i++)for(let j=0;j<32;j++){
  c.beginPath();c.arc(i*16+4+(j%2)*8,j*16+7,4.81,0,tau);c.fill()
 }
 c.fillStyle='#e9dfce';c.fillRect(0,0,2,512);c.fillRect(0,0,256,4);
 for(let side of [-1,1]){
  const plate=37.57*side;
  s.box(plate,10.736,-4.485,.363,27.874,27.49,0x8c8271);
  const n=28,len=27.86/n;
  const Z=i=>-18.47+i*len;
  const point=(i,y)=>s.v(side*(i%2?38.32:38.742),y,Z(i));
  for(let j=0;j<6;j++){
   const top=24.807-j*4.767;
   for(let i=0;i<n;i++){
    const bot=top-4.733+(j===5&&i>21?.351*(i-21):0);
    const col=i%2===0?0xe6d8c1:0xcab999;
    skin.quad(point(i,bot),point(i+1,bot),point(i+1,top),point(i,top),col,1.15,2.541);
    if(i%4===0)s.box(38.779*side,(top+bot)/2,Z(i),.056,top-bot,.037,0xb9a48b)
   }
   s.box(38.339*side,top+.019,-4.58,.614,.035,27.85,0xb7a58d)
  }
  const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-side*PI/2);
  // x in the rotated frame points south on the west wall.
  t.sign('SDE4',side*13.773,22.71,38.913,5.69,1.97,'#575246')
 }
 const m=CampusLight.panel(new T.MeshLambertMaterial({vertexColors:true,map:texture(c,true),side:T.DoubleSide}));
 skin.build(m,false,false).name='SDE4 · pleated aluminium'
}

// Walking surface and guard walls use the same flight datum as the visible
// steps, so foot placement, landings and the rising diagonal remain aligned.
function sdeFlight(s,x,z,w,lo,hi,n,step){
 const stair=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-PI/2);
 [stair.x,stair.z]=s.pt(x,z);
 const run=n*step,dy=(hi-lo)/n;
 recordStairs(stair,0,step*.5,w,hi,n,step,.085,lo);
 for(let i=0;i<n;i++){
  const u=(i+.5)*step,h=hi-dy*i;
  stair.box(0,h-.165,u,w,.33,step+.009,0xb5b1a8);
  stair.box(0,h-.041,u+step*.5,w,.078,.043,0x9b9992);
  stair.box(0,h+.002,u+step*.5-.07,w-.08,.004,.032,0x726b5c)
 }
 const a=(u,top)=>stair.v(u,hi+top,0),b=(u,top)=>stair.v(u,lo+top,run);
 const band=(l,m,j,k,col)=>s.tops.quad(a(l,j),a(m,k),b(m,k),b(l,j),col,1,1,s.i);
 band(-w/2,w/2,-.353,-.353,0x9a9a92);
 for(let side of [-1,1]){
  const L=side*(w/2-.031),R=side*(w/2+.18);
  band(L,L,-.361,1.12,0xbdbdba);band(R,R,-.355,1.12,0xdeddd8);
  band(L,R,1.12,1.12,0xece9df);band(L,R,-.354,-.354,0xaaaaa6);
  s.tops.quad(a(L,-.346),a(R,-.346),a(R,1.12),a(L,1.12),0xc9c7bd);
  s.tops.quad(b(L,-.346),b(R,-.346),b(R,1.12),b(L,1.12),0xc9c7bd);
  brace(stair,[L-.163*side,hi+.853,-.17],[L-.163*side,lo+.853,run-.17],.037,0x6a7979,7);
  for(let j=0;j<n;j+=4){
   const y=hi+.836-dy*j;
   stair.box(L-side*.075,y-.04,j*step,.18,.062,.062,0x737572)
  }
  recordPrism(stair,[[L,0],[R,0],[R,run],[L,run]],lo-.35,hi+1.129)
 }
}
function sde4(s){
 const white=0xf3f2ee,grey=0xa3a39e,deck=0xceccc6,dark=0x566064,light=0xd8d8cf;
 const plate=(x1,z1,x2,z2,y,t=.36,col=light)=>{
  deckSlab(s,(x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,y,t,col)
 };
 const rail=(x,z,X,Z,y)=>{
  balustrade(s,[[x,z],[X,Z]],y,1.1,0x656e70,true);
  recordPrism(s,[[Math.min(x,X)-.054,Math.min(z,Z)-.054],[Math.max(x,X)+.054,Math.min(z,Z)-.054],
   [Math.max(x,X)+.054,Math.max(z,Z)+.054],[Math.min(x,X)-.054,Math.max(z,Z)+.054]],y,y+1.14)
 };
 const front=studioGlazing(s),panes=front.panel;
 const low=-1.574,event=2.378,mid=7.339;
 // The lower south concourse cuts into the slope. Arrive at the outdoor
 // stair from the garden, ascend to the event space, then climb to a gallery.
 s.block(-.104,-9.084,72.003,11.337,-8.31,10.687,2,0x909a97,grey,2);
 s.block(-21.066,1.08,29.877,12.821,-8.11,10.15,2,0xb1c2c2,dark,2);
 s.block(16.199,-.407,39.222,11.756,-7.46,9.48,1,0x809294,dark,2);
 panes(-36.057,7.715,-6.088,7.715,-2.56,4.592,1.465,dark);
 panes(-3.303,5.654,35.77,5.654,low,3.593,1.451,dark);
 s.box(-21.008,-2.731,7.751,30.75,.38,1.461,grey);
 s.box(15.781,-1.725,5.623,40.86,.365,1.386,grey);
 const arrivalX=16.06;
 plate(11.477,9.726,20.61,18.88,low,2.75,deck);
 plate(8.28,5.522,20.61,9.728,low,2.79,deck);
 s.stairs(arrivalX,19.087,9.087,low,11,.428,1.052);
 for(let j=0;j<=13;j++){
  const x=11.71+j*.673;
  s.box(x,low+.028,14.51,.038,.009,8.714,0x958f82)
 }
 rail(20.487,9.831,20.487,18.683,low);
 rail(11.576,14.479,11.576,18.672,low);
 rail(11.574,9.877,11.574,10.524,low);
 sdeFlight(s,1.982,12.516,3.58,low,event,25,.38);
 plate(-36.241,-12.939,36.23,9.753,event,.46,0xc4c1bc);
 plate(-4.519,9.749,1.985,14.553,event,.46,0xc6c3be);
 rail(-36,9.659,-4.445,9.659,event);
 rail(2.092,9.649,35.891,9.649,event);
 rail(-4.421,9.653,-4.421,14.473,event);
 rail(-4.422,14.471,2.031,14.471,event);
 rail(2.037,9.695,2.037,10.658,event);
 for(let j=0;j<=56;j++){
  const x=j*1.269-35.519;
  s.box(x,event+.028,4.203,.175,.016,10.68,j%3===0?0xb0aaa2:0xb8b5af)
 }
 // Large shaded room on columns, set back from the southern glazed studios.
 s.block(-.12,-10.153,72.428,10.344,event,4.565,1,0x9eaaa6,grey,2);
 s.block(-26.16,.73,19.968,10.789,event,4.564,1,0xb8cbc6,grey,2);
 s.block(23.633,.306,24.769,10.925,event,4.569,1,0x9aaea9,grey,2);
 for(let X of [[-36.23,6.326,-16,6.326],[-16,6.326,-16,-4.801],[-16,-4.804,11.042,-4.804],
  [11.043,-4.801,11.043,5.977],[11.043,5.977,35.97,5.977]])panes(...X,event,4.546,1.455,0x66706d);
 lobby(s,4.31,-4.425,event,7.759,4,0x888e89,0x354749,3.47);
 s.sign('SDE4',8.559,event+3.528,-4.074,3.13,.884,'#ffe8bc');
 // Recess the slab around the internal stair. The gallery is offset so
 // that a walker can still pass beneath the next floor at ground level.
 sdeFlight(s,-8.873,2.647,3.11,event,mid,30,.397);
 plate(-15.917,-4.601,-8.872,6.733,mid,.42,deck);
 rail(-15.77,-4.449,-15.77,6.641,mid);
 rail(-15.78,6.649,-8.94,6.649,mid);
 rail(-8.946,4.402,-8.946,6.652,mid);
 rail(-8.949,-4.45,-8.949,.881,mid);
 rail(-15.77,-4.45,-8.949,-4.45,mid);
 // Typology of suspended glass study boxes, open terraces and projecting
 // horizontal brise-soleil under a deep continuous solar canopy.
 const slab=(a,b,u,v,y,d=.39,c=light)=>s.box((a+u)/2,y-d/2,(b+v)/2,u-a,d,v-b,c);
 const box=(x,z,X,Z,y,h,shade=.94,frame=0x8b908d)=>{
  const B=[[x,z],[X,z],[X,Z],[x,Z]];
  s.mass(B,y-.009,h+.018,0,0x556467,0xbabab8);
  panes(x-.04,Z+.08,X+.04,Z+.08,y,h,1.51,frame);
  panes(X+.04,z,X+.059,Z+.08,y,h,1.51,frame);
  panes(x-.064,Z+.08,x-.065,z,y,h,1.51,frame);
  slab(x-.25,z,X+.25,Z+shade,y,.272,0xcacac1);
  slab(x-.349,z,X+.353,Z+shade,h+y+.144,.357,0xb3b2a9);
  s.box((x+X)*.5,y-.245,Z+shade-.053,X-x+.54,.079,.12,0x777872)
 };
 slab(-37.674,-16.592,37.51,-4.47,mid,.422);
 slab(-37.642,-4.473,-15.895,10.577,mid,.422);
 slab(3.289,-4.477,37.464,10.577,mid,.422);
 slab(-15.911,6.745,3.323,10.579,mid,.424);
 slab(-8.858,4.562,3.348,6.756,mid,.426);
 slab(-8.862,-4.529,3.378,.695,mid,.425);
 // Above the atrium the middle bay only starts behind the gallery.
 box(-36.807,-14.637,-16.073,9.764,mid,4.68,1.946);
 box(-15.997,-14.629,10.04,-4.952,mid,4.688,.347);
 box(10.049,-14.65,36.364,9.73,mid,4.682,2.033);
 balustrade(s,[[-15.986,10.451],[10.267,10.451]],mid,1.08,dark,true);
 slab(-37.53,-16.904,37.58,10.683,12.383,.411);
 box(-36.671,-15.61,36.706,9.131,12.383,4.271,1.652,0x9e9c8f);
 slab(-37.585,-16.026,37.588,10.695,17.04,.42);
 box(-36.726,-15.53,-4.061,5.541,17.04,4.258,1.672);
 box(-4.041,-15.529,36.541,8.613,17.04,4.258,1.337);
 balustrade(s,[[-37,10.593],[37,10.593]],17.034,1.118,0x758484,true);
 slab(-37.49,-16.446,37.497,7.78,21.587,.41);
 s.block(.03,-4.871,66.879,19.831,21.547,3.021,1,0xeee8de,grey,2);
 balustrade(s,[[-37,7.64],[37,7.64]],21.589,1.112,0x7b8582,true);
 front.commit();
 const grid=75.14/7;
 for(let j=0;j<=7;j++){
  const x=-37.57+j*grid;
  // Slender outboard roof columns and the heavier inboard frame.
  const column=j===5?20.929:x;
  s.post(column,8.583,18.691,.247,32.293,white);
  s.post(x,8.153,-16.336,.215,32.332,light);
  s.box(x,24.292,.947,.325,.442,37.296,0xb9b9b2);
  s.box(column,23.97,18.59,.435,.34,1.313,white);
  if(column!==x)s.box((column+x)/2,24.066,18.689,Math.abs(x-column)+.604,.47,.568,0xc8c8bd);
  s.post(x,-.592,8.747,.359,14.96,0xc6c4bd);
  s.post(x,15.75,8.747,.214,18.119,0xc6c4bd);
  s.post(x,8.12,-3.716,.293,32.42,0xcdc9c2);
  for(let h of [event,mid,12.383,17.04,21.587])s.box(x,h-.59,8.755,.78,.496,1.58,0xb5b3aa);
  for(let u of [-18.01,-12.33,-6.665,-1,4.664,10.325,15.981]){
   s.box(x,24.083,u,.334,.22,.279,0x969796)
  }
 }
 // Rear elevation with a recessed drop-off, facing the second campus street.
 for(let k=0;k<=5;k++){
  const y=[-1.797,event,mid,12.383,17.04,21.587][k];
  const h=k<5?4.678:2.65;
  s.block(.07,-14.838,73.144,3.236,y,h,1,0xdce3df,light,2);
  s.box(0,y-.175,-16.808,74.63,.344,2.881,deck)
 }
 // Counter the undercroft shadows with a few warm strip luminaires.
 for(let i=0;i<9;i++){
  const x=-15.15+3.15*i;
  for(let j=0;j<2;j++){
   const z=[-.434,5.57][j];
   if(x< -9&&j===0)continue;
   s.box(x,mid-.511,z,2.108,.076,.088,0x887f6b);
   s.box(x,mid-.557,z,2.054,.038,.073,0xfff2cb)
  }
 }
 s.box(5.01,event+1.19,-1.31,.71,2.38,.276,0x4c615c);
 s.sign('03',5.011,event+2.062,-1.143,.568,.482,'#f9feee');
 s.sign('←  Gallery',5.01,event+1.685,-1.143,.57,.125,'#fffcf1');
 s.sign('Plaza  ↑',5.01,event+1.525,-1.143,.57,.125,'#fffcf1');
 sdeScreen(s);
 s.box(0,24.892,.485,78.225,.734,40.29,white);
 for(let i=0;i<16;i++)s.box(0,24.51,8.624+i*.758,77.5,.049,.051,0xadaea6);
 for(let j=0;j<4;j++)solarRoof(s,-28.29+j*18.86,.245,25.34,18.337,37.032,17,20);
 for(let k of [-1,1]){
  s.box(k*39.001,25.043,.497,.299,.78,40.433,0xe3e4de);
  s.box(0,25.341,.51+20.09*k,77.85,.178,.249,white)
 }
 s.box(-12.935,22.45,-18.605,4.268,4.668,4.947,0xc2c2be);
 // Exhibition tables and scale models line the sheltered upper landing.
 for(let i=0;i<3;i++){
  const x=-14.422+i*1.985,z=-2.411;
  s.box(x,mid+.381,z,.889,.761,.759,0xaea594);
  s.box(x,mid+.797,z,1.54,.088,1.103,0xf1ecde);
  for(let j=0;j<5;j++){
   const H=.091+((i*23+j*19+5)%9)*.039;
   s.box(x-.464+.221*j,mid+.85+H/2,z+Math.cos(i+j)*.186,.179,H,.273,0xe7daba)
  }
 }
 for(let x of [-31.427,-21.117,8.882,26.461]){
  s.box(x,event+.218,8.49,2.833,.427,.709,0xb6b3a6);
  for(let j=-2;j<=2;j++)s.box(x,event+.452,8.49+j*.118,2.856,.062,.099,0xae8669)
 }
}
function sdeGarden(k){
 const s=k.site(-572.7,132.4,.327),g=k.garden;
 k.pavement(s,15.852,29.433,12.135,11.94,0xbab9b5,.064,1.197);
 k.pavement(s,15.852,38.984,6.872,7.181,0xbbbcb5,.06,1.093);
 k.pavement(s,3.532,25.685,12.51,3.802,0xd5d5cc,.061,1.25);
 k.pavement(s,30.365,25.702,16.891,3.839,0xd3d4cd,.06,1.13);
 k.pavement(s,40.386,22.188,3.131,10.946,0xcecfc7,.06,1.075);
 for(let j=0;j<6;j++)k.pavement(s,15.927,24.083+j*1.933,11.803,.232,0x90928f,.079,1.077);
 for(let x of [9.316,22.567]){
  k.lamp(s,x,28.836,3.586);k.lamp(s,x,34.16,3.637);
  const b=x<12?7.21:24.669;
  g.bed(s,b,31.445,4.17,6.579,.615,'hedge',0x456731,.101);
  g.bed(s,b,31.493,2.18,5.717,.936,'bloom',[0xf67a54,0xd53f21],.318)
 }
 for(let u of [-16.435,-10.366,-6.13,-1.382,3.944,8.042,24.139,28.577,32.517]){
  const z=18.071+Math.sin(u*3.6)*1.697;
  g.bed(s,u,z,3.867,3.225,1.934,'palm',[0x2b643a,0x47783c,0x47702c],.12,.92);
  g.bed(s,u,z+1.77,4.133,1.328,.927,'sedge',0x668634,.17)
 }
 for(let u of [-13.741,-6.927,-2.665,2.147,6.401,25.007,29.54]){
  g.bed(s,u,33.155+Math.cos(u*1.818)*.683,4.12,3.58,1.55,'palm',[0x579447,0x588838,0x716734],.102)
 }
 for(let j=0;j<3;j++){
  const x=[-9.12,4.141,29.638][j],v=j===0?26.062:21.278;
  const w=j===0?11.847:j===1?12.574:15.53;
  g.bed(s,x,v,w,4.298,.828,'hedge',0x4e7436,.129);
  g.bed(s,x,v-.17,w*.857,1.555,1.218,'bloom',[0xe87628,0xffbc45,0xd54742],.531);
  g.bed(s,x,v+1.124,w*.838,1.378,.68,'hedge',0x839544,.229)
 }
}

function centralVerandas(b,id,walls,tops,f){
 const s=new Site(b,id,walls,tops,f,.327),white=0xeaece7,wood=0x91542f;
 // Local coordinates follow Kent Ridge Crescent and the main rectangular library block.
 for(let sign of [-1,1]){
  const x=-1+sign*29.3;
  for(let j=0;j<7;j++){
   let z=sign<0&&j===4?36.33:sign<0&&j===3?28.47:.15+j*8.38;
   const raised=sign<0&&(j===3||j===4);
   if(raised)s.box(x,16.12,z,.78,16.86,.76,white);
   else s.box(x,9.77,z,.78,29.57,.76,white);
   s.box(x,20.52,z,1.46,.84,1.12,pearl);
   s.box(x,24.27,z,1.12,.34,1.21,0x9dacae);
   if(j%2===1){
    s.box(x+sign*.64,16.2,z,.12,6.75,2.76,j===1?0x205285:j===3?0xd78030:0x579797)
   }
  }
  for(let y of [4,8.24,12.35,16.46,20.56,24.6]){
   let w=y>20?7.75:5.55;
   if(sign<0&&y===4){
    s.box(x-sign*1.47,y,10.239,w,.46,22.77,white);
    s.box(x-sign*1.47,y,47.292,w,.46,8.514,white);
    for(let end of [10.239,47.292])s.box(x+.32,y+.99,end,.11,.11,end<25?21.54:7.362,iron);
    for(let j=0;j<25;j++)if(j<11||j>20)s.post(x+.32,y+.54,.5+j*2.05,.049,1,iron);
    continue
   }
   s.box(x-sign*1.47,y,25.2,w,.46,52.7,white);
   if(y<24){
    s.box(x-sign*.32,y+.99,25,.11,.11,51,iron);
    for(let j=0;j<25;j++)s.post(x-sign*.32,y+.54,.5+j*2.05,.049,1,iron)
   }
  }
 }
 for(let y of [4.1,8.2,12.3,16.4,20.5,24.6])s.box(-1,y,51.55,54,.4,2.8,white);
 // Raised skylight and the service screen around the air handling equipment.
 s.box(-1,24.85,24.7,52,.58,51,0xb9b9b0);
 s.box(-2,25.91,22.7,28,2.17,19,0xadb2af);
 for(let i=-2;i<=2;i++)s.box(-2,27.08,22.7+i*3.3,26,.28,2.6,i%2?0x9aa9ae:0x829ca7);
 for(let x of [-17.3,13.3])for(let i=0;i<8;i++)s.box(x,25.35+i*.23,22.7,.3,.138,21,metallic);
 for(let z of [5.8,41]){
  for(let i=0;i<4;i++){
   let x=-17+i*9.6;
   s.box(x,25.67,z,6.7,1.28,3.2,0xcdcbc2);
   for(let j of [-1,1])s.post(x+1.67*j,26.36,z,1.24,.14,0x5f6764)
  }
 }
 // Full-height glass lift, external mullions, and book bridge entrance.
 s.block(29.2,14.65,5.56,6,-4,27.35,5,0x98b2c7,0xa6b7bd,2);
 for(let x of [26.7,31.7])for(let z of [11.6,17.7])s.box(x,10.4,z,.4,26.3,.4,white);
 for(let y=0;y<24;y+=4.11)s.box(29.4,y,14.6,5.95,.22,6.49,white);
 for(let j of [-1,1]){
  const x=-1+27.93*j;
  if(j>0){
   s.box(x,3.82,32.4,1.88,6.78,17,glass);
   for(let i=0;i<=8;i++)s.box(x+1.01*j,3.36,24.4+i*2,.18,7,.16,wood)
  }
  const door=setAxis(s,x,32.4,-j*PI*.5),step=.366,n=j<0?33:16;
  const z0=6.257,level=.384,low=z0+(n-.5)*step;
  const width=12.32;
  // Follow the falling terrain below the library datum. The mapped volume
  // still supplies wall collision, so record only the new, walkable entrance.
  const ground=height(...door.pt(0,low))-door.base;
  const h=(level-ground)/n;
  const rim=Math.min(-6.4,ground-1.11);
  const hold=recording;recording=b;
  recordStairs(door,0,z0,width,level,n,step,z0-.88,ground);
  if(j>0)door.box(0,1.91,1.012,16.3,3.7,.195,glass);
  if(j>0)door.box(0,4.14,4.21,20.23,.38,6.41,white);
  else{
   door.box(0,7.973,3.192,22.74,.51,9.743,0xe6e2d9);
   for(let q of [-1,1]){
    door.box(q*3.93,3.996,.192,1.111,7.348,1.176,0xedeae6);
    door.box(q*9.802,3.979,.212,1.09,7.377,1.131,0xeaeae7);
    door.box(q*10.223,3.576,7.429,.719,8.32,.78,0xe6e7e4)
   }
  }
  recording=hold;
  door.box(0,(level+rim)/2,3.443,j<0?21.907:16.28,level-rim,5.45,0xb7b1a2);
  if(j<0){
   door.box(0,8.14,7.994,22.93,.4,.429,white);
   door.box(0,7.798,8.021,22.88,.269,.24,0xc4c6c6);
   door.box(0,7.611,3.458,22.69,.169,9.08,0x373633);
   door.box(0,4.183,-.678,19.799,.588,.26,0x95928b)
  }else{
  door.box(0,4.127,7.455,20.34,1.21,.16,0x19405b);
  door.box(0,3.493,7.47,20.34,.068,.164,0xe18939);
  door.sign('CENTRAL LIBRARY',0,4.135,7.549,10.27,.973,'#fffffb');
  for(let i=-3;i<=3;i++){
   const x=i*2.01;
   if(j>0)door.box(x,1.96,1.19,.063,3.19,.155,iron);
   if(i%2)door.box(x-1,3.927,5.89,1.52,.053,.16,0xfff3bb)
  }
  }
  for(let i=0;i<n;i++){
   const y=level-i*h,z=z0+i*step;
   door.box(0,(y+rim)/2,z,width,y-rim,step+.008,0xd2cec3);
   door.box(0,y-.028,z+step*.5+.009,width,.056,.023,i%11===0?0xe8ac5c:0x8b887d)
  }
  for(let x of [-5.98,-2.09,2.09,5.98]){
   for(let i=0;i<=n;i+=j<0?3:4)door.post(x,level-h*i+.431,z0+i*step,.046,1.01,iron);
   for(let yy of [.57,.93])brace(door,[x,level+yy,z0],[x,ground+yy,low+step*.5],.054,metallic);
   if(Math.abs(x)>3){
    if(j>0)door.box(x*1.214,1.99,6.88,.29,4.59,.29,white);
    door.box(x*1.217,level-.08,6.65,2.21,1.4,1.39,0xbcad98);
    for(let i=-2;i<=2;i++)door.post(x*1.217+i*.373,level+.77,6.65,.327,.46,i%2?0x537336:0x728c49)
   }
  }
 }
}
const metallic=0xc1c5c2;

