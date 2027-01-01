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
function studioCurtain(){
 const c=canvas(1024,384);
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
 return texture(c,true)
}
function studioGlazing(s){
 const panes=new Batch();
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
  const mat=CampusLight.theatre(new T.MeshLambertMaterial({map:campusSheet('studio:glass',studioCurtain),vertexColors:true,side:T.DoubleSide}));
  const o=panes.build(mat,false,false);
  if(o)o.name='Sun shades · studio curtain wall'
 };
 return {panel,commit}
}

function sdeOutside(x,z){
 if(D.k!=='nus'||Math.abs(x+572.7)>66||Math.abs(z-132.4)>77)return false;
 const a=(x+572.7)*.947012+(z-132.4)*.321210,b=(z-132.4)*.947012-(x+572.7)*.321210;
 return b>4&&b<48&&a> -45&&a<(b<33?48:26)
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
  const n=112,len=27.86/n;
  const Z=i=>-18.47+i*len;
  const point=(i,y)=>s.v(side*(i%2?38.449:38.676),y,Z(i));
  for(let j=0;j<6;j++){
   const top=24.606-j*4.731;
   for(let i=0;i<n;i++){
    const bot=top-4.706+(j===5&&i>88?.097*(i-88):0);
    const col=i%2===0?0xf7eada:0xded1b8;
    skin.quad(point(i,bot),point(i+1,bot),point(i+1,top),point(i,top),col,.564,4.958);
    if(i%12===0)s.box(38.69*side,(top+bot)/2,Z(i),.056,top-bot,.037,0xb9a48b)
   }
   s.box(38.339*side,top+.019,-4.58,.614,.035,27.85,0xb7a58d)
  }
  const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-side*PI/2);
  // x in the rotated frame points south on the west wall.
  if(side>0)t.sign('SDE4',side*13.773,22.62,38.742,3.026,1.135,'#655b4a');
  else{
   t.sign('School of Design and Environment',-5.927,22.917,38.802,19.57,1.672,'#484439');
   t.sign('School of Design and Environment',-5.883,22.981,38.853,19.57,1.672,'#e8e8e4')
  }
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
 recordStairs(stair,0,step*.5,w,hi,n,step,.085,lo,true);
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
  for(let j=0;j<n;j++){
   let f=j*step,e=f+step,y=hi-j*dy;
   recordPrism(stair,[[L,f],[R,f],[R,e],[L,e]],y-dy-.353,y+1.15)
  }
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
 rail(-8.949,-4.45,-8.949,-3.431,mid);
 rail(-8.949,-.172,-8.949,.881,mid);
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
 slab(-8.862,-4.529,3.378,-3.411,mid,.425);
 slab(-8.862,-.194,3.378,.695,mid,.425);
 // Above the atrium the middle bay only starts behind the gallery.
 box(-36.807,-14.637,-16.073,9.764,mid,4.68,1.946);
 box(-15.997,-14.629,10.04,-4.952,mid,4.688,.347);
 box(10.049,-14.65,36.364,9.73,mid,4.682,2.033);
 balustrade(s,[[-15.986,10.451],[10.267,10.451]],mid,1.08,dark,true);
 DesignFour.studioRoute(s,plate,slab,box,rail,panes);
 front.commit();
 const grid=75.14/7;
 for(let j=0;j<=7;j++){
  const x=-37.57+j*grid;
  // Slender outboard roof columns and the heavier inboard frame.
  const column=j===5?20.929:x;
  s.post(column,8.768,18.691,.247,32.613,white);
  s.post(x,7.714,-16.336,.215,31.193,light);
  brace(s,[x,23.186,-16.324],[column,24.938,18.691],.112,light,4);
  s.box(column,24.831,18.59,.435,.249,.913,white);
  if(column!==x)s.box((column+x)/2,24.895,18.689,Math.abs(x-column)+.604,.47,.568,0xc8c8bd);
  s.post(x,-.592,8.747,.359,14.96,0xc6c4bd);
  s.post(x,15.51,8.747,.214,17.831,0xc6c4bd);
  s.post(x,7.994,-3.716,.293,31.893,0xcdc9c2);
  for(let h of [event,mid,12.383,17.04,21.587])s.box(x,h-.59,8.755,.78,.496,1.58,0xb5b3aa);
  for(let u of [-18.01,-12.33,-6.665,-1,4.664,10.325,15.981]){
   s.box(x,DesignFour.yRoof(u)-.126,u,.334,.22,.279,0x969796)
  }
 }
 // Rear elevation with a recessed drop-off, facing the second campus street.
 for(let k=0;k<=5;k++){
  const y=[-1.797,event,mid,12.383,17.04,21.587][k];
  const h=k<5?4.678:1.648;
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
 DesignFour.canopy(s);
 s.box(-12.935,21.773,-17.654,4.268,3.084,3.246,0xc2c2be);
 // Exhibition tables and scale models line the sheltered upper landing.
 for(let i=0;i<3;i++){
  const x=-14.362+i*2.068,z=-3.73;
  s.box(x,mid+.381,z,.889,.761,.759,0xaea594);
  s.box(x,mid+.797,z,1.54,.088,1.103,0xf1ecde);
  // Three cutaway study models: a shaded slab, a studio section and
  // stepped roofs on a terraced site. Use non-solid details at this scale.
  const b=Nantah.facade(s),H=mid+.85,stone=0xd9c8ac,ivory=0xf6eed9;
  b(x,H+.027,z,1.351,.057,.856,stone);
  for(let j=0;j<4;j++){
   const u=H+.093+j*.098;
   if(i===0){
    b(x,u,z,1.211,.023,.532,ivory);
    if(j<3)b(x-.001,u+.055,z-.071,1.106,.093,.276,0x73827e);
    else for(let t=0;t<8;t++)b(x-.503+t*.144,u+.038,z,.136,.025,.445,0xa2a5a6)
   }
   if(i===1){
    b(x+.186,u,z-.041,.881,.022,.536,ivory);
    b(x-.474,u,z-.038,.248,.023,.539,ivory);
    b(x-.304,u+.059,z-.139,.09,.101,.288,0xb3946e);
    if(j<3)brace(s,[x-.441,u,z+.144],[x+.074,u+.1,z+.164],.019,stone,4);
    for(let t of [-1,0,1])b(x+.222+t*.266,u+.057,z-.177,.204,.064,.201,0xd8b789)
   }
   if(i===2){
    const v=z-.254+j*.153;
    b(x-.103*j+.123,H+.101+j*.055,v,.863-.083*j,.108+j*.11,.182,0xd7c4a3);
    b(x-.103*j+.123,H+.166+j*.11,v,.928-.073*j,.038,.206,ivory)
   }
  }
  if(i!==2)for(let t=-3;t<=3;t++)b(x+.19*t,H+.238,z+.236,.027,.317,.025,i===0?0xb79a7b:ivory);
  b(x,H-.05,z+.566,1.253,.079,.031,0x343b40);
  s.sign(['01    SOLAR CANOPY','02    OPEN STUDIO','03    STEPPED LANDSCAPE'][i],x,H-.051,z+.586,.739,.077,'#fff5d4')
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
 DesignFour.west(k,s);
 for(let u of [3.944,8.042,24.139,28.577,32.517]){
  const z=18.071+Math.sin(u*3.6)*1.697;
  g.bed(s,u,z,3.867,3.225,1.934,'palm',[0x2b643a,0x47783c,0x47702c],.12,.92);
  g.bed(s,u,z+1.77,4.133,1.328,.927,'sedge',0x668634,.17)
 }
 for(let u of [2.147,6.401,25.007,29.54]){
  g.bed(s,u,33.155+Math.cos(u*1.818)*.683,4.12,3.58,1.55,'palm',[0x579447,0x588838,0x716734],.102)
 }
 for(let j=1;j<3;j++){
  const x=[-9.12,4.141,29.638][j],v=j===0?26.062:21.278;
  const w=j===0?11.847:j===1?12.574:15.53;
  g.bed(s,x,v,w,4.298,.828,'hedge',0x4e7436,.129);
  g.bed(s,x,v-.17,w*.857,1.555,1.218,'bloom',[0xe87628,0xffbc45,0xd54742],.531);
  g.bed(s,x,v+1.124,w*.838,1.378,.68,'hedge',0x839544,.229)
 }
}

const metallic=0xc1c5c2;

