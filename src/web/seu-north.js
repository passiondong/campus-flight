'use strict';
// The north quadrangle. Cross-check SEU's 2025 plan (L, N and the
// utilities), the hospital view from the Public Health guide, the Tao
// Yuan site views and the 2025 Lan Yuan completion aerial. Keep the
// mapped footprints. Heights, the health station outline and hidden
// elevations are estimated. No rooms or equipment inside these blocks.
const NorthCampus=(()=>{
 const reg='https://jbjsc.seu.edu.cn/2025/0630/c44712a534647/page.htm';
 const info='https://radio.seu.edu.cn/2019/0130/c1589a262700/page.htm';
 const tao='https://jbjsc.seu.edu.cn/2019/0412/c21230a269520/page.htm';
 const clinic='https://www.sohu.com/a/166386591_769909';
 const plan=[
  [300030323,'service',-.1078,8.396,2,info,'信息电子楼施工航拍 · 白色低楼和中庭，开间推定'],
  [300020036,'office',-.1523,11.944,3,tao,'桃园施工照与兰园竣工照 · 三层院落，细节推定'],
  [300020038,'residence',-.091,21.734,6,tao,'东南大学基建处 · 青教公寓南立面和蓝色坡顶，尺寸推定'],
  [300030315,'utility',-.0775,11.384,2,reg,'北区配套楼 · 屋顶和体量按航拍估算'],
  [300030314,'annex',-.0641,4.086,1,info,'北侧辅房 · 外形按早期施工照片估算'],
  [300030326,'stores',-.0631,7.621,2,info,'北侧辅房 · 体量按早期施工照片估算'],
  [300030316,'shed',-.121,5.141,1,reg,'北侧低层辅房 · 轮廓沿用地图，外观估算'],
  [300030304,'yard',-.071,5.274,1,reg,'北侧杂院 · 轮廓沿用地图，屋顶按航拍估算'],
  ['seu-clinic','health',-.154,13.962,3,clinic,'公卫学院实景和总图 L · 校医院位置、层高、连廊和屋面推定']
 ];
 const med=[349.38,-633.8,-.154],id='seu-clinic';
 const footprint=[[-29.7,-7.93],[-12.21,-7.93],[-12.21,-12.89],[14.58,-12.89],[14.58,-27.75],
  [27.7,-27.75],[27.7,27.75],[14.58,27.75],[14.58,11.51],[-29.7,11.51]];
 const point=(x,z)=>[med[0]+Math.cos(med[2])*x-Math.sin(med[2])*z,med[1]+Math.sin(med[2])*x+Math.cos(med[2])*z];
 function prepare(d){
  if(d.k!=='seu'||d.b.some(b=>b.id===id))return;
  const outline=footprint.map(p=>point(...p));
  const a=Math.abs(outline.reduce((v,[x,z],i)=>{
   const [u,w]=outline[(i+1)%outline.length];return v+x*w-z*u
  },0))*.5;
  d.b.push({id,n:'九龙湖校医院',zh:'东南大学医院 · 九龙湖医疗点',alias:'校医院 九龙湖医院 卫生所 校医务室',
   x:med[0],z:med[1],p:[outline],a:Math.round(a),i:1,roof:'',k:'edu',s:0});
  for(const [key,north,a,h,l,sourceUrl,sourceLabel] of plan){
   const b=d.b.find(q=>q.id===key);if(!b)continue;
   Object.assign(b,{north,northAngle:a,h,l,s:0,sourceUrl,sourceLabel});
   if(north==='office')b.alias='保卫楼 保卫处办公楼';
   if(north==='residence')b.alias='青教公寓 青年教师公寓'
  }
  // Leave the existing access road and parking rows intact. Four old
  // planting points fell on paving or against the new end wall.
  for(const t of d.trees){
   if(t[0]===641&&t[1]===-665){t[0]=643.97;t[1]=-660.7}
   if(t[0]===357&&t[1]===-663){t[0]=352.59;t[1]=-666.5}
   if(t[0]===316&&t[1]===-635){t[0]=310.282;t[1]=-636.67}
   if(t[0]===315&&t[1]===-628){t[0]=307.361;t[1]=-624.49}
  }
 }
 const wall=0xe5e5dd,stone=0xb9b7ac,gray=0x747d81,floor=0xadafa9,glaze=0x456070,metal=0x3f484c,base=0x565b5c;
 const frame=0x9da6aa,slate=0x486878,white=0xf2f1e9;
 const trim=(s,x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 function panes(s,x,y,z,w,h,part=2,tone=glaze,rim=frame){
  const quad=(u,v,t,a,b,c)=>elevationPanel(s,u,v,z+t,a,b,c);
  quad(x,y,.014,w+.126,h+.137,rim);
  quad(x,y+.046,.04,w,h,tone);
  quad(x,y+h*.78,.058,w,.057,rim);
  for(let j=1;j<part;j++)quad(x-w*.5+w*j/part,y,.061,.063,h,rim);
  trim(s,x,y-.029,z+.081,w+.267,.116,.254,0xc3c3bb)
 }
 function grid(s,x,z,span,n,levels,start,dy,W,h,shade){
  const dx=span/n;
  for(let j=0;j<n;j++){
   const X=x-span*.5+(j+.5)*dx;
   for(let l=0;l<levels;l++){
    panes(s,X,start+l*dy,z,W,h,2,(l+j*3)%5===0?0x5b7885:glaze,shade)
   }
  }
 }
 function surround(s,x,z,w,d,y,c){
  for(let q of [-1,1]){
   trim(s,x,y,z+q*(d-.142)/2,w,.279,.187,c);
   trim(s,x+q*(w-.142)/2,y,z,.19,.279,d,c)
  }
 }
 // West of the gate. In the 2019 construction photo the sky shows
 // through each end of the pergola and a tree is visible in the court.
 function service(s){
  const eave=7.793,H=7.121;
  for(const q of [-1,1]){
   const t=setAxis(s,0,0,q===1?0:PI),w=42.631,x=q===1?-.481:-.14;
   t.block(x,14.015,w,9.886,-1.44,H+1.44,0,wall,floor);
   t.box(x,.142,18.942,w,.527,.169,0x9d9792);
   trim(t,x,3.481,18.971,w,.073,.084,0xc5c3ba);
   t.box(x,7.164,14.132,w+.393,.249,10.195,0xb6b2a6);
   trim(t,x,7.298,14.005,w-.12,.059,8.865,0x9b9586);
   trim(t,x,7.251,19.059,w+.518,.423,.342,white);
   for(let j=0;j<11;j++){
    const k=(j-5)*3.833+x;
    if(q===-1||j!==4&&j!==5)panes(t,k,.883,18.97,1.514,1.645,2,glaze,gray);
    panes(t,k,4.362,18.97,1.537,1.622,2,j%4===0?0x6a8793:glaze,gray);
    if(j%3===1)trim(t,k-1.137,4.914,19.195,.526,.656,.408,0xc5c7bf);
   }
   trim(t,x,eave-1.011,18.984,w,.155,.166,0xc6c6bc);
   const back=setAxis(t,0,0,PI);
   grid(back,0,-9.06,24.04,7,2,.884,3.501,1.571,1.655,gray);
   const u=setAxis(t,0,0,-PI/2);
   u.block(0,19.084,20.311,13.19,-1.517,8.571,0,wall,floor);
   u.block(0,12.839,18.217,1.091,-1.11,8.27,0,wall,floor);
   u.box(0,.096,25.676,20.345,.508,.179,stone);
   grid(u,0,25.687,19.967,5,2,.954,3.473,1.656,1.61,gray);
   grid(setAxis(u,0,0,PI),0,-12.284,17.82,5,2,.92,3.57,1.689,1.654,gray);
   trim(u,0,H+.24,20.453,20.499,.624,.401,0xd2d2cb);
   u.box(0,H+.181,25.637,20.638,.581,.373,white);
   for(let j=-4;j<=4;j++)u.box(j*2.317,eave-.296,23.383,.196,.294,5.124,0x66544a);
   u.box(0,eave-.35,21.16,20.264,.273,.213,0x705848);
   for(let j=-6;j<=6;j++)trim(t,j*3.417,eave-.139,14.028,.285,.322,9.82,0x6b5a4e);
   t.box(0,eave-.157,18.781,42.915,.27,.285,0x74665a)
  }
  // Planted central well. The dark frame stands above the parapet.
  for(let q of [-1,1]){
   trim(s,0,7.649,q*9.21,25.721,1.162,.367,white);
   trim(s,q*12.528,7.66,0,.385,1.184,18.845,white)
  }
  surround(s,0,0,25.44,18.76,8.25,gray);
  s.box(-2.329,1.48,19.121,5.419,3.163,.477,stone);
  panes(s,-2.329,.123,19.383,4.811,2.927,4,0x365462,0x9a9383);
  s.box(-2.329,3.297,20.365,6.702,.212,3.499,0x78888b);
  for(let dx of [-2.952,2.952])s.box(-2.329+dx,1.444,21.742,.247,3.666,.281,0x787875);
  s.stairs(-2.329,19.802,6.439,.371,2,.378,.5);
  for(const [x,z]of [[-7.181,4.11],[7.119,-4.89]])SlopeGarden.bed(s,x-2.32,z,x+2.32,z,3.029,.816,2,.584)
 }
 // A low, sunken courtyard. The north and south bars project beyond
 // the narrower east and west ends in the 2019 and 2025 Tao aerials.
 function office(s){
  const h=10.929,dy=3.567;
  for(let q of [1,-1]){
   const t=setAxis(s,0,0,q===1?0:PI),W=q===1?29.662:28.57,x=q===1?-.76:-.42;
   const Z=14.525,porch=q===1;
   t.block(x,10.395,W,7.587,-1.287,h+1.287,0,wall,0x948e81);
   t.box(x,.24,14.193,W,.745,.16,base);
   grid(t,x,14.202,W-1.152,8,3,.776,dy,2.422,2.249,metal);
   for(let j=0;j<=5;j++){
    const u=x+(j-2.5)*(W-.679)/5;
    t.box(u,h/2,Z+.238,.521,h+.118,1.534,white)
   }
   for(let j=0;j<4;j++){
    const y=dy*j+.113;
    t.box(x,y,14.604,W+.284,j===0?.265:.454,1.407,white);
    if(j>0)trim(t,x,y-.257,Z+.111,W+.073,.083,1.196,stone);
    if(j===3)continue;
    for(let k=0;k<5;k++){
     const u=x+(k-2)*(W-.679)/5;
     if(porch&&j===0&&k===2)continue;
     trim(t,u,y+.693,Z+.59,5.433,.794,.163,0x929a99);
     trim(t,u,y+1.125,Z+.6,5.524,.087,.172,0xd2d6ce);
     for(const dx of [-1.91,-1.007,.006,1.013,1.909])trim(t,u+dx,y+.711,Z+.691,.047,.876,.067,gray)
    }
   }
   t.box(x,h+.266,10.93,W+.637,.476,8.571,white);
   trim(t,x,h+.545,10.93,W+.731,.134,8.624,0x7f7767);
   const r=setAxis(t,0,0,PI);
   grid(r,0,-6.587,21.067,6,3,.797,dy,2.292,2.113,metal);
   for(const j of [1,2,3])trim(r,0,j*dy,-6.323,21.861,.295,.642,white);
   const end=setAxis(t,0,0,-PI/2);
   end.block(.48,16.065,16.143,11.184,-1.339,h+1.339,0,wall,0x9b9689);
   grid(end,.48,21.67,15.03,4,3,.791,dy,2.498,2.23,metal);
   grid(setAxis(end,0,0,PI),0,-10.451,11.03,4,3,.797,dy,1.613,2.103,gray);
   for(let j of [-1,1]){
    const side=setAxis(end,0,0,j===1?0:PI);
    side.box(j*.48+j*7.026,h*.45,j*21.757,1.619,h+.631,.336,white)
   }
   end.box(.48,h+.26,16.13,16.679,.609,11.824,0x928876);
   trim(end,.48,h+.581,16.13,16.908,.126,11.891,0x747571);
   for(let j=0;j<4;j++)solarRoof(end,.68,12.462+j*2.368,h+.886,12.218,1.927,10,2);
   for(let j=0;j<3;j++)solarRoof(t,x,8.332+j*2.21,h+.91,W-3.646,1.836,19,2)
  }
  s.box(-.726,1.552,14.39,5.048,3.093,.496,white);
  panes(s,-.726,.173,14.687,4.76,2.931,4,0x39545c,metal);
  s.box(-.726,3.384,16.367,7.49,.413,4.413,white);
  for(let u of [-3.233,3.233])s.box(u-.726,1.48,18.107,.445,3.75,.445,white);
  s.stairs(-.726,15.671,6.102,.321,2,.407,1.223);
  trim(s,1.683,1.916,14.812,.331,2.281,.097,0xabab96);
  for(let q of [-1,1])SlopeGarden.bed(s,q*6.323,-3.45,q*6.323,3.45,1.553,.665,1,.381)
 }
 // School hospital in the Public Health guide: three-storey west
 // glazing recessed behind a single round column, white double-height
 // piers, a recessed top floor and a two-level grey transverse wing.
 function health(s){
  const high=12.379,cream=0xe8e3d6,low=0x565954,pillar=0xcfcfc1;
  s.block(-7.23,-.447,44.935,15.835,-1.524,high+1.514,0,cream,floor);
  s.block(.91,-9.795,26.251,6.234,-1.464,high+1.39,0,0xdddace,floor);
  s.block(.11,8.246,29.55,2.613,-1.475,high+1.438,0,wall,stone);
  s.box(-.042,.411,9.563,29.831,1.317,.164,low);
  const wing=setAxis(s,0,0,-PI/2);
  grid(setAxis(s,0,0,PI),0,12.921,24.413,7,3,.926,3.824,2.195,2.328,gray);
  grid(setAxis(s,0,0,PI),19.698,8.384,17.761,4,3,.984,3.792,2.412,2.318,gray);
  // Six paired recesses in front of the white wall and metal sill guards.
  for(let j=0;j<6;j++){
   const X=-11.41+j*4.648;
   for(let n=0;n<3;n++){
    const y=.382+n*3.823;
    const c=n===2?0x537280:0x3b5661;
    panes(s,X,y+.393,9.57,3.613,2.703,4,c,metal);
    for(const u of [-1.515,-.772,0,.772,1.515])trim(s,X+u,y+1.009,10.537,.049,1.124,.056,gray);
    for(let k=0;k<6;k++)trim(s,X,y+.601+k*.17,10.55,3.661,.047,.053,k===5?white:frame);
    if(!n)trim(s,X,.631,10.393,3.911,.82,.65,low)
   }
   if(j!==5){
    s.box(X+2.314,4.218,10.039,1.048,8.413,1.123,cream);
    s.box(X+2.314,.369,10.052,1.104,1.412,1.161,low);
    trim(s,X+2.317,10.001,9.939,.233,4.162,.707,pillar)
   }
  }
  for(let i=1;i<3;i++)s.box(.08,.461+i*3.826,10.088,30.061,.94,1.296,cream);
  s.box(-15.061,5.956,9.755,2.333,12.115,2.232,0xd7d3c7);
  s.box(-15.044,.38,9.762,2.411,1.416,2.319,low);
  // Mitered glass corner, entry slot and the reveal under the flat fascia.
  s.box(-23.462,5.768,7.546,12.649,11.807,.425,metal);
  const a=setAxis(s,0,0,PI/2);
  for(let q of [s,a]){
   const end=q===s?-23.474:-.074,z=q===s?7.795:29.744,span=q===s?12.195:14.886;
   trim(q,end,5.819,z,span,11.768,.12,metal);
   for(let j=0;j<7;j++){
    const u=end+(j-3)*span/7;
    for(let k=0;k<8;k++){
     if(q===s&&j>1&&j<5&&k<2)continue;
     elevationPanel(q,u,.389+k*1.369,z+.095,span/7-.083,1.275,
      [0x294044,0x3c5051,0x425759,0x597373,0x5b7881,0x658186,0x769298,0x73949c][k])
    }
    trim(q,u-span/14,5.445,z+.161,.089,11.215,.35,0x3b4848)
   }
  }
  s.box(-23.481,1.821,7.986,5.467,3.372,.27,0x394f53);
  panes(s,-23.481,.409,8.145,5.169,2.924,4,0x2f494f,0x555c59);
  s.box(-23.489,3.491,8.521,5.72,.185,1.064,0x8b918c);
  s.box(-23.259,11.917,9.909,17.348,.532,5.727,0xbcb8ab);
  for(let x of [-30.324,-16.616])s.post(x,5.937,11.258,.368,12.57,0xb5b7ab);
  s.stairs(-23.434,8.914,11.66,.484,3,.526,.916);
  s.box(-7.491,12.671,2.098,48.285,1.267,21.252,cream);
  s.box(-7.49,13.321,2.105,48.389,.169,21.311,0x7a7669);
  trim(s,-7.5,12.033,12.689,48.026,.127,.248,stone);
  surround(s,-7.505,2.097,48.138,21.071,13.498,0x777976);
  for(let j=0;j<5;j++)solarRoof(s,-6.933,-5.521+j*3.867,13.691,43.33,3.281,26,3);
  for(let j=0;j<2;j++)solarRoof(s,1.283,-11.252+j*2.112,12.581,23.538,1.672,16,2);
  // Two-storey wing and the open bays stretching towards the south court.
  const blu=0x949a98;
  for(let x of [-10.133,1.622])SlopeGarden.bed(s,x-4.155,12.89,x+4.155,12.89,1.49,.685,2,.633);
  wing.block(0,21.14,55.51,13.114,-1.47,9.319,0,blu,gray);
  grid(wing,0,27.721,53.991,13,2,.941,3.775,3.173,2.078,metal);
  const out=setAxis(wing,0,0,PI);
  for(let q of [-1,1]){
   const end=setAxis(s,0,0,q===1?0:PI);
   grid(end,q*21.138,27.765,12.123,3,2,.867,3.847,3.129,2.158,gray);
   grid(out,q<0?-18.28:18.72,-14.559,q<0?15.386:17.214,4,2,.852,3.861,3.509,2.271,metal);
   end.box(q*21.138,.451,27.721,13.021,1.334,.197,0x5a5e58);
   trim(wing,q*27.57,7.61,21.101,.31,.41,13.567,blu)
  }
  wing.box(0,7.855,21.149,55.707,.693,13.481,blu);
  for(let j=0;j<3;j++)solarRoof(wing,0,16.898+j*4.092,8.352,52.169,3.511,29,3);
  for(let q of [-1,1]){
   s.box(18+q*1.883,4.118,44.981,.235,.551,35.021,blu);
   s.box(18+q*1.883,4.849,44.981,.177,1.189,34.902,0x979d98);
   s.box(18+q*1.883,7.738,44.981,.267,.464,35.021,blu);
   for(let i=0;i<=5;i++)s.box(18+q*1.883,3.711,27.789+i*6.837,.36,8.009,.372,blu)
  }
  s.box(18,3.939,44.917,4.122,.321,35.012,0x8c9594);
  s.box(18,7.913,44.917,4.199,.238,35.031,floor)
 }
 // The old narrow blue roof east of Lan Yuan is still visible in the
 // 2025 view. Five short hip returns alternate with recessed balconies.
 function residence(s){
  const H=18.663,dy=3.084,blue=0x336176,shade=0x2d5368,roof=0x3e6b7e;
  s.block(0,-.883,74.694,14.624,-1.66,H+1.66,0,wall,stone);
  const back=setAxis(s,0,0,PI);
  grid(back,0,8.204,72.448,23,6,.888,dy,1.783,1.506,frame);
  for(let q of [1,-1]){
   const end=setAxis(s,0,0,-q*PI/2);
   grid(end,1.69*q,37.361,1.735,1,6,.843,dy,.982,1.997,gray);
   for(let k=0;k<=6;k++)trim(end,.884*q,.104+dy*k,37.414,14.703,.076,.132,0xc9c7bf);
   trim(end,1.69*q,H-.097,37.409,1.426,1.192,.172,white)
  }
  for(let j=-2;j<=2;j++){
   const x=j*14.801;
   s.box(x,H/2-.193,7.28,13.743,H+.371,2.019,wall);
   for(let q of [-1,1]){
    s.box(x+q*6.969,H/2-.19,7.834,.441,H+.521,2.703,white);
    trim(s,x+q*2.946,H/2,8.381,.677,H,.887,white);
    for(let k=0;k<6;k++){
     const y=k*dy;
     panes(s,x+q*4.724,y+.655,8.308,2.327,1.901,3,(k+j)%3?0x56707a:0x6d8491,metal);
     panes(s,x+q*1.361,y+.203,8.315,2.317,2.364,3,0x364b54,gray);
     trim(s,x+q*4.681,y+2.718,8.55,2.848,.166,.554,white);
     trim(s,x+q*4.668,y+.626,8.479,2.714,.143,.407,stone);
     if((j+7*k+q+16)%5!==0)trim(s,x+q*6.335,y+1.197,8.564,.661,.581,.521,0xb9bbb5)
    }
   }
   for(let k=0;k<6;k++){
    const y=k*dy;
    trim(s,x,y+.481,9.491,5.55,.727,.211,0xbfc1bb);
    trim(s,x,y+.904,9.506,5.702,.134,.266,0xd5d8d2);
    s.box(x,y+.073,8.909,5.795,.218,1.647,white);
    for(let q of [-1,1])trim(s,x+q*2.831,y+1.583,9.087,.199,3.066,1.278,white);
    for(let u of [-1.381,0,1.381])trim(s,x+u,y+.537,9.614,.105,.943,.081,gray);
    trim(s,x,y+1.793,8.876,.195,2.983,1.066,white);
    if(k>0)trim(s,x,y,8.382,13.769,.078,.139,0xc0c0b9)
   }
   // The smaller roofs cover pairs of balconies and meet the long ridge.
   const low=rectangle(x,7.11,7.433,6.656),peak=rectangle(x,4.815,.216,4.459);
   s.box(x,H+.038,7.139,7.539,.386,6.793,white);
   s.belt(low,peak,H+.231,H+1.936,roof);
   trim(s,x,H+1.966,4.806,.248,.184,4.516,slate)
  }
  s.box(0,H+.072,0,75.817,.421,17.277,white);
  s.box(0,H+.338,0,75.585,.151,17.213,stone);
  const e=rectangle(0,0,75.453,17.169),r=rectangle(0,0,65.845,.268);
  s.belt(e,r,H+.42,21.599,blue);
  trim(s,0,21.609,0,66.192,.25,.414,shade);
  for(const q of [-1,1]){
   trim(s,0,H+.451,q*8.561,75.576,.149,.216,slate);
   for(let k=-4;k<=4;k++){
    const x=k*7.471;
    s.tops.quad(s.v(x-.042,H+.443,q*8.584),s.v(x+.042,H+.443,q*8.584),
     s.v(x+.042,21.628,q*.116),s.v(x-.042,21.628,q*.116),roof,1,1,s.i);
    if(q===-1&&k%2===0)trim(s,x,H+1.634,-5.462,.288,.97,.297,0xcbd1d1)
   }
  }
  // An unobtrusive north-side access facing the mapped path.
  for(let i of [-2,0,2]){
   const x=i*14.801;
   back.box(x,1.397,8.393,3.307,3.12,.597,white);
   panes(back,x,.148,8.712,2.612,2.737,3,glaze,metal);
   back.box(x,3.162,9.139,4.339,.197,2.326,white)
  }
 }
 // Stepped white utility shell visible beyond the bus yard. Keep a low
 // skyline on either side, without adding inferred interior detail.
 function utility(s){
  const blue=0x667583;
  s.block(-2.638,-.645,31.555,28.936,-1.234,10.147,0,0xd7d5c9,floor);
  s.block(16.675,3.783,7.18,20.064,-1.216,9.883,0,wall,gray);
  s.block(.107,-1.134,31.265,18.761,8.856,2.463,0,0xc6c4b9,0x9c9d92);
  trim(s,.107,11.352,-1.134,31.534,.146,19.032,stone);
  for(const q of [-1,1]){
   const t=setAxis(s,0,0,q===1?0:PI);
   const w=q===1?38.791:31.576,z=q===1?13.872:15.223,x=q===1?.89:2.638;
   trim(t,x,8.866,z-.142,w+.267,.459,.593,white);
   trim(t,x,1.462,z-.144,w,3.376,.279,stone);
   for(let j=0;j<6;j++){
    const u=x+w*((j+.5)/6-.5);
    trim(t,u,4.479,z+.051,4.418,1.379,.283,blue);
    for(let k=0;k<6;k++)trim(t,u,3.924+k*.224,z+.216,4.541,.086,.146,frame)
   }
   for(let j=-4;j<=4;j++)trim(t,x+j*(w-1.27)/8,4.391,z+.16,.356,8.759,.496,wall);
   const v=setAxis(t,0,0,-PI/2);
   v.box(-.131,3.84,q>0?20.271:18.473,q>0?11.787:20.743,3.097,.381,blue);
   for(let k=0;k<12;k++)trim(v,-.131,2.573+k*.248,q>0?20.508:18.724,q>0?11.84:20.82,.094,.156,stone)
  }
  surround(s,.107,-1.134,31.338,18.931,11.402,white)
 }
 function annex(s){
  const type=s.b.north;
  if(type==='yard'){
   // A paved inner yard between the open-sided service ranges.
   for(let q of [-1,1]){
    s.block(q*15.159,0,5.829,24.217,-1.214,5.913,0,0xc7c5b9,0x89909a);
    trim(s,q*15.131,4.742,0,6.356,.337,24.651,0x939fa1);
    if(q===-1)continue;
    s.block(0,-8.933,24.918,6.294,-.932,5.912,0,pearl,gray);
    grid(s,0,-5.762,22.017,7,1,1.133,3.77,1.657,1.632,metal)
   }
   return
  }
  const [w,d,l,tone]=type==='annex'?[21.83,9.533,1,0xa3aeb0]:type==='stores'?[16.23,22.917,2,0x677f90]:[10.72,23.795,1,0x899596];
  const H=s.b.h-.486;
  s.block(0,0,w,d,-1.514,H+1.514,0,0xe3e3db,tone);
  for(let i=0;i<4;i++){
   const t=setAxis(s,0,0,i*PI/2),span=i%2?d:w,depth=(i%2?w:d)/2;
   grid(t,0,depth+.035,span-.96,Math.ceil(span/3.701),l,.761,H/l,1.823,1.764,gray);
   trim(t,0,H-.057,depth,span+.386,.322,.565,frame)
  }
  s.box(0,H+.204,0,w+.561,.394,d+.537,tone);
  for(let x=.808-w/2;x<w/2;x+=1.272)trim(s,x,H+.429,0,.072,.056,d+.487,0xb2b8b4)
 }
 function paving(k){
  const find=tag=>{const b=D.b.find(b=>b.north===tag);return k.site(b.x,b.z,b.northAngle)};
  const slab=(g,x,z,w,d,y=.075,c=0xc7c4b9)=>{
   k.ink(g,x,z,w,d,'#bcbcb3',.18);k.pavement(g,x,z,w,d,c,y,3.03)
  };
  const a=find('service'),b=find('office'),r=find('residence'),s=k.site(...med);
  slab(a,-2.46,21.611,34.246,6.451);
  slab(a,-32.436,12.744,29.84,5.491,.043);
  slab(a,-19.974,17.539,7.41,6.324,.052);
  slab(a,-32.416,-7.827,4.659,37.251,.057);
  slab(a,-46.947,-10.473,25.882,5.681,.049);
  slab(a,-46.771,-35.281,13.198,4.306,.057);
  slab(a,-2.418,29.056,8.147,9.218,.058,0xaaa99f);
  for(let q of [-1,1]){
   slab(a,q*11.046,0,2.931,18.791,.064);
   slab(a,0,q*7.742,20.57,2.788,.049);
   k.lamp(a,q*7.601,25.753,3.779);
   slab(b,0,q*5.607,21.782,2.283,.069);
   slab(b,q*9.268,0,2.581,9.312,.082)
  }
  slab(b,-1.382,17.726,32.716,7.343);
  slab(b,-.766,23.624,7.507,5.456,.092);
  slab(b,-23.387,9.876,6.31,22.028,.051);
  slab(b,-19.678,17.618,7.666,5.855,.046);
  slab(b,1.763,-17.931,31.908,7.262,.061);
  slab(b,16.889,-16.568,4.166,10.829,.048);
  slab(r,0,11.875,79.846,4.524,.059);
  slab(r,0,-10.842,79.533,5.184);
  slab(r,39.888,.582,4.25,26.521,.054);
  slab(r,39.927,14.236,4.162,2.877,.083);
  slab(r,-39.753,.56,4.087,26.441,.061);
  slab(r,-50.707,-10.751,17.962,3.62,.062);
  // Only the forecourt closest to the hospital, leaving the existing
  // circulation aisle and mapped parking spaces to the west.
  slab(s,-10.352,16.964,49.283,14.222,.076);
  slab(s,-8.703,29.78,46.312,11.449,.078,0xabaea6);
  slab(s,-31.785,7.192,5.937,10.994,.057);
  slab(s,-36.137,22.36,4.519,12.001,.064);
  slab(s,18.047,43.924,4.715,33.021,.066);
  slab(s,-12.955,31.606,38.112,3.819,.093,0xaaa99f);
  slab(s,-10.947,47.221,24.433,3.924,.064);
  k.shadow.add(s,-23.823,11.561,11.64,2.317,.712,.38);
  slab(s,10.93,47.201,19.963,3.973,.086);
  slab(s,.313,53.697,3.612,17.328,.088);
  for(let x of [-10.133,1.622]){
   s.box(x,.276,12.89,9.162,.857,1.955,base);
   k.shadow.add(s,x,12.896,9,.97,.628,.72);
   addShape(rectangle(x,12.89,9.162,1.955).map(p=>s.pt(...p)),s.base-.319,s.base+1.11)
  }
  for(let u of [-31.627,9.732])k.lamp(s,u,19.571,4.214);
  for(let [x,z]of [[15.337,35.844],[20.852,55.016]])k.lamp(s,x,z,3.36);
  const v=find('utility');
  slab(v,1.73,17.021,41.773,6.492,.074);
  slab(v,24.779,11.389,5.991,17.186,.061);
  const p=find('yard');
  slab(p,0,5.383,25.798,23.391,.083,0xb6b6ad)
 }
 function build(s){
  const f={service,office,residence,utility,health};
  (f[s.b.north]||annex)(s);
  return true
 }
 return {prepare,build,paving}
})();
