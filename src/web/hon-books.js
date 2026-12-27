'use strict';
// Small reserve collection behind the quiet area. The four short
// readings and the self-service kiosk are game content only.
const HonBooks=(()=>{
 const {F}=HonBuilding;
 const white=0xf8f6f0,light=0xdddfe0,frame=0x989ca0,steel=0x696f76,blue=0x284858,navy=0x1b395b,black=0x303034,ink=0x242b2e;
 const titles=[
  ['HSS • 01','落雨之前','从商学院出发，沿着二楼的连桥走。栏杆下边，车道绕向停车场。第一阵雨打到顶棚，声音比大楼里明快。过了两个弯，同一层的门牌从 2 换成了 2F。','mbbridge'],
  ['HSS • 02','柜台边的观察','上午的队伍留在展示柜前。有人先找三明治，有人直接去点冰咖啡。路过的学生只想知道，同学占的那桌还有没有椅子。把取餐口挪出队尾，谁走的路会最短？','mbspread'],
  ['HSS • 03','空着的一格','教学楼里没有两张相同的课表。把一整天切成每十五分钟一格，涂掉大家没空的时间，剩下的一格刚好在午饭后。带上一支笔，去自习室交换想法。','hsquiet'],
  ['HSS • 04','影子的方向','早晨，竖向遮阳板把玻璃切成一小段一小段。接近正午，它们的影子逐渐缩短。下午走到另一侧，看看墙上的大字在哪个时刻最容易读。','hssign']
 ];
 function read(r,i,loan=false){
  const [tag,t,story,where]=titles[i];
  if(which)closePanel();
  if(!openPanel('hssRead',tag+'　/　'+t,true))return;
  const content=document.createElement('article'),head=document.createElement('small'),body=document.createElement('p');
  head.textContent='肯特岗小记　·　游戏原创';
  body.textContent=story;body.style.cssText='font-size:16px;line-height:1.9;color:inherit;margin:7px 0 2px';
  content.style.cssText='padding:16px;margin:12px 0;background:#f2ebdb;color:#213747;border-left:5px solid #b36441;border-radius:0 8px 8px 0;text-align:left';
  content.append(head,body);panel.append(content);
  const dest=WalkIn.points.nus[where];
  if(dest)button(panel,'去 '+dest[0],()=>WalkIn.go(where),'row','探访');
  if(loan)button(panel,'返回借阅机',()=>kiosk(r),'row','自助借阅');
  else button(panel,'换一本',()=>read(r,(i+1)%titles.length),'row','下一册');
  button(panel,'合上书',()=>closePanel(),'row streetActive')
 }
 function kiosk(r){
  if(which)closePanel();
  if(!openPanel('hssKiosk','HSSML · 自助借阅',true))return;
  const text=document.createElement('p');
  text.textContent=r.borrow==null?'选一册校内短篇。借阅记录只在这次游戏中保留。':'已借出《'+titles[r.borrow][1]+'》。归还后可以再借一册。';
  panel.append(text);
  if(r.borrow==null){
   for(let [j,[k,t]]of titles.entries())button(panel,'借阅《'+t+'》',()=>{r.borrow=j;kiosk(r)},'row',k)
  }else{
   button(panel,'翻开阅读',()=>read(r,r.borrow,true),'row','已借出');
   button(panel,'归还这本书',()=>{r.borrow=null;kiosk(r);notice('归还成功')},'row','归还')
  }
  button(panel,'结束操作',()=>closePanel(),'row')
 }
 function stack(r,x,z,n,id){
  const step=1.21,w=.759,h=2.163,d=n*step;
  r.hit(x,F,z,w,h,d+.146);
  r.box(x,.105,z,w,.168,d,steel);
  r.box(x,1.141,z,.043,2.047,d,ink);
  for(let j=0;j<7;j++){
   const v=.222+j*.329;
   r.box(x,v,z,w,.033,d,white);
   for(let k of [-1,1])r.box(x+.371*k,v-.024,z,.03,.046,d+.017,frame)
  }
  for(let i=0;i<n;i++){
   const v=z+(i-(n-1)*.5)*step;
   if(i)r.box(x,1.192,v-.598,w-.033,1.978,.047,steel);
   for(let k=0;k<6;k++){
    const t=(id+i*3+k*7)%9===5?.847:1.163;
    r.part('spines',x,.245+k*.329+.121,v+(1.165-t)*.495,t,.244+.063*r.rand(),.57+.116*r.rand(),
     [0xfffde7,0xcad3c7,0xe5e0d8,0xf4eedc][(id+i+k)%4],r.rand()>.5?PI/2:-PI/2)
   }
  }
  for(let k of [-1,1]){
   const v=z+(d*.5+.034)*k;
   r.box(x,1.144,v,w+.04,2.265,.067,light);
   r.box(x,.184,v+k*.022,w+.059,.327,.056,steel);
   r.print.sign('HSS  '+String(id+1).padStart(2,'0'),x,1.622,v+k*.046,.712,.446,k>0?0:PI,'#f0ece4','#25405a','COLLECTION');
   const i=id%4;
   r.action(x,F,v+.144*k,1.846,'翻阅《'+titles[i][1]+'》',()=>read(r,i),.17,.329)
  }
 }
 function gate(r){
  const x=-7.851,z=.481;
  r.wall(x,-4.395,.286,5.273,0,3.093,white);
  r.wall(x,10.278,.286,15.343,0,3.052,white);
  r.box(x,2.634,z,.477,.888,4.426,white);
  r.print.sign('HSSML Collection',x+.247,2.631,z,4.349,.825,PI/2,'#f8f7f4','#252e34');
  r.print.sign('Quiet Study Area',x-.251,2.631,z,4.307,.823,-PI/2,'#f8f7f4','#253f5d');
  for(let d of [-1,1]){
   r.box(x,1.131,z+2.199*d,.298,2.256,.11,steel);
   r.box(x,1.073,z+1.968*d,.183,2.131,.421,light);
   r.part('glass',x+.016,1.077,z+1.648*d,.047,2.116,.311,0xbfdadd);
   const u=-9.313,v=z+d*1.211;
   r.box(u,.053,v,.898,.091,.275,steel);
   r.box(u,.376,v,.729,.642,.151,0x9a9da1);
   r.part('glass',u,.816,v,.642,1.113,.091,0x7a9daa);
   for(let k of [-.349,.021,.349])r.box(u+k,.722,v,.036,1.291,.096,0x575c61);
   r.box(u,1.334,v,.737,.159,.116,black);
   r.lamp(u,1.42,v,.696,.032,.116,0x2372ff);
   r.hit(u,F,v,.841,1.423,.267)
  }
  r.box(-9.301,.012,z,1.076,.019,2.663,0xc1b3a5)
 }
 function station(r){
  const x=-8.662,z=4.327;
  r.hit(x,0,z,1.071,1.78,1.725);
  r.box(x,.491,z,.94,.931,1.57,black);
  r.box(x,.997,z,1.041,.079,1.638,ink);
  r.box(x+.318,1.624,z,.258,1.832,1.533,white);
  r.lamp(x+.17,1.736,z,.058,1.164,.82,0x4266ff);
  r.box(x+.102,1.718,z,.123,1.112,.739,0x1c2633);
  r.print.sign('BORROW',x+.027,1.724,z,.661,.999,-PI/2,'#0d4484','#f0faf9','HSSML');
  r.lamp(x-.188,1.044,z,.575,.024,.624,0xfafcff);
  r.action(x-.864,0,z,1.628,'自助借阅机',()=>kiosk(r),-.427,.439);
  for(let t of [6.249,7.555]){
   r.box(x,.637,t,1.047,1.149,1.149,0xe6e6dc);
   r.box(x-.057,.953,t,1.075,.349,.957,0x50535c);
   r.box(x,1.235,t,1.174,.174,1.178,light);
   r.box(x-.014,1.393,t,.757,.149,.927,steel);
   r.box(x-.099,1.462,t,.748,.051,.703,white);
   r.lamp(x-.562,1.182,t-.312,.112,.143,.299,0x7199d7);
   for(let j=0;j<3;j++)r.box(x-.534,.314+j*.166,t,.021,.032,.831,frame);
   r.hit(x,0,t,.98,1.442,1.211)
  }
 }
 function build(s,r){
  r.spines=collectionTexture(r,'hss');gate(r);station(r);
  r.part('ashFloor',-14.918,-.054,5.579,13.955,.141,24.878,0xb19479);
  r.wall(-14.865,-7.03,13.918,.244,0,3.142,white);
  r.wall(-14.87,18.237,14.111,.336,0,3.095,white);
  r.wall(-21.617,5.421,.242,24.922,0,3.094,white);
  HonStudy.lid(r,-14.616,5.63,2.937,13.948,24.995,5,8);
  for(let j=0;j<4;j++)for(let k of [0,1])stack(r,-13.141-j*2.379,k?11.731:-.92,7,2*j+k);
  // Service table and student assistant opposite the reader gates.
  r.wood(-8.799,.564,-4.843,.998,1.172,3.786,0xc49261);
  r.hit(-8.801,0,-4.86,1.073,1.151,3.817);
  r.box(-8.808,1.16,-4.841,1.176,.092,3.852,white);
  r.box(-8.449,1.442,-4.31,.064,.396,.632,black);
  r.round(-8.463,1.267,-4.297,.042,.244,steel);
  r.print.sign('HSSML',-9.318,.665,-4.813,1.875,.527,-PI/2,'#9b6436','#f8f3e7','ASSISTANCE');
  r.npcAt('hsbooks',-8.154,0,-5.183,-PI/2,'hiker','Wei','图书馆助理','idle')
 }
 return {build,kiosk,read}
})();
