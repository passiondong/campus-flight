'use strict';
// The two exhibits are interpretations of the typewriter and open-frame
// printer in the university library's photo essay. Their placement is fictional.
const XidianArchive=(()=>{
 const teal=0x245668,ink=0x263844,alloy=0xa7b1ad,film=0x99daeb;
 const mid=2.468,Z=8.83;
 function casework(r,x,y,z,name,sub){
  r.wood(x,y+.362,z,1.294,.724,.817,0xad794b);
  r.box(x,y+.07,z,1.355,.14,.858,ink);
  r.box(x,y+.714,z,1.418,.071,.893,teal);
  r.lamp(x,y+.762,z,1.37,.022,.846,0xfff4d3);
  for(const a of [-1,1]){
   r.part('glass',x+.68*a,y+1.176,z,.012,.824,.828,film);
   r.part('glass',x,y+1.176,z+.414*a,1.36,.824,.012,film);
   r.box(x,y+1.607,z+.42*a,1.393,.054,.043,ink);
   for(const b of [-1,1])r.box(x+.684*b,y+1.182,z+.421*a,.025,.846,.025,alloy)
  }
  r.part('glass',x,y+1.589,z,1.369,.012,.819,film);
  r.label(name,x,y+.468,z+.415,1.204,.318,0,'#fbf1d5','#164453',sub);
  r.hit(x,y,z,1.385,1.64,.889);
  r.shade(x,y,z,1.513,1.043,.78,.768)
 }
 function typewriter(r,x,y,z){
  const pale=0xd6d2bf;
  r.box(x,y+.07,z,.833,.122,.664,0x7b8179);
  r.part('stone',x,y+.142,z+.064,.835,.157,.582,pale,0,.232);
  for(const a of [-1,1]){
   r.part('stone',x+a*.396,y+.147,z+.035,.068,.167,.624,pale,0,.266);
   r.box(x+a*.388,y+.24,z-.189,.082,.17,.26,alloy);
   r.box(x+a*.497,y+.29,z-.198,.071,.077,.087,ink);
   r.box(x+a*.311,y+.292,z-.04,.064,.019,.104,ink)
  }
  r.part('stone',x,y+.225,z+.149,.714,.015,.308,ink,0,.241);
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){
   const xo=(i-6)*.051+(j%2?.012:-.012);
   r.part('stone',x+xo,y+.198+.015*j,z+.268-.064*j,.045,.047,.05,i===12&&j===2?0xdf5934:0x475158,0,.22);
   r.part('stone',x+xo,y+.222+.015*j,z+.271-.064*j,.013,.003,.007,0xf2eddc,0,.22)
  }
  r.box(x,y+.164,z+.323,.392,.028,.038,ink);
  r.box(x,y+.28,z-.193,.92,.091,.118,ink);
  r.box(x,y+.348,z-.128,.729,.017,.018,alloy);
  r.label('X D U',x,y+.24,z+.01,.212,.058,0,'#f8f5ee','#264953');
  const sheet=new T.Group();
  const c=canvas(420,288);c.fillStyle='#faf6e7';c.fillRect(0,0,420,288);
  c.textAlign='left';c.fillStyle='#293c48';c.font='bold 22px monospace';
  ['XIDIAN   /   LIBRARY','24.0   MHz        09:41','TEST   01    ..........','SIGNAL   RECEIVED','73   DE   XDU'].forEach((line,i)=>c.fillText(line,29,51+41*i));
  const paper=new T.Mesh(new T.PlaneGeometry(.553,.379),new T.MeshBasicMaterial({map:texture(c),side:T.DoubleSide}));
  paper.rotation.x=-.18;paper.position.set(0,.496,-.208);sheet.add(paper);
  sheet.position.set(x,y,z);r.root.add(sheet);
  let active=0;
  r.action(x,y-.78,z+1.261,1.62,'试打电文 · 机械打字机',()=>{
   active=5.2;notice('纸张送入滚筒。看字车随每个字符左移，再回到行首。')
  });
  return dt=>{
   if(!active)return;
   active=Math.max(0,active-dt);
   const q=(5.2-active)*.76923,cursor=q%1;
   sheet.position.x=x+(active?.093-.011*Math.floor(Math.min(17,cursor*20)):0);
   sheet.position.y=y+(active?.013*Math.floor(q):0);
   sheet.rotation.z=active?.006*Math.sin(Math.floor(q*20)*15):0
  }
 }
 function printer(r,x,y,z){
  const steel=0x3f4c50;
  r.wood(x,y+.032,z,.946,.063,.679,0xb18452);
  r.box(x,y+.09,z,.618,.052,.465,ink);
  r.box(x,y+.124,z,.541,.016,.41,0xb6b9ae);
  for(const d of [-1,1]){
   for(const b of [-1,1]){
    r.box(x+d*.334,y+.37,z+b*.238,.026,.624,.026,steel);
    r.box(x+d*.334,y+.676,z+b*.238,.064,.063,.063,ink);
    r.box(x+d*.334,y+.687,z+b*.238,.036,.061,.023,alloy)
   }
   for(const l of [.092,.697]){
    r.box(x+d*.334,y+l,z,.032,.031,.514,ink);
    r.box(x,y+l,z+d*.238,.721,.034,.036,steel)
   }
   r.box(x+d*.28,y+.345,z-.116,.022,.615,.022,alloy)
  }
  r.box(x+.426,y+.208,z-.061,.146,.263,.272,steel);
  r.lamp(x+.411,y+.25,z+.08,.089,.052,.017,0x61d5ee);
  r.round(x+.42,y+.52,z-.119,.082,.163,0x24a7dc);
  for(const t of [.424,.616])r.round(x+.42,y+t,z-.119,.101,.022,ink);
  const carriage=new T.Group(),pieces=[[0,.009,-.133,.671,.018,.02,alloy],[0,.0,-.119,.133,.087,.114,steel],[0,-.056,-.103,.032,.041,.029,0xe3993b]];
  const metal=new T.MeshStandardMaterial({color:0xffffff,roughness:.32,metalness:.43});
  const rail=new T.InstancedMesh(new T.BoxGeometry(),metal,3);
  const brick=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x1ea3ce,roughness:.42}),18);
  const m=new T.Matrix4();
  for(let i=0;i<18;i++){
   const span=.356-i*.01;
   brick.setMatrixAt(i,m.makeScale(span,.018,.211).setPosition(x,y+.146+i*.018,z-.039));
  }
  brick.computeBoundingSphere();
  for(let i=0;i<3;i++)rail.setColorAt(i,new T.Color(pieces[i][6]));
  carriage.add(rail);r.root.add(carriage,brick);
  let left=0;
  const plot=dt=>{
   left=Math.max(0,left-dt);
   const t=left?1-left/7.2:1,u=t*18,step=Math.floor(u),ramp=u-step;
   brick.count=step;
   const v=(step%2?1-ramp:ramp)-.5;
   for(let i=0;i<3;i++){
    const [a,b,c,w,h,d]=pieces[i];
    rail.setMatrixAt(i,m.makeScale(w,h,d).setPosition(a+(i?v*(.351-step*.01):0),b,c))
   }
   rail.instanceMatrix.needsUpdate=true;rail.boundingSphere=null;
   carriage.position.set(x,y+.223+.018*step,z+.078+.077*Math.sin(t*36*PI));
  };
  plot(0);rail.computeBoundingSphere();
  r.action(x,y-.78,z+1.269,1.635,'启动演示 · 3D 打印机',()=>{
   left=7.2;plot(0);notice('演示开始 · 打印头将逐层堆出一个蓝色台座')
  });
  return dt=>{if(left)plot(dt)}
 }
 function build(r,y){
  for(const d of [-1,1])casework(r,d*mid,y,Z,d>0?'3D 打印机':'机械打字机',d>0?'02   /   ADDITIVE MANUFACTURING':'01   /   TYPEWRITER');
  const type=typewriter(r,-mid,y+.78,Z),print=printer(r,mid,y+.78,Z);
  r.update=(dt,p,inside)=>{if(inside){type(dt);print(dt)}};
  r.npcAt('xidian-library',.063,y,3.829,PI,'hiker','陈老师','图书馆员');
  r.npc.at(-1).face='lin';
  for(const side of [-1,1]){
   // Ceiling luminaires in transverse aluminium trays, high above the cases.
   for(let i=0;i<5;i++){
    const z=4.119+i*2.871;
    for(let j=0;j<2;j++){
     const x=side*(4.477+j*6.828);
     if(Math.hypot(x,z)>18.49)continue;
     r.box(x,7.841,z,3.932,.142,.681,0xb3b5af);
     r.lamp(x,7.755,z,3.801,.036,.551,0xfff9e7);
     for(let h of [-1,0,1])r.box(x+1.012*h,7.732,z,.025,.02,.55,alloy)
    }
   }
   for(let i=0;i<7;i++)r.wood(side*(.209+i*.085),.712,5.373,.048,.968,.059,0xb88757);
   for(let i=0;i<3;i++){
    r.box(side*(.513+i*.237),1.358,4.769,.171,.032,.233,i===1?teal:0x823e32);
    r.box(side*(.513+i*.237),1.377,4.769,.165,.012,.224,0xe5d8b1)
   }
  }
  r.label('读者服务',0,.781,5.412,1.373,.381,0,'#fffaf1','#185363','INFORMATION');
  for(let n=-4;n<=4;n++){
   const x=n*2.884,len=Math.sqrt(19.11**2-x*x)-2.96;
   r.box(x,7.947,2.872+len*.5,.041,.035,len,0xa29e97)
  }
 }
 function chat(p,say,bye){
  if(p.id==='xidian-library'){
   say('今天的展柜在大厅正中。你想试试会移动的字车，还是看打印头一点点堆出模型？',[
    ['看看打字机',()=>WalkIn.go('xtype')],['看看 3D 打印机',()=>WalkIn.go('xprint')],
    ['想找本书',()=>say('两侧的书架都能翻阅。想看钟塔的话，从窗边往右走，出门沿路去礼仪广场。',[['去钟塔',()=>WalkIn.go('clock')],bye])],bye]);
   return true
  }
  if(!/^xread[ABC]$/.test(p.id||''))return false;
  say(p.id==='xreadB'?'我在找一本关于无线电的书。窗边有座，坐下再聊？':'这边安静一点。你看窗外，骑车的人一过，影子就从书页上扫过去了。',[['去门口看看',()=>WalkIn.go('xbikes')],bye]);
  return true
 }
 return {build,chat}
})();
