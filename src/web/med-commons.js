'use strict';
// Upper discussion wings. Door positions follow the public library plan.
// The black-framed glazed rooms share one joinery and seating template.
const MedCommons=(()=>{
 const {L,roof,white,linen,steel,silver,grey,coal,glazing,rail,slat}=MedLibrary;
 const {deck,ceiling,label,strip}=MedSurface;
 const black=0x202227,oak=0xc2a074,cream=0xf5efe2,red=0x9e2824,stone=0xb8ada2;
 // Rounded tables at L3, longer tabletops on L4. One geometry per
 // profile for the entire library. The bevel runs around both edges.
 function tabletop(level){
  const N=32,g=new T.BufferGeometry(),pos=[],idx=[];
  const profile=[[-.5,.97],[-.35,1],[.216,1],[.448,.991],[.5,.969]];
  const sgnPow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
  for(let [height,scale]of profile){
   for(let i=0;i<N;i++){
    const a=i*2*PI/N,c=Math.cos(a),s=Math.sin(a);
    const r=level===3?.961+.061*Math.cos(3*a):1;
    const k=level===3?.928:.212;
    pos.push(scale*r*sgnPow(c,k),height,scale*r*sgnPow(s,k))
   }
  }
  for(let i=1;i<profile.length;i++)for(let j=0;j<N;j++){
   const a=(i-1)*N+j,b=(i-1)*N+(j+1)%N;
   idx.push(a,a+N,b,a+N,b+N,b)
  }
  let end=(profile.length-1)*N;
  for(let i=1;i<N-1;i++)idx.push(0,i,i+1,end,end+i+1,end+i);
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setIndex(idx);g.computeVertexNormals();return g
 }
 function geometry(k){
  if(k==='clover'||k==='writingDesk')return tabletop(k==='clover'?3:4);
  if(k==='seatMesh')return SeminarKit.backrest();
  return null
 }
 function grain(k){
  if(k==='seatMesh')return `
    float d=roomPos.y*22.8;
    float band=(1.-smoothstep(.185,.235+fwidth(d)*.573,abs(fract(d)-.5)))*(1.-smoothstep(.134,.851,fwidth(d)));
    diffuseColor.rgb*=.526+band*1.193;
    if(band>.522)discard;
   `;
  if(k==='acoustic')return `
    vec2 t=roomPos.xz*1.471;
    vec2 d=abs(fract(t+.5)-.5);
    vec2 m=fract(t*27.+.5)-.5;
    float pad=1.-smoothstep(.354,.362+max(fwidth(t.x),fwidth(t.y)),max(d.x,d.y));
    float aa=max(fwidth(t.x),fwidth(t.y))*27.;
    float holes=1.-smoothstep(.128,.227+.523*aa,length(m));
    diffuseColor.rgb*=1.-pad*(.081+.385*mix(holes,.112,smoothstep(.23,1.,aa)));
   `;
  return null
 }
 function accentChair(r,x,y,z,a){
  const c=Math.cos(a),s=Math.sin(a),p=(u,h,v)=>[x+c*u-s*v,y+h,z+s*u+c*v];
  r.part('seatMesh',...p(0,.782,.231),.504,.399,.086,0x303137,-a);
  r.part('cushion',...p(0,.444,.012),.242,.084,.212,0x9e1f2e,-a);
  r.box(...p(0,.965,.263),.459,.029,.031,black,-a);
  r.box(...p(0,.586,.214),.41,.032,.046,black,-a);
  for(let k of [-1,1]){
   r.beam(p(k*.19,.406,.198),p(k*.228,.958,.259),.015,black,'rod');
   r.beam(p(k*.217,.405,-.17),p(k*.234,.681,-.139),.014,black,'rod');
   r.part('stone',...p(k*.237,.683,.041),.041,.041,.405,black,-a,-.047);
   for(let j of [-1,1])r.beam(p(k*.188,.415,j*.167),p(k*.229,.022,j*.211),.016,black,'rod')
  }
 }
 function room(r,n,x,z,y,w,d,a=0,rear=false){
  const c=Math.cos(a),s=Math.sin(a);
  const p=(u,v)=>[x+u*c-v*s,z+u*s+v*c];
  const pt=(u,h,v)=>[x+u*c-v*s,y+h,z+u*s+v*c];
  const b=(u,h,v,W,H,D,t,m='stone')=>r.part(m,...pt(u,h,v),W,H,D,t,-a);
  const solid=(u,h,v,W,H,D,t,m='stone')=>{b(u,h+H/2,v,W,H,D,t,m);r.hit(...pt(u,h,v),W,H,D,false,a)};
  const W=w*.5,top=3.918,h=2.716;
  b(0,.025,d/2,w,.024,d+.156,0xe2ded9,'inlay');
  // A 1.38 m clear opening beside a dark, fully open door.
  const entrance=-W+.847,hinge=-W+.145;
  for(let side of [-1,1])solid(side*W,.003,d/2,.132,top,d+.135,white);
  solid(0,h,0,w,.001+top-h,.151,linen);
  const l=entrance+.719;
  glazing(r,[p(l,.0),p(W,0)],y+.037,y+h,w<4?1.646:1.82,black,null,false);
  b((l+W)/2,1.41,-.037,W-l,.048,.013,0x859994);
  solid(hinge,0,.597,.084,h-.047,1.173,black);
  for(let u of [hinge,l])b(u,h*.5,0,.093,h,.129,black);
  b(entrance,h-.034,0,1.568,.084,.139,black);
  b(hinge+.049,.998,1.057,.079,.033,.184,silver);
  b(0,top+.046,d/2,w,.089,d,0xedeae4,'acoustic');
  b(0,top-.016,d/2,.108,.042,d*.778,0xe7e4dc);
  b(0,top-.043,d/2,.078,.015,d*.752,0xfaffff,'lamp');
  for(let k of [-1,1]){
   for(let v of [.892,d-.85]){r.round(...pt(k*w*.277,top-.024,v),.104,.034,0xbebdb9);b(k*w*.277,top-.041,v,.143,.022,.139,0xfffff9,'lamp')}
   b(k*(W-.379),top-.014,d/2,.144,.031,1.275,0xb5b3ad);
   b(k*(W-.379),top-.031,d/2,.061,.014,1.231,0x69665e)
  }
  b(0,2.581,0,w-.213,.027,.196,black);
  // Narrow jamb tag, door closer and the privacy strip at knee height.
  b(hinge+.038,2.527,.415,.137,.087,.633,0xbcb7af);
  b(hinge+.048,1.174,.997,.027,.068,.21,0xe1dcd0);
  b((l+W)/2,.686,.036,W-l-.133,1.258,.016,0xa8bfc2,'glass');
  b(l+.118,1.316,-.081,.126,.184,.039,0xe8ede7);
  b(l+.118,1.315,-.104,.084,.059,.045,steel);
  if(!rear)solid(0,0,d,w,top,.148,white);
  b(.097,1.788,d-.114,Math.min(w-1.06,1.943),1.069,.081,black);
  b(.097,1.784,d-.158,Math.min(w-1.117,1.891),1.008,.016,0x10171f);
  b(.947,1.27,d-.16,.032,.009,.005,0x54c4dd,'lamp');
  b(.693,1.074,d-.093,.407,.14,.041,0xe0dfd7);
  for(let j=0;j<3;j++)b(.564+j*.133,1.074,d-.124,.082,.077,.031,steel);
  b(.637,1.179,d-.142,.017,.204,.019,black);
  b(.49,1.225,d-.142,.291,.015,.019,black);
  b(.356,1.287,d-.143,.013,.127,.018,black);
  if(rear){
   b(.097,1.812,d-.049,.126,3.574,.092,steel);
   b(.097,2.803,d-.038,Math.min(w-.131,2.17),.16,.119,steel)
  }
  b(W-.118,1.639,d*.503,.069,1.373,d*.932,0xb2cfc5);
  b(W-.145,.914,d*.503,.167,.112,d*.943,silver);
  b(W-.157,2.314,d*.503,.015,.023,d*.933,0xf3f1ed);
  for(let k of [.251,.503,.755])b(W-.155,1.635,d*k,.012,1.328,.012,0x8daaa9);
  for(let k=0;k<2;k++)b(W-.192,.981,.496*d+.162*k,.026,.026,.131,k?0x22577c:0x982718);
  const fwd=PI-a;
  label(r,'Discussion   '+n,...pt(entrance,h+.311,-.095),1.523,fwd);
  // Narrow tables retain an aisle on the hinge side. The seats use
  // the same skeleton, resting height and interaction as the library.
  const v=d*.567,u=.372,half=Math.min(.902,w*.223);
  b(u,.747,v,half,.052,y===L[2]?.586:.522,cream,y===L[2]?'clover':'writingDesk');
  b(u,.778,v,half*.824,.007,.03,black);
  for(let m of [-1,1]){
   b(u+half*.777*m,.371,v,.061,.733,.64,black);
   b(u+half*.777*m,.059,v,.092,.065,.782,black)
  }
  r.hit(...pt(u,0,v),half*2,.761,.904,false,a);
  for(let k of [-1,1])for(let side of [-1,1]){
   const w=u+side*half*.52,at=v+.667*k;
   const [X,Z]=p(w,at),f=a+(k>0?0:PI);
   r.deck=y;accentChair(r,X,y,Z,f);
   r.hit(X,y,Z,.477,.816,.512,false,a);
   if(k===1&&side===1&&((y===L[2]&&n===3)||(y===L[3]&&n===6))){
    const upstairs=y===L[3];
    KentReading.readerAt(r,X,y,Z,f,upstairs?'msd4b':'msd3',upstairs?'Mina':'Isaac');
    b(w,.792,at-.535,.398,.019,.277,0xe9dcbf);
    b(w,.806,at-.535,.385,.016,.271,0xfff6e3);
    for(let j=0;j<2;j++)b(w-.076+.151*j,.819,at-.535,.13,.006,.195,0xe9e5d5)
   }else r.action(...pt(w,0,at+.183*k),1.204,'入座 · 讨论室 '+n,()=>Venues.sit(r.v(X,y+1.242,Z),r.site.angle+f),.179)
  }
  r.roomDoors.push([n,...p(entrance,-1.06),...p(entrance,Math.min(1.72,d*.453)),y,a])
 }
 function floor3(r){
  const y=L[2];r.deck=y;
  deck(r,-2.061,y,18.931,22.223,16.613);
  deck(r,-1.683,y,9.293,13.57,2.715);
  deck(r,1.358,y,31.931,27.143,9.268);
  deck(r,14.96,y,22.722,9.512,27.242);
  deck(r,-18.953,y,24.073,10.979,17.084);
  ceiling(r,2.492,31.969,L[3],24.177,8.381,7,3);
  ceiling(r,10.943,18.526,L[3],8.527,16.913,3,5);
  ceiling(r,-10.431,18.884,L[3],5.626,16.476,2,4);
  for(let i=0;i<2;i++)room(r,1+i,-18.151-4.503*i,28.614,y,4.498,6.388);
  for(let i=0;i<5;i++)room(r,i+3,15.583,15.402+i*4.376,y,4.366,4.344,-PI/2,true);
  r.wall(17.731,11.52,4.27,3.496,y,4.244,white);
  r.wall(5.823,20.21,.144,15.553,y,4.212,white);
  for(let z of [15.697,23.372]){
   const x=8.612;
   r.part('disc',x,y+.738,z,.782,.049,.778,0xd9c29b);
   r.hit(x,y,z,1.447,.759,1.43);
   r.round(x,y+.386,z,.062,.753,steel);
   for(let k of [-1,1])MedStudy.chair(r,x,y,z+k*1.014,k,null,'在讨论区坐下',0xcfc8b7)
  }
  // Low tables with red and slate-coloured chairs on the other side.
  for(let x of [-11.088,3.474]){
   const z=19.142;
   for(let k of [-1,1])KentReading.tub(r,x,y,z+1.153*k,k>0?0:PI,k>0?red:0x5b6863);
   r.round(x,y+.524,z,.522,.044,0xbe9467);
   r.round(x,y+.287,z,.057,.492,black);
   r.hit(x,y,z,.922,.591,.92)
  }
  for(let j=0;j<3;j++){
   const u=-7.624+6.893*j;
   MedStudy.diningTable(r,u,y,30.426,4,0xeadbc0,j===2?['msl33','Rin']:null);
   MedStudy.diningTable(r,u,y,34.774,4,0xe9d3b9)
  }
  for(let k=0;k<2;k++){
   const x=-10.036-k*1.183;
   r.box(x,y+.503,26.254,1.151,1.019,.842,white);
   r.box(x,y+.656,26.234,1.151,.137,.867,black);
   r.box(x,y+1.166,26.293,.95,.297,.724,0x878988);
   r.hit(x,y,26.284,1.155,1.224,.816)
  }
  r.box(-10.641,y+2.431,26.182,2.62,.381,.092,0x142433);
  for(let x of [-11.448,-9.834])r.box(x,y+3.237,26.182,.026,1.641,.026,steel);
  label(r,'Printing Services',-10.641,y+2.437,26.233,2.523);
  for(let [x,z] of [[-12.479,13.119],[12.905,32.938],[5.223,24.752]])BizFoyer.plant(r,x,y,z,1.484,0x777164)
 }
 function floor4(r){
  const y=L[3],pale=0xeae9e6;
  r.deck=y;
  // The front crescent is plant space on this level. Do not falsely
  // continue the public reading desks through the dark floor-plan area.
  r.wall(.725,-.12,28.849,.207,y,roof-y,pale);
  r.wall(9.184,24.672,.211,25.417,y,4.156,pale);
  r.wall(-8.611,10.977,.201,22.244,y,4.158,pale);
  r.wall(-14.173,21.787,11.312,.18,y,4.194,pale);
  r.wall(-20.628,28.492,.206,13.432,y,4.187,pale);
  r.wall(15.178,4.269,.227,8.811,y,4.18,pale);
  r.wall(12.177,9.114,6.068,.103,y+2.666,1.592,pale);
  for(let [a,b,c,d]of [[.231,10.943,17.384,3.645],[-3.771,28.586,22.387,4.161],[-6.001,33.14,27.769,7.446],[4.572,23.223,5.572,5.998],[-13.622,24.479,11.829,5.623]]){
   deck(r,a,y,b,c,d,0xdedcd6)
  }
  for(let i=0;i<2;i++)room(r,1+i,4.122,24.182+3.807*i,y,3.787,4.783,-PI*.5);
  for(let i=0;i<7;i++)room(r,3+i,6.753-i*3.959,31.582,y,3.95,4.351);
  for(let i=0;i<2;i++)room(r,10+i,-18.255+i*3.969,29.398,y,3.961,4.21,PI);
  room(r,12,-10.528,28.436,y,3.45,5.456,PI);
  ceiling(r,-4.081,29.973,roof,15.818,2.969,5,1);
  ceiling(r,-14.299,30.281,roof,11.838,1.994,3,1);
  // The lounge is at the top of the tiered steps. Leave a clear route
  // between the east rail, PL1 corridor and discussion rooms 1 and 2.
  for(let i=0;i<2;i++){
   const x=-5.673+3.447*i,z=28.618;
   r.part('disc',x,y+.741,z,.571,.039,.571,0xb98756);
   r.round(x,y+.392,z,.046,.71,steel);
   r.part('disc',x,y+.063,z,.241,.059,.241,coal);
   r.hit(x,y,z,1.027,.773,1.027);
   for(let j=0;j<4;j++){
    const a=PI/2*j+.518;
    KentReading.tub(r,x-Math.sin(a)*.942,y,z+Math.cos(a)*.942,a,[red,0x7d8478,0xa94527,0x626862][(j+i)%4])
   }
  }
  BizFoyer.plant(r,3.462,y,30.77,1.646,0x4d4e42);
  r.box(-.742,y+3.127,30.311,2.174,.482,.067,0x233244);
  label(r,'Study Lounge',-.742,y+3.128,30.262,2.114,PI);
  for(let x of [-1.473,-.015])r.box(x,y+3.538,30.311,.022,.889,.022,steel);
  for(let [x,z] of [[2.846,18.918],[-7.902,18.984]])r.lamp(x,y+3.814,z,.198,.051,3.679,0xfffdee)
 }
 function build(s,r){r.roomDoors=[];floor3(r);floor4(r);r.deck=0}
 return {geometry,grain,build}
})();
