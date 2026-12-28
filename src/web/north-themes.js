'use strict';
// The ocean wall is a procedural painting. No student photos are used.
const NorthThemes=(()=>{
 const {white,ivory,steel,walnut,oak,teal,clay,coal,navy,silver,linen,grey}=CollegeSouth;
 const {couch,coffee,lamp,plant,books,volume}=CollegeRooms;
 function snacks(r,x,y,z,a=0,label='SNACKS'){
  const c=Math.cos(a),s=Math.sin(a);
  const offset=(u,h,v)=>[x+u*c+v*s,y+h,z-u*s+v*c];
  const cube=(u,h,v,w,b,d,k)=>r.box(...offset(u,h,v),w,b,d,k,a);
  for(let j of [-1,1]){
   const u=j*.623;
   cube(u,1.061,.476,1.208,2.121,.832,j<0?0x884544:0xe9e4d5);
   cube(u-.111,1.181,.896,.883,1.278,.056,coal);
   cube(u-.109,.311,.912,.689,.246,.041,coal);
   cube(u-.111,1.841,.938,.94,.041,.082,0xe1e9d7);
   cube(u+.461,1.143,.942,.179,.52,.057,0x273238);
   cube(u+.462,1.27,.994,.112,.142,.031,0x83b9a9);
   for(let k=0;k<5;k++){
    let h=.61+k*.241;
    cube(u-.108,h,.97,.883,.026,.157,silver);
    for(let i=0;i<6;i++){
     const v=u-.449+i*.137;
     r.part('disc',...offset(v,h+.109,.984),.044,.173,.046,[0xd3543d,0xadb668,0xdba345,0x33747d,0xcee0e4][(i+k*3+(j+1))%5],a);
     cube(v,h+.119,1.03,.064,.042,.016,ivory)
    }
   }
   r.print.sign(j<0?label:'SNACKS',...offset(u,1.959,.901),1.086,.225,a,j>0?'#efe9d7':'#844446',j>0?'#293b39':'#fff5df')
  }
  const [u,h,v]=offset(0,0,.492);r.hit(u,h,v,2.457,2.148,.959,false,-a)
 }
 function ocean(r,x,y,z){
  r.graphic('wave-study',895,350,(c,W,H)=>{
   const paint=(pts,k)=>{
    c.fillStyle=k;c.beginPath();for(let a of pts)c.lineTo(a[0],a[1]);c.closePath();c.fill()
   };
   c.fillStyle='#f4f2e7';c.fillRect(0,0,W,H);
   for(let i=0;i<9;i++){
    const points=[[-1,H+1]];
    for(let a=-1;a<=W+5;a+=5)points.push([a,193+i*17+15*Math.cos(a*.021+i*1.61)+22*Math.sin(a*.013+i*.56)]);
    points.push([W+1,H+1]);
    paint(points,['#638cc0','#afd1d6','#335ca0','#4f7bb8','#e6ece2','#3855a0','#163366','#4065a5','#102c55'][i])
   }
   for(let i=0;i<96;i++){
    const u=i*319%931-28,v=68+Math.sin(u*.011)*38+Math.cos(i*.822)*42;
    let a=7+(i*71%19),b=i%3===2?-7:13;
    paint([[u-a,v-4],[u+a,v-14],[u,v+a+b]],['#6abeba','#2e869a','#83cfc6','#b5d5ce'][i%4])
   }
   paint([[261,98],[307,57],[370,48],[410,4],[409,57],[481,99],[563,81],[532,107],[573,149],[473,124],[371,134],[314,106]],'#152a38');
   paint([[323,99],[398,82],[454,106],[469,117],[388,111],[354,127],[316,111]],'#f5edda');
   paint([[352,98],[387,81],[420,156],[375,143]],'#162637');
   paint([[292,86],[312,72],[335,75],[305,87]],'#fff8e9')
  },x,y+1.856,z,9.657,3.498,PI)
 }
 function music(r,y,rc,d){
  const {drumkit,keys,stand,monitor,cable}=TembusuStudio;
  const z=-d+.48;
  r.part('wood',-16.401,y+1.825,z+.122,17.288,3.601,.126,rc?0x855439:0x4f463c);
  r.box(-16.985,y+1.888,z+.211,6.341,1.561,.051,0xf7f3ea);
  r.print.sign(rc?'JAM   /   RC4':'THE BLACK BOX',-16.934,y+1.891,z+.253,5.994,1.386,0,'#ede7dd','#3e4442','OPEN REHEARSAL');
  for(let i=0;i<8;i++){
   let a=-24.418+i*2.182;
   if(a> -16.1&&a< -11.629)continue;
   r.part('fabric',a,y+1.994,-2.444,1.914,1.786,.118,i%2?0x747577:0x605752)
  }
  r.part('fabric',-17.282,y+.013,-6.049,8.332,.018,3.661,rc?0x99826b:0x464341);
  drumkit(r,-18.27,y+.022,-6.188);keys(r,-22.797,y,-6.839);
  stand(r,-15.477,y,-5.128,-.147);stand(r,-14.046,y,-5.266,.372);
  monitor(r,-20.812,y,-4.738,-2.93);monitor(r,-15.733,y,-3.536,2.761);
  cable(r,y+.023,[[-22.661,-6.288],[-21.4,-6.859],[-20.43,-6.22],[-20.58,-4.824]]);
  for(let k=0;k<2;k++){
   let a=-9.011-k*1.181;
   r.box(a,y+.684,z+.61,.892,1.328,.645,0x2b2b29);
   r.hit(a,y,z+.544,.89,1.362,.613);
   for(let h of [.369,.935])r.part('disc',a,y+h,z+.94,.213,.032,.197,0x1a1c1d,0,PI/2)
  }
  couch(r,-8.813,y,-4.746,-PI/2,4,0x6d5951,0xddd1b3,'坐下来听排练');
  coffee(r,-10.223,y,-4.645,.663,1.342)
 }
 function games(r,y,rc,d){
  const title=rc?'RC4  •  Games Room':'CAPT  •  The Arena';
  const z=d-.637;
  if(rc)ocean(r,-18.869,y,z-.007);
  else{
   r.wood(-18.643,y+1.861,z,11.063,3.599,.126,0x7d5742);
   r.print.sign('T H E    A R E N A',-18.627,y+2.323,z-.076,6.535,1.257,PI,'#682b37','#efdfc4','C A P T   /   GAMES')
  }
  NorthPool.table(r,-18.904,y,5.893,rc,title);
  CollegeKickers.table(r,-10.611,y,5.771,title);
  for(let i of [-1,1]){
   r.wood(-17.827+i*.921,y+1.882,2.431,.901,1.793,.114,walnut);
   for(let k=-1;k<=1;k++){
    const a=-17.827+i*.921+.226*k;
    r.part('rod',a,y+1.708,2.535,.019,1.663,.018,k?oak:0xa16533);
    r.part('rod',a,y+1.172,2.536,.023,.517,.029,coal)
   }
  }
  couch(r,-24.214,y,5.956,PI/2,4,0x654937,0xebcb95,'坐下观战');
  coffee(r,-22.911,y,5.948,.673,1.561);
  plant(r,-23.924,y,3.064);
  plant(r,-8.974,y,z-.618);
  lamp(r,-23.904,y,z-.516,1.78);
  r.npcAt(rc?'rc4pool':'cappool',-16.283,y,6.229,-PI*.451,'hiker',rc?'Linus':'Aaron','来打一局台球的同学')
 }
 function weightRoom(r,y,d){
  const z=-d+.65;
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){
   r.part('fabric',1.911+(i-3.5)*1.488,y+.021,-6.267+(j-1.5)*1.299,1.471,.04,1.278,(i+j)%2?0x444245:0x39383a)
  }
  // Racks, paired plates and benches on the rubber mats.
  r.wood(2.346,y+1.799,z,11.993,3.574,.089,0x735041);
  r.print.sign('RC4   /   FITNESS',2.227,y+2.919,z+.056,4.779,.639,0,'#694939','#ffe9cd','STRENGTH   •   CONDITIONING');
  for(let k=0;k<2;k++){
   let x=-1.513+3.68*k;
   for(let i of [-1,1]){
    const a=x+i*.733;
    r.box(a,y+1.161,-6.681,.108,2.333,.126,0x9a352b);
    r.box(a,y+.099,-6.685,.17,.173,2.591,coal);
    for(let h=0;h<9;h++)r.box(a,y+.939+h*.147,-6.612,.058,.064,.031,coal);
    r.box(a,y+1.544,-6.536,.105,.085,.422,silver);
    for(let j=0;j<3;j++)r.part('disc',x+i*(.952+j*.059),y+1.622,-6.438,.213,.052,.213,j===1?0x303a3d:coal,0,0,PI*.5)
   }
   r.part('rod',x,y+1.624,-6.439,.018,2.478,.018,silver,0,0,PI*.5);
   r.box(x,y+2.212,-6.657,1.55,.09,.123,coal);
   r.part('frCushion',x,y+.52,-5.626,.437,.147,1.648,0x342d30);
   for(let j of [-1,1]){
    r.box(x,y+.252,-5.606+j*.718,.122,.515,.119,steel);
    r.box(x,y+.066,-5.612+j*.718,.713,.102,.127,grey)
   }
   r.hit(x,y,-6.254,2.247,1.672,2.591)
  }
  for(let j=0;j<2;j++){
   let x=5.043+j*1.62;
   r.box(x,y+.119,-5.903,1.067,.229,2.071,steel);
   r.box(x,y+.248,-5.891,.814,.043,1.911,0x302f2d);
   for(let k of [-1,1]){
    r.box(x+.458*k,y+.69,-6.611,.093,1.364,.088,coal);
    r.box(x+.448*k,y+1.287,-6.328,.1,.091,.729,coal)
   }
   r.part('stone',x,y+1.372,-6.634,.871,.319,.109,0x364346,0,-.36);
   r.hit(x,y,-5.902,1.056,1.425,2.008)
  }
 }
 return {snacks,games,music,weightRoom}
})();
