'use strict';
// Fifteen playable stalls. The mix and signs are illustrative. One
// recipe id chooses the shared dish geometry, independent of the name.
const FrontierMarket=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,L,H,Y}=Frontier;
 const pitch=4.193,first=8.151,back=-13.74;
 const data=[
  [0,'Fruit & Juice','鲜榨果汁','西瓜汁','芒果汁','青芭乐汁'],
  [9,'Chicken Rice','海南鸡饭','烧鸡饭','白切鸡饭','柠檬鸡饭'],
  [7,'Handmade Noodle','手工面','肉丸面','板面','鱼片米粉'],
  [4,'Roast Meats','烧腊','烧鸭双拼','烧肉饭','蜜汁叉烧'],
  [8,'Vegetarian','素食','时蔬饭','香菇烩饭','豆腐杂菜饭'],
  [5,'Kopi & Teh','咖啡茶饮','冰咖啡','拉茶','酸柑水'],
  [6,'Yong Tau Foo','酿豆腐','清汤酿料','干捞面','叻沙酿豆腐'],
  [2,'Spice Kitchen','印度风味','鹰嘴豆咖喱','香料饭','扁豆咖喱'],
  [1,'Korean','韩式料理','石锅拌饭','韩式汤面','辣炒年糕'],
  [10,'Mala','麻辣香锅','微辣香锅','麻辣蔬菜','麻辣藕片'],
  [3,'Western','西餐','香煎鸡扒','鱼柳薯条','番茄意面'],
  [11,'Wok','小炒','菌菇炒饭','鸡肉炒饭','黑椒牛肉饭'],
  [9,'Penyet','印尼炸鸡','香炸鸡饭','黄姜鸡饭','香茅鸡饭'],
  [4,'Taiwan Rice','台式饭','鸡排饭','卤肉饭','三杯鸡饭'],
  [12,'Desserts','甜品','煎蕊','红豆冰','清汤甜品']
 ];
 const hues=['#367859','#923a27','#9d552c','#943532','#276756','#694126','#346f77','#88522b','#595474','#963a25','#3e5d75','#80513a','#724331','#43516f','#7f4448'];
 const names=['Wen','Kai','Min','Ruby','Yun','Evan','Jun','Arun','Lan','May','Felix','Salim','Tariq','Yu','Sarah'];
 function order(r,i){
  const [type,...items]=data[i];
  DeckKitchen.order(r,type,items)
 }
 function chat(p,say,bye){
  const i=Number(p.id.slice(6)),r=Venues.rooms.find(o=>o.frontier);
  if(!r||!data[i])return false;
  const guide=['楼上怎么走？',()=>say('果汁档旁边是天井。沿着天井往前走，看到 C4 电梯和楼梯就能上二楼，外面是屋顶花园。',[bye])];
  const seat=['哪里有座位？',()=>say('靠草坪的桌子有穿堂风。沿着黄色地线往两边走，都能找到绿色的餐盘回收台。',[bye])];
  const greeting=Mealtime.busy?'端稳托盘，餐具用好别忘拿去回收。':'今天试试'+data[i][3]+'怎么样？';
  say(greeting,Mealtime.busy?[seat,guide,bye]:[['看菜单',()=>order(r,i)],seat,guide,bye]);return true
 }
 function spec(i,type){
  return {tint:0xbab7af,
   board(r,x,y,z,w,a){
    let [k,t,zh,...items]=data[i];
    r.graphic('frontMenu'+i,438,114,(g,W,H)=>{
     g.fillStyle=hues[i];g.fillRect(-2,-2,W+4,H+4);
     g.fillStyle='#fffaed';g.font='bold 23px Arial';g.textAlign='center';
     g.fillText(t.toUpperCase(),W*.411,27,239);
     g.font='600 21px Microsoft YaHei';g.fillText(zh,W*.824,26,125);
     g.font='bold 17px Arial';g.fillStyle='#ffe9a9';g.fillText(String(i+1).padStart(2,'0'),22,26);
     g.fillStyle='#fffcf1';g.fillRect(1,36,W-2,77);
     for(let j=0;j<3;j++){
      let u=4+144*j;
      g.textAlign='center';g.fillStyle='#3a3430';g.font='bold 15px Microsoft YaHei';
      g.fillText(items[j],u+96,71,77);
      g.fillStyle=hues[i];g.font='bold 11px Arial';g.fillText('SET  0'+(1+j),u+96,91,82);
      DeckKitchen.sketch(g,u+32,74,27,type===0?30+j:type===5?33+j:type+j)
     }
    },x,y,z,w,.993,a)
   },
   serve(r,q,a){
    r.frCount++;
    r.action(...q(.068,0,.689),2.076,'点餐 · '+data[i][2],()=>order(r,i),-.287,.562);
    if([0,1,3,5,7,9,11,12,14].includes(i)){
     r.npcAt('frcook'+i,...q(.446,.014,-1.019),PI-a,i%2?'hiker':'walker',names[i],data[i][2]+'档口');
     r.npc.at(-1).vendor=true
    }
   }
  }
 }
 function market(s,r){
  r.diningName='The Frontier';
  const local=Frontier.local;
  for(let [i,[type]]of data.entries()){
   let [x,v]=i<12?[first+i*pitch,back]:local(-91.358+(i-12)*4.419,-82.315);
   const a=i<12?0:-PI/4,w=i<12?pitch-.064:4.36;
   DeckKitchen.stall(r,type,x,0,v,a,w,spec(i,type));
   const u=x+.482*Math.sin(a),z=v+.482*Math.cos(a);
   r.box(u,3.719,z,w+.059,.713,.923,stone,a);
   r.print.sign('C4   ·   '+String(i+1).padStart(2,'0'),u+.472*Math.sin(a),3.67,z+.472*Math.cos(a),1.297,.341,a,'#d2d1c9','#55595a')
  }
  // A clear queue corridor runs in front of all twelve open stalls.
  for(let i=0;i<12;i++){
   const x=first+i*pitch;
   for(let j=0;j<4;j++)r.box(x-1.828+.936*j,.021,-12.746,.414,.008,.054,lemon);
   for(let j of [-1,1]){
    r.round(x+j*1.78,1.256,-13.225,.069,.142,silver);
    r.part('lamp',x+j*1.78,1.335,-13.228,.095,.038,.091,0xf8d393)
   }
  }
  for(let x of [-3.885,55.17])DeckKitchen.service(r,x,0,x<0?6.632:4.893,x<0?PI:-PI/2);
  const [x,z]=local(-97.054,-79.982);
  DeckKitchen.service(r,x,0,z,-PI/4)
 }
 function backing(s,r){
  s.block(31.331,-19.489,50.476,6.537,-2.071,6.387,1,cement,grey,2);
  s.block(31.819,-22.701,52.162,.858,-1.112,5.61,0,0x8a9394,grey);
  for(let i=0;i<9;i++){
   let x=7.324+6*i;
   support(s,x,L-.442,-21.616,5.779,.667,3.415,stone);
   support(s,x,2.131,-22.928,.236,5.341,.592,0xc4c7c9)
  }
  r.wall(58.805,-13.905,4.963,4.558,0,L-.2,cement);
  r.wall(4.556,-12.774,2.909,.864,0,L-.37,stone);
  r.wall(-4.859,-12.778,11.056,.863,0,L-.37,stone);
  r.print.sign('THE  FRONTIER',-2.403,2.366,-12.296,4.917,1.194,0,'#c9cdcb','#374649','S C I E N C E     /     C 4');
  for(let x of [-4.816,3.491,56.913]){
   r.wall(x,-11.128,.218,3.565,0,L-.339,stone);
   r.box(x,1.286,-9.339,.212,1.212,.091,0xb0422d)
  }
  r.print.sign('L2    /    S16',1.863,3.631,-12.622,2.023,.396,0,'#1c3457','#fff7d7');
  r.print.sign('FRONTIER',1.86,3.641,-12.937,2.018,.416,PI,'#1c3457','#fff7d7');
  r.print.sign('FRUIT    /    JUICE',4.564,2.318,-12.307,2.622,.672,0,'#17624c','#fff6dd');
  for(let j=2;j<6;j++){
   support(s,56.656,1.165,-9.884+j*2.164,.409,2.319,1.691,0x8c9aa1);
   support(s,56.429,1.792,-9.884+j*2.164,.107,.619,1.593,0x33353c)
  }
  r.hit(56.65,-.109,-2.297,.729,2.572,8.765);
  r.box(56.832,3.447,-9.072,.122,.513,4.535,navy);
  for(let i of [-1,1])r.print.sign(i>0?'THE  FRONTIER   /   C4':'LT27    /    BUS STOP',56.832+.065*i,3.447,-9.072,4.452,.467,i*PI/2,'#213a55','#fff6e6');
  for(let k of [-1,1]){
   const x=k<0?16.424:47.586;
   r.box(x,3.251,-9.356,3.391,.511,.111,navy);
   r.print.sign(k<0?'←    LIFT     /     PITSTOP':'TRAY RETURN    →',x,3.251,-9.296,3.214,.469,0,'#24374c','#f7f3ee');
   for(let j of [-1,1])r.box(x+j*1.375,3.832,-9.357,.033,.681,.033,silver)
  }
 }
 function build(s,r){backing(s,r);market(s,r)}
 return {build,chat,order,data}
})();
