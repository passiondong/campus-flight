'use strict';
// Reading floors at Kent Ridge. Public floor maps set the room sequence.
// Upholstery, counters, shelf marks and displays are original game details.
const KentReading=(()=>{
 const white=0xebeae3,ink=0x302f30,trim=0x464744,stone=0xdadbd8,oak=0xc49363,wood=0x9c704e,soft=0xddd8ce,
  red=0xba2727,sea=0x3b6876,navy=0x203047,silver=0x8f928d,amber=0xe0b443,light=0xfff1ca;
 const {cup,laptop,rail,glazing,line}=EducationCentre;
 const turn=Math.PI*.5;
 function sticker(r,name,sub,x,y,z,w,h,angle=0,color='#173247',fg='#fcf5df'){
  r.box(x,y,z,w+.044,h+.04,.083,0x383f42,angle);
  r.print.sign(name,x+Math.sin(angle)*.047,y,z+Math.cos(angle)*.047,w,h,angle,color,fg,sub)
 }
 function lid(r,x,z,w,d,H,tones=white,kind='lining'){
  r.panel(x,z,w,d,H,.143,tones,kind)
 }
 function array(r,x,z,a,b,h,dx=3.827,dz=3.336,slim=false){
  for(let j=0;j<a;j++)for(let i=0;i<b;i++){
   const u=x+j*dx,v=z+i*dz;
   r.box(u,h+.007,v,slim?.23:.444,.084,1.226,0x8f8c81);
   r.lit(u,h-.036,v,slim?.154:.401,1.176,0xfffdfa);
   if(i%3===1&&j%2===0){
    r.box(u+1.246,h+.002,v,.618,.035,.624,0x686665);
    for(let k=0;k<5;k++)r.box(u+1.246,h-.022-.003*k,v,.569-k*.088,.032,.569-k*.088,0x97958b+0x090909*k)
   }
  }
 }
 function swivel(r,x,y,z,a,col,occupied=false){
  r.round(x,y+.071,z,.226,.13,0x37393b);
  r.part('scoop',x,y+.041,z,1.064,1.031,1.052,col,-a);
  r.hit(x,y,z,.721,.918,.763,false,a);
  r.shade(x,y,z,.813,.789,.803,.433);
  if(!occupied)r.action(x,y,z,1.643,'休闲椅入座',()=>Venues.sit(r.v(x,y+1.237,z),r.site.angle+a,true),.172,.291)
 }
 function ottoman(r,x,y,z){
  const colors=[0x8a9da1,0x8a9da1,0x2a7180,0x2a7180,0xcb9c37,0xcb9c37,0xecd05e,0xecd05e,0xb55239,0xb55239,0xdb886a,0xdb886a,0x85aecb,0x85aecb,0x4195c4,0x4195c4];
  r.round(x,y+.085,z,.583,.166,0x484345);
  r.part('drum',x,y+.276,z,.521,.361,.521,0x77b1cc);
  for(let j=0;j<16;j++){
   const a=tau*j/16;
   r.part('soft',x+.542*Math.sin(a),y+.287,z+.542*Math.cos(a),.226,.351,.38,colors[j],a)
  }
  r.round(x,y+.453,z,.351,.044,0x529bb9);
  r.hit(x,y,z,1.286,.558,1.286);
  r.shade(x,y,z,1.222,1.213,.657,.67)
 }
 function island(r,x,y,z,pale=false){
  r.part('drum',x,y+.009,z,3.218,.015,2.568,0x414043);
  r.part('drum',x+.545,y+.011,z-.408,2.944,.016,2.806,0x414043);
  for(let i=0;i<4;i++){
   const a=i*PI/2+.362+.157*Math.sin(i*2.134);
   swivel(r,x-1.631*Math.sin(a),y+.013,z+1.628*Math.cos(a),a,pale?amber:red)
  }
  ottoman(r,x,y+.036,z)
 }
 function seats(r,x,y,z,a,tone,w=2.387){
  const c=Math.cos(a),s=Math.sin(a);
  const make=(u,h,v,W,H,D,col,k='soft')=>r.part(k,x+u*c-v*s,y+h,z+u*s+v*c,W,H,D,col,-a);
  for(let k of [-1,1])for(let m of [-1,1])make(k*(w*.434),.163,m*.328,.066,.327,.047,ink,'stone');
  make(0,.266,0,w,.096,.811,trim,'stone');
  make(0,.636,.372,w,.821,.188,tone);
  for(let k of [-1,1]){
   make(k*w*.237,.419,0,w*.464,.227,.76,tone);
   const u=x+k*w*.237*c,v=z+k*w*.237*s;
   r.action(u,y,v,1.539,'在沙发上休息',()=>Venues.sit(r.v(u,y+1.271,v),r.site.angle+a,true),.13,.191)
  }
  r.hit(x,y,z,w,.963,.882,false,a);r.shade(x,y,z,w,.946,.677,.592)
 }
 function signBoard(r,key,x,y,z,a,name){
  const c=Math.cos(a),s=Math.sin(a);
  r.part('stone',x,y+1.17,z,1.27,2.28,.169,0x453e37,a);
  r.hit(x,y,z,1.28,2.284,.226,false,-a);
  for(let i of [-1,1])r.box(x+i*.546*c,y+.084,z-i*.546*s,.126,.169,.714,ink,a);
  r.graphic(key,294,511,(g,w,h)=>{
   g.fillStyle='#f4f1e9';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#163651';g.fillRect(0,0,w,117);
   g.fillStyle='#efe9db';g.font='bold 27px Arial';g.fillText('NUS',21,38);
   g.fillStyle='#d6934a';g.font='bold 26px Georgia';g.fillText(name,21,82,w-42);
   for(let [j,t]of ['Quiet reading','Main shelves','Project rooms','Discussion','BookBridge','Library foyer'].entries()){
    g.fillStyle=j%2?'#e9e5db':'#f9f8f1';g.fillRect(0,122+j*62,w,62);
    g.fillStyle='#c36431';g.font='bold 28px Arial';g.fillText('0'+(6-j),18,165+j*62);
    g.fillStyle='#153444';g.font='21px Arial';g.fillText(t,75,163+j*62,193)
   }
  },x+.088*s,y+1.169,z+.088*c,1.196,2.163,a)
 }
 function lozenge(r,x,y,z,w,d,h,col,rot=0){r.part('soft',x,y+h/2,z,w,h,d,col,rot)}
 function welcome(r,x,y,z){
  function guide(){
   if(!openPanel('clbDirectory','中央图书馆　·　楼层导览',true))return;
   const hint=document.createElement('p');
   hint.className='streetTag';hint.textContent='选一个目的地，或到大厅电梯前'+(matchMedia('(pointer:coarse)').matches?'点选楼层。':'按 X 选层。')+'中文馆可经五层转 LP3 到达。';panel.append(hint);
   for(let [id,title,sub]of [
    ['bookbridge','二层 · BookBridge','仅游戏内虚拟参观'],['clstudy','三层 · 讨论区','小组学习桌'],['cldigital','四层 · 数字学习空间','投影空间与研讨室'],
    ['clstack','五层 · 馆藏书架','书架与阅览区'],['clquiet','六层 · 安静阅览区','临窗自习桌'],['cllift','一层 · 电梯','步行或选择楼层'],
    ['chlib','中文图书馆 · 入口','六层圆环门，毗邻工程学院天桥'],['chlcase','东南亚特藏','五层 · 连接中文馆'],
    ['cltech','Tech Central','四层 · 数字学习区']
   ])button(panel,title,()=>WalkIn.go(id),'row',sub)
  }
  r.wall(x,z,5.239,1.237,y,1.024,0xa67a54,'wood');
  r.box(x,y+1.039,z,5.454,.129,1.379,white);
  r.lit(x,y+.984,z+.638,5.26,.083,0xffdda3);
  r.box(x,y+.136,z+.625,5.232,.201,.047,0x64412e);
  for(let side of [-1,1]){
   const u=x+side*1.531;
   r.box(u,y+1.153,z,.545,.048,.293,0x575557);
   r.box(u,y+1.317,z,.068,.362,.075,iron);
   r.box(u,y+1.496,z,.614,.378,.084,ink);
   r.print.sign('NUS',u,y+1.486,z+.048,.302,.156,0,'#272a29','#eeeeee');
   r.box(u,y+1.146,z-.407,.592,.053,.174,ink)
  }
  sticker(r,'Service Desk','NUS   /   CENTRAL LIBRARY',x,y+2.481,z,3.928,.642);
  for(let s of [-1,1])r.round(x+s*1.644,y+2.951,z,.019,.827,trim);
  r.npcAt('clbGuide',x+.45,y,z-1.107,PI,'walker','Lee','图书馆服务台');
  r.action(x,y,z+.647,2.671,'查看图书馆楼层导览',guide,-.63,.381);
  indoorPot(r,x-3.28,y,z-.411)
 }
 const iron=0x515957;
 function coop(r,y){
  const front=18.061;
  r.wall(23.186,4.877,.317,32.402,y,3.644,0x5c412f,'wood');
  r.floor(20.703,4.855,5.301,31.568,y+.031,.163,0x69655f,'wood');
  glazing(r,[[front,-10.882],[front,20.142],[23.311,20.142]],y,y+3.389,1.71,0x4a4843,null,false);
  r.box(front,y+3.046,4.632,.183,.592,31.687,navy);
  r.box(front-.064,y+2.773,4.632,.103,.032,31.691,0xc5612c);
  r.print.sign('NUS CO-OP',front-.101,y+3.066,-2.056,4.284,.491,-turn,'#152e48','#ffffff');
  r.print.sign('CAFÉ',front-.101,y+3.066,13.407,2.364,.469,-turn,'#152e48','#fff4d2');
  for(let i=0;i<5;i++){
   const z=-9.266+i*3.092;
   r.box(22.688,y+1.552,z,.837,2.967,2.847,0x514537);
   for(let j=0;j<4;j++){
    r.wood(22.192,y+.246+j*.597,z,.718,.084,2.701,0xbf9168);
    if(j<3)r.part('spines',22.311,y+.522+j*.597,z,2.608,.462,.317,0xe3ddce,turn);
    else for(let a=0;a<6;a++){
     const u=z-1.087+a*.434;
     r.wood(22.19,y+2.238,u,.219,.316,.296,a%2?0xa7bdb7:0xd2d4be)
    }
   }
   r.lit(21.238,y+3.299,z,.161,1.884)
  }
  for(let j=0;j<9;j++){
   const z=-8.993+1.531*j;
   r.wood(19.745,y+.411,z,.716,.812,1.489,0x7a6352);
   r.box(19.741,y+.848,z,.814,.076,1.517,stone);
   const tone=[0x233951,0xebe4d2,0x604435,0x821735,0x314c68][j%5];
   r.part('soft',19.753,y+1.397,z,.396,.836,.695,tone);
   for(let k of [-1,1])r.part('soft',19.746,y+1.615,z+k*.404,.362,.317,.291,tone,0,-k*.551);
   r.print.sign('NUS',19.539,y+1.471,z,.543,.211,-turn,j%5===1?'#eee7d7':'#142f46',j%5===1?'#123850':'#f5eadf');
   r.round(19.751,y+1.916,z,.103,.292,0x74553a)
  }
  r.wood(19.815,y+.501,13.037,.976,1.009,12.291,0x956343);
  r.box(19.748,y+1.073,13.047,1.165,.149,12.325,0x453a32);
  for(let j=0;j<4;j++){
   const z=8.611+j*2.538;
   r.print.sign(['ESPRESSO','TEA','BREAD','SANDWICH'][j],22.718,y+2.411,z,2.163,.836,-turn,'#39342f','#ffecca','C E N T R A L    /    L I B R A R Y');
   r.box(19.626,y+1.373,z,.64,.447,.889,0x48423a);
   r.box(19.633,y+1.638,z,.672,.092,.941,0x989891);
   for(let i=0;i<3;i++)cup(r,19.534,y+1.683,z-.313+i*.316,i%2===0);
   r.round(19.462,y+2.74,z,.015,1.213,ink);
   r.part('drum',19.461,y+2.194,z,.242,.311,.242,0xc08843);
   r.lit(19.463,y+2.032,z,.354,.334,0xffe09d)
  }
  for(let j of [-1,1]){
   r.box(20.607,y+1.72,5.371+j*.122,4.791,3.452,.106,navy);
   r.lit(20.252,y+3.393,12.666,.274,11.961,light)
  }
  r.npcAt('clbCafe',20.724,y+.024,12.322,-turn,'hiker','Felix','咖啡店员');
  for(let j=0;j<12;j++){
   const z=-10.253+j*2.187;
   r.round(16.367,y+.511,z,.029,.979,silver);
   r.round(16.367,y+.046,z,.186,.091,iron);
   if(j>0)r.box(16.366,y+.893,z-1.088,.043,.062,2.186,0x8f1a2a)
  }
  r.hit(16.36,y,1.761,.151,.955,24.254)
 }
 function lobby(r,y){
  // The entrance is double height. Between the mezzanine and shops the
  // lower white grid carries linear lamps and square air diffusers.
  for(let [x,z,w,d]of [[8.635,2.421,23.034,29.402],[-.769,22.523,45.468,9.041],[-1.046,17.381,45.916,1.515],[-24.319,3.142,2.627,30.918]]){
   lid(r,x,z,w,d,y+3.513,0xd4d1c4)
  }
  array(r,-1.051,-10.884,6,9,y+3.478,3.741,3.294);
  array(r,-22.188,19.346,12,3,y+3.472,3.957,3.157);
  // Leaves room at the side doors for the automatic glass to slide.
  for(let i of [-1,1])for(let j=0;j<5;j++){
   let x=i*(2.715+4.311*j);
   for(let k=0;k<3;k++){
    r.wood(x,y+3.486,28.722+k*1.04,4.154,.242,.062,0xb49c76);
    if(k===0)r.lit(x,y+3.356,28.75,1.694,.062,0xffe4b5)
   }
  }
  coop(r,y);
  // Low-backed red chairs, dark islands on a light carpet, seats around
  // a square column, and a red queue tape parallel to the shop windows.
  r.floor(9.438,2.711,13.955,29.241,y+.025,.096,0xb9ad95,'carpet');
  island(r,9.337,y+.031,10.97);
  island(r,8.892,y+.031,-6.697);
  r.frame(11.713,1.177,1.226,1.184,y,3.573,0xf2efe9);
  for(let k of [-1,1]){
   const z=1.177+k*1.118;
   lozenge(r,11.72,y+.215,z,3.793,.928,.236,0x72675d);
   r.box(11.731,y+.143,z,3.487,.211,.713,ink);
   r.hit(11.721,y,z,3.729,.566,.881);
   const px=k<0?11.704:10.694;
   r.action(px,y,z,1.448,'在长椅休息',()=>Venues.sit(r.v(px,y+1.239,z+k*.247),r.site.angle+(k<0?0:PI),true),.086,.243)
  }
  welcome(r,4.291,y,-1.466);
  sticker(r,'01','CENTRAL LIBRARY',4.491,y+1.674,17.613,.872,.881);
  r.wall(4.492,17.476,.981,.214,y,3.461,white);
  r.print.sign('Central Library',4.519,y+2.576,17.601,2.88,.378,0,'#163651','#fffcf2');
  for(let i of [-1,1]){
   for(let j=0;j<4;j++){
    let x=i*(1.167+j*1.028);
    if(i>0&&j===3)continue;
    r.box(x,y+.541,17.61,.247,1.016,1.012,0x929393);
    r.box(x,y+1.059,17.603,.261,.069,1.037,ink);
    r.lit(x,y+1.11,18.016,.152,.095,0x95fcc7);
    r.hit(x,y,17.614,.239,1.097,1.012)
   }
   seats(r,i*7.382,y,30.358,0,0xab3134,3.334);
   lozenge(r,i*10.332,y+.059,30.015,1.486,.817,.48,0x675542);
   r.hit(i*10.332,y,30.015,1.486,.581,.817);
   r.part('drum',i*7.859,y+.007,30.034,4.199,.012,1.664,0x494344);
   indoorPot(r,i*4.538,y,31.034)
  }
  signBoard(r,'stackindex',-4.246,y,28.581,.692,'Library Guide');
  r.box(-3.988,y+2.828,20.49,5.432,.424,.234,navy);
  r.print.sign('←   LIFT      /      STAIR  6',-3.998,y+2.821,20.628,4.565,.36,0,'#203047','#fff2ca');
  for(let x of [-5.98,-1.963])r.round(x,y+3.179,20.49,.012,.643,iron);
  // Low service and phone area beside the lift, with two working tables.
  for(let j of [-1,1]){
   const x=j<0?-22.71:18.898;
   seats(r,x,y,28.961,0,j<0?red:0x487270,3.368);
   indoorPot(r,x+1.996,y,28.792)
  }
  for(let i=0;i<2;i++){
   const x=-22.367+i*2.51;
   studyChair(r,x,y,21.746,-1);
   r.box(x,y+.737,22.342,2.459,.063,.772,oak);
   for(let k of [-1,1])r.box(x+k*.943,y+.346,22.344,.063,.673,.579,trim);
   r.hit(x,y,22.297,2.473,.813,1.092);
   r.action(x,y,21.718,1.461,'在桌前自习',()=>Venues.sit(r.v(x,y+1.242,21.781),r.site.angle+PI),.15,.245);
   if(i!==1)laptop(r,x,y+.773,22.269,-1)
  }
  r.npcAt('clb0',-6.428,y,26.521,.457,'walker','Tara','图书馆读者');
  r.npcAt('clb1',13.734,y,16.411,1.278,'hiker','Ren','等同学的读者');
  r.npcAt('clb2',-5.317,y,26.411,-.421,'hiker','Ada','读书会成员','look_around');
  r.npcAt('clb3',11.967,y+.022,2.593,PI,'walker','Joy','阅读区的同学','reading');
  Object.assign(r.npc.at(-1),{seated:true,face:'ye',desk:'book',deskTop:.678,bookZ:.513});
  // A low reading ledge, far enough forward to leave both knees free.
  r.round(11.971,y+.045,3.293,.244,.072,trim);
  r.round(11.971,y+.363,3.293,.047,.647,iron);
  lozenge(r,11.964,y+.633,3.192,.856,.512,.064,oak);
  r.hit(11.961,y,3.21,.844,.721,.493);
  r.box(11.967,y+.706,3.134,.427,.021,.288,0x516c79);
  for(let k of [-1,1])r.box(11.967+k*.106,y+.72,3.134,.206,.019,.28,0xfaf0dd);
  Object.assign(r.npc.find(t=>t.id==='clb0'),{face:'maya'});
  Object.assign(r.npc.find(t=>t.id==='clb1'),{face:'jay'})
 }
 // A half-round upholstered shell on four exposed legs. The back and
 // the armrests are one curve and have no square corner at the join.
 function tubShell(){
  const shape=new T.Shape(),n=12;
  for(let j=0;j<=n;j++){
   const a=-1.872+3.744*j/n;
   shape[j?'lineTo':'moveTo'](Math.sin(a)*.446,-Math.cos(a)*.411)
  }
  for(let j=n;j>=0;j--){
   let a=-1.872+3.744*j/n;
   shape.lineTo(Math.sin(a)*.366,-Math.cos(a)*.329)
  }
  shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:.512,bevelThickness:.028,bevelSize:.021,bevelSegments:1});
  g.rotateX(-turn);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   let t=clamp(p.getY(i)/.51,0,1);
   p.setY(i,p.getY(i)-t*.196*clamp(.634-p.getZ(i)*1.8,0,1));
   p.setZ(i,p.getZ(i)+t*.037)
  }
  return g.computeVertexNormals(),g
 }
 function tub(r,x,y,z,a,tone,reader=null,small=false){
  const s=Math.sin(a),c=Math.cos(a),scale=small?.867:1;
  for(let i of [-1,1])for(let j of [-1,1]){
   let u=(i*.26*c-j*.23*s)*scale,v=(i*.26*s+j*.23*c)*scale;
   r.beam([x+u*1.143,y,z+v*1.143],[x+u,y+.288,z+v],.034,0x626461)
  }
  r.part('tub',x,y+.264,z,scale,1,scale,tone,-a);
  r.part('cushion',x+.037*s,y+.349,z-.037*c,.373*scale,.196,.356*scale,tone,-a);
  r.part('cushion',x+.053*s,y+.405,z-.053*c,.37*scale,.099,.36*scale,tone,-a);
  r.hit(x,y,z,.799*scale,.774,.735*scale,false,a);r.shade(x,y,z,.74,.718,.73,.474);
  if(reader)reader(x,y,z,a);
  else r.action(x,y,z,1.547,'在扶手椅上休息',()=>Venues.sit(r.v(x,y+1.227,z),a+r.site.angle,true),.144,.21)
 }
 function tea(r,x,y,z,base=0){
  for(let i=0;i<3;i++){
   let a=base+i*tau/3+.19;
   tub(r,x-1.326*Math.sin(a),y,z+1.326*Math.cos(a),a,base>.74?0x78655b:0xe2ab26)
  }
  r.round(x,y+.207,z,.043,.414,0x656560);
  r.round(x,y+.037,z,.237,.071,trim);
  r.round(x,y+.44,z,.374,.067,white);r.hit(x,y,z,.686,.514,.697);
  r.box(x,y+.491,z,.244,.03,.169,0x225563,.227)
 }
 function openBook(r,x,y,z,dir=1){
  r.box(x,y+.016,z,.461,.032,.299,0x66564b);
  for(let k of [-1,1]){
   let u=x+k*.111;
   r.part('stone',u,y+.038,z,.216,.018,.291,0xfff4d9,0,0,k*.088);
   for(let j=0;j<7;j++){
    const dz=z+dir*(.027*j-.096),w=.137+.029*Math.cos(j*37.022);
    r.part('stone',u,y+.049,dz,w,.003,.004,j?0x8a7e6f:navy,0,0,k*.088)
   }
  }
 }
 function readerAt(r,x,y,z,a,id,name){
  r.npcAt(id,x,y,z,a,id.endsWith('b')?'hiker':'walker',name,'图书馆读者','reading');
  Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.791,bookZ:.534})
 }
 function desk(r,x,y,z,mode=0,reader=null){
  const cool=mode===1,w=mode===2?1.741:2.313,d=mode===2?1.229:1.268;
  const metal=cool?0x545454:trim;
  r.hit(x,y,z,w,.791,d);r.shade(x,y,z,w,d,.473,.764);
  r.box(x,y+.667,z,w-.093,.108,d-.093,cool?0x282727:0x8b6a53);
  r.part(cool?'stone':'wood',x,y+.739,z,w,.064,d,cool?0x494341:0xdfb886);
  for(let q of [-1,1]){
   const l=x+q*w*.426;
   r.box(l,y+.381,z,.064,.675,.061,metal);
   r.box(l,y+.071,z,.069,.053,d-.114,metal);
   for(let j of [-1,1])r.box(l,y+.032,z+j*d*.354,.098,.047,.075,ink)
  }
  for(let k of [-1,1])for(let dir of [-1,1]){
   const u=x+k*w*.244,v=z+dir*(d*.5+.319),rot=dir>0?0:PI;
   const guest=reader&&k===1&&dir>0;
   if(cool){
    studyChair(r,u,y,v,dir);r.hit(u,y,v,.482,.946,.484);
    if(!guest)r.action(u,y,v,1.373,'坐下自习',()=>Venues.sit(r.v(u,y+1.236,v),r.site.angle+rot),.067,.12)
   }else tub(r,u,y,v,rot,mode===0?0x147a89:0x987457,guest?()=>{}:null,true);
   const b=v-dir*.545;
   if(guest){readerAt(r,u,y,v,rot,...reader);openBook(r,u,y+.774,b)}
   else if(r.rand()>.819)laptop(r,u,y+.774,b,dir);
   else if(r.rand()>.581)r.box(u,y+.798,b,.329,.048,.221,r.rand()>.5?red:0x53727e,r.rand()-.5);
   if(r.rand()>.839){
    r.round(u+.357,y+.872,z+dir*.193,.047,.199,0x4a879b);
    r.round(u+.357,y+.985,z+dir*.193,.043,.031,navy)
   }
  }
 }
 function pod(r,x,y,z,n,title,d=6.667){
  // The glass partition fronts are offset for a clear way in. Two
  // trapezoidal tops meet along the short edge of the worktable.
  const w=6.831,U=x+w/2,V=z+d/2,F=z-d/2;
  r.panel(x,z,w,d,y+.024,.02,0xc49820,'carpet');
  r.wall(x-w/2,z,.158,d,y,3.431,white);
  r.wall(U,z,.158,d,y,3.431,white);
  r.wall(x,V,w+.113,.187,y,3.431,0x866747,'wood');
  glazing(r,[[x-1.294,F],[U,F]],y,y+3.344,1.546,iron,null,false);
  const door=x-2.383;
  sticker(r,title+' '+n,'CENTRAL LIBRARY',x+.911,y+1.708,F-.05,1.936,.51,PI,'#304356');
  for(let k of [-1,1])r.box(door+k*.986,y+1.342,F,.123,2.684,.127,iron);
  r.box(door,y+2.954,F,2.067,.682,.184,stone);
  r.box(x+.983,y+.846,F,4.561,.074,.084,white);
  r.box(U-.145,y+1.899,z+.299,.151,1.571,2.708,ink);
  r.box(U-.242,y+1.899,z+.299,.048,1.449,2.596,0x15212b);
  r.box(x-3.347,y+1.626,z,.092,1.519,d-.501,0xd8d9d4);
  r.box(x-3.291,y+1.618,z,.022,1.458,d-.593,0xf6f6ee);
  r.box(x-3.241,y+.89,z,.094,.046,d-.633,iron);
  for(let j=0;j<4;j++)r.box(x-3.243,y+.928,z+j*.191,.035,.039,.153,[ink,red,navy,0x19845e][j]);
  for(let j=0;j<8;j++){
   const u=x-2.884+j*.82;
   r.box(u,y+.556,V-.376,.807,1.085,.521,white);
   r.box(u+.313,y+.919,V-.666,.026,.164,.041,iron)
  }
  r.box(x,y+1.115,V-.379,w,.072,.703,soft);r.hit(x,y,V-.371,w,1.164,.761);
  r.lit(x,y+3.313,z,1.168,1.147);
  joint(r,x,y+.015,z-.18,n%3===2)
 }
 function joint(r,x,y,z,empty=false){
  r.part('hex',x,y+.737,z,1.38,.071,.97,0xfdfcf6);
  r.box(x,y+.773,z,.008,.004,1.641,silver);
  r.hit(x,y,z,2.354,.777,1.571);r.shade(x,y,z,2.173,1.564,.487,.79);
  for(let k of [-1,1]){
   for(let v of [.241,.724]){
    const u=x+k*v;
    r.box(u,y+.394,z,.076,.65,.086,stone);
    r.box(u,y+.103,z,.101,.094,1.245,white);
    for(let j of [-1,1])r.part('cushion',u,y+.053,z+j*.554,.052,.077,.052,ink)
   }
   for(let j of [-1,1]){
    const u=x+k*.54,v=z+1.115*j;
    studyChair(r,u,y,v,j);r.hit(u,y,v,.494,.932,.483);
    r.action(u,y,v,1.491,'坐在讨论桌前',()=>Venues.sit(r.v(u,y+1.264,v-.031*j),r.site.angle+(j>0?0:PI)),.093,.177);
    if(empty)continue;
    if(r.rand()>.623)laptop(r,u,y+.774,z+j*.497,j);
    else if(r.rand()>.55)r.box(u,y+.792,z+j*.516,.323,.049,.239,k>0?sea:oak,.175*j)
   }
  }
 }
 function phoneBooth(r,x,y,z){
  r.wall(x,z-.793,1.724,.135,y,2.482,0x505665);
  for(let k of [-1,1])r.wall(x+.791*k,z,.155,1.613,y,2.498,navy);
  lid(r,x,z,1.758,1.677,y+2.445,ink,'stone');
  r.lit(x,y+2.424,z,.473,.327);
  r.box(x,y+1.267,z-.473,1.456,.082,.476,oak);
  r.print.sign('PHONE',x,y+2.519,z+.845,.813,.173,0,'#293950','#fcf7e6');
  r.round(x,y+.422,z+.014,.067,.817,iron);
  r.round(x,y+.83,z+.014,.292,.148,amber);
  r.hit(x,y,z+.031,.526,.977,.511);
  r.action(x,y,z+.177,1.36,'在隔音间坐下',()=>Venues.sit(r.v(x,y+1.696,z+.039),r.site.angle,true))
 }
 function headers(r,y,i,txt){
  const parts=[[-22.926,-12.663,21.716,2.205],[-22.926,2.205,-12.866,11.24],[-5.216,2.205,21.716,11.24],[-22.926,11.24,21.716,48.954]];
  const low=r.levelY+3.458;
  for(let [u,v,a,b]of parts){
   const x=(u+a)/2,z=(v+b)/2,w=a-u,d=b-v;
   // Leave the lift car and both stair flights open above and below.
   if(v!==2.205||u> -7)r.panel(x,z,w,d,y-.024,.041,i===4?0x928775:i===5?0x656359:i===6?0x898071:0xb1a99a,i===4?'fleck':'carpet');
   lid(r,x,z,w,d,low,0xe3e0d7)
  }
  array(r,-21.233,-10.401,12,4,low-.035,3.72,3.448,true);
  array(r,-3.761,3.968,7,3,low-.035,3.786,3.406,i===5);
  array(r,-21.233,13.931,12,11,low-.035,3.721,3.192);
  for(let j of [-17.186,-8.274,2.724,11.77,21.008])for(let z of [-7.19,1.157,15.309]){
   if(j< -14&&z===15.309||j> -10&&j<8&&z>12||j===-8.274&&z===1.157)continue;
   r.box(j,y+1.685,z,.613,3.462,.602,white);
   r.box(j,y+.056,z,.637,.126,.626,0x847b71)
  }
  // A readable number and use at right angles to the lift exit.
  sticker(r,'0'+i,'CENTRAL LIBRARY',-13.594,y+1.732,14.14,.786,.724);
  const name=txt.toUpperCase();
  for(let k of [0,PI]){
   sticker(r,name,'0'+i+'    /    NUS LIBRARIES',-10.442,y+2.78,17.809+Math.cos(k)*.066,4.714,.673,k)
  }
  for(let u of [-12.36,-8.524])r.round(u,y+3.243,17.812,.016,.529,trim);
  r.print.sign('LIFT   ←',-13.61,y+2.528,14.187,1.196,.336,0,'#363733','#f9f0e5');
  // Raised colours on the floor meet the original slab. None of these
  // inserts alters the step or the ramp collider.
  r.panel(-.812,18.787,44.215,1.61,y+.019,.009,0xa49b87,'carpet');
  r.box(-.812,y+.031,17.981,44.211,.009,.044,0xe5bd83);
  r.box(-.812,y+.031,19.583,44.211,.009,.044,0xe5bd83)
 }
 function discuss(r,y){
  // Tall glass-fronted study rooms and two rows of blue chairs along
  // the park. The central cross aisle is kept clear for access.
  for(let i=0;i<2;i++)pod(r,-19.067+i*7.044,y,-3.132,2-i,'Discussion Room',6.677);
  phoneBooth(r,2.841,y,-3.776);
  for(let i=0;i<4;i++){
   for(let j=0;j<5;j++){
    const z=23.041+5.647*j;
    desk(r,[-20.269,-14.518,-7.987,-2.211][i],y,z,1,i===1&&j===1?['cldA','Jack']:i===2&&j===3?['cldb','Ari']:null)
   }
  }
  for(let j=0;j<12;j++){
   const z=-8.821+j*4.853;
   desk(r,18.694,y,z,0,j===6?['cldC','Suki']:null);
   if(j===5||j===8||j===1)indoorPot(r,20.834,y,z+2.269)
  }
  for(let j=0;j<5;j++){
   const z=22.926+5.587*j;
   desk(r,12.478,y,z,1);
   if(j!==4)tea(r,6.998,y,z,j===1?1.176:0)
  }
  for(let j=0;j<4;j++){
   const z=-9.391+6.301*j;
   for(let x of [6.98,14.038])desk(r,x,y,z,1)
  }
  for(let j=0;j<3;j++)seats(r,-1.916,y,-8.489+8.627*j,turn,0x486772);
  tea(r,-7.841,y,-6.451,.967);
  r.npcAt('cldD',4.931,y,23.822,.918,'walker','Ann','小组讨论的同学');
  r.npcAt('cldE',3.511,y,22.899,-2.518,'hiker','Leo','小组讨论的同学','look_around')
 }
 function projects(r,y){
  // The row by the Forum windows is made up of small project rooms.
  for(let j=0;j<5;j++)pod(r,-19.13+j*7.014,y,44.986,j+1,'Project Room',7.161);
  // Lockers and an open workbench opposite the outside lift.
  for(let j=0;j<3;j++){
   const u=18.19+j*.974;
   r.wall(u,46.793,.957,.864,y,2.264,navy);
   for(let i=0;i<5;i++){
    r.box(u,y+.309+i*.416,46.339,.922,.391,.057,0xa7bfbe);
    r.box(u+.34,y+.31+i*.416,46.291,.067,.092,.051,iron)
   }
  }
  sticker(r,'Lockers','04   /   PROJECT ROOMS',19.212,y+2.41,46.468,2.443,.533,PI);
  for(let j=0;j<3;j++){
   const x=-19.098+7.504*j;
   joint(r,x,y,24.107);joint(r,x+2.738,y,30.871,true);
   joint(r,x-.047,y,36.063)
  }
  for(let j=0;j<3;j++){
   const z=22.993+j*4.413;
   r.wall(-21.764,z,.049,2.498,y+.945,1.472,white);
   r.box(-21.789,y+.923,z,.327,.072,2.597,silver);
   for(let k of [-1,1]){
    let v=z+k*1.229;
    r.box(-21.729,y+1.219,v,.073,2.372,.091,silver);
    r.box(-21.747,y+.144,v,.778,.061,.101,silver);
    for(let d of [-1,1])r.round(-21.747+d*.323,y+.066,v,.058,.139,ink)
   }
  }
  for(let j=0;j<3;j++){
   const x=8.288+j*5.14;
   joint(r,x,y,24.144,j===1);joint(r,x,y,29.233,j===0);
   if(j!==2)joint(r,x,y,37.768)
  }
  for(let j=0;j<5;j++){
   const z=-8.41+j*5.274;
   seats(r,17.734,y,z,-turn,j%2?0x9b482a:0xb22526,3.624);
   for(let v of [-.843,.843]){
    r.round(16.804,y+.408,z+v,.06,.771,silver);
    r.round(16.804,y+.07,z+v,.317,.107,trim);
    r.box(16.804,y+.748,z+v,.837,.078,1.609,white);
    r.hit(16.804,y,z+v,.822,.792,1.583)
   }
   if(j<4)joint(r,11.702,y,z+2.737);
   if(j<4)joint(r,5.873,y,z,j===2)
  }
  for(let i=0;i<5;i++){
   let z=31.279+i*1.128;
   if(i!==2){
    r.box(17.553,y+.51,z,.946,1.018,.236,silver);
    r.box(17.553,y+1.058,z,.983,.081,.257,ink);r.hit(17.553,y,z,.982,1.123,.242)
   }
  }
  r.box(17.563,y+2.637,33.531,.167,.622,5.98,navy);
  r.print.sign('Central Library',17.655,y+2.662,33.532,5.379,.591,turn,'#203047','#f7f1e8','L4     /     DIGITAL SCHOLARSHIP');
  for(let z of [30.864,36.322])r.round(17.566,y+3.184,z,.018,.596,iron);
  for(let i=0;i<2;i++)pod(r,-19.013+7.142*i,y,-3.49,6+i,'Project Room');
  r.npcAt('clpA',6.808,y,25.856,1.916,'walker','Victoria','项目组同学');
  r.npcAt('clpB',8.604,y,26.399,-.994,'hiker','Darren','项目组同学','look_around')
 }
 function furnish(s,main,ctx,i,name,fill,north=false){
  class Reading extends ctx.Room{
   recipe(){return north?'clbWBS1':'clbRead1'}
   contains(p){return north?p.z< -12.787&&p.z> -81.88&&p.x> -29.374&&p.x<42.89&&p.y>=this.levelY&&p.y<this.levelY+4.102:super.contains(p)}
   geometry(k){
    if(k==='tub')return tubShell();
    if(k==='cushion')return new T.CylinderGeometry(.99,1,1,14);
    if(k==='hex')return new T.CylinderGeometry(1,1,1,6).rotateY(PI/6);
    return super.geometry(k)
   }
   update(dt,p){
    // A concrete floor separates these rooms. Hide distant floors
    // when inside the building, retain the next one around each stair.
    const h=p.y-this.levelY-1.827;
    if(north){
     if(p.y<6.77||p.z>13.84||Math.abs(h)>9.643||Math.abs(h)>4.22&&p.z> -77&&p.z< -15&&p.x> -7&&p.x<39)this.root.visible=false;
     return
    }
    const nearby=p.x> -23.16&&p.x<21.84&&p.z> -12.37&&p.z<49.062;
    if(nearby&&Math.abs(h)>5.91||p.z<53.2&&p.z> -12.43&&Math.abs(p.x)<26.76&&p.y<7.583||
       h< -4.37||h>13.861||Math.abs(h)>6.39&&quality===0)this.root.visible=false
   }
   grain(k){
    if(north){const material=KentNorth.grain(k);if(material)return '{'+material+'}'}
    if(k==='fleck')return super.grain('carpet')+`
     vec2 s=roomPos.xz*vec2(4.26,1.);vec2 tile=floor(s+vec2(0.,.541*floor(s.x)));
     float tone=fract(sin(dot(tile,vec2(18.74,52.341)))*9187.4);
     float side=fract(cos(dot(tile.yx,vec2(321.14,2.788)))*14571.9);
     diffuseColor.rgb*=mix(vec3(.943,.828,.795),vec3(1.362,1.222,.786),step(.774,side));
     diffuseColor.rgb*=.638+tone*.623;
    `;
    if(k==='tub'||k==='cushion')return super.grain('soft');
    return super.grain(k)
   }
   illuminate(k){
    return super.illuminate(k)+'outgoingLight=mix(outgoingLight,outgoingLight*1.12+diffuseColor.rgb*.045,.8);'
   }
  }
  const y=ctx.floors[i-1],r=new Reading(s,'Central Library  /  '+name,north?127:91,north?11.31:-.592,north?-43.31:18.731,y);
  if(north)r.viewBounds=[6,y+1.67,-46,36.579,36.693];
  r.spines=main.spines;
  if(!north)headers(r,y,i,name);
  fill(r,y+.025);
  r.finish()
 }
 const readings=[
  ['A','建筑手记','树荫里的教室','站在室内看窗外，先看到的是一排柱子。雨后，栏杆在地上留下亮线。走到柱子背后，风从对面山坡吹过来，连廊成了第二间教室。','erc'],
  ['B','设计手记','两块遮阳板','沿着工程楼走一小段路，试着让屋檐挡住太阳。近处的一排遮阳板慢慢重叠，后面却露出第二层窗。看同一面墙，站的位置不同，光影就不同。','e4'],
  ['C','城市手记','树下的餐桌','午餐时，最先坐满的总是靠近树的那几桌。树下的空地铺着石砖，坐下只听得见树冠里的鸟，回头才看见咖啡馆已经排起长队。','finefood'],
  ['D','藏书手记','一座书桥','沿着书墙向前走。阳光从书脊间照进来，投在木板上的光点连成了线。抬头看，天花板上的肋条也一直延伸到玻璃窗边。','bookbridge']
 ];
 function read(j){
  const [key,type,title,copy,walk]=readings[j],entry=WalkIn.points.nus[walk];
  if(which==='clbVolume')closePanel();
  if(!openPanel('clbVolume','05　/　校园手记　·　'+key,true))return;
  const note=document.createElement('div');
  note.style.cssText='background:#eee7d7;color:#382f24;text-align:left;padding:16px 19px;border-left:5px solid #436257;border-radius:2px 7px 7px 2px;line-height:1.85;margin:8px 0 13px';
  const sub=document.createElement('small'),h=document.createElement('h3'),p=document.createElement('p');
  sub.textContent=type+'   /   游戏原创短篇';
  h.style.cssText='color:#403c2d;margin:3px 0 5px';h.textContent=title;
  p.style.cssText='color:inherit;line-height:1.81;margin:6px 0 0';p.textContent=copy;
  note.append(sub,h,p);panel.append(note);
  if(entry)button(panel,'前往文中地点',()=>WalkIn.go(walk),'row',entry[0]);
  button(panel,'读下一篇',()=>read((j+1)%readings.length),'row');
  button(panel,'合上书',closePanel,'row streetActive')
 }
 function range(r,x,y,z,n,i){
  const step=1.118,h=2.294,w=.812,d=step*n,a=z-d*.5,b=z+d*.5,dark=0x113f38;
  r.hit(x,y,z,w,h,d+.132);r.shade(x,y,z,w,d,.924,.769);
  r.box(x,y+.062,z,w,.112,d,ink);
  r.box(x,y+1.176,z,.039,h,d,0x312e2b);
  for(let j=0;j<=6;j++){
   r.box(x,y+.136+j*.354,z,w,.043,d,dark);
   if(j<6)r.box(x,y+.105+j*.354,z,w+.012,.012,d,0x668c79)
  }
  for(let j=0;j<n;j++){
   const v=a+step*(j+.5);
   if(j)r.box(x,y+1.142,v-step*.5,w-.016,h,.039,dark);
   for(let k=0;k<6;k++){
    const span=r.rand()<.82?1.077:.558+r.rand()*.422;
    const H=.287+r.rand()*.038;
    r.part('spines',x,y+.157+k*.354+H*.5,v+(1.078-span)*.5,span,H,.654+.121*r.rand(),[0xfffcf2,0xf7e4c4,0xe1eff1,0xc6d3cb][Math.floor(4*r.rand())],r.rand()>.5?turn:-turn)
   }
  }
  for(let k of [-1,1]){
   const v=z+k*(d*.5+.033);
   r.wood(x,y+1.164,v,w+.027,2.311,.081,0xc89765);
   r.box(x,y+.061,v+k*.033,w+.039,.12,.054,trim);
   const nr=readings[i%4][0]+' '+(i+1);
   r.print.sign(nr,x,y+1.607,v+k*.049,.607,.464,k>0?0:PI,'#487050','#f9f0d5','05   ·   CENTRAL');
   r.action(x,y,v+.12*k,1.723,'翻阅校园手记 · '+nr,()=>read(i%4),.152,.193)
  }
 }
 function stacks(r,y){
  // The carpet is interrupted by ochre wood under the shelving runs.
  // A low aisle and cross-aisle remain open to both sets of windows.
  r.panel(-.68,34.611,43.987,27.646,y-.002,.009,0xc29968,'wood');
  r.panel(.286,23.879,41.814,4.274,y+.007,.009,0x45494a,'carpet');
  r.panel(.431,19.362,10.338,11.544,y+.008,.009,0x46494b,'carpet');
  for(let j=0;j<14;j++){
   const x=-19.848+j*2.905;
   range(r,x,y+.012,36.531,15,j);
   if(j<13)for(let k=0;k<6;k++)r.lit(x+1.441,y+3.167,29.053+k*3.095,.152,1.625,0xfff1cd)
  }
  for(let k of [-1,1]){
   // Orient two close runs toward the central reading seats.
   range(r,.421+k*5.024,y+.012,16.308,8,k<0?14:15);
   r.box(.417+k*3.964,y+1.623,18.911,.731,3.394,.751,white);
   r.hit(.417+k*3.964,y,18.917,.741,3.348,.752);
   r.shade(.417+k*3.964,y,18.916,.758,.757,.79,.681)
  }
  for(let [x,z,a,col]of [[-2.517,14.537,1.953,0xf0ac1f],[-2.653,18.041,1.954,0x96a355],[3.316,19.51,-2.112,0xe4e2db],[-1.471,24.058,1.839,0xdedbd0],[3.612,23.74,-1.106,amber]])tub(r,x,y+.017,z,a,col);
  // Diagonal fluorescent fittings over the seating bay with exposed
  // ducts, cable trays and short pairs of drop rods.
  for(let j=0;j<5;j++){
   const z=13.413+3.046*j;
   for(let k of [-1,1]){
    let a=k*.396,x=.14+k*2.086;
    r.box(x,y+2.966,z,2.186,.173,.236,iron,a);
    r.part('lamp',x,y+2.876,z,2.003,.037,.184,0xfffcf1,a);
    for(let d of [-1,1])r.round(x+Math.cos(a)*d*.813,y+3.212,z-Math.sin(a)*d*.813,.013,.485,iron)
   }
  }
  r.box(-.046,y+3.227,15.32,1.267,.394,24.724,0xb2b2aa);
  for(let j=0;j<12;j++)r.box(-.047,y+3.212,4.062+j*2.028,1.293,.413,.056,silver);
  for(let j=0;j<3;j++)r.box(1.177+j*.213,y+3.207,15.278,.181,.183,24.743,0x95968c);
  for(let j of [-1,1])phoneBooth(r,-10.273+j*1.299,y,-1.538);
  for(let j=0;j<5;j++)desk(r,18.392,y,-7.456+j*5.724,0,j===3?['clrC','Mia']:null);
  for(let j=0;j<4;j++)desk(r,8.767,y,-8.317+j*6.982,1,j===2?['clrb','Ravi']:null);
  for(let x of [-18.92,-10.785,-2.583])studyTable(r,x,y,-8.992,1);
  tea(r,-.387,y,-.597,.877);
  r.npcAt('clstacks',11.284,y,32.573,1.454,'walker','Sam','找书的同学','look_around')
 }
 function quiet(r,y){
  // A quieter high floor. Short amber and grey lounge clusters in front
  // of the worktables, reading booths beside the park, partitions under
  // the overhead strips. The central aisle leads to the Forum windows.
  for(let k of [-1,1]){
   for(let j=0;j<3;j++)tea(r,k*6.793,y,23.244+j*4.822,j%2===1?.837:.167);
   for(let i=0;i<2;i++){
    const x=(i+1)*k*5.096;
    for(let j=0;j<3;j++)desk(r,x,y,36.359+j*4.387,1,j===0&&k<0&&i===0?['clq1','Jo']:null)
   }
  }
  for(let j=0;j<6;j++){
   const z=22.171+4.579*j;
   for(let x of [-19.492,-13.727,14.68])desk(r,x,y,z,1);
   desk(r,19.453,y,z,0,j===4?['clqb','Aaron']:null)
  }
  for(let j=0;j<7;j++){
   const z=-9.046+j*4.193;
   desk(r,18.602,y,z,0,j===4?['clq2','Tao']:null);
   desk(r,7.41,y,z,1)
  }
  // Individual carrels. At eye height there is a slit between the lid
  // and back screen so the outside and neighbours remain visible.
  for(let j=0;j<10;j++){
   const z=-7.902+j*2.058;
   r.wall(13.631,z,.102,2.051,y,1.361,0x02655f,'stone');
   r.wood(12.97,y+.726,z,1.313,.078,1.991,oak);
   r.hit(12.972,y,z,1.334,.796,1.995);
   r.box(13.421,y+.917,z,.102,.29,1.967,0x759595);
   r.box(12.91,y+.713,z-1.016,1.462,1.442,.061,0xa97d52);
   r.box(13.375,y+1.38,z,.481,.063,1.967,oak);
   r.lit(13.219,y+1.342,z,.084,1.212,0xfff4d1);
   tub(r,12.069,y,z,turn,0x206777,null,true)
  }
  phoneBooth(r,2.811,y,-7.214);
  for(let j=0;j<3;j++){
   const x=-19.872+j*7.706;studyTable(r,x,y,-8.816,-1);
   studyTable(r,x,y,-3.471,-1,j===0?{id:'clq3',name:'Jackie'}:null)
  }
  for(let j=0;j<9;j++){
   const x=-18.179+j*4.372;
   r.box(x,y+.737,48.267,4.339,.091,.861,0xa37751);
   r.hit(x,y,48.234,4.36,.784,.888);
   for(let u of [-1.411,0,1.411]){
    studyChair(r,x+u,y,47.41,-1);r.hit(x+u,y,47.411,.491,.961,.506);
    r.action(x+u,y,47.413,1.377,'在窗前自习',()=>Venues.sit(r.v(x+u,y+1.247,47.435),r.site.angle+PI),.091,.176);
    r.box(x+u,y+.35,48.504,.078,.774,.278,trim);
    if(r.rand()>.711)laptop(r,x+u,y+.788,48.002,-1)
   }
  }
  sticker(r,'Quiet Reading Area','06    /    NUS LIBRARIES',-.633,y+2.761,25.584,4.363,.611,PI,'#275245');
  for(let k of [-1,1])r.round(-.633+1.871*k,y+3.228,25.544,.016,.546,silver);
  for(let x of [-2.376,1.352])indoorPot(r,x,y,25.622)
 }
 function build(s,r,ctx){
  r.spines=collectionTexture(r,'nus');
  lobby(r,ctx.L);
  furnish(s,r,ctx,3,'Discussion Areas',discuss);
  furnish(s,r,ctx,4,'Project Rooms',projects);
  furnish(s,r,ctx,5,'Main Shelves',stacks);
  furnish(s,r,ctx,6,'Quiet Reading',quiet)
 }
 return {build,furnish,sticker,desk,tub,tubShell,range,joint,array,pod,phoneBooth,read,openBook,readerAt}
})();
