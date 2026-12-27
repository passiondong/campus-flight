'use strict';
// Small food counter at the E3/E4 turn. The lighting, lettering and
// proportions are based on the NUS CDE walk. Menu and staff are fictional.
const EngineeringBakery=(()=>{
 const white=0xeae6d8,black=0x312928,steel=0xa4a099,wood=0x775441,Y=.61;
 function sign(c,w,h){
  c.fillStyle='#442d22';c.fillRect(-4,-4,w+8,h+8);
  for(let i=-2;i<w+2;i++){
   const l=.077+.043*Math.sin(i*.13)+.037*Math.cos(i*3.686)+.029*Math.sin(i*.042);
   c.fillStyle='rgba(255,190,143,'+l+')';c.fillRect(i,-4,1,h+8)
  }
  c.save();c.scale(w/814,h/167);
  // A hand-drawn, linked script against warm backlighting. Use fixed
  // outlines so the sign is also legible on phones without cursive fonts.
  const path=new Path2D(
   'M23 99 C4 155 94 142 129 51 Q160 -10 178 23 Q160 16 154 65 Q147 143 174 113 M74 66 Q123 59 166 65 M168 115 Q193 97 196 66 Q192 68 185 75 Q187 84 211 66 Q200 100 204 110 Q213 120 239 77 M248 63 Q213 134 255 101 L276 79 Q295 69 280 62 C259 68 300 93 272 111 Q261 119 252 105 Q283 110 303 81 C346 27 342 90 301 93 Q301 142 368 82 '+
   'M481 121 Q457 90 446 83 C417 54 453 -6 468 36 Q477 62 423 79 Q392 115 430 118 C457 118 475 79 501 70 Q511 66 513 58 '+
   'M573 45 C622 3 493 7 523 77 C555 132 471 157 493 112 M551 106 C575 15 615 -8 589 52 L558 91 Q611 35 586 97 Q581 137 617 89 L629 66 Q589 151 650 88 L660 65 L644 107 Q705 22 680 93 C664 137 706 95 717 78 C754 28 757 91 712 92 C695 120 734 127 780 85');
  c.lineCap='round';c.lineJoin='round';c.shadowColor='#ffb05e';c.shadowBlur=26;
  c.strokeStyle='#ffce8c';c.lineWidth=14;
  for(let i=0;i<3;i++)c.stroke(path);
  c.shadowColor='#fff2be';c.lineWidth=11;c.shadowBlur=7;c.stroke(path);
  c.shadowColor='#211008';c.shadowBlur=1;c.lineWidth=9;c.strokeStyle='#211210';c.stroke(path);
  c.shadowColor='#ffbd67';c.shadowBlur=9;
  c.fillStyle='#201311';
  for(let x of [255,637]){c.beginPath();c.arc(x,47,7,0,tau);c.fill()}
  c.restore()
 }
 function lightbox(c,w,h){
  const fill=(col,x,y,u,v)=>{c.fillStyle=col;c.fillRect(x,y,u,v)};
  const ell=(col,x,y,u,v,t=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,u,v,t,0,tau);c.fill()};
  fill('#132130',-4,-4,w+8,h+8);fill('#679a54',4,27,211,41);fill('#679a54',4,72,169,31);
  c.textAlign='left';c.fillStyle='#f5f4ee';c.font='bold 25px Arial';c.fillText('SALMON MENTAI',11,56,197);c.fillText('BOWL',11,96);
  ell('#acc4c7',140,219,114,105);ell('#202e3d',140,218,107,99);ell('#fcf0ce',142,220,92,82);
  for(let i=0;i<17;i++)ell(i%2?'#6c9c33':'#afce5d',197+21*Math.cos(i*3.3),172+(i%4)*13,15,9,i);
  for(let i=0;i<5;i++){
   const x=89+i*17,y=169+i*16;
   ell('#be503d',x,y,20,46,.836);
   ell('#ef8853',x,y,17,44,.832);
   for(let j=0;j<7;j++)ell('#f6d3b6',x+23-j*8,y-24+j*8,12,2.3,.713)
  }
  c.font='600 16px Arial';c.fillStyle='#fcf7ef';c.textAlign='center';c.fillText('O V E N   F R E S H',w/2,360);
  c.font='500 13px Arial';c.fillText('A R I S E    &    S H I N E',w/2,388)
 }
 function frame(r){
  // The opening in the timber lining remains clear to the back counter.
  r.panel(0,-1.364,6.838,.239,Y,3.17,wood,'wood');
  for(let side of [-1,1]){
   r.wall(3.336*side,.153,.212,3.342,Y,3.201,wood,'wood');
   r.box(side*3.26,Y+1.47,1.413,.069,2.86,.187,black)
  }
  r.wall(-2.231,.117,2.107,3.264,Y,2.831,0x74523e,'wood');
  r.wall(2.813,1.178,.986,1.142,Y,2.886,0x6b4937,'wood');
  for(let i=0;i<8;i++){
   let x=i<5?-3.228+i*.419:2.362+(i-5)*.358;
   r.box(x,Y+1.428,1.758,.01,2.838,.019,0x392721)
  }
  r.panel(.558,1.425,3.491,.662,Y+2.111,.733,wood,'wood');
  r.graphic('arise',1254,247,sign,.558,Y+2.462,1.771,3.532,.683);
  r.wood(-2.086,Y+1.634,1.814,1.231,1.647,.145,0x543928);
  r.box(-2.082,Y+1.633,1.916,1.01,1.443,.102,0x17171a);
  r.graphic('rice',264,418,lightbox,-2.082,Y+1.627,1.978,.851,1.298);
  r.wall(.573,1.311,3.558,.915,Y,.532,0x6c4632,'wood');
  r.box(.578,Y+.549,1.352,3.548,.048,.906,steel);
  for(let i=0;i<8;i++)r.box(-1.031+i*.439,Y+.265,1.783,.016,.512,.031,0x553422);
  r.box(.61,Y+.07,1.782,3.454,.142,.022,0x443127);
  for(let i=0;i<5;i++)r.box(-1.144+i*.858,Y+.902,1.771,.034,.704,.038,steel);
  for(let h of [.593,.813,1.033,1.266]){
   r.box(.567,Y+h,1.447,3.432,.018,.688,h<1.209?0xc6c3ad:0x615042);
   r.box(.554,Y+h-.021,1.799,3.444,.039,.043,0x989f9c);
   r.lamp(.577,Y+h-.034,1.731,3.383,.013,.018,0xffe5a7)
  }
  r.part('glass',.561,Y+.904,1.803,3.453,.671,.026,0x9dbeb7);
  r.part('glass',.572,Y+1.156,1.805,3.436,.07,.028,white);
  r.box(.582,Y+1.284,1.447,3.514,.047,.787,0x3e3026);
  for(const [x,name]of [[.17,'HOT DRINKS'],[1.71,'GRAB & GO']]){
   r.box(x,Y+2.066,1.743,.749,.147,.085,0xb63345);
   r.print.sign(name,x,Y+2.066,1.797,.721,.137,0,'#a23545','#ffefd1')
  }
  r.panel(0,.103,6.571,3.205,Y+2.79,.151,0xb99059,'soffit');
  for(let x of [-2.011,-.821,.57,1.785,2.718]){
   r.round(x,Y+2.827,1.892,.068,.118,0x7d705b);
   r.lamp(x,Y+2.774,1.892,.089,.024,.093,0xffd397)
  }
 }
 function food(r){
  // Rounded buns and scoring grouped in two instanced meshes.
  r.geometry=k=>k==='pastry'?new T.SphereGeometry(1,9,6):null;
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
   const x=-.939+i*.43,y=Y+[.62,.84,1.06][j];
   const color=[0xe6a146,0xa45724,0xd68639,0xc08148,0xc48d4c][(i+3*j)%5];
   r.box(x,y,1.449,.403,.021,.583,0xede1c2);
   for(let n=0;n<3;n++){
    const v=1.287+n*.157;
    if((j+i)%4===0){
     r.box(x,y+.052,v,.249,.1,.125,0x86442b);
     r.box(x,y+.09,v,.249,.044,.125,0xf9dfa4);
     r.box(x,y+.133,v,.247,.036,.124,0x793421)
    }else{
     const a=r.rand()*.221-.105;
     r.part('pastry',x,y+.059,v,.164,.092,.074,color,a);
     if(n===2)for(let d of [-1,0,1])r.part('pastry',x+d*.071,y+.129-(d?.014:0),v+.016,.021,.024,.049,0xffce7f,.471,.125)
    }
   }
   r.box(x,y+.019,1.785,.173,.064,.018,0xede4c4);
   r.box(x,y+.028,1.801,.113,.011,.008,0x6f633e)
  }
  r.box(.283,Y+1.208,-.882,1.346,2.405,.619,0x883942);
  r.box(.283,Y+1.228,-.542,1.234,2.117,.063,black);
  r.print.sign('COLD  DRINKS',.282,Y+2.167,-.483,1.215,.207,0,'#b3353b','#fff2dc');
  for(let n=0;n<6;n++){
   const h=Y+.422+n*.266;
   r.box(.283,h,-.328,1.239,.019,.356,0xafb4ad);
   r.lamp(.283,h+.013,-.121,1.228,.024,.038,0xfce6c7);
   for(let i=0;i<12;i++){
    const x=-.264+.099*i,col=[0x83a46b,0x508491,0xa53432,0xdb9c2c,0xad7959][(Math.floor(i/4)+n)%5];
    r.round(x,h+.113,-.231,.041,.187,col);
    r.round(x,h+.104,-.231,.042,.052,white);
    r.round(x,h+.218,-.231,.027,.031,0x736745)
   }
  }
  r.panel(.283,-.108,1.185,.022,Y+.191,1.886,0x86a9a9,'glass');
  r.box(1.759,Y+1.192,-.626,1.571,1.712,.236,0xf7e7ce);
  for(let v of [.789,1.58])r.box(1.767,Y+v,-.263,1.732,.084,.61,white);
  r.box(1.094,Y+.953,-.285,.041,2.047,.385,steel);
  for(let i=0;i<7;i++){
   const x=1.262+i*.153;
   r.round(x,Y+1.777,-.171,.062,.341,0xeee4cd);
   r.round(x,Y+1.922,-.171,.067,.052,0x927251)
  }
  r.wall(1.954,.073,1.128,.651,Y,.751,steel);
  r.print.sign('BAKERY',-.794,Y+1.906,-.606,.763,.411,0,'#2b2926','#f7e2c7','FRESH  •  DAILY');
  r.box(-.782,Y+1.879,-.706,.884,.697,.133,black);
  r.box(-.775,Y+.949,-.778,1.057,1.273,.867,0x959388);
  r.npcAt('cdeBakery',1.23,Y+.074,.592,PI,'hiker','Rina','面包店店员');
  Object.assign(r.npc.at(-1),{face:'maya',style:0xb28859});
  r.hit(.444,Y,1.54,3.888,1.298,.472);
  r.action(.348,Y,2.44,2.935,'点单 · Arise & Shine',()=>order(r),-.41,.458)
 }
 function order(r){
  closePanel();openPanel('cdeOven','Arise & Shine');
  const txt=document.createElement('p');
  txt.textContent='这是游戏里的模拟点单。选好后，餐点会放在玻璃柜上方的托盘里。';
  panel.append(txt);
  const menu=['杏仁面包','可可蛋糕','冰咖啡'];
  for(let k=0;k<3;k++)button(panel,menu[k],()=>{
   closePanel();r.snack??=new T.Group();
   if(!r.snack.parent)r.root.add(r.snack);
   const group=r.snack;
   for(const m of group.children){m.material.dispose();m.geometry.dispose()}
   group.clear();
   const add=(g,col,x,y,z)=>{
    const o=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.51}));
    o.position.set(x,Y+1.316+y,z+1.48);group.add(o);return o
   };
   add(new T.BoxGeometry(.583,.038,.386),0xb07f4d,0,.014,0);
   add(new T.CylinderGeometry(.163,.122,.034,28),0xfff5dc,0,.048,0);
   if(!k){
    add(new T.SphereGeometry(1,16,10),0xe49746,0,.123,0).scale.set(.136,.089,.109);
    for(let i=-2;i<=2;i++)add(new T.SphereGeometry(1,8,5),0xf8d88a,i*.04,.202-i*i*.0055,.004).scale.set(.014,.019,.032)
   }else if(k===1){
    for(let i=0;i<5;i++)add(new T.BoxGeometry(.172,.024,.12),i%2?0xefddbf:0x7b3d22,0,.082+i*.024,0);
    add(new T.SphereGeometry(.023,12,7),0xb3333b,.026,.212,.026)
   }else{
    add(new T.CylinderGeometry(.062,.046,.166,22),0xb18b67,0,.154,0);
    add(new T.CylinderGeometry(.064,.062,.021,22),0xf0ede7,0,.242,0);
    add(new T.CylinderGeometry(.005,.005,.109,8),0x783e26,.021,.295,.01).rotation.z=-.19
   }
   r.lifted=0;
   notice(menu[k]+' 放在柜台上了　·　可从身后的走廊去 E4')
  },'row',k===0?'现烤面包':k===1?'一块三层巧克力蛋糕':'冷饮')
 }
 function build(w){
  const site=setAxis(w,-46.061,-5.644,-PI/2);site.base=w.base;
  const r=new CDECommons(site,'E4 · Arise & Shine',103,0,0,Y);
  r.floor(0,.315,6.871,3.614,Y+.015,.246,0x84705e,'tile');
  r.panel(0,1.841,6.78,.872,Y+2.817,.269,0x9c6a41,'wood');
  frame(r);food(r);
  r.update=dt=>{
   if(!r.snack||r.lifted>=1)return;
   r.lifted=Math.min(1,r.lifted+dt*3.8);
   r.snack.position.y=.045*Math.sin(PI*r.lifted);
   r.snack.position.z=-.412*(1-r.lifted)
  };
  r.finish()
 }
 return {build}
})();
