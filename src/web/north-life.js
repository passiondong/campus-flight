'use strict';
const NorthLife=(()=>{
 const {white,ivory,steel,walnut,oak,teal,clay,coal,navy,silver,linen,grey}=CollegeSouth;
 const {couch,coffee,lamp,plant,books,volume,schoolArt}=CollegeRooms;
 const {table,seat,shelf,island,board,bean,terminals}=AcaciaWorkshop;
 const {snacks,weightRoom,music,games}=NorthThemes;
 function kitchenette(r,y,d){
  const z=-d+.562;
  r.wood(2.231,y+1.795,z,12.667,3.608,.094,0xb08c68);
  r.wood(1.661,y+.447,z+.381,11.231,.91,.729,0x7c533e);
  r.box(1.652,y+.932,z+.398,11.269,.08,.839,ivory);
  r.hit(1.643,y,z+.402,11.254,.959,.876);
  for(let j=0;j<13;j++){
   const x=-3.475+j*.861;
   r.wood(x,y+.467,z+.753,.824,.743,.047,0xb67b56);
   r.box(x,y+.711,z+.806,.261,.043,.049,silver);
   if(j<8)r.box(x,y+2.127,z+.244,.819,.862,.452,j%2?0xf3ecda:ivory)
  }
  for(let n=0;n<2;n++){
   const x=4.603+n*1.719;
   r.box(x,y+1.296,z+.392,1.119,.603,.554,grey);
   r.box(x,y+1.297,z+.691,.808,.529,.052,0x262728);
   r.box(x+.461,y+1.33,z+.713,.063,.211,.055,ivory)
  }
  for(let n=0;n<2;n++){
   const x=-2.044+n*3.303;
   r.box(x,y+.976,z+.446,1.224,.026,.612,steel);
   r.box(x,y+1.012,z+.462,1.089,.053,.518,0x426170);
   r.part('rod',x,y+1.221,z+.149,.023,.507,.023,0xc6c9bf);
   r.box(x,y+1.454,z+.316,.044,.052,.345,0xc6c9bf)
  }
  for(let x of [-1.31,5.003]){
   table(r,x,y,-5.266,3.319,1.223,0xebe1cd);
   for(let j of [-1,1]){
    r.part('dish',x+j*.681,y+.874,-5.379,.198,.159,.207,j>0?0xd29b55:0xa6c9be);
    r.wood(x+.634*j,y+.793,-4.886,.598,.04,.334,oak);
    r.part('soft',x+.723*j,y+.923,-4.912,.105,.1,.107,j>0?0xce552b:0xc5ce65)
   }
  }
  r.print.sign('THE WORKSHOP',1.197,y+2.961,z+.065,4.941,.713,0,'#c5a07a','#322a22','B A K I N G    /    C O O K I N G')
 }
 function oasis(r,y,d){
  const z=-d+.598;
  r.box(2.251,y+1.836,z,12.374,3.593,.065,0xe8bdbd);
  r.box(-4.029,y+1.835,-5.883,.064,3.598,6.669,0xf1cacf);
  r.box(2.53,y+1.557,z+.077,3.649,3.139,.153,0x776454);
  for(let j=0;j<4;j++)r.box(2.52,y+.281+j*.611,z+.429,3.623,.049,.639,ivory);
  r.graphic('oasis-lights',482,112,(c,w,h)=>{
   c.fillStyle='#63594e';c.fillRect(0,0,w,h);c.fillStyle='#d4b783';c.font='900 99px Georgia';c.textAlign='center';c.fillText('OASIS',w/2,92,446);
   const {e:x,f:y}=c.getTransform(),mask=c.getImageData(x,y,w,h).data;
   c.shadowColor='#ffe089';c.shadowBlur=9;c.fillStyle='#fff9d9';
   for(let i=6;i<w;i+=8)for(let j=4;j<h;j+=8){
    if(mask[(w*j+i)*4]<166)continue;
    c.beginPath();c.arc(i,j,2.597,0,6.284);c.fill()
   }
  },2.536,y+2.592,z+.209,3.137,.736);
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   if((j+k)%3===0)continue;
   const x=1.052+k*.87,h=y+.414+j*.612;
   if(k%2)r.part('soft',x,h,z+.493,.136,.146,.157,k===1?0xcda967:0xf2e7de);
   else books(r,x,h-.094,z+.472,.542,7)
  }
  for(let u of [-2.898,-.137,4.924,7.204])plant(r,u,y,z+.74,u>0?1.872:2.17);
  r.part('fabric',3.546,y+.01,-5.576,6.996,.021,3.863,0xd7ba96);
  bean(r,1.353,y,-5.983,-1.974,0xe37532);bean(r,4.341,y,-4.682,.268,0xe8bb6e);
  bean(r,6.328,y,-6.131,2.23,0x8a9386);
  coffee(r,3.725,y,-5.985,1.038,.706);volume(r,3.631,y+.436,-5.891,0x9a503a,.317);
  couch(r,-2.868,y,-5.917,PI/2,1,0x654838,0xd2b0a1,'在休息椅上放松一下',1.079);
  lamp(r,-2.83,y,-4.176);
  r.box(-2.461,y+.334,-5.92,.714,.371,.839,0x433831);
  r.part('frCushion',-3.168,y+1.088,-5.895,.347,.849,.983,0x56433a,0,0,.103)
 }
 function mail(r,y,d){
  const z=-d+.731;
  r.box(2.248,y+1.753,z,12.521,3.582,.139,0x917357);
  r.print.sign('M A I L   R O O M',2.38,y+2.82,z+.084,5.849,.743,0,'#856648','#ffefd5','C A P T');
  for(let j=0;j<3;j++){
   const x=-1.674+j*3.891;
   r.wall(x,z+.311,3.777,.438,y,2.272,0x535a57);
   for(let i=0;i<9;i++)for(let k=0;k<7;k++){
    const u=x+.398*(i-4),h=y+.326+k*.27;
    r.box(u,h,z+.573,.379,.247,.083,k%2?silver:0x9ba8a6);
    r.box(u,h+.053,z+.621,.237,.019,.029,coal);
    r.box(u+.116,h-.043,z+.621,.071,.058,.023,ivory)
   }
  }
  table(r,-1.977,y,-4.091,3.406,.981);
  for(let i=-1;i<=1;i++)r.box(-1.951+i*.76,y+.876,-4.052,.451,.194,.316,i?0xc49a67:0xb28350);
  board(r,5.584,y,-2.797,4.923,'CAPT','H O U S I N G');
  r.hit(5.591,y,-2.681,4.979,2.971,.284)
 }
 function lounge(r,y,d,rc){
  const z=-d+.719,b=rc?0x704738:0x604333;
  r.wood(-16.354,y+1.809,z,16.907,3.588,.173,rc?0x976c4d:0xb09678);
  for(let j=0;j<19;j++)r.wood(-24.18+j*.893,y+1.791,z+.102,.019,3.534,.049,0x5e4836);
  const u=-19.677;
  r.box(u,y+1.862,z+.153,2.917,1.733,.128,0x242529);
  schoolArt(r,rc?'COLO     /     RC4':'THE FLYING SEED',u,y+1.865,z+.222,2.763,1.599,0,true);
  r.wall(u,z+.393,4.593,.568,y,.761,walnut,'wood');
  r.part('fabric',u,y+.008,-5.744,5.87,.024,4.317,rc?0xaa7153:0xdbbf8a);
  for(let j of [-1,1]){
   couch(r,u+j*2.486,y,-5.624,-j*PI/2,3,b,0xd8b99b,'在书院客厅坐下');
   plant(r,u+3.456*j,y,z+1.063,j>0?1.843:1.576)
  }
  couch(r,u,y,-3.234,0,4,b,rc?0xe0d0b2:0xb45a50,'看看书院晚间节目');
  coffee(r,u,y,-5.317,1.971,1.068);volume(r,u+.144,y+.437,-5.542,0x324954);
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
   r.box(u+3.61-i*7.22,y+1.329+.146*j,z+.178,1.668,.036,.077,ivory)
  }
  if(rc){
   // Timber cove with a lit inner reveal above the seating group.
   const Z=-5.694;
   r.part('lamp',u,y+3.447,Z,6.781,.061,4.651,0xffedc0);
   r.part('soffit',u,y+3.389,Z,6.432,.077,4.301,0xeee4cf);
   for(let i of [-1,1]){
    r.wood(u,y+3.429,Z+i*2.476,7.407,.212,.297,0x704939);
    r.wood(u+i*3.552,y+3.429,Z,.32,.213,4.741,0x704939)
   }
   const xx=-24.916;
   r.wood(xx,y+1.78,Z,.128,3.547,6.557,0x9f7351);
   r.box(xx+.117,y+1.893,Z,.116,1.689,4.987,0x593a2c);
   for(let k=0;k<15;k++)for(let j=0;j<5;j++){
    const a=Z+.312*(k-7),h=y+1.894+.311*(j-2);
    r.box(xx+.204,h,a,.061,.294,.292,0xf2e9d8);
    r.box(xx+.251,h+.016,a,.043,.209,.262,[0x784e42,0x63818c,0xa35e47,0xd3a768,0x8b8058][(k*2+j*3+(k*j)%3)%5])
   }
   snacks(r,-9.97,y,z+.147);
   NorthPool.table(r,-11.163,y,-5.332,false,'RC4   /   COLO');
   r.box(-13.983,y+1.421,z+.28,.877,2.783,.401,0x25262c);
   for(let k of [0,1])r.part('disc',-13.985,y+.899+k*1.103,z+.49,.294,.049,.288,0x1a191a,0,PI*.5);
   TembusuStudio.stand(r,-15.341,y,-6.742,2.393);
   r.print.sign('C O L O',-11.443,y+2.878,z+.138,4.331,.772,0,'#946d51','#fff0d3','COMMON LOUNGE')
  }else{
   terminals(r,-12.423,y,-7.123,4.151,2);
   r.box(-9.059,y+.635,-7.228,1.051,1.273,.922,0xd4d4d2);
   r.box(-9.051,y+1.277,-7.228,1.094,.092,.947,0x454d51);
   r.hit(-9.048,y,-7.218,1.053,1.342,.918);
   for(let k=0;k<4;k++)r.box(-9.079,y+.252+k*.208,-6.751,.537,.054,.038,steel);
   r.print.sign('PRINT   /   COPY',-11.551,y+2.557,z+.14,3.974,.711,0,'#9c805e','#fff7de','THE FLYING SEED');
   bean(r,-9.198,y,-3.787,.736,0x477771)
  }
 }
 function study(r,y,d,rc){
  const z=d-.61;
  for(let x of [-21.569,-15.76,-10.608]){
   island(r,x,y,5.614,x===-21.569?(rc?'Maxine':'Owen'):null,3.376);
   r.lamp(x,y+3.432,5.603,2.936,.081,.178,0xfff3d5)
  }
  shelf(r,-20.819,y,2.652,5,5.097);
  shelf(r,-10.302,y,2.657,4,3.193);
  for(let u of [-23.816,-17.884,-13.164,-9.216])plant(r,u,y,z-.554,1.43);
  r.print.sign(rc?'STUDY':'READING ROOM',-20.844,y+2.526,2.419,4.729,.796,0,'#4c4242','#fff1da','QUIET   SPACE')
 }
 function bakes(r,y,d){
  // Themed Room 4. Cooking counters and a central preparation island.
  const z=d-1.088;
  r.wall(2.21,z-.029,12.128,.841,y,.897,0xa98a6f,'wood');
  r.box(2.205,y+.893,z-.034,12.186,.099,.901,ivory);
  for(let k=0;k<12;k++){
   let u=-3.346+1.009*k;
   r.wood(u,y+.433,z-.493,.982,.846,.066,0xbe9672);
   r.box(u,y+.694,z-.539,.287,.037,.039,steel);
   if(k>3)r.wood(u,y+2.377,z+.193,.992,.991,.549,k%2?linen:ivory)
  }
  for(let u of [-2.911,-1.327]){
   r.box(u,y+1.681,z-.164,1.457,1.481,.628,0xb7b7ae);
   for(let j of [0,1]){
    r.box(u,y+1.36+j*.677,z-.489,1.286,.626,.071,0x2a343a);
    r.box(u,y+1.576+j*.677,z-.532,.994,.054,.108,silver);
    r.box(u,y+1.259+j*.677,z-.539,.778,.113,.017,0x9b5941)
   }
  }
  for(let u of [4.427,5.156,6.194,6.932]){
   r.part('disc',u,y+.952,z-.134,.298,.027,.287,0x413633);
   r.part('disc',u,y+.961,z-.134,.18,.03,.174,steel)
  }
  for(let u of [-1.694,4.726]){
   table(r,u,y,5.683,3.656,1.538,ivory);
   for(let j of [-1,1]){
    const x=u+.924*j;
    r.part('dish',x,y+.892,5.933,.174,.173,.163,j>0?0xd5a17c:0xaac1bc);
    r.wood(x,y+.823,5.386,.751,.091,.42,oak);
    for(let k=-1;k<=1;k++)r.part('soft',x+k*.186,y+.922,5.367,.086,.059,.089,0xcb8842)
   }
  }
  r.print.sign('TR4    /    BAKING',-2.019,y+2.894,z+.219,3.748,.649,PI,'#5d483f','#ffdf97','WORKSHOP')
 }
 function small(r,y,d,rc,seminar){
  const z=d-.691;
  if(seminar){
   r.box(2.261,y+1.857,z-.046,7.236,1.776,.119,steel);
   r.box(2.261,y+1.857,z-.121,7.147,1.691,.076,0xe7ebe5);
   for(let k=0;k<2;k++)for(let i=0;i<2;i++){
    const x=-.717+5.819*i,v=3.693+k*2.327;
    table(r,x,y,v,3.728,.877,linen);
    for(let j=-1;j<=1;j++)seat(r,x+1.174*j,y,v-.678,-1,'在研讨室入座',k===0&&j===0)
   }
   r.print.sign('SEMINAR ROOM',2.222,y+2.983,z-.068,4.573,.47,PI,'#283745','#fcf0d4');
   return
  }
  if(rc){
   terminals(r,-1.323,y,5.843,3.579,3);
   terminals(r,4.817,y,5.821,3.597,3)
  }else{
   bean(r,4.133,y,5.181,-2.287,0xda9443);bean(r,6.22,y,6.897,1.566,0x366462);
   coffee(r,4.613,y,6.543);
   island(r,-1.14,y,6.289,null,2.868)
  }
  for(let x of [-3.445,7.644])plant(r,x,y,z-.441,1.618)
 }
 function decorate(r,p){
  const {d,isRC:rc}=p,y=p.y+.034,b=y-CollegeNorth.lower;
  music(r,b,rc,d);games(r,b,rc,d);
  if(rc)weightRoom(r,b,d);else kitchenette(r,b,d);
  if(rc)bakes(r,b,d);else small(r,b,d,rc,true);
  if(rc)oasis(r,y,d);else mail(r,y,d);
  lounge(r,y,d,rc);study(r,y,d,rc);small(r,y,d,rc,false)
 }
 return {decorate,snacks}
})();
