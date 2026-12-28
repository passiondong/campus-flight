'use strict';
// South gate tower pair centred on the mapped pavilions. The centre is a
// detached name wall. The road divides to either side of that wall.
const jiulongEntry=[-99.1,659.9,-.062];
function southPaving(c){
 c.save();c.translate(...jiulongEntry.slice(0,2));c.rotate(jiulongEntry[2]);
 c.fillStyle='#bab7af';
 c.beginPath();c.moveTo(-53,-12.4);c.lineTo(53,-12.4);c.lineTo(53,13);
 c.lineTo(24,32);c.lineTo(24,72);c.lineTo(-24,72);c.lineTo(-24,32);c.lineTo(-53,13);c.fill();
 c.fillStyle='#d6ccb9';c.fillRect(-49.53,-9.4,99.06,21.82);
 c.fillStyle='#c9c6bf';c.fillRect(-11,-7,22,34.11);
 for(let j=0;j<22;j++){c.fillStyle='#a59e96';c.fillRect(j-10.77,-3.4,.069,15.6)}
 c.fillStyle='#859953';
 c.beginPath();c.ellipse(0,-51,29.64,22.12,0,0,tau);c.fill();
 c.fillRect(-28.9,-134.15,57.8,83.15);
 for(let sign of [-1,1]){
  for(let j=0;j<3;j++){
   const x=sign*(24.6+.241*j),v=19.3+j*7.19;
   planted.push([-99.1+x*.99808+v*.06196,659.9-x*.06196+v*.99808,49+6*j,1,undefined,true])
  }
  for(let j=0;j<2;j++){
   const x=sign*(29.832+j*8.29),v=10.41;
   planted.push([-99.1+x*.99808+v*.06196,659.9-x*.06196+v*.99808,55+11*j,1,undefined,true])
  }
 }
 c.restore()
}
function southPavilion(s,side){
 const [x,z]=jiulongEntry;
 s.x=x;s.z=z;s.base=height(x,z);
 // The open approach is flanked by two narrow towers. The corner
 // pilasters are small courses of granite, with much larger face panels
 // carrying a stone badge above the blue-black booth glazing.
 const u=side*(side===1?23.247:26.278),beige=0xe6e4dc,edge=0xc6c3bb,trim=0x96948f,ink=0x273c40;
 const tower=setAxis(s,u,side>0?-.659:.36);tower.base=s.base;
 const frame=0x526778,pale=0xe9e7e0,shadow=0xb1b0ab;
 tower.block(0,0,5.682,7.907,-1.25,15.36,0,beige,trim);
 const slab=(y,w,d,h,c)=>tower.box(0,y,0,w,h,d,c);
 slab(.058,6.311,8.624,1.873,edge);
 slab(1.224,6.206,8.364,.531,0xdcdad2);
 for(const q of [-1,1]){
  // The ground-floor window returns around both sides.
  tower.box(0,2.581,q*3.963,4.572,2.23,.128,ink);
  for(let j=-3;j<=3;j++)tower.box(j*.724,2.586,q*4.071,.063,2.25,.103,frame);
  for(const h of [1.52,2.637,3.664])tower.box(0,h,q*4.052,4.451,.089,.102,frame);
  for(const j of [-2,-1,1,2])tower.box(.736*j-.104,2.093,q*4.095,.032,1.042,.044,0x809399);
  tower.box(0,1.401,q*4.113,4.685,.129,.262,pale);
  tower.box(q*2.851,2.473,0,.148,2.489,6.685,ink);
  for(let i=-4;i<=4;i++)tower.box(q*2.937,2.52,i*.799,.126,2.323,.081,frame);
  for(const h of [1.473,2.655,3.667])tower.box(q*2.955,h,0,.089,.106,6.642,frame);
  tower.box(q*2.871,3.91,.016,.207,.089,7.91,edge);
  for(let j=-2;j<=2;j++)tower.box(j*1.053,.557,4.327*q,.018,.861,.036,trim);
  for(let j=0;j<=8;j++){
   const y=3.731+j*1.271;
   tower.box(0,y,q*3.962,4.86,.017,.023,shadow);
   tower.box(2.851*q,y,0,.024,.017,6.4,shadow)
  }
  for(const k of [-1,1]){
   tower.box(q*2.539,7.41,k*3.846,.89,12.312,.613,beige);
   tower.box(q*2.482,8.525,k*3.538,1.127,9.672,1.103,0xdbd9d3);
   tower.box(q*2.509,11.813,k*3.843,1.164,.166,.829,edge);
   tower.box(q*2.502,11.903,k*3.81,1.208,.162,1.023,pale);
   for(let j=0;j<24;j++){
    const y=1.532+.438*j;
    tower.box(q*2.544,y,k*4.16,.888,.021,.02,shadow);
    tower.box(q*3.048,y,k*3.524,.023,.02,y>3.69?1.143:.193,shadow)
   }
  }
  for(const x of [-1.819,1.819]){
   tower.box(x,13.452,q*4.888,.207,.399,1.922,0x9b9892);
   tower.box(q*3.61,13.429,x,.376,.462,.201,0x9e9c95);
   tower.box(q*3.46,13.419,x,1.413,.368,.217,0xaaa69d)
  }
 }
 // Pale coping over a deep metal soffit, square lantern above.
 slab(13.612,8.894,11.57,.239,0x747371);
 slab(13.806,9.293,11.824,.271,0xc3c2bc);
 slab(13.979,9.461,11.882,.094,0xe4e2db);
 tower.belt(rectangle(0,0,9.446,11.867),rectangle(0,0,6.128,8.418),14.013,14.291,0xe1dfd9);
 slab(14.283,6.121,8.411,.078,0xa9aaa5);
 slab(15.122,5.866,8.17,1.753,0xe1dfd8);
 slab(16.017,5.94,8.249,.119,pale);
 for(const q of [-1,1]){
  for(let j=-2;j<=2;j++){
   tower.box(j*1.083,15.099,q*4.093,.023,1.726,.031,0xc6c5c1);
   tower.box(q*2.938,15.099,j*1.47,.027,1.726,.025,0xc6c5c1)
  }
  for(let j=-5;j<=5;j++){
   tower.box(j*.823,13.794,q*5.922,.024,.279,.025,trim);
   brace(tower,[j*.823,14.035,q*5.926],[j*.538,14.303,q*4.23],.013,0xb9b9b3,4)
  }
 }
 // One texture instance for the two faces of this tower. Its drawing
 // shares the inverted triangle and auditorium with the ground roundel.
 const inkMap=texture(SEUWays.crest(false,true));inkMap.anisotropy=8;
 const badge=new T.MeshLambertMaterial({map:inkMap,alphaTest:.41});
 for(const sign of [-1,1]){
  const h=11.784,z=sign*4.074;
  const m=mesh(new T.PlaneGeometry(1.766,1.766),badge,false,false);
  m.position.set(...tower.v(0,h,z));m.rotation.y=-tower.angle+(sign<0?PI:0);
  for(let i=0;i<48;i++){
   const pt=(j,d)=>tower.v(.851*Math.cos(tau*j/48),h+.851*Math.sin(tau*j/48),sign*d);
   tower.tops.quad(pt(i,3.946),pt(i+1,3.946),pt(i+1,4.071),pt(i,4.071),0xb4b2a9)
  }
 }
 // Small recessed guard rooms, shallow canopies on the lane side.
 const breadth=side>0?17.741:18.964,v=side>0?1.821:2.324;
 const arm=setAxis(s,u+side*(3.011+breadth*.5),v);arm.base=s.base;
 arm.block(0,0,breadth,5.484,-.97,4.869,0,0xdedcd5,edge);
 arm.box(0,4.143,0,breadth+.489,.843,5.981,beige);
 arm.box(0,4.591,0,breadth+.623,.126,6.159,edge);
 arm.box(0,3.647,0,breadth+.281,.209,5.802,shadow);
 for(const q of [-1,1]){
  const z=q*2.783;
  arm.box(-side*(breadth/2-1.36),2.256,z,2.708,2.603,.136,ink);
  for(let k=0;k<=3;k++)arm.box(-side*(breadth/2-.157-k*.8),2.267,z+q*.111,.081,2.636,.103,frame);
  arm.box(-side*(breadth/2-1.36),2.536,z+q*.11,2.781,.099,.08,frame);
  const wall=setAxis(arm,side*1.421,z);
  for(let j=-3;j<=3;j++){
   wall.box(j*1.976,2.618,0,1.807,.847,.12,0x364952);
   wall.box(j*1.976,2.148,q*.077,1.923,.113,.16,edge);
   wall.box(j*1.976,2.618,q*.083,.054,.852,.052,frame)
  }
  for(let j=0;j<9;j++)wall.box(0,.218+j*.226,0,breadth-2.88,.022,.025,0xb2b3b0)
 }
 tower.box(-side*3.486,4.157,.121,1.452,.816,6.143,beige);
 tower.box(-side*3.568,3.626,.121,1.647,.21,6.453,edge);
 tower.box(-side*3.626,3.475,.121,1.774,.095,6.685,0x989691);
 for(let j=0;j<3;j++){
  tower.box(-side*(3.337+j*.294),-.174-j*.094,.178,1.031,.962,4.531,0xd8d8d0)
 }
 const tip=side*10.06;
 s.box(tip,2.818,2.88,2.362,6.575,2.554,0xdadad2);
 s.box(tip,5.186,2.88,2.371,.126,2.596,0x8d8b86);
 s.box(tip,5.736,2.889,2.413,.991,2.676,0xe3e1db);
 for(let j=0;j<18;j++)s.box(tip,.267+j*.267,4.161,2.358,.018,.028,0xacaeac);
 s.box(tip,4.356,4.182,.159,1.557,.058,0x918f8d);
 for(let j of [-1,1])s.box(tip+j*.662,4.356,4.23,1.134,1.566,.142,0xdcdad3);
 // Concertina gates in their open position, with the wheels level
 // with the lower edge of the separate name wall.
 const span=side>0?1.031:1.41,m=span/8;
 const head=u-side*(3.971+span);
 const lo=height(...s.pt(head,3.681))-s.base;
 for(let j=0;j<=8;j++){
  const v=head+side*m*j;
  s.post(v,lo+.924,3.681,.035,1.791,0x283236);
  if(j%2===0)s.box(v,lo+.141,3.673,.116,.19,.114,0x333736);
  if(j<8)for(let y of [lo+.214,lo+.76,lo+1.297]){
   brace(s,[v,y,3.699],[v+side*m,y+.535,3.699],.023,0x4b545a,4);
   brace(s,[v,y+.535,3.773],[v+side*m,y,3.773],.023,0x4b545a,4)
  }
 }
 s.box(head,lo+.957,3.705,.198,1.897,.366,0x333c41);
 s.box(head,lo+1.498,3.924,.159,.579,.077,0xb4b6b6);
 if(side>0)return;
 s.box(0,1.817,2.82,18.28,2.987,1.26,0xd3d0c7);
 s.box(0,.339,2.82,18.28,.121,1.26,0x797a78);
 s.box(0,3.329,2.82,18.323,.123,1.477,0xdeddd4);
 for(let j=-5;j<=5;j++){
  const v=j*1.592,y=height(...s.pt(v,2.82))-s.base;
  s.box(v,(y+.294)*.5,2.82,.284,.396-y,.971,0x888681);
  s.box(v,.212,3.269,.123,.086,.244,0x676a68)
 }
 for(let j=0;j<11;j++)s.box(0,.373+j*.27,3.461,17.96,.018,.032,0xa7a49e);
 s.box(0,1.808,3.367,13.317,2.987,.51,0xe1e0db);
 for(let k=-4;k<=4;k++)s.box(k*1.483,1.805,3.627,.014,2.915,.012,0xc6c5c0);
 for(let i=0;i<4;i++)s.sign('东南大学'[i],-4.515+i*3.01,2.184,3.685,1.398,1.645,'#c49d4a');
 s.sign('S O U T H E A S T    U N I V E R S I T Y',0,.809,3.685,7.764,.694,'#b69455');
 s.sign('SOUTHEAST UNIVERSITY',0,1.952,2.15,13.66,1.16,'#9f7838',PI)
}
