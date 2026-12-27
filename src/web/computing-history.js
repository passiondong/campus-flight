'use strict';
// The COM1 lobby wall. Draw the gallery in the room's print atlas so that
// its fine type and hardware are independent of the original photographs.
const ComputingHistory=(()=>{
 const rows=[
  ['1975','Computer Science','南洋大学理学院成立计算机科学系。'],
  ['1980','A new university','新加坡大学和南洋大学合并为新加坡国立大学，计算机科学系仍设在理学院。'],
  ['1988','Learning centre','计算机辅助学习中心成立，探索在教学中使用信息技术和多媒体。'],
  ['1992','Two-way lecture','一位美国教授通过视频会议给新加坡的学生上了一堂能双向交流的远程课。'],
  ['1998','School of Computing','计算机学院成立，设计算机科学系和信息系统系。'],
  ['2007','COM1 and AS6','计算机科学系迁入 COM1 和 AS6 两座楼。'],
  ['2025','Fifty years','学院回顾了从 1975 年开始的五十年教学与研究历程。']
 ];
 function board(c,w,h){
  const t=(s,x,y,size,col,weight=650)=>{
   c.fillStyle=col;c.font=weight+' '+size+'px "Segoe UI",Arial';c.fillText(s,x,y)
  };
  c.textBaseline='middle';c.textAlign='left';c.fillStyle='#eeeae7';c.fillRect(0,0,w,h);
  let colors=['#d2ac31','#c05924','#c23729','#b4273f','#92254a'];
  let x=42;
  for(let [i,s] of ['NUS','COMPUTING,','OUR','HISTORY'].entries()){
   c.font='800 55px "Segoe UI",Arial';
   for(let a of s){
    c.save();c.translate(x,61);c.rotate(.092*Math.cos(x*1.51));
    t(a,0,0,57,colors[Math.round(Math.min(4,i+.47))],800);c.restore();
    x+=c.measureText(a).width+1.731
   }
   x+=23
  }
  c.textAlign='right';t('1975 – 2025',w-37,62,29,'#283d57');
  for(let [i,[a,b,col,word]]of [[0,1,'#ba512d','Foundations'],[2,3,'#b83737','A new classroom'],[4,6,'#8f2150','School of Computing']].entries()){
   const p=30+166*a,q=166*(b-a+1)-15;
   c.fillStyle=col;c.fillRect(p,139,q,34);c.textAlign='center';t(word,p+q*.5,156,21,'#fffbf2');
   for(let j=a;j<=b;j++){
    let u=p+(j-a)*166;const [year,label]=rows[j];
    t(year,u+71,204,31,col,800);t(label,u+71,235,14,'#23384a');
    c.fillStyle='#c8beb5';c.fillRect(u+5,254,133,81);
    c.fillStyle=['#e5d4bf','#b3c4cb','#efddcb'][i];c.fillRect(u+8,257,127,74);
    c.fillStyle=['#78696b','#525464','#767977','#657c8f'][j%4];
    if(j%2===0){
     for(let s=0;s<3;s++){
      c.fillRect(u+20+s*32,285,29,33);
      c.fillStyle='#f1ede1';
      for(let k=0;k<3;k++)c.fillRect(u+21+s*32,290+k*9,26,4);
      c.fillStyle='#545854'
     }
     c.fillRect(u+13,316,114,4)
    }else{
     c.fillRect(u+42,269,59,41);c.fillRect(u+34,314,75,6);c.fillStyle='#313c36';
     c.fillRect(u+48,274,48,30);c.fillStyle='#92b490';c.fillRect(u+53,280,22,4);c.fillRect(u+53,287,32,3)
    }
    c.fillStyle=col;c.fillRect(u+2,348,151,3);c.beginPath();c.arc(u+70,349,7,0,tau);c.fill();
    t('0'+(j+1)+'    /    NUS  COMPUTING',u+71,379,10,'#374459')
   }
  }
 }
 function inspect(i){
  if(!openPanel('comGallery','COM1　·　计算机学院简史',true))return;
  let image=document.createElement('canvas'),note=document.createElement('div'),nav=document.createElement('div');
  image.width=1212;image.height=414;
  image.style.cssText='display:block;width:100%;height:auto;border-radius:8px;margin:9px 0';
  note.style.cssText='line-height:1.64;min-height:110px;padding:6px 3px 12px;font-size:15px;text-align:left';
  nav.style.cssText='display:flex;gap:.5em;align-items:center;justify-content:space-between';
  const g=image.getContext('2d'),counter=document.createElement('strong');
  counter.style.cssText='font-size:14px';
  const update=n=>{
   i=(n+rows.length)%rows.length;
   board(g,1212,414);g.strokeStyle='#d35c25';g.lineWidth=5;
   g.strokeRect(30+i*166,179,148,216);
   note.replaceChildren();
   let key=document.createElement('strong');key.textContent=rows[i][0]+'　'+rows[i][1];
   note.append(key,document.createElement('br'),rows[i][2]);counter.textContent=(i+1)+' / '+rows.length
  };
  button(nav,'上一条',()=>update(i-1),'');nav.append(counter);button(nav,'下一条',()=>update(i+1),'');
  panel.append(image,note,nav);update(i)
 }
 // Three cases of reconstructed teaching equipment. Viewed across +x,
 // the dark monitors and cream keyboards sit behind acrylic covers.
 function cases(r){
  const dark=0x313a38,cream=0xd5cdb0,beige=0xc6b68e,metal=0x655e54,white=0xeae7de;
  const label=(name,z,y,w)=>r.print.sign(name,-4.431,y,z,w,.144,-PI/2,'#333e41','#f2efdf');
  r.graphic('cohist',1212,414,board,-3.561,2.172,20.304,5.884,2.008,-PI/2);
  r.graphic('coguide',179,418,(g,w,h)=>{
   g.fillStyle='#e0b229';g.fillRect(0,0,w,h);g.fillStyle='#20231e';
   g.textAlign='left';g.textBaseline='middle';g.font='bold 14px Arial';g.fillText('Visit NUS Computing',11,24);
   for(let [i,t]of ['L1    Lobby','L2    Student Area','L2    Computing Gallery','L2    Cerebro@SoC','L2    Seminar Rooms'].entries()){
    let y=62+69*i;g.fillStyle='#202729';g.fillRect(12,y,136,18);g.fillStyle='#fee495';g.font='bold 11px Arial';g.fillText(t,17,y+9);
    g.fillStyle='#684b1b';g.fillRect(12,y+32,131,2);g.fillRect(12,y+42,72,2);
    g.fillStyle='#462d0e';g.font='bold 23px Arial';g.fillText(i?'↑':'←',127,y+45)
   }
  },-3.579,1.546,16.765,1.205,2.904,-PI/2);
  for(let [i,z]of [18.464,20.354,22.239].entries()){
   r.wall(-3.995,z,.827,1.855,0,.89,white);
   r.box(-3.992,.895,z,.85,.036,1.886,0xd4d2c7);
   r.box(-4.411,.076,z,.027,.117,1.853,0xb9b8ad);
   r.part('glass',-4.387,1.25,z,.013,.698,1.85,0x93aeb0);
   r.part('glass',-3.98,1.602,z,.833,.009,1.859,0xb8cbcc);
   for(let k of [-1,1])r.part('glass',-3.978,1.254,z+k*.924,.83,.703,.013,0xb3b3a9);
   r.action(-4.941,0,z,1.764,'看计算机展',()=>inspect(i===0?0:i===1?3:5),-.31,.247);
   label(['01     /     STORAGE','02     /     WORKSTATIONS','03     /     PERSONAL COMPUTERS'][i],z,.753,1.293)
  }
  for(let j=0;j<7;j++){
   const z=17.774+.217*j,u=-3.93+.064*(j%2),y=.948+.036*(j%4);
   r.box(u,y,z,.274,2*(y-.906),.181,[dark,cream,beige,0x5d665a][j%4]);
   r.box(u-.017,y*2-.899,z,.129,.021,.144,white);
   r.box(u-.152,y,z,.053,.016,.078,dark)
  }
  const monitor=(z,x,size,body,light)=>{
   const q=(u,h,v,w,b,d,col)=>r.box(x+u*size,.918+h*size,z+v*size,w*size,b*size,d*size,col);
   q(.018,.082,0,.343,.144,.483,body);
   q(-.137,.092,.129,.058,.022,.112,dark);
   q(-.151,.107,-.173,.054,.024,.051,metal);
   q(-.007,.336,0,.332,.353,.392,body);
   q(-.176,.355,0,.021,.242,.319,dark);
   q(-.183,.36,0,.012,.211,.284,0x253435);
   for(let j=0;j<4;j++)q(-.194,.415-.037*j,-.105+.013*j,.007,.007,.038+j*.034,light);
   q(-.173,.206,.108,.013,.018,.028,light);
   q(-.289,.023,0,.132,.044,.373,cream);
   for(let i=0;i<4;i++)q(-.335+.031*i,.055,-.018,.021,.024,.306,i===0?metal:0x8e8369);
   for(let i=0;i<7;i++)q(.054,.407-.018*i,.198,.104,.01,.011,metal)
  };
  monitor(19.758,-3.914,1.007,cream,0x82be7e);
  monitor(20.313,-3.894,.903,beige,0x99af58);
  monitor(20.906,-3.921,1.107,dark,0x7baca4);
  monitor(21.902,-3.889,1.076,0xc3bbad,0x77a4ad);
  EducationCentre.laptop(r,-4.012,.92,22.61,1);
  r.box(-4.423,.394,20.346,.035,.613,1.609,0x273755);
  r.print.sign('COMPUTING  GALLERY',-4.448,.415,20.345,1.593,.574,-PI/2,'#202e4e','#ffe9bb','L2   /   02-02')
 }
 function lobby(r){
  cases(r);
  // Model podium and black display wall alongside the inner door.
  r.print.sign('NUS   |   School of Computing',-12.512,2.485,16.268,1.938,.563,0,'#b8b2ac','#142546','NATIONAL UNIVERSITY OF SINGAPORE');
  r.box(-12.482,1.74,16.327,1.333,.714,.174,0x323232);
  r.print.sign('NUS  COMPUTING',-12.475,1.748,16.422,1.292,.668,0,'#13234d','#efeded','K E N T    R I D G E');
  r.wall(-12.474,16.723,1.478,.868,0,.909,0xebece9);
  r.box(-12.477,.927,16.727,1.5,.856*.052,.888,0x526d54);
  for(let [u,v,w,d,h]of [[-.311,-.081,.496,.321,.135],[-.038,.073,.21,.12,.117],[.224,.118,.387,.17,.158],[.278,-.137,.312,.191,.116],[.436,-.093,.136,.233,.091]]){
   r.box(-12.476+u,.939+h*.5,16.722+v,w,h,d,0xeae6d9);
   r.box(-12.476+u,.94+h*.5,16.722+v,w+.011,.036,d+.009,0x658083)
  }
  r.part('glass',-12.461,1.096,16.717,1.463,.33,.834,0xb4d5cb);
  r.wood(-14.888,.261,16.446,2.566,.512,.408,0x965638);
  for(let i=0;i<3;i++){
   let x=-15.626+i*.801;
   r.box(x,1.516,16.267,.767,1.838,.113,0x896a41);
   r.box(x,1.521,16.335,.722,1.739,.055,0x2e2c28);
   for(let j=0;j<12;j++)r.box(x+.102*Math.sin(j*2),2.176-j*.102,16.373,.414,.017,.019,0xe8c992)
  }
  r.print.sign('SCHOOL   OF   COMPUTING',-14.828,2.754,16.272,2.27,.272,0,'#ece9de','#343134');
  let x=-13.582,z=20.171;
  for(let k of [0,PI*.25])r.box(x,.011,z,2.399,.019,2.399,0x354654,k);
  for(let k=0;k<8;k++){
   const a=PI*.25*k;
   r.box(x+.667*Math.sin(a),.022,z+.667*Math.cos(a),.243,.012,.678,k%2?0x954627:0x8b7469,a)
  }
  r.box(x,.025,z,.616,.009,.616,0xc18557,PI*.25);
  // Curved low luminous band over the granite threshold.
  for(let j=0;j<19;j++){
   let t=j/18,a=PI*.852*t+.19;
   r.round(-8.023+Math.cos(a)*4.738,3.052,16.622+1.521*Math.sin(a),.079,.097,0x716456)
  }
  for(let x of [-15.734,-11.044,-6.324])r.lamp(x,3.668,18.81,1.033,.087,.42,0xf8f4ef)
 }
 return {lobby}
})();
