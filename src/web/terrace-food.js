'use strict';
// COM3 / The Terrace. The front wall describes an arc of food counters.
// This is a game menu. It is not intended as a current tenant directory.
const TerraceFood=(()=>{
 const X=-39.234,Z=29.496,F=8.63,R=15.517;
 const cream=0xf1ede1,brown=0x50352a,white=0xe6e3de,plaster=0xd7d4cc,
   zinc=0x747c7e,iron=0x343839,wood=0x935336,honey=0xc98b58,basil=0x697745;
 const pos=(a,d)=>[X+Math.cos(a)*d,Z+Math.sin(a)*d];
 const n=7,arc=.347,radius=12.575;
 function turn(a,d){
  const [x,z]=pos(a,d),q=(u,h,v=0)=>[x-Math.sin(a)*u-Math.cos(a)*v,F+h,z+Math.cos(a)*u-Math.sin(a)*v];
  return {q,t:-PI*.5-a}
 }
 function kiosk(r,a,dish){
  const {q,t}=turn(a,radius);
  const box=(u,h,v,w,b,d,col,k='stone')=>r.part(k,...q(u,h,v),w,b,d,col,t);
  box(0,1.466,-1.724,5.128,2.969,.338,0x836654);
  box(0,1.531,-1.557,4.341,2.518,.109,0x807261);
  box(0,2.282,-.797,4.321,.104,1.533,0xe6dccb);
  box(0,2.187,-1.227,3.841,.044,.119,0xffe3aa,'lamp');
  box(0,2.982,-.321,4.427,1.095,.321,0x926944);
  box(0,3.61,-.26,4.467,.137,.443,0x443128);
  box(0,2.373,-.269,4.426,.146,.393,brown);
  for(let k of [-1,1]){
   box(2.158*k,1.73,-.288,.165,3.481,1.154,brown);
   box(2.124*k,2.992,.126,.171,1.208,.164,0x683821)
  }
  box(0,.474,.009,4.438,.948,.648,wood,'wood');
  box(0,.991,.189,4.415,.117,.851,0x262626);
  for(let j=0;j<9;j++)box(0,.063+.103*j,.348,4.332,.072,.079,j%2?0xda975a:0xd5a069,'wood');
  r.hit(...q(0,.006,-.443),4.433,3.652,2.062,false,-t);
  if(dish<0){
   r.print.sign('SELF  COLLECTION',...q(0,2.961,.081),4.068,.959,t,'#251c18','#efd2a1');
   for(let j=0;j<3;j++)for(let k of [-1,1]){
    box(k*1.043,1.194+j*.282,.011,1.986,.024,.365,iron);
    for(let i=0;i<4;i++)box(k*1.042-.774+i*.508,1.315+j*.282,.033,.374,.208,.204,(i+j)%3?0x906b43:0x3d4537)
   }
   return
  }
  DeckKitchen.menuBoard(r,dish,...q(0,3.014,-.089),4.204,t);
  box(0,2.272,.053,4.216,.044,.087,0xffedcd,'lamp');
  for(let k of [-1,1]){
   box(1.999*k,1.362,-1.034,.262,2.649,1.627,0x443732);
   box(1.332*k,1.293,-1.287,.981,.069,.533,zinc);
   for(let j=0;j<3;j++)r.part('dish',...q(k*(1.2+j*.215),1.443,-1.243),.097,.232,.096,white)
  }
  if([5,6,9,8].includes(dish)){
   const names={5:'Ning',6:'Yeo',9:'Cheryl',8:'Ren'};
   r.npcAt('seacook'+dish,...q(-.356,.004,-.896),PI-t,dish%2?'hiker':'walker',names[dish],DeckKitchen.menu[dish][1]+'档口');
   r.npc.at(-1).vendor=true
  }
  for(let i=0;i<6;i++){
   const u=(i-2.5)*.438+.098;
   box(u,1.089,-.061,.369,.071,.367,zinc);
   box(u,1.142,-.051,.316,.018,.323,[0xcd7528,0xbf4922,0xf3c674,0x778e2d,0xba7541][(i+dish)%5]);
   box(u,1.318,-.361,.381,.053,.193,0xc4c9c6);
   r.part('dish',...q(u,1.426,-.341),.121,.162,.118,i%2?white:0xb8bbb5)
  }
  for(let k of [-1,1]){
   box(k*1.516,1.436,-.08,.093,.841,.083,0x484741);
   box(k*1.822,1.398,.037,.447,.523,.091,iron);
   box(k*1.819,1.393,.094,.383,.448,.034,0xaecacf)
  }
  box(0,1.841,-.064,3.115,.133,.357,zinc);
  box(0,1.452,.199,2.921,.754,.032,0xb9d6d8,'glass');
  r.action(...q(0,0,1.049),1.822,'点餐 · '+DeckKitchen.menu[dish][1],()=>DeckKitchen.order(r,dish),.086,.467)
 }
 function signage(r){
  const begin=-.328,menu=[5,7,6,9,-1,3,8];
  for(let i=0;i<n;i++){
   const a=begin+arc*i;
   kiosk(r,a,menu[i]);
   const {q,t}=turn(a,radius);
   for(let k=0;k<6;k++)r.wood(...q(0,4.071+k*.449,-1.979),5.257,.502,.416,0x665145,t)
  }
  // Narrow facets above the counters catch the amber strip below.
  for(let j=0;j<n*12;j++){
   const a=begin+arc*((j+.5)/12-.5);
   const {q,t}=turn(a,radius);
   r.box(...q(0,5.088,-.096),.39,3.029,.256,0x665853,t);
   r.part('lamp',...q(0,3.671,.127),.383,.071,.197,0xffc279,t);
   r.box(...q(0,3.788,.051),.383,.127,.151,brown,t)
  }
  const text='THE TERRACE';
  r.print.cutLetters=true;
  for(let [i,ch]of [...text].entries()){
   if(ch===' ')continue;
   const a=.979+(i-5)*.0913,{q,t}=turn(a,radius);
   r.print.sign(ch,...q(0,5.055,.207),1.288,1.493,t,'#00000000','#f7cd8f','',1.46);
   r.print.sign(ch,...q(-.032,5.064,.27),1.194,1.422,t,'#00000000','#29221d','',1.45)
  }
  // A separate servery for the coffee corner behind the second pier.
  DeckKitchen.service(r,-27.658,F,21.058,-PI/2);
  DeckKitchen.service(r,-50.428,F,31.241,PI/2)
 }
 function table(r,x,z,n,occupied=null,solo=false){
  const i=r.terraceTables++,y=F,d=.753,w=d*n+.101,edge=0x694639;
  const live=i%3===1;
  r.wood(x,y+.741,z,w,.074,.867,live?0xb77d52:0xd3c2a9);
  r.box(x,y+.679,z,w-.076,.092,.754,live?edge:iron);
  r.hit(x,y,z,w+.061,.794,1.971);
  r.shade(x,y,z,w,1.657,.721,.691);
  for(let k of [-1,1])for(let m of [-1,1])r.box(x+(w/2-.137)*k,y+.343,z+m*.301,.059,.699,.051,iron);
  const tones=[0x7c8761,0xbf513c,0xb49966,0xcfaa47,0x85827a,0x66786b,0xb0b6a4];
  for(let m of [-1,1])for(let j=0;j<n;j++){
   const u=x+(j-(n-1)/2)*d,v=z+.762*m,a=m===1?0:PI;
   const col=tones[Math.floor(r.rand()*tones.length)];
   r.deck=F;r.chair(u,v,a,col);
   r.part('back',u,F+.749,v+m*.241,1,1,1,col,a);
   for(let t of [-1,1]){
    // Thin splayed legs and the two rolled edges of a pressed backrest.
    r.part('stone',u+t*.203,F+.761,v+m*.198,.057,.227,.088,col,.46*t*m);
    r.beam([u+t*.214,F+.034,v+.236*m],[u+t*.187,F+.463,v+.155*m],.021,iron)
   }
   if(occupied&&j===0&&m===1){
    const [id,name,model]=occupied;
    r.npcAt(id,u,y,v,a,model,name,'在 The Terrace 吃午饭的同学','reading');
    Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.018,desk:'book',deskTop:.791,bookZ:.573});
    DeckKitchen.meal(r,u,y+.782,z+m*.193,i);
    DeckKitchen.drink(r,u+.248,y+.778,z)
   }else if(!solo&&r.rand()<(i%3===0?.382:.201)){
    r.crowd.push([u,F,v,m,(j+i+(m===1?1:0))%4]);
    DeckKitchen.meal(r,u,y+.782,z+m*.182,j+i,a)
   }else{
    r.action(u,y,z+m*.994,1.421,'入座 · The Terrace',()=>DeckKitchen.sit(r,u,y,z,m),.131,.19)
   }
  }
 }
 function furnished(r){
  r.terraceTables=0;
  const q=[
   [-42.42,20.465,3,['seadiner0','Tracy','hiker']],[-46.262,20.428,3],
   [-42.448,16.862,3],[-46.22,16.847,3],
   [-46.213,24.174,3,null,true],[-49.398,24.151,2],
   [-48.215,27.691,3],[-48.566,16.858,1],
   [-34.713,17.568,3],[-30.573,17.581,3,['seadiner1','Hui','walker']],
   [-33.082,21.213,3,null,true],[-29.611,24.751,2],
   [-30.178,27.978,2],[-44.879,37.513,2,null,true],[-42.231,37.506,2],
   [-48.872,34.261,2],[-24.465,12.815,3],[-20.446,12.873,3],
   [-16.722,12.862,3],[-24.635,16.268,3],[-20.547,16.302,3,['seadiner2','Zena','hiker']],
   [-17.237,16.304,3],[-23.769,20.006,3],[-20.153,20.051,3],
   [-23.976,23.723,3],[-20.354,23.786,3],[-23.917,27.07,2]
  ];
  for(let t of q)table(r,...t)
 }
 function build(s,r){
  r.staticMeals=[];r.crowd=[];r.diningName='The Terrace';
  signage(r);furnished(r)
 }
 return {build,table}
})();
