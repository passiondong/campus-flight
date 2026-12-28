'use strict';
// SEU stadium group: the mapped outline also encloses its entry stairs,
// covered links and four detached training halls. Keep the intervening walks open.
function rimLift(y,a){
 const mask=Math.max(0,1-Math.max(0,Math.abs(Math.sin(a))-.29)*7.34);
 return Math.max(0,12.816-y)*.721*mask
}
function arena(s){
 const aluminium=0xc5ced3,grey=0x98a4ac,base=0xa5a4a1;
 const n=24;
 s.b.sourceLabel='九龙湖校区体育馆 · 东南大学基本建设处';
 s.b.sourceUrl='https://jbjsc.seu.edu.cn/2017/0406/c18724a202518/page.htm';
 let ring=(r,N=96)=>s.ring(0,-1.3,r,N,.881);
 // The lower façade has two working entrances. Index the occupied annulus
 // without enclosing the floor or the upper landing in a solid prism.
 const shell=ring(43.2),inner=ring(42.85);
 for(let i=0;i<shell.length;i++){
  const j=(i+1)%shell.length,[x,z]=shell[i],[u,v]=shell[j];
  const door=Math.abs((z+v)*.5)<5.72;
  const top=door?6.53:9.54;
  const quad=[shell[i],shell[j],inner[j],inner[i]];
  recordPrism(s,quad,-2.32,top);
  s.walls[2].quad(s.v(x,-2.32,z),s.v(u,-2.32,v),s.v(u,top,v),s.v(x,top,z),0xebefe9,.235,.5,s.i)
 }
 s.belt(ring(43.2),ring(51.2),4.57,5.88,0xc3c2bc);
 s.belt(ring(51.2),ring(51.2),5.88,6.51,pearl);
 s.belt(ring(51.2),ring(43.2),6.51,6.51,0xe1ded8);
 const rim=ring(51.2);
 for(let i=0;i<rim.length;i++){
  const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length];
  if(Math.abs(z+v)<31)continue;
  const piece=(a,b,col)=>s.tops.quad(s.v(x,a,z),s.v(u,a,v),s.v(u,b,v),s.v(x,b,z),col,1,1,s.i);
  piece(6.393,6.644,0xb7b8b4);
  for(const h of [6.839,7.088,7.314,7.584])s.f.bar(s.pt(x,z),s.pt(u,v),s.base+h,.064,h>7.5?.085:.053,0xd4d9d4);
  for(let k of [0,.5])s.post(lerp(x,u,k),7.049,lerp(z,v,k),.042,1.062,0xaaafb0)
 }
 // Keep the two stairs clear.
 for(let j=0;j<n;j++){
  let angle=tau*j/n;
  for(let r of [42.9,48.4])if(Math.abs(-1.3+.881*r*Math.sin(angle))>5.4)s.post(r*Math.cos(angle),2.59,-1.3+.881*r*Math.sin(angle),.275,6.43,0xcdc7b8)
 }
 // Bowed, fluted metal cladding over a dark recessed window strip.
 // The upper skin has broader metal petals than the internal truss
 // spacing. Three sets of raised standing seams cross each petal.
 const profile=[[43.35,9.16],[47,9.65],[49,11.02],[52.6,21.15],[52.3,22.7],[51.4,24.2],[49.4,25.8],[43,27.9]];
 const v=(r,h,a,wave=0)=>{
  const entry=Math.max(0,1-Math.max(0,Math.abs(Math.sin(a))-.19)*6.2);
  return s.v((r+wave)*Math.cos(a),h+entry*Math.max(0,12.64-h)*.615,-1.3+.881*(r+wave)*Math.sin(a))
 };
 // The windows turn up into the raised lip above the entrance.
 // Connect every return to the rim without filling either door.
 for(let j=0;j<96;j++){
  const a=tau*j/96,b=tau*(j+1)/96;
  const base=t=>s.v(43.184*Math.cos(t),9.365,-1.3+.881*43.184*Math.sin(t));
  const edge=t=>v(42.413,9.16,t);
  s.tops.quad(base(a),base(b),edge(b),edge(a),0x455257,1,1,s.i);
  s.tops.quad(edge(a),edge(b),v(43.864,9.16,b),v(43.864,9.16,a),0x535d61,1,1,s.i);
  if(j%2===0&&Math.abs(Math.sin(a))>.339){
   const r=43.271,u=r*Math.cos(a),z=-1.3+.881*r*Math.sin(a);
   s.post(u,7.847,z,.111,2.796,0x959b9b)
  }
 }
 const ctx=canvas(768,32),metal=new Batch();
 ctx.fillStyle='#ffffff';ctx.fillRect(0,0,768,32);
 for(let i=0;i<48;i++){
  const x=16*i,fold=ctx.createLinearGradient(x,0,x+16,0);
  fold.addColorStop(0,'#9da5aa');fold.addColorStop(.139,'#d0d6da');fold.addColorStop(.34,'white');
  fold.addColorStop(.66,'#f6f7f8');fold.addColorStop(.898,'#e5eaec');fold.addColorStop(1,'#969fa3');
  ctx.fillStyle=fold;ctx.fillRect(x,0,16,32)
 }
 for(let j=0;j<n;j++){
  const tint=j%4===1?0xccd1d4:0xd9dcda;
  for(let k=0;k<profile.length-1;k++){
   let [r,h]=profile[k],[R,H]=profile[k+1];
   const t=(f,y,z,d)=>v(y,z,(j+f-.5)*tau/n,d);
   for(const [a,b,da,db,col]of [[0,.063,-.596,-.596,0x3d5962],[.063,.092,-.596,.133,grey],
     [.092,.103,.133,.318,aluminium],[.897,.908,.318,.133,aluminium],[.908,.937,.133,-.596,grey],[.937,1,-.596,-.596,0x496574]]){
    s.tops.quad(t(a,r,h,da),t(b,r,h,db),t(b,R,H,db),t(a,R,H,da),col,1,1,s.i)
   }
   for(let f=0;f<3;f++){
    const a=.103+f*.794/3,b=.103+(f+1)*.794/3,m=(a+b)/2;
    const c=k<2?0x979fa0:tint;
    metal.quad(t(a,r,h,.316),t(m,r,h,.46),t(m,R,H,.46),t(a,R,H,.316),c,1/6,1,s.i);
    metal.quad(t(m,r,h,.46),t(b,r,h,.316),t(b,R,H,.316),t(m,R,H,.46),c,1/6,1,s.i);
    if(f)metal.quad(t(a-.005,r,h,.358),t(a+.005,r,h,.358),t(a+.005,R,H,.358),t(a-.005,R,H,.358),0x777f83,.027,1,s.i)
   }
   // Close the upper edge over the inset roof and the lower lip.
   if(k===0||k===profile.length-2){
    const a=k===0?r:R,y=k===0?h:H;
    for(let f=0;f<3;f++){
     const u=.1+.8*f/3,w=u+.8/3;
     s.tops.quad(t(u,a,y,.445),t(w,a,y,.445),t(w,a,y,-.841),t(u,a,y,-.841),0x9c9d99,1,1,s.i)
    }
   }
  }
  if(j%2===0){
   const a=tau*j/n,x=30.1*Math.cos(a),z=-1.3+26.58*Math.sin(a);
   s.box(x,28.758,z,1.67,.87,1.479,0x9faab2,a);
   s.box(x,29.264,z,1.78,.228,1.573,iron,a)
  }
 }
 const skin=texture(ctx);skin.anisotropy=4;
 const o=metal.build(CampusLight.panel(new T.MeshStandardMaterial({map:skin,metalness:.273,roughness:.463,
  side:T.DoubleSide,envMapIntensity:.569,vertexColors:true})));
 o.userData.ids=metal.ids;o.name='九龙湖体育馆 · 折边金属表皮';targets.push(o);
 for(let i=0;i<profile.length-1;i++){
  let [r,h]=profile[i],[R,H]=profile[i+1];
  const outer=ring(Math.max(r,R)+.28,48),inner=ring(Math.min(r,R)-.48,48);
  for(let j=0;j<48;j++){const f=(j+1)%48;recordPrism(s,[inner[j],inner[f],outer[f],outer[j]],h,H)}
 }
 for(let [lo,hi,a,b,color] of [[43,30,27.9,28.55,0xd9dedf],[30,29.5,28.55,28.78,grey],[29.5,13,28.78,29.92,0xdce0e2],[13,12.3,29.92,30.1,grey],[12.3,6.45,30.1,30.46,0xe0e5e5]]){
  s.belt(ring(lo),ring(hi),a,b,color)
 }
 s.cap(ring(6.45),30.45,0x708e9e);
 recordPrism(s,ring(43,48),27.7,28.81);recordPrism(s,ring(29.6,48),28.7,30.56);
 for(let j=0;j<16;j++){
  const a=tau*j/16;
  s.box(3.15*Math.cos(a),30.5,-1.3+2.78*Math.sin(a),6.5,.06,.12,pearl,a)
 }
 // The main stair and back entrance run east to west, on the central axis.
 for(let side of [-1,1]){
  const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-side*PI/2);
  arenaEntry(t,side);
 }
 new ArenaHall(s);
 for(let side of [-1,1])for(let row of [-1,1])jiulongTrainingHall(s,side,row);
 HallCourts.surface(s);
 for(let side of [-1,1]){
  s.box(0,6.35,side*51,14,.78,29,0xbcb5a6);
  for(let i of [-1,1])for(let j of [42,48,54,60])s.post(i*6,2.86,side*j,.34,7.61,0xc1b9ad)
 }
}
function stadiumPaving(c){
 c.save();c.translate(564.6,12.4);c.rotate(-.064);
 c.fillStyle='#d5d2cb';c.fillRect(-100,-79,199,158);c.fillRect(93,-23,42,46);
 for(let a of [-1,1])for(let b of [-1,1]){
  poly(c,[[[a*62,b*26],[a*81,b*27],[a*81,b*43],[a*56,b*40]]],'#8aa05f');
  road(c,[[a*35,b*31],[a*46,b*44]],2,'#beb8a9')
 }
 for(let i=-95;i<=118;i+=6)road(c,[[i,-23],[i,23]],.58,'#a5a49c');
 for(let i of [-22,-10,10,22])road(c,[[-95,i],[118,i]],.62,'#aea89e');
 c.restore()
}

// Approach from the east island or the west road. The centre opens
// straight onto the playable floor. Side bays are fixed glazing.
function arenaEntry(t,side){
 const floor=(u,v)=>height(...t.pt(u,v))-t.base;
 const trim=(x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const warm=0xc2beb7,metal=0x9aa3a5,light=0xededdf,shade=0x4e5c5d;
 const w=43.48,top=6.538,run=.489,n=38,start=56.337,foot=start+(n-.5)*run;
 const low=floor(0,foot)+.043;
 t.box(0,2.267,49.495,w,8.461,13.696,0xb4b6b1);
 deckSlab(t,0,49.63,w+.25,13.489,top,.168,0xd0cec8);
 const lanes=[[0,17.074],[-16.417,10.672],[16.417,10.672]];
 for(const [x,width]of lanes)recordStairs(t,x,start,width,top,n,run,13.231,low);
 const step=j=>lerp(top,low,j/n);
 // Two breaks in each flight form narrow recesses below the upper steps.
 // The end wall in each recess stops short of the middle landing.
 for(const q of [-1,1]){
  const x=q*9.817;
  for(const first of [0,19]){
   const v=start+first*run,z=v+run*9.01,y=step(first+19),h=step(first)+.092;
   deckSlab(t,x,z,2.612,9.342,y+.012,.647,0x827466);
   t.box(x,(h+y)*.5,v+.586,2.574,h-y,.632,0x776758);
   trim(x,h+.032,v+.721,2.461,.176,.796,0xdfdbce);
   trim(x,y+1.212,v+.911,1.611,2.388,.086,0x4b4b47);
   for(const dx of [-.772,0,.772])trim(x+dx,y+1.217,v+.959,.078,2.407,.068,metal);
   trim(x,y+2.445,v+.923,1.648,.147,.146,light);
   for(let k=-1;k<=1;k++)trim(x,h+.498+k*.272,v+.949,2.341,.052,.058,light);
   for(const dx of [-1,1])t.post(x+dx*1.089,h+.446,v+.922,.038,.909,metal)
  }
 }
 for(let j=0;j<n;j++){
  const y=step(j),z=start+j*run,c=j===18||j===19?0xd1cbc3:j%3?0xaaa09e:0xb2a7a3;
  for(const [x,width]of lanes){
   t.box(x,(y+low-1.05)*.5,z,width,y-low+1.05,run+.008,c);
   trim(x,y-.026,z+run*.5+.002,width,.057,.043,0xd0cbcb);
   trim(x,y-.092,z+run*.5+.001,width,.053,.023,0x8d8282)
  }
  for(const q of [-1,1]){
   for(const dx of [-1,1]){
    const a=q*9.817+dx*1.193;
    t.box(a,(y+low-.819)*.5,z,.156,y-low+1.234,run+.019,0xb9ae9c);
    trim(a,y+.231,z,.216,.109,run+.019,light)
   }
   t.box(q*22.154,(y+low-.741)*.5,z,.843,y-low+1.674,run+.053,warm);
   trim(q*22.154,y+.456,z,1.02,.088,run+.056,light)
  }
 }
 for(const W of [10.471,16.638,22.837,32.136,42.752])landingRail(t,0,start,W,top,low,n,run);
 // Flanking slabs and balustrades return to the circular platform.
 for(const q of [-1,1]){
  t.box(q*22.123,2.669,49.747,.861,8.274,13.627,warm);
  for(let i=0;i<=8;i++)t.post(q*21.391,7.036,43.242+i*1.559,.043,1.064,metal);
  for(const h of [6.802,7.124,7.545])trim(q*21.391,h,49.44,.071,.065,12.691,metal);
  for(const u of [5.46,13.401]){
   t.box(q*u,8.642,43.348,2.058,4.191,2.785,0xbfc4c1);
   for(const dx of [-.783,-.383,0,.383,.783])trim(q*u+dx,8.62,44.752,.031,4.07,.052,0x747a7b)
  }
  const x=9.316*q;
  t.box(x,8.514,43.227,6.31,3.955,.251,0x3c545a);
  for(let j=-3;j<=3;j++){
   const at=(u,v)=>t.v(x+j*.872+u,v,43.711);
   t.tops.quad(at(-.059,6.553),at(.059,6.553),at(.059,9.201),at(-.059,9.201),0xd6cfbd,1,1,t.i);
   trim(x+j*.872,7.893,43.601,.098,2.779,.242,0xe4dac3);
   if(j<3){
    trim(x+(j+.5)*.872,7.874,43.455,.831,2.654,.132,0x28373d);
    trim(x+(j+.5)*.872,7.706,43.576,.849,.079,.127,0xb0afa0)
   }
  }
  for(const h of [6.63,9.238]){
   trim(x,h,43.634,5.342,.13,.257,0xe9dec6);
   const at=(u,v)=>t.v(x+u,h+v,43.741);
   t.tops.quad(at(-2.67,-.065),at(2.67,-.065),at(2.67,.065),at(-2.67,.065),0xe5ddc7,1,1,t.i)
  }
  for(const h of [9.556,10.149])trim(x,h,43.406,6.167,.047,.123,0x252f31);
  for(let j=-3;j<=3;j++)trim(x+j*.965,9.761,43.395,.058,.975,.133,0x222829);
  trim(x,9.399,43.687,5.812,.177,.891,shade);
  trim(x,9.324,44.114,5.816,.083,.088,light);
  for(let j=0;j<3;j++)trim(q*(15.326+j*2.246),8.368,42.765,.136,3.61,2.591,0xa7a9a4)
 }
 // Recessed transom and canopy over the sliding centre doors.
 trim(0,9.848,43.397,8.956,.841,.134,0x324548);
 for(let j=-3;j<=3;j++)trim(j*1.087,9.856,43.482,.064,.868,.074,0x1f2d30);
 trim(0,9.571,43.488,8.977,.065,.081,0x1f2d30);
 trim(0,9.399,43.779,5.827,.166,.896,shade);
 trim(0,9.304,44.175,5.832,.081,.147,light);
 for(const q of [-1,1]){
  trim(q*3.133,7.918,43.435,.898,2.719,.067,0x3c5054);
  trim(q*2.652,7.926,43.654,.102,2.753,.245,0xedddc2);
  trim(q*3.53,7.926,43.564,.088,2.753,.164,metal)
 }
 t.box(0,10.456,43.146,28.735,.393,5.067,0xb3b6b5);
 trim(0,10.774,41.602,28.771,.735,2.228,0x454f50);
 // The petals terminate in a shadow line above the lintel; hide the
 // interior skylights behind a continuous metal soffit.
 trim(0,10.896,43.112,25.524,.267,5.761,0x565754);
 trim(0,10.869,45.941,25.624,.284,.163,0x55595a);
 for(let j=-12;j<=12;j++)trim(j,10.747,44.226,.028,.041,3.238,0x333839);
 // Jointed canopy and recessed running lights at each of the three bays.
 for(let j=-15;j<=15;j++){
  trim(j*.857,10.248,44.009,.024,.036,3.347,0x7f7872);
  if(j%2===0)trim(j*.857,10.221,45.273,.162,.042,.142,0xe8e1bd)
 }
 trim(0,10.301,45.693,28.182,.19,.214,0xd4d8d5);
 trim(0,10.512,45.709,28.116,.143,.241,0x454d51);
 // Grey granite strips across the plaza and a brown line of lanterns
 // with tiered steel caps on either side of the central avenue.
 const ctx=canvas(512),base=side>0?0xcbc9c2:0xccc7c1;
 ctx.fillStyle='#e7e4df';ctx.fillRect(0,0,512,512);
 for(let i=0;i<12;i++)for(let j=0;j<6;j++){
  ctx.fillStyle=['#e5e2dc','#e1ded9','#e5e3de','#eae6df'][(i+3*j)%4];
  ctx.fillRect(512*i/12+.706,512*j/6+.84,41.35,83.46)
 }
 for(const [v,d]of [[3,5],[9,25],[27,3]]){
  ctx.fillStyle=v===9?'#777573':'#c4c3bd';ctx.fillRect(0,v,512,d)
 }
 const mat=seasonal(new T.MeshLambertMaterial({map:texture(ctx),vertexColors:true,side:T.DoubleSide}),'paving');
 const paving=new Batch(),length=side>0?65.862:60.372;
 for(let j=0;j<Math.round(length/3.964);j++){
  const n=Math.round(length/3.964),Z=74.443+length*(j+.5)/n;
  const count=Z<(side===1?99.737:102.211)?11:5;
  for(let i=0;i<count;i++){
   const span=count===11?7.739:5.487,x=(i-(count-1)/2)*span;
   groundPatch(paving,...t.pt(x,Z),span+.003,length/n+.005,t.angle,.072,base)
  }
 }
 const apron=paving.build(mat,false,false);
 apron.name='九龙湖体育馆 · '+(side>0?'东':'西')+'广场';
 const panels=new Batch();
 function lamp(x,z){
  const y=floor(x,z);
  // Square posts, four inset lights and two open tiers of steel louvres.
  // Only the base is solid at walking height.
  const part=(h,w,l,col)=>{
   // The slatted caps must remain visible in the long axis photograph,
   // even when tiny trim instances are culled at the opposite crossing.
   const r=w*.5,a=h-l*.5,b=h+l*.5;
   const p=[[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>[x+u,z+v]);
   t.belt(p,p,y+a,y+b,col);
   t.cap(p,y+b,col);
   t.cap(p,y+a,col)
  };
  t.box(x,y+2.516,z,.431,4.996,.431,0x642f2c);
  part(.156,.624,.277,0x5a4342);
  part(.344,.506,.142,0x6d3731);
  part(4.986,.478,.081,0x773f33);
  part(5.794,.074,1.622,0x665c4b);
  for(let i=0;i<4;i++){
   const c=[1,0,-1,0][i],d=[0,1,0,-1][i];
   const p=(u,h)=>t.v(x+.219*c-d*u,y+h,z+.219*d+c*u);
   const col=0xffe5a9;
   panels.quad(p(-.127,2.479),p(.127,2.479),p(.127,4.241),p(-.127,4.241),col);
   panels.tri(p(-.127,4.241),p(.127,4.241),p(0,4.488),col);
   panels.tri(p(.127,2.479),p(-.127,2.479),p(0,2.226),col);
   trim(x+.097*(c-d),y+5.946,z+.097*(c+d),.027,1.875,.027,0x56524f);
   const centre=(u,h)=>t.v(x+.074*c-u*d,y+h,z+.074*d+u*c);
   panels.quad(centre(-.074,5.794),centre(.074,5.794),centre(.074,6.779),centre(-.074,6.779),0xffefc5)
  }
  for(let j=0;j<5;j++)part(5.117+j*.106,.456,.029,0x938878);
  for(let j=0;j<8;j++)part(5.812+j*.132,.453+.0127*j*j,.036,0x938e7d);
  part(6.863,1.269,.076,0xb8b09c);
  part(6.927,1.146,.073,0x928e80)
 }
 // The forecourts are asymmetric. The east side has four pairs
 // next to the island and a three-pole flag base between the rows.
 const stripes=new Batch();
 for(const q of [-1,1]){
  if(side>0){
   for(const v of [105.542,112.949,120.427,127.933])lamp(q*9.895,v)
  }else{
   for(const v of [105.532,112.934,120.439,127.937,135.358])lamp(q*9.895,v);
   for(const v of [90.678,98.138])lamp(q*18.976,v)
  }
  groundPatch(stripes,...t.pt(q*9.697,74.451+length*.5),.511,length,t.angle,.085,0x838078)
 }
 if(side===1){
  const v=121.737,b=floor(0,v);
  for(let j=0;j<3;j++)deckSlab(t,0,v,5.524-j*.313,2.548-j*.286,b+.216+j*.143,.526,j===2?0xdfdcd3:0xa6a69e);
  for(const q of [-1,0,1]){
   const x=q*1.772,h=q===0?16.973:15.809;
   t.box(x,b+.63,v,.365,.251,.365,0x858584);
   t.post(x,b+h*.5+.234,v,.096,h-.468,0xc4cad0);
   t.post(x,b+h,v,.131,.222,0xd6b269);
   addShape(t.ring(x,v,.162,10).map(p=>t.pt(...p)),t.base+b+.252,t.base+b+h+.106)
  }
  const cloth=plazaFlag(t,0,b+15.585,v,.709,.741);
  cloth.name='九龙湖体育馆 · 东广场国旗'
 }
 stripes.build(seasonal(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),'paving'),false,false);
 const lens=new T.MeshLambertMaterial({vertexColors:true,emissive:0xffca91,emissiveIntensity:0,side:T.DoubleSide});
 const row=panels.build(lens,false,false);
 row.name='九龙湖体育馆 · 广场灯';
 row.onBeforeRender=()=>{lens.emissiveIntensity=lights==='night'?2.531:lights==='gold'?.58:.128}
}

// Four low training halls. The long sides have deep groups of five
// windows towards the plaza and a dark joint where the two halves meet.
// Preserve the paths which curve behind the main bowl.
function jiulongTrainingHall(s,side,row){
 // In the foundation plan the fourth hall is divided into four rooms.
 // Keep its height close to its neighbours even with two floors.
 const two=side>0&&row>0,H=two?12.216:11.411;
 const stone=0xc8c6b8,metal=0xa4adb0,frame=0x555e62,shadow=0x313938;
 const local=(u,z)=>[u*side,z*row];
 const v=(x,y,z)=>s.v(x*side,y,z*row);
 const box=(x,y,z,w,h,d,c,a=0)=>s.f.box(...v(x,y,z),w,h,d,c,-s.angle-side*row*a);
 const pts=[[8.951,48.153],[15.154,48.428],[25.1,46.6],[41.6,45.132],[51.16,45.132],[71.6,47.839],
  [93.945,52.507],[88.041,71.799],[4.648,71.799]];
 const ring=pts.map(p=>local(...p));
 s.mass(ring,-2,H+2,0,stone,0x928a7e);
 const inset=shrink(ring,.975,47*side,58.3*row);
 s.cap(inset,H+.028,0xa49d92);
 // Local coordinates on one tilted edge. Positive depth points
 // out of the wall; the sign is independent of the mirrored elevation.
 function edge(j){
  const [x,z]=pts[j],[X,Z]=pts[(j+1)%pts.length];
  const length=Math.hypot(X-x,Z-z),c=(X-x)/length,d=(Z-z)/length,a=Math.atan2(d,c);
  const p=(u,e)=>[x+c*u+d*e,z+d*u-c*e];
  const pt=(u,y,e)=>{const [x,z]=p(u,e);return v(x,y,z)};
  function b(u,y,e,w,h,l,col){
   const [x,z]=p(u,e);box(x,y,z,w,h,l,col,a)
  }
  function window(u,y,w,h,e,n,k,tint=0xc8d9db){
   const g=(q,v)=>pt(u+q*w*.5,y+v*h*.5,e);
   s.walls[2].quad(g(-1,-1),g(1,-1),g(1,1),g(-1,1),tint,n*.25,k*.25,s.i)
  }
  // The stone edge and the flat coping return all the way around.
  const outline=(v,y,d,c)=>b(length*.5,y,.04,length+.18,v,d,c);
  outline(.636,H-.071,.404,stone);
  outline(.102,H+.271,.461,metal);
  outline(.252,.101,.123,0x8a8a82);
  return {length,pt,b,window}
 }
 const pieces=pts.map((_,k)=>edge(k));
 for(let j of [4,5]){
  const {length:L,b,window}=pieces[j],N=j===4?3:2;
  // Split the row at the actual bend in the long wall.
  for(let i=0;i<N;i++){
   const u=j===4?3.532+6.83*i:3.459+6.828*i;
   const w=4.299,h=H-1.739,m=h*.5+.061;
   b(u,m,.051,w+.313,h+.161,.171,shadow);
   window(u,m,w,h,.16,1.062,2.11,two?0xe1ecf0:0xc3d4db);
   for(let q of [-1,1]){
    b(u+q*(w*.5+.166),m,.311,.547,h+.483,.692,stone);
    b(u+q*(w*.5-.12),m,.298,.067,h,.31,frame);
    b(u+q*(w*.5+.799),H*.5,.042,.044,H,.055,0xaba994)
   }
   for(let k of [-1,0,1])b(u+k*1.044,m,.247,.071,h,.133,frame);
   for(let t of [2.192,3.116,h-1.819])b(u,t,.237,w,.102,.126,frame);
   b(u,h+.196,.298,w+.661,.472,.733,stone);
   const middle=two?5.645:5.168;
   b(u,middle,.239,w,1.979,.161,0x454e56);
   for(let t=-4;t<=4;t++)b(u,middle+t*.234,.371,w-.024,.076,.258,metal);
   b(u,1.067,.256,w,.065,.161,0x8c9393)
  }
  for(let u=1.511;u<L;u+=3.846)b(u,H-.995,.071,.037,1.179,.067,0xb4b0a4)
 }
 // The large recessed doorway faces the court. A narrow vertical pair
 // on the service wall is visible just beyond the portal.
 for(const j of [0,1]){
  const {length:L,b}=pieces[j];
  for(let t of [.413,.737]){
   for(let h of [H*.332,H*.781]){
    b(t*L,h,.076,.564,3.595,.205,0x3c4446);
    b(t*L,h,.19,.07,3.604,.067,0x838e92)
   }
  }
 }
 {
  const {length:L,b,window}=pieces[2];
  b(L*.516,H*.475,.181,L-.218,H*.946,.42,shadow);
  window(L*.516,H*.455,L-1.31,H*.805,.401,3.946,2.355);
  for(let j=0;j<9;j++)b(L*(.084+j*.108),H*.458,.511,.11,H*.814,.291,0x3e4344);
  for(let j=0;j<3;j++)b(.51*L,2.485+j*2.439,.53,L-.716,.131,.337,frame);
  for(let j of [-1,1]){
   b(L*.516+j*(L*.483),H*.464,.696,.71,H*.929,1.55,0x5c6061);
   b(L*.516+j*2.28,1.541,.685,4.275,3.066,.219,0x5d686c);
   b(L*.516+j*2.28,2.56,.839,4.341,.243,.442,metal)
  }
  b(L*.516,H-.838,.675,L+.457,1.056,1.962,0x656968)
 }
 for(const a of [.214,.621]){
  const {b,length:L}=pieces[3];
  for(let j of [0,1])b(a*L+.86*j,H*.518,.05,.472,H*.679,.152,shadow)
 }
 // Each narrow end leans out above a solid lower room and a high band
 // of glazing. Tie the soffit back from the tilted fascia to the glass.
 {
  const {length:L,pt,b,window}=pieces[6];
  const project=(h)=>.051+(h/H)*1.997;
  for(const [u,v]of [[0,.726],[L-.811,L]]){
   s.tops.quad(pt(u,-.4,.048),pt(v,-.4,.048),pt(v,H,project(H)),pt(u,H,project(H)),stone,1,1,s.i);
   for(const w of [u,v])s.tops.quad(pt(w,-.4,.018),pt(w,-.4,.044),pt(w,H,project(H)),pt(w,H,.019),0xbdbdb3,1,1,s.i)
  }
  b(L*.5,H-.83,.945,L,2.171,2.186,0xacab9e);
  b(L*.5,H+.286,.964,L+.37,.111,2.341,metal);
  b(L*.5,H-1.985,1.006,L,.153,1.991,shadow);
  const sill=two?4.845:3.352,span=H-2.04-sill;
  window(L*.499,sill+span*.5,L-1.381,span,.107,4.26,1.316);
  for(let j=0;j<=5;j++)b(.791+j*(L-1.552)/5,sill+span*.5,.206,.181,span,.353,0x515558);
  for(let j=0;j<6;j++)b(L*.5,sill+.353*j,.269,L-1.467,.089,.39,frame);
  b(L*.5,sill-.103,.49,L-1.38,.332,1.11,stone);
  if(two)window(L*.5,2.47,L-3.381,3.453,.156,4.137,1.077);
  b(3.211,1.81,.121,3.836,3.615,.297,shadow)
 }
 const outer=pieces[7];
 const long=outer.length;
 for(let i=0;i<10;i++){
  const u=(i+.5)*long/10;
  for(const t of [-1,1]){
   const x=u+t*1.439;
   if(i===0||i===9)continue;
   outer.window(x,H*.48,2.113,H*.772,.069,.703,two?2:1.48);
   outer.b(x,H*.462,.171,2.143,.137,.146,frame);
   if(!two)outer.b(x,H*.326,.16,2.148,H*.423,.155,0x8e8d88)
  }
  outer.b(i*long/10,H*.468,.243,.481,H*.966,.65,0xbcb7a8)
 }
 for(const [u,n]of [[.27,4],[.713,3]]){
  const m=pieces[8];
  m.window(m.length*u,H*.51,6.541,H*.692,.091,n,1.779)
 }
 // Flat service roof in the southeast; parallel banks of
 // collectors on the other roofs. Leave the drains and service gaps.
 if(row<0||side<0){
  const lines=row<0?[[14.7,72.2,54.85],[14.1,72.2,58.19],[13.6,72.2,61.53],[13.1,72.2,64.87],[12.7,72.2,68.21]]:
   [[44,55.6,52.74],[44,72.8,56.08],[44,72.8,59.42],[9.6,72.8,62.76],[9.2,72.8,66.1],[8.7,72.8,69.44]];
  for(const [a,b,z] of lines){
   const w=b-a,n=Math.ceil(w/8.412);
   solarRoof(s,(a+b)*.5*side,z*row,H+.632,w,2.502,Math.round(w/1.764),2);
   for(let j=0;j<n;j++)box(a+(j+.5)*w/n,H+.274,z,.185,.582,2.474,0x8b9093)
  }
  if(row>0)for(let i=0;i<2;i++)box(22.197,H+.442,57.722+i*1.145,i===0?28.132:11.753,.422,.491,metal);
 }else{
  for(let i=0;i<5;i++)box(50.011,H+.107,51.311+i*4.351,73.158,.159,.081,0x827b6c);
  for(let j=-5;j<=5;j++)box(50.193+j*6.682,H+.136,60.146,.151,.138,18.243,0xb5ac9e)
 }
 for(const x of [17.117,83.317])box(x,H+.178,59.736,.319,.305,16.676,0xa9a190);
 if(side===-1){
  // The two numerals visible in the west oblique and as-built views.
  const {b}=pieces[5];
  for(let j of [-1,0,1])b(20.436,H-2.278+j*.597,.091,1.019,.135,.142,pearl);
  if(row===1)b(20.909,H-2.278,.091,.147,1.328,.142,pearl);
  else for(const j of [-1,1])b(20.436-j*.467,H-2.278+j*.291,.091,.147,.692,.142,pearl)
 }
}

// Reuse the existing four parking pockets. The roofs run parallel
// to the long sides of the training halls. Stalls face the aisles.
const HallCourts=(()=>{
 const roofs=[[-117.28,-73.126,25.21,10.31],[-115.68,66.082,24.642,10.062],
  [124.68,-70.344,24.627,9.956],[124.18,67.007,24.931,10.045]];
 const gap=2.664;
 function arrange(d){
  if(typeof streetData==='undefined'||!streetData.seu||!d.b.some(b=>b.id==630686644))return;
  const parking=streetData.seu.parking;
  if(parking.some(p=>p[4]==='hall-base'))return;
  const s=new Site({x:564.6,z:12.4,h:0,y:0},-1,null,null,null,-.064);
  for(const [j,[x,z]] of roofs.entries()){
   const rows=parking.filter(([X,Z])=>{
    const u=s.c*(X-s.x)+s.s*(Z-s.z),v=-s.s*(X-s.x)+s.c*(Z-s.z);
    return Math.abs(u-x)<14&&Math.abs(v-z)<5.311
   });
   if(rows.length!==(x<0?8:10))continue;
   // Preserve the number and order of seeded paint choices for other
   // streets. Added bays have a paint derived from their coordinates.
   const line=[-4,1,2,-1,4,0,-2,3,-3];
   let n=0;
   for(let i of line)for(const q of [-1,1]){
    const p=[...s.pt(x+i*2.72,z+q*gap),s.angle+q*Math.PI*.5];
    if(n<rows.length){
     const row=rows[n++];
     row.splice(0,row.length,...p,row[3],'hall-base')
    }else parking.push([...p,Number((i*5+q*3+j*11+39)%9<5),'hall-solar'])
   }
  }
 }
 function surface(s){
  for(const [x,z,w,d]of roofs){
   const xs=[x-9.52,x-4.08,x+4.08,x+9.52];
   const base=(u,v)=>height(...s.pt(u,v))-s.base;
   const y=4.303+Math.max(...xs.map(u=>base(u,z)));
   for(const u of xs){
    const b=base(u,z);
    s.box(u,(b+y)*.5-.164,z,.198,y-b-.214,.274,0x657077);
    s.f.box(...s.v(u,b+.167,z),.466,.399,.457,0xb9b4ad,-s.angle);
    s.f.box(...s.v(u,y-.474,z),.204,.261,d-.33,0x838b8e,-s.angle);
    for(const q of [-1,1])brace(s,[u,b+2.314,z],[u,y-.551,z+q*3.387],.084,0x89959b,5)
   }
   for(const q of [-1,1]){
    const a=z+q*(d*.25+.096);
    solarRoof(s,x,a,y,w,d*.5-.513,14,5);
    for(const k of [-1,1])s.f.box(...s.v(x,y-.321,a+k*(d*.223-.174)),w+.613,.234,.17,0x869294,-s.angle)
   }
  }
  for(const [x,z,a,used,key]of streetData.seu.parking){
   if(!used||(key!=='hall-base'&&key!=='hall-solar'))continue;
   const c=Math.cos(a),l=Math.sin(a),h=height(x,z);
   const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+2.283*u*c-.927*v*l,z+2.283*u*l+.927*v*c]);
   addShape(p,h-.137,h+1.38)
  }
 }
 return {roofs,arrange,surface}
})();
