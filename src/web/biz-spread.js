'use strict';
// The Spread is immediately beside the screen in the MRB atrium.
// Frontage after NUS Alumni e-News, May 2026. The playable menu,
// bar and place settings are an interpretation of a campus cafe.
const BizSpread=(()=>{
 const {F,M}=BusinessSchool;
 const {axis}=ArtsLink;
 const {plant,seat}=BizFoyer;
 const white=0xfff9eb,paper=0xefe7d0,brass=0xdaba77,blue=0x37474c,walnut=0x56321f,oak=0x946344,
  red=0xb8432a,honey=0xd68941,silver=0x959588,black=0x232020,metal=0x373531,lime=0x71963c;
 const menu=['The Spread','咖啡与烘焙','香蕉松饼 · 冰咖啡','三文鱼贝果 · 冰茶','双层巧克力松饼 · 拿铁'];
 function order(r){DeckKitchen.order(r,0,menu,recipe)}
 function recipe(i,j){
  const key='mrb-brunch-'+j;
  if(MealProps.cache.has(key))return key;
  MealProps.bake(key,({blob,wire,box,round,ring})=>{
   // Two drinks with faceted ice and a cup of foamy coffee.
   const drink=[0x6f3218,0xb96427,0xd29553][j];
   round(j===2?0xe6d1be:drink,.087,.139,.061,.046,.149,.039);
   round(drink,.087,.214,.061,.043,.003,.043);
   ring(paper,.087,.216,.061,.046,.0025);
   if(j!==2){
    for(let k=0;k<6;k++){
     let a=k*2.398;
     box(k%2?0xd2ab80:0xd99866,.087+.025*Math.cos(a),.213+.006*(k%3),.061+.025*Math.sin(a),.019,.016,.023,.004,a*.41,a*.173,a)
    }
    wire(0x452e24,[.094,.214,.055],[.113,.276,.049],.0031)
   }else{
    for(let i=0;i<4;i++)ring(0xfff7dd,.086,.217,.062+i*.002,.038-.009*i,.0025);
    for(let i=0;i<2;i++)wire(white,[.131,.137+.044*i,.067],[.162,.156,.067],.008)
   }
   const x=-.067,z=-.013;
   if(j===1){
    ring(honey,x,.074,z,.056,.026);
    for(let k=0;k<14;k++){
     let a=k*2.398;
     blob(k%3?0x668434:0x94b344,x+.055*Math.cos(a),.105,z+.054*Math.sin(a),.037,.011,.022,a);
     blob(k%2?0xec865a:0xf3aa78,x+.054*Math.cos(a),.117+.006*(k%3),z+.052*Math.sin(a),.032,.012,.026,-a)
    }
    ring(0xe1a24f,x,.147,z,.048,.031);
    for(let k=0;k<38;k++)blob(k%2?0xe8c985:paper,x+.05*Math.cos(k*2.4),.178,z+.051*Math.sin(k*2.4),.004,.002,.0015,k)
   }else{
    const base=j?0x4e2418:0xbc7136,top=j?0x76402b:0xd38a3a;
    round(base,x,.094,z,.058,.077,.042,14);
    for(let k=0;k<21;k++){
     let a=k*tau/21;wire(j?0x432114:0x805236,[x+.043*Math.cos(a),.056,z+.043*Math.sin(a)],[x+.059*Math.cos(a),.129,z+.059*Math.sin(a)],.0035)
    }
    blob(top,x,.137,z,.073,.045,.074,0,19);
    for(let k=0;k<31;k++){
     const a=k*2.4,d=.066*Math.sqrt(k/31);
     blob(j?0x39201b:k%2?0xf2d385:0x95562e,x+d*Math.cos(a),.181-.029*(k/30),z+d*Math.sin(a),.009,.005,.006,a)
    }
   }
   for(let i=0;i<11;i++){
    const a=i*2.4;
    blob([red,lime,0xf9ad43][i%3],.087+.03*Math.cos(a),.095+.005*(i%4),-.074+.03*Math.sin(a),.012,.011,.013,a)
   }
  });
  return key
 }
 function shopfront(r){
  const x=18.14;
  r.wall(x,-2.787,.262,.566,F,3.676,0x864933,'wood');
  r.wall(x,-5.597,.262,.521,F,3.678,0xcab898);
  r.wall(x,-4.191,.272,2.591,F+2.52,1.012,black);
  r.graphic('mrbspread',414,136,(c,w,h)=>{
   c.fillStyle='#211d1a';c.fillRect(-2,-2,w+4,h+4);
   c.textAlign='left';c.fillStyle='#fff8e7';
   c.font='italic 55px Georgia';c.fillText('the',37,81);
   c.font='500 36px Segoe UI';c.fillText('S P R E A D',130,77);
   c.fillStyle='#c8b79c';c.fillRect(37,98,309,1)
  },17.994,F+2.931,-4.191,2.305,.819,-PI/2);
  for(let z of [-5.32,-3.116]){
   r.box(x,F+1.254,z,.126,2.542,.071,black);
   r.box(x-.113,F+.953,z,.116,1.217,.118,metal)
  }
  plant(r,17.698,F,-2.696,1.161,0xab9982);
  // Slatted wooden service cart and the black display beside the door.
  const u=16.973,z=-6.927;
  r.wall(u,z,1.071,2.146,F,.174,0x57534c);
  r.wood(u,F+.539,z,.816,.648,2.058,walnut);
  for(let j=0;j<34;j++)r.wood(u-.437,F+.536,z-.968+.059*j,.053,.531,.037,oak);
  for(let j=0;j<4;j++){
   let h=F+.927+.371*j;
   r.box(u,h,z,.804,.059,2.132,metal);
   for(let k=0;k<12;k++){
    let v=z-.933+.17*k;
    r.round(u-.237,h+.151,v,.063,.26,[0x558039,0x243629,0x642927,0x5a4430][(k+2*j)%4]);
    r.round(u-.237,h+.154,v,.068,.085,0xe3cf9f);
    r.round(u-.237,h+.312,v,.036,.076,0xba854b)
   }
  }
  for(let i of [-1,1])for(let d of [-1,1]){
   r.box(u+i*.373,F+1.735,z+d*1.046,.034,1.782,.034,0x251e14);
   r.part('disc',u+i*.37,F+.117,z+d*.888,.113,.106,.113,0x332e26,0,0,PI/2)
  }
  r.hit(u,F,z,.927,2.526,2.137);
  r.box(u,F+2.583,z,.847,.227,2.164,0x9c6d37);
  r.lamp(u,F+2.456,z,.746,.043,2.013,0xffe5c1);
  r.box(u-.286,F+2.572,z+.519,.288,.211,.846,black);
  r.print.sign('FRESH   /   COLD',u-.442,F+2.561,z+.514,.794,.194,-PI/2,'#252320','#fff4d6');
  r.wall(17.817,-7.514,.125,3.918,F,3.644,0xa2beb9,'glass');
  for(let z of [-8.672,-7.173,-5.69])r.box(17.827,F+1.757,z,.118,3.528,.076,0x767570);
  // Host's menu stand. Its collision sits exactly under the open book.
  r.round(17.207,F+.56,-3.045,.035,1.117,metal);
  r.round(17.207,F+.037,-3.045,.177,.073,metal);
  r.part('wood',17.204,F+1.121,-3.045,.367,.057,.438,walnut,0,0,.315);
  r.part('stone',17.194,F+1.163,-3.045,.321,.034,.411,paper,0,0,.315);
  r.hit(17.207,F,-3.045,.329,1.186,.392)
 }
 function bar(r){
  r.floor(25.841,-3.417,10.453,14.251,F,.448,0x866545,'wood');
  r.wall(25.909,-10.334,16.289,.217,F,4.217,0x573c30,'wood');
  // A ribbon of seats beside a long window and a warm light shelf.
  r.wall(31.118,-3.138,.19,14.571,F,.875,0xa57252,'wood');
  r.wall(31.118,-3.141,.191,14.573,F+2.927,1.406,0xa56d41,'wood');
  EducationCentre.glazing(r,[[31.113,-10.411],[31.113,3.657]],F+.869,F+2.938,1.254,blue,null,false);
  r.wood(30.949,F+.931,-3.414,.478,.074,14.119,0xc49a72);
  r.wood(30.872,F+2.907,-3.411,.656,.148,14.122,0x865731);
  r.lamp(30.802,F+2.826,-3.413,.062,.025,13.857,0xffddb1);
  for(let z of [-8.735,-4.527,-.293,2.43]){
   for(let j=0;j<4;j++){
    r.round(30.836,F+1.091,z+.158*j,.063,.244,[0x4e643b,0x61524d,0xffedd9,0x994624][j]);
    r.round(30.836,F+1.226,z+.158*j,.034,.092,0xd7c195);
    r.round(30.836,F+1.145,z+.158*j,.065,.061,0xf1dfb9)
   }
  }
  r.box(20.669,F+1.866,-.504,.119,1.531,3.415,walnut);
  r.graphic('mrb-breakfast',574,230,(c,w,h)=>{
   c.fillStyle='#efe4ca';c.fillRect(-2,-2,w+4,h+4);
   c.textAlign='left';c.fillStyle='#69462d';c.font='italic bold 48px Georgia';c.fillText('Breakfast',29,95);
   c.fillStyle='#bd6633';c.fillRect(33,116,202,3);
   c.font='bold 14px Segoe UI';c.fillStyle='#493527';c.fillText('FRESH BAGELS    /    BAKERY',34,161);
   for(let i=0;i<48;i++){
    let a=i*tau/48;
    c.fillStyle=i%3?'#6e9b39':'#b1bd45';c.beginPath();c.ellipse(425+92*Math.cos(a),113+80*Math.sin(a),29,12,a+.7,0,tau);c.fill()
   }
   c.fillStyle='#db7945';c.beginPath();c.ellipse(423,116,101,89,-.416,0,tau);c.fill();
   c.strokeStyle='#e4a256';c.lineWidth=51;c.beginPath();c.ellipse(419,101,68,58,-.413,0,tau);c.stroke();
   c.fillStyle='#f7d69f';for(let i=0;i<93;i++){let a=i*2.397,q=Math.cos(i*4.263)*16;c.beginPath();c.ellipse(418+(68+q)*Math.cos(a),96+(58+q)*Math.sin(a),4,1.8,a,0,tau);c.fill()}
  },20.741,F+1.872,-.504,3.265,1.394,PI/2);
  // Low amber pools of light along the ends of the tables.
  for(let x of [22.939,26.256,29.334])for(let z of [-1.61,1.768]){
   r.round(x,F+2.809,z,.012,.75,metal);
   r.part('dish',x,F+2.449,z,.127,.255,.127,0x956343);
   r.part('disc',x,F+2.313,z,.117,.023,.117,0xffe5af);
   r.lamp(x,F+2.306,z,.146,.043,.146,0xffe6a3)
  }
  r.wall(24.658,3.647,12.746,.168,F,4.167,0xa69c84);
  r.wall(19.421,-.364,2.406,4.54,F,4.126,0x99876c,'wood');
  r.wall(19.779,2.898,3.082,1.468,F,4.042,0x9a8e7c);
  r.part('wood',24.614,F+3.289,-3.213,13.067,.179,14.137,0xa5896e);
  // Bands of grazing light under the front overhang.
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=19.632+i*3.337,z=-8.919+3.262*j;
   r.round(x,F+3.152,z,.113,.105,black);
   r.lamp(x,F+3.094,z,.137,.028,.145,0xfff1cf)
  }
  r.box(21.349,F+.001,-1.124,.093,.023,6.174,0x6a543d);
  const x=22.056,z=-7.409;
  r.wall(x,z,6.385,.862,F,1.028,walnut,'wood');
  r.wood(x,F+1.063,z,6.466,.091,.985,oak);
  r.shade(x,F,z,6.378,.846,.93,.541);
  for(let i=0;i<68;i++)r.wood(x-3.111+.093*i,F+.539,z+.438,.047,.946,.073,i%5?oak:0xad875b);
  r.lamp(x,F+.989,z+.464,6.313,.049,.029,0xffe4b6);
  r.wall(x,-9.79,7.566,.794,F,.903,0xa88e71);
  r.box(x,F+1.003,-9.761,7.639,.094,.923,0xb19b87);
  r.box(x,F+2.296,-10.186,7.127,1.276,.14,black);
  r.graphic('mrbdrinks',904,166,(c,w,h)=>{
   c.fillStyle='#262421';c.fillRect(-2,-2,w+4,h+4);
   const items=[['BREAKFAST','Eggs on toast','Granola bowl','Banana muffin'],['BAGELS','Salmon & capers','Avocado','Scrambled eggs'],['BAKING','Double chocolate','Butter croissant','Walnut loaf'],['COFFEE','Iced long black','Flat white','Caffe latte'],['TEA','English breakfast','Lemon iced tea','Jasmine green']];
   for(let i=0;i<5;i++){
    let u=18+177*i;
    c.font='bold 21px Arial';c.fillStyle='#f1b965';c.fillText(items[i][0],u,38);
    c.fillStyle='#fff4e0';c.fillRect(u,53,141,1);
    c.font='16px Georgia';for(let j=0;j<3;j++)c.fillText(items[i][j+1],u,83+j*28)
   }
  },x,F+2.276,-10.108,6.92,1.234);
  for(let i=0;i<4;i++){
   const u=19.467+1.724*i;
   r.round(u,F+2.817,z,.014,.718,0x232121);
   r.part('dish',u,F+2.488,z,.191,.193,.191,black);
   r.lamp(u,F+2.383,z,.227,.022,.23,0xffde98)
  }
  // Lit pastry case and espresso machine.
  r.box(20.269,F+1.336,z,.75,.447,.417,black);
  r.lamp(20.26,F+1.353,z+.217,.641,.308,.012,0x7aa3b6);
  r.box(22.927,F+1.542,z,3.053,.058,.841,silver);
  r.part('glass',22.927,F+1.338,z+.423,3.051,.508,.027,0xa3c9db);
  for(let i of [-1,1]){
   r.box(22.928+i*1.507,F+1.339,z,.051,.465,.851,blue);
   r.lamp(22.927,F+1.507,z+i*.324,2.952,.021,.025,0xffe1ac)
  }
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const u=21.849+.534*i,k=z-.232+j*.223;
   r.part('dish',u,F+1.181,k,.093,.142,.093,i<2?0x744523:0x572e1b);
   r.part('soft',u,F+1.245,k,.11,.072,.104,[honey,0xd79b4a,0x623322,0x824b2e,0xba7d46][i]);
   for(let n=0;n<7;n++)r.part('soft',u+.068*Math.cos(2.39*n),F+1.301,k+.064*Math.sin(2.39*n),.012,.009,.014,n%2?honey:0x4e301b)
  }
  for(let i=0;i<3;i++){
   r.round(19.573+.198*i,F+1.254,z-.181,.062,.319,paper);
   r.round(19.573+.198*i,F+1.421,z-.181,.074,.026,0xfaf6e5)
  }
  r.box(23.039,F+1.292,-9.744,1.248,.534,.587,0x262629);
  r.box(23.034,F+1.427,-9.44,1.251,.217,.156,silver);
  for(let i=0;i<3;i++){
   let u=22.629+.416*i;
   r.round(u,F+1.296,-9.344,.053,.118,black);
   r.box(u,F+1.14,-9.347,.275,.039,.222,silver)
  }
  r.npcAt('bizbar',20.879,F,-8.349,PI,'walker','Chris','咖啡师');
  r.npc.at(-1).vendor=true;
  r.action(20.303,F,-6.716,2.041,'点餐 · The Spread',()=>order(r),-.263,.424);
  DeckKitchen.service(r,26.889,F,-9.715,0)
 }
 function seating(r){
  let i=0;
  for(let [x,z]of [[22.916,-1.629],[26.262,-1.643],[29.365,-1.628],[22.957,1.777],[26.221,1.791],[29.33,1.777],[29.347,-6.265]]){
   r.desk(x,z,1.354,.849,.779,0xe3bd91);
   r.hit(x,F,z,1.336,.789,.845);
   for(let d of [-1,1]){
    if(i===2||i===9){
     seat(r,x,F,z+.743*d,d<0?PI:0,['bizbrunch'+i,i===2?'Lauren':'Reza',i===2?'hiker':'walker','咖啡馆客人']);
     EducationCentre.cup(r,x+.322,F+.789,z+.148*d)
    }else{
     r.chair(x,z+.76*d,d>0?0:PI,0x63483a);
     r.hit(x,F,z+.761*d,.48,.832,.511);
     r.action(x,F,z+.844*d,1.568,'入座 · The Spread',()=>DeckKitchen.sit(r,x,F,z,d),.077,.367)
    }
    i++
   }
  }
  // Interior window screen facing the circulation corridor.
  for(let i=0;i<15;i++){
   const x=21.735+.602*i;
   r.box(x,F+1.591,3.532,.574,2.847,.053,0x684d3d);
   for(let j=0;j<9;j++)r.wood(x,F+.337+.314*j,3.456,.562,.085,.116,j%2?oak:0xad8156)
  }
  for(let [x,z]of [[30.375,-9.342],[21.241,2.725],[30.601,2.996]])plant(r,x,F,z,1.698,0xccb594)
 }
 function build(s,r){
  r.deck=F;r.cafeName='The Spread';r.staticMeals=[];r.crowd=[];
  shopfront(r);bar(r);seating(r)
 }
 return {build,order,recipe}
})();
