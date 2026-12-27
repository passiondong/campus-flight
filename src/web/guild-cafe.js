'use strict';
// Café on the Ridge (L2) and the gym one level above. Both look over
// the short end of the pool. Furnishings and stair access are inferred
// from the NUSS photos, not an official guest-access guide.
const GuildCafe=(()=>{
 const {TN,pool}=KentGuild,{shellBox:box,axis}=ArtsLink;
 const {glazing,steps,rail,cup}=EducationCentre;
 const F=.024,L=4.096,H=8.653;
 const white=0xe7e9e3,linen=0xe2d8be,grey=0xb8b4a2,wood=0x946749,oak=0xad7852,
  grain=0x5e4131,lime=0x9fba31,chrome=0xa7a599,ink=0x202928,green=0x8da928,
  light=0xffefc8,charcoal=0x30383d,pepper=0xa6452b,brass=0xd2a85d;
 class DiningRoom extends EducationCentre.Atrium{
  constructor(s){
   super(s,'NUSS · Café on the Ridge',132,-8.118,1.147,F);
   this.viewBounds=[-6.12,4.017,5.108,31,31];
   this.cafeName='Café on the Ridge';this.print.compact=true;this.staticMeals=[];this.crowd=[]
  }
  contains(p){return p.y>=-.114&&p.y<H-.063&&p.x> -15.92&&p.x< -5.199&&p.z> -11.201&&p.z<17.996}
  update(dt,p,inside){
   this.gymClock?.(dt);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside&&p.y<L-.17)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  geometry(k){return BusinessSchool.Atrium.prototype.geometry.call(this,k)}
  surface(k){
   const mat=super.surface(k);
   if(k==='belt'||k==='beltTwo'){
    const f=mat.onBeforeCompile;
    mat.onBeforeCompile=s=>{
     f(s);s.uniforms.kgPhase=this.motion[k];
     s.fragmentShader='uniform float kgPhase;\n'+s.fragmentShader
    }
   }
   return mat
  }
  grain(k){
   if(k==='belt'||k==='beltTwo')return `
    float g=(roomPos.x+kgPhase)/.12;
    float kgEdge=max(.002,fwidth(g)*.582);
    float grip=1.-smoothstep(max(.0,.046-kgEdge),.046+kgEdge,abs(fract(g)-.5));
    diffuseColor.rgb*=.934+grip*.69;
   `;
   if(['fabric','limestone','granite'].includes(k))return BusinessSchool.Atrium.prototype.grain.call(this,k);
   return super.grain(k)
  }
  recipe(){return 'ridge-dining'}
  illuminate(k){
   return `
    vec3 p=roomPos;
    float food=1.-smoothstep(3.63,4.06,p.y);
    vec2 st=vec2(.5+(p.x+8.118)/51.2,.5-(p.z-1.147)/102.4);
    float shade=mix(texture2D(shadeHigh,st).r,texture2D(shadeLow,st).r,food);
    float damp=mix(1.,shade,1.-smoothstep(.014,.61,abs(p.y-mix(4.096,.024,food))));
    float a=(1.-smoothstep(-5.721,-4.26,p.x))*smoothstep(-17.,-15.12,p.x);
    float indoor=a*smoothstep(-12.,-10.,p.z)*(1.-smoothstep(17.465,18.11,p.z));
    float sky=smoothstep(-12.22,-4.55,p.x)*(1.-insideNight);
    float cove=(1.-smoothstep(-15.413,-12.46,p.x))*food;
    vec3 tint=mix(vec3(.873,.941,.964),vec3(1.,.783,.535),food);
    vec3 ambient=outgoingLight*(.323+sky*.359)+diffuseColor.rgb*tint*(.616+cove*.278+.097*insideNight);
    ${k==='floor'?`
     vec2 g=fract(p.xz/vec2(2.27,2.446)+.5)-.5;
     float hot=1.-smoothstep(.005,.097,length(g));
     vec3 glow=vec3(.083,.048,.017)*hot*food;
     ambient+=glow;
    `:''}
    outgoingLight=mix(outgoingLight*.893+diffuseColor.rgb*.104,ambient*damp,indoor);
   `
  }
 }
 function rooms(s,r){
  // L-shaped return over the seating terrace. The main pool still
  // has an unobstructed 50 metre length in front of the glazing.
  const a=-15.81,b=-5.413,l=-10.985,h=17.985;
  const wall=(x,z,w,d,lo,top,c=white)=>{
   s.box(x,(lo+top)*.5,z,w,top-lo,d,c)
  };
  const beam=(x,z,w,d,lo,top,c=white)=>box(s,x,(lo+top)*.5,z,w,top-lo,d,c);
  wall(a,3.504,.299,29.159,0,H);
  wall(-10.596,l,10.67,.357,0,H);
  wall(-10.598,h,10.691,.333,0,H);
  wall(-10.514,3.487,11.149,29.937,H-.218,H+.082,0xcecdc7);
  for(let u of [a-.063,b+.296])wall(u,3.474,.257,29.971,H-.268,H+.467);
  for(let v of [l-.322,h+.319])wall(-10.531,v,10.878,.24,H-.286,H+.456);
  for(let j=0;j<5;j++){
   const v=[-8.528,-3.81,1.011,6.543,13.13][j];
   for(let k of [0,1]){
    const u=-13.517+5.846*k;
    box(s,u,H+.216,v,1.927,.467,2.766,grey);s.post(u,H+.492,v,.79,.081,0x595f61)
   }
   wall(-4.292,v,.375,.341,F,L+.003,white);
   s.post(-4.281,1.93,v,.275,3.852,0xd4d0bc);
   box(s,-4.27,3.736,v,.842,.141,1.011,grey)
  }
  r.floor(-10.631,3.562,10.42,28.937,F,.162,0xc39e7b,'floor');
  // Two rectangles flank a real stair cutout. The upper walls and
  // lower windows share the same position along the pool edge.
  r.floor(-8.815,3.518,6.883,28.965,L,.261,0x545b58,'tile');
  r.floor(-14.021,-2.292,3.536,17.478,L,.255,0x535856,'tile');
  r.floor(-14.021,16.321,3.536,3.338,L,.255,0x535856,'tile');
  steps(r,-14.017,6.451,-14.017,14.659,F,L,2.63,25,true,0x917159);
  for(let u of [-15.54,-12.538]){
   r.wall(u,10.554,.222,8.136,.012,L+1.096,0xcdc5ae);
   r.wood(u,L+1.104,10.554,.279,.126,8.076,wood)
  }
  r.wall(-14.039,6.478,3.644,.202,L,1.128,grey);
  r.wood(-14.039,L+1.175,6.478,3.637,.134,.234,wood);
  r.box(-14.019,2.973,6.517,2.997,.546,.122,charcoal);
  r.print.sign('03   /   GYM',-14.019,2.975,6.447,2.951,.528,PI,'#25363a','#f6eee0','STAIRCASE');
  r.box(-14.039,L+1.549,6.563,2.923,.567,.092,charcoal);
  r.print.sign('02  /  CAFÉ   •   POOL',-14.039,L+1.549,6.619,2.917,.563,0,'#25363a','#fbefd1','STAIRCASE');
  wall(-4.837,3.477,1.617,29.066,L-.321,L+.463,white);
  wall(b,3.492,.273,29.053,H-.855,H+.043);
  wall(b,3.511,.221,29.12,L+.236,L+.64);
  for(let [lo,hi]of [[l,2.192],[5.118,h]]){
   glazing(r,[[b,lo],[b,hi]],.11,L-.332,1.263,0x837e67);
   wall(b,(lo+hi)*.5,.258,hi-lo,.02,.238,0x928870);
   for(let u of [b-.027,b+.027])beam(u,(lo+hi)*.5,.064,hi-lo,2.796,2.859,0x565f5b)
  }
  glazing(r,[[b,l],[b,h]],L+.622,H-.822,1.67,0x4c605e);
  for(let j=0;j<18;j++){
   const v=l+(h-l)*j/17;
   box(s,b+.148,5.987,v,.417,3.321,.102,0x8b9591);
   r.box(b-.11,L+.684,v,.321,.247,.112,0x2c4140)
  }
  box(s,b+.043,H-1.843,3.551,.163,.092,29.071,0x414f51);
  for(let x of [-7.062,-10.623,-14.356])for(let z of [-9.031,-5.33,-1.632,2.077,5.797,9.472,13.154,16.867]){
   r.box(x,H-.619,z,1.916,.148,1.114,0x67685e);
   r.lamp(x,H-.714,z,1.891,.086,1.09,0xf3f5e3);
   r.box(x,H-.365,z,.061,.543,.052,grey);
   if(x< -12.3&&z>5&&z<16)continue;
   r.part('disc',x,L-.293,z,.155,.047,.155,wood);r.lamp(x,L-.316,z,.157,.022,.157,light)
  }
  for(let j=0;j<6;j++){
   const z=-9.008+j*4.871;
   r.box(-10.582,H-.355,z,10.394,.256,.306,0x394445);
   for(let i=0;i<2;i++)r.beam([-6.223,H-.379+i*.126,z+.46],[-15.472,H-.379+i*.126,z+.46],.052,0x846d52,'rod')
  }
  // Glazed side entry aligns with the pool walk.
  for(let z of [2.173,5.129])wall(b,z,.253,.179,0,L-.31,grain);
  beam(b,3.651,.31,3.076,2.808,L-.235,grain);
  r.print.sign('CAFÉ  ON  THE  RIDGE',b+.169,3.236,3.651,3.035,.684,PI/2,'#5e4131','#fff3d5','L2     •     NUSS');
  r.print.sign('SWIMMING   POOL',b-.189,3.236,3.651,3.035,.684,-PI/2,'#5e4131','#fff3d5','LEVEL 2    •    EXIT');
  r.part('fabric',-5.932,F+.019,3.635,1.761,.034,2.708,0x8b6c4e);
  r.box(-15.653,1.8,3.114,.105,3.962,26.629,0xccaa83);
  for(let z of [-9.009,5.963,16.314]){
   r.round(-10.872,L+2.067,z,.273,4.311,0xc98c3f);
   r.round(-10.872,L+.213,z,.326,.435,0x373c36);
   r.hit(-10.872,L,z,.566,4.187,.558)
  }
 }

 function sideWing(s,r){
  // The white clubhouse return seen past the red parasols. West-facing
  // windows turn over a shaded ground walk along the edge of the courts.
  const l=-5.3,b=16.212,d=15.244,w=20.535,c=(l+d)/2;
  s.box(c,4.211,b+w*.5,d-l,8.491,w,0xe9e6dd);
  box(s,c,8.54,b+w*.5,d-l+.773,.297,w+.477,0xb8bbb3);
  const g=new Batch();
  for(let e of [-1,1]){
   const z=e===-1?b:b+w;
   for(let j=0;j<2;j++){
    let y=j===1?5.638:.172,h=y+(j===1?1.744:3.217);
    let x1=l+.651,x2=d-.73;
    ShawFace.panelGlass(s,r,g,[e<0?x2:x1,z],[e<0?x1:x2,z],y,h,1.32,.113)
   }
   box(s,c,3.624,z+e*1.491,d-l+.711,.341,3.711,white);
   box(s,c,5.316,z+e*.233,d-l+.318,.282,.812,grey);
   for(let i=0;i<4;i++){
    const u=l+2.294+i*5.25;
    s.post(u,1.804,z+e*3.127,.24,3.608,white);
    r.lamp(u,3.421,z+e*1.971,.942,.038,.203,light);
    box(s,u,4.747,z+e*.271,.354,4.493,.546,white)
   }
  }
  for(let i=0;i<6;i++){
   const z=16.525+i*3.893;
   for(let j=0;j<5;j++)box(s,d+.123,1.028+j*.39,z,.276,.238,3.382,0xaeac9c);
   box(s,d+.075,5.738,z,.167,1.68,3.214,0x425658);
   box(s,d+.316,6.791,z,.879,.184,3.681,white)
  }
  for(let j=0;j<4;j++){
   let x=-2.641+j*5.139;
   box(s,x,8.782,28.136,4.692,.277,9.903,0xadaea9);
   for(let e=0;e<2;e++){
    box(s,x,9.209,26.716+3.012*e,3.104,.876,2.155,alum());
    s.post(x,9.665,26.716+3.012*e,.881,.124,0x586469)
   }
  }
  BizGlass.finish(g,'NUSS · poolside wing');
  function alum(){return 0xcaced0}
 }
 const menu=['Café on the Ridge','池边简餐','香蕉松饼 · 冰咖啡','三文鱼贝果 · 冰茶','巧克力松饼 · 拿铁'];
 function order(r){DeckKitchen.order(r,0,menu,BizSpread.recipe)}
 function counter(r){
  const u=-12.266,v=-7.912;
  r.wall(u,v,5.611,.78,F,1.05,0xa06745,'wood');
  r.part('granite',u,1.127,v,5.856,.119,1.014,0x605344);
  r.lamp(u,1.035,v+.424,5.42,.073,.031,light);
  for(let j=0;j<25;j++)r.wood(u-2.679+j*.222,.547,v+.392,.066,.926,.049,grain);
  r.wall(-12.156,-10.45,6.695,.622,F,1.014,0x935f37,'wood');
  for(let j=0;j<3;j++){
   const x=-14.343+2.114*j;
   r.box(x,2.121,-10.689,2.061,2.23,.18,grain);
   r.box(x,2.133,-10.571,1.991,2.126,.067,wood);
   for(let i=0;i<3;i++){
    const y=1.134+.588*i;
    r.wood(x,y,-10.412,2.012,.064,.396,0xc4956c);
    r.lamp(x,y-.041,-10.228,1.893,.023,.024,light);
    for(let k=0;k<7;k++){
     const h=.183+((k+i*2+j)%3)*.046,u=x+(k-3)*.247;
     r.part('disc',u,y+h*.5+.026,-10.394,.066,h,.067,[0xefe6cf,0x623f23,0x984c27,0xb6a971][(k+j+i)%4]);
     r.round(u,y+h+.07,-10.399,.073,.027,brass)
    }
   }
   r.box(x,2.998,-8.359,2.061,.783,.137,grain);
   r.print.sign(['CAFE LATTE','BAGEL','MUFFIN'][j],x,2.993,-8.283,2.017,.744,0,'#593223','#fff5c9',['ICED  /  HOT','SALMON   •   SALAD','CHOCOLATE   •   BANANA'][j]);
   for(let e of [-1,1])r.round(x+e*.861,3.654,-8.362,.016,.672,wood)
  }
  r.npcAt('krg-bar',-11.119,F,-9.183,PI,'hiker','Ivy','咖啡馆店员','idle');
  r.action(-11.886,F,v+.713,2.168,'点餐 · 池边咖啡馆',()=>order(r),-.223,.37);
  DeckKitchen.service(r,-7.329,F,-9.946,0);
  for(let i=0;i<2;i++){
   const x=-14.349+i*.66;
   r.box(x,1.51,v-.156,.592,.642,.533,0x565653);
   r.box(x,1.553,v+.126,.471,.405,.045,0x222525);
   r.box(x,1.733,v+.19,.557,.129,.263,chrome);
   cup(r,x,1.209,v+.277,true)
  }
  r.part('stone',-10.473,1.478,v+.201,.624,.362,.133,0x303433,0,-.09);
  r.print.sign('ORDER',-10.472,1.468,v+.3,.491,.216,0,'#404523','#fbffcf','CAFÉ');
  for(let j=0;j<6;j++)r.part('dish',-12.675+j*.173,1.231,v+.085,.079,.118,.081,linen);
  for(let x of [-14.561,-12.306,-10.196]){
   r.round(x,3.102,-7.256,.014,1.623,grain);
   r.part('dish',x,2.321,-7.255,.278,.294,.278,0xbf6634);
   r.lamp(x,2.177,-7.256,.293,.026,.295,light)
  }
 }
 function dining(r){
  const colors=[0xb74a2d,0xf8d88e,0xdcc567,0xe8ded0,0xb5b646,0xe9e6d0,0xdfbc80];
  // Warm, indirect light above a grid of ochre and lime panels.
  for(let j=0;j<9;j++)for(let k=0;k<3;k++){
   const z=-5.37+j*1.298,x=-15.54+.01*(k%2);
   r.part('fabric',x,1.514+.719*k,z,.193,.692,1.283,colors[(j*5+k*(j+1)+3)%7])
  }
  for(let y of [1.083,3.373]){
   r.wood(-15.316,y,-.162,.433,.078,11.861,0xd9a15b);
   r.lamp(-15.272,y+.054,-.162,.218,.041,11.616,0xffdb7b)
  }
  r.hit(-14.946,0,-.192,.949,1.364,11.253);
  for(let j=0;j<8;j++){
   const z=-5.115+1.413*j;
   r.part('fabric',-15.12,.767,z,.287,.888,1.386,0xb76d45);
   r.part('fabric',-14.795,.412,z,.728,.17,1.391,0xb96842);
   r.wood(-14.815,.191,z,.708,.311,1.39,grain)
  }
  let i=0;
  for(let [x,z]of [[-13.329,-3.751],[-13.322,-.144],[-8.315,-3.735],[-8.332,-.155],[-8.829,6.825],[-8.827,10.497],[-8.832,14.241]]){
   r.part('stone',x,.766,z,1.396,.081,.91,i%2?0xabc934:0x96b630);
   r.box(x,.717,z,1.384,.04,.901,0xf5e6ac);
   r.part('disc',x,.078,z,.385,.057,.385,chrome);
   r.round(x,.4,z,.061,.659,chrome);
   r.shade(x,F,z,1.287,.784,.61,.492);
   r.hit(x,F,z,1.39,.796,.906);
   r.box(x+.504,.984,z,.061,.345,.292,white);
   r.box(x+.504,.833,z,.158,.044,.315,chrome);
   for(let d of [1,-1]){
    const Z=z+.777*d,a=d>0?0:PI;
    for(let k of [-1,1])for(let e of [-1,1])r.beam([x+.242*k,.029,Z+e*.237],[x+.171*k,.468,Z+.181*e],.019,chrome,'rod');
    r.part('soft',x,.484,Z,.292,.062,.268,white);
    for(let j=-1;j<=1;j++)r.part('stone',x+j*.173,.701,Z+(.234-.042*j*j)*d,.193,.464,.046,white,-a+j*.264,d*.138);
    r.hit(x,F,Z,.486,.887,.504);r.shade(x,F,Z,.463,.477,.733,.35);
    if(i===1||i===8||i===11){
     r.npcAt('krg-cafe'+i,x,F,Z,a,i===11?'walker':'hiker',({1:'Cheryl',8:'Vivian',11:'Ryan'})[i],'咖啡馆客人','reading');
     Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.789,bookZ:.506});
     cup(r,x+.386,.809,z+d*.163,true)
    }else r.action(x,F,z+d*.845,1.591,'靠桌入座 · 池边咖啡馆',()=>DeckKitchen.sit(r,x,F,z,d),.156,.283);
    i++
   }
  }
  for(let [x,z]of [[-14.92,-6.474],[-6.223,5.551],[-11.821,16.883],[-6.361,16.967]])BizFoyer.plant(r,x,F,z,1.847,0x9e6c44)
 }
 function build(s,club){
  const [x,z]=s.pt(...pool.p(0,0));
  const a=Object.assign(Object.create(Object.getPrototypeOf(s)),s,{x,z,c:pool.c,s:pool.s,angle:pool.t,base:s.base+TN});
  const r=new DiningRoom(a);
  rooms(a,r);sideWing(a,r);counter(r);dining(r);
  GuildGym.build(a,r,L);r.finish()
 }
 return {build,order,L,H}
})();
