'use strict';
// South bank of Youhu. The red track runs behind the public platform.
// Surveyed coach pitch is read from the roof breaks. The eight reported
// shop conversions and a ninth coach are on one straight stretch of track.
const LakePark=(()=>{
 const x=653,z=1962.995,angle=.00914,base=1.647;
 const station='https://www.yangtse.com/news/yysp/202611/t20261115_412466.html';
 const eco='https://www.nanjing.gov.cn/gqdt/202602/t20260202_5785467.html';
 const trim=(s,x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const pitch=24.759,start=-123.475,coachEnd=start+9*pitch;
 const brown=0x66513b,rail=0x474949,green=0x234733,brass=0xc49d4e,cream=0xf3e5c9,metal=0x393e40,timber=0xb48a63;
 function bend(points,n=2){
  if(!n)return points;
  const a=[points[0]];
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[X,Z]=points[i];
   for(const t of [.25,.75])a.push([x+(X-x)*t,z+(Z-z)*t])
  }
  a.push(points.at(-1));return bend(a,n-1)
 }
 function prepare(d,paths){
  const ring=d.roads[707],lake=d.areas[259];
  if(!d.valley||ring?.[4]!=='悠湖环湖步道'||lake?.[4]!=='悠湖'||d.b.some(t=>t.id==='seu-youth-train'))return;
  // Round out the peninsula and its two coves. No change of global
  // origin, canal or traffic routing. Keep the marked links at both ends.
  const p=ring[2],a=lake[1][0],i=a.findIndex(([x,z])=>x===532.7&&z===1853.2);
  if(i<0||p[18]?.[0]!==496.4)return;
  const bank=[[532.7,1853.2],[521.32,1874.9],[514.59,1897.57],[515.63,1914.9],
   [523.16,1926.11],[541.23,1933.5],[558.07,1934.16],[580.93,1924.38],[606.56,1902.93],
   [595.1,1851.73],[599.2,1826.74],[631.49,1781.97],[660.72,1770.2],[689.88,1769.24],
   [714.77,1779.47],[734.85,1800.36],[741.5,1823.4],[731.462,1896.22],[749.21,1926.17],
   [772.613,1935.872],[804.24,1935.304],[815.36,1917.591],[830.5,1856.3]];
  a.splice(i,a.findIndex(([x,z])=>x===830.5&&z===1856.3)-i+1,...bend(bank));
  lake[5]=Math.round(Math.abs(a.reduce((k,[x,z],i)=>{const [u,v]=a[(i+1)%a.length];return k+x*v-z*u},0))*.5);
  const trail=[[496.4,1905.2],[500.16,1921.01],[501.01,1934.92],[507.121,1940.936],
   [531.36,1944.111],[559.58,1946.988],[581.191,1940.093],[611.91,1925.19],
   [623.05,1907.54],[613.05,1855.34],[616.21,1831.03],[636.32,1804.39],
   [665.98,1792.62],[698.73,1795.211],[723.48,1817.196],[725.985,1844.493],
   [719.1,1895.19],[727.13,1920.513],[751.223,1941.662],[788.818,1947.1],[812.3,1942.39],
   [819.7,1927.5],[839.8,1860.1]];
  p.splice(18,17,...bend(trail));
  for(const k of [708,709]){
   const ps=d.roads[k][2];ps[ps.length-1]=[500.54,1927.046];paths.set(ps,'seuStone')
  }
  for(let [w,ps]of [[3.685,[[492.91,1975.938],[492.111,1952.631],[493.5,1941.43],[500.54,1927.046]]],
    [4.377,[[492.773,1969.158],[529.491,1969.491],[593.172,1970.074],[714.228,1971.174],[774.393,1971.737],[796.158,1968.99]]],
    [3.853,[[525.288,1942.937],[529.418,1949.327],[530.403,1957.724]]],
    [4.263,[[776.51,1959.9],[781.917,1958.721],[788.817,1947.16]]],
    [3.17,[[638.48,1956.912],[638.623,1943.17],[631.118,1926.082],[622.611,1914.7]]]]){
   paths.set(ps,'seuStone');d.roads.push(['walk',w,ps,0,'','footway'])
  }
  // A level strip for the static display and the ball court. Ease into
  // the lake and avenue without flattening either carriageway or bank.
  const step=d.r*2/(d.g-1);
  for(let j=0;j<d.g;j++){
   const Z=j*step-d.r;if(Z<1939||Z>1973)continue;
   for(let i=0;i<d.g;i++){
    const X=i*step-d.r;if(X<480||X>800)continue;
    const w=Math.min(1,(X-479)/14,(797-X)/14,(Z-1940.1)/(X<534?4.2:12.76));
    if(w>0){
     const k=j*d.g+i;d.ht[k]=Math.round(lerp(d.ht[k],16,w))
    }
   }
  }
  const train={id:'seu-youth-train',k:'edu',l:1,s:0,i:1,x,z,h:4.784,roof:'',
   n:'小火车人才专列',zh:'悠湖公园 · 小火车人才专列',alias:'青春小店 绿皮火车 悠谷 硅谷 未来号 秣周东路 绿皮车厢',
   sourceUrl:station,sourceLabel:'紫牛新闻 · 绿皮车厢实拍，车厢间距与涂装估算'};
  const f=new Site(train,0,null,null,null,angle);
  train.p=[[[-123.41,-1.74],[124.014,-1.74],[124.014,1.74],[-123.41,1.74]].map(p=>f.pt(...p))];train.a=861;
  d.b.push(train)
 }
 function clear(X,Z){
  return D.k==='seu'&&(X>480.12&&X<805.39&&Z>1912.142&&Z<1979.748||X>488&&X<539.8&&Z>1885&&Z<1914)
 }
 function shade(add){
  for(let j=0;j<30;j++){
   const u=529.59+j*8.883;
   add(u,1973.11+.0091*(u-529.59)+.091*Math.cos(3.23*j),73+(j*31)%34,4)
  }
  for(let j=0;j<22;j++){
   const X=605.278+j*6.977;
   if(X>630&&X<649||X<628)continue;
   add(X,1947.016+.758*Math.cos(j*2.727),72+j*7%28,4)
  }
  for(const [X,Z,k]of [[495.911,1952.156,91],[495.822,1958.185,84],[530.837,1936.897,72],
   [516.683,1966.832,82],[601.068,1940.179,63],[570.835,1950.827,73],[621.391,1932.311,69],[793.296,1956.771,86]])add(X,Z,k,4)
 }
 function wheel(t,u,y,v,r,colour,axle=false){
  const face=Math.sign(v),rim=face>0?.109:-.109;
  function faceplate(dist,R,col){
   const c=t.v(u,y,v+rim*dist),n=axle?20:12;
   const p=i=>t.v(u+R*Math.cos(i*tau/n),y+R*Math.sin(i*tau/n),v+rim*dist);
   for(let j=0;j<n;j++)t.tops.tri(c,p(j),p(j+1),col,undefined,t.i)
  }
  faceplate(1,r,metal);
  faceplate(1.22,.858*r,colour);
  faceplate(1.789,.229*r,axle?0xebbc68:0x686867);
  brace(t,[u,y,v],[u,y,v+rim],r,metal,16);
  brace(t,[u,y,v+rim],[u,y,v+rim*1.22],r*.861,colour,14);
  brace(t,[u,y,v+rim*1.17],[u,y,v+rim*1.797],r*.242,0xbbb1a4,10);
  if(axle)for(let j=0;j<6;j++){
   const a=j*PI/6,x=r*.787*Math.cos(a),h=r*.787*Math.sin(a);
   brace(t,[u+x,y+h,v+rim*1.317],[u-x,y-h,v+rim*1.317],.047,0xd57843,4)
  }
 }
 function track(s){
  deckSlab(s,0,-4.034,252.123,4.508,.185,.324,0x99765d);
  deckSlab(s,0,4.042,252.16,4.592,.185,.324,0xa78367);
  for(let q of [-1,1]){
   const v=q*4.09;
   trim(s,0,.119,q*1.91,251.886,.631,.184,0x796154);
   trim(s,0,.245,q*6.231,252.143,.068,.109,0xcfbb8d);
   trim(s,0,.152,q*.729,248.477,.205,.126,rail);
   trim(s,0,.238,q*.729,248.569,.083,.231,0x73716d);
   if(quality>0)for(let j=0;j<=435;j++)trim(s,-126.01+.5793*j,.211,v,.025,.018,4.389,0x755c48);
   for(let j=0;j<64;j++)trim(s,j*3.915-123.432,.214,v,.049,.017,4.252,0x6a584a);
   for(let j=0;j<5;j++)trim(s,0,.216,v+(j-2)*.876,251.93,.031,.041,0x76614d)
  }
  for(let j=0;j<275;j++)trim(s,j*.896-122.79,.048,0,.223,.167,2.219,0x594436)
 }
 function coach(s,k){
  const u=start+(k+.5)*pitch,p=setAxis(s,u,0),w=pitch-.761;
  p.block(0,0,w,3.245,1.286,2.901,0,green,0x234530);
  trim(p,0,1.124,0,w,.387,3.218,0x252722);
  trim(p,0,.826,0,8.68,.442,1.834,0x454540);
  for(let i=-3;i<3;i++){
   const r=t=>[1.728*Math.sin(t*.496),4.159+.478*Math.cos(t*.496)];
   const [a,b]=r(i),[c,d]=r(i+1);
   s.tops.quad(p.v(-w/2,b,a),p.v(w/2,b,a),p.v(w/2,d,c),p.v(-w/2,d,c),0x39544a,1,1,s.i);
   if(k===0)for(let q of [-1,1])s.tops.quad(p.v(q*w/2,b,a),p.v(q*w/2,d,c),p.v(q*w/2,4.16,c),p.v(q*w/2,4.16,a),0x304837,1,1,s.i)
  }
  for(const side of [-1,1]){
   const f=setAxis(p,0,0,side<0?PI:0);
   for(const [h,t,c]of [[1.378,.213,green],[1.916,.103,brass],[2.076,.091,brass],[3.591,.127,brass],[4.063,.117,0x243a2e]])
    trim(f,0,h,1.646,w-.029,t,.094,c);
   for(let j=0;j<13;j++){
    const x=(j-6)*1.528;
    trim(f,x,2.835,1.637,1.279,1.312,.147,0x172718);
    trim(f,x,2.836,1.724,1.113,1.174,.069,[0x4c6260,0x514b37,0x394a46,0x526465][(j*37+k*29)%4]);
    trim(f,x,3.145,1.773,1.172,.066,.069,0x182523);
    if(quality>0){
     trim(f,x-.502,2.84,1.771,.067,1.173,.081,0x7f8c7e);
     trim(f,x+.262,3.31,1.776,.417,.143,.044,0x72857b)
    }
   }
   trim(f,0,1.683,1.697,2.183,.244,.064,0xe2d9bf);
   if(k===2||k===5)f.sign('悠谷  —  硅谷',0,1.693,1.748,2,.239,'#2a3d33');
   for(const q of [-1,1]){
    trim(f,q*10.967,2.634,1.649,1.235,2.76,.147,0x1d3422);
    trim(f,q*10.967,2.897,1.749,.782,1.006,.106,0x475b55);
    trim(f,q*11.457,2.074,1.799,.059,.406,.073,0xcac9ae);
    for(let j=0;j<4;j++)trim(f,q*10.967,.405+.238*j,1.472,1.196,.071,.323,0x797871);
    trim(f,q*8.154,.94,1.031,4.198,.466,.398,0x48473e);
    for(let k of [-1,1])wheel(f,q*8.154+1.293*k,.715,1.047,.461,rail)
   }
  }
  p.box(w*.5+.363,2.623,0,.854,3.721,2.463,0x222722);
  recordPrism(p,rectangle(0,0,w+.746,3.294),-.154,4.63)
 }

 function locomotive(s){
  // A stationary display. Original blocks of colour evoke the painted
  // boiler, without reproducing the illustration on the real engine.
  const t=setAxis(s,coachEnd,0),black=0x232927,red=0xb53428;
  t.box(4.588,2.214,0,8.975,2.881,3.028,black);
  t.box(8.614,3.554,0,.531,.987,3.043,black);
  trim(t,4.389,3.689,0,8.496,.213,3.171,rail);
  trim(t,4.389,1.13,0,9.356,.452,3.18,metal);
  t.box(16.588,1.452,0,15.381,.674,2.824,0x183345);
  trim(t,16.893,.982,0,14.629,.798,2.023,0x172727);
  trim(t,16.684,1.667,0,15.011,.337,3.18,0x306491);
  t.box(10.522,3.017,0,3.248,3.045,3.172,0xcd4636);
  trim(t,10.586,4.619,0,3.866,.244,3.486,0x1f4155);
  const palette=[0x3a79ac,0xe8ba35,0x7eaa49,0x498db7,0xc15956,0xd18e42,0x9c96b4,0x7c8d41,0xf0c267,0x7faeb7,0xf4bb5a];
  for(let j=0;j<11;j++){
   const x=11.912+j*1.049,k=2.93;
   brace(t,[x,k,0],[x+1.052,k,0],1.264,palette[j],18);
   if(j%2)brace(t,[x,k,0],[x+.087,k,0],1.291,rail,18)
  }
  for(let j of [13.5,16.2,18.47]){
   t.post(j,4.269,0,.48,.894,0x2b4a46);
   t.band(j,0,.483,.177,4.686,4.882,0x4d7755,12)
  }
  t.post(21.164,4.462,0,.405,.903,black);
  t.band(21.164,0,.387,.649,4.763,5.071,red,13);
  t.post(21.164,5.081,0,.656,.127,0x2e3936);
  for(const [a,b,r,c]of [[23.357,23.853,1.247,black],[23.84,23.955,1.121,red],[23.94,24.035,.869,0x35495c]])
   brace(t,[a,2.929,0],[b,2.929,0],r,c,21);
  t.box(23.819,.94,0,.468,.362,3.143,red);
  for(let j=-4;j<=4;j++)brace(t,[24.131,1.039,.31*j],[24.488,.345,.342*j],.053,0xdaded4,5);
  brace(t,[23.81,3.82,0],[24.186,3.82,0],.276,0xf5deb0,14);
  const face=(x,y,r,c)=>{
   const point=i=>t.v(x,y+r*Math.sin(tau*i/21),r*Math.cos(tau*i/21));
   for(let i=0;i<21;i++)t.tops.tri(t.v(x,y,0),point(i),point(i+1),c,undefined,t.i)
  };
  face(23.851,2.929,1.253,black);face(23.956,2.929,1.096,red);face(24.036,2.929,.874,0x213846);
  face(24.191,3.82,.279,0xffdd8b);
  for(let i=0;i<14;i++){
   const a=tau*i/14;
   trim(t,24.011,2.929+Math.sin(a)*.987,Math.cos(a)*.987,.13,.096,.088,0xcbaa69)
  }
  t.sign('未来号',24.085,2.943,0,1.733,.642,'#e9d67b',PI/2);
  for(let q of [-1,1]){
   const z=q*1.625;
   for(let x of [1.537,3.126,6.338,7.883,10.247,11.482,21.493,22.864])wheel(t,x,.721,q*1.151,.463,0x6e4641);
   t.sign('南   京',4.138,2.486,z,7.119,1.991,'#cf382b',q<0?PI:0);
   trim(t,10.456,3.51,z,1.765,1.166,.11,0x31577c);
   trim(t,10.421,3.511,z+q*.098,.127,1.163,.141,0xffd486);
   trim(t,10.537,2.231,z+q*.016,2.062,1.187,.101,0x326393);
   trim(t,11.593,2.249,z+.021,.163,1.237,.133,0xca8d37);
   for(let j=0;j<4;j++){
    const x=13.415+2.027*j;
    wheel(t,x,1.233,q*1.534,.967,red,true);
    trim(t,x-.211,1.139,q*1.828,2.166,.136,.147,0xc5c9be)
   }
   brace(t,[12,1.41,q*1.882],[20.822,.859,q*1.773],.099,0x718881,5);
   for(let k=0;k<5;k++){
    const x=11.311+k*2.713;
    trim(t,x,2.005,q*1.511,.064,.764,.074,metal);
    trim(t,x,2.463,q*1.466,.191,.255,.176,0xd2b473)
   }
   trim(t,16.79,2.364,q*1.519,11.087,.076,.074,0x212724);
   trim(t,20.889,.944,q*1.341,1.059,.881,.732,0x3e7098);
   trim(t,20.872,1.038,q*1.764,.831,.257,.143,metal);
   trim(t,20.927,1.622,q*1.536,.621,.582,.367,0xb74531);
   trim(t,8.613,1.322,q*1.574,.119,1.915,.097,0xaebcc4);
   trim(t,9.712,1.332,q*1.624,.11,1.934,.089,0xb8c9ce);
   trim(t,17.804,2.891,q*1.33,11.397,.078,.104,0x263f47);
   for(let j=0;j<6;j++){
    const x=12.63+j*1.986;
    trim(t,x,2.413,q*1.34,.056,1.027,.061,0x1d332d);
    brace(t,[x-.638,2.347,q*1.159],[x+.673,3.475,q*1.163],.119,palette[(j*5+1)%11],5)
   }
   for(let i=0;i<4;i++)trim(t,9.368,.446+i*.32,q*1.53,.73,.092,.313,0xd3d7d3)
  }
  recordPrism(t,rectangle(11.969,0,24.368,3.316),-.203,4.13)
 }
 function kiosk(s){
  // The public-facing side of the shop carriages has portable signs,
  // hatch awnings and stools. Leave a continuous strip for walking.
  for(let j=1;j<9;j++){
   const u=start+pitch*(j+.5),f=setAxis(s,u,0,PI);
   const colour=[0x95795e,0x3e504a,0xaa5040,0x434a38][j%4];
   trim(f,.764,3.842,1.811,6.132,.533,.361,colour);
   if(j===4)f.sign('机 车 咖 啡',.764,3.851,2.011,4.651,.558,'#f2cf8b');
   else trim(f,.74,3.817,2.004,3.189,.091,.042,0xd9ca97);
   for(const q of [-1,1]){
    const x=q*5.624;
    f.box(x,.698,2.457,1.613,.961,.819,0x735639);
    trim(f,x,.976,2.497,1.736,.202,.843,timber);
    for(let k=0;k<5;k++){
     const r=x+(k-2)*.334;
     f.band(r,2.482,.236,.368,1.131,1.397,k%2?0x628844:0x3d6d37,6);
     f.band(r,2.482,.364,.064,1.39,1.624+.18*Math.cos(k),0x759a4b,6)
    }
    trim(f,q*3.487,2.458,1.81,.68,.701,.083,0xd5c192)
   }
   if(j===3||j===4||j===6||j===7){
    trim(f,.52,3.583,2.474,5.704,.146,1.543,colour);
    for(let k=-4;k<=4;k++)trim(f,.52+k*.607,3.502,3.224,.541,.273,.087,k%2?colour:0xe2d0ad);
    trim(f,.543,2.183,2.051,4.649,.129,.675,0x866641);
    for(let k=0;k<3;k++){
     const x=-1.127+k*1.549;
     f.post(x,1.971,2.087,.149,.373,0xe6d2a3);
     f.post(x,2.184,2.087,.176,.071,metal)
    }
   }
  }
  for(let x of [-52.276,-42.248,-12.811,9.71,34.245]){
   const z=-10.591,h=height(...s.pt(x,z))-s.base;
   s.post(x,h+1.346,z,.096,2.832,brown);
   s.band(x,z,2.192,.074,h+2.437,h+3.417,0xb7a06f,19);
   s.band(x,z,2.19,2.18,h+2.253,h+2.446,0x977c57,19);
   for(let i=0;i<19;i++){
    const a=i*tau/19;
    brace(s,[x+2.157*Math.cos(a),h+2.432,z+2.157*Math.sin(a)],[x,h+3.421,z],.028,0x8d744e,4)
   }
   const f=setAxis(s,x,z,0);
   f.post(0,h+.771,0,.769,.097,0xe4e5de);
   f.post(0,h+.342,0,.166,.81,0xe2e4df);
   recordPrism(f,rectangle(0,0,1.31,1.31),h-.248,h+.863);
   for(let i=0;i<3;i++){
    const a=2*PI*i/3,t=setAxis(f,1.447*Math.sin(a),1.447*Math.cos(a),-a);
    t.box(0,h+.488,0,.569,.12,.536,cream);
    t.box(0,h+.711,.251,.524,.418,.069,cream);
    for(let q of [-1,1])for(let d of [-1,1])trim(t,q*.221,h+.182,d*.199,.049,.583,.055,0x67675d)
   }
  }
 }

 function parkSign(t,court){
  const p=t.ring(0,0,1.051,29,.894),q=p.map(([x,h])=>[x+.24*h,1.837+h-.156*x*x]);
  for(let j=0;j<q.length;j++){
   const a=q[j],b=q[(j+1)%q.length];
   t.tops.tri(t.v(0,1.8,0),t.v(...a,0),t.v(...b,0),0xcc5724,undefined,t.i)
  }
  t.sign('零  ZERO',-.054,2.044,.048,1.403,.519,'#fff5d8');
  t.sign(court?'碳 篮球场':'碳 公园',.001,1.543,.049,1.35,.477,'#fff9e5');
  if(court)return;
  for(let j=0;j<16;j++)trim(t,(j-5.21)*.199,1.377,-.121,.041,2.997,.043,0xe3e2d9);
  for(let j=0;j<15;j++)trim(t,.449,-.013+j*.204,-.116,3.011,.047,.058,0xe4e0d8);
  const f=setAxis(t,4.389,.185);
  f.base=t.base;
  f.box(0,-.295,0,6.749,.933,.619,0x302d26);
  f.sign('U 湖 未 来 网 络 科 技 交 流 中 心',0,.038,.351,5.487,.204,'#faf1d2');
  // Individual yellow letters on a low black plinth.
  f.sign('the U HOUSE',0,.848,.181,6.602,1.452,'#c6994d');
  f.sign('the U HOUSE',0,.853,.035,6.583,1.441,'#744f26',PI);
  recordPrism(t,rectangle(3.113,.143,9.286,.489),-.3,2.473)
 }
 function turbines(s){
  const white=0xe9e7d7;
  for(let [x,z] of [[511.597,1932.467],[507.219,1929.447],[655.78,1846.913]]){
   const t=setAxis(s,x-s.x,z-s.z,.156),f=height(x,z)-s.base;
   t.post(0,f+4.384,0,.157,8.817,white);
   recordPrism(t,rectangle(0,0,.314,.314),f-.441,f+8.98);
   t.band(0,0,.261,.181,f-.359,f+.651,white,9);
   t.post(0,f+9.489,0,.058,2.142,0x777975);
   for(let j=0;j<3;j++){
    const a=tau*j/3;
    for(const y of [8.677,10.474])brace(t,[0,f+y,0],[.673*Math.cos(a+y),f+y,.673*Math.sin(a+y)],.026,white,4);
    for(let k=0;k<12;k++){
     const pos=(i,d)=>{
      const u=a+8.677+1.797*i/12+d*.432;return t.v(.673*Math.cos(u),f+8.677+1.797*i/12,.673*Math.sin(u))
     };
     t.tops.quad(pos(k,0),pos(k+1,0),pos(k+1,1),pos(k,1),j===0?white:0xe3b443,1,1,t.i)
    }
   }
  }
 }
 function panels(s){
  for(let [x,z] of [[517.311,1936.147],[522.01,1938.048]]){
   const t=setAxis(s,x-s.x,z-s.z,0),y=height(x,z)-s.base;
   const green=0x4b8b37;
   t.post(0,y+.034,0,1.417,.315,green);
   t.post(0,y+.187,0,1.343,.046,0x926d4d);
   t.post(0,y+.629,0,.629,.153,green);
   recordPrism(t,t.ring(0,0,.632,14),y-.35,y+.755);
   for(let j=0;j<4;j++){
    const f=setAxis(t,0,0,j*PI/2+.41);
    for(let r of [-.088,.088]){
     let prev=[r,y+.163,.288];
     for(let k=0;k<=8;k++){
      const p=[r,y+.201+2.703*k/8,.286+.734*(k/8)**4];
      brace(f,prev,p,.068,0x337a31,6);prev=p
     }
    }
    f.post(0,y+2.971,1.079,.796,.136,green);
    f.post(0,y+3.061,1.079,.721,.047,0x405763);
    for(let k=-3;k<=3;k++){
     const d=.198*k,len=Math.sqrt(.485-d*d)*2;
     trim(f,d,y+3.09,1.079,.018,.013,len,0x8599a3);
     trim(f,0,y+3.092,d+1.079,len,.011,.016,0x8498a0)
    }
   }
  }
 }
 function rim(t){
  // Inward-curved arch, grey transparent-looking board and red ring.
  const a=[[-.058,.074],[.083,1.636],[.221,2.094],[.486,2.613],[.947,2.974],[1.706,3.104],[2.453,3.22]];
  for(let j=1;j<a.length;j++)brace(t,[...a[j-1],0],[...a[j],0],j<4?.223:.143,0x414546,7);
  t.box(0,.987,0,.349,2.129,.426,metal);
  t.box(2.471,3.464,0,.114,1.106,1.878,0xc7c9c0);
  trim(t,2.542,3.46,0,.04,1.073,1.825,0xbeb7ad);
  for(let q of [-1,1]){
   trim(t,2.563,3.464+q*.536,0,.058,.051,1.892,metal);
   trim(t,2.563,3.464,q*.922,.059,1.083,.048,metal);
   trim(t,2.579,3.339+q*.246,0,.028,.039,.609,0x92594c);
   trim(t,2.578,3.339,q*.289,.028,.511,.036,0x935948)
  }
  trim(t,2.704,3.024,0,.326,.087,.228,0xc64321);
  t.band(2.961,0,.236,.236,3.012,3.064,0xbd492a,17);
  for(let i=0;i<15;i++){
   const p=(k,r,h)=>[2.961+r*Math.cos(tau*k/15),h,r*Math.sin(tau*k/15)];
   for(let j of [-1,1])brace(t,p(i,.224,3.044),p(i+3*j,.131,2.65),.007,cream,3)
  }
 }
 function court(s){
  const w=14.347,d=8.31,red=0x9a3b2e,meshwork=new Batch(),line=0xe9e5d3;
  deckSlab(s,0,0,2*w,2*d,.031,.448,0xdccbb9);
  const paint=canvas(1024,606);
  paint.translate(512,303);paint.scale(512/w,303/d);
  paint.fillStyle='#eee7df';paint.fillRect(-w,-d,2*w,2*d);
  paint.strokeStyle='#fffbed';paint.lineWidth=.089;
  const circle=(x,z,r,col,arc=tau)=>{
   paint.beginPath();paint.arc(x,z,r,-arc*.5,arc*.5);
   if(col){paint.fillStyle=col;paint.fill()}paint.stroke()
  };
  for(let j=0;j<2;j++){
   paint.save();paint.rotate(j*PI);
   circle(-w+.844,0,6.943,'#e5af72',PI);
   paint.fillStyle='#d28c5d';paint.fillRect(-w+.818,-2.372,5.744,4.744);
   paint.strokeRect(-w+.818,-2.372,5.744,4.744);
   circle(-w+6.562,0,1.762,'#efc98c');
   circle(-w+2.991,0,1.245,null,PI);
   paint.restore()
  }
  paint.strokeRect(-w+.837,-d+.761,2*w-1.674,2*d-1.522);
  paint.fillStyle='#fcf7e7';paint.fillRect(-.043,-d+.77,.086,2*d-1.54);
  circle(0,0,1.847,'#b2a39a');
  const floor=new Batch();
  floor.quad(s.v(-w,.06,d),s.v(w,.06,d),s.v(w,.06,-d),s.v(-w,.06,-d),0xffffff);
  floor.build(seasonal(new T.MeshLambertMaterial({map:texture(paint),side:T.DoubleSide}),'paving'),false,false);
  function fence(t,span){
   const H=4.12;
   meshwork.quad(t.v(-span/2,.114,0),t.v(span/2,.114,0),t.v(span/2,H,0),t.v(-span/2,H,0),red,span/.414,H/.429);
   for(const y of [.111,1.573,H])trim(t,0,y,0,span+.071,.073,.092,red);
   const n=Math.ceil(span/3.219);
   for(let i=0;i<=n;i++)trim(t,span*(i/n-.5),H/2,0,.083,H+.163,.093,red);
   recordPrism(t,rectangle(0,0,span+.041,.184),-.341,H)
  }
  for(let q of [-1,1]){
   fence(setAxis(s,q*w,0,PI/2),2*d);
   fence(setAxis(s,.864,q*d),2*w-1.721);
   rim(setAxis(s,-q*(w-.331),0,q===1?0:PI));
   for(let dir of [-1,1]){
    const x=dir*9.693,z=q*8.378;
    s.post(x,3.386,z,.099,6.791,red);
    trim(s,x,6.711,z,1.119,.081,.118,red);
    for(let t of [-1,1]){
     trim(s,x+t*.39,6.864,z,.478,.276,.213,metal);
     trim(s,x+t*.39,6.799,z-q*.124,.388,.179,.051,line)
    }
    ValleyLayout.fixtures.push(...s.v(x,6.693,z-q*.16))
   }
  }
  const mat=canvas(96);mat.strokeStyle='#ffffff';mat.lineWidth=3.63;
  for(let j=-2;j<=2;j++){
   mat.beginPath();mat.moveTo(j*48,0);mat.lineTo(j*48+96,96);mat.stroke();
   mat.beginPath();mat.moveTo(j*48+96,0);mat.lineTo(j*48,96);mat.stroke()
  }
  const wire=new T.MeshLambertMaterial({map:texture(mat,true),alphaTest:.21,side:T.DoubleSide,vertexColors:true});
  meshwork.build(wire,false,false);
  parkSign(setAxis(s,-w-.171,5.163,PI/2),true);
  for(const z of [-2.99,3.061]){
   s.box(-17.127,.245,z,1.03,.517,4.166,0xa69a81);
   trim(s,-17.127,.558,z,1.064,.106,4.211,0xe9bc6b)
  }
  const pave=new Batch();
  groundPatch(pave,493.984,s.z,9.295,21.147,0,.083,0xa09f9b);
  for(let j=-7;j<=7;j++)for(let k=-3;k<=3;k++){
   const x=493.731+k*1.199,z=s.z+j*1.271;
   groundPatch(pave,x,z,1.169,1.242,0,.104,(k+2*j)%7===2?0xc6a35d:(k-3*j)%8===1?0x615e58:0xa9aaab)
  }
  pave.build(seasonal(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),'paving'),false,false)
 }
 function build(s){
  s.base=base;s.b.y=base+s.b.h;
  track(s);
  for(let j=0;j<9;j++)coach(s,j);
  locomotive(s);kiosk(s);
  const p=setAxis(s,0,0,-angle),b=setAxis(p,512.883-x,1955.987-z);
  court(b);panels(p);turbines(p);
  const sign=setAxis(p,507.505-x,1933.23-z,.743);
  sign.base=height(...sign.pt(6.633,0))+.085;
  parkSign(sign,false);
  // Low whitewash around the two plaza trees, as on the court photo.
  for(let [x,z]of [[495.911,1952.156],[495.822,1958.185]])s.f.post(x,height(x,z)+.681,z,.144,1.396,0xe6ddc8);
  return true
 }
 return {prepare,build,clear,shade,angle}
})();
