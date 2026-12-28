'use strict';
// Jiulonghu, OSM 299961611. +Z is the concave east front, +X points north.
// Public photographs establish the frame and counters. The walkable fit-out
// interprets the two published dining programmes, not a measured floor plan.
class JuYuanHall extends RoomKit {
 static make(s){
  const b=s.b;
  // Interpolate between the low court and service lane. Re-entering the
  // campus must not accumulate an offset in the stored building height.
  s.base=height(...s.pt(-3,42))+ .89;
  Object.assign(b,{l:2,h:10.1,y:s.base+10.1,s:4,sourceLabel:'校方确认两层 · 高度估算',
    sourceUrl:'https://zwc.seu.edu.cn/cyfw_61983/list.htm'});
  const hall=new JuYuanHall(s,'橘园食堂',112);
  hall.stallOrder=null;hall.taken=[];
  hall.levels=[.18,4.73];
  hall.contains=p=>p.x>-24.84&&p.x<24.02&&p.z>-19.1&&p.z<28.94&&p.y>-.26&&p.y<9.12;
  // RoomKit registers only solid boundaries. Trim and crockery are visual.
  const old=recording;
  try {
   recording=null;
   hall.envelope(s);
   hall.arcade(s);
   hall.dining();
   hall.finish()
  } finally {recording=old}
 }
 geometry(k){
  if(k==='morsel')return new T.IcosahedronGeometry(1,0);
  if(k==='bread')return new T.SphereGeometry(1,8,5);
 }
 surface(k){
  if(k==='gallery'){
   const m=super.surface('glass');
   m.opacity=.664;m.roughness=.158;m.envMapIntensity=.534;m.metalness=.074;
   return m
  }
  const m=super.surface(k);
  if(!['glass','lamp'].includes(k))m.customProgramCacheKey=()=>'ju-room-r1-'+k;
  if(k==='glass'){m.opacity=.29;m.roughness=.16}
  return m
 }
 illuminate(k){
  return super.illuminate(k).replace('step(4.52','step(4.51').replace('mix(.18,4.7','mix(.18,4.73')+[
   'float windowWash=1.-smoothstep(.0,9.,min(abs(abs(roomPos.x)-24.5),abs(roomPos.z-28.9)));',
   'float railLight=1.-smoothstep(.0,3.8,abs(roomPos.z+15.15));',
   'outgoingLight=outgoingLight*.92+occlusion*diffuseColor.rgb*(.27*windowWash*skyWarm*(1.-insideNight)+railLight*.22*warmLight);'
  ].join('\n')
 }
 envelope(s){
  const linen=0xf7f5f1,putty=0xcac7bc,sill=0xadaaa2,steel=0x48565b,glass=0x466370;
  // Pale volume behind the arcade and the two stepped service annexes.
  s.box(-.42,-1.45,4.66,49.82,2.81,48.8,0x999288);
  s.box(-.42,9.27,4.81,49.82,.34,48.73,putty);
  this.hit(-.42,9.10,4.81,49.82,.34,48.73);
  for(const [x,z,w,d,h] of [[-.43,-30.12,49.4,20.95,8.94],[26.52,5.67,4.82,46.53,8.93],[-20.56,32.11,8.92,6.48,9.62]]){
   s.box(x,(h-2)/2,z,w,h+2,d,putty);
   s.box(x,h+.21,z,w+.22,.42,d+.22,linen);
   this.hit(x,-2,z,w,h+2.42,d)
  }
  for(let i=-4;i<=4;i++)for(const y of [2.24,6.7]){
   s.box(5.16*i,y,-40.69,3.62,1.76,.18,glass);
   s.box(5.16*i,y-.92,-40.83,3.94,.16,.44,sill);
   for(const j of [-1,1])s.box(5.16*i+j*.64,y,-40.812,.083,1.78,.09,linen)
  }
  for(const z of [-13,-7,-1,5,11,17,23])for(const y of [2.36,6.99]){
   s.box(28.96,y,z,.21,1.83,3.44,steel);
   s.box(29.11,y-.93,z,.49,.12,3.62,sill);
   for(const j of [-1,1])s.box(29.12,y,z+j*.55,.08,1.87,.083,linen)
  }
  for(const x of [-25.13,24.18])s.box(x,9.69,4.72,.36,.7,49.28,linen);
  for(const z of [-19.51,28.92])s.box(-.46,9.68,z,49.8,.72,.4,linen);
  for(let j=0;j<6;j++){
   const x=-18.4+j*7.52;
   s.box(x,9.58,-31.6,4.64,.97,5.08,0x878e8d);
   s.box(x,10.12,-31.6,4.81,.15,5.22,0xb8bdb7);
   for(const k of [-1,1]){s.post(x+k*1.1,10.23,-31.6,.93,.14,0x3a4445);s.post(x+k*1.1,10.335,-31.6,.229,.09,sill)}
  }
  s.box(0,9.67,-26,40,.52,.74,0x91999a);
  // The two light utility frames are visible over the arcade from the lawn.
  for(const x of [-7.84,9.91]){
   const z=x>0?24.07:23.13;
   s.box(x,9.686,z,1.896,.538,1.361,putty);
   s.post(x,13.246,z,.12,6.813,steel);
   for(const side of [-1,1]){
    brace(s,[x+side*.686,9.791,z],[x+side*.186,15.466,z],.044,steel);
    s.box(x+side*.49,15.493,z,.212,1.722,.221,0xa8b0ae);
    s.post(x+side*.261,15.888,z,.047,1.792,steel)
   }
   for(let j=0;j<5;j++){
    s.box(x,11.6+j*1.023,z,1.403,.067,.101,steel);
    s.box(x+.435,11.87+j*.618,z+.165,.526,.204,.326,0xadb4b5)
   }
  }
  // South-facing daylit bays. The opening is kept independent of the east doors.
  for(const [x,z,f,n] of [[-25.06,-7.724,23.78,12],[-25.06,20.596,16.62,9],[24.19,4.82,48.52,24]]){
   const sign=Math.sign(x);
   this.hit(x,-.46,z,.39,9.6,f);
   for(const y of this.levels){
    s.box(x,y+.41,z,.44,.93,f,linen);
    s.box(x,y+3.82,z,.52,1.27,f,linen);
    s.box(x+sign*.07,y+.89,z,.57,.16,f,sill);
    this.part('glass',x,y+2.09,z,.047,2.41,f,0x8caab1);
    s.box(x+sign*.071,y+2.63,z,.1,.076,f,steel);
    for(let j=0;j<=n;j++){
     const Z=z+f*(j/n-.5),pier=j%4===0||j===n;
     s.box(x,y+2.08,Z,pier?.56:.185,pier?4.44:2.34,pier?.4:.099,pier?linen:steel)
    }
   }
  }
  for(const y of [4.58,9.13])s.box(-25.13,y,3.82,.78,.34,51,putty);
  this.sideDoor(-25.04,.18,8.22,4.8,2.92,-1,'橘园食堂  ·  南门','SOUTH');
  s.box(-25.06,6.79,8.22,.54,4.54,8.34,linen);
  s.box(-25.35,6.83,8.22,.14,2.33,7.14,glass);
  for(let j=-2;j<=2;j++)s.box(-25.47,6.83,8.22+1.31*j,.17,2.4,.105,putty);
  s.box(-26.48,3.81,8.22,3.59,.19,9.72,steel);
  this.hit(-26.48,3.715,8.22,3.59,.19,9.72);
  for(let i=0;i<4;i++){
   const x=-25.306-.498*i,y=.18-.117*i;
   s.box(x,y-1.21,8.22,.512,2.42,9.16,sill);
   s.box(x-.25,y-.043,8.22,.037,.056,9.17,steel);
   this.hit(x,y-1.9,8.22,.516,1.9,9.16,true)
  }
  for(const z of [4.28,12.17]){
   s.post(-27.82,1.16,z,.11,5.16,steel);this.hit(-27.82,-1,z,.26,4.8,.26)
  }
  // Double-height portal behind the four-character name.
  this.door(-3,.18,28.82,4.44,2.99,1,'橘 园 食 堂','1F  大众餐厅     /     2F  风味餐厅');
  this.hit(-3,4.09,28.82,7.7,5.23,.29);
  for(const [x,w,n] of [[-15.97,18.4,9],[12.56,23.44,12]]){
   this.hit(x,-.12,28.85,w,9.36,.34);
   s.box(x,.51,28.86,w,.69,.45,putty);
   s.box(x,3.84,28.86,w,1.31,.45,linen);
   this.part('glass',x,2.04,28.82,w,2.36,.053,0x7499a9);
   for(let i=0;i<=n;i++)s.box(x+w*(i/n-.5),2.07,28.88,.107,2.51,.16,steel)
  }
  for(let j=0;j<6;j++){
   const x=-20.9+j*8.18;
   s.box(x,5.08,28.84,8.18,1.4,.45,putty);
   s.box(x,8.62,28.84,8.18,1.26,.45,linen);
   this.part('gallery',x,6.88,28.8,8.18,2.24,.052,0x35607c);
   s.box(x,7.49,28.92,8.17,.076,.16,steel);
   for(let k=-2;k<2;k++)s.box(x+k*2.045,6.87,28.91,k===-2?.52:.09,k===-2?4.67:2.23,.29,k===-2?linen:steel)
  }
  s.box(-.38,4.49,28.89,49.51,.45,.64,linen)
 }

 arcade(s){
  const snow=0xfffefa,zinc=0xb9c3c6,granite=0x92867c;
  const edge=x=>36.56+.00898*(x-15.1)**2;
  const row=[-25.06,-16.25,-7.32,1.36,9.26,17.01];
  const slab=(p,y,th,col,under=col,walk=true)=>{
   s.belt(p,p,y-th,y,col);s.cap(p,y,col);s.cap(p,y-th,under);
   addShape(p.map(q=>s.pt(...q)),s.base+y-th,s.base+y,walk?()=>s.base+y:null)
  };
  const face=(a,b,y,w,h,d,k,offset=0)=>{
   const A=edge(a),B=edge(b),angle=Math.atan2(B-A,b-a);
   s.box((a+b)/2-offset*Math.sin(angle),y,(A+B)/2+offset*Math.cos(angle),w||Math.hypot(b-a,B-A)+.13,h,d,k,angle)
  };
  const arc=row.map(x=>[x,edge(x)]);
  const tile=[[-25.06,28.83],[17.01,28.83],...arc.slice().reverse()];
  slab(tile,.18,2.3,0xb5ada1);
  slab(tile,4.73,.47,0xdbd9cf,0xe9e6dd);
  // The curving stairs follow the actual outer edge, not a straight collider.
  for(let j=0;j<7;j++){
   const t=j*.413,top=.18-.155*(j+1);
   const outline=[...arc.map(([x,z])=>[x,z+t]),...arc.map(([x,z])=>[x,z+t+.415]).reverse()];
   slab(outline,top,1.45,0xb9aea3);
   for(let i=1;i<row.length;i++)
    s.box((row[i]+row[i-1])/2,top-.052,(edge(row[i])+edge(row[i-1]))/2+t+.417,
     Math.hypot(row[i]-row[i-1],edge(row[i])-edge(row[i-1]))+.012,.072,.025,granite,
     Math.atan2(edge(row[i])-edge(row[i-1]),row[i]-row[i-1]))
  }
  for(let i=0;i<row.length;i++){
   const x=row[i],z=edge(x),a=Math.atan(.01796*(x-15.1));
   s.box(x,4.36,z,.76,11.31,.89,snow,a);
   s.box(x,-.523,z,.793,1.67,.92,granite,a);
   this.hit(x,-1.32,z,.765,11.46,.87,false,a);
   s.box(x,9.56,(z+28.91)/2,.54,.81,z-28.64,snow);
   if(i===0)continue;
   const a0=row[i-1],z0=edge(a0);
   face(a0,x,9.46,0,1.59,.71,snow);
   face(a0,x,4.53,0,1.14,.779,snow);
   for(const Y of [5.18,5.62,6.05])face(a0,x,Y,0,.133,.171,0xf8f7ed,.174);
   this.hit((x+a0)/2,4.69,(z+z0)/2,Math.hypot(x-a0,z-z0),1.36,.25,false,Math.atan2(z-z0,x-a0));
   for(let j=0;j<4;j++){
    const X=lerp(a0,x,j/4),Z=lerp(z0,z,j/4),w=(x-a0)/4;
    if(j)s.box(X,6.972,Z,.391,4.073,.637,snow,a);
    if(j)s.box(X,9.45,(Z+28.8)/2,.127,.187,Z-29,zinc);
    const length=lerp(z0,z,(j+.5)/4)-29.1;
    this.part('gallery',X+w/2,9.566,29+length/2,w-.043,.054,length,0x8cb9ca);
    for(let n=1;n<5;n++)s.box(X+w/2,9.526,28.92+length*n/5,w+.033,.096,.071,zinc)
   }
  }
  this.hit(-4,9.346,32.61,41.86,.36,7.24);
  // The letters are on the spandrel of the middle bay, not above the roof.
  const sx=-2.98,sg=Math.atan2(edge(1.36)-edge(-7.32),8.68),sz=(edge(-7.32)+edge(1.36))/2;
  const name=canvas(1360,330);
  name.textBaseline='middle';name.textAlign='center';name.font='bold 283px KaiTi, STKaiti, serif';
  for(const [i,t] of Array.from('橘园食堂').entries()){
   name.fillStyle='#512838';name.fillText(t,178+i*335,182,309);
   name.fillStyle='#ac1130';name.fillText(t,169+i*335,169,309)
  }
  const plaque=mesh(new T.PlaneGeometry(6.41,1.555),new T.MeshBasicMaterial({map:texture(name),transparent:true,depthWrite:false}),false,false);
  plaque.rotation.y=-s.angle-sg;plaque.position.set(...s.v(sx-.501*Math.sin(sg),4.691,sz+.501*Math.cos(sg)));
  for(const x of [-16.25,-7.32,1.36,9.26]){
   const z=edge(x),a=Math.atan(.01796*(x-15.1));
   s.box(x,9.504,z+.36,.066,1.535,.064,0x98999b,a);
   s.box(x,4.54,z+.372,.042,1.11,.061,0xb4b3b0,a)
  }
  for(let j=-2;j<=2;j++){
   s.box(-3+j*1.33,3.45,31.14,.072,.089,4.58,0x384445);
   if(j<2)this.part('glass',-2.335+j*1.33,3.484,31.14,1.301,.043,4.51,0x86c3c5)
  }
  s.box(-3,3.424,33.45,5.52,.1,.12,0x35454c);
  for(const x of [-5.68,-.32])s.box(x,1.824,33.45,.1,3.26,.1,0x35454c);
  // Recessed panes on the east side, with a second shopfront on the
  // return. The shop names here are historical impressions, not a directory.
  for(const [x,z,w,bg,name,ink] of [
   [-22.394,35.759,5.121,'#151d27','coffee','#eef0ee'],
   [-17.912,35.757,3.681,'#366b37','鲜 果','#fbf3d1'],
   [-14.219,29.285,3.639,'#e6e3d8','烘 焙','#68553a'],
   [-11.572,29.287,1.582,'#802337','超市入口','#fff3e1'],
   [-8.752,29.29,3.953,'#654331','BURGER KING','#fff8ed']
  ]){
   s.box(x,3.079,z-.093,w,.965,.203,0x4e4840);
   this.label(name,x,3.073,z+.017,w-.029,.912,0,ink,bg);
   const n=Math.ceil(w/1.257);
   for(let i=0;i<n;i++){
    const X=x-w/2+(i+.5)*w/n;
    s.box(X,1.429,z-.243,w/n-.018,2.304,.076,i%2?0x425a65:0x324753);
    s.box(X,2.191,z-.191,w/n,.061,.095,0x242e33);
    s.box(X,.505,z-.197,w/n,.167,.101,0x67675e);
    for(const q of [-1,1])s.box(X+q*w/n*.49,1.46,z-.208,.057,2.325,.113,0x31393c);
    if(x>-13&&x<-10)for(let side of [-1,1])s.box(X+side*.083,1.171,z-.092,.044,.66,.064,0xcbb37c)
   }
   s.box(x,.253,z-.059,w,.146,.383,0xb2a79d)
  }
  s.box(-20.592,1.493,35.236,8.793,2.622,.212,0x31434a);
  for(let j=0;j<23;j++)s.box(-10.641+j*.174,1.494,29.154,.15,2.281,.122,0x77543f);
  this.label('汉堡王',-8.841,1.719,29.231,2.115,.676,0,'#fff2db','#513f36');
  for(const x of [-10.197,-7.512]){
   this.part('round',x,2.318,29.233,.151,.048,.151,0xe6d5ac,0,PI/2);
   s.box(x,1.028,29.23,.516,.104,.077,0x914023);
   s.box(x,.894,29.23,.396,.045,.078,0xdfb554)
  }
  // Two inset panels and a raised stone sill. Draw the calligraphy and
  // seed heads in one atlas, keeping the leaves off the glass doors.
  s.box(10.291,1.971,29.126,12.634,3.671,.353,0xe9e6dd);
  s.box(10.291,.609,29.341,12.691,.839,.241,0x8c817a);
  const paper=canvas(1536,356);
  paper.fillStyle='#ecebe5';paper.fillRect(0,0,1536,356);
  paper.textBaseline='middle';paper.textAlign='center';
  const scroll=(x,y,sz,n,c)=>{
   paper.font='bold '+sz+'px KaiTi, STKaiti, serif';paper.fillStyle=c;
   for(const [i,ch] of Array.from(n).entries())paper.fillText(ch,x,y+i*sz*1.12,sz*1.11)
  };
  for(let j=0;j<2;j++){
   const u=j*768;
   const fade=paper.createLinearGradient(u,0,u+748,287);
   fade.addColorStop(0,'#d4dfe2');fade.addColorStop(.75,'#f1f2ed');fade.addColorStop(1,'#bdcfd2');
   paper.fillStyle=fade;paper.fillRect(u,0,768,356);
   paper.fillStyle='#a1332a';paper.fillRect(u+433,41,27,71);
   scroll(u+598,105,119,j?'节约':'珍惜','#263537');scroll(u+446,62,17,'东大','#ffebd5');
   const words=j?['谁知盘中餐','粒粒皆辛苦']:['一粥一饭','当思来处不易'];
   words.forEach((t,i)=>scroll(u+378-i*48,59,26,t,'#576463'));
   for(let i=0;i<8;i++){
    const X=u+68+i*31,Y=128+57*Math.sin(i*1.1);
    paper.beginPath();paper.moveTo(X+46,356);paper.quadraticCurveTo(X,Y+93,X,Y);
    paper.strokeStyle=i%2?'#868e53':'#a39959';paper.lineWidth=3;paper.stroke();
    for(let k=0;k<6;k++){
     paper.beginPath();paper.ellipse(X+(k%2?7:-7),Y+k*13,5.4,10.6,k%2?.6:-.6,0,tau);
     paper.fillStyle=i%2?'#d4ae65':'#a8ae6b';paper.fill()
    }
   }
  }
  const panel=mesh(new T.PlaneGeometry(11.902,2.439),new T.MeshLambertMaterial({map:texture(paper)}),false,true);
  panel.position.set(...s.v(10.291,2.247,29.312));panel.rotation.y=-s.angle;
  for(let j=-1;j<=1;j++)s.box(10.291+j*5.988,2.242,29.363,.142,2.613,.135,0x8f8c82);
  for(let j of [-1,1])s.box(10.291,2.242+j*1.248,29.363,12.133,.103,.138,0xdedbd2);
  this.hit(10.29,.18,29.152,12.62,3.657,.525);

  const ad=[[-7.924,30.685],[-.083,30.133],[.976,30.562]];
  for(const [x,z] of ad){
   s.box(x,.864,z,.634,1.24,.081,0x474447);
   s.box(x,1.104,z+.064,.552,.548,.06,0xb34c34);
   s.box(x,.66,z+.064,.532,.288,.062,0xe8ac69);
   for(const q of [-1,1])brace(s,[x+q*.301,.21,z-.361],[x+q*.301,1.475,z],.024,0x35434c);
   this.hit(x,.18,z,.636,1.352,.395)
  }
  // Exterior menu stands and the steel handrails at the edge of the steps.
  for(const x of [-6.59,.68]){
   s.box(x,.25,32.06,.814,.12,.541,0x2e3b43);
   for(const k of [-1,1])s.box(x+k*.32,.897,32.06,.039,1.34,.24,0x43525a);
   s.box(x,1.06,32.11,.75,1.07,.093,0x292933);
   this.label(x<0?'套餐':'今日推荐',x,1.338,32.164,.66,.29,0,'#fff0bd','#9b3222');
   for(const h of [.709,.89,1.07])s.box(x,h,32.178,.523,.109,.024,h>.72?0xdfbb6c:0x99332e);
   this.hit(x,.18,32.06,.82,1.44,.39)
  }
  for(const x of [-5.674,-.326])s.box(x,1.211,31.23,.05,.064,4.32,0xad3431);
  for(const side of [-1,1])for(const z of [3.4,12.94]){
   const x=-27.066+side*.669;
   s.post(x,.446,z,.037,1.418,0x8d8884)
  }
  for(const z of [3.4,12.94])s.box(-27.066,1.142,z,1.47,.051,.062,0x797677);
  const paver=(x,z,w,d,col,dy=0)=>{
   const floor=(u,v)=>[u,height(...s.pt(u,v))-s.base+.055+dy,v];
   const v=(u,z)=>s.v(...floor(u,z));
   s.tops.quad(v(x-w/2,z-d/2),v(x-w/2,z+d/2),v(x+w/2,z+d/2),v(x+w/2,z-d/2),col,1,1,s.i)
  };
  for(let x=-24;x<17;x+=2)for(let j=0;j<6;j++)paver(x,edge(x)+3.44+j*.93,2.002,.924,(x/2+j)%2===0?0xa58a7b:0xa99081);
  for(let n=0;n<24;n++)paver(-3,48+n*1.14,3.499,1.143,0xc5b8a8,.019);
  for(let n=0;n<14;n++)paver(-28-n*1.045,8.22,1.049,5.371,0xb7b3aa,.009);
  // Short garden walk and brick strip in front of the red letters.
  for(let j=0;j<26;j++){
   const x=-20.44+j*1.043;
   paver(x,71.388,1.047,2.182,0xcfc7ba,.043);
   for(let k=0;k<6;k++)paver(x,72.951+k*.704,1.046,.695,(j+2*k)%3===0?0xa9826f:0xad8b78,.059)
  }
  for(const [x,z,h] of [[-19.497,58.49,108],[-18.12,54.124,91],[-18.71,64.93,86],
    [-24.8,68.133,112],[5.816,55.267,97],[4.66,63.994,111],[10.461,65.591,86],[17.611,57.786,97]])
   planted.push([...s.pt(x,z),h,1]);
  // The red motto is kept low and offset from the direct route to the doors.
  const sx0=-8.934,sz0=66.893;
  const Y=height(...s.pt(sx0,sz0))-s.base;
  s.box(sx0,Y+.131,sz0,8.363,.233,.33,0xc33023);
  const slogan=canvas(1536,180);
  slogan.font='bold 162px KaiTi, STKaiti, serif';
  slogan.textAlign='center';slogan.textBaseline='middle';
  for(const [i,ch] of Array.from('立德树人生为首位').entries()){
   const x=108+177*i+(i>3?86:0);
   slogan.fillStyle='#741818';slogan.fillText(ch,x+5,101,174);
   slogan.fillStyle='#d51924';slogan.fillText(ch,x,95,174)
  }
  const letters=mesh(new T.PlaneGeometry(8.217,1.093),new T.MeshBasicMaterial({
   map:texture(slogan),alphaTest:.35,side:T.DoubleSide}),false,false);
  letters.position.set(...s.v(sx0,Y+.726,sz0+.068));letters.rotation.y=-s.angle;
  for(let j=0;j<8;j++){
   const x=sx0+(j-3.5)*.947+(j>3?.231:-.231);
   s.box(x,Y+.254,sz0,.05,.24,.06,0xb82019)
  }
  this.hit(sx0,Y-.17,sz0,8.363,1.56,.4);
  const shrubs=[];
  for(const [x,z,r,f=1] of [[-14.922,56.227,1.56],[-16.13,57.8,1.45],[-18.21,57.11,1.09],
   [-6.81,59.28,.75],[-5.91,56.71,.71],[-12.14,54.066,1.16],[-16.988,64.78,.794],
   [4.33,56.7,1.18],[6.54,57.66,1.32],[9.11,63,1.48],[12.03,61.38,.82],[14,58,.91],
   [8,52,1.14,2.21],[-8.719,58.26,.838,2.61],[11.68,58.77,.95,1.67],[-19.68,63,1.08,1.44],
   [-16.284,60.464,1.219],[-11.427,63.582,.957],[-9.799,60.633,1.282],[-7.632,57.423,.954,1.28],
   [-18.687,59.539,1.152,1.684],[2.844,58.313,1.327,1.355],[8.119,62.644,1.228],
   [3.628,65.64,.985],[6.449,64.734,1.087],[4.845,59.548,1.668]]){
   const y=height(...s.pt(x,z))-s.base;
   for(let i=0;i<11;i++){
    const a=i*2.3999,t=r*Math.sqrt(i/19),u=x+t*Math.cos(a),v=z+t*Math.sin(a);
    const h=(r*.829-t*.46)*f;
    shrubs.push([...s.v(u,y+h*.674,v),r*.592,h,r*.517,f>2?[0x366c4f,0x4e7e6d][i%2]:[0x6a8c37,0x729242,0x557939,0x5d853e][i%4],a])
   }
   this.hit(x,y,z,r*1.72,r*f*1.16,r*1.72)
  }
  // At walking distance switch the same shrubs to leaf sprays.
  const mat=new T.MeshLambertMaterial({vertexColors:true}),detail=canopyMesh(24,72);
  const coarse=clusterGeometry([[-.21,-.02,.18,.87,.87,.81,.91],[.28,.08,-.09,.8,.947,.89,1.04]]);
  tileRows(shrubs,coarse,mat,{span:54,max:438,cast:true,detail});
  treeParts.push({material:mat},{material:detail.mat});
  // Low, irregular flower drifts stop short of the east door centre line.
  const flowers=[];
  for(const [x,z,w] of [[-16.835,67.682,2.486],[-5.672,64.347,3.38],[4.3,68,3.546],[6.6,63.47,2.6]]){
   for(let j=0;j<74;j++){
    const a=j*2.399,r=Math.sqrt((j+.5)/74),u=x+Math.cos(a)*r*w*.49,v=z+Math.sin(a)*r*.596;
    const [X,Z]=s.pt(u,v);
    flowers.push([X,height(X,Z)+.131+.094*Math.sin(13.817*j),Z,.178,.134,.186,j%3===0?0xdba441:j%3===1?0x749639:0x93ad54,a])
   }
  }
  tileRows(flowers,new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),{max:86,span:76,cast:false});
  // Pair of low cycads on the grass behind the motto.
  for(const [x,z] of [[-8.368,64.51],[-10.27,64.64]]){
   const y=height(...s.pt(x,z))-s.base;
   s.post(x,y+.367,z,.152,.733,0x624b37);
   this.hit(x,y,z,.633,1.279,.633)
  }
  for(const x of [-6.34,.48])for(const z of [53.12,65.04,72.62]){
   const y=height(...s.pt(x,z))-s.base;
   s.box(x,y+.29,z,.121,.636,.139,0x313a39);this.lamp(x,y+.56,z,.126,.105,.146)
  }
 }

 static gardens(k){
  const b=D.b.find(b=>b.id===299961611);if(!b)return;
  const g=k.site(b.x,b.z,-PI/2-.0525);
  // Use the shared frond atlas. Individual ribs arch out from each trunk.
  for(const [x,z] of [[-8.368,64.51],[-10.27,64.64]]){
   const [X,Z]=g.pt(x,z);
   k.shadow.add(g,x,z,1.03,.88,1,.62);
   k.garden.add('palm',X,height(X,Z)+.393,Z,2.942,1.537,2.942,0x448437,g.angle);
   k.garden.add('fern',X,height(X,Z)+.276,Z,2.252,1.071,2.251,0x40732b,g.angle+1.16)
  }
  for(const [x,z,w] of [[-15.53,60.34,4.11],[5.13,61.36,3.96],[7.114,59.1,5.11],
   [-11.635,56.88,5.65],[-7.98,57.51,2.27],[9.632,63.756,3.44]]){
   k.shadow.add(g,x,z,w,2.29,1.025,.42);
   k.garden.bed(g,x,z,w,1.385,.65,'sedge',[0x64862d,0x7b9a3e,0x94a84c])
  }
 }
 dining(){
  const [lo,hi]=this.levels;
  const deck=(x1,x2,z1,z2,y)=>{
   const x=(x1+x2)*.5,z=(z1+z2)*.5,w=x2-x1,d=z2-z1;
   this.part('floor',x,y-.112,z,w,.224,d,y===lo?0xe4dece:0xd2c2ab);
   this.hit(x,y-.21,z,w,.21,d,true);
   if(y===hi)this.hit(x,y-.219,z,w,.114,d)
  };
  deck(-25.1,24.18,-19.7,28.96,lo);
  deck(-25.1,24.18,-19.7,8.61,hi);
  deck(-25.1,24.18,20.19,28.96,hi);
  deck(-25.1,-12.99,8.61,20.19,hi);deck(-9.01,24.18,8.61,20.19,hi);
  const bronze=0x8c643e;
  for(const x of [-20,-12,-4,4,12,20])for(const z of [-8,0,8,16,24]){
   if((x===-12&&z>=8)||(x===-4&&z>=16)||z===-8||x===20&&z>=8)continue;
   if(x===-4||x===-20&&z>=8)continue;
   this.hit(x,lo,z,.59,8.86,.59);
   this.box(x,4.59,z,.55,8.96,.55,0xe5decb);
   for(const y of this.levels){
    this.wood(x,y+.64,z,.59,1.28,.59,0xae794c);
    this.box(x,y+.104,z,.623,.21,.623,bronze);
    this.box(x,y+1.3,z,.617,.047,.617,bronze);
    this.shade(x,y,z,.6,.6);
    for(const k of [-1,1]){
     this.box(x+k*.289,y+2.58,z,.057,1.46,.185,0x7a644f);
     this.lamp(x+k*.323,y+2.58,z,.029,1.36,.142,0xffebb1)
    }
   }
  }
  for(let i=0;i<2;i++){
   const y=this.levels[i];
   // Flush luminous ceiling down the service aisle, slats over the booths.
   this.box(-.42,y+4.15,-11.7,49.3,.23,10.3,0xf1ebe2);
   for(let j=0;j<19;j++)for(const z of [-12.72,-8.64])this.round(-23+j*2.55,y+4.026,z,.132,.039,0xfff9de);
   for(let j=0;j<6;j++){
    const x=-20.5+j*8;
    for(let k=0;k<5;k++){
     const z=-3+k*6.86;
     if(!i&&j===1&&z>7&&z<21)continue;
     this.box(x,y+4.153,z,7.99,.228,.272,0xeee6d6);
     this.box(x,y+3.947,z,4.41,.096,.442,0x716956);
     this.lamp(x,y+3.886,z,4.22,.048,.348);
     for(const dx of [-1.63,1.63])this.box(x+dx,y+4.093,z,.036,.25,.036,bronze)
    }
   }
   for(let j=0;j<38;j++){
    const x=j<19?16.04+j*.422:-24.66+(j-19)*.422;
    this.wood(x,y+4.063,10.65,.096,.133,34,0xa37e53)
   }
   this.stalls(i,y);
   this.seating(i,y);
   this.returnPoint(y);
  }
  this.stairs();
  this.shops(lo);
  this.supper(hi);
  this.people();
  // Give the overhead sign a clear sightline from the approach.
  for(const [x,z,name,subtitle,angle,width] of [
   [-3,15.941,'← 二楼风味　　大伙快餐 ↑','2F   /   1F',0,5.31],
   [-3,5.24,'← 南门　　餐具回收 →','SOUTH    /    RETURN',0,4.44],
   [-11,19.006,'↑ 二楼风味餐厅','2F    /    FLAVOURS',0,3.91],
   [-11,6.36,'↓ 一楼大厅','1F    /    EXIT',PI,3.76],
   [-3,14.13,'← 教工专座　　私房菜 →','2F    /    DINING',PI,5.12]
  ]){
   const y=this.levels[z===6.36||z===14.13?1:0];
   this.box(x,y+3.02,z,width,.666,.085,0x22443e);
   this.label(name,x,y+3.02,z+.05*Math.cos(angle),width,.622,angle,'#fff1cb','#24544a',subtitle);
   const other=z===5.24?'← 餐具回收　　南门 →':z===6.36?'风味餐厅 ↑':z===14.13?'← 私房菜　　教工专座 →':z===19.006?'一楼大厅 ↑':'东门出口 ↑';
   this.label(other,x,y+3.02,z-.05*Math.cos(angle),width,.619,angle+PI,'#fff1cb','#24544a');
   for(const j of [-1,1])this.box(x+j*width*.358,y+3.75,z,.035,.86,.035,0x484132)
  }
 }
 stairs(){
  // 13 + 13 risers and a level intermediate landing. The drawn treads,
  // rails and contact use the same dimensions in both directions.
  const start=20.2,run=.4,rise=.175,landing=1.2,x=-11,[lo,hi]=this.levels;
  const rail=0x67503b,edge=0x596569;
  const levelAt=z=>{
   const d=start-z,t=d<=5.2?d:Math.max(5.2,d-landing);
   return lo+clamp(Math.ceil(t/run-1e-7),0,26)*rise
  };
  this.riser=levelAt;
  const runRail=(x,z0,z1,y0,y1)=>{
   const n=Math.max(1,Math.ceil(Math.abs(z1-z0)/1.32));
   for(let j=0;j<=n;j++)this.round(x,lerp(y0,y1,j/n)+.516,lerp(z0,z1,j/n),.041,1.064,edge);
   for(const h of [.17,.48,.75,1.064])this.beam([x,y0+h,z0],[x,y1+h,z1],h>1?.106:.042,h>1?rail:edge)
  };
  for(let j=0;j<26;j++){
   const z=start-(j+.5)*run-(j>=13?landing:0),y=lo+(j+1)*rise;
   this.part('floor',x,y-.121,z,3.99,.242,.4,0xcac6ba);
   this.box(x,y-.021,z+.2,4,.042,.034,edge);
   for(const sign of [-1,1])this.box(x+sign*1.63,y+.005,z+.127,.49,.011,.042,0xede1c3)
  }
  const mid=(lo+hi)*.5;
  this.part('floor',x,mid-.114,14.4,4,.228,landing,0xcac6ba);
  this.hit(x,lo-.21,14.4,3.98,4.76,11.62,(u,v)=>this.site.base+levelAt(Venues.local(this.site,{x:u,y:0,z:v}).z));
  for(const side of [-1,1]){
   const X=x+side*1.96;
   for(const [z,Z,y,Y] of [[20.18,15,lo+.112,mid],[15,13.8,mid,mid],[13.8,8.61,mid+.09,hi],[19.99,8.66,hi,hi]])runRail(X,z,Z,y,Y);
   for(let k=0;k<14;k++){
    const z=19.8-k*.83,yt=levelAt(z);
    this.hit(X,lo,z,.143,yt-lo+1.08,.86);
    this.wood(X,(lo+yt)*.5-.02,z,.121,yt-lo+.04,.828,0xb39773)
   }
   this.hit(X,hi-.16,14.4,.135,1.24,11.54);
   this.box(X,hi-.1,14.4,.14,.236,11.7,edge);
   for(let n=0;n<3;n++)this.beam([X+.008*side,lo+.985+n*.085,20.1],[X+.008*side,mid+.884+n*.085,15.08],.024,0xc7b894)
  }
  for(const h of [.19,.47,.76,1.064])this.box(x,hi+h,20.14,4,.075,.078,h>1?rail:edge);
  for(let j=-1;j<=1;j++)this.round(x+j*1.87,hi+.516,20.14,.044,1.063,edge);
  this.hit(x,hi-.05,20.14,4,1.14,.12);
  this.shade(x,lo,14.4,4,11.7)
 }

 stalls(level,y){
  // SEU Logistics, 30 June 2025. Six basic and two special windows.
  // Service order, prices and the two sample snack windows are illustrative.
  const rows=level?['教工专窗','粤式烧腊','大碗汤','卤汁木桶饭','白金成牛肉面','麻辣香锅','湘味盖浇饭','铁板烧','瓦香鸡','肥肠鸡']:
   ['精品小碗菜','大伙快餐','大伙快餐','精品菜','大伙快餐','大伙快餐','大伙快餐','大伙快餐','煎包煎饺','手工水饺'];
  const steel=0xafb3ac,char=0x383633,oak=0xbb8751,ink='#fff9e5',z=-15.22;
  this.box(-.4,y+2.05,-19.05,49.2,4.16,1.43,0xdfdfd3);
  this.hit(-.42,y,-17.32,49.24,3.98,4.98);
  this.box(-.36,y+.404,z,47.3,.808,.8,0x6b4a30);
  this.wood(-.36,y+.445,z+.441,47.3,.716,.125,0xd0a569);
  this.lamp(-.36,y+.783,z+.514,47.32,.032,.038,0xffdc8f);
  this.box(-.36,y+.861,z,47.42,.116,1.217,0xf5eed6);
  this.box(-.36,y+1.59,z+.25,47.4,.061,.596,steel);
  this.part('glass',-.36,y+1.348,z+.501,47.25,.425,.027,0xcee3e3);
  this.box(-.36,y+3.49,z,47.42,1.054,.74,char);
  this.box(-.36,y+3.988,-17.11,47.46,.145,4.48,0xd9d7c8);
  const palette=[0xab462b,0xc89b56,0x568344,0xb96224,0x873931,0xefbe62,0x678142,0xa63524];
  // Each window has a tray stack, till, overhead display and serving pans.
  for(let j=0;j<=10;j++){
   const divider=-23.96+j*4.72;
   this.wood(divider,y+2.46,z+.066,.294,3.088,.76,0xad7d4f);
   this.box(divider,y+2.54,z+.479,.263,2.93,.048,0xb49061);
   for(const side of [-1,1])this.box(divider+side*.147,y+2.46,z+.485,.027,3.082,.058,0x494f4d);
   for(const h of [3.01,3.64]){
    this.lamp(divider,y+h,z+.505,.26,.29,.043,0xffe8b4);
    this.part('round',divider,y+h,z+.546,.087,.029,.087,0x775634,0,PI/2)
   }
   if(j===10)break;
   const x=divider+2.36,hot=level||j===0||j===3,bar=level?[0x385752,0x9b4234,0x74543c][j%3]:[0x553225,0x943f36,0x317784,0xb57d48,0xeaa343][Math.min(j,4)];
   this.box(x,y+3.412,z+.403,4.41,.894,.11,bar);
   for(let k=-8;k<=8;k++){
    const h=(!level&&j>=4?.3+.028*k:.298);
    this.wood(x+k*.253,y+4-h*.5,z+.483,.167,h,.122,0x583d31)
   }
   // Tiled kitchen wall, steel pass and preparation table behind the counter.
   this.box(x,y+.425,-17.96,4.696,.85,.728,0xb4bcb9);
   this.box(x,y+.893,-17.93,4.697,.103,.869,0xe9e7d8);
   this.box(x,y+2.076,-18.3,4.72,2.26,.077,level?0xc6cfcc:0xc6d7da);
   for(let k=-3;k<=3;k++)this.box(x+k*.66,y+2.086,-18.247,.022,2.22,.024,0xa5b6b6);
   for(const k of [1,1.64,2.28,2.92])this.box(x,y+k,-18.24,4.71,.022,.024,0x9facac);
   this.box(x,y+3.39,-17.83,4.636,.56,1.026,0xb3b7b4);
   this.lamp(x,y+3.088,-17.43,4.15,.066,.162);
   for(let k=0;k<4;k++){
    this.round(x+1.1,y+.967+.056*k,-17.81,.212,.057,0xf1eee5);
    this.round(x+1.71,y+1.013+.051*k,-17.81,.146,.092,0xe0e1d8)
   }
   this.round(x-1.063,y+1.062,-17.85,.29,.236,0x838e93);
   this.round(x-1.063,y+1.177,-17.85,.298,.039,0xb7bdbd);
   this.round(x-1.063,y+1.217,-17.85,.055,.06,0x51463d);

   if(!level&&j>=4){
    this.part('lamp',x,y+3.676,z+.526,4.354,.058,.06,0xffdb8e,0,0,-.108)
   }
   const sign=!level&&j>=4&&j<8?'大　　伙':rows[j];
   this.label(sign,x,y+3.349,z+.559,3.731,.662,0,ink,null,'','KaiTi');
   this.box(x,y+2.785,z+.068,.047,.396,.08,char);
   this.box(x,y+2.452,z+.168,1.67,.862,.133,0x21242a);
   const card=this.label((j===5&&!level?'大伙快餐自选':rows[j])+'  '+String(j+1).padStart(2,'0'),x,y+2.47,z+.241,1.562,.734,0,'#ffffff','#f1ede0');
   const t=card.material.map,ctx=t.image.getContext('2d'),W=t.image.width,H=t.image.height;
   ctx.fillStyle='#fdfcf7';ctx.fillRect(0,0,W,H);
   ctx.fillStyle=hot?'#235652':'#ba1923';ctx.fillRect(0,0,W,H*.31);
   ctx.fillStyle='#fffcf3';ctx.font='bold 31px Microsoft YaHei UI';ctx.fillText((j===5&&!level?'大伙快餐自选 (1)':rows[j]),W/2,H*.16,W*.97);
   ctx.fillStyle='#c1c7c4';
   for(let n=1;n<3;n++)ctx.fillRect(W*n/3,H*.31,1,H*.69);
   ctx.fillRect(0,H*.649,W,1.3);
   ctx.fillStyle='#263435';ctx.font='bold 23px Microsoft YaHei UI';
   const menu=level?['现制','热汤','面饭','时蔬','蒸点','小炒']:['青菜','番茄蛋','土豆丝','豆腐','红烧肉','例汤'];
   for(let k=0;k<6;k++)ctx.fillText(menu[k],W*((k%3+.5)/3),H*(.5+.289*Math.floor(k/3)),W*.281);
   t.needsUpdate=true;
   this.box(x-1.774,y+1.193,z+.171,.08,.541,.088,char);
   this.box(x-1.774,y+1.312,z+.27,.398,.249,.17,0x49413a);
   this.lamp(x-1.774,y+1.324,z+.363,.326,.167,.018,0x9bdaae);
   this.lamp(x-1.81,y+1.331,z+.379,.164,.086,.01,0x306b6c);
   for(let k=0;k<10;k++)this.box(x+1.77,y+.942+k*.026,z+.08,.458,.021,.664,k%2?0x9d401d:0xc35b34);
   this.box(x,y+2.925,z+.08,.647,.064,.169,0x343333);
   for(const sign of [-1,1])this.box(x+sign*.183,y+2.88,z+.093,.064,.105,.133,0x343333);
   // Coloured labels and relief on the buffet pans. Use the standard room
   // batches, with the small pieces confined to the central serving bays.
   const close=!level&&j>=3&&j<=7;
   const colors=[0x218d5b,0xf0bd3d,0xb93420,0xb93420,0x1677aa,0x21965a];
   for(let k=0;k<6;k++){
    const X=x+(k-2.5)*.497;
    this.box(X,y+1.067,z+.207,.022,.144,.027,steel);
    this.box(X,y+1.138,z+.207,.146,.098,.014,colors[(k+j)%6]);
    this.lamp(X,y+1.151,z+.216,.092,.009,.006,0xffecb6);
    if(close)this.lamp(X,y+1.119,z+.216,.066,.011,.006,0xffecbb)
   }
   for(let k=0;k<12;k++){
    const X=x+(k%6-2.5)*.497,Z=z-.19+.423*Math.floor(k/6);
    this.box(X,y+.945,Z,.482,.076,.402,steel);
    const col=palette[(j*3+k+level)%palette.length];
    this.box(X,y+.989,Z,.428,.044,.344,col);
    if(close&&quality>0){
     for(let u=0;u<12;u++){
      const i=(k*97+j*11+u*19),c=u%4===1?palette[(j+k+5)%8]:u%5===2?0xe4bd52:col;
      this.part('morsel',X+(u%4-1.5)*.098+.009*Math.sin(i),y+1.021+.012*Math.cos(i),
       Z+(Math.floor(u/4)-1)*.098,.053,.034,.066,c,i*.317)
     }
    }else if(quality>0)for(let u=0;u<4;u++)
     this.box(X+(u%2-.5)*.197,y+1.018,Z+(Math.floor(u/2)-.5)*.15,.123,.041,.102,u===2?palette[(j+k+1)%8]:col,u*.42)
   }
   if(!level&&j===5){
    const stamp=this.label('2 元爱心套餐',x-1.161,y+1.787,z+.565,1.152,.479);
    const c=stamp.material.map.image.getContext('2d'),w=c.canvas.width,h=c.canvas.height;
    c.clearRect(0,0,w,h);c.fillStyle='#ffe043';c.strokeStyle='#902e15';c.lineWidth=5;c.beginPath();
    c.roundRect(22,33,w-31,h-42,35);c.fill();c.stroke();
    c.beginPath();c.moveTo(71,102);c.bezierCurveTo(-59,29,43,-11,71,22);
    c.bezierCurveTo(108,-9,184,33,71,102);c.fill();c.stroke();
    c.fillStyle='#a00f15';c.font='bold 43px Microsoft YaHei UI';c.fillText('2元',72,52,94);
    c.font='bold 44px Microsoft YaHei UI';c.fillText('爱心套餐窗口',w*.627,78,w*.63);
    c.fillStyle='#b12620';c.beginPath();c.roundRect(36,109,w-62,47,18);c.fill();
    c.fillStyle='#fff4c3';c.font='bold 25px Microsoft YaHei UI';c.fillText('一荤一素 · 开胃咸菜 · 米饭',w/2,132,w-85);
    stamp.material.map.needsUpdate=true;
    this.part('round',x,y+1.793,z+.536,.139,.029,.139,0xf2c024,0,PI/2);
    this.label('1',x,y+1.794,z+.562,.289,.317,0,'#b23020')
   }
   const dish=level?rows[j]:['小碗菜','荤素套餐','时蔬套餐','精品菜','家常套餐','2 元爱心套餐','时令小炒','红烧肉饭','煎包','手工水饺'][j];
   this.action(x,y,z+.7,2.86,'取餐 · '+dish,()=>this.order(dish),0,1.04)
  }
  this.shade(-.44,y,z,47.36,1.56,.67)
 }
 returnPoint(y){
  const x=19.62,z=4.44;
  this.box(x,y+.36,z,3.442,.72,1.23,0x535750);
  this.box(x,y+.774,z,3.58,.084,1.31,0xbcbeb8);
  this.box(x,y+1.536,z-.457,3.47,1.57,.178,0x767973);
  this.label('餐 具 回 收',x,y+2.018,z-.353,3.3,.531,0,'#ffefce','#23544a','TRAY RETURN');
  for(const a of [-1,1]){
   this.box(x+a*.915,y+1.24,z-.324,1.45,.59,.12,0x222f34);
   for(let j=0;j<4;j++)this.box(x+a*.91,y+.852+.055*j,z+.17,.51,.04,.393,0xe1d8c4)
  }
  this.shade(x,y,z,3.512,1.39);this.hit(x,y,z,3.45,2.27,1.27);
  this.action(x,y,z+.67,2.65,'餐具回收',()=>{
   notice(this.stallOrder?'餐盘已归还，谢谢。':'用餐后可以在这里归还餐盘。');
   this.stallOrder=null;this.tray.visible=false;this.bites=this.taste=0;
   if(this.spoon)this.spoon.visible=false;
   if(Journey.objective?.course?.room===this)Journey.abortRoute(true)
  })
 }

 seating(level,y){
  const steel=0x66706f,top=level?0xb6885b:0xe9e2d3;
  // Clear main aisle, cross-aisles under the column grid and stair landing.
  const cols=[-22.64,-19.42,-16.24,-11.03,-7.61,.83,4.12,7.45,11.22,15.55,18.74,21.94];
  for(const [i,x] of cols.entries())for(const [j,z] of [-5.75,-2.55,2.47,5.53,10.54,13.78,18.54,21.67,25].entries()){
   if(x===-11.03||x<-19&&z>3&&z<13||x>15&&z>1&&z<8||x>14&&z>8||x<-15&&z>21||z>21&&x>4)continue;
   if(level&&x<-15.5&&z>7.5)continue;
   const dark=level?0x62493d:steel;
   this.hit(x,y,z,2.003,.887,1.823);
   this.shade(x,y,z,1.91,1.67,.67);
   this.wood(x,y+.749,z,1.955,.063,.815,top);
   this.box(x,y+.677,z,1.79,.085,.637,dark);
   for(const a of [-1,1]){
    this.box(x+a*.738,y+.379,z,.077,.679,.165,dark);
    this.box(x+a*.738,y+.047,z,.105,.089,1.541,dark);
    for(const b of [-1,1]){
     const X=x+b*.476,Z=z+a*.698;
     const pad=level?[0xc08b51,0x58746a,0x8d573e][(i+j)%3]:[0x88bcb1,0x9ac7b5,0x76a69a][i%3];
     this.box(X,y+.237,Z,.078,.417,.083,dark);
     this.box(X,y+.071,Z,.629,.065,.073,dark);
     this.box(X,y+.453,Z,.556,.059,.407,pad);
     this.box(X,y+.674,Z+a*.165,.063,.417,.056,dark);
     this.box(X,y+.818,Z+a*.185,.532,.164,.061,pad)
    }
    if((j+i)%8!==2)this.action(x,y,z+a*.883,1.44,'入座 · '+(level+1)+'楼',()=>this.takeSeat(x,y,z,a),.89,.81)
   }
   if((j+i)%3===0){
    this.wood(x+.821,y+.879,z,.209,.189,.147,0x8e623b);
    this.box(x+.821,y+.999,z,.131,.079,.084,0xfff5e2)
   }
   if((j+i)%8===2){
    if(Math.abs(x)<14&&z>-6.5)this.taken.push([x-.476,y,z+.703,level]);
    this.box(x-.47,y+.805,z+.12,.505,.037,.361,0x914d34);
    this.round(x-.5,y+.858,z+.119,.147,.092,0xefe4d3);
    this.round(x-.5,y+.909,z+.119,.113,.012,0xa5532b);
    this.round(x+.125,y+.921,z+.138,.072,.28,0x647676)
   }
  }
  if(level){
   this.label('教工专座',15.034,y+2.57,15.49,3.73,.665,-PI/2,'#fff7cc','#255044','STAFF DINING');
   for(const z of [13.91,17.06])this.box(15.041,y+3.449,z,.042,1.42,.044,steel);
   for(const z of [10.6,14.6,18.6,22.6])for(const x of [22.34,17.724])this.booth(x,y,z,0x526f65)
  }
 }
 booth(x,y,z,pad){
  this.wood(x,y+.754,z,2.48,.077,.853,0xc79058);
  for(const side of [-1,1]){
   this.box(x+side*.857,y+.37,z,.084,.732,.41,0x4e3e35);
   this.wood(x,y+.182,z+side*.859,2.546,.36,.702,0x694637);
   this.box(x,y+.421,z+side*.802,2.488,.159,.657,pad);
   this.box(x,y+.829,z+side*1.119,2.472,.921,.182,pad);
   this.wood(x,y+1.286,z+side*1.119,2.512,.069,.204,0xa27142);
   this.hit(x,y+.319,z+side*1.119,2.512,.997,.204);
   this.action(x,y,z+side*.783,2.385,'卡座入座',()=>this.takeSeat(x,y,z,side),.67)
  }
  this.box(x,y+3.51,z,.041,1.38,.041,0x35363a);
  this.round(x,y+2.78,z,.292,.235,0x9c633d);
  this.lamp(x,y+2.645,z,.377,.041,.365);
  this.hit(x,y,z,2.54,.814,2.41);
  this.shade(x,y,z,2.6,2.44,.61)
 }
 shops(y){
  const sign=(x,z,w,txt,col,subtitle='')=>{
   this.box(x,y+2.9,z,.24,.76,w,0x604a37);
   this.label(txt,x-.126,y+2.91,z,w-.025,.722,-PI/2,'#fff8e6',col,subtitle)
  };
  // A bakery display, cold drinks and counter on the right when entering.
  for(const [z,title,colour] of [[12.48,'烘 焙 坊','#94603c'],[17.65,'蜜 雪 冰 城','#c22b2c'],[22.85,'茶 饮','#34644d']]){
   sign(16.99,z,5.21,title,colour);
   this.wood(17.53,y+.48,z,1.21,.96,5.184,0xb17f59);
   this.box(17.469,y+1.02,z,1.28,.125,5.196,0xe8e6dd);
   this.part('glass',17,y+1.473,z,.04,.742,4.94,0xb6d8da);
   this.box(17.51,y+1.877,z,1.13,.064,5.22,0x654739);
   this.lamp(17.47,y+1.813,z,.053,.044,4.873);
   for(let k=0;k<2;k++){
    if(k)this.part('glass',17.47,y+1.48,z,1.103,.039,4.937,0x93afb7);
    for(let i=0;i<13;i++){
     const Z=z-2.14+i*.344;
     if(z===12.48){
      this.part('bread',17.362,y+1.167+.39*k,Z,.231,.112,.157,[0xda9d57,0xc2823a,0x945324][(i+k)%3]);
      for(let j=-1;j<=1;j++)this.box(17.36+j*.087,y+1.272+.39*k-.012*Math.abs(j),Z,.033,.014,.128,0xffdaa2,.447)
     }else{
      this.round(17.26,y+1.218+.391*k,Z,.092,.24,i%3?0xf6ebd6:0xd14932);
      this.round(17.26,y+1.351+.391*k,Z,.103,.022,0xefede4)
     }
    }
   }
   this.wood(23.62,y+1.81,z,.52,3.65,5.19,0xbb9163);
   this.box(23.022,y+.456,z,1.21,.91,5.19,0x597172);
   this.box(23.016,y+.94,z,1.33,.083,5.19,0xe8d7bd);
   for(let j=-2;j<=2;j++){
    this.box(23.061,y+1.667,z+j*.974,.59,1.32,.815,0x4e4b3e);
    this.box(22.73,y+1.683,z+j*.974,.076,1.174,.677,j%2?0x844837:0x32473e);
    this.round(22.499,y+1.118,z+j*.974,.095,.273,0xe5f0db)
   }
   this.hit(19.97,y,z,6.46,3.2,5.23);
   this.action(16.61,y,z,2.576,z===12.48?'取餐 · 烤面包':'取餐 · 果茶',()=>this.order(z===12.48?'面包':'果茶'),0,1.149)
  }
  for(const z of [9.88,15.06,20.26,25.5]){
   this.wood(17,y+1.81,z,.284,3.63,.211,0x966c47);
   this.box(20.58,y+1.71,z,6.94,3.42,.082,0xeee4d4)
  }
  this.wood(-19.73,y+.49,24.35,9.93,.991,1.28,0xa67748);
  this.box(-19.73,y+1.04,24.35,10,.093,1.38,0xdfcfb5);
  this.label('汉 堡 王',-19.69,y+2.92,23.71,9.67,.74,PI,'#fff6dc','#7a3b26');
  this.hit(-19.73,y,26.204,10,3.4,5.18);
  this.action(-19.7,y,23.5,2.86,'取餐 · 汉堡',()=>this.order('汉堡套餐'))
 }
 supper(y){
  // The private room and booths are at the south end, local negative X.
  const red=0x9b4938;
  for(const z of [10.83,15.02])for(const x of [-16.81,-21.29])this.booth(x,y,z,red);
  for(const [z,d] of [[19.94,3.291],[26.88,4.017]]){
   this.wood(-13.46,y+1.8,z,.146,3.62,d,0x835835);
   this.hit(-13.46,y,z,.17,3.68,d);
   for(let i=0;i<8;i++)this.box(-13.357,y+1.868,z+(i-3.5)*.395,.079,3.49,.146,0xbb9162)
  }
  this.wood(-18.91,y+1.898,18.37,10.91,3.82,.178,0x956443);
  this.hit(-18.91,y,18.37,10.91,3.82,.178);
  for(let i=0;i<26;i++)this.box(-13.93-i*.388,y+1.953,18.24,.088,3.81,.123,0xc39459);
  this.wood(-13.45,y+3.12,23.26,.24,.762,3.428,0x603d2a);
  this.label('橘 园 私 房 菜',-13.309,y+3.12,23.26,3.28,.695,PI/2,'#ffe3a4');
  const x=-19.48,z=23.49;
  this.round(x,y+.389,z,.384,.778,0x643729);
  this.round(x,y+.788,z,1.766,.09,0xb4764b);
  this.round(x,y+.86,z,1.182,.062,0xe5bf83);
  this.round(x,y+2.83,z,.837,.254,0xbf7540);
  this.round(x,y+2.678,z,.736,.049,0xffdaa2);
  this.round(x,y+3.509,z,.039,1.18,0x766046);
  this.hit(x,y,z,4.94,.881,4.91);
  this.shade(x,y,z,4.08,4.08);
  for(let n=0;n<10;n++){
   const a=tau*n/10,dx=Math.sin(a),dz=Math.cos(a);
   // Leave a clear place for the tray between each radially oriented pair
   // of chopsticks and the tea saucer. Face the player towards the centre.
   const cx=x+dx*1.476+dz*.354,cz=z+dz*1.476-dx*.354;
   this.round(cx,y+.844,cz,.128,.027,0xf1eee6);
   this.round(cx,y+.908,cz,.073,.107,0xeee4cc);
   this.round(cx,y+.964,cz,.067,.009,0x9c5829);
   for(let k of [.295,.317])this.box(x+dx*1.425-dz*k,y+.849,z+dz*1.425+dx*k,.012,.014,.342,0x714326,a);
   this.action(x+dx*2.42,y,z+dz*2.42,2.11,'圆桌入座',()=>{
    this.sitAt(x+dx*2.075,y,z+dz*2.075,-a,x+dx*1.465,y+.838,z+dz*1.465,n>4?-1:1)
   },.29);
   this.round(x+dx*2.075,y+.226,z+dz*2.075,.069,.46,0x55392d);
   this.box(x+dx*2.075,y+.466,z+dz*2.075,.625,.089,.518,red,a);
   this.box(x+dx*2.3,y+.767,z+dz*2.3,.611,.641,.083,0x744a31,a);
   this.hit(x+dx*2.3,y+.446,z+dz*2.3,.611,.641,.083,false,-a)
  }
 }

 people(){
  // Generic roles on the existing actor system, no photographic textures.
  for(const [i,y] of this.levels.entries()){
   for(const [k,x] of [-16.8,-2.99,7,17.3].entries()){
    this.npcAt('ju-cook-'+i+'-'+k,x,y+.009,-16.48,PI,'walker','窗口师傅','食堂工作人员');
    Object.assign(this.npc.at(-1),{style:k%2?0xd7cdb3:0x9a332e,vendor:true,face:k%2?'shen':'lin'})
   }
   for(const [k,x,z,h] of [[0,-17.44,-13.61,.06],[1,8,-13.24,-.1],[2,13.15,-11.02,1.21],[3,-14.62,1.91,2.55]]){
    this.npcAt('ju-guest-'+i+'-'+k,x,y+.01,z,h,k%2?'hiker':'walker','同学','来吃饭的同学');
    Object.assign(this.npc.at(-1),{face:['ye','maya','jay','lin'][k],style:[0x935c4b,0x365e63,0x3a4355,0xecc78d][k]})
   }
  }
  for(const [n,[x,y,z,i]] of this.taken.entries()){
   this.npcAt('ju-dine-'+n,x,y+.014,z,0,n%2?'walker':'hiker','同学','用餐的同学','reading');
   Object.assign(this.npc.at(-1),{face:['ning','maya','ye','jay'][n%4],seated:true,style:[0x376455,0xc48451,0x5b3872,0x386d9a][n%4]})
  }
  for(const [i,x,z] of [[0,18.75,17.8],[0,-19.72,25.86],[0,2.69,-16.098],[1,-12.6,-16.21]]){
   this.npcAt('ju-serve-'+x,x,this.levels[i]+.011,z,z>25?0:z>10?-PI/2:PI,'walker','师傅','食堂工作人员');
   Object.assign(this.npc.at(-1),{face:'ye',vendor:true,style:0xebd9b7})
  }
  // Share the game's dish meshes, keeping Meiyuan's rules and save slots separate.
  this.tray=new T.Group();this.tray.name='橘园 · 自选餐盘';this.tray.visible=false;
  world.add(this.tray)
 }
 dishGeometry(dish){
  // All portions share the same crockery. Only build food that has actually
  // been ordered. The dinner documented in 2023 includes a pickled side.
  const kind=/爱心/.test(dish)?'rice':/果茶/.test(dish)?'tea':/汉堡/.test(dish)?'burger':
   /面包/.test(dish)?'bread':/煎包|鲜肉包/.test(dish)?'bun':/面$|米线/.test(dish)?'noodles':
   /水饺/.test(dish)?'dumplings':null;
  if(!kind)return MealProps.geometry(/时蔬/.test(dish)?2:/烧腊|红烧肉/.test(dish)?1:0);
  const id='ju-'+kind;
  if(MealProps.cache.has(id))return MealProps.geometry(id);
  return MealProps.bake(id,({box,round,blob,wire,ring})=>{
   const x=-.064,z=-.012;
   // Left plate, rear condiment bowl, forward bowl for side dishes or a cup.
   const cup=(color)=>{
    round(0xfff0d5,.089,.146,.059,.045,.133,.037);
    round(color,.089,.152,.059,.0437,.066,.0401);
    round(0xfff1df,.089,.211,.059,.047,.008);
    ring(0xfff8df,.089,.216,.059,.043,.0023,22);
    wire(0xdc4b32,[.089,.214,.059],[.08,.28,.061],.0032)
   };
   if(kind==='burger'){
    round(0xc27b33,x,.066,z,.069,.023,.064);
    round(0x67341c,x,.083,z,.07,.018,.073);
    box(0xffc136,x,.094,z,.113,.004,.112,.002,0,.194);
    round(0x9c2114,x,.101,z,.07,.009);
    for(let n=0;n<13;n++){
     const a=tau*n/13;
     blob(n%2?0x648627:0x93b62e,x+.063*Math.sin(a),.104+.004*Math.sin(4*a),z+.063*Math.cos(a),.023,.009,.018,a)
    }
    blob(0xcd7834,x,.119,z,.073,.031,.073,0,22);
    for(let i=0;i<30;i++){
     const a=i*2.4,r=Math.sqrt((i+.5)/30)*.062;
     blob(0xf4dd89,x+r*Math.sin(a),.12+.031*Math.sqrt(1-(r/.073)**2),z+r*Math.cos(a),.0029,.0015,.0015,a,6)
    }
    for(let i=0;i<14;i++){
     const a=i*2.4;
     box(i%3?0xe5a732:0xffc046,.091+.032*Math.cos(a),.11+.005*(i%8),-.074+.027*Math.sin(a),.009,.086,.012,0,.3*Math.sin(a),a,a*.054%1-.4)
    }
    cup(0xa83e27);return
   }
   if(kind==='bread'||kind==='tea'){
    for(const side of [-1,1]){
     const c=side>0?0xd6933c:0xb56c28;
     blob(c,x,.077,z+.041*side,.077,.034,.039,0,17);
     for(let j=-1;j<=1;j++)blob(0xffcf87,x+j*.031,.109-.002*j*j,z+.041*side,.004,.003,.016,-.411)
    }
    round(0xa63824,.091,.086,-.074,.037,.004);cup(kind==='tea'?0xc9342c:0x2d7b66);return
   }
   if(kind==='bun'||kind==='dumplings'){
    round(0xe5b746,.089,.085,.059,.049,.006);
    round(0x583625,.091,.085,-.074,.041,.005);
    if(kind==='bun'){
     for(const [X,Z] of [[x-.047,z+.026],[x+.041,z+.034],[x,z-.04]]){
      blob(0xfff6db,X,.077,Z,.04,.031,.04,0,14);
      for(let i=0;i<10;i++){
       const a=tau*i/10;
       blob(i%2?0xf3e7c9:0xf8f0e1,X+.015*Math.sin(a),.098,Z+.015*Math.cos(a),.007,.011,.018,a)
      }
     }
    }else for(let i=0;i<7;i++){
     const a=i*tau/7,X=x+.062*Math.sin(a),Z=z+.062*Math.cos(a);
     blob(0xffebcc,X,.066,Z,.033,.019,.022,a);
     for(let j=-3;j<=3;j++)blob(0xfff5dc,X+j*.008*Math.cos(a),.087-.00078*j*j,Z-j*.008*Math.sin(a),.004,.006,.007,a)
    }
    return
   }
   if(kind==='noodles'){
    round(0xf8edd5,x,.081,z,.098,.055,.061);
    ring(0x226b6b,x,.107,z,.095,.002);
    round(0xa54923,x,.108,z,.091,.004);
    for(let i=0;i<14;i++)ring(0xf6cd7d,x+.018*Math.cos(i*2.4),.11+.0007*i,z+.019*Math.sin(i*2.4),.034+.028*Math.sin(i),.0023,18);
    for(let j=0;j<7;j++)blob(0x894022,x-.048+.012*j,.126,z+.029*Math.sin(j*3.44),.013,.009,.023,j*.8)
   }else{
    blob(0xfff7da,-.116,.071,z,.046,.038,.071,.12,16);
    for(let i=0;i<44;i++){
     const a=2.4*i,r=Math.sqrt((i+.5)/44);
     blob(i%3?0xf6eacc:0xffffff,-.116+.041*r*Math.sin(a),.071+.038*Math.sqrt(1-.794*r*r),z+.062*r*Math.cos(a),.0019,.0022,.0042,a,6)
    }
    for(let i=0;i<25;i++){
     const a=i*2.4,r=.014+.03*(i%5)*.238;
     box([0x894629,0x85a838,0xbd6034,0xce9351,0x508a2b][i%5],-.022+r*Math.sin(a),.063+.006*(i%6),z+.057*Math.cos(a),
      .011,.01,.041,0,.14*Math.sin(i),a,.096)
    }
   }
   round(0x7d561d,.091,.085,-.074,.043,.006);
   round(0x5e8b33,.089,.083,.059,.051,.008);
   for(let i=0;i<14;i++){
    const a=i*2.4,r=.009+.011*(i%4);
    blob(i%2?0x599021:0x79ac28,.089+.031*Math.sin(a),.089+.004*(i%5),.059+.031*Math.cos(a),.014,.008,.021,a);
    box(i%3?0xb5822c:0x828a20,.091+r*Math.sin(a),.09+.003*(i%4),-.074+.026*Math.cos(a),.009,.008,.021,0,.05,a)
   }
  })
 }
 prepareTray(){
  if(this.food)return;
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.073,envMapIntensity:.322});
  mat.customProgramCacheKey=()=>'ju-tray';
  mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.39,.36,.33);\n#include <opaque_fragment>')};
  const dish=id=>{
   const part=new T.Mesh(MealProps.geometry(id),mat);
   this.tray.add(part);return part
  };
  dish('tray');this.food=dish(0);this.spoon=dish('spoon');
  world.add(this.spoon);this.spoon.visible=false
 }
 poseMeal(actor){
  if(!this.stallOrder||!this.tray.visible)return;
  if(this.seated)MealProps.bite(actor,1.31*this.taste/.91,this.spoon);
  else{
   MealProps.carry(actor,this.tray);
   this.tray.rotateY(PI)
  }
 }
 seatView(){
  pitch=Avatar.mode?-.487:-.57;
  yaw=this.seated.facing+(Avatar.mode?this.seated.dir*1.91:0)
 }
 carry(p){
  this.tray.visible=true;this.spoon.visible=false;
  this.tray.scale.setScalar(1.028);
  if(Avatar.mode)return;
  const d=.591+.003*Math.cos(walkPhase);
  this.tray.position.set(camera.position.x+d*Math.sin(yaw),this.site.base+p.y-.54+.009*Math.sin(walkPhase),camera.position.z-d*Math.cos(yaw));
  this.tray.rotation.set(0,-yaw,0)
 }
 order(dish){
  this.prepareTray();this.stallOrder=dish;
  this.food.geometry=this.dishGeometry(dish);
  this.food.visible=true;this.food.scale.y=1;this.food.position.y=0;
  if(!Avatar.mode)pitch=-.361;
  this.bites=this.taste=0;
  if(Journey.objective?.course?.room===this)Journey.abortRoute(true);
  this.guide(this.level?'booth':'desk',true);
  notice('已取 '+dish+'　·　跟随圆点找座位，也可就近入座')
 }
 get touch(){
  return matchMedia('(pointer:coarse)').matches
 }
 takeSeat(x,y,z,direction){
  this.sitAt(x-.447,y,z+direction*.714,direction<0?PI:0,x-.447,y+.792,z+direction*.095,direction)
 }
 sitAt(x,y,z,facing,tx,ty,tz,direction){
  if(Journey.objective?.course?.room===this)Journey.abortRoute(true);
  Venues.sit(this.v(x,y+1.234,z),this.site.angle+facing);
  this.seated=Venues.seat;
  if(this.stallOrder){
   Object.assign(this.seated,{juyuan:this,dir:direction});
   this.tray.position.copy(this.v(tx,ty,tz));
   this.tray.rotation.set(0,-this.seated.facing,0);
   this.tray.scale.setScalar(camera.aspect<.72?.956:1.12);this.tray.visible=true;
   this.seatView();
   const hint=this.touch?'点“吃一口”品尝':'按 X 品尝，移动键起身';
   notice(this.bites<3?'就餐 · '+this.stallOrder+'　　'+hint:this.touch?'餐盘已空，点“起身去还盘”':'餐盘已空，按 X 起身还盘')
  }else if(this.touch)notice('已入座　·　拖动环视，点“起身”离开')
 }
 seatAction(){
  if(this.bites>=3)return {name:'起身去还盘',run:()=>Venues.stand()};
  return {name:this.taste?'品尝中…':'吃一口　'+this.bites+' / 3',run:()=>{if(!this.taste)this.taste=.91}}
 }
 onHidden(){
  // Large map jumps can skip the door and the usual walk-out trigger.
  if(Journey.objective?.course?.room===this)Journey.abortRoute(true);
  this.stallOrder=null;this.taste=this.bites=0;this.seated=null;
  if(this.tray)this.tray.visible=false;
  if(this.spoon)this.spoon.visible=false
 }
 update(dt,p,inside){
  if(this.seated&&this.seated!==Venues.seat){
   this.tray.visible=false;this.seated=null;this.taste=0;
   if(this.spoon)this.spoon.visible=false;
   if(this.stallOrder&&inside&&walking&&!which)pitch=Avatar.mode?-.149:-.249;
   if(this.bites===3&&this.stallOrder&&inside&&walking&&!which&&!Journey.objective)this.guide(this.level?'collect':'back',true)
  }
  if(this.seated&&this.stallOrder){
   const eating=this.taste>0;
   this.taste=Math.max(0,this.taste-dt);
   if(!Avatar.mode){
    const lift=Math.sin(PI*this.taste/.91),s=this.spoon;
    this.tray.scale.setScalar(camera.aspect<.72?.956:1.12);
    s.visible=true;
    s.position.set(.173-.12*lift,.04+.237*lift,-.04+.231*lift);
    this.tray.localToWorld(s.position);
    s.quaternion.copy(this.tray.quaternion);s.rotateX(lift*.396)
   }
   if(eating&&!this.taste){
    this.food.scale.y=1-(++this.bites)*.119;
    this.food.position.y=(1-this.food.scale.y)*.062;
    if(this.bites>=3){this.food.visible=false;notice(this.touch?'点“起身去还盘”，跟随圆点去回收台':'吃好了　·　按 X 起身，跟随绿色圆点去回收台')}
   }
  }
  if(!walking||!inside&&(p.z>30.1||p.x< -26.2||p.y>9.12)){
   if(Journey.objective?.course?.room===this)Journey.abortRoute(true);
   this.stallOrder=null
  }
  if(!this.stallOrder){
   this.tray.visible=false;if(this.spoon)this.spoon.visible=false
  }else if(!this.seated)this.carry(p)
 }
 get level(){return Venues.local(this.site,camera.position).y>4.18?1:0}
 get stops(){
  return {
   first:['一楼 · 大伙快餐',2,-11.3,0,'爱心套餐窗口'],
   bread:['一楼 · 烘焙坊',14.8,12.5,0,'面包、茶饮'],
   desk:['一楼 · 空桌',4.12,-7.44,0,this.touch?'靠近餐桌点“入座”':'靠近餐桌按 X 入座'],
   back:['一楼 · 回收台',19.62,6.85,0,'餐后归还餐具'],
   second:['二楼 · 风味餐厅',2,-11.3,1,'麻辣香锅、牛肉面'],
   booth:['二楼 · 卡座',-16.81,12.92,1,'可入座用餐'],
   private:['二楼 · 私房菜',-15.63,23.3,1,'包间圆桌 · 可入座'],
   collect:['二楼 · 回收台',19.62,6.85,1,'餐后归还餐具'],
   east:['东门',-3,27.82,0,'弧形门廊和东广场'],
   south:['南门',-23.88,8.22,0,'宿舍区步道']
  }
 }
 info(){
  closePanel();openPanel('juGuide','橘园食堂');
  const p=document.createElement('p');
  p.textContent=this.stallOrder?'餐盘 · '+(this.bites===3?'用餐完毕，请还盘':this.stallOrder):'一楼有大伙快餐和小吃。二楼是风味餐厅，南侧有包间和卡座。选好地点后，跟着绿色圆点走。桌位和菜单为游戏示意。';
  panel.append(p);
  const next=this.stallOrder?this.bites===3?this.level?'collect':'back':this.level?'booth':'desk':this.level?'second':'first';
  for(const [id,[name,x,z,l,note]] of Object.entries(this.stops))
   button(panel,name,()=>{Venues.stand();this.guide(id)},id===next?'row streetActive':'row',note)
 }
 guide(id,silent=false){
  const [name,x,z,l]=this.stops[id],y=this.levels[l],p=this.v(x,y,z);
  this.plan??=this.aisles();
  Journey.navigate(name,p.x,p.z,true);
  Object.assign(Journey.objective,{inside:id,y:p.y,course:new LibraryRoute(this,x,y,z)});
  Journey.updateRoute();drawMap();
  if(!silent)notice(name+'　·　沿绿色圆点步行')
 }
 aisles(){
  // 50 cm grid over the two fitted dining rooms. The lower layer follows
  // the staircase and links to the upper floor only at its high landing.
  const width=105,depth=101,count=width*depth,free=new Uint8Array(2*count);
  const toId=(x,z,l)=>Math.round(2*x)+52+(Math.round(2*z)+35)*width+l*count;
  const at=id=>[(id%width-52)*.5,(Math.floor(id%count/width)-35)*.5,Math.floor(id/count)];
  const stair=(x,z)=>x> -13.32&&x< -8.68&&z>=8.6&&z<=20.22;
  const levelAt=(x,z,l)=>l?this.levels[1]:stair(x,z)?this.riser(z):this.levels[0];
  const grid=(x,y,z)=>[clamp(x,-24.25,23.5),clamp(z,-14.3,28.52),y>2.5&&!stair(x,z)?1:0];
  for(let id=0;id<free.length;id++){
   const [x,z,l]=at(id);
   if(x< -24.3||x>23.4||z< -14||z>28.5||l&&stair(x,z))continue;
   free[id]=1
  }
  for(const [x,z,w,d,y,h] of this.collision){
   for(let a=Math.max(-49,Math.ceil(2*(x-w/2-.3)));a<=Math.min(47,Math.floor(2*(x+w/2+.3)));a++)
    for(let b=Math.max(-28,Math.ceil(2*(z-d/2-.3)));b<=Math.min(57,Math.floor(2*(z+d/2+.3)));b++)
     for(const l of [0,1]){
      const g=levelAt(a*.5,b*.5,l);
      if(y+h>g+.1&&y<g+1.85)free[toId(a*.5,b*.5,l)]=0
     }
  }
  for(const pt of this.npc){
   const p=Venues.local(this.site,pt);
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const k=toId(p.x+a*.5,p.z+b*.5,p.y>3?1:0),[u,v]=at(k);
    if(Math.hypot(u-p.x,v-p.z)<.57)free[k]=0
   }
  }
  const graph=new Array(free.length);
  for(let id=0;id<free.length;id++){
   if(!free[id])continue;
   const links=graph[id]=[],[x,z,l]=at(id),from=levelAt(x,z,l);
   for(const d of [1,-1,width,-width,width-1,width+1,-width-1,-width+1]){
    if(!free[id+d])continue;
    if(Math.abs(d)>1&&Math.abs(d)!==width){
     const row=Math.sign(d)*width;
     if(!free[id+row]||!free[id+d-row])continue
    }
    if(Math.abs(levelAt(...at(id+d))-from)<.41)links.push(id+d)
   }
  }
  for(let x=-12.5;x<=-9.5;x+=.5){
   const lo=toId(x,9,0),hi=toId(x,8.5,1);
   if(free[lo]&&free[hi]){graph[lo].push(hi);graph[hi].push(lo)}
  }
  return {graph,free,width,depth,count,toId,at,levelAt,grid}
 }
 floorMap(c,w,h){
  const l=this.level,y=this.levels[l],p=Venues.local(this.site,camera.position),s=Math.min(w/55,h/58);
  c.save();c.translate(w*.5,h*.455);c.scale(s,s);c.translate(.45,-6);
  const rect=(x,z,a,b,col)=>{c.fillStyle=col;c.fillRect(x-a/2,z-b/2,a,b)};
  rect(-.4,6.2,49.3,45.66,'#f4ecd9');
  for(const [x,z,a,b,g,ht] of this.collision)
   if(g+ht>y+.1&&g<y+1.752)rect(x,z,a,b,ht>.96?'#779a8e':'#cea575');
  rect(-.36,-15.28,47.3,2.75,'#bb6937');
  rect(-11,14.4,4.33,11.6,'#94aba3');
  for(let k=0;k<10;k++)rect(-11,9.4+k*1.1,3.64,.48,'#fafaf3');
  const route=Journey.objective?.course;
  if(route?.room===this&&route.path?.length){
   const a=route.path.map(v=>Venues.local(this.site,v)).filter(v=>Math.abs(v.y-y)<2.5).map(v=>[v.x,v.z]);
   if(a.length>1)road(c,a,.928,'#038765')
  }
  c.font='bold 3.43px "Microsoft YaHei UI",sans-serif';c.textAlign='center';c.textBaseline='middle';
  const icon=(x,z,n)=>{
   c.fillStyle='#173e3a';c.beginPath();c.arc(x,z,2.56,0,tau);c.fill();c.fillStyle='white';c.fillText(n,x,z+.14)
  };
  icon(2,-14.46,'取');icon(19.62,4.44,'还');icon(-11,14.4,'梯');
  if(l){icon(-18.61,22.96,'餐');icon(19.4,16.2,'座')}
  else{icon(-3,27.08,'东');icon(-23.4,8.22,'南');icon(18.61,19.01,'饮')}
  c.translate(p.x,p.z);c.rotate(yaw-this.site.angle);
  poly(c,[[[0,-3.211],[2.2,2.48],[0,1.5],[-2.2,2.48]]],'#00f4b6','#124036',.584);
  c.restore();$('scale').textContent='橘园 · '+(l+1)+'F　N 导览'
 }
}
