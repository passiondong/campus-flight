'use strict';
// U HOUSE. Most of the south elevation stands over the water. The wall
// facing the arrival drive, the glass lake elevation and both roof edges
// share one centre of curvature. The outer walkway is separate from the
// park circuit. It has independent footing and guardrails at water level.
const Youju=(()=>{
 const angle=-.06812,x=696.935,z=1643.837,base=-.348;
 const O=165.821,half=.4722,outer=182.159,inner=148.777;
 const point=(a,r)=>[r*Math.sin(a),r*Math.cos(a)-O];
 const contour=(a,b,r,n)=>Array.from({length:n+1},(_,i)=>point(a+(b-a)*i/n,r));
 const band=(a,b,ri,ro,n=32)=>[...contour(a,b,ri,n),...contour(b,a,ro,n)];
 const plan=band(-half,half,inner,outer-4.635,40);
 const arc=(s,a,r)=>setAxis(s,...point(a,r),-a);
 const ash=0x9e9e95,iron=0x3e4244,brown=0x523e30,tan=0xcca77b,cream=0xf4f0db,cap=0xdeddd4;
 const trim=(s,x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 const patch=(s,p,a,b,c,d,col)=>p.quad(s.v(...a),s.v(...b),s.v(...c),s.v(...d),col,1,1,s.i);
 function area(p){return Math.round(Math.abs(p.reduce((k,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return k+x*v-z*u},0))*.5)}
 function prepare(d,paths){
  const ring=d.roads[707],lake=d.areas[259];
  if(!d.valley||ring?.[4]!=='悠湖环湖步道'||lake?.[4]!=='悠湖'||d.b.some(t=>t.id==='seu-youju'))return;
  const b={id:'seu-youju',k:'edu',l:2,s:0,i:1,x,z,h:13.349,roof:'',
   n:'悠居酒店',zh:'南京未来网络科技交流中心悠居酒店',alias:'悠湖 U湖 U HOUSE the UHouse 悠湖公园',
   sourceUrl:'https://yhia.com.cn/prodetail/id/27',sourceLabel:'炎黄国际 · 酒店实拍，屋面曲率、标高和接待区布局估算'};
  const s=new Site(b,0,null,null,null,angle);
  b.a=area(plan);b.p=[plan.map(v=>s.pt(...v))];d.b.push(b);
  // Ten points to the northwest bend, as used by the existing footpath
  // through the west grove. The public way skirts the crescent's land side.
  const p=ring[2];
  p.splice(1,9,[794.2,1569.53],[772.85,1566.11],[758.17,1573.284],
   ...contour(.372,-.372,132.698,4).map(t=>s.pt(...t)),[612.31,1588.77]);
  // Use the abutments and the rear enclosure as the waterline. Retain
  // the original mouth of the two coves and the rest of the mapped lake.
  const shore=lake[1][0];
  shore.splice(1,6,[793.209,1591.278],[779.9,1598.42],[768.85,1614.624],
   ...contour(.461,-.461,156.821,25).map(t=>s.pt(...t)),[618.55,1626.745]);
  lake[5]=area(shore);
  const drive=contour(.539,-.548,140.745,26);
  const fore=[[725.17,1554.88],[706.21,1551.581],[684.677,1550.815],[666.261,1553.101],
   [648.322,1558.91],[628.294,1566.913],[618.18,1574.688],[617.991,1585.124],s.pt(...drive.at(-1))];
  for(let [w,ps]of [[8.417,drive.map(q=>s.pt(...q))],
    [6.781,[s.pt(...drive[0]),[759.731,1569.113],[742.731,1559.673],...fore]],
    [5.731,[[629.39,1567.44],[601.188,1560.774],[582.441,1559.162],[549.5,1560.214],[492,1577.97]]]]){
   paths.set(ps,'seuStone');d.roads.push(['walk',w,ps,0,'','footway'])
  }
 }
 function clear(X,Z){
  return D.k==='seu'&&((X>596&&X<812&&Z>1538&&Z<1701)||(X>490&&X<604&&Z>1553&&Z<1589)||
   X>598&&X<733&&Z>1771&&Z<1921)
 }
 function shade(addTree){
  // Keep the complete running circuit and both returns of the loop free.
  const aisles=D.roads.filter(([k,w,p])=>k==='walk'&&[8.417,6.781,5.731].includes(w));
  if(!aisles.length)return;
  aisles.push(D.roads[707]);
  function add(x,z,size,form){
   for(let [,w,p]of aisles)for(let i=1;i<p.length;i++){
    const [a,b]=p[i-1],dx=p[i][0]-a,dz=p[i][1]-b;
    const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
    if(Math.hypot(x-a-t*dx,z-b-t*dz)<w/2+1.13)return
   }
   addTree(x,z,size,form)
  }
  for(let k=0;k<=25;k++){
   const a=(k/25-.5)*2.218,u=93.58*Math.sin(a),v=-48.151-55.733*Math.cos(a);
   for(let j=0;j<2;j++)add(x+u+(j?1.649:-1.2),z+v+j*6.401-u*.0569,56+(13*k+j*7)%43,4)
  }
  for(let q of [-1,1])for(let j=0;j<18;j++){
   const u=x+q*(89.491+j%4*4.831),v=z-81.33+Math.floor(j/4)*6.131-q*6.3;
   add(u,v,65+(j*6)%35,4)
  }
 }
 function roof(s){
  // Pale continuous cantilever with a dark, slightly inset soffit,
  // two curved rows of rooflights and a narrow service walk.
  const lo=11.737,hi=12.371;
  const p=band(-half,half,inner+.346,outer+1.891,58);
  s.mass(p,lo,hi-lo,0,0xbfbdb3,0xd9dad5);s.cap(p,lo-.017,0x635e55);
  for(const r of [inner+.429,outer+1.76]){
   const p=contour(-half,half,r,58);
   for(let j=1;j<p.length;j++){
    const [x,z]=p[j-1],[u,v]=p[j];
    patch(s,s.tops,[x,hi-.47,z],[u,hi-.47,v],[u,hi+.21,v],[x,hi+.21,z],0xe9e9dd)
   }
   s.cap(band(-half,half,r-.193,r+.192,58),hi+.216,0xf4f4e9)
  }
  const top=(a,b,r,v,y,col,n=15)=>s.cap(band(a,b,r,v,n),hi+y,col);
  for(const q of [-1,1])for(let k=0;k<2;k++){
   const a=q*(.046+.197*k),b=a+q*.159;
   top(a,b,160.536,163.266,.067,0x9b9e9e);
   top(a,b,160.721,163.079,.102,0x526372);
   for(let j=0;j<15;j++)trim(arc(s,lerp(a,b,j/15),161.873),0,hi+.134,0,.068,.053,2.608,0xadb5b7)
  }
  s.mass(s.ring(0,-4.211,4.961,34,.797),hi+.006,.292,0,0xa5acac,0x91a6a6);
  s.cap(s.ring(0,-4.211,4.351,34,.773),hi+.314,0xbcd3d7);
  top(-half,-.253,inner+1.1,outer+1,.033,0x95999b);
  for(let k=0;k<=20;k++){
   const a=lerp(-half+.021,half-.021,k/20),p=arc(s,a,175.832);
   trim(p,0,hi+.346,0,.256,.756,.334,0x81878b);
   trim(p,0,hi+.788,0,.949,.225,.515,0xadb7b9);
   if(k<20)trim(arc(s,a+.02151,175.828),0,hi+.337,0,7.624,.084,.147,0x6e7474)
  }
  for(let k=0;k<=64;k++){
   const a=lerp(-half,half,k/64),p=arc(s,a,(outer+inner)*.5);
   trim(p,0,hi+.044,1,.041,.039,33.78,a<-.25?0xc3c5c4:0xbcbebc);
   trim(p,0,lo-.078,14.393,.073,.124,7.939,0x454140)
  }
 }
 function floor(s,p,y,d,col){
  s.mass(p,y-d,d-.008,0,0x564f43,col);
  const pts=p.map(q=>s.pt(...q));
  addShape(pts,s.base+y-d,s.base+y,()=>s.base+y);
  s.cap(p,y+.003,col)
 }
 function sheet(s,glass,u,v,w,a,b,col=0x75a1aa){
  patch(s,glass,[u-w*.5,a,v],[u+w*.5,a,v],[u+w*.5,b,v],[u-w*.5,b,v],col)
 }
 function parapet(s,t0,t1,w=181.829){
  const n=Math.ceil((t1-t0)*w/2.16),step=(t1-t0)/n;
  for(let j=0;j<n;j++){
   const t=arc(s,t0+(j+.5)*step,w),l=w*step+.017;
   trim(t,0,1.11,0,l,.096,.119,0x523b30);
   trim(t,0,.143,0,l,.064,.073,iron);
   trim(t,-l*.5,.576,0,.077,1.186,.085,iron);
   if(quality>0)for(let i=0;i<8;i++)trim(t,l*(i*.125-.4375),.59,0,.037,.937,.047,iron);
   recordPrism(t,rectangle(0,0,l,.162),-.33,1.16)
  }
 }
 function terrace(s){
  const p=band(-half,half,173.107,182.231,78);
  floor(s,p,0,.521,0x96745c);
  for(let j=0;j<8;j++){
   const r=177.267+j*.688;
   s.cap(band(-half,half,r-.032,r+.032,78),.031,0x6d5344)
  }
  for(let j=0;j<46;j++){
   const t=arc(s,lerp(-half,half,j/45),179.371);
   trim(t,0,.035,0,.052,.036,5.417,0x71564a);
   t.post(0,-.906,0,.277,1.368,iron);
   if(j%3===0)t.post(0,5.855,-.172,.163,11.895,0x423e3a)
  }
  for(const q of [-1,1]){
   const f=arc(s,q*(half-.0016),179.548);
   f.box(0,.487,0,.166,1.139,5.047,brown);
   parapet(s,...[q*.01589,q*half].sort((a,b)=>a-b));
   for(let n=0;n<3;n++){
    const k=arc(s,q*(.085+n*.143),178.136);
    k.box(0,.255,0,5.242,.548,.955,0x9d9989);
    trim(k,0,.594,0,5.316,.142,1.024,0xb3ada0);
    for(let j=0;j<9;j++){
     const u=(j-4)*.557,h=.968+.091*Math.sin(j*7);
     k.band(u,0,.447,.427,.589,h,0x536e38,7);
     k.band(u,0,.422,.011,h,h+.312,j%2?0x739644:0x687d44,7)
    }
   }
  }
 }
 function skin(s){
  const r=176.973,h=11.726;
  for(const q of [-1,1]){
   const a=.05654*q,b=half*q,p=band(a,b,inner+1.78,r-.2,26);
   s.mass(p,-1.252,h+1.232,0,0x48575a,0x64686a);
   for(let j=0;j<32;j++){
    const u=lerp(a,b,(j+.5)/32),l=Math.abs(b-a)*r/32,t=arc(s,u,r);
    const stone=(j===3||j===20||j===21||j===28||j===29||j===30);
    if(stone){
     trim(t,0,h*.5,0,l+.04,h,.751,j===21?0x8d9088:0xa4a599);
     for(let i=1;i<10;i++)trim(t,0,i*1.223,.392,l,.029,.033,0x818585);
     continue
    }
    WirelessValley.pane(t,0,.011,l+.067,-.012,h,1.077,2.395,j%7===3?0xc9ebee:0xc6e1dc);
    trim(t,q*l*.5,h*.5,.139,.117,h,.265,iron);
    trim(t,0,4.409,.103,l+.033,.103,.189,iron);
    trim(t,0,9.113,.103,l+.033,.087,.186,iron);
    trim(t,0,.252,.082,l,.414,.207,0x454544);
    if(j%4===1){
     trim(t,0,5.837,.326,.193,11.681,.453,0x323639);
     trim(t,0,6.072,.554,.061,11.42,.114,0x8d8780)
    }
   }
   const e=arc(s,b,(r+inner)/2);
   e.box(0,5.137,0,.414,13.236,r-inner,0xaaa99d);
   for(let i=0;i<5;i++){
    const z=-8.91+4.369*i;
    trim(e,q*.247,5.243,z,.167,10.52,3.361,i===1||i===4?0x536263:0x999b92);
    if(i===4||i===1)trim(e,q*.349,5.246,z,.074,10.515,.141,iron)
   }
  }
 }

 function north(s,glass){
  // Thin vertical reveals are recessed into the stone, with a single
  // continuous line of dark windows beneath the entrance canopy.
  const h=13.22,r=inner;
  for(const q of [-1,1]){
   const side=band(q*.0478,q*half,r,r+2.061,28);
   s.mass(side,-1.498,h+1.498,0,ash,0xbdbeb4);
   for(let j=0;j<22;j++){
    const a=q*(.0479+(half-.0479)*(j+.5)/22),t=arc(s,a,r);
    const w=(half-.0479)*r/22;
    trim(t,0,h*.397,0,w+.013,15.91,.234,[0x9ea098,0xa2a39b,0x9d9f97,0xa4a69f][j%4]);
    trim(t,-w/2,6.181,-.153,.032,14.139,.042,0x858882);
    for(let k=1;k<10;k++)trim(t,0,k*1.349,-.132,w,.029,.047,0x8c8e88);
    if(j>=18||q===1&&j>=10&&j<=12)continue;
    const wt=j<=4?1.181:.721;
    trim(t,0,5.053,-.192,wt,10.447,.149,0x172326);
    trim(t,0,5.104,-.269,wt-.174,10.151,.047,0x35454b);
    for(let k of [-1,1])trim(t,k*(wt/2+.202),5.036,-.318,.48,10.794,.538,ash)
   }
   for(let j=0;j<8;j++){
    const t=arc(s,q*(.0356+j*.01451),inner-2.177);
    trim(t,0,6.931,0,.204,.261,5.55,iron);
    if(j===0)continue;
    const a=q*(.0356+(j-1)*.01451),b=a+q*.01451;
    for(const v of [inner-.661,inner-4.951,inner-2.897]){
     trim(arc(s,(a+b)/2,v),0,6.971,0,2.273,.273,.17,iron)
    }
    const p=(a,r)=>{const [x,z]=point(a,r);return [x,7.041,z]};
    patch(s,glass,p(a,inner-.43),p(b,inner-.43),p(b,inner-4.895),p(a,inner-4.895),0x96b1ae);
    brace(t,[0,6.976,-2.516],[0,9.046,2.114],.056,iron,5);
    t.post(0,3.622,1.386,.097,7.214,iron)
   }
  }
  // Bronze reveal in a dark, set-back door surround.
  const door=(t,w,open)=>{
   for(let q of [-1,1]){
    const x=q*(w/2+.365);
    t.box(x,2.723,0,.842,6.202,.819,0x332921);
    trim(t,x,2.897,-.436,.527,5.871,.232,0xc19667);
    trim(t,x,2.91,-.572,.119,5.801,.088,0xffda9f);
    trim(t,x-q*.317,2.89,-.49,.166,5.651,.089,0x6d4c37);
    if(open){
     trim(t,q*(w*.5-.488),2.042,-.117,.073,4.082,.151,iron);
     sheet(t,glass,q*(w*.5-.244),-.18,.445,-.086,4.064)
    }
   }
   t.box(0,5.522,0,w+.405,3.021,.486,0x493d36);
   trim(t,0,5.911,-.37,w+1.205,.446,.427,0xcda87a);
   for(let j=0;j<27;j++)trim(t,w*(j/27-.48),4.833,-.411,.063,1.574,.127,brown);
   if(open)return;
   t.box(0,1.837,0,w,4.747,.51,0x354343);
   for(let i=-2;i<=2;i++)trim(t,w*i/4,2.287,-.385,.121,4.566,.148,brown);
   for(let q of [-1,1])trim(t,q*.212,1.68,-.488,.054,1.755,.09,tan)
  };
  const west=arc(s,-.418,inner-1.266);
  west.sign('U HOUSE',0,2.732,.573,6.943,.973,'#252523',PI);
  const aux=arc(s,.266,inner-.562);
  trim(aux,0,3.491,.504,9.206,7.936,.511,0x2a3030);
  door(aux,4.148,false);
  const f=arc(s,0,inner-.401);
  trim(f,0,9.778,0,15.31,6.921,1.214,0xa0a196);
  recordPrism(f,rectangle(0,0,15.306,1.202),6.156,h);
  trim(f,0,13.173,0,15.309,.142,1.659,0xd2d2c7);
  door(f,5.274,true);
  for(const q of [-1,1]){
   sheet(f,glass,q*5.311,-.236,3.98,-.231,6.456);
   recordPrism(f,rectangle(q*5.311,0,3.921,.47),-.498,6.491);
   for(let j=0;j<=2;j++)trim(f,q*(3.453+j*1.811),3.064,-.265,.143,6.585,.183,iron);
   for(let k=0;k<2;k++){
    const x=q*(3.551+k*2.519);
    trim(f,x,6.913,-3.596,.144,.119,6.817,0x4a4236);
    brace(f,[x,6.998,-6.978],[x,10.06,-.306],.061,iron)
   }
  }
  for(let k=0;k<=15;k++){
   const t=k*PI/15,u=6.772*Math.cos(t),v=7.337*Math.sin(t);
   if(k<15){
    const a=(k+1)*PI/15;
    const L=6.772*Math.cos(a),b=7.337*Math.sin(a);
    patch(f,glass,[u,6.991,-6.21],[L,6.991,-6.21],[L,6.991,-6.21-b],[u,6.991,-6.21-v],0x899da2);
    brace(f,[u,6.99,-6.21-v],[L,6.99,-6.21-b],.167,iron);
    brace(f,[u,6.993,-6.21-v],[-u,6.993,-6.21-v],.044,iron,4)
   }
   trim(f,u,7.052,-3.105-v*.5,.173,.168,6.21+v,iron)
  }
  patch(f,glass,[-6.773,7.029,0],[6.773,7.029,0],[6.773,7.029,-6.212],[-6.773,7.029,-6.212],0x809e9c);
  deckSlab(f,0,-2.296,15.432,6.673,-.005,1.417,0xd2cbbd);
  const a=setAxis(f,0,0,PI);
  a.stairs(0,5.78,15.421,-.005,5,.45);
  for(let k=-4;k<=4;k++)trim(f,k*1.653,.021,-2.894,.023,.016,5.306,0x939086);
  trim(f,0,.036,-2.115,4.351,.052,4.109,0x9b483a)
 }
 function lobby(s,glass){
  // Open sight-line from the stone entrance to the timber terrace. Public
  // finishes follow the photos. Guest and service rooms are closed.
  const pale=0xead8b4,brass=0x906d48,lintel=0xbf9059;
  const p=band(-.0575,.0575,inner-.3,177.853,15);
  floor(s,p,0,1.254,0xd6c8aa);
  for(let j=-5;j<=5;j++){
   trim(s,j*1.611,.017,-3.34,.029,.017,28.513,0xb9a783);
   trim(s,j*1.611,6.417,-3.34,.027,.073,28.507,0xffedc9)
  }
  for(let k=0;k<17;k++)trim(s,0,.011,10.734-1.694*k,16.975,.016,.029,0xb6a688);
  const ceiling=band(-.0576,.0576,inner+.117,177.293,14);
  s.mass(ceiling,6.451,.663,0,pale,0x8c8d85);s.cap(ceiling,6.431,0xf3dcb1);
  const lit=new Batch();
  for(const q of [-1,1]){
   const t=arc(s,q*.055,(inner+177)*.5);
   t.box(0,3.22,0,.407,6.458,28.282,pale);
   for(let j=-5;j<=5;j++){
    trim(t,-q*.217,3.08,j*2.516,.169,6.171,2.468,j%3===0?0xe9d2a9:0xebd6b1);
    trim(t,-q*.247,.18,j*2.516,.188,.245,2.516,0xa79072)
   }
   for(let k=0;k<5;k++){
    const z=-8.46+k*4.213,x=q*(4.328+.028*z);
    s.box(x,3.216,z,.744,6.433,.762,0xe2c396);
    trim(s,x,6.324,z,.825,.146,.879,0xceac79);
    trim(s,x,.169,z,.859,.321,.901,0xd5c2a5);
    for(let j of [-1,1])trim(s,x+j*.321,3.275,z+.392,.029,5.923,.055,0xf2dabb)
   }
   for(const w of [3.442,5.213])trim(s,q*w,6.328,.147,.149,.173,21.711,0xfde4ad);
   for(let j=0;j<3;j++){
    const x=q*(2.749+2.455*j);
    sheet(s,glass,x,11.06,2.443,-.069,11.76);
    recordPrism(s,rectangle(x,11.06,2.489,.211),-.214,11.775);
    trim(s,x-q*1.181,5.721,11.073,.12,11.538,.159,iron)
   }
   trim(s,q*9.352,5.532,11.047,1.303,12.398,.521,ash);
   recordPrism(s,rectangle(q*9.352,11.025,1.38,.521),-.485,11.7);
   s.box(q*1.472,2.223,11.058,.174,4.537,.211,brown);
   const p=s.ring(q*6.842,-12.216,1.367,29,2.414);
   s.mass(p,.019,1.102,0,0x955d36,0xcda26c);
   for(let j=0;j<39;j++){
    const a=tau*j/39;trim(s,q*6.842+1.341*Math.cos(a),.59,-12.216+3.331*Math.sin(a),.081,1.052,.131,j%3?lintel:brass,a)
   }
   const u=q*5.843;
   for(let j=0;j<31;j++){
    const a=tau*j/31,y=5.303+.226*Math.sin(a*2.4);
    trim(s,u+1.74*Math.cos(a),y,-11.632+1.62*Math.sin(a),.094,.689,.077,0xe6bc7d)
   }
   // Double, ribbed pendant above the public desk and a luminous
   // cove. A single light batch avoids adding lights to the whole map.
   for(const r of [.96,1.544]){
    for(let k=0;k<36;k++){
     const p=(i,b)=>{const a=i*tau/36;return [u+r*Math.cos(a),4.81+.428*(r-.96)+b+.226*Math.sin(a*2),-11.632+r*.908*Math.sin(a)]};
     patch(s,lit,p(k,0),p(k+1,0),p(k+1,.38),p(k,.38),k%2?0xffeac2:0xf9c881);
     if(k%9===0)brace(s,p(k,.423),[u,6.415,-11.632],.021,0xad925f,4)
    }
   }
   patch(s,lit,[q*3.357,6.236,-11.042],[q*3.507,6.236,-11.042],
     [q*3.507,6.236,11.019],[q*3.357,6.236,11.019],0xffeab9);
   for(let i=0;i<4;i++){
    const z=-7.489+4.423*i,X=q*(8.029+.053*z);
    patch(s,lit,[X,6.039,z],[X+.026,6.039,z+3.97],[X+.026,6.246,z+3.97],[X,6.246,z],0xffe8bd);
    const k=setAxis(s,X,z+1.969,-.05*q);
    trim(k,0,3.047,0,.047,5.358,3.521,0x75604a);
    trim(k,-q*.041,3.391,0,.047,4.721,3.286,i%3===2?0x77969d:0x608087);
    trim(k,-q*.077,3.413,0,.063,4.796,.08,0x514537);
    for(let j=0;j<5;j++)trim(k,-q*.072,1.01+j*.905,0,.061,.034,3.217,0x829590);
    trim(k,-q*.106,1.037,0,.158,.159,3.409,0xc2ae86)
   }
   for(let k=-2;k<=2;k++){
    trim(s,q*7.026,6.298,k*3.444,.142,.161,.288,0xffefc9);
    trim(s,q*5.86,6.376,k*3.444,.214,.082,.21,0x856743)
   }
  }
  lit.build(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  sheet(s,glass,0,11.059,2.933,4.506,11.729);
  for(let h of [4.492,6.75,9.65])trim(s,0,h,11.069,20.028,.183,.226,iron);
  s.box(0,8.09,11.052,2.932,7.34,.079,0x5b6766)
 }

 function waterRoom(s,glass){
  // The low pavilion has short flat ends. It is joined to the main deck
  // by a bridge. The floors and the solid glazed edge have separate contact.
  const f=setAxis(s,4.619,33.946,-.024);
  const points=(k=0)=>{
   const side=q=>Array.from({length:21},(_,j)=>{
    const x=(j-10)*.1;
    return [q*x*(18.14+k),q*(5.094+4.692*(1-x*x)+k)]
   });
   return [...side(-1),...side(1)]
  };
  const p=points(),q=points(1.066);
  floor(f,points(.264),0,.713,0xa89376);
  for(let j=-4;j<=4;j++){
   const u=j*1.916;
   trim(f,u,.032,0,.037,.027,16.031,0x8d684c)
  }
  for(let k=-8;k<=8;k++)trim(f,0,.033,k*.973,17.187,.026,.025,0x997653);
  f.mass(q,5.64,.609,0,0xb9c2c1,cap);f.cap(q,5.629,0xd7cbb8);
  for(let i=0;i<p.length;i++){
   const [x,z]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z);
   const a=Math.atan2(v-z,u-x),r=setAxis(f,(x+u)*.5,(z+v)*.5,a);
   const exit=z<0&&v<0&&Math.min(x,u)<-1.84&&Math.max(x,u)>-8.513;
   if(!exit){
    sheet(r,glass,0,0,l,-.006,5.67,0x739ca3);
    recordPrism(r,rectangle(0,0,l+.059,.178),-.475,5.66);
    trim(r,0,.182,0,l,.313,.233,iron);
    trim(r,0,4.582,0,l,.145,.197,iron)
   }
   trim(r,0,5.339,0,l,.624,.346,0x686b65);
   if((i===20||i===41))for(let j=-2;j<=2;j++)trim(r,j*1.998,2.687,0,.135,5.71,.164,iron);
   if(exit)continue;
   f.post(x,2.633,z,.076,5.87,iron);
   if(i%4===3){
    const x1=x*.897,z1=z*.919;
    f.post(x1,2.284,z1,.217,7.247,0xb4bab3);
    f.post(x1,-.693,z1,.336,.847,iron)
   }
  }
  for(let i of [-1,1]){
   f.box(i*13.9,1.224,.22,.394,2.483,10.622,0x7d8b89);
   f.box(i*10.481,.299,.24,3.814,.615,7.991,0x665243);
   for(let j=-2;j<=2;j++){
    trim(f,i*9.87,.646,.24+j*1.559,2.769,.236,1.509,0xa39e86);
    trim(f,i*11.349,1.139,.24+j*1.559,.44,1.179,1.517,0x7b8c84)
   }
   for(let k=0;k<17;k++)trim(f,i*12.951,2.712,k*.399-3.21,.427,5.673,.084,0x866947)
  }
  for(let k=-4;k<=4;k++)trim(f,k*2.746,5.602,0,.163,.104,14.886,0xc0b89d);
  const v=20.855;
  deckSlab(s,.026,v,5.646,9.713,0,.481,0x826552);
  for(let k=-10;k<=10;k++)trim(s,.026,.037,v+.449*k,5.653,.032,.05,0x4c3d33);
  for(let d of [-1,1]){
   const x=d*2.74;
   s.box(x,.574,v-.241,.133,1.194,8.945,brown);
   for(let i=0;i<=14;i++)trim(s,x,.603,v-4.546+i*.628,.089,1.169,.107,brown);
   trim(s,x,1.191,v-.207,.202,.092,9.28,0xa4876b)
  }
 }
 function build(s){
  s.base=base;s.b.y=s.b.h+base;
  const glass=new Batch();
  roof(s);skin(s);terrace(s);north(s,glass);lobby(s,glass);waterRoom(s,glass);
  glass.build(new T.MeshPhongMaterial({vertexColors:true,opacity:.446,transparent:true,
   depthWrite:false,side:T.DoubleSide,shininess:42}),false,false);
  return true
 }
 return {prepare,clear,shade,build,angle}
})();
