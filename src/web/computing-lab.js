'use strict';
// Programming Laboratories 1 & 2. The pale timber furniture and monitor
// families follow the teaching facilities photographs. The game screens
// are offline animations; they do not connect to any university system.
const ComputingLab=(()=>{
 const {B}=ComputingBasement;
 const ink=0x1c212b,oak=0xceb18a,cream=0xf2efe5,steel=0x989c9e,red=0x8a3141,navy=0x162f52,carpet=0x7d665b;
 const lo=-30.817,west=-17.237,cut=-7.986,mid=-4.744,east=15.398,tail=18.429;
 const doorX=-28.967,xFront=-5.068;
 const {partition}=ComputingLink;
 function way(r,x,z,k,a=0){
  r.buttonSign(k[0],k[1],x,B+2.649,z,2.769,.508,a)
 }
 function close(r,x,z,X,Z,names){
  const {q,t,w}=ArtsLink.axis(x,z,X,Z);
  r.hit(...q(w/2,B),w,3.862,.232,false,t);
  r.box(...q(w/2,B+1.947),w+.018,3.89,.231,cream,-t);
  r.box(...q(w/2,B+.076,.112),w,.136,.079,0x6d594b,-t);
  if(!names)return;
  for(let [j,k]of names.entries()){
   const u=w*(j+.5)/names.length;
   HonAccess.door(r,...q(u,B,.142),-t);
   r.print.sign(k,...q(u,B+2.599,.155),2.071,.302,-t,'#243850','#fffaf1');
   if(w/names.length>4){
    r.box(...q(u+1.007,B+1.387,.166),.138,.256,.093,ink,-t);
    r.box(...q(u+1.007,B+1.443,.218),.109,.059,.021,0x7bdac4,-t)
   }
  }
 }
 function lobby(s,r){
  // Long cross-corridor. Centre branch separates PL1/4 and PL2/3/5.
  close(r,cut,xFront,cut,16.42);
  close(r,cut,xFront,west,xFront,['PROGRAMMING   LAB    4']);
  close(r,cut,16.41,lo,16.41);
  close(r,mid,16.46,cut,16.46,['STORE']);
  close(r,east,xFront,mid,xFront,['PROGRAMMING    LAB    3']);
  close(r,east,3.159,east,xFront);
  close(r,mid,3.159,mid,xFront);
  close(r,mid,20.914,mid,14.637,['PROGRAMMING    LAB    5']);
  close(r,east,14.637,east,21.127);
  close(r,tail,20.999,tail,xFront,['TECHNICAL    ROOM   1','DISCUSSION   ROOM   3']);
  close(r,tail,xFront,east,xFront);
  close(r,32.463,xFront,tail,xFront,['TECHNICAL    ROOM    2','ACTIVE    LEARNING   LAB']);
  close(r,32.427,-7.617,32.427,xFront);
  for(let [l,h,z,Z]of [[cut,mid,xFront,16.39],[east,tail,xFront,21.133],[-30.901,18.352,-11.899,xFront],[18.409,32.631,-7.66,xFront]]){
   const x=(l+h)/2,v=(z+Z)/2;
   r.part('labRug',x,B-.015,v,h-l,.058,Z-z,carpet);
   if(z< -6)continue;
   ComputingFoyer.ceiling(r,l,h,z,Z,B,3.443,2.78)
  }
  ComputingFoyer.ceiling(r,-30.712,18.383,-5.941,-5.006,B);
  close(r,-30.774,-12.813,-15.035,-12.813,['STUDENT   AREA','DISCUSSION   ROOM    2']);
  close(r,-7.926,-12.806,3.628,-12.806,['TECH    HANGOUT']);
  close(r,3.59,-12.81,18.288,-12.81,['NETWORKING    LAB']);
  close(r,18.274,-17.178,18.274,-12.75);
  r.box(-11.463,B+3.566,-9.571,7.319,.892,.193,cream);
  way(r,-11.444,-9.508,['LIFT    ↑','COM1     /    B1']);
  ArtsLink.boards(r,18.467,B+2.799,-9.338,PI/2,2.705,['STUDENT    AREA     ↑','STAIR     /     COM1'],['LABS    ↑','LIFT   /   B1']);
  ArtsLink.boards(r,-6.45,B+2.697,-6.117,0,2.837,['←   LAB    1','LIFT    ↑'],['LAB    2     ↑','LAB    5     ↑']);
  for(let u of [-13.996,-7.891,4.086,16.674]){
   r.box(u,B+2.922,-6.933,.642,.668,.646,cream);
   r.lamp(u,B+2.588,-6.933,.403,.018,.397)
  }
  for(let z of [-10.379,-8.721])r.box(-22.353,B+1.66,z,.477,3.341,.47,0xc59d66);
  // Lower gallery turns into the open study area.
  for(let x of [2.931,-2.86])BizFoyer.plant(r,x,B,-11.785,1.556,0xa2865c);
  BizJunction.pinboard(r,8.422,-12.616,B,4.819,0);
  r.box(4.132,B+1.542,-12.643,.533,3.116,.61,0xcba678)
 }
 function room(r,id,l,h,z,Z){
  const w=h-l,d=Z-z,v=(z+Z)/2,x=(l+h)/2,first=id===1;
  const face=first?doorX:5.203;
  close(r,h,z,h,Z);close(r,l,Z,h,Z);
  if(first){
   close(r,l,z,face-1.083,z);close(r,face+1.083,z,h,z);
   r.box(face,B+2.952,z,2.204,.998,.211,cream);
   for(let f of [-1,1])r.wood(face+f*1.091,B+1.247,z,.103,2.521,.236,oak);
   way(r,face,z-.178,['PROGRAMMING    LAB    1','COM1     B–12'],PI);
   SeminarKit.exit(r,face,B+2.73,z+.214);
   SeminarKit.roomBounds(r,l,h,z,Z,B,B+3.121,[[face-1.157,z,face+1.157,z,2.469]])
  }else{
   close(r,l,z,h,z);close(r,l,z,l,face-1.061);close(r,l,face+1.061,l,Z);
   for(let f of [-1,1])r.wood(l,B+1.239,face+f*1.067,.254,2.534,.081,oak);
   r.box(l,B+2.932,face,.211,1.014,2.179,cream);
   way(r,l-.157,face,['PROGRAMMING    LAB    2','COM1     B–09'],-PI/2);
   SeminarKit.exit(r,l+.164,B+2.673,face,PI/2);
   SeminarKit.roomBounds(r,l,h,z,Z,B,B+3.156,[[l,face-1.115,l,face+1.115,2.486]])
  }
  r.part('labRug',x,B-.019,v,w-.157,.059,d-.131,first?0x665a54:0x605757);
  for(let span of [l+.161,h-.159])r.box(span,B+.066,v,.059,.138,d-.158,0x856d53);
  r.box(x,B+.063,Z-.168,w-.168,.151,.098,0x896846);
  const n=Math.round(w/.639),m=Math.round(d/.649);
  r.part('stone',x,B+3.159,v,w-.041,.177,d-.041,0xf2ede6);
  const top=B+3.073;
  for(let i=0;i<=n;i++)r.box(l+w*i/n,top,v,.013,.016,d,0x9b9488);
  for(let j=0;j<=m;j++)r.box(x,top,z+d*j/m,w,.018,.013,0xa1998a);
  for(let i=2;i<n;i+=4)for(let j=2;j<m;j+=4){
   const u=l+w*(i+.5)/n,g=z+d*(j+.5)/m;
   if((i*2+j)%24===2){
    SeminarKit.diffuser(r,u,top-.007,g);continue
   }
   r.box(u,top-.009,g,.609,.035,.607,steel);
   r.part('lamp',u,top-.038,g,.583,.033,.583,0xe8f1ff);
   for(let k=0;k<5;k++)r.box(u,top-.061,g-.191+k*.095,.592,.021,.012,steel)
  }
  // Ceiling-mounted projector, speaker boxes, screen, return door and
  // two low columns of maple acoustic panels.
  for(let j of [-1,1]){
   const p=x+j*w*.338;
   r.wood(p,B+1.586,Z-.153,1.481,3.151,.162,0xdfbe86);
   for(let i=0;i<7;i++)r.box(p-.674+.222*i,B+1.587,Z-.241,.009,3.132,.018,0x9f8660);
   const g=x+j*w*.257;
   r.box(g,B+2.538,z+.181,.361,.554,.151,ink);
   r.part('fabric',g,B+2.543,z+.268,.327,.518,.039,0x393a42);
   r.box(g,B+1.519,z+.127,1.678,1.247,.123,steel);
   r.box(g,B+1.519,z+.198,1.604,1.181,.023,0xf7f6ed)
  }
  r.box(x,B+1.844,z+.171,4.003,2.316,.112,ink);
  r.box(x,B+1.842,z+.239,3.876,2.201,.034,0xf5f3e9);
  r.box(x,B+3.033,z+.249,4.14,.087,.242,cream);
  SeminarKit.projector(r,x,top,z+4.012);
  if(first)SeminarKit.projector(r,x,top,Z-4.557,-1);
  for(let f of [-1,1]){
   r.round(x+f*1.873,top-.178,v,.026,.355,ink);
   r.round(x+f*1.873,top-.345,v,.075,.083,ink);
   r.round(x+f*1.873,top-.374,v,.042,.078,steel)
  }
  r.round(h-1.638,top-.033,Z-1.845,.107,.05,cream);
  r.part('soft',h-1.638,top-.079,Z-1.845,.084,.082,.086,0x373639);
  r.wood(x+1.439,B+.546,z+1.281,1.678,1.026,.773,oak);
  r.box(x+1.439,B+1.086,z+1.281,1.749,.081,.834,ink);
  r.hit(x+1.439,B,z+1.281,1.691,1.123,.839);
  r.box(x+1.479,B+1.307,z+1.429,.521,.298,.036,ink);
  r.box(x+1.443,B+1.181,z+1.429,.078,.113,.053,steel);
  r.wood(x,B+1.236,Z-.211,1.148,2.427,.128,0x764d38);
  r.wood(x,B+1.184,Z-.271,1.023,2.291,.081,oak);
  r.box(x-.211,B+1.481,Z-.317,.204,.81,.021,0x33444a);
  r.box(x+.308,B+1.021,Z-.363,.173,.042,.123,steel);
  r.buttonSign('LAB   0'+id,'SCHOOL   OF   COMPUTING',x,B+2.663,Z-.214,1.724,.329,PI);
  slide(r,x,B+1.842,z+.267,id)
 }
 function slide(r,x,y,z,id){
  r.graphic('com1-lab'+id,575,319,(g,w,h)=>{
   g.textAlign='left';g.textBaseline='alphabetic';
   g.fillStyle='#1b3455';g.fillRect(0,0,w,h);
   g.fillStyle='#e58e43';g.fillRect(32,38,4,29);
   g.font='bold 16px Arial';g.fillStyle='#d5e4fa';g.fillText('COM1     /     PROGRAMMING    LAB    0'+id,49,58);
   g.font='bold 35px Georgia';g.fillStyle='#fff8e7';g.fillText(id===1?'A campus in three dimensions':'A walk through a graph',32,117,513);
   if(id===1){
    for(let i=0;i<43;i++){
     g.strokeStyle=i%6?'#76afb7':'#f4bd65';g.lineWidth=i%6?1:2.8;g.beginPath();
     for(let j=0;j<56;j++){
      const a=i/42,b=j/55,u=39+b*413+a*89,v=198+a*81+27*Math.cos(a*4+b*7)-39*Math.sin(8*b-a*1.23);
      g.lineTo(u,v)
     }
     g.stroke()
    }
   }else{
    const pts=[[66,191],[216,168],[161,259],[345,219],[495,161],[489,269]];
    for(let [a,b]of [[0,1],[0,2],[1,2],[1,3],[2,3],[3,4],[3,5],[4,5]]){
     g.strokeStyle='#92c4ce';g.lineWidth=3;g.beginPath();g.moveTo(...pts[a]);g.lineTo(...pts[b]);g.stroke()
    }
    pts.forEach(([x,y],i)=>{
     g.fillStyle=i%2?'#fabc77':'#97c8ae';g.beginPath();g.arc(x,y,19,0,tau);g.fill();
     g.fillStyle='#192f46';g.font='bold 16px Arial';g.fillText('ABCDEF'[i],x-6,y+6)
    })
   }
  },x,y,z,3.852,2.19)
 }
 const users={
  '1-0-0-2':['Val','walker'],'1-1-1-1':['Wei','hiker'],'1-3-1-0':['Sheen','walker'],'1-5-0-0':['Wen','hiker'],
  '2-0-0-1':['Yusuf','hiker'],'2-1-2-1':['Shreya','walker'],'2-2-1-0':['Yan','hiker']
 };
 function desktop(r,u,z,id,k){
  r.graphic('pl-'+k,256,145,(g,w,h)=>{
   g.textAlign='left';g.textBaseline='alphabetic';
   const dark=k===1;
   g.fillStyle=dark?'#131b23':'#263e52';g.fillRect(0,0,w,h);
   g.fillStyle='#546576';g.fillRect(0,0,w,13);
   for(let j=0;j<3;j++){
    g.fillStyle=['#e56e61','#f0b84a','#6fb097'][j];g.beginPath();g.arc(8+j*9,6.5,2.5,0,tau);g.fill()
   }
   g.fillStyle=dark?'#252f36':'#1a3049';g.fillRect(0,13,52,132);
   g.font='bold 6px Arial';g.fillStyle='#dbc99c';g.fillText('LAB     /     WORKSPACE',89,9);
   g.font='7px monospace';
   for(let i=0;i<8;i++){
    const file=['scene','camera','light','material','floor','library','trees','walk'][i];
    g.fillStyle=i===k?'#f4c577':'#dbf1fe';g.fillText(file,6,25+i*10)
   }
   if(k===0){
    g.fillStyle='#689a87';g.fillRect(55,15,198,114);
    for(let j=0;j<6;j++){
     const x=86+j%3*54,y=33+Math.floor(j/3)*44;
     g.fillStyle='#48675e';g.fillRect(x+8,y+6,38,30);
     g.fillStyle='#e2cfb6';g.fillRect(x,y,40,29);
     g.fillStyle='#64868e';g.fillRect(x+5,y+4,30,5);
     g.fillStyle='#435756';g.fillRect(x+5,y+12,25,3)
    }
   }else{
    const rows=['const campus = makeModel()','for (const part of parts) {','  const mesh = shape(part)','  mesh.setTint(part.colour)','  campus.add(mesh)','}','const view = new Camera()','view.lookAt(campus.centre)','view.start()'];
    for(let i=0;i<rows.length;i++){
     g.fillStyle=i===k*2?'#ffd96f':i%3?'#a4d1dc':'#f3a28c';g.fillText(rows[i],69,28+i*10);
     g.fillStyle='#8397ac';g.fillText(String(i+1),56,28+i*10)
    }
   }
   g.fillStyle='#86b2cf';g.fillRect(54,130,w-54,2);g.fillStyle='#c2e6e4';g.fillText('COM1    /    KENT RIDGE',66,141)
  },u,B+1.174,z,.552,.311)
 }
 function desk(r,id,u,z,key,index){
  const silver=id===1,c=silver?0xc2c2bb:0x2c2e30,k=B+.782,x=u+(silver?0:-.076),v=z-.145;
  r.box(x,k+.024,v+.024,.251,.027,.233,c);
  r.box(x,k+.142,v-.057,.114,.247,.062,c);
  r.box(x,k+.385,v,.596,.378,.056,c);
  r.box(x,k+.397,v+.031,.572,.337,.021,ink);
  if(silver){
   r.box(x,k+.199,v+.006,.593,.069,.061,0xb8b9b6);
   r.box(x,k+.365,v-.033,.054,.045,.008,0x333639);
   r.box(x,k+.401,v-.035,.047,.024,.01,0x343c41);
   r.part('stone',x+.018,k+.43,v-.034,.016,.022,.011,0x383a3b,0,0,-.62)
  }else{
   r.box(u+.344,k+.178,v+.042,.133,.341,.333,ink);
   r.box(u+.344,k+.191,v+.216,.115,.303,.015,0x3e4146);
   r.lamp(u+.366,k+.308,v+.228,.011,.013,.009,0x62bace);
   for(let j=0;j<4;j++)r.box(u+.338,k+.101+j*.024,v+.225,.092,.009,.008,ink)
  }
  // Recessed rear panel, inventory sticker, cable bundle and a shallow
  // shadow under the foot distinguish the two generations of machines.
  const tag=0xd6dbd6,wire=0x4d4e50;
  r.box(x,k+.011,v+.051,.276,.009,.245,0x90724f);
  if(silver){
   r.box(x,k+.257,v-.064,.115,.166,.053,steel);
   r.box(x,k+.129,v-.091,.067,.045,.025,0x535860);
   r.box(x-.33,k+.012,z-.034,.194,.033,.283,0x212531);
   r.box(x-.33,k+.033,z+.082,.132,.011,.034,tag)
  }else{
   r.box(x,k+.343,v-.043,.212,.168,.032,0x3a3c3f);
   r.box(x,k+.411,v-.063,.13,.012,.014,0x777472);
   r.box(x,k+.362,v-.066,.123,.044,.013,0xc4c2b9);
   r.box(x,k+.354,v-.077,.101,.009,.008,0x484649);
   r.box(x,k+.522,v-.034,.473,.031,.011,0x434548);
   for(let g of [-1,0,1])r.box(x+.214,k+.471+.021*g,v-.037,.087,.006,.019,0x464a4f)
  }
  r.box(x+.161,k+.498,v-.037,.177,.059,.009,silver?tag:0x3e4147);
  r.box(x+.161,k+.504,v-.043,.116,.009,.008,silver?0x767c83:0xbcbdbf);
  for(let i=0;i<3;i++){
   const sx=x+.049*i-.041,a=silver&&i===1?0xc8c4bb:wire;
   const p=[sx,k+.157,v-.086],q=[sx-.103+i*.083,k+.048,v-.149];
   const b=[x+.132+.042*i,k+.011,v-.021],v1=[x+.278,k+.013,v-.151];
   r.beam(p,q,.009,a);r.beam(q,b,.008,a);r.beam(b,v1,.009,a)
  }
  desktop(r,x,v+.043,id,index%3);
  r.box(x,k+.024,z+.189,.378,.028,.139,silver?0xaaaaac:0x111516);
  for(let j=0;j<5;j++)r.box(x-.014,k+.041,z+.14+j*.024,.322,.012,.017,silver?0xf1ebe5:0x353638);
  r.part('pod',x+.256,k+.031,z+.169,.033,.023,.054,silver?0xeee8df:0x1e2328);
  r.box(u-.428,k+.019,v-.04,.107,.036,.107,0x767572);
  r.beam([x,k+.104,v-.1],[u-.414,k+.036,v-.051],.009,ink);
  r.beam([x+.254,k+.036,z+.149],[x+.276,k+.014,v-.013],.008,ink);
  const y=B+.006,Y=y+1.242,s=z+.718;
  r.hit(u,y,s,.52,.927,.507);
  r.part('seatMesh',u,y+.769,s+.232,.534,.538,.106,red);
  r.part('fabric',u,y+.446,s,.482,.082,.445,red);
  r.box(u,y+.547,s+.212,.413,.077,.067,0x4c2230);
  r.box(u,y+1.029,s+.268,.386,.033,.044,red);
  r.part('fluted',u,y+.231,s,.042,.319,.042,steel);
  for(let i=0;i<5;i++){
   const t=i*tau*.2;
   r.box(u+.138*Math.cos(t),y+.098,s+.138*Math.sin(t),.288,.04,.048,ink,-t);
   r.box(u+.269*Math.cos(t),y+.049,s+.269*Math.sin(t),.074,.069,.058,0x393a40,-t)
  }
  const who=users[key],seat={desk:'laptop',deskTop:.815,bookZ:.53};
  if(who){
   r.npcAt('cblab'+key,u,B,s,0,who[1],who[0],'在完成程序设计作业','reading');
   Object.assign(r.npc.at(-1),seat,{seated:true});return
  }
  r.action(u,y,s+.236,1.361,'入座 · 编程机房 '+id,()=>{
   Venues.sit(r.v(u,Y,s),r.site.angle);
   Object.assign(Venues.seat,seat);pitch=-.153
  },.021,.32)
 }
 function build(s,r){
  r.fresh();lobby(s,r);
  room(r,1,lo,west,xFront,16.411);room(r,2,mid,east,3.159,14.637);
  for(let id of [1,2]){
   const one=id===1,g=one?[-26.949,-21.086]:[-.881,5.16,11.346];
   const step=one?1.053:1.118;
   for(let i=0;i<(one?7:4);i++){
    const v=(one?-1.773:6.293)+i*(one?2.42:2.065);
    for(let j=0;j<g.length;j++){
     const a=g[j];
     r.wood(a,B+.751,v,4*step,.065,.788,0xd2b68c);
     r.hit(a,B,v,4*step,.783,.795);
     r.wood(a,B+.438,v-.328,4*step,.711,.055,0xbf996f);
     r.box(a,B+.072,v-.343,4*step,.141,.063,0x735b48);
     for(let d of [-1,0,1])r.wood(a+d*(step*2-.024),B+.378,v,.063,.747,.736,oak);
     for(let k=0;k<4;k++)desk(r,id,a+(k-1.5)*step,v,[id,i,j,k].join('-'),i+j+k)
    }
   }
  }
 }
 return {build}
})();
