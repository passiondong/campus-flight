'use strict';
// Food and drink for the stepped dining spaces at The Deck. These
// illustrated boards and dishes belong to the game, not today's vendors.
const DeckKitchen=(()=>{
 const white=0xf1f0e7,iron=0x384144,silver=0xabb1af,steel=0x888f8d,glass=0x598a85,
   rice=0xfef0d1,wood=0x8b6949,chilli=0xc74531,green=0x568544,straw=0xd59749,half=PI*.5;
 const menu=[
  ['Fruit & Juice','鲜榨果汁','Watermelon','Mango','Guava'],
  ['Korean','韩式料理','Bibimbap','Cold noodles','Rice cake'],
  ['Indian','印度风味','Dosa','Biryani','Curry'],
  ['Western','西餐','Chicken chop','Fries','Pasta'],
  ['Roast Meats','烧腊','Roast duck','Pork rice','Char siew'],
  ['Drinks','饮品','Kopi','Teh','Lime juice'],
  ['Yong Tau Foo','酿豆腐','Soup','Dry noodles','Laksa'],
  ['Noodles','面食','Fishball','Wanton mee','Bee hoon'],
  ['Rice & Veg','杂菜饭','Greens','Mushrooms','Tofu'],
  ['Chicken Rice','鸡饭','Roasted','Steamed','Lemon'],
  ['Hot Pot','麻辣香锅','Mala xiang guo','Bok choy','Lotus'],
  ['Claypot','煲仔饭','Mushroom','Chicken','Beef'],
  ['Desserts','甜品','Chendol','Ice kachang','Cheng tng']
 ];
 // Tiny overhead illustrations. Each plate has a dark foot, a pale
 // rim, a carbohydrate, herbs and a few different garnishes.
 function sketch(c,x,y,R,k){
  const ellipse=(x,y,w,h,fill,rot=0)=>{c.beginPath();c.ellipse(x,y,w,h,rot,0,tau);c.fillStyle=fill;c.fill()};
  c.save();c.translate(x,y);c.scale(R/50,R/50);
  ellipse(3,4,50,50,'#784c27');ellipse(0,0,50,50,'#f6f3e7');
  ellipse(0,0,43,43,'#a09577');ellipse(0,0,42,42,k%3===1?'#b96423':'#efc676');
  if(k>=30){
   ellipse(0,0,47,47,'#f1e2be');
   c.fillStyle=['#b13d39','#d1840c','#879d3b','#67382a','#bf8050','#aec664'][k-30];
   c.fill(new Path2D('M-23 -17 H23 L18 30 H-17 Z'));
   ellipse(0,-17,23,6,'#eee2cd');
   ellipse(0,-16,21,5,'#b67a4a');
   c.fillStyle='#325e56';c.rotate(.266);c.fillRect(3,-41,3,35);
   c.restore();return
  }
  ellipse(-13,0,24,26,'#fff4d7');
  const palette=['#df6631','#e7af36','#8c4021','#dc983f','#99492b','#c15631'];
  for(let j=0;j<128;j++){
   const a=j*2.372,rd=Math.sqrt(j/127),x=rd*34*Math.cos(a),y=rd*34*Math.sin(a);
   if(x< -4&&y<19){ellipse(x,y,2.47,1.1,j%2?'#efe0af':'#fff9e0',j*2.44);continue}
   ellipse(x,y,5+j%5,3+(j%4)*.45,y>16?['#76944d','#41763d','#589341'][j%3]:palette[(k*31+j)%6],a+.47)
  }
  for(let j=0;j<7;j++)ellipse(14+9*Math.sin(j+1),-11+8*Math.cos(2*j),4.866,1.614,j%2?'#39935b':'#accc68',j*2.36);
  if(k%3===2){
   ellipse(-9,5,13,12,'#f6ebcb');ellipse(-8,5,7,7,'#ee9e22')
  }
  c.restore()
 }
 function menuBoard(r,i,x,y,z,w,a){
  const [title,zh,...dishes]=menu[i],eco=i===8;
  r.graphic('dkFood'+i,392,96,(g,W,H)=>{
   g.fillStyle=eco?'#416048':i>=10?'#ede6d3':'#93321c';g.fillRect(-2,-2,W+4,H+4);
   g.fillStyle=i>=10?'#7d2927':'#fff3dc';g.font='bold 24px Arial';g.textAlign='center';
   g.fillText(title.toUpperCase(),W*.379,25,W*.682);
   g.font='bold 19px Microsoft YaHei';g.fillText(zh,W*.833,23,W*.244);
   g.fillStyle='#fff5df';g.fillRect(0,32,W,H-32);
   for(let j=0;j<3;j++){
    const f=j*130+3;
    g.fillStyle='#613629';g.textAlign='center';g.font='bold 12px Segoe UI';g.fillText(dishes[j],f+88,59,66);
    g.fillStyle='#b63b1e';g.font='bold 9px Arial';g.fillText('SET   '+(j+1),f+87,77);
    sketch(g,f+29,64,26,i===0?30+j:i===5?33+j:i+j)
   }
  },x,y,z,w,.977,a)
 }
 function meal(r,x,y,z,k,rot=0){
  const c=Math.cos(rot),s=Math.sin(rot);
  const q=(u,h,v)=>[x+c*u-s*v,y+h,z+c*v+s*u];
  r.box(...q(0,.013,0),.419,.021,.329,k%2?0x5e713a:0x3c7177,-rot);
  r.part('dish',...q(-.041,.048,0),.133,.065,.133,k%2?white:0xcdd0b7);
  r.part('stool',...q(-.041,.082,0),.123,.016,.123,k%2?0xdbaa5c:0x97572e);
  r.part('ball',...q(-.097,.097,.023),.058,.033,.067,rice);
  for(let i=0;i<8;i++){
   const a=i*1.713;
   r.part('ball',...q(-.019+.061*Math.cos(a),.098+.005*(i%3),.068*Math.sin(a)),.026,.014,.018,[chilli,green,straw,0xae663c][(i+k)%4],a)
  }
  for(let i=0;i<2;i++)r.wood(...q(.153+.014*i,.029,.008),.009,.01,.261,0x5e3526,-rot+.131)
 }
 function drink(r,x,y,z,k=0){
  r.part('dish',x,y+.079,z,.048,.155,.048,k%2?0xdf7329:0x70462f);
  r.part('stool',x,y+.166,z,.052,.017,.052,0xe8e3cd);
  r.part('rod',x+.003,y+.217,z,.004,.114,.004,k%2?0xffffff:0xb93d33,0,.157)
 }
 function dish(i,j){
  const k='dk'+i+'_'+j;
  if(MealProps.cache.has(k))return k;
  MealProps.bake(k,({round,blob,box,wire,ring})=>{
   const hot=i===10||i===2||i===6&&j===2;
   const sweet=i===0||i===12||i===5;
   const broth=i===6||i===7||i===1&&j===1;
   const drink=sweet?[0xe8793e,0xf4b244,0xb5cd61][j]:j===1?0xc18f43:0xbb5828;
   const liquid=i===5?[0x703e22,0xbd7542,0xd5df67][j]:drink;
   round(liquid,.09,.14,.059,.046,.141,.039);
   ring(white,.09,.21,.059,.046,.003);
   round(0xedeaca,.09,.209,.059,.047,.008);
   wire(0x348763,[.09,.21,.06],[.113,.279,.059],.0039);
   for(let n=0;n<9;n++){
    const d=.034*Math.sqrt(n/9),a=n*2.4,x=.092+d*Math.sin(a),z=-.075+d*Math.cos(a);
    blob(sweet?0xe7af51:n%2?green:0xa0b72a,x,.091+.006*(n%3),z,.014,.011,.01,a,7)
   }
   const x=-.064,z=-.012;
   if(sweet){
    round(0xeee5c9,x,.069,z,.086,.038,.069);
    blob(i===12?0xabdd99:0xfff3ce,x,.091,z,.081,.036,.073,0,16);
    for(let n=0;n<12;n++){
     let a=2.42*n,d=.028+(n%4)*.01;
     blob([0xd36d39,0xc6d777,0xa84827][n%3],x+d*Math.cos(a),.127-d*.122,z+d*Math.sin(a),.012,.008,.012,a,8)
    }
    return
   }
   if(broth){
    round(0xf3e6cd,x,.084,z,.112,.074,.086);
    round(hot?0xb14d28:0xae782c,x,.123,z,.106,.01);
    for(let a=0;a<7;a++)ring(0xe8b863,x+.028*Math.cos(a*3.37),.131,z+.014*Math.sin(2*a),.047+.002*a,.003,19);
    for(let a=0;a<5;a++)blob(a%2?0xffecd5:0x7b9a40,x+.07*Math.cos(a*1.25),.137,z+.067*Math.sin(a*1.25),.019,.015,.019,1.31*a,9);
    return
   }
   blob(i===2?0xf8cf76:rice,x-.032,.073,z,.059,.039,.089,-.036,16);
   for(let a=0;a<22;a++)blob(a%2?0xd1d0ac:0xe8d2a0,x-.03+.042*Math.cos(a*2.1),.099,z+.062*Math.sin(a*1.737),.003,.003,.006,1.358*a,6);
   for(let n=0;n<9;n++){
    const t=n*2.419,d=.049*Math.sqrt(n/9);
    const tone=hot?[chilli,0x973a24,0xe79036]:i===8?[0x488837,0x728d31,0xeee7ce]:[0x8b471d,0xcb783e,0xb77938];
    blob(tone[(n+j)%3],x+.041+Math.cos(t)*d,.081+.005*(n%3),z+Math.sin(t)*d*1.511,.019,.014,.03,t)
   }
   if(j===0&&i!==8){
    blob(white,x,.119,z,.046,.011,.034,-.342,16);
    blob(0xf4ab22,x,.127,z,.02,.013,.022,.71)
   }
   for(let j=0;j<4;j++)blob(green,x+.046+.023*Math.sin(j),.112,z+.019*Math.cos(2*j),.008,.007,.013,j*2)
  });
  return k
 }
 function order(r,i,items=menu[i],prepare=dish){
  if(!walking||Venues.seat)return;
  if(Mealtime.busy){
   notice(Mealtime.status==='empty'?'请先到绿色回收台还餐盘':'先找张空桌，吃完再来吧');return
  }
  closePanel();openPanel('deckKitchen',items[1]+'  ·  '+items[0]);
  const p=document.createElement('p');
  p.textContent=(r.diningName||r.cafeName||'The Deck')+'　/　游戏菜单，任选一份';panel.append(p);
  for(let j=0;j<3;j++){
   const title=items[j+2];
   button(panel,title,()=>{
    closePanel();hideInfo();Journey.clearInput();
    if(!walking||Mealtime.busy||!Venues.rooms.includes(r))return;
    const id=prepare(i,j);
    Object.assign(Mealtime,{lunchRoom:r,special:title,orderId:id,status:'food',clock:0,steps:0,eating:0});
    MealProps.prepare(r);MealProps.setDish(id);
    if(!Avatar.mode)pitch=-.426;
    if(!SeaWalk.next(r,'order',i))notice(title+'　·　找张空桌，按 X 或屏幕上的入座键')
   },'row','套餐 0'+(j+1)+'　·　取餐')
  }
 }
 function tray(r){
  if(!Mealtime.busy){notice('餐具回收台　·　可先去档口点餐');return}
  if(Mealtime.status!=='empty'){notice('先坐下来吃，吃好再来回收');return}
  const name=Mealtime.special;Mealtime.reset();
  notice(name+'　·　餐盘已归还')
 }
 function chat(p,say,bye){
  const i=Number(p.id.slice(8)),r=Venues.rooms.find(t=>t.deckChef);
  if(!r||!menu[i])return false;
  if(Mealtime.busy){
   say(Mealtime.status==='empty'?'吃好了吗？记得把餐盘送到绿色的 Tray Return 台。':'托盘里还有吃的。去空位坐下来，慢慢吃吧。',[bye]);return true
  }
  say(['要来杯冰饮吗？这会儿天气正热。','在这儿吃还是想去楼下？挑好我替你装盘。','你来得正好。先想想今天要吃什么。'][i%3],
   [['看看菜单',()=>order(r,i)],['哪里有空位？',()=>say('天窗下和靠窗都有座位，沿中间的台阶下去也能找到桌子。',[['选一份',()=>order(r,i)],bye])],bye]);
  return true
 }
 function stall(r,i,x,y,z,a,w,venue=null){
  const c=Math.cos(a),s=Math.sin(a),k=i%3,tint=venue?venue.tint:i>=10?0xd6a25a:0x892416;
  const q=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
  const box=(u,h,v,W,H,D,col=white,mat='stone')=>r.part(mat,...q(u,h,v),W,H,D,col,a);
  const high=y>2?3.152:3.893;
  box(0,high*.5,-2.192,w,high,.181,0x53473c);
  box(0,high-.117,-.986,w,.218,2.541,0xd6c9b5);
  box(0,2.85,-.033,w,1.218,.53,tint);
  if(venue)venue.board(r,...q(0,2.786,.241),w-.092,a);
  else menuBoard(r,i,...q(0,2.786,.241),w-.092,a);
  box(0,2.209,.103,w-.181,.067,.149,0xffe9ca,'lamp');
  box(0,.543,-.176,w-.111,1.107,.723,i===8?0x587957:i<10?0x964937:0x826b58);
  box(0,1.116,-.086,w-.056,.085,.987,silver);
  box(0,.171,.194,w-.108,.342,.048,0x716b62);
  box(0,.865,-1.85,w-.073,.216,.616,steel);
  r.hit(...q(0,.009,-1.054),w,3.22,2.663,false,-a);
  r.shade(x,y,z,w,.291,.784,.541);
  for(let j of [-1,1]){
   box(j*(w*.5-.078),high*.5,-1.003,.145,high,2.472,k===2?steel:white);
   box(j*(w*.5-.098),1.277,.126,.072,2.461,.187,0x8d908c);
   for(let h of [1.306,1.914])box(j*1.476,h,-1.706,.839,.043,.449,silver)
  }
  // Clear guard above the hot well, stacks of cups, pans and a till.
  box(-.432,1.572,.133,w-1.818,.706,.034,0x94bec0,'glass');
  for(let u of [-.433-(w-1.819)*.5,-.433+(w-1.819)*.5])box(u,1.566,.139,.039,.837,.064,silver);
  box(-.435,1.994,.08,w-1.674,.071,.342,silver);
  for(let j=0;j<4;j++){
   const u=.442-.568*j;
   box(u,1.208,-.208,.511,.113,.421,iron);
   box(u,1.278,-.21,.437,.071,.377,[green,chilli,straw,rice][(j+k)%4]);
   box(u+.064,1.354,-.116,.032,.026,.286,silver)
  }
  box(1.339,1.266,-.047,.173,.248,.173,iron);
  box(1.339,1.377,.04,.492,.282,.097,iron);
  box(1.339,1.377,.092,.449,.237,.015,0xb8dfa8,'lamp');
  for(let j=0;j<3;j++){
   const u=1.333+j*.182;
   for(let n=0;n<3;n++)r.part('dish',...q(u,.998+n*.055,-1.7),.082,.11,.082,0xf4e9d5)
  }
  // Counter details are instanced. The chrome frame reflects a light
  // upper and dark lower strip, with timber tiles under the front lip.
  for(let e of [-1,1]){
   box(e*(w*.5-.16),1.057,.307,.085,2.119,.066,steel);
   box(e*(w*.5-.17),1.043,.35,.039,2.062,.031,silver)
  }
  for(let j=0;j<8;j++){
   const u=(j-3.5)*(w-.37)/8;
   box(u,.722,.193,(w-.37)/8-.017,.629,.072,i===8?(j%3===0?0x456049:0x536e57):i>=10?0x8f6c4d:(j%3?0x8b3a2d:0x964437))
  }
  box(0,.385,.221,w-.256,.058,.066,silver);
  box(0,1.03,.337,w-.218,.082,.073,steel);
  box(0,2.121,-.072,w-.309,.049,.51,0xddddca);
  box(0,2.178,.168,w-.204,.039,.133,steel);
  for(let j=0;j<9;j++){
   box(0,1.269+.097*j,-2.08,w-.386,.034,.062,steel)
  }
  box(0,2.446,-1.706,w-.433,.101,.12,0xfff0d8,'lamp');
  if(i===0||i===5||i===12){
   for(let n=0;n<6;n++){
    let X=-1.494+n*.322;
    r.part('stool',...q(X,1.541,-.259),.114,.592,.114,[0xe8b443,0xa44d38,0x9ca55d,0x794731][(i+n)%4]);
    for(let h of [1.304,1.836])r.part('stool',...q(X,h,-.259),.118,.054,.118,steel)
   }
  }else{
   for(let j=0;j<3;j++){
    const X=-1.454+.621*j;
    r.part('dish',...q(X,1.152,-1.682),.198,.27,.196,j===0?steel:silver);
    r.part('stool',...q(X,1.307,-1.682),.209,.041,.21,0x696b69);
    r.part('rod',...q(X,1.358,-1.682),.043,.082,.043,iron)
   }
  }
  if(venue){venue.serve(r,q,a);return}
  r.action(...q(.116,0,.543),1.987,'点餐 · '+menu[i][1],()=>order(r,i),.087,.47);
  if([0,2,3,5,7,9,10,12].includes(i)){
   let title=['En','Leo','Ravi','Amelia','Jia','Chloe','Jing','Yee','Bo','Qin','Yu','Hui','Vivian'][i];
   r.npcAt('deckcook'+i,...q(.529,.014,-1.018),PI-a,i%2?'hiker':'walker',title,menu[i][1]+'档口');
   r.npc.at(-1).vendor=true
  }
 }
 function service(r,x,y,z,a){
  const c=Math.cos(a),s=Math.sin(a),q=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
  r.box(...q(0,.412,0),2.487,.79,.786,silver,a);
  r.box(...q(0,.839,0),2.522,.074,.881,0x929b96,a);
  r.hit(...q(0,.012,0),2.527,.927,.868,false,-a);
  for(let k of [-1,1])r.box(...q(k*1.177,1.627,-.308),.059,2.076,.074,steel,a);
  r.box(...q(0,2.502,-.278),2.532,.422,.122,0x195237,a);
  for(let j of [0,1,2,3])r.box(...q(-.697,.897+j*.043,.048),.637,.039,.39,0x495844,a);
  for(let j of [0,1,2])r.part('dish',...q(.617,.927+.048*j,.079),.197,.09,.197,white);
  r.print.sign('TRAY  RETURN  POINT',...q(0,2.501,-.207),2.426,.414,a,'#195237','#f8efdb');
  r.print.sign('餐盘回收',...q(0,.472,.404),1.391,.344,a,'#195237','#f8efdb');
  r.action(...q(0,0,.58),1.81,'归还餐盘',()=>tray(r),-.35,.68)
 }
 const stalls=[[-12.938,0,3.886,half,4.942],[-12.938,0,-1.147,half,4.942],
   [-12.938,0,-6.171,half,4.942],[-12.938,0,-11.204,half,4.942],
   [-7.214,0,-19.657,0,5.187],[-1.961,0,-19.657,0,5.188],
   [-17.387,-1.956,10.683,half,4.974],[-17.387,-1.956,15.787,half,4.972],
   [16.493,-1.956,10.219,-half,4.861],[12.879,-1.956,18.656,-half,4.916],
   [23.008,3.508,4.052,-half,4.863],[23.008,3.508,-.884,-half,4.859],[21.577,3.508,-6.358,-half,4.814]];
 function counters(r){
  r.deckChef=true;
  stalls.forEach((row,i)=>stall(r,i,...row));
  service(r,5.106,0,-20.39,0);
  service(r,-12.747,-1.956,21.348,half);
  service(r,18.778,3.508,11.191,PI)
 }
 function sit(r,x,y,z,d,angle=0){
  const at=(h,v)=>r.v(x-Math.sin(angle)*v*d,y+h,z+Math.cos(angle)*v*d);
  Venues.sit(at(1.248,.766),r.site.angle+angle+(d===1?0:PI));
  if(!Mealtime.busy)return;
  Object.assign(Venues.seat,{dining:true,dir:d,b:{x,y,z},x,servedAt:at(.784,.186)});
  Mealtime.clock=0;Mealtime.eating=0;
  pitch=Avatar.mode?-.281:-.635;
  if(Avatar.mode)yaw=Venues.seat.facing-d*1.921;
  notice(Mealtime.status==='food'?'餐盘已放好　·　按 X 或「吃一口」':'吃好了　·　起身后去绿色回收台')
 }
 function fractSeed(i,j,d){
  let t=Math.sin(13.517*i+912.36*j+7.384*d)*43129.186;
  return t-Math.floor(t)
 }
 const names=['Jing Wen','Irfan','Wendy','Jin','Dina','Kavya','Kiat','Jia Le','Will'];
 function bench(r,x,y,z,n=3,host=false){
  const i=r.deckTables++,w=.623*n,k=(i*7)%11;
  const glow=[0xb3b5ac,0xabbcb9,0x93a9a9,0x939f9d,0xc6b697,0x577071];
  const high=y>1,slab=high?0xe2d6b3:glow[k%glow.length];
  r.hit(x,y,z,w+.011,.798,1.746);
  r.shade(x,y,z,w,1.408,.631,.653);
  r.box(x,y+.681,z,w-.113,.09,.656,iron);
  r.box(x,y+.739,z,w,.071,.765,slab);
  for(let k of [-1,1]){
   const u=x+(w*.5-.239)*k;
   r.part('rod',u,y+.371,z,.046,.729,.046,steel);
   if(!high)r.box(u,y+.124,z,.079,.101,1.557,steel);
   r.part('stool',u,y+.062,z,.163,.076,.163,iron)
  }
  for(let d of [-1,1]){
   for(let j=0;j<n;j++){
    const X=x+.623*(j-(n-1)*.5),v=z+d*.772;
    if(!high){
     r.part('stool',X,y+.447,v,.209,.066,.209,steel);
     r.part('stool',X,y+.473,v,.199,.027,.199,0xa7acab);
     r.part('rod',X,y+.254,v,.044,.384,.044,iron);
     r.box(X,y+.119,v,.081,.088,.191,steel)
    }else{
     r.box(X,y+.448,v,.468,.048,.461,0xd8c4a2);
     r.box(X,y+.716,v+d*.207,.462,.395,.057,0xdcc9a8);
     for(let k of [-1,1])r.box(X+k*.184,y+.221,v,.034,.441,.34,iron)
    }
    const guest=host!==false&&d===1&&j===0;
    // Kept in small groups, with empty tables between them.
    const sample=fractSeed(i,j,d);
    const far=!guest&&i>0&&Math.abs(z+8.201)>.013&&sample<(k%5===0?.071:((k%5===1||k%5===4)?.328:.169));
    if(guest){
     const h=d>0?0:PI;
     r.npcAt('deckseat'+host,X,y,v,h,host%2?'walker':'hiker',names[host],'在食堂吃饭的同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.021,desk:'book',deskTop:.789,bookZ:.571});
     meal(r,X,y+.782,z+d*.192,host);
     drink(r,X+.284,y+.784,z)
    }else if(far){
     r.crowd.push([X,y,v,d,Math.floor(4*r.rand())]);
     meal(r,X,y+.781,z+d*.183,k,d<0?PI:0)
    }else{
     r.action(X,y,z+d*.926,1.451,'入座 · The Deck',()=>sit(r,X,y,z,d),.171,.281)
    }
   }
  }
  if(i%3===1&&n%2===0){
   r.box(x,y+.847,z,.184,.134,.114,0x587478);
   r.part('stone',x,y+.948,z,.147,.101,.033,0xfff6ea,.031,.118)
  }
 }
 function furniture(r){
  r.deckTables=0;
  // 1,018 physical places across the three dining terraces. Each row was
  // fitted against the columns, programme of stalls and circulation paths.
  // Numbers per table are places on one side. The rows are an estimate.
  function row(y,z,...tables){
   for(let [x,n,host]of tables)bench(r,x,y,z,n,host??false)
  }
  row(0,-21.248,[14.222,3],[17.479,3]);
  row(0,-18.102,[12.275,5,2],[16.628,4],[20.714,4]);
  row(0,-14.956,[-8.488,4],[-5.245,3],[-1.633,5],[2.568,4],[12.503,5],[16.628,4],[21.74,5]);
  row(0,-11.81,[-7.409,5],[-3.059,5,1],[0.972,4],[12.503,5],[16.628,4],[20.939,5],[24.988,4]);
  row(0,-8.664,[-5.082,3],[-2.129,3],[17.256,2],[20.939,4],[26.418,5]);
  row(0,-8.201,[-8.093,3]);
  row(0,-4.374,[-7.634,5],[-2.846,5],[2.93,5],[17.256,2],[21.018,5],[25.996,3],[29.958,5],[35.486,5]);
  row(0,-1.228,[-9.078,2],[8.019,5],[12.241,5],[16.145,4],[19.731,4],[23.316,4]);
  row(0,2.204,[-8.546,3,0],[-4.86,4],[4.336,3],[8.779,5],[13.194,5],[17.367,5],[21.679,5],[25.672,4],[29.512,4],[33.345,4]);
  row(0,3.604,[-26.88,4],[-23.1,4],[-19.32,4]);
  row(0,5.35,[-7.634,5],[8.779,5],[13.006,5],[17.233,5],[21.46,5],[25.368,4]);
  row(-1.956,8.325,[-25.51,4],[-21.826,4],[-13.502,4],[-9.955,3],[-5.732,5],[5.744,5],[9.664,3],[12.921,3]);
  row(-1.956,11.471,[-24.46,3],[-21.507,3],[-11.982,4],[-8.354,4],[-4.726,4,4],[4.966,4,3],[8.784,4,5],[12.602,4]);
  row(-1.956,14.76,[-22.034,4],[-2.16,3],[3.613,5],[9.092,5],[13.496,5]);
  row(-1.956,17.906,[-12.838,5],[-7.974,3],[-2.54,5],[2.704,4],[6.124,3],[9.316,2]);
  row(-1.956,21.052,[-8.316,4],[-4.852,3],[-1.823,3],[2.61,4],[6.157,3],[9.316,2]);
  row(-1.956,24.198,[-13.791,5],[-9.666,4],[-4.852,3],[-1.823,3],[2.686,4],[6.598,4],[10.21,4],[13.97,4]);
  row(-1.956,27.773,[-6.723,5],[-2.384,5],[3.005,5],[7.333,5],[11.343,4],[15.034,4]);
  row(3.508,-16.66,[19.394,5]);
  row(3.508,-13.514,[19.964,3,7]);
  row(3.508,-10.082,[12.863,3,6],[16.348,3],[19.964,3]);
  row(3.508,-2.503,[12.194,4],[15.892,3],[31.816,5],[35.942,4]);
  row(3.508,1.644,[11.296,5,8],[15.498,4],[29.294,4],[33.088,4],[36.564,3]);
  row(3.508,8.651,[10.384,5],[15.255,5],[22.358,5]);
  row(3.508,11.797,[9.866,5],[15.394,5]);
  row(3.508,15.229,[13.732,5]);
 }
 function header(r){
  // Broad curved fascia seen from the dark central disc.
  const text="SINGAPORE’S  1st  ECO-FOOD COURT";
  const d=7.803,mid=half,spread=1.636;
  const n=16;
  for(let j=0;j<n;j++){
   const a=mid+spread*(j/(n-0)-.5+.5/n),x=d*Math.cos(a),z=d*Math.sin(a);
   const w=d*spread/n;
   r.box(x,3.372,z,w+.054,1.171,.186,0xedeadd,half-a);
   r.box(x,3.845,z,w+.034,.101,.232,steel,half-a);
   r.box(x,2.802,z,w+.056,.112,.251,white,half-a);
   r.graphic('dkSign',1330,108,(c,W,H)=>{
    c.fillStyle='#f4ebd8';c.fillRect(-2,-2,W+4,H+4);
    c.fillStyle='#26532b';c.font='79px Impact,Arial Narrow,sans-serif';c.textAlign='center';
    c.fillText(text,W/2,84,W-49)
   },(d-.106)*Math.cos(a),3.328,(d-.106)*Math.sin(a),w-.009,.922,-half-a,[j/n,0,(j+1)/n,1])
  }
  for(let j=0;j<8;j++){
   const angle=mid+spread*((j+.5)/8-.5),w=d*spread/8;
   const a=-half-angle;
   r.box(d*Math.cos(angle),5.097,d*Math.sin(angle),w+.03,2.421,.115,steel,a);
   const poster=['Lunch','Eat local','Choose green','Our shared table','No straws','Reuse','Bring a cup','Say no'][j];
   r.graphic('dkposter'+j,172,249,(c,W,H)=>{
    const dark=j===1||j===2,ink=dark?'#fff8e5':'#33433d';
    c.fillStyle=dark?'#203531':'#fffaf0';c.fillRect(-3,-3,W+6,H+6);
    c.fillStyle=ink;c.textAlign='center';
    if(j<=2){
     c.font='bold 22px Georgia';c.fillText(poster,W/2,35,W-16);
     sketch(c,54,93,48,j);
     sketch(c,114,149,57,3+j);
     if(j===0)sketch(c,37,176,28,4);
     c.fillStyle=ink;c.font='bold 12px Arial';c.fillText('AT THE DECK',W/2,232,W-13)
    }else{
     const lines=[['Share a table','Thank you for','welcoming others'],['Reduce waste','Take only what','you can finish'],['Reusable trays','Please return','your crockery'],['Refill your cup','One less single','use container'],['Skip the straw','A small step for','a cleaner campus']][j-3];
     c.fillStyle=j>=6?'#973b49':'#253834';c.font='bold 21px Georgia';
     c.fillText(lines[0],W/2,54,W-12);
     c.fillStyle='#748d73';c.fillRect(51,75,70,2);
     c.lineWidth=3;c.strokeStyle=j===7?'#9c4650':'#35634f';
     if(j===5){
      for(let k=0;k<3;k++){c.beginPath();c.ellipse(86,114+11*k,36,12,0,0,tau);c.stroke()}
     }else if(j>=6){
      c.stroke(new Path2D('M66 113 H105 L99 149 H71 Z M86 134 L95 98 H112'));
      if(j===7)c.stroke(new Path2D('M63 98 L110 158'));
     }else{
      for(let f of [-1,0,1]){
       c.beginPath();c.ellipse(85+28*f,118+9*f*f,14,25,f*.812,0,tau);
       c.fillStyle=['#3d7771','#65a287','#ad8639'][1+f];c.fill()
      }
     }
     c.fillStyle='#3d5651';c.font='bold 14px Arial';
     for(let t=1;t<3;t++)c.fillText(lines[t],W/2,155+t*16,W-21);
     c.font='bold 11px Arial';c.fillText('THE  DECK',W/2,231,W-31);
     c.fillRect(40,208,W-80,1)
    }
   },(d-.067)*Math.cos(angle),5.097,(d-.067)*Math.sin(angle),w-.068,2.331,a)
  }
 }
 function build(r){
  counters(r);furniture(r);header(r)
 }
 return {build,menu,chat,menuBoard,order,service,meal,drink,sit,stall,dish,sketch,tray}
})();
