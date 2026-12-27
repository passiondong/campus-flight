'use strict';
// Ground-floor programme from NUS Libraries' visitor map. The facade
// openings, white columns, wood spandrels and the small pedestal tables
// are taken from the two published views of the 24-hour atrium.
const MedLobby=(()=>{
 const {white,L,back,slat,linen,grey,steel,teal,coal,walnut,cyan,silver}=MedLibrary;
 const {cup,laptop,glazing}=EducationCentre;
 const dark=0x302c27,ink=0x1d2c32,beech=0xc6a97f,bronze=0x916948;
 const left=z=>-.706-(z+23.934)*8/31.848;
 function light(r,x,y,z,w=.766,a=0){
  r.part('stone',x,y,z,w,.134,.108,0x434240,a);
  r.part('lamp',x,y+.071,z,w-.061,.051,.121,0xffe8be,a)
 }
 function lobbySides(s,r){
  for(let d of [-1,1]){
   const P=z=>[d===1?9.209:left(z),z],theta=d===1?0:.246;
   const bays=[-23.946,-15.774,-8.211,-.774,7.946];
   for(const [i,v] of bays.entries()){
    const X=P(v)[0],face=r.site.angle;
    const column=d<0||i<4;
    if(column){
     r.wall(X,v,.762,.728,0,L[3]-.309,0xe8e6dd);
     for(let h of [1.114,3.912,6.748,9.571,12.414])r.box(X,h,v,.773,.023,.738,0x928b7f);
     r.box(X-d*.272,5.934,v,.067,11.85,.746,white);
     light(r,X-d*.438,4.588,v,.276,-PI*.5);
     r.box(X,.091,v,.816,.187,.771,0xc4c1b9);
     r.box(X-d*.399,4.792,v,.039,.34,.037,0x878988)
    }
    if(i===4)continue;
    const end=bays[i+1],z=(end+v)/2;
    if(i===3&&d===1)continue;
    const tab=d>0?['TEL Imaginarium','Digital Scholarship Lab','Digital Scholarship Lab']:['EL1    /    Lift Lobby','Collaboration Space 3','Collaboration Space 2','Collaboration Space 1'];
    const mid=P(z);
    const size=i===0?4.13:4.25;
    // White fanlights and mullions over a pair of recessed glass doors.
    slat(r,P(v),P(end),3.041,1.205,.256,white);
    for(const [a,b]of [[v,z-.988],[z+.988,end]]){
     if(i===0||d<0&&i===3)slat(r,P(a),P(b),0,3.069,.213,linen,'stone',true);
     else{
      glazing(r,[P(a),P(b)],.063,3.057,1.362,silver,null,false);
      slat(r,P(a),P(b),.943,.297,.074,0xbed6d7,'glass')
     }
    }
    for(let k of [-1,1]){
     const [X,Z]=P(z+k*1.021);
     r.box(X,1.559,Z,.163,3.112,.082,0xadb6ba,-theta)
    }
    light(r,mid[0]-d*.174,5.242,mid[1],.498,-PI*.5-theta);
    r.print.sign(tab[i],mid[0]-.154*d,3.594,mid[1]-.037*d,2.783,.361,-d*PI/2-theta,'#f4f3ec','#354044');
    r.lamp(mid[0]-.253*d,4.103,mid[1],.184,.022,size,0xfff4cf)
   }
  }
  // A narrow white strip and the warm uplighters mark the back wall.
  r.box(-1.232,3.674,7.948,14.614,1.133,.325,0xf3f1ea);
  r.box(-1.233,3.105,7.934,14.713,.059,.349,silver);
  for(let x of [-6.371,-4.068,-.185,4.74]){
   light(r,x,5.261,7.731,.566);
   r.lamp(x,3.138,7.636,.188,.061,.176,0xfff4d7)
  }
  for(let k=0;k<=6;k++)r.box(-4.213,3.485+.064*k,7.778,2.771,.025,.014,0x848b8b);
  for(let z of [-20,-14.698,-9.371,-4.11,.731]){
   for(let x of [1.17+.074*z,6.949]){
    r.round(x,13.176,z,.141,.079,steel);
    r.lamp(x,13.124,z,.184,.023,.178,0xfff6e2)
   }
  }
 }
 function spindle(r,x,y,z,d,col,guest,meal){
  const z0=z+d*.749,a=d>0?0:PI;
  const q=(u,v,h,w,l,b,c,rx=0,ry=0)=>r.part('stone',x+d*u,y+h,z0+d*v,w,l,b,c,a+ry,rx);
  for(const k of [-1,1]){
   for(const b of [-1,1])r.beam([x+k*.214,y+.019,z0+b*.216],[x+k*.181,y+.43,z0+b*.136],.014,ink,'rod');
   q(.195*k,.192,.584,.022,.331,.027,silver,.09)
  }
  r.part('cushion',x,y+.455,z0,.234,.068,.229,col);
  for(let k of [-1,0,1]){
   q(.153*k,.205-.021*k*k,.695,.156,.221,.049,col,.149,.266*k);
   q(.153*k,.213-.021*k*k,.811,.151,.029,.056,col,.148,.265*k)
  }
  r.hit(x,y,z0,.468,.811,.474);r.shade(x,y,z0,.476,.457,.66,.284);
  if(guest){
   KentReading.readerAt(r,x,y,z0,a,...guest);
   return
  }
  if(meal)r.action(x,y,z0+d*.276,1.576,'入座 · Good Day',()=>DeckKitchen.sit(r,x,y,z,d),.061,.246);
  else r.action(x,y,z0+d*.227,1.471,'在窗边阅读',()=>Venues.sit(r.v(x,y+1.245,z0),r.site.angle+a),.127,.307)
 }
 function bistro(r,x,z,guest=null,meal=false,y=0){
  const w=meal?.576:.489;
  r.part('disc',x,y+.766,z,w,.047,w,0xf1eee8);
  r.round(x,y+.405,z,.044,.708,dark);
  r.part('disc',x,y+.032,z,.251,.059,.251,dark);
  r.hit(x,y,z,w*1.739,.805,w*1.751);r.shade(x,y,z,w*1.678,w*1.59,.472,.379);
  for(let d of [-1,1])spindle(r,x,y,z,d,y?0xe4dfd8:0xbc9d72,d<0&&guest,meal);
  if(guest)cup(r,x-.24,y+.79,z-.188);
  if(!meal&&!guest)KentReading.openBook(r,x+.024,y+.789,z+.034)
 }
 function tables(s,r){
  for(const [i,x,z]of [[0,-1.128,-17.727],[1,-2.815,-9.773],[2,-4.771,-2.218],[3,-6.649,5.842],[4,7.611,-17.59],[5,7.673,-9.816],[6,7.431,-6.72]]){
   bistro(r,x,z,i===2?['mslb','Maya']:i===4?['msla','Zhe']:null)
  }
  for(let [i,x,z,h]of [[1,-7.437,7.113,1.765],[2,8.782,7.144,1.659],[3,-4.491,-7.379,1.51],[4,8.373,-15.863,1.42],[5,8.199,-.833,1.539],[6,-.834,-23.185,1.748]]){
   BizFoyer.plant(r,x,0,z,h,0x1b2422)
  }
  // The low circular planter follows the outside of the first turn.
  for(let i=0;i<38;i++){
   let a=1.718+i*.0849,b=a+.0853;
   const p=t=>[2.781+3.087*Math.sin(t),4.342+3.087*Math.cos(t)];
   slat(r,p(a),p(b),0,.377,.433,0xe0ded3,'stone',true);
   slat(r,p(a),p(b),.377,.036,.456,white);
   slat(r,p(a),p(b),.411,.021,.323,0x4c4435);
   for(let j=0;j<4;j++){
    const [x,z]=p(a+.021*j),f=r.rand();
    r.part('soft',x,.466+f*.061,z,.066,.086+f*.042,.182,j%2?0x395e2c:0x617736,-a,.783-f*2)
   }
  }
  r.wall(7.678,6.952,1.119,.74,0,1.311,0x9c9e9d);
  r.box(7.68,1.087,6.561,.643,.101,.076,coal);
  r.print.sign('BOOK DROP',7.68,1.243,6.552,.938,.197,PI,'#2b5061','#ffffff');
  r.print.sign('←    PL1   •   LIFT',7.743,2.771,3.256,2.341,.396,PI,'#1f3544','#fffaf0');
  for(let x of [6.812,8.674])r.box(x,3.582,3.256,.021,1.462,.021,grey)
 }
 function learning(r){
  // TEL and the adjoining digital workrooms. Each doorway fronts a
  // genuine space. The monitors, projects and seat positions are original.
  for(const [i,z]of [-20.113,-11.987,-4.487].entries()){
   const x=14.967;
   r.wall(x,z+3.916,10.944,.163,0,4.335,white);
   r.wall(x,z-3.833,10.944,.154,0,4.335,white);
   r.part('tile',x,.006,z,10.491,.029,7.42,0x9ea7ac);
   r.box(x,1.871,z+3.793,3.748,2.194,.051,coal);
   r.print.sign(i?'DIGITAL SCHOLARSHIP LAB':'TEL  IMAGINARIUM',x,1.845,z+3.677,3.516,1.922,PI,'#0f3445','#ffffec',i?'NUS  LIBRARIES     /     LEVEL   1':'TECH   CENTRAL');
   for(const X of [12.708,17.608]){
    r.desk(X,z,2.736,.978,.755,0xe7e3d7);
    r.hit(X,0,z,2.71,.758,.965);
    for(let n=0;n<2;n++){
     const u=X+(n-.5)*1.34;
     r.box(u,1.057,z-.203,.049,.637,.044,steel);
     r.box(u,1.244,z-.191,.764,.452,.063,ink);
     r.box(u,1.247,z-.155,.713,.392,.014,[0x426679,0x6d8788,0x186592][(i+n)%3]);
     r.box(u,.773,z+.143,.437,.031,.178,coal);
     HonStudy.chair(r,u,0,z+.783,1,null,true,'在工作站坐下')
    }
   }
   for(let a of [x-1.244,x+1.244])r.lamp(a,4.161,z,.394,.046,4.609,0xf4fbff)
  }
  for(const [i,z]of [-11.97,-4.41,3.617,12.458,21.423,30.655].entries()){
   const X=-10.076-.244*z;
   r.wall(X-1.621,z-3.817,12.746,.183,0,4.343,linen);
   r.desk(X,z,3.386,1.319,.742,0xe7d5af);
   r.hit(X,0,z,3.337,.757,1.302);
   for(const j of [-1,1])for(let k=-1;k<=1;k++)HonStudy.chair(r,X+k*1.08,0,z+j*1.047,j,null,false,'坐在讨论桌旁');
   r.lamp(X,4.218,z,3.627,.036,.158);
   r.box(X,1.633,z-3.691,3.469,1.274,.038,white);
   if(i===2)laptop(r,X+.976,.759,z-.023)
  }
  // The far two training rooms continue along the western wing.
  slat(r,[-8.732,7.946],[-9.355,10.26],0,4.323,.165,linen,'stone',true);
  r.wall(-8.81,-19.981,13.99,6.326,0,4.299,white);
  r.print.sign('EL1     /     LIFT',-1.701,2.19,-19.884,2.623,.428,PI/2,'#223f54','#fefef5')
 }
 function cafe(r){
  r.cafeName='Good Day Cafe';r.staticMeals=[];r.crowd=[];
  const menu=['Good Day Cafe','咖啡与轻食','冰咖啡和香蕉松饼','柠檬茶和贝果','热拿铁和巧克力松饼'];
  const x=-4.788,z=-29.482;
  r.wall(x,z,5.132,.923,0,.94,0xdadbd3,'stone');
  r.box(x,.976,z,5.279,.091,1.037,0xe6dfcb);
  r.box(x,.189,z+.472,5.074,.138,.061,0x93978f);
  for(let k=0;k<6;k++)r.box(x-2.317+k*.929,.536,z+.476,.018,.779,.033,0xbabbb4);
  r.wall(x,z-2.679,5.136,.217,0,4.252,0x435347,'stone');
  for(let u of [-7.372,-2.126])r.wall(u,z-1.398,.117,2.83,0,3.573,0x51453a);
  r.box(x,2.943,z,5.246,.693,.357,0x395a4a);
  r.print.sign('G O O D   D A Y   C A F É',x,2.943,z+.183,5.107,.67,0,'#345845','#fff9e8');
  for(let i of [-1,1]){
   r.box(x+i*1.222,1.879,z-2.519,2.208,.945,.099,coal);
   r.print.sign(i<0?'C O F F E E':'B A K E R Y',x+i*1.222,1.878,z-2.448,2.11,.878,0,'#142825','#ffe4ab',i<0?'ICED BLACK     CITRUS TEA     LATTE':'MUFFIN     BAGEL     CHOCOLATE');
   r.lamp(x+i*1.22,2.589,z,2.425,.035,.166,0xffdb99)
  }
  r.box(x+1.291,1.249,z-.138,1.014,.476,.494,steel);
  r.box(x+1.285,1.376,z+.124,.97,.138,.066,0xbbbdab);
  for(let j=0;j<5;j++)r.round(x+.927+j*.19,1.523,z,.069,.143,white);
  r.box(x+.209,1.245,z,.046,.477,.074,ink);
  r.part('stone',x+.207,1.368,z+.061,.449,.263,.039,coal,0,-.281);
  for(let k=0;k<2;k++){
   const y=1.035+k*.328;
   r.box(x-1.336,y,z+.027,1.659,.027,.832,bronze);
   for(let j=0;j<5;j++){
    const u=x-1.927+j*.294;
    r.round(u,y+.058,z+.152,.102,.084,k?0x98623a:0xd29140);
    r.part('soft',u,y+.103,z+.152,.123,.085,.118,k?0x693f28:0xf1b05d)
   }
  }
  r.part('glass',x-1.336,1.399,z+.436,1.677,.739,.024,0xb6c8ba);
  r.box(x-1.336,1.785,z+.045,1.711,.053,.914,steel);
  r.npcAt('mslbar',x+.123,0,z-1.199,PI,'hiker','Ari','咖啡师');r.npc.at(-1).vendor=true;
  r.action(x+.146,0,z+1.011,1.989,'点餐 · Good Day',()=>DeckKitchen.order(r,0,menu,BizSpread.recipe),-.42,.379);
  for(let a of [-7.79,-3.673])bistro(r,a,-26.387,null,true);
  DeckKitchen.service(r,-10.986,0,-26.953,0);
  BizFoyer.plant(r,-1.526,0,-29,1.846,0x968166);
  for(let a of [10.89,13.813]){
   r.part('disc',a,.363,-31.66,.438,.696,.438,0xac5a32);
   r.hit(a,0,-31.66,.767,.684,.769);
   KentReading.tub(r,a,0,-30.477,0,0xbbac93)
  }
 }
 function build(s,r){r.deck=0;lobbySides(s,r);tables(s,r);learning(r);cafe(r)}
 return {build,bistro,spindle,light}
})();
