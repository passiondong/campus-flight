'use strict';
// An original furnished office, not a surveyed interior or a depiction
// of any occupant. All desktop, book and chalkboard graphics are drawn
// procedurally. The camera can walk through the doorway from the corridor.
class E4Office{
 constructor(room){
  this.r=room;const h=this.h=room.officeY;
  this.swing=0;this.hold=0;this.shade=0;this.shut=false;this.lampOn=true;this.light={value:new T.Vector2(1,0)};
  this.dark=0x263d48;this.trim=0x485560;
  this.chairX=3.23;this.chairZ=8.49;
  // All object elevations here refer to the top of the seventh-floor slab.
  for(let k of ['box','wood','round','lamp'])this[k]=(x,y,z,...q)=>room[k](x,h+y,z,...q);
  this.pad=(...p)=>room.part('softSeat',p[0],p[1]+h,...p.slice(2));
  this.coat=(...p)=>room.part('lacquer',p[0],p[1]+h,...p.slice(2));
  this.beam=([u,v,w],[i,j,k],...q)=>room.beam([u,v+h,w],[i,j+h,k],...q);
  this.hit=(x,z,w,d,H,l=0)=>room.hit(x,h+l,z,w,H,d);
  this.contact=(x,z,w,d,amount=.5,size=.103)=>room.shade(x,h,z,w,d,amount,size);
  this.panel=(name,g,x,y,z,w,d,angle=0,transparent=false)=>{
   const m=new T.MeshBasicMaterial({map:texture(g),transparent,depthWrite:!transparent});
   const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.name=name;
   o.position.set(x,h+y,z);o.rotation.y=angle;room.root.add(o);return o
  };
  this.shell();this.door();this.bench();this.shelving();this.meeting();
  this.greenery(6.353,10.987,1.26);this.greenery(.947,5.735,.91);this.greenery(6.31,5.71,.783);
  this.atDesk=false
 }
 shell(){
  const r=this.r,h=this.h,frame=0x3f4e54,white=0xf4f2e9;
  r.slab(.025,7.321,4.788,13.44,h,.212,0x959995,'rug');
  r.slab(.07,7.256,-2.395,4.83,h,.237,0xadada7);
  this.box(3.68,3.413,9.145,7.28,.151,8.952,0xf3f3ef);
  for(let x of [.113,7.171]){
   this.box(x,1.708,9.126,.2,3.42,8.963,white);
   this.hit(x,9.126,.2,8.963,3.42);
   this.box(x<2?.226:7.052,.061,9.051,.131,.121,8.84,frame);
   this.contact(x,9.111,.22,9.15,.51,.24)
  }
  for(let x of [.09,7.224])this.box(x,1.78,1.28,.124,3.569,7.138,0xd9d9d4);
  for(let j=0;j<9;j++)this.box(3.689,3.33,5.015+j*1.033,7.189,.019,.015,0xcccac3);
  for(let j=0;j<7;j++)this.box(.512+j,3.332,9.067,.011,.021,8.567,0xd0cfc7);
  for(let z of [6.445,9.329,12.266])for(let x of [1.9,5.369]){
   this.box(x,3.31,z,1.244,.069,.413,0xb7bdba);
   this.lamp(x,3.264,z,1.194,.039,.37,0xfff9e6);
   this.box(x,3.273,z,.021,.048,.375,0xc0bfbb)
  }
  for(let z of [7.748,10.875]){
   this.box(3.635,3.288,z,.797,.062,.821,0xdfddd4);
   for(let k=-3;k<=3;k++)this.box(3.635,3.251,z+k*.081,.696,.033,.028,0x929490)
  }
  // North glazing with a deep planted light well and movable woven blind.
  this.box(3.682,.31,4.954,7.061,.601,.221,white);
  this.box(3.683,3.132,4.929,7.22,.43,.269,white);
  this.wood(3.675,.649,5.046,7.138,.081,.377,0xad8356);
  this.hit(3.667,4.925,7.31,.437,3.41);
  r.part('glass',3.68,h+1.759,4.914,7.033,2.371,.026,0x98bbcc);
  for(let j=0;j<6;j++)this.box(.251+j*1.376,1.784,4.938,.076,2.402,.153,frame);
  this.box(3.68,2.62,4.943,7.071,.064,.142,frame);
  this.box(3.68,2.923,5.117,7.119,.187,.263,0xd7d3c9);
  this.contact(3.68,4.99,7.183,.221,.63,.208);
  this.box(3.68,.196,3.433,7.14,.429,1.911,0x8b8880);
  this.box(3.68,.431,3.433,6.954,.07,1.764,0x543d2e);
  this.box(3.679,.984,-2.157,7.406,.107,.11,frame);
  for(let k=0;k<96;k++){
   const x=.276+r.rand()*6.781,z=3.309+r.rand()*1.233;
   if(k<28){const a=k*.237;this.beam([x,.432,z],[x+.177*Math.cos(a),.712+.108*Math.sin(a),z+.111],.017,0x576b36)}
  }
  SlopeGarden.bed(r,.33,3.443,7.018,3.443,1.263,1.251,0,h+.45);
  SlopeGarden.bed(r,.354,3.976,7.062,3.976,.431,.776,1,h+.447);
  const blind=this.blind=new T.Group();blind.position.set(3.689,h+2.87,5.159);r.root.add(blind);
  const g=canvas(512,512);
  g.fillStyle='#d2cab7';g.fillRect(0,0,512,512);
  for(let j=0;j<32;j++){
   g.fillStyle='#968971';g.fillRect(0,j*16+1,512,2);g.fillStyle='#e7e5d8';g.fillRect(0,j*16+3,512,2)
  }
  const shade=new T.Mesh(new T.PlaneGeometry(6.936,2.198),new T.MeshBasicMaterial({map:texture(g),side:T.DoubleSide,transparent:true,opacity:.886,depthWrite:false}));
  shade.position.y=-1.1;blind.add(shade);blind.scale.y=.069;
  this.rod=new T.Mesh(new T.BoxGeometry(6.937,.047,.043),new T.MeshBasicMaterial({color:0x9b8e73}));
  this.rod.position.set(3.69,h+2.71,5.183);r.root.add(this.rod);
  for(let k of [0,1])this.box(5.97+k*.066,1.966,5.214,.013,1.781,.014,0xf5e4cb);
  // A slatted oak reveal frames the entry. An opaque transom keeps the
  // office lighting visually separate from the open corridor.
  this.contact(3.67,13.413,7.321,.255,.314,.167);
  for(let [a,b]of[[.074,2.252],[4.05,7.325]]){
   const x=(a+b)*.5,w=b-a;
   this.box(x,1.757,13.452,w,3.521,.283,white);this.hit(x,13.45,w,.284,3.531);
   this.box(x,.078,13.606,w,.141,.088,0x754939);
   this.box(x,.081,13.278,w,.157,.085,frame)
  }
  this.box(3.151,2.991,13.451,1.803,1.181,.269,white);
  this.box(3.151,2.397,13.451,1.963,.122,.421,frame);
  for(let x of [2.25,4.052]){
   this.box(x,1.196,13.463,.123,2.395,.442,frame);
   this.hit(x,13.473,.196,.427,2.43)
  }
  this.box(3.149,.024,13.47,1.812,.042,.381,0x898d86);
  for(let j=0;j<19;j++){
   let x=.417+.091*j;
   this.wood(x,1.589,13.244,.063,3.11,.11,j%2?0xb68455:0xc39568)
  }
  this.box(3.15,2.699,13.459,1.784,.417,.301,0x2f494f);
  this.lamp(3.15,2.501,13.67,1.674,.028,.043,0xffedbd);
  r.print.sign('E4-07-06',3.15,h+2.745,13.63,1.73,.381,0,'#133c49','#fffcee');
  r.print.sign('WAY OUT',3.15,h+2.71,13.292,1.266,.295,PI,'#197066','#f2f9ed');
  this.box(4.829,1.609,13.661,1.268,.508,.084,this.dark);
  r.print.sign('E4-07-06',4.831,h+1.613,13.708,1.227,.482,0,'#163a51','#fff7df','E N G I N E E R I N G   4');
  this.box(4.154,1.609,13.681,.098,.507,.067,0xdb8a43);
  this.box(1.984,1.572,13.718,.176,.246,.048,0x4f5d5d);
  this.lamp(1.989,1.582,13.751,.084,.115,.016,0x8ed6c6);
  // A blade sign reads from both ends of the gallery at eye height.
  this.box(4.286,2.375,14.1,.117,.434,1.09,this.dark);
  this.box(4.284,2.375,14.663,.124,.433,.058,0xf2ab56);
  for(let k of [-1,1])r.print.sign('07-06',4.286+k*.063,h+2.375,14.088,1.066,.393,k*PI/2,'#173949','#fff2ca')
 }
 door(){
  const r=this.r,o=this.leaf=new T.Group();
  o.name='E4-07-06 · hinged door';o.position.set(2.329,this.h+.028,13.441);r.root.add(o);
  const wall=new T.Group();o.add(wall);
  const g=canvas(512,768);
  g.fillStyle='#876342';g.fillRect(0,0,512,768);
  for(let k=0;k<4000;k++){
   g.fillStyle=k%2?'#fcdaa01b':'#5333201c';
   g.fillRect(r.rand()*511,r.rand()*768-376,.32+r.rand()*2.73,174+r.rand()*644)
  }
  const timber=new T.MeshBasicMaterial({map:texture(g)}),steel=new T.MeshStandardMaterial({color:0x505958,roughness:.28,metalness:.43,emissive:0x272a29});
  const leaf=(x,y,z,w,h,d,m=timber)=>{
   const geo=new T.BoxGeometry(w,h,d),part=new T.Mesh(geo,m);
   part.position.set(x,y,z);wall.add(part)
  };
  leaf(.409,1.146,0,.816,2.284,.086);leaf(1.431,1.146,0,.411,2.284,.086);
  leaf(1.02,.411,0,.413,.814,.085);leaf(1.021,2.13,0,.411,.317,.085);
  leaf(1.023,1.397,0,.428,1.192,.029,new T.MeshStandardMaterial({color:0x9acacd,transparent:true,opacity:.36,depthWrite:false}));
  for(let x of [.828,1.222])leaf(x,1.39,0,.042,1.226,.108,steel);
  for(let y of [.806,1.972])leaf(1.025,y,0,.433,.043,.119,steel);
  leaf(1.478,1.013,0,.102,.321,.113,steel);
  for(let k of [-1,1]){
   leaf(1.468,1.094,k*.083,.047,.05,.095,steel);
   leaf(1.393,1.094,k*.139,.202,.047,.051,steel)
  }
  leaf(.814,.094,0,1.601,.141,.092,steel);
  for(let i=0;i<3;i++)leaf(.005,.224+i*.919,0,.069,.178,.121,steel)
 }

 bench(){
  const x=this.chairX,z=this.chairZ,r=this.r,metal=0x283a41,aluminium=0x879193;
  this.wood(x,.772,7.772,2.643,.09,1.001,0xc09362);
  this.box(x,.714,7.772,2.577,.049,.957,metal);
  this.box(x,1.017,7.235,2.604,.442,.061,0x496c69);
  this.box(x,1.017,7.235,.02,.457,.066,0x2b4c4b);
  this.hit(x,7.766,2.664,1.089,.853);
  this.contact(x,7.771,2.484,.817,.392,.292);
  for(let k of [-1,1]){
   this.box(x+k*1.158,.401,7.782,.091,.649,.142,metal);
   this.box(x+k*1.158,.047,7.777,.093,.079,.914,metal);
   this.contact(x+k*1.158,7.776,.137,.923,.62,.08)
  }
  this.wood(2.392,.369,7.703,.561,.649,.711,0xc59767);
  for(let i=0;i<3;i++){
   this.box(2.389,.163+.204*i,8.069,.518,.191,.044,0xe7e3d3);
   this.box(2.389,.184+.204*i,8.097,.193,.026,.034,metal)
  }
  // Ergonomic swivel chair, nylon base and mesh back, clear of the desk.
  this.contact(x,z,.536,.526,.71,.231);this.hit(x,z,.782,.719,.913);
  this.round(x,.275,z,.057,.326,aluminium);this.round(x,.153,z,.078,.126,metal);
  for(let i=0;i<5;i++){
   const a=2*PI*i/5,dx=.319*Math.cos(a),dz=.319*Math.sin(a);
   this.beam([x,.139,z],[x+dx,.074,z+dz],.042,aluminium);
   this.round(x+dx,.049,z+dz,.048,.078,metal)
  }
  this.box(x,.425,z,.49,.075,.426,metal);
  this.pad(x,.472,z,.506,.062,.437,0x385456);
  this.pad(x,.74,z+.241,.469,.537,.077,0x2f4949);
  for(let d of [-1,1]){
   this.box(x+d*.268,.664,z,.059,.056,.268,metal);
   this.box(x+d*.264,.534,z+.067,.026,.24,.058,metal);
   this.beam([x+d*.195,.474,z+.202],[x+d*.205,.991,z+.267],.048,metal)
  }
  for(let i=0;i<12;i++)this.box(x,.535+i*.041,z+.281,.391,.014,.014,0x47585b);
  // The keyboard centre is 483 mm ahead of the seated character root.
  this.coat(x,.829,z-.483,.453,.023,.169,0x313a40);
  for(let i=-7;i<=7;i++)for(let j=0;j<5;j++){
   if(!j&&i>-3&&i<3&&i!==0)continue;
   this.box(x+.0277*i,.846,z-.425-j*.029,!j&&!i?.133:.024,.011,.024,0x69747d)
  }
  this.coat(x+.382,.825,8.006,.32,.014,.319,0x436664);
  this.coat(x+.352,.847,7.989,.061,.043,.112,0xd1d1c5);
  this.box(x+.352,.863,7.977,.009,.016,.039,0x273b3b);
  this.box(x,.832,7.559,.26,.024,.208,metal);
  this.box(x,1.08,7.51,.08,.43,.047,aluminium);
  this.coat(x,1.177,7.58,.911,.503,.041,0x1a252b);
  this.lamp(x+.391,.934,7.611,.015,.007,.009,0x8affd7);
  const display=this.monitor=canvas(1024,550);
  this.drawMonitor(0);
  this.computer=this.panel('E4 · desk monitor',display,x,1.181,7.603,.876,.463);
  this.box(4.241,.831,7.496,.271,.023,.214,metal);
  this.beam([4.221,.845,7.481],[4.337,1.27,7.498],.032,metal);
  this.beam([4.337,1.27,7.498],[4.01,1.577,7.819],.031,metal);
  this.box(4.014,1.584,7.804,.459,.047,.105,metal);
  this.lampBar=new T.Mesh(new T.BoxGeometry(.449,.015,.089),new T.MeshBasicMaterial({color:0xffefb6}));
  this.lampBar.position.set(4.014,this.h+1.555,7.808);r.root.add(this.lampBar);
  this.round(2.373,.915,7.88,.072,.19,0x356769);
  this.round(2.373,1.012,7.88,.061,.009,0x4a3021);
  for(let i=0;i<=10;i++){
   const a=PI*i/11,b=PI*(i+1)/11;
   this.beam([2.318-.064*Math.sin(a),.92+.053*Math.cos(a),7.88],[2.318-.064*Math.sin(b),.92+.053*Math.cos(b),7.88],.012,0x467673)
  }
  this.round(2.108,.916,7.516,.089,.187,metal);
  for(let k=0;k<7;k++)this.beam([2.104,.84,7.517],[2.007+r.rand()*.195,1.05+r.rand()*.104,7.451+r.rand()*.131],.014,k%3?0xd38f44:0x277386);
  for(let k=0;k<3;k++){
   this.box(3.99,.843+k*.059,7.749,.305,.057,.397,[0x584340,0x316966,0xd7804d][k],.133);
   this.box(3.997,.843+k*.059,7.754,.297,.044,.388,0xeeead3,.133)
  }
 }
 drawMonitor(t){
  const c=this.monitor;
  c.fillStyle='#101f2c';c.fillRect(0,0,1024,550);
  c.fillStyle='#203444';c.fillRect(0,0,1024,59);
  c.fillStyle='#7ce0bd';c.fillRect(23,17,24,24);
  c.font='bold 24px Arial';c.fillStyle='white';c.fillText('E4    /    SIGNAL VIEW',64,39);
  c.font='19px Arial';c.fillStyle='#a7c9d2';c.fillText('07 • 06         LIVE',817,38);
  for(let i=0;i<26;i++){
   c.fillStyle='#284352';c.fillRect(42+i*27,97,1,364);
   if(i<14)c.fillRect(42,97+i*28,675,1)
  }
  for(let i=0;i<3;i++){
   const ink=['#5adeac','#f6bf5d','#829eea'][i];
   c.strokeStyle=ink;c.lineWidth=3.6;c.beginPath();
   for(let j=0;j<680;j++){
    const y=283+64*Math.cos(.019*j+i*2+t*.342)+51*Math.sin(.0081*j-i*t*.05)+12*Math.cos(j*.037*(i+1)+t*.614);
    c.lineTo(42+j,y)
   }
   c.stroke();c.fillStyle=ink;c.fillRect(778,102+i*109,35,8);
   c.font='18px Arial';c.fillStyle='#adc9d2';c.fillText('CH   0'+(i+1),830,111+i*109);
   c.font='bold 38px Arial';c.fillStyle=ink;
   c.fillText((2.183-i*.781+Math.sin(t/3+i)*.058).toFixed(3)+' V',780,166+i*109)
  }
  c.font='21px Arial';c.fillStyle='#779aaa';c.fillText('0.0 ms                                     5.0 ms                                      10 ms',42,497);
  c.fillStyle='#284859';c.fillRect(780,460,173,6);
  c.fillStyle='#4cd0ae';c.fillRect(780,460,109+37*Math.sin(t*.41),6)
 }

 shelving(){
  const r=this.r,slat=0xc69c70,birch=0xd0a573,slate=0x2a3f49;
  // A built-in window-side bookcase, with analogue equipment, storage,
  // sample boards, manuals, lever arch files and bookends.
  this.wood(.377,1.281,7.978,.123,2.473,3.218,0x7c5437);
  this.hit(.561,7.97,.746,3.282,2.628);this.contact(.532,7.976,.691,3.39,.76,.204);
  for(let j=0;j<5;j++)this.wood(.583,1.289,6.38+j*.801,.576,2.513,.046,birch);
  for(let j=0;j<=6;j++)this.wood(.587,.065+j*.411,7.975,.593,.044,3.27,slat);
  const palette=[0xa65442,0x274455,0x445e55,0xc19859,0xd6d2bc,0x783e37,0x365468,0x43434a];
  for(let k=0;k<4;k++){
   const z=6.783+.8*k;
   this.box(.885,.473,z,.06,.792,.757,k===2?0x375353:0xe9e3d5);
   this.box(.931,.603,z-.27,.048,.227,.027,slate);
   for(let j=0;j<4;j++){
    let y=.917+j*.411;
    if((k+j)%5===0){
     // Stack of flat files.
     for(let i=0;i<3;i++){
      this.box(.625,y+.042+.084*i,z,.427,.077,.58,palette[i+k]);
      this.box(.846,y+.042+.084*i,z,.017,.039,.289,0xf1eddc)
     }
    }else if(j===1&&k===1){
     this.box(.599,y+.143,z,.39,.275,.624,0xc6c6bc);
     this.box(.799,y+.143,z+.107,.019,.229,.311,0x173d46);
     for(let i=0;i<4;i++)this.box(.804,y+.125,z-.079-i*.046,.021,.073,.026,0x344849)
    }else{
     let q=z-.353;
     for(let i=0;i<15&&q<z+.276;i++){
      let w=.031+r.rand()*.064,h=.205+r.rand()*.144;
      this.box(.62,y+.5*h,q+w*.49,.309,h,w*.94,palette[Math.floor(r.rand()*palette.length)]);
      this.box(.777,y+.65*h,q+w*.49,.009,h*.269,w*.632,0xf0ebe0);
      if(i%2===1)this.box(.778,y+.092,q+w*.49,.011,.017,w*.811,0xe2c691);
      q+=w
     }
    }
   }
  }
  // White board with an original hand-drawn sine sweep and component study.
  const c=canvas(1280,600);
  c.fillStyle='#eff1ec';c.fillRect(0,0,1280,600);
  c.fillStyle='#304c63';c.font='bold 43px Arial';c.fillText('07    /    Wave Lab',65,83);
  c.fillStyle='#547473';c.font='italic 36px Georgia';c.fillText('x(t) = A cos (2π f t + φ)',68,163);
  c.lineWidth=3;c.strokeStyle='#84918b';c.strokeRect(72,204,646,302);
  for(let j=0;j<2;j++){
   c.beginPath();c.strokeStyle=j?'#dc7343':'#306978';c.lineWidth=4;
   for(let i=0;i<610;i++)c.lineTo(89+i,355+107*Math.sin(i*.024+j*1.57)*(.976-i*.00031)+r.rand()*3);
   c.stroke()
  }
  c.strokeStyle='#677879';c.lineWidth=2;c.beginPath();c.moveTo(78,355);c.lineTo(713,355);c.stroke();
  c.lineWidth=5;c.strokeStyle='#416982';c.beginPath();c.moveTo(840,316);c.lineTo(840,161);c.lineTo(1168,161);
  c.lineTo(1168,244);c.lineTo(1085,244);c.stroke();c.strokeRect(922,207,157,97);
  c.beginPath();c.moveTo(923,244);c.lineTo(818,244);c.lineTo(796,244);c.stroke();
  c.fillStyle='#396358';c.font='bold 37px Arial';c.fillText('Filter',954,267);c.fillText('V',826,373);
  for(let j=0;j<3;j++){
   c.save();c.translate(822+j*128,435);c.rotate((j-1)*.133);
   c.fillStyle=['#ffe580','#83d1b7','#eda390'][j];c.fillRect(0,0,97,103);
   c.fillStyle='#416067';for(let k=0;k<4;k++)c.fillRect(12,17+k*15,r.rand()*50+28,4);c.restore()
  }
  this.box(6.991,1.69,8.132,.082,1.39,2.933,0x7f8986);
  this.panel('E4 · whiteboard',c,6.947,1.69,8.132,2.864,1.319,-PI/2);
  this.box(6.922,.973,8.132,.171,.043,2.823,0x7d8382);
  for(let j=0;j<3;j++)this.box(6.881,1.009,7.53+.236*j,.031,.034,.161,palette[j]);
  // A compact acoustic board and original horizon print on the back wall.
  for(let j=0;j<13;j++)this.wood(4.772+j*.159,1.804,13.252,.134,2.689,.106,slat);
  this.wood(6.018,1.689,13.14,1.391,1.209,.081,0x593d33);
  const g=canvas(740,640);
  g.fillStyle='#eee5d3';g.fillRect(0,0,740,640);g.fillStyle='#e68351';g.beginPath();g.arc(266,222,128,0,tau);g.fill();
  for(let j=0;j<5;j++){
   g.fillStyle=['#b5c8bf','#789e9d','#49817d','#285362','#153c4a'][j];
   g.beginPath();g.moveTo(0,640);for(let i=0;i<=740;i+=10)g.lineTo(i,314+j*73+Math.sin(i*.009+j)*69+Math.sin(i*.025+j)*14);
   g.lineTo(740,640);g.fill()
  }
  this.panel('E4 · evening on the ridge',g,6.014,1.681,13.093,1.312,1.135,PI)
 }
 meeting(){
  // Low upholstered visitor sofa with a writing ledge. No NPC based
  // on an actual person is placed in the room.
  const r=this.r,cloth=0x3a6661;
  this.pad(.902,.297,11.394,.811,.297,2.011,0x254f49);
  this.pad(.542,.702,11.395,.229,.847,2.061,cloth);
  for(let i of [-1,1]){
   this.pad(.943,.441,11.392+i*.462,.695,.128,.867,0x46766a);
   this.pad(.891,.487,11.395+1.002*i,.838,.582,.167,cloth);
   for(let j of [-1,1])this.wood(.904+j*.281,.123,11.393+i*.819,.093,.24,.093,0x7a5238)
  }
  this.hit(.883,11.395,.954,2.176,1.041);
  this.contact(.933,11.397,.881,2.119,.67,.193);
  this.round(5.594,.728,10.835,.647,.07,0xc19b72);
  this.round(5.594,.384,10.835,.083,.652,0x465052);
  this.round(5.594,.063,10.835,.314,.083,0x414d52);
  this.hit(5.594,10.835,1.184,1.184,.794);
  this.contact(5.594,10.835,.753,.751,.52,.271);
  for(let j=0;j<4;j++){
   this.box(5.668+j*.018,.772+j*.012,10.837,.201,.012,.296,0xf3ecd1,.218+j*.165)
  }
  this.box(5.42,.783,10.879,.014,.021,.189,0x274048,.338);
  for(let [x,z]of[[5.165,11.787],[5.216,9.896]]){
   let a=z<11?1:-1;
   for(let k of [-1,1])for(let j of [-1,1])this.beam([x+k*.235,0,z+j*.245],[x+k*.157,.45,z+j*.165],.036,this.dark);
   this.pad(x,.452,z,.509,.081,.503,0xa8693c);
   this.pad(x,.679,z-a*.217,.497,.392,.076,0xae7446);
   this.hit(x,z,.529,.537,.906);this.contact(x,z,.579,.579)
  }
 }
 greenery(x,z,size){
  const r=this.r;
  this.round(x,size*.243,z,size*.264,size*.453,0xc4895c);
  this.round(x,size*.437,z,size*.286,size*.079,0xc48e63);
  this.round(x,size*.487,z,size*.245,size*.023,0x594934);
  this.hit(x,z,.536*size,.547*size,.677*size);
  this.contact(x,z,size*.423,size*.433,.591,.214);
  for(let j=0;j<7;j++){
   const a=j*2.394,dx=Math.cos(a),dz=Math.sin(a),h=size*(.891+.68*r.rand());
   const pos=(t,b)=>[x+t*.242*size*dx+b*dz,.479*size+t*(h-.479*size),z+t*.242*size*dz-b*dx];
   this.beam(pos(0,0),pos(1,0),.018,0x637536);
   for(let k=0;k<4;k++){
    const t=.32+.197*k,l=.151*size*(k%2?1:-1),p=pos(t,0),v=pos(t+.169,l);
    let q=new T.Vector3(...v).sub(new T.Vector3(...p));
    const a=new T.Quaternion().setFromUnitVectors(new V(0,1,0),q.clone().normalize());
    r.part('foliage',(p[0]+v[0])*.5,this.h+(p[1]+v[1])*.5,(p[2]+v[2])*.5,size*.075,q.length()*.682,size*.024,[0x395c3a,0x57834e,0x698c42][(k+j)%3],a)
   }
  }
 }

 contains(p){
  return p.x>.14&&p.x<7.147&&p.z>4.926&&p.z<13.45&&p.y>this.h&&p.y<this.h+3.6
 }
 openNow(){this.hold=2.93;this.swing=1;this.leaf.rotation.y=1.567}
 block(p){
  if(p.y<this.h||p.y>this.h+3.63||p.x<2.085||p.x>4.244||p.z>13.804||p.z<11.591)return false;
  const a=this.leaf.rotation.y,c=Math.cos(a),s=Math.sin(a),u=p.x-2.329,v=p.z-13.441,b=u*c-v*s;
  return Math.abs(u*s+v*c)<.227&&b>-.17&&b<1.829
 }
 seatView(){
  const s=Venues.seat;if(!s)return;
  yaw=s.facing+(Avatar.mode?s.preview:0);
  pitch=Avatar.mode?-.167:s.desk==='laptop'?-.342:-.155;
  Avatar.teleport=true
 }
 sit(type='desk'){
  const r=this.r,desk=type==='desk',sofa=type==='sofa';
  const x=desk?this.chairX:sofa?.984:5.166,z=desk?this.chairZ:sofa?11.679:11.779;
  Venues.sit(r.v(x,this.h+1.247,z),r.site.angle+(sofa?PI/2:0),!desk);
  Venues.seat.office=this;Venues.seat.preview=sofa?2.237:desk?1.184:1.483;
  if(desk)Venues.seat.desk='laptop';
  this.seatView();this.atDesk=desk;
  notice(matchMedia('(pointer:coarse)').matches?'已入座　·　点视角切换或起身':'已在 E4-07-06 入座　·　C 换视角，X 或移动起身')
 }
 action(p){
  if(Math.abs(p.y-this.h-1.71)>1.17)return null;
  const d=(x,z)=>Math.hypot(p.x-x,p.z-z);
  if(p.z>=13.018&&d(3.153,13.461)<3.877&&this.swing<.73)return {name:'开门 07-06',run:()=>{this.hold=4.51;notice('E4-07-06 · 欢迎进来')}};
  if(!this.contains(p))return null;
  if(d(5.871,5.68)<1.53||p.z<6.286&&p.x>1.354)return {name:this.shut?'拉开卷帘':'放下卷帘',run:()=>{this.shut=!this.shut}};
  if(d(1.09,11.446)<1.392)return {name:'坐沙发',run:()=>this.sit('sofa')};
  if(d(4.37,7.71)<1.286)return {name:this.lampOn?'关台灯':'开台灯',run:()=>{this.lampBar.visible=this.lampOn=!this.lampOn}};
  if(d(this.chairX,this.chairZ)<2.014&&p.z>7.551)return {name:'坐下办公',run:()=>this.sit()};
  if(d(5.349,10.882)<1.423&&p.x>4.128)return {name:'坐下休息',run:()=>this.sit('table')};
  return null
 }
 update(dt,p,inside){
  const nearby=Math.abs(p.y-this.h-1.62)<1.75&&Math.abs(p.x-3.183)<(this.swing>.16?1.972:1.303)&&
    p.z>(this.swing>.16?10.59:11.215)&&p.z<(this.swing>.16?16.305:15.667);
  this.hold=Math.max(0,this.hold-dt);
  const turn=nearby||this.hold>0;
  // Hold the leaf clear while returning from the hinge side.
  this.swing=Motor.blend(this.swing,turn?1:0,turn?8.68:4.694,dt);
  if(Math.abs(this.swing-(turn?1:0))<.00074)this.swing=turn?1:0;
  this.leaf.rotation.y=this.swing*1.567;
  this.shade=Motor.blend(this.shade,this.shut?1:0,3.537,dt);
  this.light.value.set(this.lampOn?1:0,this.shade);
  this.blind.scale.y=lerp(.069,.993,this.shade);
  this.rod.position.y=this.h+2.871-this.blind.scale.y*2.199;
  if(inside&&this.contains(p)){
   const t=Math.floor(performance.now()*.008);
   if(t!==this.tick){this.tick=t;this.drawMonitor(t*.236);this.computer.material.map.needsUpdate=true}
  }
  if(this.atDesk&&!Venues.seat){
   this.atDesk=false;
   if(inside&&walking){yaw=this.r.site.angle;pitch=-.104;Avatar.teleport=true}
  }
 }
}
