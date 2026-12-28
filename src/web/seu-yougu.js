'use strict';
// Three distinct sites in the southern vista from the research park.
// Nanjing's 2018 gazetteer puts the original Yougu incubator EAST of
// Youhu St. The newer five towers west of that street stay independent.
const Yougu=(()=>{
 const active=new WeakSet();
 const pewter=0x9da7a8;
 const metalColor=0x485c64;
 const tinColor=0x8b969a;
 const black=0x222f41,coal=0x37495c,navy=0x253d54,blue=0x4c7496,cool=0xb6c4c9,
  bronze=0xb47d4f,copper=0xa35f40,white=0xe2dfd4,stone=0xb7aea4;
 const plate=19.814,datum=2.683;
 const towerPhoto='https://www.qijuhuilian.com/loupanshow/500',arcadePhoto='https://www.yhia.com.cn/prodetail/id/430';
 const orbitPhoto='https://holidayinnnanjing.cn/',mallPhoto='https://caifuhao.eastmoney.com/news/20250812182016874363710';
 // Each value below is at the base, not at the roof in the oblique image.
 const group=[[579.67,2079.113,38.816,38.75,78.312,18],[707.815,2079.44,39.731,38.34,79.823,18],
  [534.484,2131.469,36.882,28.439,69.211,16],[650.582,2122.113,37.855,38.243,80.263,18],
  [762.711,2131.313,35.438,28.597,69.211,16]];
 const drive=[[488.991,2024.72],[488.744,2058.319],[488.384,2090.217],[488.372,2123.642],
  [490.554,2144.081],[495.892,2162.871],[502.541,2177.64],[513.742,2194.113],[543.895,2229.113],
  [574.733,2263.173],[596.679,2290.497],[620.094,2319.201],[627.971,2331.252],[631.8,2343.1]];
 const box=(x,z,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w*.5,z+b*d*.5]);
 const rel=(s,p)=>p.map(([x,z])=>[x-s.x,z-s.z]);
 const at=(s,x,z,a=0)=>setAxis(s,x-s.x,z-s.z,a);
 const trim=(s,x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const lab=(s,t,x,y,z,w,h,c='#eeeee4')=>s.sign(t,x,y,z,w,h,c);
 const oval=(x,z,rx,rz,az,n=48)=>Array.from({length:n},(_,i)=>{
  const u=rx*Math.cos(2*Math.PI*i/n),v=rz*Math.sin(2*Math.PI*i/n);
  return [x+u*Math.cos(az)-v*Math.sin(az),z+v*Math.cos(az)+u*Math.sin(az)]
 });
 function size(p){
  let sum=0;for(let j=0;j<p.length;j++){const [x,z]=p[j],[u,v]=p[(j+1)%p.length];sum+=x*v-z*u}
  return Math.abs(sum*.5)
 }
 function put(d,kind,title,x,z,h,l,p,link,note,more={}){
  d.b.push({id:'seu-yg-'+kind,yougu:kind,k:'edu',n:title,x,z,h,l,p:[p],a:size(p),s:0,i:1,roof:'',
   sourceUrl:link,sourceLabel:note,...more})
 }
 function prepare(d,info,junctions,paths){
  if(active.has(d)||!d.valley||d.roads[639]?.[4]!=='悠湖街'||d.roads[637]?.[4]!=='悠谷路')return;
  active.add(d);
  // Project the missing northern approach onto the two existing carriageways.
  // Keep all route IDs, segment directions and original endpoints.
  const cut=(i,x)=>{
   const ps=d.roads[i][2],j=ps.findIndex((p,j)=>j>0&&(p[0]-x)*(ps[j-1][0]-x)<0);
   const [u,v]=ps[j-1],[a,c]=ps[j];
   const point=[x,v+(x-u)*(c-v)/(a-u)];
   ps.splice(j,0,point);return point.slice()
  };
  const id=d.roads.length,street=[cut(623,489.074),cut(624,488.994),...drive.map(p=>p.slice())];
  d.roads.push(['road',8.471,street,0,'悠湖街','residential']);junctions[id]=[0,0,null];
  info.set(street,{i:id,active:true,one:0,name:'悠湖街',asphalt:'seuTwo'});
  const walk=(w,p)=>{
   d.roads.push(['walk',w,p,0,'','footway']);paths.set(p,'seuStone')
  };
  walk(4.197,[[499.712,2018.03],[499.791,2021.14],[565,2021.41],[739.92,2022.942],[776.352,2023.24],[797.56,2024.41],[818.476,2023.737]]);
  walk(5.938,[[647.364,2016.286],[647.53,2022.443],[647.467,2038.118],[644.648,2044.18]]);
  for(let [j,[x,z,w,v,h,l]]of group.entries()){
   put(d,'lab'+j,'悠谷未来网络中心 · '+(j<2?'临街':'后排')+'孵化楼',x,z,h,l,box(x,z,w,v),towerPhoto,
    '未来网络小镇实景 · 五楼共用三层基座，层数与进深为目估',{groupIndex:j,alias:'悠谷 科技创业载体 孵化器 U-PARK'})
  }
  put(d,'podium','悠谷 · 科技孵化器',646.12,2102.546,plate-datum,3,box(646.12,2102.546,280.417,111.619),
   'https://f.qianzhan.com/tesexiaozhen/detail/180103-423ab477.html','悠谷及未来网络小镇资料照 · 临街铜色圆厅、玻璃幕墙和柱廊据照片估绘',{alias:'悠谷 未来网络小镇 悠谷未来网络中心'});
  south(d);
  // Low-resolution skyline replacements are deliberately explicit.
  // Do not remove the housing on the far side of Yougu Road.
  const replaced=new Set([5806,5820,5702,5704,5821,5797,6069,5798,5799,5800,5727,5819,5775,5701,5773,5793,5783,5792,5782,5795,5787]);
  d.backdrop=d.backdrop.filter(([id])=>!/^glob-146\d{4}$/.test(id)||!replaced.has(Number(id.slice(-4))));
  d.trees=d.trees.filter(([x,z])=>!clear(x,z))
 }
 function clear(x,z){
  if(z>1971&&z<1982&&x>474&&x<504)return true;
  if(z<2011||z>2408||x<258||x>965)return false;
  return x>478&&z<2166||z>=2166&&x>265+(z-2166)*.787&&z<2362-.396*(x-632)
 }
 function paint(c){
  if(!active.has(D))return;
  poly(c,[[[496.84,2028],[788.23,2030],[790.11,2169],[505.21,2164],[498.2,2143]]],'#b4af9f');
  const grass=(x,z,w)=>poly(c,[box(x,z,w,6.273)],'#658447');
  for(const [x,w]of [[533,47],[593,56],[675,41],[764,37]])grass(x,2026.433+.008*(x-505),w);
  road(c,[[505.15,2038.665],[517.842,2034.742],[750.943,2036.159],[782.913,2036.792],[792.46,2050.461],
   [793.834,2144.623],[787.14,2158.213],[769.521,2164.38],[530.044,2163.593]],6.912,'#777c7f');
  // The planted verge stops at the flight of steps and the north aisle.
  poly(c,[[[604.77,2024.773],[623.941,2024.737],[623.984,2029.848],[616.344,2038.331],[610.148,2038.762]]],'#789347');
  poly(c,[[[635.172,2024.869],[642.63,2025.14],[642.996,2035.481],[641.313,2036.112],[635.135,2029.931]]],'#73924b');
  road(c,[[774.412,2036.551],[784.381,2029.76],[790.108,2015.74]],5.248,'#878889');
  poly(c,[[[803.68,2018.889],[931.583,2021.607],[938.156,2055],[939.8,2108.357],[958.717,2207],
   [935.42,2206.98],[619.7,2330.722],[532.433,2214],[514.117,2176.3],[794.31,2175.57]]],'#c8c3b9');
  road(c,[[937.885,2069.731],[932.427,2116.21],[938.611,2143.843],[937.641,2179.689],[951.313,2199.144],[966.48,2204.952]],7.717,'#8b8e8c');
  road(c,[[809.491,2023.34],[817.27,2040.416],[818.411,2114.331],[810.934,2167.222],[816.717,2206.51],[829.781,2228.44]],7.28,'#8b8c88');
  poly(c,[[[481,2176.58],[568.613,2268.5],[619.62,2335.15],[479.92,2411.87],[284.33,2197.99],[355.81,2164.78],[470.24,2165.342]]],'#c3bdaf')
 }
 function markings(bar){
  if(!active.has(D))return;
  for(let i=-9;i<=9;i++)bar(488.973+i*.797,2013.621,.422,3.59,.007);
  bar(487.042,2017.421,4.121,.33,.007);
  bar(632.773,2336.286,3.89,.327,-.373)
 }

 function build(s){
  const kind=s.b.yougu;
  if(kind==='podium')base(s);
  else if(kind.startsWith('lab'))facets(s);
  else outer(s);
  return true
 }
 function shade(add){
  const tree=(x,z,r=86,deck)=>add(x,z,r,4,deck);
  for(let i=0;i<34;i++){
   const x=505.67+i*8.241,z=2017.237+.008*(x-504);
   if((x<611||x>656)&&Math.abs(x-776)>7)tree(x,z,81+(i*9)%31);
   if(x<621||x>668&&x<769)tree(x+1.524,z+10.61,84+(i*11)%23)
  }
  for(let i=0;i<15;i++){
   if(i!==2&&i!==3&&i!==4)tree(498.167+Math.max(0,i-10)**2,2049.431+i*8.438,75+(i*7)%28)
  }
  for(let j=0;j<10;j++)tree(659.952+3.974*j,2053.389,42+(j*17)%21,plate+.322);
  for(let j=0;j<8;j++)tree(577.362+j*5.17,2148.814,41+j%4*6,plate+.322);
  for(let j=0;j<18;j++){
   const x=506.187+7.884*j,z=2196.516+9.508*j;
   if(j<14)tree(x,z,80+(j*9)%41);
   if(j>3&&j<14)tree(x+18.371,z-3.611,83+(j*13)%24)
  }
  for(let j=0;j<20;j++)tree(292.75+8.745*j,2203.777+9.931*j,75+j%4*11);
  for(const [x,z]of [[740,2175],[808,2030],[827,2025],[891,2029],[930,2036],
   [945.291,2060.66],[953,2114],[958,2153],[957,2175],[836,2207],[827,2214],[817,2221]])tree(x,z);
  tree(821.317,2028.05,44);tree(884.65,2028.764,37)
 }
 // Pleated metal blades. On the narrow faces the two chords alternate
 // their slope every third floor. On the long faces a lattice bridges them.
 function facets(s){
  s.base=datum;s.b.y=datum+s.b.h;
  const id=s.b.groupIndex,[,,w,v,h,l]=group[id],bottom=plate-datum,step=(h-bottom)/(l-3);
  s.block(0,0,w,v,bottom-.11,h-bottom+.11,0,navy,0x66757d);
  for(let j=0;j<4;j++){
   const t=setAxis(s,0,0,PI*.5*j),u=j%2?v:w,d=j%2?w/2:v/2,n=Math.round(u/2.579);
   WirelessValley.pane(t,0,d+.067,u,bottom,h,n,l-3,0xa7c9e3);
   const frame=(x,y,z,r,a,b,c)=>trim(t,x,y,d+z,r,a,b,c);
   for(let k=0;k<=l-3;k++)frame(0,bottom+k*step,.183,u+.25,k%4===0?.314:.195,.272,coal);
   // Stagger the kinks vertically so the north and south elevations catch
   // daylight in opposite phases. Use strips for the fins, not flat decals.
   for(let q=0;q<=n;q++){
    const x=u*(q/n-.5),f=(q+j)%2?-1:1;
    frame(x,(bottom+h)/2,.241,.14,h-bottom,.333,0x384d63);
    let a=0,m=0;
    while(a<l-3){
     const b=Math.min(l-3,a+3),flip=(m%2?-1:1)*f;
     const y=bottom+a*step,B=b===l-3?h+2.675:bottom+b*step;
     const U=q===0||q===n||j%2?0:flip*.623;
     const r=q===0||q===n?.64:.934+.393*flip;
     const A=t.v(x,y,d+.19),C=t.v(x,B,d+.19),E=t.v(x+U,y,d+r),F=t.v(x-U,B,d+1.85-r);
     t.tops.quad(A,E,F,C,q%2?0x2d455e:0x374b61,1,1,t.i);
     brace(t,[x+U,y,d+r],[x-U,B,d+1.85-r],.102,flip>0?0x7992a9:0x415573,4);
     if(q<n&&j%2){
      const l=u/n;
      for(let side of [0,1])brace(t,[x+l*side,y,d+.944],[x+l*(1-side),B,d+.964],.074,0x9ab5c6,4)
     }
     a=b;m++
    }
   }
   frame(0,h+.889,.196,u+.121,1.835,.281,0x496171);
   frame(0,h+1.991,.294,u+.32,.236,.294,0x607786);
   if(j===2&&id<2){
    lab(t,'U PARK',-.071,h-1.437,d+1.337,u*.478,3.256)
   }else if(j===1&&id===0){
    lab(t,'未来网络小镇',.13,h-1.396,d+1.432,u*.684,3.049)
   }
  }
  // Lattice around the rooftop plant plinth and stair overrun.
  s.block(-w*.202,0,w*.314,v*.442,h,2.969,0,pewter,0xadb3b3);
  s.block(w*.21,1.769,w*.203,v*.32,h,2.441,0,0x838885,0xa1a6a3);
  for(let j=0;j<4;j++){
   const f=setAxis(s,0,0,j*PI/2),u=j%2?v:w,d=(j%2?w:v)/2;
   for(let k=0;k<=6;k++)trim(f,(u-2.917)*(k/6-.5),h+1.616,d-1.368,.317,3.131,.349,pewter);
   trim(f,0,h+3.176,d-1.394,u-2.018,.366,.534,0xb5b9b7);
   for(let k=0;k<2;k++){
    trim(f,(k-.5)*u*.528,h+2.878,d*.44,.309,.403,d*.967,0xb0b3ad);
    trim(f,(k-.5)*u*.515,h+.928,d*.739,u*.291,1.747,2.88,tinColor);
    for(let q=-1;q<=1;q++)f.post((k-.5)*u*.515+q*2.877,h+1.843,d*.739,1.065,.119,coal)
   }
  }
 }
 function base(s){
  s.base=datum;s.b.y=plate;
  const y=plate-datum,w=280.417,v=111.619;
  // Elevated L3 spans two wings and a transverse passage. The insets at
  // street level are walkable. A recessed bronze vestibule fronts the lake.
  s.block(0,0,w,v,5.32,y-5.32,0,navy,0xa3a494);
  s.cap(box(0,0,w,v),5.317,0x8a8581);
  for(let k=-10;k<=10;k++){
   const Z=k*5.144;
   trim(s,0,5.251,Z,252.169,.094,.193,0x676665);
   for(let q of [-1,1]){
    trim(s,q*4.731,3.001,Z,.172,4.778,.359,pewter);
    trim(s,q*3.527,5.189,Z,.18,.065,1.726,white)
   }
  }
  for(let k=-4;k<=4;k++){
   const z=9.183*k;
   for(let q of [-1,1]){
    const f=setAxis(s,q*5.411,0,q*PI/2);
    trim(f,z,2.331,.03,8.71,4.167,.218,0x485966);
    trim(f,z,4.693,.05,8.923,.218,.241,bronze);
    for(let j=-2;j<=2;j++)trim(f,z+1.484*j,2.323,.154,.092,4.189,.166,metalColor)
   }
  }
  for(let q of [-1,1])for(let r of [-1,1])s.block(q*66.116,r*26.098,121.176,41.638,-3.57,8.923,0,navy,tinColor);
  for(let j=0;j<4;j++){
   const t=setAxis(s,0,0,PI*j/2),width=j%2?v:w,edge=(j%2?w:v)*.5;
   const n=Math.round(width/2.163),r=Math.round(width/8.422);
   function bar(u,H,x,w,h,z,c){trim(t,u,H,edge+x,w,h,z,c)}
   WirelessValley.pane(t,0,edge+.079,width,5.417,y,n*.51,3,0x94b5cd);
   for(let k=0;k<=n;k++)bar(width*(k/n-.5),(y+5.343)*.5,.114,.093,y-5.129,.173,0x394858);
   for(let k=0;k<=6;k++)bar(0,5.397+k*1.931,.12,width,.088,.216,black);
   for(let i=0;i<=r;i++){
    const x=width*(i/r-.5);
    if(Math.abs(x)<6.417)continue;
    t.post(x,1.909,edge-2.753,.436,7.176,stone);
    t.box(x,.198,edge-2.753,.944,1.733,.946,0x5c6263)
   }
   bar(0,5.366,-2.252,width,.367,4.735,0x50545a);
   bar(0,y-.064,.181,width+.733,.478,.429,cool);
   bar(0,y+.434,.117,width+.364,.711,.272,0x6c7f83);
   bar(0,y+.949,.143,width+.416,.116,.231,coal);
   if(j===2){
    lab(t,'U PARK',-35.167,y-1.714,edge+.268,16.127,3.477,'#ffe2ac');
    continue
   }
   if(j===3||j===0){
    // The mall side has deep open balconies and continuous balustrades.
    for(let k=0;k<=2;k++){
     const h=5.384+k*5.711;
     bar(0,h,1.433,width+6.449,.546,3.772,bronze);
     bar(0,h+.576,3.23,width+6.393,1.011,.153,0x77909c);
     bar(0,h+1.117,3.26,width+6.49,.07,.139,white);
     for(let q=0;q<=n;q++)bar((q/n-.5)*(width+6.465),h+.747,3.252,.062,1.116,.191,metalColor)
    }
   }
  }
  for(let r of [-1,1])for(let q of [-1,1]){
   const t=setAxis(s,q*66.116,r*26.098,r>0?0:PI);
   WirelessValley.pane(t,0,20.903,121.17,-1.401,5.27,32,1,0x83aec1);
   for(let j=-20;j<=20;j++)trim(t,j*2.997,2.091,21.013,.157,6.729,.157,metalColor)
  }
  // Open axis between the two rows, behind the circular reception pavilion.
  const f=at(s,629.661,2041.839,PI);
  f.band(0,0,10.882,10.882,-1.972,10.172,0x2f4a56,52);
  f.post(0,4.868,0,10.74,10.528,0x38505c);
  for(let i=0;i<28;i++){
   const a=PI*i/14;
   const g=setAxis(f,0,0,a-PI/2);
   WirelessValley.pane(g,0,10.923,2.481,1.938,9.64,1.25,2,0xb1cdde);
   if(i>5&&i<9)continue;
   trim(g,0,5.389,11.011,1.439,8.864,.318,0xd3a46f);
   for(let q of [-1,1])trim(g,q*.688,5.39,11.133,.065,8.859,.238,q===1?0xddba89:0x996644);
   trim(g,1.137,5.383,10.973,.046,8.94,.07,0x364c53);
   trim(g,0,6.532,10.967,2.456,.092,.079,coal)
  }
  f.band(0,0,11.11,11.232,9.194,10.448,bronze,48);f.post(0,10.58,0,11.026,.316,0xb89a70);
  f.box(0,2.396,10.549,6.406,5.07,1.19,black);
  WirelessValley.pane(f,0,11.173,6.314,2.126,5.552,3,1.14,0xbcd2d9);
  f.box(0,5.268,11.047,7.419,.281,4.748,bronze);
  trim(f,0,5.152,13.377,7.457,.088,.203,0xddc795);
  for(const q of [-1,1]){
   trim(f,q*1.158,3.216,11.27,.077,.812,.098,cool);
   trim(f,q*3.137,3.494,11.221,.168,3.517,.175,cool)
  }
  lab(f,'未来网络小镇',0,11.494,10.991,16.167,2.748,'#e8cea6');
  for(let j=0;j<4;j++)trim(f,1.56*j-2.34,2.397,11.204,.108,4.912,.124,cool);
  f.stairs(0,11.451,9.641,2.515,4,.546);
  roofGarden(s,y)
 }

 function roofGarden(s,y){
  // Lawn and timber garden rooms above the long podium.
  for(const [x,z,w,l] of [[539,2074,63,46],[641,2074,73,47],[759.9,2076,45,47],
   [584.5,2138,57,27],[708.6,2133.9,62,37],[638.5,2105.883,218.41,5.67],[674,2053.322,54,6.348]]){
   const t=at(s,x,z);trim(t,0,y+.092,0,w,.236,l,0x686b59);
   trim(t,0,y+.213,0,w-.963,.099,l-.963,0x667f49)
  }
  for(const [x,z,a]of [[537,2101,.329],[657,2073,0],[748,2068,.009],[570,2129.44,-.012],[703,2122.1,.013]]){
   const t=at(s,x,z,a);
   trim(t,0,y+2.082,0,14.218,4.472,10.167,0x3c555a);
   for(let k=0;k<19;k++)trim(t,(k-9)*.737,y+2.224,5.107,.264,4.307,.374,copper);
   trim(t,0,y+4.396,0,15.178,.348,11.047,bronze)
  }
  for(const [x,z,w]of [[554,2053,39],[747.83,2053.4,31],[695.41,2149.66,49.49],[759.26,2149.08,37.17],[549.228,2098.671,20.311]]){
   const t=at(s,x,z),n=Math.floor(w/3.5);
   trim(t,0,y+.287,0,w,.594,2.376,stone);
   trim(t,0,y+.663,0,w-.432,.431,2.114,0x546638);
   for(let k=0;k<n;k++)trim(t,(k+.5-n*.5)*w/n,y+.968,0,w/n-.117,.527+.269*(k%3),1.812,k%2?0x789446:0x708045)
  }
  for(const [x,z,col] of [[527.815,2073.212,0x9a5046],[770.147,2073.614,0x678f6c]]){
   const t=at(s,x,z),h=y+.317;
   const paint=(x,z,w,d,a=0)=>trim(t,x,h+.018,z,w,.016,d,white,a);
   trim(t,0,h-.04,0,17.677,.082,33.198,col);
   paint(0,0,15,.094);
   t.band(0,0,1.753,1.826,h+.024,h+.029,white,36);
   for(const q of [-1,1]){
    paint(q*7.5,0,.083,28.043);paint(0,q*14,15.046,.098);
    paint(0,q*8.316,4.922,.078);
    for(const k of [-1,1])paint(k*2.43,q*11.116,.081,5.712);
    for(let k=0;k<23;k++){
     const a=PI*(k+.5)/23;
     paint(6.651*Math.cos(a),q*(12.247-6.651*Math.sin(a)),.932,.096,q*(a+PI/2))
    }
    trim(t,0,h+1.702,q*15.044,.198,3.347,.347,white);
    trim(t,0,h+3.38,q*13.768,.17,.192,2.749,white);
    trim(t,0,h+3.417,q*12.313,1.898,1.089,.082,0xdfdcd2);
    t.band(0,q*11.917,.269,.269,h+3.013,h+3.092,warmRed,16);
    for(let j=0;j<11;j++)trim(t,q*8.745,h+1.834,(j-5)*3.278,.08,3.781,.092,0x254b44);
    for(const level of [.53,1.637,2.65,3.716])trim(t,q*8.745,h+level,0,.058,.061,32.78,0x395d53)
   }
  }
 }
 const warmRed=0xaa4837;
 const archTower=[887.141,2146.51,24.995,21.328,-.668];
 const hall=[[822.7,2041.2],[891.71,2041.2],[913.55,2046.21],[915.7,2098.21],[909,2110.38],
  [883.91,2121.1],[839.2,2133.4],[826.4,2128.37],[821.76,2084.91]];
 function south(d){
  put(d,'arcade','砂之船 · 临街拱廊',867.36,2084.8,33.761,5,hall,arcadePhoto,
   '炎黄国际 · 北立面、弧形顶盖及过街廊桥按实拍估绘',{alias:'砂之船奥莱 砂之船艺术商业广场 拱廊'});
  const [x,z,...r]=archTower;
  put(d,'blue','悠谷大厦',x,z,166.53,40,oval(x,z,...r),orbitPhoto,
   '上秦淮酒店外景与区域航拍 · 圆弧玻璃塔，层数和轮廓为目测',{alias:'悠谷大厦 砂之船东南塔楼'});
  southWest(d)
 }
 function outer(s){
  if(s.b.yougu==='arcade')arcade(s);
  else if(s.b.yougu==='blue')highrise(s);
  else westEnd(s)
 }
 function highrise(s){
  const [,,a,b,az]=archTower;
  s.base=1.301;s.b.y=s.base+s.b.h;
  const h=s.b.h,f=at(s,s.x,s.z,az),n=60,step=(h-4.921)/40;
  const ellipse=(u,v)=>[Math.cos(2*PI*u/n)*(a+v),Math.sin(2*PI*u/n)*(b+v)];
  const loop=v=>Array.from({length:n},(_,j)=>ellipse(j,v));
  const p=loop(0);
  f.mass(p,-2.441,h+2.441,0,0x2f495a,0x728084);
  for(let j=0;j<n;j++){
   const [x,z]=ellipse(j,.06),[u,v]=ellipse(j+1,.06),A=Math.atan2(z-v,x-u);
   const t=setAxis(f,(x+u)*.5,(z+v)*.5,A),w=Math.hypot(u-x,v-z);
   WirelessValley.pane(t,0,.014,w+.039,0,h,1,40,[0xa2c8db,0x91b7d8,0x9abbdb][j%3]);
   const a=j%5===0?.214:.092;
   trim(t,0,h*.5,.087,a,h+.153,.188,j%4===1?0x6e8698:0x53718a);
   for(let i=0;i<5;i++){
    if((13*j+3*i)%6>2)continue;
    const y=(8*i+3.725)*step;
    trim(t,w*.304,y,.156,.242,6.737*step,.25,(i+j)%3===1?0xacbcc2:0x708594)
   }
   // The two offset service belts do not encircle the whole cylinder.
   if(j%30<23)for(let q of [.422,.74])trim(t,0,h*q,.182,w+.02,1.776,.174,0x274052);
   if(j%15<6){
    const lower=(10-j%15)*step;
    trim(t,0,lower*.5,.193,w+.017,lower,.169,0x254058);
    for(let k=1;k<7-j%15;k++)trim(t,0,k*step+.297,.291,w*.516,1.178,.086,0x748995)
   }
   const roof=h+.97+1.663*Math.cos(PI*2*j/n);
   trim(t,0,h-.379,.231,w+.052,.376,.425,0x909fa6);
   trim(t,0,(roof+h-2.24)*.5,.17,w+.026,roof-h+2.261,.122,0x506c7f);
   trim(t,0,roof,.179,w+.228,.274,.377,cool)
  }
  f.post(0,h+1.447,0,15.715,2.883,0x939b9c);
  f.post(0,h+2.945,0,14.44,.117,0xb5b5ad);
  for(const [lo,hi]of [[.116,5.686],[6.07,6.527]])f.belt(loop(.328),loop(.44),lo,hi,lo>5?stone:0x345465);
  for(let j=0;j<n;j+=2){
   const [u,v]=ellipse(j,.57);f.post(u,3.228,v,.136,6.539,cool)
  }
 }

 const brick=0xb16855,rust=0x9c5647,rose=0xbb7965;
 function arches(t,width,M,spans){
  // Build the spandrel above each clear aperture, with a curved intrados
  // and recessed glazing. The north-east opening has a real bridge through it.
  const N=44;
  function vertex(u,h,z=0){return t.v(u,h,z)}
  function wall(x,y,a,b,H,K,c){
   t.tops.quad(vertex(x,y),vertex(a,b),vertex(a,K),vertex(x,H),c,1,1,t.i);
   t.tops.quad(vertex(x,y,-1.762),vertex(a,b,-1.762),vertex(a,K,-1.762),vertex(x,H,-1.762),rust,1,1,t.i);
   t.tops.quad(vertex(x,y,-1.762),vertex(a,b,-1.762),vertex(a,b),vertex(x,y),0x804a3e,1,1,t.i);
   t.tops.quad(vertex(x,H,-1.762),vertex(a,K,-1.762),vertex(a,K),vertex(x,H),0xd59577,1,1,t.i);
   if(y<3.173&&b<3.173)recordPrism(t,box((x+a)*.5,-.812,a-x+.131,1.973),-2,Math.max(H,K))
  }
  for(const [x,w,h,level=0]of spans){
   const extent=u=>h*Math.sqrt(Math.max(0,1-((u-x)/(w*.5))**2));
   for(let j=0;j<22;j++){
    const u=x-w*.5*Math.cos(j*PI/22),v=x-w*.5*Math.cos((j+1)*PI/22);
    const y=extent(u)+level,z=extent(v)+level;
    wall(u,y,v,z,M(u),M(v),j===0||j===21?0xb47159:brick)
   }
   for(let d=0;d<(w>20?4:2);d++){
    const q=w*.5+.289*d;
    const at=a=>[x+q*Math.sin(a),level+(h+.349*d)*Math.cos(a),.128+d*.087];
    for(let j=0;j<24;j++)brace(t,at((j-12)*PI/24),at((j-11)*PI/24),d?.12:.145,j%3?0xc48971:rose,6)
   }
   if(level>0){
    t.block(x,-.944,w,1.841,-2.91,level+2.854,0,rust,0xad7660)
   }else{
    trim(t,x,4.103,-3.428,w+.114,9.413,.18,black);
    WirelessValley.pane(t,x,-3.203,w+.11,-.362,h+.351,Math.ceil(w/4.12),Math.ceil(h/4.578),0xa6c4cd);
    for(let i=0;i<=w/1.641;i++)trim(t,x-w/2+i*1.641,h*.5,-3.019,.113,h,.164,metalColor);
    for(let i=0;i<h;i+=4.175)trim(t,x,i,-3.048,w,.128,.272,coal);
    trim(t,x,4.329,-1.841,w*.891,.417,2.684,metalColor);
    for(let j=-1;j<=1;j++)trim(t,x+j*1.488,1.799,-1.42,1.39,3.827,.212,0x385461);
    t.box(x,1.54,-1.694,4.81,4.782,.144,0x293951);
    recordPrism(t,box(x,-3.181,w,.61),-1.631,h+.258)
   }
  }
  for(let j=0;j<=spans.length;j++){
   const left=j?spans[j-1][0]+spans[j-1][1]*.5:-width*.5;
   const right=j<spans.length?spans[j][0]-spans[j][1]*.5:width*.5;
   if(right<=left)continue;
   for(let k=0;k<3;k++){
    const x=lerp(left,right,k/3),u=lerp(left,right,(k+1)/3);
    wall(x,-1.881,u,-1.881,M(x),M(u),brick)
   }
  }
  for(let j=0;j<N;j++){
   const x=width*((j+.54)/N-.5),h=M(x);
   const hit=spans.find(([a,w])=>Math.abs(a-x)<w*.5+.168);
   let rise=hit?hit[2]*Math.sqrt(Math.abs(1-((x-hit[0])/(hit[1]*.5))**2))+(hit[3]||0):0;
   for(let u=0;u<2;u++){
    let y=h-1.461-(j*(u+6)*7%17)*.676;
    if((u+j)%3!==0||y<rise+1.74||y<3)continue;
    const w=.504+.182*(j%5);
    trim(t,x,y,.07,w+.231,w+.167,.198,rust);
    trim(t,x,y,.185,w,w,.142,0x432f28);
    trim(t,x,y+.54*w,.268,w+.148,.077,.299,rose);
    trim(t,x,y-.54*w,.284,w+.151,.068,.319,0xbf8369)
   }
   for(let y=rise+1.48+((j+4)%5)*.172;y<h-.54;y+=1.617){
    const l=1.118+(j%3)*.279;
    trim(t,x,y,.017,l,.029,.048,((j+Math.round(y))%3?0xbf8063:0x955447))
   }
  }
 }
 function roundWindows(s,p,y,H,tint){
  for(let j=0;j<p.length;j++){
   const [u,v]=p[j],[x,z]=p[(j+1)%p.length],w=Math.hypot(x-u,z-v);
   const a=Math.atan2(v-z,u-x),f=setAxis(s,(x+u)/2,(z+v)/2,a);
   WirelessValley.pane(f,0,.073,w+.041,y,H,w/3.139,(H-y)/4.52,tint);
   trim(f,w*.5,(y+H)/2,.159,.108,H-y,.211,coal)
  }
 }
 function arcade(s){
  s.base=1.524;s.b.y=s.base+s.b.h;
  const p=[[828.5,2045.516],[891.41,2045.516],[891.41,2059.063],[909.337,2059.063],
   [912.168,2096.141],[905.229,2107.31],[885.57,2116.311],[835.77,2126.419],[828.5,2120.073]];
  s.mass(rel(s,p),-2.246,23.079,0,0x3d4e56,0x809073);
  const north=at(s,868.323,2041.583,PI);
  // Keep the gallery's last raised landing inside the eastern portal.
  const level=9.667-s.base;
  arches(north,87.61,u=>Math.max(17.007,18.963+5.336*Math.cos((u+.779)*.091)),
   [[-34.609,12.596,6.859,level],[-15.343,13.416,9.751],[5.937,16.923,11.68],[28.716,14.11,9.629]]);
  for(const q of [-1,1])north.box(-34.609+q*7.643,13.135,-.633,1.529,9.366,1.451,brick);
  north.box(-34.609,17.33,-3.981,15.419,1.893,7.988,brick);
  north.box(-34.609,18.891,-.333,15.622,3.378,1.443,0x273f53);
  lab(north,'砂之船奥莱',-34.609,19.357,.391,12.794,1.722,'#efc1ac');
  lab(north,'OUTLETS',-34.609,18.024,.396,10.391,1.282);
  for(let j=0;j<8;j++)north.box(-34.61+(j-3.5)*1.524,11.981,-17.27,.194,9.273,.274,0x3d4849);
  const west=at(s,824.55,2081.3,PI/2);
  arches(west,79.677,u=>21.344+2.522*Math.cos(.149*u),
   [[-24.676,21.449,13.638],[-1.112,15.671,9.803],[22.143,16.431,11.175]]);
  const east=at(s,914.284,2081.11,-PI/2);
  arches(east,54.107,u=>21.343-4.247*Math.cos(.095*u-.23),
   [[-16.317,13.844,8.142],[2.481,16.673,9.273],[19.47,8.165,7.67]]);
  const f=at(s,864.783,2078.463,.918);
  const lower=oval(0,0,40.333,30.76,0);
  f.mass(lower,19.905,10.325,0,coal,0x8f9799);
  roundWindows(f,lower,20.08,30.269,0x92a6b3);
  const ring=oval(0,0,41.757,32.43,0);
  f.belt(ring,ring,30.128,30.854,0x495661);
  f.cap(ring,30.854,0xc7c7c4);
  // Offset oval lantern and the dark triangular opening in the silver roof.
  const lantern=oval(12.238,2.636,13.573,9.358,.208);
  f.belt(lantern,lantern,30.829,31.712,0x717e86);f.cap(lantern,31.712,0xe5e2d8);
  for(let i=-4;i<=4;i++)trim(f,12.11+i*2.207,31.758,2.603,.32, .075,13.151-.298*i*i,0x5c7077);
  const sky=[[-28.67,-1.212],[-22.95,-10.722],[-19.026,-10.918],[-8.183,-3.662],[-7.799,-.882],[-11.927,11.641],[-14.031,12.981],[-22.113,9.953],[-28.798,2.286]];
  f.cap(sky,30.904,0x435055);
  for(let j=0;j<sky.length;j++){
   const [x,z]=sky[j],[u,v]=sky[(j+1)%sky.length];
   brace(f,[x,30.923,z],[u,30.923,v],.14,cool)
  }
  for(let i=0;i<6;i++)trim(f,-23.684+2.57*i,30.926,.537,.061,.076,12.514,0x7d8a8b);
  const roof=at(s,905.14,2088.37,-.063);
  roof.block(0,0,17.751,57.54,19.866,1.194,0,0x6f7675,0x64804a);
  for(const q of [-1,1])trim(roof,q*8.84,21.341,0,.241,.827,57.565,white);
  const entry=at(s,856.348,2119.354,-.1896);
  arches(entry,60.076,u=>22.679-2.615*Math.cos(.129*u),[[-18.137,13,9.165],[6.375,26.146,16.328]]);
  const f2=at(s,902.518,2110.608,-.628);
  arches(f2,33.114,u=>22.613-1.931*Math.cos(.109*u),[[-4.137,17.297,9.825],[10.632,8.23,6.413]]);
  const g=at(s,824.277,2052.646,PI/2);
  g.box(0,21.415,-2.127,20.86,6.737,1.451,0x2f4049);
  lab(g,'砂之船奥莱',0,22.591,-1.29,17.255,2.979,'#fbefea');
  lab(g,'OUTLETS',0,20.046,-1.292,16.109,2.664);
  north.box(-34.61,11.884,-15.777,14.152,7.489,.482,0x2a414e);
  WirelessValley.pane(north,-34.61,-15.496,13.224,8.127,14.911,4.827,1.782,0xc7d6dc);
  for(const q of [-1,1]){
   trim(north,-34.61+q*4.825,9.266,-15.064,2.918,2.282,.456,metalColor);
   trim(north,-34.61+q*4.825,10.464,-15.071,3.11,.192,.512,bronze);
   for(let u of [-1,1]){
    const x=-34.61+q*4.825+u*.681;
    WirelessValley.pane(north,x,-14.823,1.302,8.19,10.364,1,1,0xadc9dd);
    trim(north,x-u*.521,9.162,-14.742,.046,.692,.094,white)
   }
  }
  for(let j=0;j<=6;j++){
   trim(north,-34.61+(j-3)*2.19,11.405,-15.403,.124,6.339,.168,pewter);
   trim(north,-34.61+(j-3)*1.873,11.969,-11.38,.321,.132,6.273,0x626c68)
  }
  trim(north,-34.61,11.491,-15.342,13.083,.143,.129,cool);
  for(let j=-2;j<=2;j++){
   trim(north,-34.61+j*2.413,14.764,-11.237,.13,.13,6.667,0xefd7af);
   trim(north,-34.61+j*2.413,14.81,-11.237,.231,.143,6.783,metalColor)
  }
  trim(north,-34.61,14.973,-12.352,14.848,.27,7.796,stone);
  arcadeLink(s)
 }

 // The two upper galleries cross a narrow outdoor street. Arcades are
 // open at pavement level. Above the span the landscaped roof is indicative.
 function arcadeLink(s){
  const t=at(s,806.74,2088.017,-.769);
  t.box(0,11.054,0,61.82,1.381,8.13,stone);
  for(let q of [-1,1]){
   trim(t,0,11.663,4.019*q,62.1,.346,.447,bronze);
   trim(t,0,12.318,4.017*q,62.1,.871,.168,0x819da9);
   trim(t,0,12.87,4.017*q,62.17,.084,.117,pewter);
   for(let j=-16;j<=16;j++)trim(t,j*1.849,12.256,4.127*q,.061,1.18,.08,metalColor);
   t.post(18.131*q,5.056,0,.475,11.536,cool)
  }
  const pts=Array.from({length:15},(_,i)=>[766.03+4.383*i,2198.219-3.497*i+8.43*Math.cos(i*.337)]);
  for(let i=1;i<pts.length;i++){
   const [a,b]=pts[i-1],[x,z]=pts[i],l=Math.hypot(x-a,z-b),F=at(s,(x+a)*.5,(z+b)*.5,Math.atan2(z-b,x-a));
   F.box(0,8.476,0,l+.717,.938,8.178,0x9e8469);
   for(let q of [-1,1]){
    trim(F,0,9.48,q*3.989,l+.812,.977,.148,0x7a919c);
    trim(F,0,10.008,q*3.989,l+.776,.101,.117,cool)
   }
   if(i===4||i===9)for(let q of [-1,1])brace(F,[0,-1.118,0],[0,8.216,q*3.42],.47,coal,8)
  }
 }
 // Roof lines estimated from the NW/SE oblique pair. The heights of the
 // winding light slots are sampled on each curved exterior strip.
 const palePlan=[[350.6,2221.7],[350.8,2208.2],[361.4,2194.8],[375.4,2189.8],[408.8,2188.5],
  [426.2,2191.8],[441.1,2200.3],[536.6,2304.3],[546.6,2320.6],[545.8,2334.8],
  [537.3,2345.5],[495.8,2371.4],[483.4,2370.7],[471.5,2362.7],[363.6,2240.8]];
 const artPlan=[[561.31,2195.41],[605.77,2190.11],[636.32,2172.73],[679.54,2176.1],[719.77,2190.51],
  [743.66,2190.611],[778.01,2178.424],[791.54,2186.22],[793.34,2211.551],[778.612,2232.345],
  [749.123,2247.711],[704.159,2263.733],[673.247,2265.227],[620.42,2253.3],[602.41,2250.91],
  [570.461,2218.442]];
 function softened(p,rounds=2){
  for(let k=0;k<rounds;k++)p=p.flatMap(([x,z],j)=>{
   const [u,v]=p[(j+1)%p.length];return [.159,.841].map(t=>[x+(u-x)*t,z+(v-z)*t])
  });
  return p
 }
 function southWest(d){
  put(d,'shops','砂之船 · 艺术商业广场',681.14,2217.212,33.654,5,softened(artPlan),arcadePhoto,
   '砂之船商业广场 · 红砖曲面和银色天窗据实景估绘');
  put(d,'hub','悠湖大楼',596.381,2209.967,77.428,19,softened(box(596.381,2209.967,38.82,27.711)),
   mallPhoto,'2018 年地名公告及片区航拍 · 长条白色塔楼，层高和玻璃分格推定');
  put(d,'bay','悠湖湾购物公园',447.47,2274.34,30.38,6,softened(palePlan),mallPhoto,
   '悠湖湾 · 航拍和施工实景，曲线表皮与狭长采光带按照片估绘',{alias:'悠湖湾 购物公园 配套商业 Joy Harbour'});
  put(d,'bay-high','悠湖湾 · 塔楼',401.721,2212.327,61.32,14,box(401.721,2212.327,40.12,28.84),mallPhoto,
   '悠湖湾 · 西北侧高出裙房的方形楼，标高推定')
 }
 function westEnd(s){
  const kind=s.b.yougu;
  s.base=kind==='bay'||kind==='bay-high'?3.189:1.766;s.b.y=s.base+s.b.h;
  if(kind==='bay')ribbons(s);
  else if(kind==='shops')atrium(s);
  else paleTower(s,kind==='hub')
 }
 function paleTower(s,high){
  const w=high?38.78:40.13,v=high?27.47:28.83,h=s.b.h,y=high?18.9:30.36;
  const p=rel(s,s.b.p[0]);
  s.mass(p,high?-2.842:y,h+(high?2.842:-y),0,high?0x344755:blue,0x979a98);
  const n=high?14:8;
  roundWindows(s,p,y,h,high?0xc5d9de:0xb3cfe7);
  if(high){
   for(let j=0;j<p.length;j++){
    const [x,z]=p[j],[a,b]=p[(j+1)%p.length],l=Math.hypot(x-a,z-b);
    const t=setAxis(s,(x+a)*.5,(z+b)*.5,Math.atan2(z-b,x-a)),m=Math.ceil(l/2.874);
    for(let i=0;i<m;i++)trim(t,l*(i/m-.5),.5*(h+y),.237,.126,h-y,.353,white)
   }
   for(let j=0;j<=n;j++){
    const a=lerp(y,h-.612,j/n);
    s.belt(p.map(([x,z])=>[x*1.033,z*1.039]),p.map(([x,z])=>[x*1.033,z*1.039]),a-.426,a+.484,0xcfd4d3)
   }
  }else{
   for(let q of [-1,1]){
    for(let k=0;k<=10;k++)trim(s,w*(k/10-.5),(h+y)*.5,q*(v*.5+.22),.227,h-y,.361,cool);
    for(let k=0;k<=7;k++)trim(s,q*(w*.5+.21),(h+y)*.5,v*(k/7-.5),.386,h-y,.287,white)
   }
   for(let k=0;k<=n;k++){
    const a=lerp(y,h-.522,k/n);
    trim(s,0,a,0,w+1.5,1.042,v+1.473,white);
    trim(s,0,a-.452,0,w+1.586,.171,v+1.537,pewter)
   }
   trim(s,0,h,.041,w+.961,3.655,v+1.13,0xded9d0)
  }
  for(let j=0;j<4;j++){
   const t=setAxis(s,0,0,j*PI*.5),w1=j%2?v:w,v1=j%2?w:v;
   t.box(0,h+1.941,v1*.5-.096,w1,.757,.32,white)
  }
  s.block(2.317,2.45,14.918,10.371,h+1.344,2.759,0,0xaaa89f,0xc7c4b9);
  for(let j=0;j<3;j++)s.box(-12.816,h+2.697,(j-1)*5.978,5.548,2.786,4.882,pewter)
 }
 function ribbons(s){
  const p=rel(s,s.b.p[0]),h=s.b.h;
  const inner=p.map(([x,z])=>[x*.966,z*.965]);
  s.mass(inner,-3.319,h+3.319,0,0x415867,0xb4aea4);
  roundWindows(s,inner,-.721,h,0xacc5de);
  const skin=(x,z)=>{
   const u=.6615*x+.7498*z,v=-.7498*x+.6615*z;
   const down=t=>Math.exp(-t*t);
   const low=3.87+6.551*down((u-68)/30)+2.51*down((u+85)/23);
   const A=11.21+1.578*Math.sin(u/27.5),a=3.61*down((u+8)/31.254)*clamp((v+28)/47,0,1);
   const B=23.71-7.83*down((u-49)/55.22)-2.111*down((v+50)/17.681)*Math.sin(u/36);
   const b=clamp(3.757-5.815*down((u-34)/28.13)*clamp((v-14)/18.5,0,1),0,4.14);
   return [low,A,A+a,Math.max(A+a+.363,B),Math.max(A+a+.396,B+b),h+1.681]
  };
  const c=[0xe4dace,0xe9e2d6,0xe2dcd2];
  for(let j=0;j<p.length;j++){
   const [x,z]=p[j],[a,b]=p[(j+1)%p.length],n=Math.ceil(Math.hypot(a-x,b-z)/2.237);
   function section(k){
    const u=lerp(x,a,k/n),v=lerp(z,b,k/n);
    return skin(u,v).map(y=>s.v(u,y,v))
   }
   let prev=section(0);
   for(let k=1;k<=n;k++){
    const t=section(k);
    for(let q of [0,2,4]){
     const r=q/2;
     s.tops.quad(prev[q],t[q],t[q+1],prev[q+1],c[r],1,1,s.i);
     const back=([u,y,v])=>[s.x+(u-s.x)*.96,y,s.z+(v-s.z)*.96];
     for(let k of [q,q+1])s.tops.quad(prev[k],t[k],back(t[k]),back(prev[k]),k===5?0xbdbbb6:0x979a98,1,1,s.i);
     const A=prev[q].slice(),B=prev[q+1].slice();A[1]-=s.base;B[1]-=s.base;
     trim(s,A[0]-s.x,.5*(A[1]+B[1]),A[2]-s.z,.024,B[1]-A[1],.027,0x999797)
    }
    prev=t
   }
  }
  const t=at(s,448.639,2273.828,-.715);
  for(const [z,w,d] of [[-41.322,9.112,14.486],[-18.321,7.213,9.511],[4.465,7.331,13.06],[37.49,9.76,17.973]]){
   const ring=oval(0,z,w,d,0,32);t.belt(ring,ring,h+.158,h+1.154,0x9d9180);
   t.cap(ring,h+1.154,0xceebef);
   for(let i=-4;i<=4;i++)trim(t,w*i/5,h+1.256,z,.142,.161,2*d*Math.sqrt(1-(i/5)**2),white)
  }
  for(const q of [-1,1])for(let k=0;k<10;k++){
   const x=q*23.149,z=k*12.221-55;
   trim(t,x,h+.854,z,7.884,1.72,5.356,0x949698);
   for(let j=0;j<3;j++)t.post(x+(j-1)*2.341,h+1.758,z,.993,.139,0x626e70)
  }
 }
 function atrium(s){
  const h=s.b.h,p=rel(s,s.b.p[0]);
  const core=p.map(([x,z])=>[x*.954,z*.90]);
  s.mass(core,-3.815,h+1.911,0,0x2e444b,0xbabbb5);
  roundWindows(s,core,.234,h-1.922,0xb4d4ee);
  for(const [x,z,a,w]of [[716.374,2257.385,-.273,80.242],[669.36,2260.329,.272,24.128],
   [766.388,2239.512,-.511,34.736],[789.21,2213.13,-1.267,34.548]]){
   const f=at(s,x,z,a);
   const large=w>45;
   arches(f,w,u=>22.647+2.748*Math.cos(.102*u),large?[[-29.3,11.396,8.026],[-3.668,31.106,17.488],[26.442,14.13,9.621]]:[[0,w*.477,13.649]])
  }
  // Public shopping concourse is outside the playable interior. The white
  // roof above it is punctured by the long south-facing ribbon skylights.
  const path=p.map(([x,z])=>[x-11.728,z+1.077]).filter(([x])=>x> -97);
  s.belt(path,path,h-2.165,h-1.471,0x828686);s.cap(path,h-1.471,0xdfd9cd);
  for(let [x,z,w,l,a]of [[680,2200,11.491,6.817,.667],[711.663,2236.393,13.719,6.773,-.135],
    [703.271,2182.392,20.213,7.647,.301],[770.844,2220.664,16.922,10.418,-.871]]){
   const t=at(s,x,z,a),b=oval(0,0,w,l,0,24);
   t.belt(b,b,h-1.833,h-.596,0x506771);
   t.cap(b,h-.596,0xccdbd8);
   for(let j=-4;j<=4;j++)trim(t,j*w/5,h-.517,0,.121,.163,2*l*Math.sqrt(1-j*j/25),0x8c999f)
  }
  const f=at(s,661.656,2171.273,.884);
  f.box(0,11.673,0,70.721,1.157,8.231,0xb08767);
  for(let q of [-1,1]){
   f.box(0,12.765,4.027*q,70.639,1.034,.168,0x8b9fa1);
   f.box(0,13.33,4.033*q,70.861,.121,.142,metalColor)
  }
 }
 return {prepare,markings,paint,clear,shade,build}
})();
