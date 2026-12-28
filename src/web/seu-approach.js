'use strict';
// The map joins two surveys near z = 1440. Keep edge numbers and all
// junctions. Move only degree-two bridge seams so the deck spans both banks.
// Cross sections use the local carriageway direction: +offset to the right.
const SEUApproach=(()=>{
 const plan=new WeakMap();
 const sy=[611,612,631,632,633,634],sl=[609,610,619,620,621,622],side=[613,614,644,645,646,647];
 const decks=[631,634,620,622,645,647];
 const bands=[
  [174,461,902.9,1101.7],[174,461,1125.7,1439.99],
  [611,612,1440,1523.416],[632,633,1598.92,1969.34],[632,633,2032.48,2156.2],
  [32,426,783.04,1439.78],[609,610,1440,1454.4],[619,621,1512.88,1871.6]
 ];
 const suGate=[-654.321,1111.958],cross=[-216.031,1999.782];
 const onMain=(x,z,b)=>Math.abs(x-cross[0])<95+b&&Math.abs(z-cross[1])<58+b&&
  Math.abs(x-cross[0]-.537*(z-cross[1]))<26.9+b*1.13&&
  Math.abs(z-cross[1]+.082*(x-cross[0]))<23.824+b*1.015;
 const onPark=(x,z,b)=>Math.abs(x-suGate[0])<40+b&&Math.abs(z-suGate[1])<38+b&&
  Math.abs(x-suGate[0]-.311*(z-suGate[1]))<21.743+b*1.049&&
  Math.abs(z-suGate[1]+.311*(x-suGate[0]))<10.052+b*1.049;
 function apron(x,z,b=0){
  return x>417&&x<702&&SEUXinghua.apron(x,z,b)||z>1040-b&&x< -127+b&&(onMain(x,z,b)||onPark(x,z,b)||SEUSuyuan.apron(x,z,b))
 }
 function reserve(x,z){
  if(z<887||z>2176)return false;
  // No lamp columns in a motorway deck, toll canopy or bus turnout.
  if(apron(x,z,5.91))return true;
  if(x< -400&&z<1466){
   if(z>1393&&Math.abs(z-1431+.142*(x+527))<25.643)return true;
   if(x> -813&&x< -665&&z>1036&&z<1181)return true
  }
  if(x>816&&x<1120){
   if(z<1070&&Math.abs(z-942+.551*(x-957))<32.221)return true;
   if(z>1180&&z<1367&&Math.abs(z-1297+.382*(x-970))<25.314)return true
  }
  return x>576&&x<784&&z>1277&&z<1395||x> -456&&x< -408&&z>1572&&z<1603
 }
 function prepare(d,info,junctions,paths){
  const r=d.roads;
  if(d.k!=='seu'||!d.valley||plan.has(d)||r[631]?.[4]!=='苏源大道'||r[620]?.[4]!=='双龙大道')return;
  const ptr={water:[],trails:[]};plan.set(d,ptr);
  function span(before,index,after,p,q,tail=1,head=1){
   const a=r[before][2],b=r[after][2];
   a.splice(a.length-tail,tail,p);b.splice(0,head,q);
   const mid=r[index];
   mid[2].splice(0,mid[2].length,p,q);mid[3]=1
  }
  span(611,631,632,[-482.63,1536.39],[-450.94,1593.513]);
  span(633,634,612,[-435.68,1575.14],[-463.68,1524.52]);
  span(609,620,619,[965.2,1456.56],[964.98,1511.78],2);
  span(621,622,610,[978.632,1510.81],[977.48,1455.9],2);
  span(613,645,644,[934.641,1455.93],[934.162,1512.48],1,2);
  span(646,647,614,[1007.109,1510.11],[1005.94,1454.79],2);
  for(const ids of [sy,sl,side])for(const i of ids){
   const a=r[i];
   a[1]=ids===sy?12.704:ids===sl?11.649:6;
   const asphalt=ids===sy?'seuWide':ids===sl?'seuSix':'seuEmpty';
   info.set(a[2],{...info.get(a[2]),i,city:true,one:1,name:a[4],asphalt})
  }
  for(const i of [623,624]){
   // The east stretch already has a specific treatment for Mozhou East Rd.
   const a=info.get(r[i][2]);if(a)a.linkWest=true
  }
  const lab=d.b.find(b=>b.id===299961597);
  if(lab)lab.alias='金智楼南楼 电工电子实验中心 电工电子实验楼';
  const main=d.b.find(b=>b.id===299961621);
  if(main)main.alias='金智楼北楼 计算机教学实验中心';
  water(d,paths,ptr);
  SEUSuyuan.prepare(d,paths,info,junctions);
  SEUBypass.prepare(d,info,junctions);
  SEUXinghua.prepare(d,info,junctions,paths)
 }
 // Ponds visible north of the bypass, separated by planted dams. Outline
 // estimates checked against NIR. No claim of a measured shoreline.
 function water(d,paths,ptr){
  const ring=(name,ps)=>{
   let twice=0;
   for(let i=0;i<ps.length;i++){
    const [x,z]=ps[i],[u,v]=ps[(i+1)%ps.length];twice+=x*v-z*u
   }
   d.areas.push(['water',[ps],'',[],name,Math.abs(twice)*.5]);
   const xs=ps.map(p=>p[0]),zs=ps.map(p=>p[1]);
   ptr.water.push({p:ps,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)})
  };
  ring('杏花村 · 西池',[[-328,1283],[-315,1257],[-299,1190],[-293,1163],[-286,1142],[-272,1127],
   [-250,1115],[-246,1103],[-235,1099],[-219,1101],[-192,1096],[-171,1086],[-147,1072],[-139,1076],
   [-151,1093],[-168,1105],[-196,1122],[-230,1137],[-249,1151],[-266,1174],[-277,1206],[-286,1240],
   [-294,1268],[-288,1289],[-296,1297],[-319,1294]]);
  ring('杏花村 · 弯湖',[[-118,1044],[-111,1033],[-95,1012],[-81,1002],[-61,1003],[-44,1011],[-32,1021],
   [-43,1044],[-34,1064],[-12,1086],[4,1118],[21,1153],[39,1173],[66,1188],[89,1196],[84,1223],
   [73,1241],[54,1248],[24,1246],[3,1242],[-32,1248],[-80,1248],[-115,1243],[-133,1248],[-157,1269],
   [-179,1294],[-185,1288],[-161,1256],[-138,1236],[-116,1231],[-75,1236],[-18,1236],[18,1230],
   [40,1224],[43,1214],[14,1184],[7,1153],[-3,1150],[-17,1165],[-34,1166],[-41,1152],[-33,1131],
   [-37,1110],[-49,1083],[-62,1066],[-81,1059],[-96,1067],[-103,1052]]);
  ring('杏花村 · 南塘',[[110,1214],[142,1196],[169,1184],[203,1168],[230,1158],[257,1156],
   [271,1163],[274,1181],[267,1196],[228,1209],[202,1216],[169,1231],[136,1245],[117,1248],[105,1237]]);
  ring('杏花村 · 东池',[[204,1045],[214,1021],[235,1007],[254,1005],[267,1015],[272,1037],
   [265,1058],[250,1072],[231,1071],[209,1060]]);
  // The former northern pond near (565,920) has no open-water return
  // in Oct or Nov 2026. Leave its vegetation, visible on all three dates.
  ring('殷巷互通 · 西塘',[[651,1156],[667,1158],[690,1181],[705,1186],[727,1188],[749,1188],
   [761,1198],[759,1213],[737,1232],[722,1250],[722,1274],[710,1282],[680,1276],[652,1262],
   [631,1232],[630,1208],[638,1178]]);
  ring('殷巷互通 · 东塘',[[778,1119],[795,1090],[820,1075],[845,1073],[862,1081],[878,1102],
   [880,1119],[870,1128],[846,1117],[832,1114],[819,1122],[810,1140],[818,1153],[845,1165],
   [858,1180],[853,1198],[835,1207],[812,1210],[834,1220],[853,1238],[856,1255],[864,1265],
   [853,1275],[831,1271],[817,1252],[796,1237],[784,1214],[777,1189],[766,1165],[767,1138]]);
  ring('殷巷互通 · 路南水塘',[[821,1386],[865,1391],[883,1398],[885,1415],[879,1420],
   [856,1417],[838,1430],[822,1431],[816,1416]]);
  const path=(ps,w=3.28)=>{
   d.roads.push(['walk',w,ps,0,'','path']);paths.set(ps,'seuStone');ptr.trails.push(ps)
  };
  path([[-450.6,1322.8],[-369,1309],[-328,1305],[-315,1307],[-280,1306],[-248,1301],[-194,1287],
   [-178,1262],[-142,1229],[-125,1220],[-90,1223],[-66,1226],[-35,1225],[9,1221],[22,1215],
   [-7,1181],[-47,1177],[-74,1121],[-112,1084],[-122,1082],[-133,1105],[-155,1123],[-215,1149],
   [-248,1174],[-263,1207],[-280,1260],[-272,1281],[-261,1303]]);
  path([[-450.6,1322.8],[-456,1290],[-459,1241],[-449,1194],[-454,1167],[-458,1123],
   [-468,1080],[-462,1049],[-451,1036],[-433,1031],[-387,1035],[-309,1049],[-245.7,1060.7],[-207,1057],[-154,1044],[-126.1,1042.5]],4.31);
  path([[-295.9,1095],[-312,1158],[-325,1218],[-338,1269],[-341,1306]]);
  path([[-70.8,976.7],[-29,993],[5,1016],[19,1039],[57.2,1058.7]]);
  path([[164,1041.5],[192,1022],[205,993],[224,975],[263,967],[279,971],[307,988],[328.7,1029.1]]);
  path([[221.9,1144.7],[170,1166],[139,1176],[103,1183],[72,1180],
   [44,1162],[21,1132],[7.3,1086.4],[-19,1065],[-24,1033],[-29,993]]);
  for(let i=577;i<=581;i++)ptr.trails.push(d.roads[i][2])
 }
 function clear(x,z){
  if(D.k!=='seu'||z<627||z>2181)return false;
  if(z<806)return SEUXinghua.clear(x,z);
  const ptr=plan.get(D);
  if(!ptr)return false;
  if(reserve(x,z)||SEUSuyuan.clear(x,z)||SEUBypass.clearance(x,z))return true;
  if(z>883&&z<1455){
   for(const r of ptr.water)if(x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1&&inRing(x,z,r.p))return true
  }
  return false
 }

 // x-axis follows a cross street, z-axis follows the avenue.
 function frame(X,Z,c,s,ux,uz){
  const dx=ux??-s,dz=uz??c;
  const pt=(x,z,h)=>{const u=X+c*x+dx*z,v=Z+s*x+dz*z;return h==null?[u,v]:[u,height(u,v)+h,v]};
  function pave(g,w,d,y){
   const nx=Math.ceil(w/1.77),nz=Math.ceil(d/1.77);
   const white=0xffffff;
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const a=w*(i/nx-.5),b=d*(j/nz-.5),p=a+w/nx,q=b+d/nz;
    const u=pt(a,b,y),v=pt(a,q,y),r=pt(p,q,y),t=pt(p,b,y);
    g.tri(u,v,r,white,[a/10,b/10,a/10,q/10,p/10,q/10]);
    g.tri(u,r,t,white,[a/10,b/10,p/10,q/10,p/10,b/10])
   }
  }
  function mark(g,x,z,w,d,turn=false,dy=0){
   const a=turn?Math.atan2(-dx,dz):Math.atan2(s,c);
   groundPatch(g,...pt(x,z),w,d,a,.139+dy,0xe5e3d5)
  }
  return {pave,mark,pt}
 }
 const park=frame(...suGate,.954915,-.29688);
 const main=frame(...cross,.99648,-.08384,.470014,.882659);
 function surface(mk){
  if(!plan.has(D))return;
  const road=mk('seuEmpty');
  park.pave(road,42.2,19.27,.093);
  main.pave(road,58.4,50.94,.092);
  // Southeast corner of Suyuan / Mozhou. Both through streets take
  // priority over the small triangular turning bays.
  for(const [u,v,w,l,r]of [[-26,-25,29,7.45,-.978],[27,23,28,6.44,-.952],[24,-24,25,7.02,.413],[-25,24,23,6.25,.359]])
   groundPatch(road,...main.pt(u,v),w,l,r,.082);
  // Close the missing centre strip up to the existing islands on
  // Mozhou East Road. The green ends stay short of the turn pockets.
  const b=mk('curb');
  for(const [from,to] of [[-446,-251.19],[-181.516,-95.49]]){
   const wet=x=>x< -299?2008+(x+299)*-.126:x< -224?2008-(x+299)*.095:x< -99?2000-(x+224)*.059:1992.62;
   const n=Math.ceil((to-from)/1.316);
   const row=i=>{
    const x=lerp(from,to,i/n),q=wet(x);
    const r=x< -224?4.116:3.212,w=r*Math.sqrt(Math.max(.001,1-(1-clamp(Math.min(x-from,to-x)/r,0,1))**2));
    const p=(z,h)=>[x,height(x,q+z)+h,q+z];
    return [p(-w,.065),p(-w,.226),p(-.928*w,.226),p(-.928*w,.17),p(0,.269),p(w*.928,.17),
     p(w*.928,.226),p(w,.226),p(w,.065)]
   };
   let p=row(0);
   for(let i=1;i<=n;i++){
    const x=lerp(from,to,(i-.5)/n),q=wet(x),t=row(i);
    groundPatch(road,x,q,(to-from)/n+.093,14,x< -299?-.122:-.063,.062);
    for(let j=0;j<8;j++)b.quad(p[j],p[j+1],t[j+1],t[j],j===3||j===4?0x607b42:j===0||j===7?0x95928b:0xd6d0c4);
    p=t
   }
  }
  SEUSuyuan.surface(mk);SEUBypass.surface(mk);SEUXinghua.surface(mk)
 }
 function paint(g){
  if(!plan.has(D))return;
  const stripe=(p,x,z,w,d,count,vert)=>{
   for(let i=0;i<count;i++){
    const m=(i-(count-1)*.5)*.866;
    p.mark(g,x+(vert?0:m),z+(vert?m:0),w,d,vert)
   }
  };
  for(const s of [-1,1]){
   // Staggered halves leave a refuge between the carriageways.
   for(const half of [-1,1]){
    stripe(main,half*12.747,s*21.72,.393,4.29,21,false);
    stripe(main,s*26.3,half*12.09,4.143,.387,17,true);
    stripe(park,half*11.79,s*7.72,.405,3.02,17,false)
   }
   main.mark(g,s*12.81,s*25.41,13.95,.364);
   main.mark(g,s*29.96,-s*11.91,.368,12.35,true);
   park.mark(g,s*11.52,s*10.83,13.212,.307);
   for(let j=-1;j<=1;j++){
    // Lane arrows follow the oblique through road rather than the grid.
    const x=(12.97+j*3.505)*s,z=35.491*s;
    main.mark(g,x,z, .204,5.036,true);
    for(const q of [-1,1])groundPatch(g,...main.pt(x+.35*q,z-1.634*s),.233,2.178,-.489+q*s*.332,.139,0xe1dfd7);
    if(j)main.mark(g,x+j*s*.604,z+.911*s,1.304,.208,true)
   }
  }
  // Four bands on the down-road approach to the two parallel decks.
  for(const [idx,ds] of [[611,[35.714,54.337,73.081,91.18]],[633,[57.091,38.178]]]){
   const p=segments(D.roads[idx][2]);
   for(const start of ds)for(let i=0;i<6;i++){
    const t=idx===611?start:p.length-start,d=t+(i-2.5)*.457;
    const [x,z,a]=p.at(d);groundPatch(g,x,z,.195,11.515,-a,.089,0xd9d8ca)
   }
  }
  SEUSuyuan.paint(g);SEUBypass.paint(g);SEUXinghua.paint(g)
 }
 function shade(add){
  const ptr=plan.get(D);if(!ptr)return;
  const local=[];
  function tree(x,z,k,size=78,kind=1){
   if(clear(x,z)||motorRoad(x,z,null,1.66)||local.some(([u,v])=>(x-u)**2+(z-v)**2<21))return;
   if(D.b.some(b=>Math.abs(x-b.x)<140&&Math.abs(z-b.z)<140&&inside(x,z,b.p)))return;
   for(const trail of ptr.trails){
    for(let i=1;i<trail.length;i++){
     const [u,v]=trail[i-1],[U,V]=trail[i],a=U-u,b=V-v;
     if(Math.abs(x-u)>Math.abs(a)+5||Math.abs(z-v)>Math.abs(b)+5)continue;
     const t=clamp(((x-u)*a+(z-v)*b)/(a*a+b*b),0,1);
     if(Math.hypot(x-u-a*t,z-v-b*t)<3.86)return
    }
   }
   local.push([x,z]);add(x,z,size+((k*13)%21),kind)
  }
  for(const i of [32,426,174,461,611,612,632,633,619,621]){
   const p=segments(D.roads[i][2]);
   for(let t=9.67,k=0;t<p.length-4;t+=10.443,k++){
    const [x,z]=p.at(t,D.roads[i][1]*.5+5.248+.35*Math.cos(k*4.71));
    if(z<844||z>1962||x>0&&z>1830||z>1476&&z<1516||x<0&&z>1522&&z<1603)continue;
    if(Math.abs(x-964)<23&&Math.abs(z-1076)<331)continue;
    tree(x,z,k,63)
   }
  }
  for(const q of ptr.water){
   const p=segments([...q.p,q.p[0]]);
   for(let t=6,k=0;t<p.length;t+=12.732,k++){
    const [x,z]=p.at(t,-5.13-3.31*Math.sin(3.55*k));
    if(x>360&&z>1323||z>1282&&x< -210)continue;
    tree(x,z,k,63,k%5===2?4:1)
   }
  }
  for(let k=0;k<9;k++)tree(-154.9+k*6.48,1994.4-k*.35,k,40);
  for(let i=0;i<33;i++){
   tree(-298.281+i*5.561,1070.61-i*.97+4.6*Math.sin(i),i,48);
   tree(5.332+i*6.872,1114.5-i*.849+2.2*Math.cos(i),i,72);
   tree(363.921+i*6.871,921.22-i*2.941+2.56*Math.sin(i),i,69);
   tree(-358.658+i*6.384,1310.33-i*.923+2.39*Math.sin(i),i,65)
  }
  for(let k=0;k<35;k++){
   tree(531.433+k*10.773,1318.42+k*.491+4.885*Math.cos(k),k,58);
   tree(408.104+k*5.633,1133.283+21.643*Math.cos(k*2.397),k,56)
  }
  SEUSuyuan.shade(add);SEUXinghua.shade(add)
 }
 function accents(f,g){
  const ptr=plan.get(D);if(!ptr)return;
  // Small reed groups and patches of lotus leaves limited to the park;
  // there is no row of ornament along the drainage channel itself.
  const pads=[];
  for(let a=0;a<4;a++){
   const ps=ptr.water[a].p,p=segments([...ps,ps[0]]);
   for(let j=0;j<p.length;j+=13.59){
    const [x,z,h0]=p.at(j,.844+Math.abs(Math.cos(j*.315)));
    if(!inRing(x,z,ps))continue;
    const h=height(x,z);
    const floating=a===0&&Math.sin(j*.145)<.73||a===2&&Math.sin(j*.271)<-.12;
    for(let k=0;k<(floating?22:7);k++){
     const r=floating?.723*Math.sqrt(k):1.43,t=k*2.391+j,U=x+Math.cos(t)*r,V=z+Math.sin(t)*r*.89;
     if(!inRing(U,V,ps))continue;
     const y=height(U,V)+.087;
     if(floating){
      const size=.232+.166*Math.abs(Math.sin(j*1.052+k));
      pads.push([U,y,V,size,.483+.166*Math.sin(j*.117+k),size,k%3?0xb6d899:0x97ce82,t])
     }else{
      const u=Math.cos(t+h0),v=Math.sin(t+h0);
      g.tri([U-.057*u,h-.15,V-.057*v],[U+.049*u,h-.15,V+.049*v],
       [U+.364*v,h+.622+.228*Math.cos(t),V+.376*u],k%3===0?0x718740:0x97a855)
     }
    }
   }
  }
  // The same summer and winter switch as Crescent Bay. Keep the
  // variation deterministic so changing campus does not move a plant.
  for(const [x,z]of [[-271,1166],[-276,1175],[-281,1183],[-288,1203],[-292,1223],[-252,1145]]){
   for(let k=0;k<84;k++){
    const r=.791*Math.sqrt(k),a=k*2.411,U=x+r*Math.cos(a),V=z+r*Math.sin(a);
    if(!inRing(U,V,ptr.water[0].p))continue;
    const sz=.311+.107*Math.cos(k*z);
    pads.push([U,height(U,V)+.087,V,sz,.526+.083*Math.cos(k),sz,0xc4ed99,a])
   }
  }
  lilyPool(pads);
  SEUSuyuan.street(f,g)
 }
 return {prepare,apron,clear,reserve,paint,surface,shade,accents,bands,sy,sl,side,decks}
})();
