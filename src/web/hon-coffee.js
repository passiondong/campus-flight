'use strict';
// TOMORO COFFEE on the upper half of level 2. The open counter is lit
// from the windows behind it. Furniture and pastries are game designs.
const HonCoffee=(()=>{
 const {M,U}=HonBuilding;
 const {boards}=ArtsLink;
 const white=0xf5f0e8,pearl=0xe9e2da,iron=0x464442,black=0x252327,steel=0x969290,
  orange=0xc54e26,braun=0x91391d,berry=0x842c39,ink=0x242638,navy=0x103455,
  gold=0xdda34f,honey=0xb67c47,paper=0xf6e9d3,light=0xffedba;
 const items=['TOMORO COFFEE','咖啡小歇','冰美式 · 香蕉松饼','柑橘冰茶 · 三文鱼贝果','热拿铁 · 巧克力松饼'];
 function order(r){DeckKitchen.order(r,0,items,BizSpread.recipe)}
 function machine(r,x,z,w){
  const y=M;
  r.box(x,y+1.322,z,w,.511,.416,black);
  r.box(x,y+1.357,z+.214,w*.955,.41,.033,0x53565b);
  r.box(x,y+1.613,z,w+.036,.102,.487,iron);
  for(let j=0;j<7;j++){
   const u=x+(j-3)*w*.127;
   r.part('dish',u,y+1.725,z,.056,.108,.056,j%3?white:honey);
   r.round(u,y+1.805,z,.058,.08,j%3?white:honey)
  }
  r.box(x,y+1.124,z+.323,w,.062,.272,iron);
  for(let k of [-1,1]){
   r.round(x+k*.211,y+1.423,z+.314,.084,.168,steel);
   r.box(x+k*.211,y+1.331,z+.412,.045,.038,.121,black);
   r.box(x+k*.211,y+1.527,z+.231,.291,.051,.023,0xcab7a8)
  }
 }
 function display(r,x,z){
  const w=1.583;
  r.box(x,M+.417,z,w,.826,.837,black);
  for(let j of [0,1,2]){
   const h=M+.822+.258*j;
   r.box(x,h,z,w,.029,.841,steel);
   r.lamp(x,h+.031,z+.324,w-.063,.024,.069,0xe4faff);
   for(let i=0;i<4;i++){
    const u=x+.373*(i-1.5),b=z-.064*i+.198;
    if(!j){
     r.box(u,h+.113,b,.238,.166,.172,i%2?0x914234:0xe3bb63);
     r.box(u,h+.185,b,.235,.03,.202,white);
     r.part('soft',u,h+.214,b,.032,.022,.038,berry)
    }else if(j===1){
     r.part('dish',u,h+.079,b,.104,.081,.092,i%2?honey:0x662924);
     for(let q=0;q<6;q++){
      const a=q*2.399;r.part('soft',u+.047*Math.cos(a),h+.137,b+.051*Math.sin(a),.054,.044,.052,i%2?gold:braun)
     }
    }else{
     r.part('soft',u,h+.11,b,.116,.071,.106,gold);
     r.box(u,h+.191,b,.16,.022,.148,white)
    }
    r.box(u,h+.067,z+.381,.186,.072,.017,pearl)
   }
  }
  for(let k of [-1,1])r.box(x+k*.782,M+1.223,z,.069,.844,.829,black);
  r.box(x,M+1.59,z,w+.017,.078,.854,ink);
  r.part('glass',x,M+1.234,z+.408,1.519,.762,.04,0x65859a);
  r.print.sign('BAKED TODAY',x,M+.615,z+.428,1.266,.198,0,'#1f2530','#f3e7cd');
  r.hit(x,M,z,w,1.625,.862)
 }
 function counters(s,r){
  const x=12.571,z=-6.367,y=M;
  // Wide white pelmet with individual orange raised letters.
  BizType.raised(s,8.652,y+2.56,-5.891,0,[['TOMORO COFFEE',6.208,.446,0,.024,.054]],'TOMORO · raised letters','orange');
  r.part('granite',x,y+2.826,z-.097,9.236,.881,1.076,white);
  r.box(x,y+3.168,z+.421,9.121,.083,.118,0xd8c5a6);
  r.box(x,y+2.536,z-1.72,9.19,.23,2.296,pearl);
  for(let j=0;j<8;j++)r.lamp(8.757+j*1.041,y+2.373,z-.124,.119,.024,.116,0xfff1ce);
  for(let a of [8.113,17.038]){
   r.wall(a,-8.082,.324,3.915,y,3.242,white);
   r.wood(a,y+1.583,-6.038,.384,3.197,.169,0xb2886d)
  }
  r.box(11.811,y+.573,z,6.951,.984,.995,pearl);
  r.box(11.811,y+.046,z,6.911,.113,.929,iron);
  r.part('granite',11.809,y+1.091,z,7.074,.089,1.14,0x766254);
  r.hit(11.822,y,z,6.966,1.139,1.142);
  for(let j=0;j<44;j++){
   const u=8.437+j*.156;
   r.part('stone',u,y+.567,z+.51,.162,.853,.051,j%2?0xead9c4:0xf3e6d9,.162)
  }
  r.lamp(11.817,y+1.028,z+.557,6.91,.027,.047,0xffdeb6);
  r.print.sign('TOMORO',9.241,y+.255,z+.556,1.264,.201,0,'#f2e3d4','#302721');
  r.print.sign('TOMORO',12.095,y+1.183,z+.465,1.168,.187,0,'#f4ebe2','#29201b');
  machine(r,10.34,z-.157,1.022);
  machine(r,12.349,z-.157,.956);
  for(let a of [9.521,11.314]){
   r.round(a,y+1.334,z,.137,.41,black);
   r.part('dish',a,y+1.703,z,.159,.274,.131,0x55433a);
   r.round(a,y+1.863,z,.178,.056,iron)
  }
  r.round(13.622,M+1.256,z,.044,.251,steel);
  r.part('stone',13.622,M+1.427,z,.633,.338,.057,black,0,-.232);
  r.box(14.135,y+1.196,z+.141,.211,.101,.269,iron);
  display(r,16.084,z);
  r.npcAt('hsbar',13.031,M,-7.516,PI,'walker','Jules','咖啡师','idle');r.npc.at(-1).vendor=true;
  r.action(13.624,M,-5.269,2.173,'点餐 · TOMORO',()=>order(r),-.472,.516);
  // The lit point of sale has its own screen. The food shown is
  // consistent with the in-game tray served to the player.
  r.graphic('tomoro-list',714,204,(g,w,h)=>{
   g.fillStyle='#2d2522';g.fillRect(-2,-2,w+4,h+4);
   for(let [i,drink]of ['ICED BLACK','CITRUS TEA','HOT LATTE'].entries()){
    const x=118+i*237;
    g.fillStyle=i===2?'#c47442':i===1?'#df9d44':'#81472e';g.beginPath();
    g.moveTo(x-52,46);g.lineTo(x-41,139);g.lineTo(x+41,139);g.lineTo(x+52,46);g.fill();
    g.fillStyle='#e7e3d9';g.fillRect(x-55,38,110,16);
    g.textAlign='center';g.font='bold 13px Arial';g.fillText('TOMORO',x,92);
    g.font='bold 19px Arial';g.fillText(drink,x,177)
   }
  },14.621,M+2.125,-9.048,3.915,1.124,0);
  r.box(14.621,M+2.121,-9.129,4.022,1.217,.143,black);
  DeckKitchen.service(r,5.867,M,-8.913,0)
 }
 function mural(r){
  // Original illustration based on the warm orange, indigo and cream
  // colour blocking at the right return of the coffee kiosk.
  r.box(18.756,M+1.578,-6.263,3.192,3.123,.366,white);
  r.hit(18.767,M,-6.272,3.149,3.137,.341);
  r.graphic('tomoro-kiosk',438,415,(g,w,h)=>{
   g.fillStyle='#204466';g.fillRect(-2,-2,w+4,h+4);
   const dot=(x,y,a,c)=>{g.beginPath();g.fillStyle=c;g.arc(x,y,a,0,tau);g.fill()};
   dot(186,149,207,'#cf542e');dot(48,222,134,'#e9a649');
   const leaf=(x,y,t,s,c)=>{
    g.save();g.translate(x,y);g.rotate(t);g.scale(s,s);g.fillStyle=c;
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-81,-52,-50,-114,0,-157);g.bezierCurveTo(8,-84,96,-93,0,0);g.fill();
    g.strokeStyle='#c1c982';g.lineWidth=3.7;g.beginPath();g.moveTo(0,10);g.quadraticCurveTo(6,-81,0,-129);g.stroke();g.restore()
   };
   for(let k=0;k<9;k++)leaf(259+161*Math.cos(k*4),330,k*.424-1.826,.96+.137*(k%3),k%2?'#456646':'#619366');
   g.fillStyle='#e9d3b8';g.fillRect(-6,326,450,101);
   dot(63,348,50,'#ba6236');dot(352,388,31,'#a13e23');
   g.strokeStyle='#ffefdb';g.lineWidth=17;g.beginPath();g.arc(266,205,49,0,tau);g.stroke();
   g.fillStyle='#ffefdb';g.beginPath();g.moveTo(95,161);g.lineTo(259,161);g.lineTo(245,317);g.lineTo(119,317);g.fill();
   g.fillStyle='#762d17';g.beginPath();g.ellipse(177,160,82,22,0,0,tau);g.fill();
   for(let j=0;j<3;j++){
    g.strokeStyle='#f9c391';g.lineWidth=6;g.beginPath();g.moveTo(158+25*j,119);
    g.bezierCurveTo(193+25*j,79,121+25*j,73,166+25*j,31);g.stroke()
   }
   g.textAlign='center';g.font='bold 22px Arial';g.fillStyle='#c14b22';g.fillText('TOMORO',180,246)
  },18.757,M+1.557,-6.066,3.105,3.063,0);
  r.box(21.732,M+.946,-6.991,.991,1.875,.348,berry);
  r.print.sign('TOMORO',21.73,M+1.181,-6.788,.945,.889,0,'#892b36','#fffdf3','COFFEE');
  r.hit(21.761,M,-6.996,.951,1.933,.527);
  for(let a of [7.759,22.564])BizFoyer.plant(r,a,M,-6.783,1.527,0x8b6348)
 }
 function seating(r){
  let j=0;
  for(let [x,z]of [[9.247,-.881],[12.961,-.817],[16.824,-.753],[20.518,-.725],[24.735,-5.791],[24.675,-2.277],[24.715,1.364],[29.016,5.711]]){
   r.part('disc',x,M+.768,z,.677,.055,.573,j%2?0xe6dcc6:0xd2ab82);
   r.round(x,M+.398,z,.052,.753,iron);
   r.part('disc',x,M+.05,z,.312,.058,.312,0x696561);
   r.hit(x,M,z,1.233,.777,1.014);
   for(let k of [1,-1]){
    const guest=j===2&&k>0||j===4&&k<0;
    if(guest){
     BizFoyer.seat(r,x,M,z+k*.766,k>0?0:PI,['hscoffee'+j,j===2?'Ying':'Sam',j===2?'walker':'hiker','咖啡馆常客']);
     EducationCentre.cup(r,x-.273,M+.803,z+k*.224)
    }else{
     const H=r.actions.length;
     HonStudy.chair(r,x,M,z+k*.791,k);
     r.actions.length=H;
     r.action(x,M,z+.997*k,1.472,'入座 · TOMORO',()=>DeckKitchen.sit(r,x,M,z,k),.075,.346)
    }
   }
   j++
  }
  for(let [x,z]of [[7.734,6.0],[13.569,5.984],[19.669,6.039]]){
   r.box(x,M+.006,z,4.944,.021,3.374,0xd4ccbe);
   for(let i=-1;i<=1;i++){
    const a=x+i*1.049;
    r.wood(a,M+.182,z+.859,1.047,.326,.843,0xb39168);
    r.part('fabric',a,M+.442,z+.798,1.04,.219,.776,0x354a64);
    r.part('fabric',a,M+.723,z+1.218,1.035,.867,.182,0x263957,0,.091);
    r.action(a,M,z+.414,1.421,'坐在蓝色沙发上',()=>Venues.sit(r.v(a,M+1.287,z+.749),r.site.angle),.285,.196)
   }
   r.hit(x,M,z+.861,3.152,1.097,1.034);
   r.part('disc',x,M+.398,z-.457,.554,.061,.428,white);
   r.round(x,M+.231,z-.452,.053,.412,iron);
   r.hit(x,M,z-.456,1.056,.674,.863);
   BizFoyer.plant(r,x+2.293,M,z+1.084,1.403,0x7d5648)
  }
 }
 function build(s,r){
  r.fresh();r.cafeName='TOMORO COFFEE';r.crowd=[];r.staticMeals=[];
  r.part('ashFloor',13.92,M-.029,-.181,42.765,.079,18.731,0xad9480);
  r.part('ashFloor',9.374,M-.031,9.808,33.235,.084,.947,0xa79b83);
  HonStudy.lid(r,13.951,-.214,U-.487,42.727,19.131,11,5);
  for(let x of [5.946,14.577,23.371,30.34])for(let z of [-5.876,3.747,9.416]){
   if(x>10&&x<20&&z<3||x>28&&z>8)continue;
   r.wall(x,z,.362,.473,M,3.31,white);
   r.box(x,M+.098,z,.397,.203,.5,0x9b938c)
  }
  counters(s,r);mural(r);seating(r);
  boards(r,4.35,M+2.667,-2.029,-PI/2,3.167,['TOMORO  COFFEE   ↑','HSS   /   LEVEL   2'],['↑   TO   2F    •    LIFT','LINKWAY   /   BIZ1']);
  boards(r,2.22,M+2.697,7.59,PI,3.624,['HSS   /   Level 2','TOMORO COFFEE    →'],['STAIRS     ↑','↓   LIBRARY  /  ↑   BIZ2'])
 }
 return {build,order}
})();
