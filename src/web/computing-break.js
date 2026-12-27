'use strict';
// Cool Spot, beside LT16. The service queue, snack labels and the
// nearby break tables are original game content.
const ComputingBreak=(()=>{
 const white=0xf7efe1,pearl=0xe5dfce,steel=0x929694,iron=0x393d41,black=0x21242a,blue=0x103e69,
  oak=0x986743,red=0xb94530,gold=0xe1ab43,green=0x246650,sea=0x447785;
 const menu=['Cool Spot','课间小食','冰咖啡 · 咖椰吐司','柠檬茶 · 水果杯','热奶茶 · 斑斓蛋糕'];
 function snack(i,j){
  const id='LT16-snacks-'+j;
  if(MealProps.cache.has(id))return id;
  MealProps.bake(id,({box,round,wire,ring,blob})=>{
   const c=[0x73381f,0xba5e1c,0xbf7d47][j];
   round(j===2?white:c,.093,.119,.058,.047,.176,.038);
   round(c,.093,.211,.058,.045,.006);
   ring(0xfbf1d3,.093,.217,.058,.046,.002);
   if(j<2){
    for(let k=0;k<5;k++)box(0xecc195,.093+.027*Math.cos(k*1.257),.216,.058+.025*Math.sin(k*1.257),.021,.021,.022,.002,.05,.31*k,.19);
    wire(0xfde4bf,[.102,.221,.061],[.126,.292,.041],.003);
    if(j===1){round(0xf8d958,.064,.226,.055,.024,.005);round(0xffec9d,.064,.23,.055,.021,.003)}
   }else for(let k=0;k<22;k++)blob(0xf0d6a3,.093+.032*Math.sin(2*k),.213,.058+.031*Math.cos(2*k),.007,.005,.008);
   round(white,-.082,.041,.003,.087,.018,.077);ring(0xd2c2ab,-.082,.054,0,.082,.006);
   if(j===0){
    for(let k=0;k<2;k++){
     const x=-.115+.067*k;
     box(0xb76d3c,x,.066,0,.064,.021,.127,.005);
     box(0x83954e,x,.078,0,.064,.006,.129,.002);
     box(0xe7c268,x,.091,.002,.066,.021,.123,.004);
     for(let a=0;a<4;a++)box(0xb97c36,x,.102,.074*a/3-.049,.059,.002,.005,.001,.02,.16,.01)
    }
   }else if(j===1){
    round(0x87aeaa,-.081,.085,0,.066,.06,.058);
    for(let k=0;k<12;k++){
     const t=2.399*k;
     box([0xc95338,0xf1cc49,0x89a453,0xf2b887][k%4],-.082+.039*Math.sin(t),.118+.016*(k%3),.039*Math.cos(t),.03,.032,.027,.004,.2,t,.32)
    }
   }else{
    ring(0x89a352,-.081,.084,0,.041,.026);
    ring(0xb8b454,-.081,.104,0,.044,.024);
    ring(0xab6c3c,-.081,.114,0,.041,.016)
   }
  });return id
 }
 function order(r){DeckKitchen.order(r,0,menu,snack)}
 function bags(r,x,z,w,rows,chilled){
  const n=Math.max(5,Math.round(w/(chilled?.142:.18)));
  const cols=[0x609ba5,red,gold,green,0xcc7436,0xdebd71,0x5180a4,0xc95945,0x56834b,0xdd893c];
  r.wall(x+.078,z,.451,w,.043,2.112,chilled?black:pearl);
  for(let i=0;i<=rows;i++){
   const y=.154+1.858*i/rows;
   r.box(x-.128,y,z,.453,.043,w,steel);
   r.box(x-.364,y,z,.041,.074,w,white);
   if(i===rows)break;
   for(let j=0;j<n;j++){
    const v=z+((j+.5)/n-.5)*w,c=cols[(3*i+Math.floor(j/3)+j%2)%cols.length];
    if(chilled){
     const h=.185+.024*((i*7)%3);
     r.part('rod',x-.219,y+.022+h/2,v,.047,h,.047,c);
     r.part('rod',x-.216,y+.034+h,v,.03,.027,.03,pearl);
     r.box(x-.266,y+.132,v,.013,.054,.063,white)
    }else{
     const a=(r.rand()-.5)*.188;
     r.part('stone',x-.211,y+.166,v,.136,.262,.148,c,0,a,-.179);
     r.box(x-.287,y+.175,v,.033,.068,.129,0xffebbc);
     r.box(x-.226,y+.293,v,.094,.026,.164,c)
    }
    if(j%2===0)r.box(x-.392,y+.007,v,.008,.057,.087,gold)
   }
  }
  if(chilled){
   r.part('glass',x-.413,1.077,z,.032,1.905,w,0x86b2c2);
   r.lamp(x-.346,2.131,z,.109,.152,w-.128,0xc2efff);
   for(let k of [-1,0,1]){
    r.box(x-.434,1.164,z+k*w*.49,.063,2.277,.052,steel);
    if(k)r.box(x-.463,1.223,z+k*w*.403,.045,.633,.038,pearl)
   }
  }else r.lamp(x-.328,2.089,z,.133,.064,w-.184,0xfff2cf)
 }
 function crate(r,x,z){
  for(let j=0;j<2;j++){
   const y=j*.29;
   r.box(x,y+.139,z,.588,.254,.796,0x1a5984);
   for(let k=0;k<8;k++)r.box(x-.309,y+.138,z+.099*k-.351,.028,.211,.016,0x4385bc);
   for(let a of [.043,.274])r.box(x,a+y,z,.643,.044,.871,0x376c9c)
  }
  for(let k=0;k<3;k++)for(let l=0;l<6;l++)for(let j=0;j<2;j++){
   r.part('soft',x-.181+k*.147+.038*j,.617+j*.081,z-.31+l*.124,
    .079,.068,.083,(k+l+j)%3?0xeaad3e:0xd4692c)
  }
  r.hit(x,0,z,.612,.744,.872)
 }
 function shop(r){
  const x=1.897;
  r.wall(4.513,-118.512,.161,8.919,0,3.146,pearl);
  for(let z of [-113.995,-122.922])r.wall(3.133,z,2.958,.171,0,3.161,pearl);
  bags(r,1.959,-120.605,4.462,5,false);
  bags(r,2.146,-115.054,1.806,5,true);
  bags(r,4.128,-116.122,3.654,5,false);
  r.wall(x,-117.116,.816,2.13,.016,.954,0xbcad92);
  r.box(x,1.021,-117.116,1.028,.124,2.239,0xd9ccb9);
  for(let j=0;j<8;j++)r.wood(1.473,.526,-116.214-j*.259,.056,.916,.224,j%3?0xb3814b:0xd29a5b);
  r.box(1.437,.531,-117.075,.061,.544,1.646,blue);
  r.print.sign('COOL  SPOT',1.396,.535,-117.081,1.598,.519,-PI/2,'#19486e','#fff9ec','DRINKS     +     SNACKS');
  r.box(1.848,1.192,-116.625,.082,.233,.096,black);
  r.part('stone',1.831,1.319,-116.616,.046,.317,.479,iron,0,0,-.176);
  r.box(1.635,1.104,-116.557,.129,.041,.281,black);
  r.box(2.124,1.232,-117.911,.326,.289,.248,steel);
  for(let i=0;i<5;i++)r.part('dish',1.682,1.11+i*.028,-117.682,.056,.103,.059,0xefdbc2);
  EducationCentre.cup(r,1.685,1.085,-117.324);
  r.box(2.374,2.721,-118.37,1.528,.558,8.967,pearl);
  for(let [v,label,sub,c]of [[-116.531,'COOL  SPOT','COFFEE    /    TEA','#1e5270'],[-120.36,'TAKE A BREAK','SNACKS    /    FRUIT','#b3562c']]){
   r.print.sign(label,1.59,2.702,v,2.987,.527,-PI/2,c,'#fff8e1',sub)
  }
  for(let i=0;i<4;i++){
   const v=-114.667-2.378*i;
   r.box(1.226,3.095,v,.097,.163,.83,black);
   for(let f of [-1,1]){
    r.part('disc',1.207,2.952,v+f*.268,.091,.166,.093,iron,0,0,.475);
    r.lamp(1.253,2.879,v+f*.268,.125,.039,.113,0xfff3ca)
   }
  }
  r.npcAt('ccvendor',2.879,0,-117.062,-PI/2,'walker','Jo','小卖部店员','idle');r.npc.at(-1).vendor=true;
  for(let [id,u,v,a,n,m]of [['coffee',.685,-119.779,1.298,'Tara','walker'],['tea',.082,-120.69,1.978,'Hao','hiker'],['wait',.893,-114.918,1.746,'Elise','walker']]){
   r.npcAt('ccbreak'+id,u,0,v,a,m,n,'课间休息','idle')
  }
  crate(r,.971,-118.622);
  r.action(1.325,0,-117.026,1.831,'点单 · Cool Spot',()=>order(r),-.612,.459)
 }
 function table(r,x,z,k){
  const y=.014;
  r.wood(x,.752,z,1.766,.075,.931,0xb77e52);
  for(let j=-2;j<=2;j++)r.box(x,.792,z+.183*j,1.741,.008,.017,0x865132);
  for(let d of [-1,1]){
   r.box(x+d*.619,.379,z,.076,.752,.767,iron);
   r.wood(x,.466,z+d*.776,1.718,.091,.372,0xa56b46);
   r.hit(x,y,z+d*.776,1.709,.499,.387);
   for(let s of [-1,1]){
    r.box(x+.623*s,.23,z+d*.776,.067,.455,.31,iron);
    const u=x+s*.441;
    if(k===2&&d===-1&&s===1){
     r.npcAt('ccbreaklunch',u,0,z+d*.757,PI,'walker','Alicia','课间休息','reading');
     Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.798,bookZ:.56});
     KentReading.openBook(r,u,.803,z-.151,-1);
     continue
    }
    r.action(u,y,z+d*1.022,1.334,'入座 · Cool Spot',()=>DeckKitchen.sit(r,u,y,z,d),.026,.335)
   }
  }
  r.hit(x,0,z,1.738,.795,.916)
 }
 function build(s,r){
  r.fresh();r.cafeName='Cool Spot';r.staticMeals=[];r.crowd=[];
  shop(r);
  table(r,6.536,-116.488,1);table(r,6.536,-119.879,2);
  table(r,9.449,-116.488,3);
  r.wall(9.873,-121.168,1.883,.738,0,1.049,green);
  r.box(9.876,1.091,-121.163,1.994,.112,.861,steel);
  for(let i of [0,1,2])r.box(9.881-.114*i,1.172+i*.044,-121.216,.686,.051,.373,0x705642);
  r.box(9.857,1.471,-121.492,1.96,.759,.104,green);
  r.print.sign('RETURN',9.857,1.478,-121.432,1.918,.712,0,'#17644f','#fff5ca','TRAYS     /     CUPS');
  r.hit(9.865,1.123,-121.507,1.948,.712,.094);
  r.action(9.777,0,-120.584,1.947,'归还餐盘',()=>{
   if(!Mealtime.busy){notice('可以去 LT16 旁的 Cool Spot 买点心');return}
   if(Mealtime.status!=='empty'){notice('请先在旁边的木桌坐下，吃完再来还餐盘');return}
   Mealtime.reset();notice('已归还餐盘 · 出门右转去 LT16，左转去 LT17')
  },-.226,.37);
  for(let u of [6.486,9.186]){
   r.box(u,3.086,-118.045,.491,.093,8.763,pearl);
   for(let v of [-120.716,-115.629])r.lamp(u,3.021,v,.314,.047,1.376,0xfff2ce)
  }
  r.print.sign('COOL   SPOT',3.133,2.734,-113.891,2.81,.579,0,'#20486a','#fff6de','TABLES    →');
  r.print.sign('RETURN    ↑',4.622,1.931,-116.887,1.907,.498,PI/2,'#216857','#fff9ee')
 }
 return {build,order}
})();
