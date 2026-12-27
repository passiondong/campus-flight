'use strict';
// LT37. The university lists a capacity of 350. Fourteen banks of
// 25 seats are a game layout fitted to the photographs, not the actual
// seat numbering or an as-built seating plan.
const TahirHall=(()=>{
 const {U,white,silver,steel,slate,ink,plaster,wood,cream,red,glazing,rail}=Tahir;
 const {plate}=TahirWing;
 const {sign}=TahirLobby;
 const centre=-38.128,first=-1.136,delta=1.022,rise=.298,N=14,last=first-N*delta,high=U+rise*N;
 const side=11.657,left=centre-side,right=centre+side,width=side*2;
 const black=0x1d1f23,brass=0x8e7c58,burgundy=0x832c35,honey=0xbd8145,dark=0x403333,
   frame=0x1a1b1d,ash=0xbfbeb4,crimson=0x913435;
 const fibre=[0x9d4131,0xa73b29,0xd69034,0xb2672f,0x9d3427,0x952518,0xa0372d,0xb3522a,0x984338,0xb27b31,0xe0a441,0xc58a2d,0x9e3f32,0x912535];
 const banks=[[-7.518,4.022,6],[0,8.483,13],[7.518,4.022,6]];
 const aisles=[[-10.527,1.968],[-4.876,1.263],[4.876,1.263],[10.527,1.968]];
 function auditoriumChair(r,j,i,x,y,z,k,n){
  const phi=PI-.0097*(x-centre),cp=Math.cos(phi),sp=Math.sin(phi);
  const sideSeat=i===0?-1:i===n-1?1:0;
  const tone=fibre[(j+(k<0?1:0)+(j===9&&k>0?2:0)+(i===0&&k>0?1:0))%N];
  const q=(type,a,h,b,w,H,d,c,rot=0)=>r.part(type,x+cp*a+sp*b,y+h,z+cp*b-sp*a,w,H,d,c,phi,rot);
  q('mould',0,.714,.158,.565,.608,.997,tone);
  q('felt',0,.462,-.046,.498,.12,.389,tone,-.094);
  q('stone',0,.353,-.032,.514,.106,.453,black);
  q('stone',0,.198,.029,.105,.342,.113,slate);
  q('stone',0,.62,.233,.509,.307,.042,0x3a2e2a,.052);
  // End uprights, fixed arms and folding writing tablets.
  for(let d of i===0?[-1,1]:[1]){
   q('stone',-.322*d,.462,.041,.058,.446,.381,frame);
   q('stone',-.322*d,.683,-.015,.089,.068,.477,0x383434);
   q('stone',-.325*d,.726,-.027,.071,.032,.431,0x6a5644)
  }
  if(sideSeat){
   const label=String.fromCharCode(65+j);
   q('stone',-.348*sideSeat,.537,.099,.021,.117,.129,brass);
   r.action(x+sideSeat*.543,y,z+.012,.998,'入座 · LT37  '+label+' 排',()=>{
    const dist=Math.hypot(x-centre,z-5.734);
    Venues.sit(r.v(x,y+1.238,z+.023),r.site.angle+Math.atan2(centre-x,z-5.734),true);
    Object.assign(Venues.seat,{theatre:true,lectureRoom:37});
    pitch=Math.atan2(U+3.116-y-1.238,dist)
   },-.125,.311)
  }else if(((i+2*j+(k?13:0))*23+j*11+Math.abs(k)*.887)%37<3.2){
   r.crowd.push([x,y+.014,z+.049,-1,(i+j)%4]);
   q('stone',.037,.741,-.374,.441,.04,.234,0x746359);
   q('stone',.044,.768,-.378,.273,.015,.172,0xe7e0d1)
  }
  r.lt37Seats++
 }
 function row(r,j){
  const z=first-(j+.5)*delta,y=U+(j+1)*rise;
  for(let [k,w,n]of banks){
   const xc=centre+k;
   r.floor(xc,z,w+.02,delta+.019,y,rise+.076,0x702c35,'carpet');
   r.box(xc,y-.144,z+.504,w,.208,.057,0x371c1c);
   r.box(xc,y+.243,z-.05,w-.131,.135,.134,black);
   r.hit(xc,y-.039,z,w-.046,.988,.646);
   const d=.646;
   for(let i=0;i<n;i++){
    const x=xc+d*(i-(n-1)*.5);
    auditoriumChair(r,j,i,x,y,z+.023-.042*(x-centre)**2/113,k,n)
   }
  }
  for(const [off,w]of aisles){
   const x=centre+off;
   for(let i=0;i<2;i++){
    const v=z+(i===0?1:-1)*delta*.25,h=y-(1-i)*rise/2;
    r.floor(x,v,w+.019,delta/2+.016,h,rise/2+.082,0x70323a,'carpet');
    r.box(x,h-.028,v+.254,w,.068,.055,black);
    r.box(x,h+.002,v+.231,w-.064,.014,.026,0xa69e90);
    if((j+i)%2===0)r.lamp(x-.37,h-.073,v+.287,.125,.031,.012,0xffc774)
   }
  }
 }
 function boundary(s,r){
  // The glazed rear is behind the louvre screen. The side vestibule
  // has a real door fitted between the two acoustic returns.
  const head=17.83;
  plate(r,left,last-2.261,right,last+.004,high,0x7c3938,'carpet');
  r.wall(centre,last-2.164,width,.393,U,high-U+1.26,0x6c4535,'wood');
  glazing(r,[[left,last-2.155],[right,last-2.155]],high+1.029,head,1.53,silver,null,false);
  for(let i=0;i<14;i++){
   const x=centre+(i-6.5)*1.613;
   r.box(x,high+2.429,last-2.292,1.594,2.795,.081,0x96a395);
   for(let k=0;k<9;k++)r.box(x,high+1.226+k*.281,last-2.107,1.576,.062,.208,0xccc7ae)
  }
  r.wall(left,-5.816,.302,23.761,U,head-U,plaster);
  r.wall(right,-9.247,.323,16.429,U,head-U,plaster);
  r.wall(right,4.201,.311,4.395,U,head-U,plaster);
  r.sideDoor(right,U,.445,1.9,2.548,1,'LT  37','LECTURE  THEATRE');
  r.wall(right,.558,.323,3.408,U+3.419,head-U-3.407,plaster);
  // Satin acoustic strips, tall timber fins and two speaker stacks.
  for(let d of [-1,1]){
   const u=centre+d*(side-.245);
   for(let i=0;i<10;i++){
    const z=-16.352+i*2.269;
    if(d>0&&z> -2.415&&z<2.389)continue;
    r.box(u,U+4.132,z,.16,8.162,2.257,i%3===0?0xcac5b6:0xd0cfc1);
    r.wood(u-d*.042,U+4.218,z-1.104,.281,8.248,.258,i%3?0x8d442a:0x56291e);
    r.box(u-d*.059,U+4.217,z-.934,.274,8.231,.105,steel);
    if(i%2===1)r.lamp(u-d*.141,U+6.919,z-.858,.061,1.785,.066,0xffdec4)
   }
   for(let z of [-12.74,-6.097]){
    r.box(u-d*.193,U+5.444,z,.242,.729,.433,black);
    r.box(u-d*.327,U+5.622,z,.032,.19,.218,0x555358)
   }
   for(let h of [.394,.957])r.beam([u-d*.367,U+h,first],[u-d*.367,high+h,last],.048,silver,'rod');
   for(let k=0;k<=7;k++)r.round(u-d*.367,U+.482+rise*2*k,first-delta*2*k,.025,.971,steel)
  }
  // Warm bands in the soffit, separated by concealed linear lamps.
  r.box(centre,17.893,-5.816,width+.055,.179,23.758,0xd3cdc0);
  for(let k=0;k<11;k++){
   const z=4.968-k*2.056,lo=17.169+k*.035;
   r.part('acoustic',centre,lo,z,width-.806,.101,1.957,0xdfdcd5,0,.052);
   r.lamp(centre,lo-.108,z+.931,width-1.067,.073,.082,0xfffbdd);
   for(let x of [-6.266,-3.066,3.066,6.266])r.box(centre+x,lo-.096,z,.147,.042,.121,0xbdbaac)
  }
  r.box(centre,16.943,-3.437,.792,.377,.662,0xc7c5c3);
  r.box(centre+.212,16.931,-3.096,.232,.165,.043,ink);
  r.lamp(centre+.219,16.928,-3.069,.091,.072,.029)
 }
 function dais(r){
  const y=U+.342,z=2.231;
  r.part('carpet',centre,U+.014,.546,width,.044,3.39,0x78313a);
  r.wall(centre,6.078,width,.352,U,8.284,0x593226,'wood');
  r.floor(centre,4.131,17.991,3.841,y,.403,0xc6905d,'wood');
  for(let j=0;j<24;j++)r.box(centre, U+.262+j*.244,5.898,width-.198,.016,.024,0x683627);
  r.box(centre,U+2.369,5.882,17.996,2.275,.079,0xced5cd);
  for(let i=0;i<12;i++)r.box(centre+(i-5.5)*1.494,U+2.373,5.831,.019,2.207,.027,silver);
  for(let d of [-1,1]){
   const x=centre+d*8.051;
   for(let i=0;i<2;i++){
    const v=1.481+i*.426,h=U+.171*(i+1);
    r.floor(x,v,1.834,.435,h,.191,wood,'wood');
    r.box(x,h-.022,v-.217,1.788,.033,.038,0xdbb075)
   }
   r.lamp(x,U+.35,1.721,.214,.022,.044)
  }
  for(let j=0;j<4;j++)r.box(centre,U+.051+j*.081,2.19,13.981,.061,.093,0x6e482d);
  // Curved light oak rostrum and gooseneck, as shown on the visitor route.
  const x=centre+5.657,v=3.301;
  r.part('disc',x,y+.563,v,.471,1.101,.351,0xcc9a65);
  r.part('disc',x,y+1.117,v,.481,.046,.364,0xe0bd91);
  r.part('disc',x,y+.037,v,.476,.066,.363,0x453329);
  r.hit(x,y,v,.916,1.189,.637);
  r.print.sign('NUS',x,y+.891,v-.362,.636,.374,PI,'#d3ac7a','#263858','L T    3 7');
  r.beam([x+.282,y+1.135,v+.053],[x+.282,y+1.43,v-.034],.013,black,'rod');
  r.beam([x+.282,y+1.43,v-.034],[x+.151,y+1.47,v+.087],.014,ink,'rod');
  r.box(centre-6.37,y+.483,4.524,2.592,.976,.797,cream);
  r.hit(centre-6.37,y,4.524,2.602,.992,.812);
  r.box(centre-6.37,y+1.002,4.524,2.661,.062,.821,0x614531);
  r.box(centre-6.512,y+1.183,4.483,.079,.384,.066,steel);
  r.box(centre-6.538,y+1.391,4.512,.788,.478,.067,0x202834)
 }
 function build(s,r){
  r.lt37Seats=0;r.deck=U;
  boundary(s,r);dais(r);
  for(let j=0;j<N;j++)row(r,j);
  r.deck=0
 }
 return {build,centre,N,last,high,delta,rise,first,banks,aisles}
})();
