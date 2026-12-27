'use strict';
// The collection side of Level 2 is separated from the 24-hour wing.
// Bookcases share an atlas tile. The four cards below are very short
// original campus vignettes rather than reproductions of library holdings.
const MedStacks=(()=>{
 const {L,linen,steel,white,grey,coal}=MedLibrary;
 const {label,strip,ceiling}=MedSurface;
 const ink=0x27353d,iron=0x233538,oak=0xc69161,pine=0x204536,blue=0x205078,ivory=0xe8e5d7;
 const y=L[1];
 const writing=[
  ['01','黑板上的小岛','图书馆角落的白板上有人画了一座岛。早上还是光秃秃的，到下午多了三座桥、一条虚线和一只弓背的猫。闭馆前，最后一个人添了座图书馆。','mscafe'],
  ['02','窗边的位置','有一张桌子总是空到下午四点。那时树影正好盖到插座，一位背着网球拍的读者才拔下耳机，把手边的水壶挪到窗台。','msquiet'],
  ['03','归还','书从门口的小槽滑下去，碰到软垫，轻轻响了一声。搬家时才发现，那张夹在里面的食堂小票，跟着书一起留在了肯特岗。','msreturn'],
  ['04','旋梯','在一层看不全这条楼梯。往上走一圈，入口又回到视线里。楼下的脚步声变轻了，隔着玻璃，还能看见同伴把书摊在圆桌上。','mswhite']
 ];
 function catalogue(r,n=-1){
  if(which)closePanel();
  const id=r.mslLoan;
  const choose=Number.isInteger(n)&&n>=0,book=writing[n];
  if(!openPanel('mslCard',choose?'校园小记 · '+book[1]:'医学与科学图书馆 · 自助借阅',true))return;
  const p=document.createElement('p');
  p.textContent=choose?book[2]:(id==null?'选四本游戏原创小记中的一本，带到安静区慢慢读。':'正在借阅《'+writing[id][1]+'》。可在本机或一楼还书箱归还。');
  p.style.cssText='font-size:15px;line-height:1.82;padding:1em;background:#f3eee2;color:#243035;border-radius:4px;border-left:4px solid #a77248';panel.append(p);
  if(!choose){
   for(let [i,row] of writing.entries())button(panel,'《'+row[1]+'》',()=>catalogue(r,i),'row',row[0]+'　·　'+(id===i?'已借':'翻阅'));
  }else{
   if(id==null)button(panel,'借走这一本',()=>{r.mslLoan=n;closePanel();notice('已借《'+book[1]+'》　·　可前往三楼安静区阅读')},'row streetActive','游戏借阅');
   if(WalkIn.points.nus[book[3]])button(panel,'去看看文中的地方',()=>WalkIn.go(book[3]),'row',WalkIn.points.nus[book[3]][0]);
   button(panel,'换一本',()=>catalogue(r),'row','书目')
  }
  if(id!=null)button(panel,'归还《'+writing[id][1]+'》',()=>drop(r),'row','归还');
  button(panel,choose?'合上书':'离开',()=>closePanel(),'row')
 }
 function drop(r){
  const n=r.mslLoan;if(which)closePanel();
  if(n==null){notice('还书箱　·　可到二楼自助借阅机挑一本小记');return}
  r.mslLoan=null;notice('已归还《'+writing[n][1]+'》')
 }
 function spines(g,w,h){
  const colours=['#e2d3ad','#8a3642','#7c8a8c','#f5f1e7','#88b0b3','#4c6e83','#dee3d8','#8f815c','#2f4e4e','#15455a','#7e8662','#142b3f'];
  let sd=168301;
  const v=()=>(sd=sd*16807%2147483647)/2147483647;
  g.fillStyle='#122e22';g.fillRect(-2,-2,w+4,h+4);
  const d=h/5;
  for(let k=0;k<5;k++){
   const base=d*(k+1)-4;
   for(let i=6;i<w-12;){
    let a=4+v()*8,b=d*(.53+.326*v());
    if(v()>.947){i+=a*1.64;continue}
    g.fillStyle=colours[Math.floor(v()*colours.length)];
    g.fillRect(i,base-b,a,b);
    g.fillStyle='#ffffff8b';g.fillRect(i+1,base-b,1,b);
    g.fillStyle='#0b242d70';g.fillRect(i+a-1.5,base-b,1.47,b);
    g.fillStyle='#f9f7e9';g.fillRect(i+.3,base-11,a-.6,8);
    g.fillStyle='#001c2c98';g.fillRect(i+1,base-9,a-2,1.27);
    for(let t=0;t<4;t++)g.fillRect(i+1,base-b+6+4*t,a-2.4,1.67);
    i+=a+.56
   }
   g.fillStyle='#668573';g.fillRect(0,base,w,1.7);
   g.fillStyle='#26402e';g.fillRect(0,base+1,w,3.7);
   g.fillStyle='#faf6d5';g.fillRect(19,base,19,3)
  }
 }
 function range(r,x,z,count,i){
  const d=count*1.522,w=.774;
  r.wall(x,z,w,d,y,1.864,pine);
  r.box(x,y+1.873,z,.804,.048,d+.084,0x213e33);
  for(let j=0;j<=count;j++){
   const v=z-d/2+j*1.522;
   r.wood(x,y+.95,v,.799,1.901,.054,j===0||j===count?oak:pine)
  }
  for(let k of [-1,1]){
   for(let j=0;j<count;j++){
    const v=z-d/2+(j+.5)*1.522;
    r.graphic('msl-v1',307,394,spines,x+k*.392,y+.994,v,1.474,1.724,k*PI/2);
    if(j===1)r.action(x+k*.647,y,v,1.274,'翻阅书架',()=>catalogue(r,(j+i+(k===1?0:2))%4),.243)
   }
   r.print.sign('RBR   '+String(i+1).padStart(2,'0'),x,y+1.63,z+k*(d/2+.033),.686,.216,k===1?0:PI,'#204d3f','#f2eee3')
  }
 }
 function gate(r){
  const h=y;
  for(let i=0;i<3;i++){
   const z=8.428+i*1.164;
   r.box(-7.967,h+.521,z,1.539,1.032,.146,0x677074);
   r.hit(-7.967,h,z,1.584,1.052,.177);
   r.part('metal',-7.966,h+1.041,z,1.532,.058,.181,0xa6aaac);
   for(let d of [-1,1]){
    r.box(-7.966+d*.536,h+1.083,z,.311,.035,.142,ink);
    r.lamp(-7.966+d*.56,h+1.114,z,.057,.02,.056,0x5e8dff)
   }
  }
  for(let k of [-1,1])r.box(-7.968+k*1.05,y+.017,9.566,.05,.012,2.337,0xf6c653);
  r.box(-3.726,y+.701,10.589,.197,1.362,1.413,0x242c32);
  r.box(-3.726,y+1.572,10.589,.127,1.227,1.991,coal);
  r.print.sign('Welcome',-3.648,y+1.568,10.589,1.922,1.181,PI/2,'#476b87','#faffee','Digital Front Desk');
  r.box(-3.721,y+.094,10.589,.796,.088,1.648,steel);
  // The consultation counter is in the short projection over the entrance.
  r.wall(-1.946,12.856,6.447,1.026,y,.976,0xcfa275,'wood');
  r.box(-1.946,y+.991,12.855,6.597,.061,1.088,white);
  label(r,'Library Desk',-1.965,y+.615,12.33,2.486,PI);
  for(let x of [-3.471,-.018]){
   r.box(x,y+1.245,12.818,.053,.471,.049,steel);
   r.box(x,y+1.439,12.818,.682,.421,.066,0x282e33)
  }
  r.npcAt('msldesk',-.524,y,14.194,0,'walker','Harper','图书馆助理');
  r.action(-1.944,y,11.514,1.363,'查看馆藏小记',()=>catalogue(r),-.139);
  for(let x of [-4.119,-1.846,.461]){
   r.box(x,y+2.257,16.746,.113,.892,.062,white)
  }
  ceiling(r,-1.942,13.096,L[2],7.682,8.626,3,3,1);
  r.action(7.624,0,5.799,1.53,'使用还书箱',()=>drop(r),-.321);
  r.wall(13.093,23.091,14.521,23.401,y,4.134,0xcfcfc4);
  label(r,'Library Staff',5.817,y+1.612,14.184,2.198,-PI*.5)
 }
 function self(r){
  for(let j=0;j<2;j++){
   const x=-17.417+j*2.743,z=-13.927;
   r.box(x,y+.419,z,.601,.814,.556,coal);
   r.box(x,y+.864,z,1.037,.081,.861,0x203034);
   r.box(x,y+1.223,z-.161,.527,.773,.103,j?0x299d9d:0x6453b2);
   r.box(x,y+1.23,z-.104,.473,.639,.022,ink);
   r.print.sign('NUS',x,y+1.313,z-.077,.388,.427,0,j?'#145d62':'#404779','#f9f3eb','CHECK OUT');
   r.lamp(x,y+.929,z+.168,.397,.017,.272,j?0xa2ffde:0xeed8ff);
   r.hit(x,y,z,.942,1.617,.798);
   r.action(x,y,z+.966,1.627,'使用自助借阅机',()=>catalogue(r),-.49)
  }
  r.wall(-16.007,-14.528,5.184,.221,y,4.239,white);
  label(r,'Self-check',-16.037,y+2.343,-14.377,2.615);
  r.wall(-20.915,-5.338,1.106,2.319,y,1.067,0x92969a);
  r.box(-20.914,y+1.229,-5.614,.992,.409,1.361,white);
  r.box(-20.917,y+.778,-5.32,1.136,.174,2.315,coal)
 }
 function collection(s,r){
  for(const [i,t] of [[0,[-18.72,-6.578,4]],[1,[-15.559,-6.578,4]],[2,[-12.554,-6.578,4]],[3,[-18.139,2.528,4]],[4,[-15.224,2.527,4]],[5,[-12.326,2.536,4]],[6,[-19.231,15.4,5]],[7,[-15.795,15.4,5]],[8,[-22.539,15.4,5]]])range(r,...t,i);
  for(let i=0;i<3;i++){
   let z=23.665+4.322*i,x=-19.45-1.31*i;
   r.desk(x,z,4.674,1.489,.756,0xeae3d5);
   r.hit(x,y,z,4.657,.772,1.477);
   for(let j of [-1,0,1])for(let k of [-1,1])HonStudy.chair(r,x+1.33*j,y,z+1.059*k,k,i===0&&j===1&&k<0?['msls','Noor']:null)
  }
  for(let [x,z,w,d] of [[-14.168,-4.578,11.441,21.84],[-17.493,9.213,13.28,6.448],[-19.76,17.218,10.716,10.281],[-21.533,28.123,9.284,11.147]]){
   strip(r,x,y,z,w,d,0xe4dac9);ceiling(r,x,z,L[2],w,d,Math.floor(w/3.24),Math.round(d/3.288))
  }
 }
 function build(s,r){r.deck=y;gate(r);self(r);collection(s,r)}
 return {catalogue,drop,build}
})();
