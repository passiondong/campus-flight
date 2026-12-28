'use strict';
// The facing hotel and apartment at the east end of Youhu. Footprints in the
// game's local metre grid. Compensate for the tall buildings' apparent roof
// displacement by measuring the low corners at the lake and the boulevard.
// Source images remain links in the field notes, never texture material.
const EastLake=(()=>{
 const done=new WeakSet();
 const photos='https://yhia.com.cn/prodetail/id/28';
 const warm=0xbf5437,terra=0xd76845,umber=0x853d2f,ochre=0xd5a431,white=0xe1dfd7,
  pewter=0xa8abac,metal=0x455564,ink=0x263747,tin=0x738891,clearBlue=0x96c3da;
 const frontage=[[832.8,1939.2],[849.3,1931.4],[869.3,1931.1],[878.6,1948.3],
  [861.1,1956.7],[840.1,1957]];
 const flats=[[868.1,1876.3],[868.3,1858.3],[894.2,1822.9],[918.4,1822.9],
  [918.4,1840.6],[904.9,1840.9],[884.6,1867.8],[885.5,1876.6]];
 const dorm=[[861.9,1874.5],[861.7,1855.1],[889.8,1816.8],[925.7,1817.2],
  [925.7,1846.9],[908.8,1847.4],[890.6,1871.4],[891.2,1880.8],[871.8,1881.2]];
 const retail=[[846.6,1898.8],[869.2,1869],[894.9,1888.3],[896.6,1926.2],
  [903.9,1936.7],[909.3,1949.2],[903.4,1958.8],[879.7,1958.7],[863,1934.9],[837.8,1903.6]];
 const face=.91049;
 const exits=[
  // No. 1 leads into the building. Only its street-level vestibule and
  // blue suspended sign are shown. The other three have timber screens.
  [1,1047.13,1934.852,.8963,6.63,7.28],
  [2,946.89,1930.61,Math.PI-.018,6.427,18.615],
  [3,948.37,2071.873,-.063,6.522,18.948],
  [4,1027.44,2073.525,-.0532,6.485,18.913]
 ];
 const square=(x,z,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+w*a/2,z+d*b/2]);
 const scale=p=>Math.abs(p.reduce((v,[x,z],i)=>v+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))/2;
 const trim=(s,x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const pathA=[[946.65,1918.42],[940.02,1918.62],[939.57,1940.68],[943.8,1951.7],[951.23,1960.37],[951.35,1976.754],[969.55,1976.921]],
  pathB=[[1042.513,1938.591],[1038.2,1943.96],[1006.3,1956],[996.79,1977.064],[978.14,1977.002],[969.55,1976.921]],
  pathC=[[1028.1,2086.41],[1035.87,2083.41],[1036,2041.64],[1014.4,2024.95],[997.94,2024.04],[973.8,2023.83]],
  pathD=[[949.21,2084.247],[940.411,2083.18],[939.77,2044.486],[951.792,2023.65],[973.8,2023.83]];
 function prepare(d,paths){
  if(done.has(d)||!d.valley||d.roads[707]?.[4]!=='悠湖环湖步道')return;
  done.add(d);
  const put=(kind,n,x,z,h,l,p,more={})=>d.b.push({
   id:'seu-youhu-'+kind,x,z,n,h,l,k:'edu',s:0,i:1,p:[p],a:scale(p),roof:'',
   sourceUrl:photos,sourceLabel:'炎黄国际 · 悠湖东岸酒店及公寓，折线体量、色彩与入口据实景估绘',
   eastLake:kind,...more
  });
  put('hotel','南京上秦淮假日酒店',855.168,1944.3,89.92,23,frontage,{alias:'紫金假日酒店 Holiday Inn 悠湖东岸'});
  put('east','悠湖东岸 · 服务式公寓',893.838,1848.74,98.364,29,flats,{alias:'上秦淮 公寓 北塔'});
  put('lobby','假日酒店 · 临湖门厅',866,1906.23,22.45,6,retail,{alias:'假日酒店入口 湖畔落客区 秣周路 人行天桥'});
  // This former distant block covers both the stair roof and the vents.
  // Retain all neighbouring perimeter buildings east of Shuanglong Avenue.
  d.backdrop=d.backdrop.filter(a=>a[0]!=='glob-1465873');
  for(const [n,x,z,az,w,l]of exits){
   const a=new Site({x,z},-1,null,null,null,az);
   const link=n===3?'秣周东路站3号口20220731.jpg':'Exit_No._'+n+'_of_Mozhoudonglu_Sta._of_Nanjing_Metro_Line_3_20250517.jpg';
   put('exit'+n,'秣周东路站 · '+n+' 号口',x,z,n===1?5.77:5.265,1,square(0,0,w,l).map(t=>a.pt(...t)),{
    k:'cover',alias:'地铁3号线 秣周东路地铁站 '+n+'号口',az,mozhou:{n,az,w,l,pit:n!==1},
    sourceUrl:'https://commons.wikimedia.org/wiki/File:'+link,
    sourceLabel:'维基共享资源 · '+(n===3?'2022':'2025')+' 年'+n+'号口实拍，'+(n===1?'室内指示牌可见，沿街门洞推定':'地面入口示意，站厅不开放')
   })
  }
  // Keep the four original approaches and turn them around the stairwells
  // to meet the visible zebra crossings. No change to the traffic graph.
  for(const [i,p]of [[667,pathA],[668,pathB],[669,pathC],[670,pathD],
    [710,[[940.03,1925.55],[924.85,1925.55],[906.23,1912.18],[899.46,1904.35],[896.83,1897.71]]]]){
   const a=d.roads[i];if(a?.[0]!=='walk')continue;
   a[2]=p.map(t=>t.slice());paths.set(a[2],'seuStone')
  }
  d.trees=d.trees.filter(([x,z])=>!clear(x,z))
 }
 function clear(x,z){
  if(x<812||x>1062||z<1805||z>2099)return false;
  return z<1978&&x<959&&x>Math.max(820,840-(z-1855)*.334)||x>919&&z<2098&&z>1903||
   x>811&&z>1935&&z<=1979||x>883&&x<944&&z>1975&&z<2067
 }
 function paint(c){
  poly(c,[[[813,1944],[834.7,1882],[859.65,1838.9],[892.6,1809.25],[933,1811],[944.8,1868],
   [952.5,1898.12],[951.02,1949.62],[938.72,1974.34],[810.3,1972.98]]],'#cec8bd');
  road(c,[[824.125,1986.71],[821.49,1965.12],[823.64,1945],[833.277,1924.91],[838.314,1922.325],
   [842.037,1927.621],[827.614,1940.79],[827.495,1958.183],[843.762,1969.583],[881.432,1969.323],
   [907.335,1956.623],[917.994,1937.384],[917.771,1853.369]],7.918,'#818889');
  poly(c,[[[933.95,1905],[955.7,1905.36],[954.5,1964],[933.6,1964]]],'#b4b5b0');
  for(const [a,b,w,h]of [[945.32,2074,22.472,45],[1028,2072,21,44],[1041,1941,26,24]])poly(c,[square(a,b,w,h)],'#bbb8ae')
 }
 function shade(add){
  const tree=(x,z,r=89)=>add(x,z,r,4);
  for(let j=0;j<9;j++){
   tree(827.7+2.96*j,1916.763-9.73*j,68+(j*9)%37);
   tree(812.46+7.91*j,1975.7+.045*j,85+j%4*10)
  }
  for(let j=0;j<7;j++)tree(942.719-j*.093,1899.64-j*11.17,86+j%3*10);
  for(const x of [891.261,922.68,928.62,935.824])tree(x,1974.33,86);
  for(let [x,z]of [[928,1964.7],[935,1943],[909,1901],[906,1891],[899,1885],[845,1902],
   [829.52,1948.79],[825.82,1964.1],[945.9,2051.7],[1021,2082],[1020.2,2076.6],
   [1018,2090],[1041,2077],[1048,2070],[1033,2052],[1007,2055],[1038,1934]])tree(x,z)
 }

 // Timber reveals, dark horizontal ventilation blades, tactile strip,
 // dismantlable stainless barrier and roof flashing at the street exits.
 function entrance(s){
  const {n,w,l,pit}=s.b.mozhou,r=w*.5,d=l*.5;
  const b=height(...s.pt(0,d))+(n===2?.341:.133);
  s.base=b;s.b.y=b+s.b.h;
  const pad=new Batch(),al=0xd1d2ca,cedar=0xa77851,graphite=0x2f343b;
  groundPatch(pad,...s.pt(0,d+3.116),w+4.267,9.441,s.angle,.056,0xbebbb1);
  for(let i=0;i<13;i++)groundPatch(pad,...s.pt(0,d+1.733+i*.421),.436,.413,s.angle,.074,0xd1c29d);
  for(let i=0;i<27;i++)groundPatch(pad,...s.pt((i-13)*.323,d+1.327),.233,.053,s.angle,.087,0x484e4d);
  pad.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,false);
  if(!pit){
   s.block(0,0,w,l,-.663,.68,0,0x8e9191,0xb2aeaa);
   s.block(0,-d+.1,w,.34,-.2,5.72,0,0xb1aca3,al);
   for(let q of [-1,1]){
    s.box(q*(r-.248),2.64,0,.528,5.893,l,0xa9a39a);
    s.box(q*(r-.56),.183,0,.121,.365,l+.012,0x3f484a);
    for(let j=1;j<7;j++)trim(s,q*(r-.515),j*.565,0,.04,.02,l,0x827970);
    s.box(q*2.15,1.943,-1.011,.212,3.976,3.893,al)
   }
   s.box(0,4.351,0,w,1.825,l,0xc9c3b6);
   for(let j=0;j<31;j++)s.box(0,3.401,d-.185-j*.228,w-.765,.091,.098,metal);
   s.box(0,2.965,d-.495,w-1.209,.693,.172,graphite);
   SEUMetro.sign(s,d-.397,n,2.966,w-1.28);
   s.box(0,3.89,d+.052,w+.217,.182,.431,tin);
   s.box(0,3.536,-.994,4.36,.586,.376,0x151820);
   s.box(0,2.433,-d+.326,4.624,.196,.225,0x334746);
   s.sign('←  乘车',-.113,1.844,-d+.392,1.579,.439,'#292827');
   return
  }
  const deck=d-1.619;
  s.box(0,-.259,deck,w-.285,.525,3.497,0xb3b1ac);
  addShape(square(0,deck,w-.274,3.5).map(p=>s.pt(...p)),b-.685,b+.004,()=>b+.004);
  SEUMetro.flight(s,0,w,l,true);
  if(n===2)s.stairs(0,d+.328,w+.422,.004,3,.397,2.925);
  for(let i=0;i<8;i++)trim(s,(i-3.5)*.058,.012,d-1.508,.027,.019,3.164,0xc6bba0);
  for(let i=-2;i<=2;i++)trim(s,i*1.118,.011,d-1.471,.018,.014,3.118,0x8a8780);
  const screens=new Batch();
  for(const q of [-1,1]){
   const x=q*(r-.221);
   s.box(x,.08,0,.43,.835,l,0x6d6457);
   s.box(x,2.36,d-.774,.45,5.048,1.638,cedar);
   for(let i=0;i<15;i++){
    const z=d-1.638-(l-1.93)*i/14;
    trim(s,x,2.58,z,.467,4.38,.257,i%2?0x9e7452:0x956946);
    trim(s,x+q*.181,2.577,z,.193,4.389,.143,0xbe946b)
   }
   recordPrism(s,square(x,0,.459,l),-.737,4.84);
   const p=(z,y)=>s.v(x,y,z);
   screens.quad(p(-d,.381),p(d,.381),p(d,4.916),p(-d,4.916),0xa0bad1);
   s.box(x,2.517,d+.062,.359,4.364,.129,white);
   trim(s,x,2.535,d+.143,.24,4.284,.051,graphite);
   s.box(q*(r-.512),1.622,d-.82,.115,.923,.485,white);
   trim(s,q*(r-.58),1.975,d-.823,.041,.121,.45,0x245383);
   for(let j=0;j<4;j++)trim(s,q*(r-.593),1.833-j*.18,d-.814,.015,.034,.327,0x575356)
  }
  if(n===4)s.box(0,2.427,-d+.043,w,.702,.12,al);
  else s.box(0,2.456,-d+.035,w-.29,4.99,.131,0x373535);
  for(let j=-3;j<=3;j++)s.box(j*.944,2.287,-d+.073,.229,4.639,.189,cedar);
  screens.quad(s.v(-r,.054,-d),s.v(r,.054,-d),s.v(r,4.943,-d),s.v(-r,4.943,-d),0x8d9fa9);
  recordPrism(s,square(0,-d,w,.316),-.776,4.84);
  screens.build(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.54,depthWrite:false,roughness:.24,metalness:.18}),false,false);
  s.box(0,4.827,0,w,.415,l+.13,tin);
  s.box(0,4.982,0,w+.142,.077,l+.247,metal);
  s.box(0,3.833,d-.103,w-.252,1.798,.359,0x252831);
  s.box(0,4.764,d+.111,w,.086,.242,al);
  s.box(0,2.884,d+.103,w-.08,.089,.171,white);
  for(let j=0;j<4;j++)trim(s,0,2.997+j*.129,d+.16,w-.354,.069,.245,0x63696c);
  trim(s,0,3.843,d+.137,w-1.16,.726,.228,0x13254a);
  SEUMetro.sign(s,d+.257,n,3.843,w-1.208);
  for(let i=0;i<31;i++)trim(s,(i-15)*.178,3.185,d-1.73,.146,.059,3.347,0xa78767);
  for(let j=-1;j<=1;j++)s.post(1.474*j,3.116,d-.885,.123,.088,0xfefcea);
  const side=n===3?-1:1;
  s.post(2.176*side,2.892,d-.571,.126,.214,0xd0ccbf);
  s.post(2.176*side,2.721,d-.571,.093,.129,0x39332f);
  if(n===4){
   s.box(-6.289,2.237,-11.473,7.937,5.13,9.411,0xa37955);
   s.box(-6.29,4.833,-11.473,8.074,.24,9.563,metal);
   for(let i=0;i<13;i++)s.box(-6.387,1.14+i*.235,-6.684,6.79,.14,.294,0x46423d)
  }
  if(n===3){
   for(let j=0;j<5;j++){
    trim(s,4.44,.196,d+.721-j*3.642,1.161,.695,3.28,0xc4966a);
    for(let k=0;k<5;k++)s.band(4.44,d+1.933-j*3.642-k*.626,.419,.303,.448,.841,0x57751d,8)
   }
   s.box(-4.45,.295,0,1.56,.777,l+.885,0x677640)
  }
 }

 const from=(s,x,z,a=0)=>setAxis(s,x-s.x,z-s.z,a);
 const near=(s,p)=>p.map(([x,z])=>[x-s.x,z-s.z]);
 function facade(s,p,fn){
  p.forEach(([x,z],i)=>{
   const [u,v]=p[(i+1)%p.length],w=Math.hypot(x-u,z-v);
   const t=from(s,(x+u)*.5,(z+v)*.5,Math.atan2(z-v,x-u));
   fn(t,w,i)
  })
 }
 function tower(s,apartment){
  s.base=apartment?-.779:.826;s.b.y=s.base+s.b.h;
  const p=apartment?flats:frontage,h=s.b.h,m=apartment?24:19,low=apartment?18.317:19.113;
  const step=(h-low)/m,steel=0x627b92;
  if(apartment){
   s.mass(near(s,dorm),-1.618,16.163,0,ink,0xb6aea2);
   facade(s,dorm,(t,w,i)=>{
    WirelessValley.pane(t,0,.033,w,-.016,14.026,Math.round(w/3.133),4,0xd6c6bd);
    for(let j=0;j<=4;j++)trim(t,0,3.488*j+.243,.262,w+.374,1.128,.681,warm);
    const n=Math.ceil(w/4.169);
    for(let i=0;i<=n;i++)trim(t,w*(i/n-.5),7.091,.225,.254,14.956,.713,i===n?umber:terra);
    for(let q of [-1,1])trim(t,q*(w*.5-.637),7.155,.215,1.416,14.833,.751,warm)
   });
   s.block(-.421,-.957,12.242,15.671,14.416,4.089,0,tin,metal);
   facade(s,p,(t,w,i)=>{
    const n=Math.ceil(w/5.442);
    for(let j=0;j<n;j++)t.box(w*((j+.5)/n-.5),16.38,-1.311,.914,4.31,1.342,metal)
   })
  }
  s.mass(near(s,p),apartment?low:-2,h-(apartment?low:-2),0,ink,0x879093);
  facade(s,p,(t,w,i)=>{
   const end=apartment?i===3||i===7:i===2||i===5;
   const n=Math.round(w/(apartment?3.167:3.515));
   const pane=(x,z,u,lo,hi,cols,rows,color)=>WirelessValley.pane(t,x,z,u,lo,hi,cols,rows,color);
   if(!apartment){
    pane(0,.053,w,-.434,low,n,4,0xbedaef);
    trim(t,0,5.367,.189,w+.297,.424,.541,white);
    for(let j=0;j<6;j++)trim(t,0,6.073+j*1.429,.494,w+.387,.222,.637,j%2?0xa17453:0xb18a5e);
    trim(t,0,14.364,.19,w+.227,.781,.491,white);
    for(let j=0;j<=n*2;j++)trim(t,w*(j/(n*2)-.5),9.255,.153,.09,19.271,.19,tin)
   }
   pane(0,.05,w,low,h,n,m,apartment?0xdceffe:0xb7ddff);
   if(end){
    // Broad blank butt ends. A narrow strip of dark fins separates the two
    // metal planes. Slab lines only turn the corners for the guest rooms.
    const width=w*.315;
    for(let q of [-1,1]){
     const x=q*(width*.5+.727),start=apartment?low:0,top=h+(q===1?1.76:-1.275);
     trim(t,x,(start+top)*.5,.487,width,top-start,.892,q===1?0x8195a4:0xabb7bf);
     trim(t,x+q*(width*.5-.156),(start+top)*.5,1.014,.322,top-start,.26,0xd3d6cf);
     for(let j=-2;j<=2;j++)trim(t,x+j*width/5,(start+top)*.5,.948,.023,top-start,.039,tin);
     for(let j=0;j<m;j++)trim(t,x,low+step*j,.939,width,.034,.06,steel)
    }
    trim(t,.097,(h+low)*.5,.624,.464,h-low,1.189,metal)
   }else{
    for(let j=1;j<n*2;j++){
     const x=w*(j/(n*2)-.5);
     trim(t,x,(low+h)*.5,.11,j%2?.081:.194,h-low,.154,j%2?0x698393:apartment?white:0x98b5c1)
    }
    if(apartment&&[1,5].includes(i)){
     const x=w*(i===5?-.287:.127);
     const length=i===1?(h-low)*.65:h-low;
     trim(t,x,low+length*.5,.538,1.753,length,1.147,white);
     trim(t,x,low+length*.5,1.114,.922,length,.117,0x263f53);
     for(let j=1;step*j<length;j++)trim(t,x,low+step*j,1.198,.929,.45,.071,0x526e83)
    }
   }
   for(let j=0;j<=m;j++){
    const y=low+step*j;
    if(!end){
     trim(t,0,y+.16,.145,w+.131,apartment?.964:.823,.336,j===0||j===m?white:0xd3d9d9);
     if(!apartment||i<3){
      trim(t,0,y-.114,.448,w+.631,.458,.996,white);
      trim(t,0,y-.454,.403,w+.414,.153,.817,0x566771)
     }
    }else for(let q of [-1,1])trim(t,q*(w*.427),y,.197,w*.175,.784,.673,white)
   }
   trim(t,0,h+.331,.137,w+.192,.67,.312,white);
   if(apartment&&i===1){
    trim(t,0,h+2.052,-.881,w-.488,3.268,.712,0x243b51);
    trim(t,0,h+3.693,-.496,w+1.183,.326,1.633,white);
    t.sign('砂之船',-3.911,h+2.033,-.48,10.778,2.697,'#e6e0d9');
    t.sign('奥莱',5.222,h+2.033,-.48,6.641,2.714,'#d6465e')
   }
   if(!apartment&&(i===3||i===1)){
    trim(t,0,h+4.308,-.681,w+.185,.246,1.327,white);
    trim(t,0,h+2.385,-.96,w-.381,3.786,.53,0x335164);
    t.sign('Holiday Inn',1.386,h+2.247,-.654,w-4.3,3.61,'#36c87c');
    t.box(-w*.393,h+2.211,-.573,3.244,3.38,.269,0x218161);
    t.sign('H',-w*.393,h+2.226,-.416,2.332,3.292,'#fcfffa')
   }
  });
  const t=from(s,apartment?889.422:855.041,apartment?1846.817:1944.447,apartment?-.939:-.232);
  const w=apartment?38.552:34.136;
  t.block(0,0,w-8.781,10.972,h,.872,0,0x718386,0x838380);
  for(const q of [-1,1])t.block(q*8.11,0,5.614,8.993,h+.874,2.913,0,tin,0x8e9595);
  t.box(0,h+4.043,0,w,.549,16.161,0x67777e);
  t.box(0,h+4.227,0,w+.366,.26,16.418,0xc3c1b6);
  for(let j=-4;j<=4;j++)for(let q of [-1,1])t.box(w*j*.106,h+2.174,q*5.931,.153,4.06,.154,0x718283)
 }

 function paving(mk){
  if(!D.valley)return;
  // Fill the central opening once, between the raised islands. Crossings
  // are marked above this layer and there is no raised curb across a turn.
  const m=mk('seuEmpty');
  groundPatch(m,973.709,2000.071,66.863,30.522,.009,.079);
  groundPatch(m,973.778,1999.638,30.631,65.714,-.04,.086);
  groundPatch(m,974.118,2000.384,52.466,52.466,-.791,.094);
  for(const [x,z,w,h,a] of [[951.5,2000.34,17.622,35.34,-.007],[997.56,2000.378,16.652,35.547,-.056],
    [973.049,1977.228,36.278,15.182,-.021],[974.127,2023.1,36.668,16.108,-.013]]){
   groundPatch(m,x,z,w,h,a,.105)
  }
  // Double kerb extending around the signal quadrants.
  for(let q of [-1,1])for(let k of [-1,1]){
   const x=973.575+q*27.542,z=2000.081+k*27.223;
   for(let j=1;j<=8;j++){
    const a=PI*(j-.5)/16;
    groundPatch(m,x-q*5.722*Math.cos(a),z-k*5.722*Math.sin(a),1.268,1.871,q*k*a,.112)
   }
  }
 }
 function signals(s){
  for(let [x,z,a] of [[972.302,1969.083,0],[975.618,2031.644,PI],[942.315,1999.98,-PI/2],[1005.671,1998.795,PI/2]]){
   const f=from(s,x,z,a),u=height(x,z)-s.base;
   f.post(0,u+3.466,0,.148,7.639,0x667375);
   f.post(0,u+.63,0,.224,1.364,metal);
   trim(f,-6.697,u+6.658,0,13.583,.17,.174,pewter);
   brace(f,[0,u+7.216,0],[-10.337,u+6.588,0],.044,tin,5);
   for(let j of [-1,1]){
    const v=-9.532+j*2.576;
    trim(f,v,u+6.736,-.206,.574,1.441,.338,0x252c32);
    for(let i=-1;i<=1;i++){
     trim(f,v,u+6.743+i*.426,-.43,.361,.349,.144,[0x335c54,0x655641,0x884340][i+1]);
     trim(f,v,u+6.942+i*.426,-.556,.412,.064,.351,0x2c3339)
    }
   }
  }
 }
 function markings(bar){
  // Four crosswalks are outside the turning box. On the Shuanglong sides
  // their stripes follow the carriageway and not the sloped corner paths.
  for(const [x,z,a,w]of [[973.125,1976.916,1.577,34],[974.52,2023.86,1.578,34],[951.53,1999.764,-.013,34],[997.38,2000.13,-.057,35]]){
   for(let j=0;j<w;j++){
    const k=(j-(w-1)*.5)*1.03;
    bar(x-k*Math.sin(a),z+k*Math.cos(a),4.272,.471,a)
   }
  }
  for(const [x,z,a]of [[963.027,1972.45,-.036],[984.744,2028.36,3.104],[1002.123,1989.06,1.504],[946.68,2010.03,-1.561]]){
   bar(x,z,10.124,.397,a);
   for(let j=-1;j<=1;j++){
    const u=(r,t)=>[x+r*Math.cos(a)-t*Math.sin(a),z+r*Math.sin(a)+t*Math.cos(a)];
    const r=j*3.222;
    bar(...u(r,-7.611),.214,4.468,a);
    for(let q of [-1,1])bar(...u(r+.376*q,-6.261),.217,1.921,a+q*.417)
   }
  }
 }
 function atrium(s){
  // Main door in the recessed SW façade, facing the circular drop-off.
  const f=from(s,850.4,1919.25,face);
  const pane=(u,v,w,lo,hi,n,m,c)=>WirelessValley.pane(f,u,v,w,lo,hi,n,m,c);
  f.block(0,-2.939,39.88,5.635,-1.926,21.023,0,ink,0x999599);
  pane(0,.134,39.847,-.44,18.96,15,4,0xcbe1f5);
  for(let j=0;j<28;j++){
   const x=(j-13.5)*1.397;
   trim(f,x,12.959,.53,.1,9.596,.978,j%2?metal:tin);
   trim(f,x,4.171,.218,.082,8.826,.283,tin)
  }
  for(let j=0;j<5;j++)trim(f,0,9.106+1.811*j,.253,39.34,.093,.191,metal);
  for(let q of [-1,1]){
   const x=q*18.22;
   f.box(x,9.127,.223,3.724,20.474,2.317,terra);
   for(let j=0;j<15;j++){
    trim(f,x,1.245*j,1.399,3.642,.019,.035,umber);
    trim(f,x+(j%2?-.746:.616),1.245*j+.593,1.396,.018,1.212,.035,0xa8452e)
   }
  }
  for(let j=0;j<6;j++)f.box(-16.452+1.362*j,4.047,1.215,.58,9.178,1.167,j%2?terra:warm);
  for(let y of [8.365,18.742]){
   f.box(0,y,1.383,40.634,1.414,3.182,terra);
   trim(f,0,y-.551,2.986,40.451,.022,.017,umber);
   trim(f,0,y-.727,1.589,40.432,.063,2.776,umber)
  }
  const cx=.798;
  for(let j=-8;j<=8;j++){
   const x=cx+j*1.068;
   trim(f,x,4.091,.179,.039,8.082,.1,0xb8beb8);
   if(j%3===2||j%3===-2)brace(f,[x,7.945,.264],[x,5.588,5.426],.047,metal)
  }
  f.box(cx,5.435,3.872,15.823,.642,7.962,0x493a36);
  f.box(cx,5.288,3.874,15.883,.103,8.021,pewter);
  for(let j=-17;j<=17;j++){
   const x=cx+j*.434;
   trim(f,x,5.062,3.778,.191,.21,7.415,0x34383d);
   trim(f,x,4.949,3.778,.112,.034,7.172,0xeee1c3)
  }
  f.sign('假日酒店 Holiday Inn',cx+.534,6.422,7.918,12.366,1.337,'#32b36c');
  f.box(cx-7.336,6.478,7.665,1.574,1.593,.451,0x297353);
  f.sign('H',cx-7.336,6.478,7.904,1.424,1.477,'#efefde');
  f.band(cx,1.339,2.416,2.416,-.079,3.352,0x385362,22);
  f.post(cx,3.539,1.339,2.586,.492,0xb7aea0);
  for(let j=0;j<=10;j++){
   const a=PI*j/10;
   trim(f,cx+2.414*Math.cos(a),1.644,1.339+2.416*Math.sin(a),.092,3.523,.116,pewter)
  }
  f.post(cx,1.713,1.339,2.33,3.437,0x324852);
  const pad=new Batch();
  groundPatch(pad,...f.pt(cx,5.042),21.277,10.392,f.angle,.078,0xb3aeaa);
  for(let j=-5;j<=5;j++)groundPatch(pad,...f.pt(cx+j*1.862,5.042),.065,10.392,f.angle,.085,0x8c8881);
  pad.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,false);
  for(let q of [-1,1])for(let j=0;j<4;j++){
   const u=cx+q*6.911;
   f.band(u,2.564,1.073,.857,.016,1.005,0x504947,12);
   f.band(u+.486*Math.sin(j*2.48),2.574+.429*Math.cos(j*2.48),.468,.119,.847,1.473+.23*j,0x728331,9)
  }
 }
 function water(s){
  const f=from(s,775.236,1913.3,.02);
  const y=height(f.x,f.z)+.125-f.base;
  for(let j=0;j<4;j++){
   const side=setAxis(f,0,0,j*PI/2);
   trim(side,0,y,4.226,8.638,.188,.221,0xa1b2ad);
   for(let k=-7;k<=7;k++){
    const X=k*.553;
    brace(side,[X,y,4.215],[X,y+.533+.139*Math.cos(.76*k),4.217],.042,0xc7f6ff,4)
   }
  }
  for(let i=0;i<19;i++){
   const a=i*2.399,r=1.914+.295*Math.cos(2*i);
   const at=t=>[r*t*Math.cos(a),y+4*t*(1-t)*(4.28+.354*Math.sin(3*i)),r*t*Math.sin(a)];
   for(let j=0;j<6;j++)brace(f,at(j/6),at((j+1)/6),j<3?.051:.031,0xdcfaf9,4)
  }
 }

 function mall(s){
  // Visual connection to the two-storey yellow promenade. The red hall
  // stops short of the eastern footpath; its upper room is carried on piers.
  const p=[[837.81,1903.47],[858.771,1876.264],[870.211,1875.534],[889.623,1888.011],
    [890.756,1923.746],[898.681,1932.539],[895.725,1943.621],[875.742,1947.032],[862.7,1934.836]];
  s.mass(near(s,p),-2.486,22.744,0,warm,0xb3ada0);
  s.block(.684,-.476,30.42,25.071,20.213,2.283,0,0xc65c37,0xc2b8ab);
  s.block(4.41,-.702,19.571,15.796,22.44,1.393,0,pewter,0xb3ac9c);
  for(let j=0;j<5;j++){
   s.box(11.116-j*3.118,24.626,-3.17,2.425,1.684,2.944,tin);
   s.post(11.116-j*3.118,25.568,-3.17,1.027,.218,metal)
  }
  facade(s,p,(t,w,i)=>{
   if(i===p.length-1)return;
   const n=Math.ceil(w/1.424);
   if(i===0||i===3||i===2){
    WirelessValley.pane(t,0,.097,w,-1.125,18.827,Math.ceil(n/2),4,0xc0ddf2);
    for(let k=0;k<n;k++)trim(t,w*(k/n-.5),9.363,.344,.133,19.754,.731,metal);
    for(let k=0;k<5;k++)t.box(0,k*4.783,.443,w+.371,.184,1.027,k%2?metal:terra);
    t.box(0,18.967,.965,w+.417,1.243,2.124,terra);
    t.box(0,8.383,.923,w+.56,1.087,2.085,terra)
   }else{
    for(let k=0;k<18;k++)trim(t,0,1.086*k,.018,w,.028,.074,0x96412f);
    for(let j=0;j<n;j++)trim(t,w*((j+.5)/n-.5),10.04,.027,.026,20.083,.069,0xa84630)
   }
   if(i===5){
    t.box(0,15.092,.145,3.899,3.9,.241,0x197656);
    t.sign('H',0,15.078,.274,3.276,3.878,'#fff6eb');
    t.sign('假日酒店',0,12.053,.206,w*.661,1.989,'#29b366');
    t.sign('Holiday Inn',0,10.163,.206,w*.851,2.123,'#21ad64')
   }
  });
  const shop=from(s,901.27,1936.467,-.691);
  const ring=(w,d,r)=>{
   const p=[];
   for(let i=0;i<4;i++)for(let j=0;j<=4;j++){
    const a=(i+j/4)*PI/2;
    p.push([(i===0||i===3?1:-1)*(w*.5-r)+r*Math.cos(a),(i<2?1:-1)*(d*.5-r)+r*Math.sin(a)])
   }
   return p
  };
  const outer=ring(24.913,16.624,4.604),inner=ring(23.576,15.181,3.955);
  shop.mass(inner,-1.164,17.234,0,0x435364,0xb1b09e);
  for(let j=0;j<outer.length;j++){
   const [x,z]=inner[j],[u,v]=inner[(j+1)%inner.length],w=Math.hypot(x-u,z-v);
   const t=setAxis(shop,(x+u)*.5,(z+v)*.5,Math.atan2(z-v,x-u));
   const n=Math.ceil(w/1.672);
   WirelessValley.pane(t,0,.092,w,0,15.743,n/2,3,0xc3e3f1);
   for(let j=0;j<n;j++)trim(t,w*(j/n-.5),8,.134,.099,16,.231,tin)
  }
  for(const [y,h]of [[4.66,1.115],[8.154,1.457],[13.581,2.835]]){
   shop.belt(outer,outer,y,y+h,ochre);shop.cap(outer,y+h,0xdcc083);
   shop.cap(outer,y,0x9e7130)
  }
 }
 function bridge(s){
  // Walkable span with stairs on both sides. Heights are relative to the
  // actual local datum, leaving an unobstructed volume over both roadways.
  const y=9.384,abs=s.base+y,rail=0x9aa5a5;
  const line=[[898.83,1953.94,8.452],[901.716,1962.828,6.979],[905.127,1970.838,5.681],[906.982,1977.354,5.871],
   [908.194,1983.478,6.032],[909.292,1991.317,6.199],[909.698,1998.128,6.337],
   [909.484,2004.316,6.193],[908.774,2010.797,5.942],[907.174,2017.333,5.284],[905.018,2024.913,4.295],
   [903.551,2030.439,3.832],[902.743,2036.082,3.937],[902.619,2042.931,5.024],[902.934,2049.112,8.107]];
  const cross=line.map(([x,z,w],i)=>{
   const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)];
   const angle=Math.atan2(a[0]-b[0],b[1]-a[1]);
   return [-1,1].map(q=>[x+w*q*Math.cos(angle),z+w*q*Math.sin(angle)])
  });
  function railAt([x,z],[u,v]){
   const l=Math.hypot(u-x,v-z),f=from(s,(x+u)*.5,(z+v)*.5,Math.atan2(v-z,u-x)),n=Math.ceil(l/1.713);
   trim(f,0,y-.335,0,l+.124,.972,.262,ochre);
   trim(f,0,y-.878,0,l+.17,.177,.189,0x776d5e);
   trim(f,0,y+.139,0,l+.127,.049,.284,0xfbf1c7);
   trim(f,0,y+1.271,0,l+.092,.085,.113,0x424c50);
   trim(f,0,y+.388,0,l+.119,.064,.077,rail);
   for(let i=0;i<=n;i++)trim(f,l*(i/n-.5),y+.681,0,.052,1.191,.051,metal);
   recordPrism(f,square(0,0,l+.155,.187),y-.284,y+1.297)
  }
  function slab(p){
   const a=near(s,p);
   s.belt(a,a,y-1.038,y,metal);s.cap(a,y,0xc7bcaa);s.cap(a,y-1.038,0x786b60);
   addShape(p,abs-1.017,abs,()=>abs)
  }
  for(let j=1;j<cross.length;j++){
   const [a,b]=cross[j-1],[c,d]=cross[j];
   slab([a,b,d,c]);
   for(let [u,v]of [[a,c],[b,d]])if(j>1&&j<cross.length-1)railAt(u,v);
   if(j>1&&j<cross.length-1){
    const v=(i,q,h)=>{const [x,z]=cross[i][q];return [x,h+abs,z]};
    for(let q of [0,1])s.tops.quad(v(j-1,q,.242),v(j,q,.242),v(j,q,1.253),v(j-1,q,1.253),0x89a8b2,1,1,s.i)
   }
  }
  // Keep the main piers in the median and both end piers behind the kerbs.
  for(const [x,z]of [[904.233,1973.183],[909.63,1999.934],[903.54,2030.941]]){
   const t=from(s,x,z,.013),g=height(x,z)-s.base;
   for(let q of [-1,1]){
    const v=1.64*q;
    t.post(v,(y+g-.933)*.5,0,.516,y-g-.785,metal);
    for(let e of [-1,1])brace(t,[v,g+1,0],[v+.986*q,y-1.134,e*2.117],.327,metal,8)
   }
   t.box(0,y-1.227,0,8.01,.568,1.381,tin)
  }
  for(let side of [-1,1]){
   const south=side>0,x=south?902.912:898.791,z=south?2048.37:1955.87;
   const w=south?15.324:16.714,l=south?15.677:14.234;
   const pad=square(x,z,w,l);
   slab(pad);
   const f=from(s,x+w*.5,z,-PI/2),count=52,run=.359;
   const g=f.stairs(0,run*.5,5.647,y,count,run,.496);
   for(const q of [-1,1]){
    const u=q*2.704;
    for(let i=0;i<=count;i+=4){
     const t=i/count;trim(f,u,lerp(y,g,t)+.516,i*run,.088,1.125,.087,metal)
    }
    for(let h of [.363,1.014])brace(f,[u,y+h,0],[u,g+h,run*count],.051,metal,6);
    for(let j=0;j<count;j+=4){
     const a=lerp(y,g,(j+3)/count),b=lerp(y,g,j/count);
     recordPrism(f,square(u,(j+2)*run,.143,4*run),a-.208,b+1.089)
    }
    railAt(f.pt(u,0),f.pt(q*l*.5,0))
   }
   for(let i of [0,1,2])if(i!==1&&(i===0?side<0:side>0))railAt(pad[i],pad[i+1]);
   railAt(pad[3],pad[0]);
   for(let q of [-1,1])for(let k of [-1,1]){
    const t=from(s,x+q*5.193,z+k*3.817);
    t.post(0,4.151,0,.343,9.581,metal)
   }
  }
 }
 function build(s){
  if(s.b.mozhou)entrance(s);
  else if(s.b.eastLake==='lobby'){
   s.base=.283;s.b.y=s.base+s.b.h;
   mall(s);atrium(s);water(s);bridge(s);signals(s)
  }else tower(s,s.b.eastLake==='east');
  return true
 }
 return {prepare,clear,shade,paint,build,markings,paving}
})();
