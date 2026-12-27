'use strict';
// A wood-panelled dais, angled acoustic panels, a single roll-down
// screen and deep light troughs, after the BIZ walking tour. Screens
// start blank like the photographs. All teaching material is original.
const BizPodium=(()=>{
 const off=0xf0ece2,taupe=0xc3b9af,silver=0xb7b9b8,blue=0x1b304a,slate=0x3d4445,
  black=0x24272b,wood=0x9c6338,teak=0x84512a,brass=0xaf8c53;
 function dais(r){
  const w=r.fan?5.886:r.id===19?6.929:6.528,d=w*.562,h=3.622;
  const front=r.fan?5.016:r.id===18?7.174:8.658;
  const head=r.fan?6.946:7.161;
  for(let k of [-1,1]){
   const u=(r.fan?4.02:r.id===18?5.398:4.7)*k;
   if(r.fan){
    r.wood(u,1.279,.221,1.541,2.563,.196,teak);
    for(let i of [-1,1])r.wood(u+.377*i,1.265,.321,.735,2.449,.076,wood);
    r.box(u,1.165,.389,.033,.661,.094,silver);
    r.print.sign('EXIT',u,2.779,.339,.731,.254,0,'#006649','#eeffee')
   }
   const high=3.022,span=r.id===19?3.193:r.fan?1.477:2.119;
   const x=k*(w*.5+span*.5-.199);
   r.wood(x,(head+high)*.5,.224,span,head-high,.153,wood);
   for(let j=0;j<3;j++)r.box(x,(head+high)*.5,.309+(j===1?.013:0),span*.964,.021,.018,teak);
   for(let j=1;j<5;j++)r.box(x+(j/5-.5)*span,(head+high)*.5,.302,.016,head-high,.025,teak);
   r.box(u,4.888,.536,.365,1.081,.399,black);
   r.box(u,4.898,.748,.318,1.024,.046,slate);
   if(!r.fan)continue;
   // Sloping cheek panels above the doors.
   const pt=(u,h,v=.017)=>[k*(front+.7071*u-.393-v*.7071),h,.7071*u+.369+v*.7071];
   r.part('fabric',...pt(2.133,3.133,-.129),4.288,6.199,.124,0x897669,-k*PI*.25);
   for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const h=1.211,u=i*1.056+.543;
    r.part('fabric',...pt(u,.643+j*h),1.037,1.187,.129,(j+i)%3?0xc7b8a6:0xb8a999,-k*PI*.25)
   }
   for(let i=0;i<5;i++)r.wood(...pt(.019+i*1.056,3.087,.103),.033,6.033,.05,teak,-k*PI*.25);
   for(let j=0;j<6;j++)r.wood(...pt(2.136,.041+j*1.211,.104),4.27,.032,.046,teak,-k*PI*.25);
  }
  for(let j=0;j<9;j++)r.wood((j-4)*w/9,head/2,.179,w/9-.025,head,.127,wood);
  r.box(0,h,.294,w+.208,d+.177,.071,slate);
  r.box(0,h+d*.5+.142,.347,w+.374,.241,.273,off);
  r.box(0,h-d*.5-.094,.338,w+.163,.111,.119,black);
  // Wide lectern, wheeled worktable and microphone.
  for(let i of [-1,1]){
   const x=-.534+i*.494;
   r.wood(x,.424,2.194,.96,.832,.71,teak);
   r.wood(x,.469,2.572,.881,.678,.066,wood);
   r.box(x,.067,2.582,.846,.092,.027,slate)
  }
  r.wood(-.534,.876,2.203,2.094,.076,.86,wood);
  r.hit(-.538,0,2.203,2.089,.963,.851);
  r.box(-.599,.925,2.129,.672,.048,.247,black);
  r.box(-.617,1.069,2.399,.049,.313,.048,silver);
  r.part('stone',-.613,1.247,2.396,.621,.342,.072,black,0,.183);
  r.beam([-1.301,.937,2.345],[-1.2,1.281,2.124],.021,black);
  r.beam([-1.218,1.286,2.121],[-1.184,1.328,2.035],.041,slate);
  const x=1.212;
  r.wood(x,1.032,2.051,1.283,.083,.828,wood);
  r.wood(x,.508,2.293,1.152,1.021,.142,teak);
  for(let k of [-1,1])r.box(x+.555*k,.504,2.054,.059,1.019,.657,silver);
  r.box(x,.71,2.372,.975,.377,.033,blue);
  r.print.sign('LT'+r.id,x,.712,2.411,.967,.359,0,'#233b58','#f5e8d5','N U S');
  r.hit(x,0,2.024,1.239,1.083,.791);
  EducationCentre.laptop(r,x,1.086,2.168,-1);
  for(let j=0;j<4;j++){
   const x=-1.721+j*.925;
   r.part('felt',x,.493,1.216,.475,.114,.452,j%2?0x873738:0x425573);
   r.part('mould',x,.786,.991,.511,.513,1,j%2?0x873738:0x425573,PI);
   r.box(x,.224,1.196,.096,.463,.126,slate);
   r.hit(x,0,1.215,.505,1.041,.593)
  }
  const boardX=r.fan?4.581:r.id===18?3.817:6.715;
  for(let k of [-1,1]){
   r.box(boardX+k*.711,1.061,1.596,.048,2.12,.061,slate);
   r.box(boardX+k*.711,.088,1.596,.074,.087,.621,black)
  }
  r.box(boardX,1.645,1.613,1.576,1.232,.086,silver);
  r.box(boardX,1.646,1.669,1.517,1.166,.045,0xf6efdc);
  r.box(boardX,1.03,1.681,1.498,.038,.153,black);
  r.hit(boardX,0,1.599,1.601,2.355,.236);
  for(let k=0;k<3;k++)r.box(boardX-.531+.191*k,1.068,1.719,.121,.038,.037,[0xac3924,black,0x273954][k]);
  return [w,d,h]
 }
 function ceiling(r){
  const {top,D}=r;
  const n=Math.ceil(D/2.482);
  for(let j=0;j<n;j++){
   const z=D*(j+.487)/n,y=top-.293,w=BizRake.width(r,z)*2-(r.fan?2.445:.799);
   r.box(0,y+.126,z,w,.242,.817,taupe);
   r.box(0,y-.025,z,w,.193,.463,off);
   for(let k of [-1,1]){
    r.box(k*w*.241,y-.107,z,w*.478,.113,.382,slate);
    r.lamp(k*w*.241,y-.136,z,w*.473,.141,.286,0xfffaeb);
    for(let i=0;i<3;i++)r.box(k*w*(.088+.117*i),y-.19,z,.043,.109,.321,slate)
   }
   if(j%2===1)for(let k of [-1,1]){
    r.box(k*w*.209,y+.223,z+.925,1.377,.093,.513,0x777570);
    for(let a=0;a<4;a++)r.box(k*w*.209,y+.163,z+.765+a*.11,1.319,.061,.035,silver)
   }
  }
  const z=D*.587;
  r.box(0,top-.484,z,.122,.968,.122,slate);
  r.box(0,top-1.073,z,.831,.264,.721,0xe1dfcf);
  r.box(.183,top-1.089,z-.385,.244,.171,.083,black);
  r.lamp(.183,top-1.081,z-.441,.119,.103,.044,0xf4f2ff);
  for(let j=0;j<5;j++)r.box(-.151,top-1.162+j*.041,z-.365,.231,.019,.026,0x747474)
 }
 const routes={
  18:['From HSS to Business','从图书馆到商学院',['HSS','Library L3','LT18','Front door','BIZ2','Level 2'],'从图书馆三楼沿着有顶的连廊直走，在尽头右转。经过 LT18 前门，到达 BIZ2 时楼层标为二楼。','hsway','bb2'],
  19:['Lunch at The Terrace','去食堂吃午餐',['BIZ2','Level 4','LT19','Rear door','COM3','The Terrace'],'从 BIZ2 四楼到 LT19 后门，走到连廊外侧，从有顶的通道去 COM3 一楼。','bb4','seadome'],
  16:['A break between classes','课间买杯咖啡',['LT16','Upper exit','Cool Spot','Coffee','COM2','Level 1'],'从 LT16 的高处出门，教室外有一家小吃店。沿着长廊往北走，能到计算机学院另一端。','ccshop','com1history'],
  17:['Two teaching blocks','商学院与计算机学院',['LT17','COM2  L1','LT19','Gallery','BIZ2','Level 4'],'从 LT17 门口横穿大厅，找到 LT19 旁的黄色顶棚。沿连廊一直走，出口在 BIZ2 四楼。','ccprint','bb4']
 };
 function projection(r,w,d,h){
  const [title,zh,labels,desc,source,target]=routes[r.id];
  const c=canvas(960,540),map=texture(c);
  const mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.name='LT '+r.id+' · illustrated walking routes';mesh.position.set(0,h,.348);r.root.add(mesh);
  let on=false;
  const draw=()=>{
   c.fillStyle=on?'#f2f1e6':'#d2cdc1';c.fillRect(0,0,960,540);
   if(on){
    c.textAlign='left';c.fillStyle='#162e4e';c.fillRect(0,0,960,102);
    c.font='bold 26px Arial';c.fillStyle='#fcf8ee';c.fillText('KENT  RIDGE     /     STUDENT  WALK',47,63);
    c.textAlign='right';c.fillStyle='#f6ad61';c.fillText('LT '+r.id,907,63);
    c.textAlign='left';c.font='bold 56px Georgia';c.fillStyle='#192d46';c.fillText(title,47,202,859);
    c.strokeStyle='#b35a21';c.lineWidth=8;c.beginPath();c.moveTo(151,318);c.lineTo(809,318);c.stroke();
    c.textAlign='center';
    for(let i=0;i<3;i++){
     const x=151+i*329;
     c.beginPath();c.arc(x,318,26,0,tau);c.fillStyle=i===1?'#b35a21':'#1b3450';c.fill();
     c.fillStyle='white';c.font='bold 26px Arial';c.fillText(String(i+1),x,327);
     c.fillStyle='#18314d';c.font='bold 39px Arial';c.fillText(labels[2*i],x,411,287);
     c.font='30px Arial';c.fillText(labels[2*i+1],x,457)
    }
   }
   map.needsUpdate=true
  };
  draw();
  function view(){
   if(!openPanel('lectureLink','LT'+r.id+'　·　'+zh,true))return;
   Journey.clearInput();on=true;draw();
   const copy=document.createElement('canvas');
   copy.width=960;copy.height=540;copy.style.cssText='display:block;width:100%;margin:10px 0 15px;border-radius:7px';
   copy.getContext('2d').drawImage(c.canvas,0,0);
   const msg=document.createElement('p');msg.textContent=desc;panel.append(copy,msg);
   for(let k of [source,target]){
    const spot=WalkIn.points.nus[k];
    if(spot)button(panel,'去 '+spot[0],()=>{closePanel();Venues.stand();WalkIn.go(k)},'row','步行视角')
   }
   button(panel,'回到座位或讲台',()=>closePanel(),'row','保留投影');
   button(panel,'关闭投影',()=>{on=false;draw();closePanel()},'row','关灯')
  }
  const key=button($('talkKey').parentElement,'看投影',view,'');
  key.hidden=true;key.id='ltProject'+r.id;
  key.style.cssText='position:absolute;right:var(--pad);top:max(112px,27%);height:42px;padding:0 16px;color:#fffaee;background:#182f4af2;border:1px solid #fff8;pointer-events:auto;font-size:14px;border-radius:12px;z-index:3';
  for(let x of [.149,-2.263])r.action(x,0,3.266,1.917,'LT'+r.id+' · 打开投影',view,-.159,.773);
  r.screen={view,update(inside,p){
   const show=!!(inside&&walking&&!mapOpen&&!which&&(Venues.seat?.lectureRoom===r.id||p.z<3.612));
   if(key.hidden===show)key.hidden=!show
  },remove(){
   key.remove();if(which==='lectureLink')closePanel()
  }};
  r.zoom=key
 }
 function build(s,r){
  const d=dais(r);
  ceiling(r);projection(r,...d)
 }
 return {build}
})();
