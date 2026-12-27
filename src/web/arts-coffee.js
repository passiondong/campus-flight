'use strict';
// Low-poly furniture in the CLB-side bay of AS8. All signs and small
// props are drawn locally. Dishes and the café interaction are fictional.
const ArtsCoffee=(()=>{
 const {glazing,cup,laptop}=EducationCentre;
 const L=.186,B=6.626,C=10.719,t=PI/2,wall=-20.491;
 const amber=0xdf9942,steel=0x6b7376,teak=0x975427,oak=0xd7aa74,wood=0xbd8449,
   cream=0xf3f0e8,sage=0xa3b194,ink=0x292826,navy=0x303b41;
 function leaf(r,x,y,z,w=.261,scale=1){
  r.part('pots',x,y+scale*.289,z,w,scale*.578,w,0xd6cbb8);
  r.round(x,y+.578*scale,z,w*.967,.047,0x583c28);
  for(let i=0;i<16;i++){
   const angle=i*2.398,p=(.155+.398*r.rand())*scale,h=(.697+r.rand()*.695)*scale;
   const u=x+p*Math.cos(angle),v=z-p*Math.sin(angle);
   r.beam([x,y+scale*.434,z],[u,y+h,v],.013,0x6c8155);
   r.part('leaves',u,y+h,v,.129*scale,.328*scale,.04*scale,[0x426842,0x758c4c,0x467447,0x527a34][i%4],angle,.064,.4+r.rand())
  }
  r.hit(x,y,z,w*1.77,.529*scale,w*1.746);
  r.shade(x,y,z,w*1.886,w*1.891,.667,.373)
 }
 function front(r){
  r.print.cutLetters=true;
  const z=-10.974,h=B-.424;
  r.floor(-27.188,-9.958,13.449,10.759,L+.032,.159,wood,'wood');
  const edge=[[-33.77,-4.55],[-22.419,-4.55]];
  for(let i=1;i<=9;i++){
   let a=t*i/9;
   edge.push([-22.419+1.928*Math.sin(a),-6.478+1.928*Math.cos(a)])
  }
  edge.push([wall,z+1.937]);
  glazing(r,edge,L,h,1.811,0x695a4e,null,false);
  glazing(r,[[wall,z-1.937],[wall,-16.943]],L,h,1.411,0x695a4e,null,false);
  r.sideDoor(wall,L,z,2.312,2.521,1,'The Coffee Roaster','AS8   /   01-02');
  glazing(r,[[wall,z+1.961],[wall,z-1.948]],L+3.498,h,2.012,0x6a5749,null,false);
  r.box(wall,L+3.539,-11.631,.13,.133,10.637,0x836553);
  for(let i=1;i<edge.length;i++){
   const p=edge[i-1],q=edge[i];
   EducationCentre.line(r,p,q,L+.106,.21,.178,0x5a4f49);
   EducationCentre.line(r,p,q,L+3.548,.121,.119,0x5a4f49)
  }
  for(let x of [-21.146,-28.471])r.round(x,3.266,-5.546,.281,6.151,0xc6b9a9);
  const paint=(g,w,h)=>{
   const a=w*.5;g.fillStyle='#17191d';
   g.beginPath();g.arc(a,a,a-1,0,tau);g.fill();
   g.textAlign='left';g.font='italic 46px Georgia';g.fillStyle='#f0ce8c';g.fillText('the',68,114);
   g.fillStyle='#fffaf0';g.font='italic bold 89px Georgia';g.fillText('coffee',48,193,w-84);
   g.font='italic 71px Georgia';g.fillText('roaster',74,256,w-106);
   g.fillStyle='#edaf4b';g.font='bold 20px Arial';g.fillText('•    E S T.   2 0 1 4    •',99,299,w-177)
  };
  // The cafe in the CHS panorama has two walls of tall windows with
  // foliage right up against the glass. The planter is outside the sill.
  const edgeX=-28.167;
  glazing(r,[[edgeX,-15.219],[-22.345,-15.219],[-22.345,-16.929]],L,h,1.481,0x514f48,null,false);
  for(let y of [L+.238,L+3.552])r.box(-25.271,y,-15.198,5.903,.087,.089,0x493c32);
  r.box(-25.294,L+.262,-16.397,5.814,.522,1.512,0xb7b5a0);
  const hedge=courtNursery(r.s);
  for(let j=0;j<18;j++){
   let u=-27.946+j*.315;
   hedge.shrub(u,L+.633,-16.657,.322,.327,.401,j%3===0?0x658139:0x476834,j*1.117)
  }
  for(let j=0;j<4;j++){
   const x=-27.773+j*1.597,z=-16.682,h=4.288+.873*Math.cos(j*1.978),bend=.619*Math.cos(j*2.369);
   r.beam([x,L+.317,z],[x+bend,L+h*.698,z-.423],.083,0x765439);
   for(let a=0;a<13;a++){
    const i=a*2.657+j*5.398;
    const top=L+h*(.658+.025*a),w=.497+.445*Math.sin(a*.621);
    const u=x+bend+Math.sin(i)*w,v=z-.365+Math.cos(i)*.443;
    r.beam([x+bend,L+h*.694,z-.423],[u,top,v],.037,0x735f3b);
    hedge.shrub(u,top+.06,v,.756,.514,.553,[0x59802d,0x799342,0x40683c,0x61793e][a%4],i)
   }
  }
  hedge.bind(117);
  r.round(-27.946,L+3.028,-14.752,.316,6.193,0xe8e6dd);
  // Linear pendants break the grid, and reflect in the glass shopfront.
  for(let [u,v,y,a] of [[-23.929,-11.568,4.395,.561],[-27.437,-10.32,4.669,-.672],[-28.787,-7.443,4.386,.738],[-24.895,-8.358,4.331,-.513]]){
   for(let i of [-1,1])r.round(u+i*.535*Math.cos(a),(y+6.106)*.5,v-i*.535*Math.sin(a),.008,6.106-y,steel);
   r.box(u,y,v,1.666,.084,.113,0xccc8c5,a);
   r.part('lamp',u,y-.064,v,1.615,.066,.096,0xffeedb,a)
  }
  const border=0x28373a;
  r.box(-29.17,L+.528,-12.941,.081,1.002,.68,border,-.104);
  r.part('wood',-29.032,L+.497,-12.943,.676,1.01,.065,0x66432c,t-.104,-.147);
  r.graphic('as-board',256,380,(c,w,h)=>{
   c.fillStyle='#164237';c.fillRect(0,0,w,h);c.fillStyle='#ffeedb';c.font='italic 37px Georgia';c.textAlign='center';c.fillText('Cold brew',w*.5,61);
   c.fillStyle='#f8ac67';c.fillRect(45,84,w-90,3);
   c.fillStyle='#d28a5e';c.fillRect(74,151,110,126);
   c.fillStyle='#ffc883';c.fillRect(76,152,103,35);
   c.fillStyle='#e5e7cd';c.fillRect(72,133,114,18);c.fillRect(151,111,8,32);
   c.font='bold 19px Arial';c.fillText('AT   THE   BAR',128,323)
  },-28.918,L+.551,-12.939,.643,.964,t-.104);
  // Round hanging sign behind the curved corner glazing.
  r.graphic('as-brew',372,372,paint,-20.296,L+2.863,-6.094,1.664,1.664,t-.102);
  for(let i of [-1,1])r.round(-20.518,L+4.777,-6.067+i*.413,.02,2.68,ink);
  r.graphic('as-brew',372,372,paint,-30.98,L+2.355,-12.665,.865,.865,t);
  leaf(r,-20.039,L,-8.321,.212,.911);
  leaf(r,-21.268,L,-15.89,.284,1.325)
 }
 function counter(r){
  // Front rail, refrigerated cake case, slatted returns and espresso bar.
  const dark=0x353431,k=-30.343,y=L+.038,z=-10.442;
  r.hit(k,y,z,1.11,1.224,7.941);
  r.wood(k,y+.477,z,1.062,.955,7.942,teak);
  r.box(k,y+.082,z,1.089,.164,7.966,0x493425);
  r.box(k,y+1.011,z,1.204,.12,8.055,0xede8df);
  r.shade(k,y,z,1.2,8.273,.89,.644);
  for(let i=0;i<67;i++)r.wood(k+.542,y+.579,z-3.94+.119*i,.042,.78,.063,0xb97642);
  r.lit(k+.572,y+.952,z,.036,7.832,0xffe8be);
  r.box(-33.38,y+.473,-10.81,.628,.916,8.752,dark);
  r.box(-33.363,y+.954,-10.799,.748,.073,8.821,cream);
  for(let i=0;i<45;i++){
   const u=-14.367+i*.174,h=.061+.024*(i%4);
   for(let j=0;j<3;j++)r.round(-33.293,y+1.004+j*h+.05,u,.069,h,cream)
  }
  // Four printed leaves with individual track luminaires.
  r.box(-32.036,y+2.416,-9.608,.217,3.994,6.794,0xdbd3c6);
  for(let [i,[name,rows]]of [
   ['FILTER',['House brew','Cold brew','Single origin','Iced black']],
   ['ESPRESSO',['Double shot','Black','White','Piccolo']],
   ['LATTES',['Matcha','Caramel','Hazelnut','Oat milk']],
   ['TEA',['Jasmine','Oolong','Earl Grey','Iced lemon']]
  ].entries()){
   const v=-11.679+i*1.333;
   r.box(-31.858,y+2.644,v,.108,1.624,1.207,dark);
   r.graphic('as-menu'+i,194,270,(c,W,H)=>{
    c.fillStyle='#efdec0';c.fillRect(-2,-2,W+5,H+5);
    c.textAlign='center';c.fillStyle='#604533';c.font='italic 20px Georgia';c.fillText('AS8',W/2,34);
    c.fillStyle='#2e251f';c.font='bold 25px Arial';c.fillText(name,W/2,87,W-16);
    c.fillRect(21,103,W-42,2);
    c.font='19px Georgia';for(let j=0;j<4;j++)c.fillText(rows[j],W*.5,136+29*j,W-15)
   },-31.801,y+2.647,v,1.151,1.565,t);
   r.beam([-31.644,y+3.87,v],[-31.253,y+3.87,v],.05,dark);
   r.box(-31.235,y+3.775,v,.137,.202,.158,dark);
   r.lit(-31.237,y+3.668,v,.131,.115,0xffdd96)
  }
  r.box(-31.635,y+3.96,-10.1,.089,.08,6.927,dark);
  for(let z of [-7.377,-12.713])r.round(-31.637,y+4.858,z,.026,1.826,dark);
  // Grinder hoppers, machine, stacked paper cups, milk jugs and a tray.
  r.box(k,y+1.244,-8.151,.653,.338,1.234,0x455054);
  r.box(k+.058,y+1.448,-8.181,.707,.078,1.343,0xe1e0d7);
  r.box(k+.364,y+1.321,-8.161,.084,.087,1.204,0x975629);
  for(let j=0;j<7;j++)r.round(k,y+1.538,-8.632+.156*j,.064,.107,cream);
  for(let v of [-7.126,-9.143]){
   r.box(k,y+1.199,v,.359,.248,.324,dark);
   r.part('pots',k,y+1.434,v,.141,.224,.14,0x66442e);
   r.round(k,y+1.558,v,.147,.028,ink)
  }
  for(let i=0;i<3;i++){
   let v=-10.196+.182*i;
   r.part('pots',k,y+1.254,v,.073,.384,.073,0xeee2d6);
   for(let j=0;j<7;j++)r.round(k,y+1.27+.028*j,v,.075,.014,0xab9377)
  }
  const Z=-11.854;
  r.box(k+.145,y+1.18,Z,.821,.209,2.332,ink);
  r.part('glass',k+.533,y+1.555,Z,.063,.719,2.231,0xb3e2ec);
  r.box(k+.174,y+1.936,Z,.871,.068,2.349,ink);
  for(let d of [-1,1])r.box(k+.134,y+1.583,Z+1.132*d,.846,.737,.073,ink);
  for(let j of [0,1]){
   const h=y+1.279+j*.293;
   r.box(k+.191,h,Z,.731,.036,2.182,0x8e9795);
   r.lit(k+.417,h+.258,Z,.048,2.153,0xffecd1);
   for(let i=0;i<6;i++){
    let v=Z-.878+.347*i;
    r.round(k+.224,h+.043,v,.147,.034,cream);
    r.part('bead',k+.242,h+.114,v,.108,.062,.138,[0xe39c43,0x874e2e,0xcb7e45,0xd9b467][(i+3*j)%4]);
    if(i%2)r.box(k+.265,h+.152,v,.128,.036,.116,0xf4e1bc)
   }
  }
  // The register, reader and a small pickup shelf.
  r.box(k,y+1.164,-13.674,.339,.186,.087,dark,t);
  r.part('stone',k+.068,y+1.273,-13.675,.443,.292,.055,ink,t,-.19);
  r.part('lamp',k+.103,y+1.28,-13.676,.382,.231,.024,0x99b1a9,t,-.19);
  r.box(k+.191,y+1.102,-13.302,.178,.076,.127,ink);
  for(let v of [-9.721,-9.523,-9.325])cup(r,k+.279,y+1.065,v,true);
  r.npcAt('as8brewer',k-.943,y,-10.354,t,'walker','Kai','咖啡师');
  r.npcAt('as8wait',k+1.339,y,-13.776,-t,'hiker','June','刚下课的同学','look_around')
 }
 function table(r,x,y,z,n,id=null,ply=true){
  const stone=ply?cream:oak;
  const radius=n===3?.638:.503;
  r.round(x,y+.74,z,radius,.058,stone);
  r.round(x,y+.41,z,.074,.647,steel);
  r.round(x,y+.067,z,.321,.078,steel);
  r.hit(x,y,z,radius*1.73,.766,radius*1.73);
  r.shade(x,y,z,radius*1.486,radius*1.46,.692,.613);
  const chairs=n===2?[0,PI]:[0,2.103,-2.147];
  const offset=n===3?.879:.787;
  for(let [j,a]of chairs.entries()){
   const u=x-offset*Math.sin(a),v=z+offset*Math.cos(a);
   r.chair(u,v,a,ply?0xd7b27d:0x61716a);
   r.hit(u,y,v,.47,.843,.466);
   for(let k of [-1,1])r.part('wood',u+k*.199*Math.cos(a)-.221*Math.sin(a),y+.706,v+.221*Math.cos(a)+k*.199*Math.sin(a),.113,.24,.032,ply?0xe9c78a:0x61756e,-a,.192,.231*k);
   if(id&&j===0){
    r.npcAt('as8guest'+id,u,y,v,a,id==='Mia'?'hiker':'walker',id,ply?'在咖啡馆复习':'在休息区读书','reading');
    Object.assign(r.npc.at(-1),{seated:true,desk:ply?'laptop':'book',deskTop:.774,bookZ:.541,shadowHeight:.024});
    if(ply)laptop(r,x,y+.777,z+.281);
    else KentReading.openBook(r,x,y+.777,z+.261,1)
   }else{
    r.action(u,y,v,1.317,ply?'坐下喝咖啡':'坐下看书',()=>Venues.sit(r.v(u,y+1.266,v),r.site.angle+a),.118,.217)
   }
  }
  cup(r,x+.193,y+.771,z-.203,true);
  r.wood(x-.091,y+.818,z-.156,.131,.118,.038,0xb08a52);
  r.box(x-.092,y+.883,z-.161,.092,.102,.022,cream)
 }
 function lounge(r){
  const z=6.53,h=L+3.592;
  r.floor(-25.949,3.961,10.817,16.409,L+.037,.16,0xc39966,'wood');
  r.wall(-25.916,12.036,10.872,.156,L,3.539,cream);
  r.panel(-25.964,3.807,10.917,16.768,h,.174,cream,'soffit');
  r.wall(-25.942,-4.231,10.853,.131,L,3.516,cream);
  r.sideDoor(wall,L,z,2.164,2.393,1,'PitStop','FASS');
  for(let [a,b]of [[-4.23,z-1.803],[z+1.829,12.11]])glazing(r,[[wall,a],[wall,b]],L,h,1.591,0xd8d7c9,null,false);
  r.graphic('as-stop',548,253,(g,w,h)=>{
   g.textAlign='center';g.fillStyle='#a32632';g.font='italic bold 153px Georgia';g.fillText('PitStop',w*.5,h*.597,w-41);
   g.fillStyle='#7a212b';g.font='bold 52px Arial';g.fillText('@ F A S S',w*.5,h*.921)
  },wall+.049,L+1.674,.147,5.364,2.418,t);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
   const x=-22.169-3.245*j,z=-2.243+3.034*i;
   r.round(x,h-.036,z,.128,.047,steel);
   r.lit(x,h-.067,z,.166,.166)
  }
  for(let j=0;j<3;j++){
   const a=[0,t,PI][j],x=[-24.04,-30.39,-24.032][j],z=[2.514,-.26,-2.705][j];
   const c=Math.cos(a),s=Math.sin(a),y=L+.042;
   const box=(u,h,v,w,d,H,tone)=>r.box(x+u*c-v*s,y+h,z+v*c+u*s,w,d,H,tone,-a);
   box(0,.36,0,4.145,.451,1.113,0x686f76);
   box(0,.741,.391,4.156,.686,.299,0x6c737c);
   r.hit(x,y,z,4.143,.91,1.108,false,a);
   for(let d of [-1,1])box(d*1.942,.56,0,.277,.654,1.131,0x848c97);
   for(let i of [-1,0,1]){
    let u=i*1.177;
    box(u,.454,-.073,1.15,.158,.835,0x9c9e9c);
    box(u,.882,.299,1.145,.448,.14,0x979e9e);
    if(i)r.part('stone',x+1.387*i*c-.083*s,y+.827,z+.083*c+1.387*i*s,.581,.498,.188,i<0?sage:amber,-a,.272,.274*i);
    r.action(x+u*c,y,z+u*s,1.567,'在 PitStop 歇一会儿',()=>Venues.sit(r.v(x+u*c+.079*s,y+1.319,z+u*s-.079*c),r.site.angle+a,true),.192,.23)
   }
   r.shade(x,y,z,j===1?1.031:4.1,j===1?4.1:1.031,.77,.538)
  }
  for(let x of [-23.468,-27.041]){
   r.round(x,L+.484,-.058,.68,.071,oak);
   r.round(x,L+.265,-.058,.416,.417,0x474947);
   r.hit(x,L,-.058,1.168,.525,1.164);
   for(let i=0;i<4;i++)r.box(x,L+.54+i*.059,-.027,.411,.056,.341,[0xc64830,cream,navy,0xe1b539][i],-.129*i)
  }
  table(r,-26.899,L+.047,8.306,3,'Grace',false);
  leaf(r,-30.428,L+.033,6.418,.351,1.418);
  for(let [x,z] of [[-21.163,-2.83],[-23.66,11.062],[-30.527,11.189],[-30.556,-3.275]])leaf(r,x,L+.044,z);
  // Board games in low open cubes.
  for(let j=0;j<3;j++){
   const y=L+.133+.505*j;
   r.wood(-25.583,y,11.678,7.164,.074,.486,teak);
   for(let i=0;i<10;i++){
    const x=-29.09+i*.786;
    r.wood(x,y+.212,11.678,.031,.527,.477,teak);
    if(i===9)continue;
    for(let k=0;k<3;k++){
     const a=[cream,navy,0xa8332f,amber,0x599563,0xedbcab][(i+k*3+j)%6];
     if((j+4*i)%5===0)continue;
     r.box(x+.382,y+.099+.119*k,11.662,.488+r.rand()*.162,.111,.377,a);
     r.box(x+.384,y+.111+.119*k,11.464,.289,.042,.026,cream)
    }
   }
  }
  r.wood(-25.584,L+1.647,11.678,7.191,.069,.492,oak);
  r.hit(-25.584,L,11.568,7.14,1.659,.629)
 }
 // CHS panorama, AS8 second position. The broad flight has deep
 // sitting tiers, a narrower flight of steps and dark sockets at the feet.
 function terrace(r,L,h,guard){
  const x=-16.826,X=-12.573,m=x+2.17,A=-5.883,B=-.719,w=X-x,c=(x+X)*.5;
  const ivory=0xd3cbbd,grey=0x9b9c99;
  EducationCentre.steps(r,(m+X)*.5,A,(m+X)*.5,B,L,h,X-m,10,false,ivory);
  EducationCentre.steps(r,(x+m)*.5,A,(x+m)*.5,B,L,h,m-x,5,false,0xc6baa5);
  for(let i=0;i<5;i++){
   const z=lerp(A,B,(i+.001)/5),y=lerp(L,h,(i+1)/5);
   r.box(x+1.085,y-.182,z+.027,2.152,.365,.071,grey);
   r.box(x+1.077,y-.011,z-.002,2.163,.044,.056,0x68645b);
   r.box(x+.447,y-.203,z-.018,.237,.098,.033,0x2c3034);
   for(let j of [0,1])r.box(x+.406+j*.08,y-.204,z-.039,.041,.027,.013,0x989791);
   for(let j of [-1,1])r.box(m-.871+j*.185,y+.014,z+.417,.014,.021,.718,edgeTint);
   if(i===2){
    r.npcAt('as8steps',x+.866,y,z+.226,.197,'walker','Cathy','坐在阶梯上的同学','reading');
    Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.68,bookZ:.361,shadowHeight:.019})
   }else if(i===1||i===4){
    r.action(x+1.196,y,z+.187,1.119,'坐在宽台阶上',()=>Venues.sit(r.v(x+1.196,y+.865,z+.192),r.site.angle,true),.156,.172)
   }
  }
  for(let u of [x+.069,X-.069]){
   guard(r,u,A,u,B,L,h,true,.139);
   r.beam([u,L+1.125,A],[u,h+1.125,B],.087,0x684b33);
   for(let i=0;i<10;i++){
    const z=lerp(A,B,(i+.5)/10),v=lerp(L,h,(i+1)/10);
    r.box(u,(L+v)*.5,z,.157,v-L+.146,(B-A)/10+.018,0xe5e5dd)
   }
  }
  const stop=10.469;
  r.floor(c,(B+stop)*.5,w,stop-B+.022,h,.381,ivory,'tile');
  r.box(c,.816,(B+stop)*.5,w-.07,1.534,stop-B,0xd5d3c8);
  r.hit(c,L,(B+stop)*.5,w-.147,1.271,stop-B);
  guard(r,x+.028,B,x+.028,stop,h);
  guard(r,x+.027,stop,X+.07,stop,h);
  for(let u of [x+.091,X-.087])r.box(u,h-.148,(B+stop)*.5,.168,.302,stop-B,0xaaa494);
  const a=-19.805,z=-3.936;
  r.box(a,L+3.127,z,.994,6.21,1.137,0x24272b);
  r.hit(a,L,z,.993,6.21,1.117);
  for(let j=0;j<8;j++)r.box(a+.511,L+3.137,z-.493+.14*j,.072,6.203,.059,0x404144);
  for(let j=0;j<5;j++)r.lit(-15.046+j*.593,6.123,-6.799,.143,.142);
  r.wood(c,4.176,10.483,w,4.193,.14,0x9d795b);
  for(let i=0;i<25;i++)r.wood(x+.131+i*.168,4.091,10.408,.053,4.205,.076,0x836749);
  r.buttonSign('AS8','↑    L2    /    COMPUTER ROOM',c,4.331,10.321,2.523,.707,PI)
 }
 const edgeTint=0xb8ab95;
 function build(r){
  r.deck=L+.034;
  front(r);
  counter(r);
  table(r,-23.671,r.deck,-7.178,3,'Mia');
  table(r,-27.619,r.deck,-6.788,2);
  table(r,-23.453,r.deck,-13.396,2);
  table(r,-26.818,r.deck,-13.296,3,'Amir');
  for(let i=0;i<3;i++){
   let x=-22.988-i*3.779,z=-10.689;
   r.box(x,5.827,z,.052,.164,11.142,ink);
   for(let j=0;j<6;j++){
    const v=z-4.635+j*1.845;
    r.round(x,5.681,v,.069,.206,ink);
    r.lit(x,5.566,v,.106,.1,0xffdb96)
   }
  }
  for(let v of [-7.121,-14.277]){
   r.lit(-25.519,4.935,v,3.062,.077);
   for(let u of [-26.914,-24.014])r.round(u,5.541,v,.011,1.231,slateColor)
  }
  lounge(r);
  r.deck=L
 }
 const slateColor=0x414549;
 return {build,table,leaf,terrace}
})();
