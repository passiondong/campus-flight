'use strict';
// The library and Qizhen building share one shoreline circle. The north
// arc carries a rising standing-seam roof. Its straight southern elevation
// is recessed behind a two-storey colonnade. Keep the gallery passable.
Object.assign(NWPU,{
 library(base){
  const s=this.anchor(base,0,-14),kit=this;
  const chalk=0xe8e8e2,frame=0xc1c8ca,edge=0x929ca3,roof=0x596164;
  const pane=0xe1ecf0,smoke=0xadc2cb;
  const block=(x,y,z,w,h,d,col,a=0)=>this.trim(s,x,y,z,w,h,d,col,a);
  const arc=(a,r=86)=>[r*Math.cos(a),r*Math.sin(a)];
  const curve=(a,b,n,r=86)=>Array.from({length:n+1},(_,j)=>arc(lerp(a,b,j/n)*rad,r));
  function edgeScreen(path,lo,h,tint,col,cap=0){
   for(let i=0;i<path.length-1;i++){
    const a=path[i],b=path[i+1],t=kit.edge(s,a,b);
    const width=Math.hypot(a[0]-b[0],a[1]-b[1]);
    kit.pane(t,0,0,width,lo,h,tint,Math.max(1,Math.round(width/2.65)),Math.max(1,Math.round((h-lo)/5)));
    for(const y of [lo,h])kit.strip(t,0,.02,width+.07,y,col,.5,.51);
    kit.trim(t,width/2,(lo+h+cap)*.5,.25,.49,h-lo+cap,.94,col)
   }
  }
  if(s.b.npu==='cone'){
   const t=this.at(s,34.1,20);
   this.coneLight(t);
   t.band(0,0,11.6,11.6,-.35,.68,0x8c8f85,36);
   t.band(0,0,11.5,11.1,.68,.92,0xc6cccd,36);
   for(let i=0;i<36;i++){
    const p=(k,r,y)=>t.v(r*Math.cos(k*tau/36),y,r*Math.sin(k*tau/36));
    const tone=[0x47768e,0x5e8ca5,0x719aba,0x87a4c5,0x5a829a,0x50819b][Math.floor((i%18)/3)];
    t.tops.quad(p(i,11.1,.92),p(i+1,11.1,.92),p(i+1,7.28,9.25),p(i,7.28,9.25),tone,1,1,s.i)
   }
   t.band(0,0,7.29,7.33,9.25,9.64,0xced5d8,36);
   t.cap(t.ring(0,0,7.3,36),9.64,0x9bb8cf);
   t.band(0,0,4.6,4.5,9.6,9.83,chalk,36);
   t.band(0,0,1.3,1.37,9.64,9.88,edge,24);
   t.cap(t.ring(0,0,1.37,24),9.89,0x657d8b);
   recordPrism(t,t.ring(0,0,11.4,28),-.33,9.62);
   for(let i=0;i<36;i++){
    const a=i*tau/36;
    const pt=(r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
    brace(t,pt(11.13,.84),pt(7.31,9.39),.095,i%3?0x768e9a:chalk,5);
    brace(t,pt(7.25,9.71),pt(.8,9.71),.071,frame,4)
   }
   for(const h of [3.61,6.49]){
    const r=11.2-(h-.89)*.46;t.band(0,0,r,r,h,h+.16,edge,36)
   }
   return
  }
  if(s.b.npu==='qizhen'){
   // In plan the bars form an F, joined by a slim gallery at the water.
   // The crescent behind the outer screen is an open terrace above L1.
   const west=[...curve(156.4,169.24,7),[-9.1,15.8],[-5.3,33.8],[-78.77,33.8]];
   const mid=[...curve(128.18,144.95,9),[-12.51,49.39],[-8.91,67.59]];
   const roof1=0xb3b1a8,roof2=0x9b9992;
   const wing=(p,h,y=-.68,levels=3)=>{
    s.mass(p,y,h-y,levels,0xe1ebec,roof2,2);
    this.plate(s,p,h+.12,roof1,.31,chalk);
    p.forEach((a,i)=>{
     const b=p[(i+1)%p.length],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
     if(d<3.11)return;
     const t=this.edge(s,a,b);
     this.trim(t,0,h+.26,-.16,d+.09,.54,.34,frame);
     this.trim(t,0,h+.56,-.16,d+.09,.09,.48,chalk)
    })
   };
   wing(west,16.49);wing(mid,16.49);
   edgeScreen(curve(156.46,169.09,9,86.19),.22,16.63,pane,chalk,.24);
   const atrium=[[-38.51,33.81],[-12.28,33.81],[-9.01,49.42],[-38.51,49.42]];
   wing(atrium,16.4,.08);
   const window=[[-37.55,34.66],[-18.31,34.66],[-15.2,48.7],[-37.55,48.7]];
   this.plate(s,window,16.89,0x7a9cb4,.36,frame);
   for(let j=0;j<=4;j++)block(-27.33,16.99,34.72+j*3.47,21,.17,.18,chalk);
   for(let j=0;j<=6;j++)block(-36.91+j*3.21,17.06,41.65,.14,.21,14.15,chalk);
   const arm=[[-17.91,33.72],[-5.31,33.72],[6.06,85.74],[-6.88,85.74]];
   wing(arm,16.39,5.64,2);
   this.plate(s,arm,5.71,0xbac3c1,.51,frame);
   for(let j=0;j<=9;j++){
    const z=33.89+j*5.71;
    block(-11.63+(z-33.72)*.217,5.39,z,12.36,.48,.35,frame)
   }
   const terrace=[...curve(96.42,128.19,22,84.11),[-12.65,65.99]];
   s.mass(terrace,-.65,6.17,1,0xd1e1e3,0x7a8986,2);
   this.plate(s,terrace,5.71,0xa8a493,.31,frame);
   for(let i=0;i<5;i++)block(-17-i*4.5,5.79,70.55,.34,.15,4.6,frame);
   const outer=curve(85.92,145.07,40);
   this.galleryLight(s,outer);
   for(let i=0;i<outer.length-1;i++){
    const a=outer[i],b=outer[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
    const t=this.edge(s,a,b);
    const open=i<7,arcade=i>=7&&i<28,lo=open?5.61:.14;
    if(!arcade)this.pane(t,0,.14,d,lo,16.56,pane,1,open?2:3);
    this.trim(t,d*.5,(lo+16.74)*.5,.33,.44,16.74-lo,1.12,chalk);
    for(const y of [.4,5.78,11.24,16.41]){
     if(y<lo)continue;
     this.strip(t,0,.02,d+.18,y,chalk,.55,.72);
     this.strip(t,0,-.48,d+.19,y-.18,frame,.19,.63)
    }
    if(arcade){
     this.strip(t,0,-.63,d+.12,6.76,edge,.11,.16);
     this.trim(t,0,6.29,-.64,.084,1.1,.12,edge)
    }
   }
   for(let i=0;i<5;i++){
    const v=this.at(s,-6.7+2.83*i,84.61);
    this.trim(v,0,11.25,1.15,.43,11.04,.99,chalk)
   }

   const east=[[-9.07,15.8],[-6.25,29.03],[-2.65,45.4],[.73,60.5],[4.06,75.64],[6.26,85.63]];
   edgeScreen(east,5.9,16.47,pane,chalk,.38);
   for(let j=0;j<=29;j++){
    const z=16+j*2.4,x=-9+(z-15.8)*.219;
    block(x,11.18,z,.98,11.24,.36,chalk,-.213);
    if(j%4===0)s.box(x-2.21,2.62,z,.93,6.33,.94,0xd9d8ce,-.213)
   }
   for(let z of [73.36,80.9])s.box(-6.35+(z-73.36)*.205,2.58,z,.92,6.41,.92,frame);
   const passage=this.at(s,-.44,85.1,-.214);
   this.trim(passage,0,.08,0,12.73,.22,24.9,0xbdb6a8);
   for(let side of [-1,1]){
    passage.box(side*6.33,.51,0,.41,1.33,24.9,0xe0e1dc);
    this.trim(passage,side*6.32,1.2,0,.51,.12,24.96,frame);
    for(let z of [2.3,7.8]){
     this.trim(passage,side*5.65,.48,z,.8,.12,4.23,0x94775e);
     for(const a of [-1.6,1.6])this.trim(passage,side*5.65,.31,z+a,.72,.43,.17,0x727473)
    }
   }
   // The doors sit inside the eastern arcade. Narrow canopy bars keep
   // the light on the stone paving and the space below the sign legible.
   const t=this.at(s,-7.76,47.9,-PI*.5-.214);
   t.box(0,2.56,0,29,6.36,2.8,0xb3bab2);
   this.pane(t,0,1.42,28.98,.02,5.57,0xbfd1db,9,1);
   this.portal(this.at(t,2,1.49),8,4.47,frame,'启真楼');
   for(let j=0;j<10;j++)this.trim(t,-13+j*2.89,2.65,1.54,.14,5.64,.16,0x99abaf);
   this.trim(t,1.5,4.88,4.26,13.4,.3,5.69,0x89a3ad);
   for(let j=-3;j<=3;j++)this.trim(t,1.5+2.16*j,4.97,4.26,.11,.21,5.7,frame);
   for(const z of [22.21,27.1,53.73,59.75,63.87]){
    const x0=z<30?-80:-56;
    block((x0-20)/2,16.65,z,-x0-20,.059,.136,0x91928f)
   }
   for(let i=0;i<8;i++){
    const x=-71+i*5.28;
    block(x,16.65,25.66,.083,.14,15.61,0xaaa9a1);
    if(i>1)block(x,16.65,58.17,.084,.14,15.51,0x9f9e98)
   }
   return
  }
  const R=86,F=-18.2,X=Math.sqrt(R*R-F*F),E=69.35;
  const H=x=>clamp(28.61+x*.2631,15.56,48.41);
  this.sailLight(s,F,X,E,H);
  const grid=curve(192.215,347.785,88);
  const left=34.91-16.47,right=34.91+16.47;
  for(const x of [E,left,right])grid.push([x,-Math.sqrt(R*R-x*x)]);
  grid.sort((a,b)=>a[0]-b[0]);
  const slotA=-36.7,slotB=-55.2;
  for(let i=0;i<grid.length-1;i++){
   const a=grid[i],b=grid[i+1],t=this.edge(s,a,b);
   const ha=H(a[0]),hb=H(b[0]),len=Math.hypot(a[0]-b[0],a[1]-b[1]);
   const x0=a[0],x1=b[0],east=x0>=E-.001;
   const tint=east?0xd1e3ed:i%5?0xc1d5e0:0xabc5d0;
   this.wall(s,a,b,-.3,ha,hb,2,tint,i*.25,(i+1)*.25,19.2);
   this.trim(t,len*.5,(ha+.35)*.5,.28,i%4?.27:.47,ha+1.38,.91,i%4?frame:chalk);
   for(let y=5.41;y<Math.min(ha,hb)-.5;y+=4.8)this.strip(t,0,.07,len+.09,y,0xd0d8da,.29,.46);
   const arr=(p,y)=>[p[0],y,p[1]];
   brace(s,arr(a,ha+.21),arr(b,hb+.21),.41,chalk,5);
   brace(s,arr(a,ha+.98),arr(b,hb+.98),.11,edge,4);
   // The occupied footprint is recessed at ground level. At the tall
   // east end the glass arc continues behind an open triangular void.
   const outer=[[x0,F],[x1,F],b,a];
   if(east){
    const inner=p=>p.map(v=>v*.987);
    recordPrism(s,[a,b,inner(b),inner(a)],-.81,Math.max(ha,hb)+.21);
    recordPrism(s,outer,31.56,(ha+hb)*.5+.49)
   }else if(x0>-23.7){
    const back=F-(x0>=left-.001&&x1<=right+.001?39.24:6.16);
    recordPrism(s,[[x0,back],[x1,back],b,a],-.81,8.12);
    recordPrism(s,outer,8.07,(ha+hb)*.5+.49)
   }else recordPrism(s,outer,-.81,Math.max(ha,hb)+.34);
   const panel=(z0,z1,tone,extra=0)=>{
    const g=[s.v(x0,ha+extra,z0(x0)),s.v(x1,hb+extra,z0(x1)),s.v(x1,hb+extra,z1(x1)),s.v(x0,ha+extra,z1(x0))];
    s.tops.quad(...g,tone,1,1,s.i)
   };
   const rear=x=>-Math.sqrt(Math.max(0,R*R-x*x)),metal=i%6?roof:0x5b5f61;
   const slot=x0>-55.4&&x1<29.8;
   if(slot){
    panel(()=>F,()=>slotA,metal);
    panel(()=>slotB,rear,metal);
    panel(()=>slotA,()=>slotB,0x6d8992,-5.39);
    for(let z of [slotA,slotB]){
     const A=[x0,ha+.16,z],B=[x1,hb+.16,z];
     brace(s,A,B,.245,frame,5);
     s.walls[2].quad(s.v(...A),s.v(...B),s.v(x1,hb-5.46,z),s.v(x0,ha-5.46,z),smoke,.25,.25,s.i)
    }
    if(x0>-31){
     panel(()=>slotA,()=>slotB,0x86a7c3,.34);
     for(let z of [slotA,slotB])brace(s,[x0,ha+.74,z],[x1,hb+.74,z],.32,chalk,4);
     for(let z=slotB+.59;z<slotA;z+=3.1)brace(s,[x0,ha+.43,z],[x1,hb+.43,z],.078,frame,4);
     block(x0,ha+.51,-45.95,.14,.22,18.51,0xdae3e4)
    }
   }else panel(()=>F,rear,east?0x807c72:metal);
   if(x0>-49&&x1<-46||x0>24.2&&x1<30.1){
    block(x0,ha-2.57,-45.95,.22,5.83,18.61,edge)
   }
   if(!slot&&!east)block(x0,ha+.09,(F+a[1])*.5,.087,.14,Math.max(.06,F-a[1]),edge)
  }

  const Hfront=x=>H(x)-.27;
  for(let i=0;i<40;i++){
   const a=lerp(-X,E,i/40),b=lerp(-X,E,(i+1)/40),m=(a+b)/2;
   this.wall(s,[a,F],[b,F],8.04,Hfront(a),Hfront(b),2,0xc5d8df,i*.25,(i+1)*.25,18.94);
   block(a,(Hfront(a)+8.05)*.5,F+.073,.099,Hfront(a)-8.07,.16,0x939f9f);
   brace(s,[a,H(a)+.1,F],[b,H(b)+.1,F],.42,frame,4);
   if(m<-23)continue;
   for(const [x1,x2]of [[a,Math.min(b,left)],[Math.max(a,right),b]]){
    if(x2-x1>.002)this.pane(s,(x1+x2)/2,F-6.09,x2-x1,-.25,8.21,m<38?0xc9d4d4:0xbad3d9,1,2)
   }
   if(a<left||a>right)block(a,4,F-5.91,.18,8.13,.25,edge);
   if(i%2===0)s.box(a,3.83,F-1.04,1.082,8.78,1.25,0xe3e3df)
  }
  // Seven paired sun screens, the upper edge clipped to the ramp.
  for(let level=0;level<8;level++){
   for(const [rise,h,d,col]of [[0,.82,1.16,0xe5e4df],[1.33,.33,1.1,frame],[3.16,.48,.97,0xcacece]]){
    const y=8.36+level*4.77+rise;
    const a=y<15.11?-X:Math.max(-X,(y-28.27)/.2631),b=E+.22;
    if(a>=b-.29)continue;
    block((a+b)*.5,y,F+.36,b-a,h,d,col);
    if(!rise)block((a+b)*.5,y-.36,F+1,b-a,.13,.32,0x858e91)
   }
  }
  block(23.1,8.04,F-3.02,92.71,.55,6.51,0x969e9e);
  for(let x=-22.9;x<67;x+=7.69)block(x,7.65,F-3.1,.39,.45,6.22,0xe0e0d7);
  // Stair flights behind the eastern tip, visible through the opening.
  this.wall(s,[E,F-6.03],[E,-50.77],-.45,8.11,8.11,2,0xbfd1d9,0,2,19.17);
  this.wall(s,[E,F],[E,-50.77],8.11,H(E),H(E),2,0xbacdd2,0,2,19.17);
  this.trim(s,E+.144,19.66,F-5.72,.51,39.23,.51,edge);
  for(let i=0;i<4;i++){
   const y=31.94+4.72*i;
   const rim=[E+9.17+i*1.76,-35.15+i*5.42],corner=[E,F];
   const wedge=[corner,rim,...curve(-Math.acos(rim[0]/R)/rad,-Math.acos(E/R)/rad,9)];
   this.plate(s,wedge,y,0xb6bdbd,.63,0xcad1d1);
   const t=this.edge(s,corner,rim),w=Math.hypot(E-rim[0],F-rim[1]);
   if(i<3)this.pane(t,0,-.12,w,y+.03,y+4.25,0xb4c9d1,7,1);
   if(i<3)for(let j=0;j<=7;j++)this.trim(t,w*(j/7-.5),y+2.06,.05,.14,4.34,.19,edge)
  }
  for(let x of [E+1.36,E+4.49,E+7.55,E+10.77,E+13.47]){
   const z=-Math.sqrt(R*R-x*x);
   block(x,47.77,(z+F)*.5,.31,.44,F-z,frame);
   block(x,48.88,F,.22,2.13,.25,frame)
  }
  block(76.51,47.2,F,14.56,.86,.78,0x9eadaf);
  block(76.51,49.5,F,14.56,.16,.38,frame);
  s.post(83.72,34.15,F+.84,.197,65.1,0xc6c8c5);
  block(83.73,66.63,F+.87,.34,.53,.34,0xb26d54);
  for(let j=0;j<9;j++)block(83.71,j*5.1+4,F+.14,.194,.117,1.4,frame);
  // West podium, doorway and glazed atrium link to Qizhen.
  const low=[...curve(169,192.1,11),[-25,F],[-20,15.48],[-84.6,15.48]];
  s.mass(low,-.52,15.87,3,0xc5d6dc,0x9caca9,2);
  edgeScreen(curve(169.23,192,16,86.21),.26,15.57,pane,chalk,.49);
  const centre=[[-69.3,-17],[-47.8,-17],[-41.6,14.5],[-67.2,14.5]];
  this.plate(s,centre,15.46,0x658194,.31,frame);
  for(let x=-65;x<=-46;x+=3.52)block(x,15.63,-1.1,.155,.23,31,0xb4c1c5,-.028);
  for(let z=-16;z<15;z+=4)block(-55,15.58,z,24,.26,.12,0xb4c1c5);
  const door=this.at(s,-22.5,-1.7,-PI*.5-.147);
  this.pane(door,0,.72,31,.16,15.28,0xe4ebed,10,3);
  this.portal(this.at(door,0,.77),10,4.58,chalk,'图书馆');
  for(let j=-5;j<=5;j++)this.trim(door,3*j,7.82,.97,.174,15.14,.33,frame);
  this.trim(door,0,5.08,3.29,19.1,.3,5.47,0x83a0a9);
  for(let j=-3;j<=3;j++)this.trim(door,3.06*j,5.24,3.47,.16,.21,5.51,frame);
  const entrance=this.at(s,34.91,F-5.61);
  this.trim(entrance,0,4.25,2.37,19.73,.22,4.75,0x81a3ae);
  this.trim(entrance,0,4.24,4.69,20.1,.27,.19,frame);
  for(let j=-5;j<=5;j++)this.trim(entrance,j*1.92,4.42,2.36,.13,.19,4.76,frame);
  this.reading(s,F);
  // Span the front faces of the piers (F - .415) so the lintel and
  // lettering stay clear from the plaza and from the two oblique paths.
  this.trim(entrance,0,4.917,5.19,13.41,1.156,.276,0x25404e);
  this.trim(entrance,0,5.509,5.212,13.56,.069,.345,0xdec394);
  this.trim(entrance,0,4.334,5.212,13.56,.058,.345,0xb0996f);
  for(const d of [-1,1]){
   this.trim(entrance,d*5.609,4.916,5.347,.062,.712,.036,0xd4b580);
   this.trim(entrance,d*5.746,4.916,5.346,.031,.712,.036,0xd4b580)
  }
  s.sign('西北工业大学图书馆',34.91,4.911,F-.269,9.708,.937,'#ffedc5');
  for(let j=0;j<8;j++){
   const x=-7.85+j*9.32;
   if(x>12&&x<55)continue;
   this.trim(s,x,1.46,F-5.75,4.1,2.64,.27,0x355364);
   for(let k=-1;k<=1;k++)block(x+k*1.72,1.52,F-5.53,.087,2.68,.1,frame)
  }
 }
});
