'use strict';
// Local road treatments for Jiulonghu only. Keep the source indices valid
// for the elevated roads in Wireless Valley, bus routes and driving graph.
const SEUWays=(()=>{
 const state=new WeakMap();
 const eas=[880.03,-9.76,-Math.PI/2-.05297];
 // Distances from the inscription, not from the road junction. The
 // overhead shows a long soil nose followed by a shorter hatched box.
 const eastBed={start:-6.29,nose:18.876,half:4.48};
 const eastHatch={x:-.73,z:27.388,w:8.486,d:8.966};
 const north=[240.26,-714.58,Math.PI-Math.atan2(16.6,61.8)];
 // Oct 9, 2025 · https://bwc.seu.edu.cn/2025/1015/c30496a542140/page.htm
 // Freeze the chosen traffic plan for the trip. Photo-mode lighting must
 // not reverse an occupied lane or invalidate an in-progress route.
 const peak=typeof location!=='undefined'&&new URLSearchParams(location.search).get('seuTraffic')==='peak';
 // Use one cross section for routing, the four readers and the road paint.
 // Jiyin Avenue is at positive v, and the pedestrian arch is on the east.
 const edge=[-6.076,-1.606,1.386,4.368,7.78];
 const northLanes=['northInA','northFlex','northOut','northOuter'].map((key,i)=>{
  const lo=edge[3-i],hi=edge[4-i],dir=i===0||i===1&&!peak?-1:1;
  return [key,(lo+hi)*.5,dir,hi-lo,i<2?hi:lo]
 });
 const west=[-838.4,98.4,Math.PI/2-.06137];
 function axis([x,z,a],f,b){
  const s=new Site({x,z,h:0,y:height(x,z)},-1,null,b,f,a);
  s.floor=(u,v)=>height(...s.pt(u,v))-s.base;
  return s
 }
 const roadLabels={
  '中央大道':'Central Avenue','南工路':'Nangong Road','东南路':'Dongnan Road',
  '南高东路':'East Nangao Road','南高南路':'South Nangao Road','南高北路':'North Nangao Road','南高西路':'West Nangao Road',
  '南工北路':'North Nangong Road','南工南路':'South Nangong Road',
  '两江西路':'West Liangjiang Road','两江东路':'East Liangjiang Road','两江北路':'North Liangjiang Road','两江南路':'South Liangjiang Road',
  '三江东路':'East Sanjiang Road','三江西路':'West Sanjiang Road'
 };
 function prepare(d){
  if(d.k!=='seu'||state.has(d))return;
  const info=new Map(),junctions={},routes={};
  if(typeof InstituteSite!=='undefined')InstituteSite.prepare(d);
  // Detour north of the flag pedestal on the stadium's east plaza.
  const east=d.roads[435];
  if(east?.[0]==='walk'&&east[2][0][0]===709.2&&east[2].length===4){
   const [a,b,c,e]=east[2],s=axis([564.6,12.4,-.064]);
   east[2]=[a,b,s.pt(125.47,-4.336),s.pt(118.21,-4.225),s.pt(110.81,-1.351),c,e]
  }
  if(typeof HallCourts!=='undefined')HallCourts.arrange(d);
  const paths=new Map();
  // Shore segments only. Red rubber stops at the stone approaches and
  // at the seven existing, individually navigable spans of Jiuqu Bridge.
  for(const id of [53,79,87,102,522]){
   const p=d.roads[id];
   if(p?.[0]==='walk'&&p[2][0][0]<-250)paths.set(p[2],id===53||id===102?'seuStone':'seuJog')
  }
  // Longitudinal passages between the paired dormitory courts.
  // Use the red brick footway on the existing lines.
  for(const i of [263,265,267,268,271,273,403]){
   const r=d.roads[i];
   if(r?.[0]==='walk'&&r[2][0][0]>456){r[1]=5.724;paths.set(r[2],'seuWalk')}
  }
  // The lawn is bounded by the existing ring. Reuse the four precise
  // connections to the arc so walking and driving stay on one plan.
  if(d.areas[5]?.[4]==='李文正图书馆前大草坪'){
   for(const [i,w]of [[414,4.56],[508,5.36],[509,5.14],[510,5.14],[511,5.14],[512,5.14]]){
    const r=d.roads[i];
    if(r?.[0]==='walk'){r[1]=w;paths.set(r[2],'seuStone')}
   }
  }
  // The two clipped gardens between the pavilion and Sanjiang Road,
  // and the short tree line in front of Jinzhi's glass screen.
  d.trees=d.trees.filter(([x,z])=>!(
   z> -324&&z< -217&&Math.abs(x+159.94-.059*(z+321.6))<32.4||
   x> -67.6&&x<25.5&&z>290&&z<325.86-.062*(x+20)||
   x> -73&&x< -54&&z>341.74&&z<356.76));
  // The flanking trees in the two South Gate photographs remain below
  // the top floors. Generic woodland can otherwise close the whole vista
  // between the library, the inner pair of towers and the roundel.
  for(const t of d.trees){
   const [x,z]=t,a=Math.abs(x+99.1-.062*(z-659.9));
   if(z<397||z>599||a>120||a>46+(600-z)*.581)continue;
   const shoulder=a<36?-4:0;
   const size=40+.237*(562-z)+shoulder+6*Math.cos(x*.42+z*.31)**2;
   t[2]=Math.min(t[2],Math.max(34,Math.round(size)));
   if(a<40)t[3]=1
  }
  state.set(d,{info,junctions,routes,paths});
  const center=(id,ps,extra)=>{
   // Copy a line, keeping its original endpoints in the routing overlay.
   const row=d.roads[id].slice();row[2]=ps;d.roads[id]=row;
   junctions[id]=[0,0,extra||ps]
  };
  const enter=(name,w,ps,one=0)=>{
   const ix=d.roads.length;d.roads.push(['road',w,ps,0,name,'gate_model']);
   junctions[ix]=[one,0,null];return ix
  };
  // A median occupies the old single line. Split only east of Nangaodong
  // Road. Both branches meet the unchanged crossing at exactly one node.
  if(d.roads[226]?.[4]==='南工路'&&d.roads[226][2][0][0]===752.9){
   const [a,b]=d.roads[226][2],start=[866.6,-6.3],end=[919.48,-9.13];
   center(226,[a,start],[a,[799.6,-2.8],start]);
   // Wide straight apron between the eastern circle and the
   // split gate. Keep the road graph and its incoming tangents.
   d.roads[226][1]=16.688;
   // Move the two old centre-road tree rows back behind the kerbs.
   // Do not plant a conifer across the view to the silver gymnasium.
   d.trees=d.trees.filter(([x,z])=>x<752.91||x>866.72||Math.abs(z+.3+(x-752.9)*.05277)>11.17);
   for(const q of [-1,1])for(let i=0;i<7;i++){
    const x=769.21+13.819*i+(q===-1?2.37:0),z=-.3-(x-752.9)*.05277+q*11.948;
    if(Math.abs(x-819)>3.21)d.trees.push([x,z,58+(i+(q<0?1:3))%4*4,1])
   }
   const s=axis(eas);
   for(const q of [1,-1]){
    const pts=[start,[868.84,q>0?-9.68:-4.31],[870.42,q>0?-13.14:-2.5],[872.68,q>0?-15.44:-1.61],
     ...[-4.68,-1,3.61,9.08,13.08].map(v=>s.pt(q*7.64,v)),
     ...[[18.74,7.545,-.132],[23.78,7.02,-.528],[28.882,6.76,-.908],
      [31.482,6.342,-1.146],[34.382,4.528,-1.734],[37.168,1.91,-2.268]]
      .map(([v,u,off])=>s.pt(q*u+off,v)),end];
    routes[q>0?'eastIn':'eastOut']=enter('南工路',5.88,pts,-q)
   }
   enter('南工路',7,[end,b])
  }
  // Two lanes in each direction except in the afternoon peak. The
  // second lane from the west then carries traffic out towards Jiyin.
  // Local positive X points west, +Z points towards Jiyin Avenue.
  let fourth=null;
  if(d.roads[259]?.[4]==='两江东路'&&d.roads[259][2].length===4){
   const [a,b,c,e]=d.roads[259][2],s=axis(north);
   center(259,[a,b,c],[a,[274,-586],b,c]);
   for(const [key,u,one,width]of northLanes){
    const pts=[c,...[[-16,.273],[-11,.761],[-9,key==='northOuter'?.949:.894],[-7,1],[12,1],[21,.932],[31,.546],[38,.232]].map(([v,m])=>s.pt(m*u,v)),e];
    const add=()=>routes[key]=enter('两江东路',width,pts,one);
    if(key==='northOuter')fourth=add;else add()
   }
  }
  // The granite portal occupies the boundary node of West Gate. Pass on
  // either side and rejoin at the original intersection with Nangaoxi.
  if(d.roads[97]?.[4]==='南工路'&&d.roads[97][2][0][0]===-893.2){
   const a=d.roads[97][2][0],s=axis(west),from=[-804.9,96.5],to=[-874.1,100.72];
   const rest=StreetJunctions.seu[97][2].slice(2);
   center(97,[from,rest.at(-1)],rest);
   for(const q of [-1,1]){
    const ps=[from,...[[-28.1,1.1],[-24,3.24],[-14.96,9.46],[-10,11.37],[-5.6,11.85],[6.21,11.85],[10.28,11.52],[14.4,10.26],[23.9,4.06],[29.75,1.48]].map(([v,u])=>s.pt(u*q,v)),to];
    routes[q>0?'westIn':'westOut']=enter('南工路',5.44,ps,-q)
   }
   enter('南工路',7,[a,to])
  }
  // Flat T-shaped apron to the north of Zhishan Pavilion. Keep the
  // approach from the library connected to the original footpath.
  if(d.roads[586]?.[2]?.[1]?.[1]===-367.8){
   const s=axis([-162.7,-384,-.054]);
   for(const [w,ps] of [[10.82,[[0,-9],[0,-24.82]]],[3.62,[[-31.82,-24.82],[0,-24.82],[32.27,-24.82]]],
     [10.73,[[0,8.88],[0,16.41]]],[10.04,[[-13.57,0],[13.57,0]]]]){
    const p=ps.map(([x,z])=>s.pt(x,z));paths.set(p,'seuStone');d.roads.push(['walk',w,p,0,'','footway'])
   }
  }
  SEUSouth.prepare(d,info,junctions);AdminCourt.prepare(d);
  if(typeof SEUServices!=='undefined')SEUServices.prepare(d);
  if(typeof Deyue!=='undefined')Deyue.prepare(d);
  if(typeof Liangjiang!=='undefined')Liangjiang.prepare(d);
  if(typeof PlumGarden!=='undefined')PlumGarden.prepare(d,paths);
  if(typeof NorthCampus!=='undefined')NorthCampus.prepare(d);
  if(typeof SEUFacilities!=='undefined')SEUFacilities.prepare(d,paths);
  if(typeof SEUStream!=='undefined')SEUStream.prepare(d,paths);
  if(typeof NortheastGate!=='undefined')NortheastGate.prepare(d,paths);
  // Keep the island's surveyed site, just update the skyline and record
  // which aspects are estimates rather than a completed, measured survey.
  const academy=d.b.find(b=>b.id===1488713409);
  if(academy)Object.assign(academy,{h:18.73,zh:'钟山书院 · 施工航拍复原',
   sourceLabel:'东南大学基建处 · 2026 年 11 月现场，庭院及饰面推定',
   progressUrl:'https://jbjsc.seu.edu.cn/2026/1201/c44715a591471/page.htm',
   method:'Original island and parcel. Eaves, skylight, courts and gate from SEU site views, 2025–26. Heights, finishes and planting are estimates.'});
  for(const [i,[type,w,ps,flag,name,cls]]of d.roads.entries()){
   if(type!=='road'||flag)continue;
   const active=cls==='unclassified'&&w>=6.5&&!!roadLabels[name],gate=cls==='gate_model'&&i>607&&ps.length>2;
   if(!active&&!gate)continue;
   const one=(junctions[i]||StreetJunctions.seu[i])?.[0]||0;
   info.set(ps,{i,active,gate,one,name,asphalt:gate||i===226?'seuEmpty':one?'seuDivided':'seuTwo'})
  }
  if(typeof SEUWest!=='undefined')SEUWest.prepare(d,paths);
  if(typeof Nangong!=='undefined')Nangong.prepare(d,info);
  if(typeof Youju!=='undefined')Youju.prepare(d,paths);
  if(typeof LakePark!=='undefined')LakePark.prepare(d,paths);
  if(typeof EastLake!=='undefined')EastLake.prepare(d,paths);
  if(typeof YouhuCourt!=='undefined')YouhuCourt.walks(d,paths);
  if(typeof ValleyLayout!=='undefined')ValleyLayout.avenue(d,info);
  if(typeof SEULoop!=='undefined')SEULoop.prepare(d,info);
  if(typeof SEURim!=='undefined')SEURim.prepare(d,info);
  if(typeof FutureLab!=='undefined')FutureLab.prepare(d,paths);
  if(typeof SEUMetro!=='undefined')SEUMetro.prepare(d,paths);
  if(typeof MeiSite!=='undefined')MeiSite.prepare(d,paths);
  if(typeof Yougu!=='undefined')Yougu.prepare(d,info,junctions,paths);
  if(typeof SEUApproach!=='undefined')SEUApproach.prepare(d,info,junctions,paths);
  if(typeof SEUAvenues!=='undefined')SEUAvenues.prepare(d,info);
  if(typeof SEUStream!=='undefined')SEUStream.north(d,paths);
  if(typeof ValleyLayout!=='undefined')ValleyLayout.parkingLane(d,info,junctions);
  // Append the fourth spoke after the overlay. Existing loop, bridge
  // and shuttle overrides refer to the other added roads by index.
  if(fourth){
   const i=fourth();
   info.set(d.roads[i][2],{i,active:false,gate:true,one:1,name:'两江东路',asphalt:'seuEmpty'})
  }
 }
 function walk(ps){return state.get(D)?.paths.get(ps)}
 function route(d,i){return state.get(d)?.junctions[i]}
 function road(ps){return state.get(D)?.info.get(ps)}
 function gateZone(x,z){
  return D.k==='seu'&&(apron(x,z)||z>329&&z<635&&Math.abs(x+99.1-.062*(z-659.9))<28.41||x>862&&x<912&&Math.abs(z+10)<25||Math.abs(x+98)<26&&z>646&&z<713||
   Math.abs(x-240)<16&&Math.abs(z+714)<24||Math.abs(x+838)<28&&Math.abs(z-98)<25)
 }
 function clearLawn(x,z){
  if(D.k!=='seu')return false;
  if(z< -331&&z> -425&&Math.abs(x+162.7-.054*(z+384))<32.8)return true;
  return x> -384&&x<114&&z>64&&z<306&&D.areas[5]?.[4]==='李文正图书馆前大草坪'&&inRing(x,z,D.areas[5][1][0])
 }
 function turf(c,planted){
  if(D.areas[5]?.[4]!=='李文正图书馆前大草坪')return;
  const ps=D.areas[5][1][0];
  c.save();c.beginPath();
  ps.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));
  c.closePath();c.clip();c.translate(-135,53);c.rotate(-.064);
  c.fillStyle='#849d43a2';c.fillRect(-290,-30,580,320);
  // Broad, slightly uneven mowing runs seen in the aerial photograph.
  // Keep one continuous colour field beneath all four radial paths.
  for(let j=-38;j<38;j++){
   const x=j*7.4;
   c.fillStyle=j%2?'#cddb9318':'#4474360c';
   c.fillRect(x,-30,7.27,320);
   c.fillStyle='#dbc1780d';
   const r=Math.cos(j*6.679);
   c.fillRect(x+2.46+.34*r,12+46*Math.cos(j*1.415),1.611+r*.62,179+63*r)
  }
  c.restore();
  const allee=axis([-159.93,-321.6,-.059]);
  for(const q of [-1,1]){
   for(const v of [5.26,14.5,24.21,34.26,45.4,54.8,65.2,73.2,83.72,94.91]){
    planted.push([...allee.pt(q*29.3,v),91+Math.round(Math.cos(v)*6),1]);
    if(v<74)planted.push([...allee.pt(q*(v<40?4.1:4.51),v),64+Math.round(Math.sin(v)*9),1])
   }
   for(const v of [5,12.4,21,28.9])planted.push([...allee.pt(q*v,39.55),76,1]);
   for(const v of [5.2,15.2,25.2])planted.push([...allee.pt(q*v,78.61),66,1])
  }
  for(let i=0;i<12;i++){
   const x=-50+i*5.97;
   planted.push([x,316.61-.062*(x+20),44+i%3*3,1])
  }
  // Tree row in the narrow median of the divided arc, outside the
  // lawn. Intersect rays with both carriageways, even on unequal bends.
  function distance(ps,x,z){
   for(let j=1;j<ps.length;j++){
    const [a,b]=ps[j-1],[u,v]=ps[j],dx=u-a,dz=v-b;
    const det=x*dz-z*dx;
    if(Math.abs(det)<.001)continue;
    const t=((a+135)*z-(b-53)*x)/det,l=((a+135)*dz-(b-53)*dx)/det;
    if(t>=0&&t<=1&&l>239&&l<277)return l
   }
  }
  for(const side of [-1,1])for(let i=0;i<37;i++){
   const a=.061+side*(.115+i*.0369),x=Math.sin(a),z=Math.cos(a);
   const [u,v]=(side<0?[328,338]:[331,333]).map(k=>distance(D.roads[k][2],x,z));
   if(u-v>=10.15){
    const l=(u+v)*.5;planted.push([-135+l*x,53+l*z,74+i%3*3,1])
   }
  }
 }
 function streetPaint(mode){
  const c=canvas(512),walk=mode==='seuWalk',two=mode==='seuTwo',one=mode==='seuDivided';
  let seed=641,random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216;
  c.fillStyle=walk?'#807974':'#585e61';c.fillRect(0,0,512,512);
  if(mode==='seuCityWalk'){
   for(let j=0;j<20;j++)for(let i=0;i<8;i++){
    const x=i*64,y=j*25.6;
    c.fillStyle=(i===3||i===4)?'#d0b073':['#b6afa3','#aba59a','#b5aea1','#afa99d'][Math.floor(random()*4)];
    c.fillRect(x+1.519,y+.59,61.93,24.717);
    if(i===3||i===4){
     c.fillStyle='#e0bd7e';
     for(let a=0;a<4;a++)c.fillRect(x+5.721+a*15.92,y+1.80,6.318,22.106)
    }
   }
  }else if(mode==='seuJog'||mode==='seuStone'){
   const stone=mode==='seuStone';
   c.fillStyle=stone?'#b2aa98':'#964a42';c.fillRect(0,0,512,512);
   if(stone){
    for(let i=0;i<6;i++)for(let j=0;j<9;j++){
     c.fillStyle=['#b6b3a5','#b8b7a9','#aaa89e'][Math.floor(random()*3)];
     c.fillRect(i*512/6+1.013,j*512/9+1.24,83.475,54.763)
    }
   }else{
    for(const x of [0,484]){
     c.fillStyle='#d9d6ca';c.fillRect(x,0,28,512);
     c.fillStyle='#89867e';c.fillRect(x===0?28:482,0,2,512)
    }
    c.fillStyle='#78272136';c.fillRect(0,0,512,1.64);
    for(let j=0;j<18440;j++){
     c.fillStyle=['#7b3c366a','#ffe2b866','#71363261','#f1e3ba7d'][j%4];
     c.fillRect(random()*512,random()*512,1.202,1.078)
    }
   }
  }else if(walk){
   for(let j=0;j<24;j++)for(let i=-1;i<6;i++){
    const x=(i+(j%2)*.5)*512/6,y=j*512/24;
    c.fillStyle=['#aa8978','#b6927f','#ad8d7d','#a98478','#b29080'][Math.floor(random()*5)];
    c.fillRect(x+1.23,y+.64,82.91,20.17)
   }
   for(let u of [0,470]){
    c.fillStyle='#716e67';c.fillRect(u,0,42,512);
    for(let i=0;i<8;i++){c.fillStyle=i%2?'#bebcb0':'#c1bfb5';c.fillRect(u+1.1,i*64+1,40,62.6)}
   }
  }else{
   const g=c.createLinearGradient(0,0,512,0);
   for(const t of [0,.085,.15,.244,.36,.5,.64,.756,.85,.915,1])g.addColorStop(t,t===0||t===1?'#21243163':t===.15||t===.36||t===.64||t===.85?'#1a182516':'#f7fbfa0c');
   c.fillStyle=g;c.fillRect(0,0,512,512);
   if(mode==='seuSix'||mode==='seuWide'){
    c.fillStyle='#e0dfd5';
    c.fillRect(13,0,5.7,512);c.fillRect(495,0,5.7,512);
    const w=mode==='seuWide'?418:493;
    for(let i=1;i<=2;i++)c.fillRect(w*i/3+10,0,6.162,270);
    if(mode==='seuWide')c.fillRect(430,0,6.438,512)
   }
   if(two||one){
    c.fillStyle='#e1e1d6';c.fillRect(21,0,6,512);c.fillRect(485,0,6,512)
   }
   if(two){c.fillStyle='#efbc39';c.fillRect(242,0,9,512);c.fillRect(261,0,9,512)}
   if(one){c.fillStyle='#eeeedd';c.fillRect(252,41,8,282)}
  }
  const pix=c.getImageData(0,0,512,512);
  for(let j=0;j<pix.data.length;j+=4){
   const v=(random()-.5)*(walk?23:38);
   for(let k=0;k<3;k++)pix.data[j+k]+=v
  }
  c.putImageData(pix,0,0);return texture(c,true)
 }

 function barrier(s,x,z,q){
  const y=s.floor(x,z);
  s.box(x,y+.6,z,.39,1.158,.38,0xe68c38);
  s.box(x,y+1.23,z,.352,.091,.38,0x43525a);
  s.post(x,y+1.46,z+.126,.042,.573,0x4c5b63);
  s.box(x,y+1.737,z+.161,.219,.127,.315,0x29353d);
  for(let j=0;j<11;j++){
   const u=x+q*(.186+.024*j);
   s.box(u,y+1.232+.258*j,z,.089,.27,.073,j%2?0xcd4f3a:0xf2f2eb,-.087*q)
  }
  // Narrow bollards keep pedestrians clear of the arms.
  for(const dz of [-1.22,1.26]){
   const H=s.floor(x,z+dz);
   s.post(x,H+.409,z+dz,.072,.777,0xc85330);
   for(const yy of [.47,.641])s.post(x,H+yy,z+dz,.074,.085,0xeee9db)
  }
 }
 function retract(s,x,z,q,n){
  const y=s.floor(x,z);
  for(let j=0;j<=n;j++){
   const a=x+q*j*.162,b=a+q*.162;
   s.box(a,y+.875,z,.049,1.582,.262,0x303739);
   if(j<n)for(let v of [.203,.836])for(let p of [-1,1]){
    const Z=z+p*.14;
    brace(s,[a,y+v+(p<0?.668:0),Z],[b,y+v+(p>0?.668:0),Z],.021,0x626563,4)
   }
   if(j%3===0)s.box(a,y+.16,z,.09,.197,.329,0x323335)
  }
 }
 function rail(s,x,z,L,n,h=.78){
  for(let i=0;i<=n;i++){
   const v=z+L*i/n,y=s.floor(x,v);
   s.post(x,y+h/2+.05,v,.042,h+.157,0xe2e2da);
   s.box(x,y+.114,v,.288,.133,.28,0x536670);
   if(i===n)continue;
   const V=z+L*(i+1)/n,Y=s.floor(x,V);
   for(let t of [h,.21])brace(s,[x,y+t,v],[x,Y+t,V],.039,0xe4e1d6,5);
   for(let k=1;k<12;k++)s.post(x,lerp(y,Y,k/12)+h*.5+.097,lerp(v,V,k/12),.021,h-.17,k%6?0xe7e7dc:0x3a77a0)
  }
 }
 function eastern(f,buf){
  const s=axis(eas,f,buf),Y=s.floor(0,.73);
  const cap=0x9fa09d;
  // Long nose with two rounded corners. The outer edges follow the road grade.
  const {start:z,nose:end,half:W}=eastBed;
  const ring=v=>{
   const a=W+v;
   const p=[[-a,z],[a,z]];
   for(let q of [1,-1])for(let i=0;i<=11;i++){
    const u=(q>0?i:11-i)*PI/22;
    p.push([q*(W-2.32+Math.cos(u)*(2.32+v)),end-2.32+Math.sin(u)*(2.32+v)])
   }
   return p
  };
  const pt=(p,dy)=>s.v(p[0],s.floor(...p)+dy,p[1]),P=ring(0),R=ring(.278);
  const soil=new Batch(),on=[0,(end+z)*.5],uv=p=>[p[0]*.362,p[1]*.362];
  const path=canvas(384);
  path.fillStyle='#825d44';path.fillRect(0,0,384,384);
  let seed=760;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const colors=['#bc926c','#634938','#a37556','#725137','#504635','#925e42','#63523d','#a9865e'];
  for(let j=0;j<17037;j++){
   const x=rand()*384,y=rand()*384;
   path.fillStyle=colors[j%colors.length];path.fillRect(x,y,1+rand()*3,rand()*4+1)
  }
  for(let i=0;i<P.length;i++){
   const j=(i+1)%P.length;
   soil.tri(pt(on,.164),pt(P[i],.174),pt(P[j],.174),0xffffff,[...uv(on),...uv(P[i]),...uv(P[j])]);
   buf.quad(pt(P[i],.238),pt(P[j],.238),pt(R[j],.238),pt(R[i],.238),0xcec5b0);
   buf.quad(pt(R[i],.238),pt(R[j],.238),pt(R[j],-.05),pt(R[i],-.05),cap)
  }
  const material=seasonal(new T.MeshLambertMaterial({map:texture(path,true),side:T.DoubleSide}),'paving');
  const bed=soil.build(material,false,false);bed.name='East entrance · soil';partition(bed,71,262);
  for(let j=0;j<1650;j++){
   const x=(rand()-.5)*8.661,v=z+.16+(end-z-.32)*rand();
   if(v>end-2.32&&(Math.abs(x)-2.16)**2+(v-end+2.32)**2>4.994&&Math.abs(x)>2.16)continue;
   if(Math.abs(v-.46)<1.128)continue;
   const t=rand()*PI,u=.053*Math.cos(t),w=.053*Math.sin(t);
   const col=[0x79503c,0x965c3b,0x88663f,0xa4895b,0x655230][j%5];
   buf.tri(pt([x-u,v+w],.153),pt([x+u,v-w],.153),pt([x+w,v+u],.193+.063*rand()),col)
  }
  for(const q of [-1,1]){
   for(let i=0;i<18;i++){
    const v=-5.901+i*1.303;
    s.box(q*4.622,s.floor(q*4.622,v)+.128,v,.297,.228,.018,0x8e877c)
   }
   // The gate photograph shows an orange drive case, a white
   // roadside reader and a run of cones by the kerb, outside the lane.
   barrier(s,q*10.259,1.736,q);
   const box=(x,z,y,w,h,d,c)=>s.f.box(...s.v(q*x,s.floor(q*x,z)+y,z),w,h,d,c,-s.angle);
   box(10.259,1.751,.682,.428,1.193,.422,0xf29134);
   for(let v of [3.831,-2.02]){
    const x=q*10.294,y=s.floor(x,v);
    s.post(x,y+.148,v,.174,.297,0x626567);
    s.post(x,y+1.168,v,.073,2.242,0xe3ded1);
    s.box(x,y+2.238,v,.223,.139,.379,0xd6d9d3);
    s.box(x,y+2.224,v+q*.203,.177,.102,.027,0x283236);
    s.box(x,y+1.318,v,.321,.371,.133,0x545961);
    s.box(x,y+1.325,v+q*.073,.257,.219,.021,0x788f88);
    addShape(rectangle(x,v,.241,.251).map(t=>s.pt(...t)),s.base+y-.057,s.base+y+2.31)
   }
   for(let [x,v] of [[11.672,5.739],[12.883,5.751],[15.671,5.716],[11.254,7.916],[11.284,9.527]]){
    const y=s.floor(q*x,v);
    box(x,v,.059,.365,.118,.355,0x5d4740);
    box(x,v,.128,.342,.048,.332,0xd36737);
    const p=(i,h)=>s.v(q*x+Math.sin(tau*i/9)*(.183-.19*h),y+h,v+Math.cos(tau*i/9)*(.183-.19*h));
    for(let [a,b,c] of [[.108,.389,0xcf4f2a],[.389,.516,0xf2e9d6],[.516,.699,0xd34c24]]){
     for(let j=0;j<9;j++)buf.quad(p(j,a),p(j+1,a),p(j+1,b),p(j,b),c)
    }
    s.post(x*q,y+.702,v,.052,.035,0xd85229)
   }
  }
  // Joints return around both radiused corners of the kerb.
  for(const q of [-1,1])for(let j=1;j<=5;j++){
   const a=j*PI/12,v=end-2.32+2.46*Math.sin(a),u=q*(W-2.32+2.46*Math.cos(a));
   s.box(u,s.floor(u,v)+.237,v,.294,.014,.024,0x867f74,q*a)
  }
  for(let j=-1;j<=1;j++)s.box(j*1.235,s.floor(j*1.235,end)+.238,end+.142,.024,.014,.287,0x77716a);
  // Silver individual characters project from a grey ashlar inscription.
  s.box(0,Y+.291,.42,8.43,.254,1.133,0x515659);
  s.box(0,Y+1.197,.382,8.411,1.682,1.11,0xc9cccd);
  s.box(0,Y+2.041,.382,8.446,.078,1.134,0xc2c5c5);
  for(let i=-3;i<=3;i++)s.box(1.05*i,Y+1.222,.943,.012,1.653,.016,0xc2c6c8);
  addShape([[-4.21,-.185],[4.21,-.185],[4.21,.965],[-4.21,.965]].map(p=>s.pt(...p)),s.base-.11,s.base+2.113);
  for(let j=0;j<4;j++){
   const X=(j-1.5)*1.398;
   s.sign('东南大学'[j],X+.026,Y+1.181,.997,.712,.764,'#525359');
   s.sign('东南大学'[j],X,Y+1.212,1.038,.696,.752,'#e3e5e5')
  }
 }
 // West entrance. Stone ribs around the three openings and the
 // narrow cap above each fluted column are visible from Nangong Road.
 function westFinish(s){
  const pale=0xd4d3ce,cold=0xaaa8a3,shadow=0x777774;
  for(const face of [-1,1]){
   const z=face*1.992;
   for(let j=0;j<19;j++){
    const y=.39+j*.414;
    for(const q of [-1,1])s.box(q*7.643,y,z,2.129,.017,.014,0xa7a7a3)
   }
   for(const q of [-1,1]){
    s.box(q*7.663,4.18,z,.016,7.72,.014,0xaaa9a1);
    s.box(q*6.572,4.156,z,.035,7.754,.036,0x91908b);
    s.box(q*6.54,7.998,1.874*face,.051,.081,.208,shadow)
   }
   s.box(0,8.021,1.847*face,13.024,.098,.09,0x787771);
   s.box(0,7.926,1.754*face,13.016,.092,.133,0xe3e0d6);
   s.box(0,7.624,1.638*face,12.94,.049,.041,cold);
   for(let j=-15;j<=15;j++)s.box(j*.408,7.784,1.628*face,.014,.255,.041,0x9a9995);
   s.box(0,6.098,1.519*face,12.994,.054,.036,0x8e8a82);
   for(let j=-6;j<=6;j++)s.box(j*1.028,6.996,1.436*face,.009,1.42,.021,0xbdbcb6);
   for(let j=-3;j<=3;j++)s.box(j*1.562,6.075,face*.838,.166,.032,.166,0xf2efd9)
  }
  for(const e of [-1,1])for(const t of [2.494,5.633]){
   const u=e*t;
   for(const [y,h,r,col]of [[1.22,.147,.568,cold],[1.321,.088,.535,pale],
    [5.44,.092,.528,cold],[5.544,.115,.579,pale],[5.819,.097,.612,0xb5b4ac]])
    s.post(u,y,0,r,h,col);
   // Vertical mouldings on the exposed face. Continue the joints
   // around the return instead of drawing a flat stripe on the front.
   for(let j=0;j<20;j++){
    const a=tau*j/20;
    s.post(u+.489*Math.sin(a),3.384,.489*Math.cos(a),.024,4.013,j%3?0xc7c5be:0xc5c4bd)
   }
   for(const h of [2.955,4.363])s.post(u,h,0,.512,.033,0x9f9e99)
  }
  s.box(0,.415,2.932,15.246,.104,.693,0xb1aea8);
  for(let j=-7;j<=7;j++)s.box(j*.97,.213,3.271,.019,.347,.018,0x636762);
  // A pair of dark uplights at the outer edge of the landing.
  for(const q of [-1,1]){
   const u=q*6.624;
   s.box(u,.546,2.923,.371,.116,.217,0x3a3d3b);
   brace(s,[u,.553,2.924],[u-q*.091,.712,2.82],.039,0x444b4b);
   s.box(u-q*.081,.722,2.79,.37,.194,.145,0x32393d);
   s.box(u-q*.081,.734,2.716,.312,.142,.024,0x858577);
   const h=s.floor(q*20.66,0);
   // Horizontal cut stone facing, blue-grey mullions, shadow lines
   // and white returns on the two compact, projecting guard windows.
   for(let j=0;j<13;j++){
    const y=h+.32+j*.307;
    s.box(q*19.468,y,2.312,6.61,.016,.013,cold);
    if(j<3||j>8)s.box(q*14.923,y,-.017,.021,.015,4.351,cold);
    s.box(q*21.84,y,3.207,1.437,.014,.025,cold)
   }
   for(let j=0;j<=9;j++)s.box(q*(9.447+j*1.147),5.435,1.653,.017,1.425,.024,0x92928e);
   for(let i=0;i<2;i++){
    s.box(q*15.074,h+3.09+i*.409,.15,.272,.263,4.424,i?0xb6b7af:0xbebfba);
    s.box(q*17.946,h+3.064+i*.408,2.307,5.883,.059,.124,cold)
   }
   for(let j=0;j<=5;j++){
    s.box(q*14.75,h+1.948,-1.791+j*.723,.067,1.459,.048,0x678090);
    s.box(q*14.713,h+1.65,-1.791+j*.723,.025,.817,.019,0x839eaa)
   }
   s.box(q*14.797,h+1.948,.014,.039,1.461,3.658,0x344958);
   for(const y of [1.188,2.791])s.box(q*14.831,h+y,.21,.223,.138,4.114,0x919799);
   s.box(q*21.856,h+2.095,3.247,.597,.847,.055,0x275b86);
   for(let j=0;j<3;j++)s.box(q*21.856,h+1.94+.113*j,3.279,.416,.027,.021,0xd6e4e4);
   for(const j of [0,1]){
    const v=3.174+j*6.766,y=s.floor(q*14.34,v);
    s.box(q*14.34,y+.572,v,.19,.963,.188,0x2f6499);
    for(let k=0;k<4;k++)s.box(q*14.34,y+.266+.209*k,v+.099,.116,.066,.01,0xc4dce3)
   }
  }
 }
 function western(f,buf){
  const s=axis(west,f,buf),a=0xcac9c5,b=0xd9d6cf,line=0xa5a4a1;
  westFinish(s);
  // Four free columns inside a stepped rectangular surround. The side
  // connections carry across the two vehicle openings to the lodges.
  s.box(0,8.798,0,17.44,1.235,3.93,a);
  s.box(0,8.114,0,17.24,.151,3.66,0x8e9190);
  s.box(0,7.795,0,13.69,.409,3.22,0xb3b1a9);
  s.box(0,6.974,0,13.24,1.53,2.85,0xd5d1c9);
  s.box(0,6.163,0,13.422,.154,3.023,0xa6a5a2);
  s.box(0,9.458,0,17.525,.091,3.967,0x939597);
  s.box(0,.118,.33,15.025,.586,5.682,0x898783);
  s.box(0,.421,.397,15.212,.075,5.741,0xb3b0a6);
  for(let q of [-1,1]){
   const x=q*7.642;
   s.box(x,3.722,0,2.174,8.6,3.942,a);
   s.box(q*15.08,5.436,-.104,12.79,1.541,3.48,0xb8b7b2);
   s.box(q*15.08,6.233,-.104,12.79,.089,3.59,b);
   for(const t of [2.494,5.633]){
    const u=q*t;
    s.post(u,3.1,0,.497,5.78,b);
    s.box(u,.739,0,1.126,1.149,1.144,a);
    s.box(u,5.727,0,1.091,.327,1.13,0xc5c3bd);
    s.box(u,5.977,0,1.294,.202,1.363,0xafaead)
   }
   for(const z of [-1,1]){
    if(q===1){
     for(let j=-6;j<=6;j++)s.box(1.308*j,8.796,1.97*z,.014,1.179,.019,line);
     for(let h of [8.56,8.937])s.box(0,h,1.969*z,17.41,.014,.02,line)
    }
    s.box(q*4.015,.361,3.104*z,.014,.427,.023,line)
   }
   for(let j=0;j<4;j++)s.sign('东南大学'[j],q*(j-1.5)*2.006,6.986,q*1.482,.763,.831,'#c59841',q<0?PI:0);
   // Flat roof and glazed corner wrapping into the vehicular passage.
   const u=q*20.66,y=s.floor(u,0);
   s.box(u,y+1.584,-.065,11.46,4.131,4.588,a);
   s.box(u,y+3.72,-.065,11.626,.511,4.67,0xbebdb8);
   s.box(u,y+4.227,-.065,11.728,.51,4.82,b);
   s.box(q*21.84,y+2.93,.39,1.44,7.04,5.62,a);
   // Continue the blue-black glazing around the inside corner only once.
   s.box(q*17.96,y+1.969,2.325,6.302,1.467,.117,0x30495a);
   for(let j=0;j<6;j++){
    const x=q*(15.364+j*1.049);
    s.box(x,y+2.012,2.388,1.005,1.331,.044,[0x415665,0x304955,0x435b67][(j+1)%3]);
    s.box(x-q*.52,y+1.984,2.436,.067,1.503,.091,0x596d75);
    s.box(x+q*.446,y+1.958,2.423,.032,1.226,.061,0x1f353c)
   }
   for(const h of [1.231,2.762]){
    s.box(q*17.963,y+h,2.416,6.384,.123,.216,line);
    s.box(q*17.963,y+h-.066,2.431,6.362,.034,.219,0x59616a)
   }
   s.box(q*17.846,y+2.096,-2.398,5.779,1.44,.146,0x3e5056);
   s.box(q*17.89,y+1.266,-2.433,5.939,.133,.23,line);
   for(let h of [.457,1.657])s.box(q*4.078,h,-.222,3.194,.069,.078,0x707975);
   for(let j=-6;j<=6;j++)s.box(q*4.066+j*.182,1.044,-.222,.039,1.241,.051,0x7a8984);
   addShape([[2.91,-.266],[5.37,-.266],[5.37,-.167],[2.91,-.167]].map(([x,z])=>s.pt(q*x,z)),s.base+.241,s.base+1.689);
   retract(s,q*8.748,1.61,q,4);rail(s,q*14.34,1.933,9.07,4);
   // Additional inner rail, separate from the guardhouse return.
   rail(s,q*9.138,2.528,6.784,3,.748);
   const v=9.263,kerbY=s.floor(q*9.138,v);
   s.box(q*9.138,kerbY+.485,v,.149,.908,.136,0x3b6c94);
   for(let j=0;j<4;j++)s.box(q*9.138,kerbY+.251+j*.178,v+.074,.127,.054,.02,0xd6dfe4);
   const light=q*6.735;
   s.box(light,.574,-2.213,.259,.25,.355,0x424c4f);
   s.box(light,.707,-2.213,.246,.049,.377,0xeee9cc)
  }
  // The west approach photograph has a small burgundy parasol
  // on the footpath to the left of the north guard window.
  const u=-19.147,v=4.668,h=s.floor(u,v),peak=s.v(u,h+2.719,v);
  s.post(u,h+1.311,v,.036,2.686,0x494242);
  s.box(u,h+.157,v,.593,.208,.587,0x515653);
  const lip=(j,y,r)=>s.v(u+Math.cos(j*PI/5)*r,h+y,v+Math.sin(j*PI/5)*r);
  for(let j=0;j<10;j++){
   const p=lip(j,2.204,1.416),q=lip(j+1,2.204,1.416);
   s.tops.tri(p,peak,q,j%2?0x8b4352:0x7c3745,undefined,s.i);
   s.tops.quad(p,q,lip(j+1,2.119,1.388),lip(j,2.119,1.388),0x542934,1,1,s.i)
  }
  addShape(s.ring(u,v,.245,8).map(t=>s.pt(...t)),s.base+h,s.base+h+2.72);
  for(const q of [-1,1]){
   const p=(x,z)=>s.pt(q*x,z);
   addShape([p(6.538,-1.981),p(8.721,-1.981),p(8.721,1.987),p(6.538,1.987)],s.base-1.12,s.base+9.528);
   addShape([p(14.81,-2.48),p(26.43,-2.48),p(26.43,2.44),p(14.81,2.44)],s.base-1.5,s.base+4.17);
   addShape([p(8.721,-1.94),p(21.52,-1.94),p(21.52,1.94),p(8.721,1.94)],s.base+4.646,s.base+6.356);
   for(const X of [2.494,5.633])addShape(s.ring(q*X,0,.563,8).map(t=>s.pt(...t)),s.base-.49,s.base+6.23)
  }
  addShape([[-6.63,-1.79],[6.63,-1.79],[6.63,1.79],[-6.63,1.79]].map(t=>s.pt(...t)),s.base+6.032,s.base+9.544);
  addShape([[-7.563,-2.441],[7.563,-2.441],[7.563,3.127],[-7.563,3.127]].map(t=>s.pt(...t)),s.base-.974,s.base+.459,()=>s.base+.459)
 }

 // The 2012 approach photograph shows a single vertical inscription
 // over the west lodge, set behind the projecting corner window. Keep
 // the canopy and lane allocation from the newer views on the east.
 function northPylon(s){
  const face=0xdad9d2,ash=0xbab8ad,seam=0x9e9e98,edge=0xcccbc4,frame=0x394653;
  const trim=(...a)=>s.f.box(...s.v(...a.slice(0,3)),...a.slice(3),-s.angle);
  const x=-2.897,z=-.471,w=3.29,d=3.747,h=9.526;
  s.box(x,h*.5-.426,z,w,h+.852,d,ash);
  // Fine, stagger-free courses seen in the long north elevation.
  for(let j=0;j<4;j++){
   const f=setAxis(s,x,z,j*PI/2),width=j%2?d:w,v=(j%2?w:d)*.5;
   const rect=(u,y,l,b,r,c,k)=>f.f.box(...f.v(u,y,v+l),b,r,c,k,-f.angle);
   const n=j%2?6:5;
   for(let a=0;a<11;a++){
    const y=.51+(a+.5)*.756;
    if(a<4&&(j===0||j===3))continue;
    for(let k=0;k<n;k++){
     const u=width*((k+.5)/n-.5);
     rect(u,y,.016,width/n-.012,.742,.051,[0xd0cfc8,0xd8d7d0,0xd5d2cc,0xcccac3][(a*3+j*2+k*7)%4])
    }
   }
  }
  trim(x,8.814,z,w+.128,.123,d+.129,0x92918b);
  trim(x,9.244,z,w+.168,.771,d+.172,edge);
  trim(x,9.675,z,w+.217,.094,d+.221,0xe6e3dc);
  trim(x,9.737,z,w+.087,.033,d+.093,0xb7b7af);
  for(let j=0;j<4;j++){
   const y=8.135-j*1.052,v=z+d*.5;
   s.sign('东南大学'[j],x+.033,y-.034,v+.061,.785,.951,'#7a6c4b');
   s.sign('东南大学'[j],x,y,v+.096,.784,.951,'#d4aa52')
  }
  // The entry facing the road wraps around the east corner. A high
  // pale lintel, a projecting stone sill and the shaded base are separate.
  s.box(.036,1.493,.101,8.231,3.969,4.488,face);
  s.box(.014,3.881,.178,8.487,.977,4.848,edge);
  trim(.014,4.421,.181,8.529,.101,4.907,0xe4e5dc);
  trim(.014,3.39,.179,8.525,.116,4.884,seam);
  for(const v of [2.586,-2.25]){
   for(let k=-5;k<=5;k++)trim(.014+k*.747,3.901,v,.015,.891,.038,ash)
  }
  for(const q of [-1,1]){
   const t=setAxis(s,.031,.097,q===1?0:PI);
   const bar=(x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
   const pane=(x,y,w,h)=>{
    bar(x,y,2.259,w+.16,h+.194,.119,frame);
    WirelessValley.pane(t,x,2.343,w,y-h*.5,y+h*.5,w/1.969,1,0x98b6c4);
    for(let p of [-1,1])bar(x,y+p*(h*.5+.048),2.371,w+.239,.113,.224,ash);
    const n=Math.max(2,Math.round(w/.576));
    for(let r=0;r<=n;r++)bar(x+w*(r/n-.5),y,2.384,.058,h,.085,frame);
    bar(x,y+.27*h,2.385,w+.157,.052,.094,frame)
   };
   pane(.976*q,2.602,3.509,1.212);
   if(q>0)pane(-3.13,2.103,1.742,2.374);
   for(let j=0;j<7;j++){
    if(q===1&&j<3)bar(1.054,.274+j*.484,2.265,6.099,.026,.027,ash);
    else bar(0,.274+j*.484,2.246,8.111,.024,.024,ash)
   }
   bar(0,1.379,2.255,8.471,.163,.51,0xaba9a0);
   bar(0,.158,2.244,8.45,.316,.281,ash)
  }
  const side=setAxis(s,-4.131,.119,PI/2);
  side.box(.056,2.104,0,4.301,2.479,.168,frame);
  WirelessValley.pane(side,.013,.098,4.196,.927,3.241,2,1,0xbcccd6);
  for(let k=-3;k<=3;k++)side.box(k*.651,2.091,.149,.077,2.41,.081,frame);
  side.box(.021,2.71,.153,4.369,.087,.092,frame);
  side.box(.061,.843,.122,4.46,.172,.389,edge);
  trim(4.136,1.711,.153,.097,1.732,2.218,frame)
 }
 function northLodge(s){
  if(s.b.id===300165442){northPylon(s);return}
  const w=9.31,inner=w/2;
  const white=0xe0ded4,trim=0xb3b4af,ink=0x3c4c55;
  // Flat white stone fascia, recessed west glazing and narrow upper
  // lights. The east return is seen obliquely in the February photo.
  s.box(0,1.273,0,w,3.632,4.816,white);
  s.box(0,3.09,0,w+.312,.571,5.029,0xd9d8d0);
  s.box(0,3.384,0,w+.423,.083,5.138,0x929696);
  s.box(0,2.795,0,w+.383,.086,5.122,0x8f928e);
  for(const d of [-1,1]){
   const t=setAxis(s,0,0,d===1?0:PI);
   const start=d===1?.271:-4.059,end=d===1?4.003:1.548;
   const l=end-start,mid=(start+end)*.5;
   t.box(mid,1.84,2.441,l+.19,1.826,.129,ink);
   WirelessValley.pane(t,mid,2.519,l,.982,2.647,l/1.695,1,0xb0bfbc);
   const n=d===1?5:7;
   for(let k=0;k<=n;k++)t.box(start+l*k/n,1.82,2.552,.061,1.798,.092,trim);
   t.box(mid,2.25,2.544,l+.117,.065,.089,trim);
   t.box(mid,.94,2.496,l+.243,.148,.324,trim);
   t.box(0,.214,2.426,w+.056,.549,.214,0x969993);
   for(let j=0;j<7;j++)t.box(0,.523+.33*j,2.412,w-.084,.013,.017,0xbfc1b8);
   for(let k=-5;k<=5;k++)t.box(k*.843,3.097,2.519,.009,.502,.018,0xa6a9a3)
  }
  const t=setAxis(s,inner,0,-PI*.5);
  t.box(-.048,1.766,0,3.812,1.728,.193,ink);
  WirelessValley.pane(t,-.048,.101,3.646,.975,2.594,2,1,0xb4c0c1);
  for(let i=-2;i<=2;i++)t.box(-.048+i*.91,1.77,.149,.056,1.699,.076,trim);
  t.box(-.048,2.237,.149,3.744,.069,.076,trim);
  t.box(-.048,.893,.063,3.854,.15,.348,trim);
  s.box(-3.506,1.338,-2.464,1.347,2.683,.129,0x546367);
  for(const e of [-1,1])s.box(-3.506+e*.665,1.33,-2.551,.075,2.756,.106,0x989c95);
  for(let i=0;i<2;i++)s.box(-3.506,1.239+i*.703,-2.55,1.199,.631,.065,0x71858a)
 }
 function stoneBalustrade(t){
  for(let j=0;j<6;j++){
   const v=(j-2.5)*2.152,y=t.floor(0,v);
   t.box(0,y+.471,v,.489,1.037,.534,0xc8c6bf);
   t.box(0,y+1.05,v,.536,.131,.604,0xd9d7d2);
   if(j===5)break;
   t.box(0,y+.146,v+1.076,.418,.374,1.798,0xb4b3ab);
   t.box(0,y+.91,v+1.076,.464,.168,1.847,0xe0ded6);
   for(let k=0;k<5;k++)t.box(0,y+.57,v+.469+k*.306,.241,.541,.137,0xd2d2ca)
  }
  addShape([[-.26,-5.676],[.26,-5.676],[.26,5.676],[-.26,5.676]].map(a=>t.pt(...a)),t.base-.237,t.base+1.089)
 }
 function northern(f,buf){
  const s=axis(north,f,buf);
  // The February 2026 front view shows a straight soffit by the cabin,
  // a rolled road-side lip, close ribs and a second grid below the skin.
  // The cabin sits at an angle to the lanes, so the east eave returns to
  // the diagonal wall instead of penetrating its corner at the far end.
  const Z=-1.05,L=10.1,frame=0x393d40,lip=-6.237,mid=-7.781;
  const east=z=>clamp(-9.438-.184*(z+Z-1.11),-9.333,-8.535);
  const at=(x,y,z)=>[x,s.floor(x,Z+z)+y,Z+z];
  const arch=(j,z)=>{
   if(j<=6)return at(lerp(east(z),lip-.519,j/6),3.069,z);
   const a=(j-6)*PI/12;
   return at(lip-.519+.519*Math.sin(a),2.551+.518*Math.cos(a),z)
  };
  const screenX=(q,z)=>q<0?east(z):lip;
  for(let k=0;k<=20;k++){
   const z=L*(k/20-.5),next=z+L/20;
   for(let i=0;i<12;i++){
    brace(s,arch(i,z),arch(i+1,z),k%4?.027:.043,frame,5);
    if(k===20)continue;
    buf.quad(s.v(...arch(i,z)),s.v(...arch(i,next)),s.v(...arch(i+1,next)),s.v(...arch(i+1,z)),0xbfc2bd);
    if(i<7){
     const a=arch(i,z),b=arch(i,next);
     a[1]-=.048;b[1]-=.048;
     brace(s,a,b,.018,0x636663,4)
    }
   }
   if(k%4===0)for(const q of [-1,1]){
    const [x,y,v]=at(screenX(q,z),q<0?1.54:1.303,z);
    s.box(x,y,v,.085,q<0?3.083:2.638,.094,frame);
    s.box(x,s.floor(x,v)+.29,v,.112,.633,.118,0x848783)
   }
   if(k===20)continue;
   // The two screen strips follow the floor rather than the camera angle.
   for(const q of [-1,1]){
    const a=screenX(q,z),b=screenX(q,next),lo=1.754,h=q<0?3.036:2.547;
    for(const y of [lo,h])brace(s,at(a,y,z),at(b,y,next),.031,frame,4);
    buf.quad(...[at(a,lo,z),at(a,h,z),at(b,h,next),at(b,lo,next)].map(t=>s.v(...t)),0xdad4cb);
    if(k%4===1||k%4===3)brace(s,at(a,lo,z),at(a,h,z),.015,frame,4);
    const edge=[[a-.044,z],[b-.044,next],[b+.044,next],[a+.044,z]];
    addShape(edge.map(([x,v])=>s.pt(x,Z+v)),s.base-.41,s.base+h)
   }
   const outline=[[east(z),z],[east(next),next],[lip,next],[lip,z]];
   const low=s.floor(mid,Z+z);
   addShape(outline.map(([x,v])=>s.pt(x,Z+v)),s.base+low+2.679,s.base+low+3.112)
  }
  for(const q of [-1,1]){
   const z=q*L*.5,v=Z+z,y=s.floor(mid,v),u=(east(z)+lip)*.5;
   s.box(u,y+2.852,v,2.161,.446,.083,0x1967a3);
   s.sign(q>0?'行人非机动车通道（进）':'行人非机动车通道',u,y+2.851,v+q*.052,2.091,.365,'#fffef4',q<0?PI:0)
  }
  for(const u of [-8.99,mid,-6.368]){
   const pos=Z+.974,y=s.floor(u,pos);
   s.box(u,y+.538,pos,.206,.985,1.834,0x9fa3a2);
   s.box(u,y+1.049,pos,.232,.11,1.866,0x414e4f);
   for(const side of [-1,1]){
    s.box(u+side*.105,y+.806,pos,.022,.044,1.766,0x777d7e);
    s.box(u,y+1.132,pos+side*.721,.162,.061,.177,0x63b09d);
    s.box(u,y+1.072,pos+.899*side,.207,.053,.081,0xa7dcc9);
    for(let k=-1;k<=1;k++)s.box(u+.078*k,y+.163,pos+.923*side,.078,.158,.021,k%2?0x252f2e:0xefd142)
   }
   addShape([[u-.116,pos-.939],[u+.116,pos-.939],[u+.116,pos+.939],[u-.116,pos+.939]].map(t=>s.pt(...t)),s.base+y-.08,s.base+y+1.144)
  }
  // One raised arm per physical lane. Turn the reader and its light to
  // match the active direction, including the second lane from the west.
  for(const [,x,dir,,u] of northLanes){
   const side=Math.sign(x-u);
   barrier(s,u,.25,side);
   const y=s.floor(u,.25),v=.25-dir*.212;
   s.box(u,y+.897,v,.302,.414,.047,0x26343c);
   s.box(u,y+1.003,v-dir*.03,.207,.079,.026,0x50d7a2);
   for(const sign of [-1,1])brace(s,[u+sign*.081,y+.857,v-dir*.04],[u,y+.773,v-dir*.04],.027,0x77f3aa,4)
  }
  retract(s,9.486,1.78,-1,8);
  rail(s,7.996,-4.612,10.158,4);
  rail(s,edge[2],-3.437,8.021,4);
  // The west parapet is just visible past the stone pier on the
  // approach. The corresponding return by the east bank is estimated.
  for(const q of [-1,1]){
   const u=q<0?-10.933:11.059,v=q<0?5.711:4.519;
   const t=axis([...s.pt(u,v+5.419),north[2]],f,buf);
   stoneBalustrade(t)
  }
  // Side wall between the window and the folded vehicle gate.
  const post=axis([231.163,-713.897,PI-.082],f,buf);
  post.box(0,1.022,0,1.055,2.113,1.565,0xc9c7bf);
  post.box(0,2.202,0,1.134,.251,1.643,0xdedbd2);
  post.box(0,2.361,0,1.199,.084,1.687,0x918e84);
  for(let j=0;j<5;j++)post.box(0,.137+.447*j,.786,1.062,.013,.016,0x9b9991);
  for(let j=0;j<8;j++)post.post(.601+j*.161,.822,.066,.035,1.699,0x333c43);
  for(let v of [.259,1.372])post.box(1.171,v,.071,1.171,.068,.096,0x414d4d);
  addShape([[-.554,-.783],[1.74,-.783],[1.74,.783],[-.554,.783]].map(a=>post.pt(...a)),post.base-.146,post.base+2.266)
 }

 function lamp(f,buf,x,z,a,name){
  if(!roadLabels[name]||D.k!=='seu')return false;
  const s=axis([x,z,PI/2-a],f,buf),blue=0x263d6f,silver=0xdadbd0;
  // Split mast and curved braces, squared blue plinth and paired pendants.
  s.box(0,.212,0,.361,.518,.368,0x989a99);
  s.box(0,.889,0,.328,1.192,.338,blue);
  s.box(0,1.437,0,.362,.098,.364,0x869195);
  for(let q of [-1,1]){
   s.post(.086*q,4.791,0,.053,6.793,silver);
   s.box(q*.442,3.787,0,.601,1.553,.035,q<0?0xe3e3d8:0x218995);
   for(let y of [2.971,4.61])s.box(q*.419,y,0,.826,.051,.073,0xb6bcb7);
   for(let h of [-.32,0,.32])s.box(q*.459,3.782+h,0,.079,.134,.048,q<0?0x667688:0xe1edda);
   s.box(q*.833,7.946,0,1.7,.074,.103,silver);
   s.post(q*1.48,7.836,0,.25,.142,0x828d90);
   s.post(q*1.48,7.727,0,.179,.124,0xf7e7b7);
   const [u,v]=s.pt(q*1.48,0);
   outreachLamp(x,z,u,s.base+7.661,v,q>0);
   for(let j=0;j<4;j++){
    const pt=m=>[q*(.073+.353*m),7.398+.191*m-.0136*m*m,0];
    brace(s,pt(j),pt(j+1),.032,0xc3c9c8,4)
   }
  }
  return true
 }
 function boards(f){
  const rows=streetPlates.filter(p=>!p.isStop&&roadLabels[p.name]);
  Nangong.board(rows);
  if(!rows.length)return;
  // Cut the atlas by street and viewing direction. On the reverse face
  // the destinations and compass labels must exchange sides as well.
  const atlas=new Map(),faces=[],ink='#184991',ivory='#f4f4e8';
  for(const p of rows){
   const {x,z,angle:a,name}=p;
   p.width=2.642;p.y=height(x,z)+2.512;p.seu=true;
   const s=axis([x,z,-a],f);
   s.box(0,.603,0,.169,1.373,.17,0xe7e6db);
   s.box(0,1.594,0,.178,.919,.119,0x234f88);
   s.box(0,2.512,0,2.674,.991,.126,0xbac2c1);
   for(const q of [-1,1]){
    const dx=s.c*q,dz=s.s*q;
    const pos=Math.abs(dx)>Math.abs(dz)?dx>0?'东':'西':dz>0?'南':'北';
    let dest=[];
    if(name==='南工路'){
     if(x>-644&&x< -392)dest=['两江西路','三江西路'];
     if(x<=-656&&x> -804)dest=['南高西路','两江西路'];
     if(x>752&&x<865)dest=['东南路','南高东路'];
     if(dx<0)dest.reverse()
    }
    if(name==='东南路'&&z>=104&&z<607)dest=dz>0?['南工南路','南高南路']:['南高南路','南工南路'];
    const key=[name,pos,...dest].join('/');
    if(!atlas.has(key))atlas.set(key,{n:atlas.size,name,pos,dest});
    faces.push([s,q,atlas.get(key).n])
   }
  }
  // An atlas can end at the final row on WebGL 2. Keep text sharp and
  // avoid storing a large blank mip chain below the last road name.
  const W=2048,atlasHeight=192*Math.max(1,Math.ceil(atlas.size/4));
  const H=renderer.capabilities.isWebGL2?atlasHeight:2**Math.ceil(Math.log2(atlasHeight));
  const scale=FramePace.adaptive&&renderer.capabilities.isWebGL2?.75:1;
  const c=canvas(W*scale,H*scale),buf=new Batch();c.scale(scale,scale);
  for(let {n,name,pos,dest}of atlas.values()){
   c.save();c.translate(n%4*512,Math.floor(n/4)*192);
   const text=(v,x,y,size,width,color=ivory)=>{
    c.font='bold '+size+'px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
    c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;c.fillText(v,x,y,width)
   };
   const pin=(x,y,r,color)=>{
    c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()
   };
   c.fillStyle=ivory;c.fillRect(0,0,512,192);
   c.fillStyle=ink;
   for(const t of [1,-1]){
    c.beginPath();c.moveTo(0,96-96*t);c.quadraticCurveTo(256,96-t*(t>0?21:-2),512,96-96*t);c.fill()
   }
   pin(256,20,15,ivory);pin(256,20,12,ink);pin(256,20,10,ivory);
   text([...name].join('　'),256,74,53,348,ink);
   text(roadLabels[name],256,116,26,331,ink);
   const other={东:'西',西:'东',北:'南',南:'北'}[pos];
   for(let j=0;j<2;j++){
    const q=j?1:-1,X=256+q*(dest.length?129:54),x=256+q*69;
    pin(X,171,11.34,ivory);text(j?pos:other,X,171,16,17.5,ink);
    if(dest[j]){
     text(dest[j],x,160,19,94);text(roadLabels[dest[j]],x,178,10.9,98)
    }
    c.fillStyle=ivory;c.beginPath();c.moveTo(256+q*15,164);c.lineTo(256+q*4,157);c.lineTo(256+q*4,171);c.fill()
   }
   c.restore()
  }
  for(const [s,q,n]of faces){
   const p=(i,j)=>s.v(q*1.322*i,2.512+.483*j,q*.069);
   const l=(n%4*512+3)/W,r=l+506/W,t=1-(Math.floor(n/4)*192+3)/H,b=t-186/H;
   buf.tri(p(-1,-1),p(1,-1),p(1,1),0xffffff,[l,b,r,b,r,t]);
   buf.tri(p(-1,-1),p(1,1),p(-1,1),0xffffff,[l,b,r,t,l,t])
  }
  const map=texture(c);map.anisotropy=8;
  const o=buf.build(new T.MeshLambertMaterial({map}),false,false);
  o.name='Jiulonghu · road names';partition(o,191,335)
 }

 // Position of the photographed inside kerb. The carriageway centre
 // lines remain in the road network, including their common start.
 function gateCurve(t){
  const k=Math.abs(t),x=32.791*t;
  return [x,-28.371-k*k*(24.51-4.19*k+5.648*k**10)]
 }
 function apron(x,z){
  if(D.k!=='seu'||x< -155||x> -50||z<595||z>660)return false;
  const u=.9980786*(x+99.1)-.06196*(z-659.9),v=.06196*(x+99.1)+.9980786*(z-659.9);
  return v< -11.964&&v> -53.927&&Math.abs(u)<(v< -22.52?Math.abs(42.27+.028*u):46.57)
 }
 function gateLane(s){
  const soft=0xccccbe,white=0xe7e7de,black=0x313d40;
  const block=(u,v,w,d,lo,hi)=>{
   const base=s.base+s.floor(u,v);
   addShape(rectangle(u,v,w,d).map(p=>s.pt(...p)),base+lo,base+hi)
  };
  const run=(x,z,V,n)=>{
   rail(s,x,z,V-z,n,.917);
   for(let k=0;k<n;k++){
    const v=lerp(z,V,(k+.5)/n);
    block(x,v,.105,(V-z)/n+.018,.039,1.041)
   }
  };
  // The outside queue runs along mapped footpath 606. The red
  // parasols are to one side, leaving an unobstructed walking line.
  run(-12.084,4.511,17.25,6);
  run(-17.804,4.894,13.517,4);
  run(-17.864,15.172,17.582,1);
  run(-20.684,6.417,19.229,6);
  for(const x of [-17.732,-12.096,13.067,17.422]){
   const y=s.floor(x,4.471);
   s.box(x,y+.167,4.471,.562,.221,.711,0xbabbb0);
   s.box(x,y+.913,4.457,.372,1.487,.525,0x316596);
   s.box(x,y+.883,4.737,.234,1.358,.048,white);
   s.box(x,y+1.58,4.471,.413,.204,.546,white);
   s.post(x,y+1.88,4.449,.048,.59,0x98a5ac);
   s.box(x,y+2.183,4.49,.225,.172,.413,white);
   s.box(x,y+2.157,4.702,.162,.12,.085,black);
   s.box(x,y+2.244,4.623,.263,.051,.342,soft);
   block(x,4.471,.432,.569,.039,1.762)
  }
  // Shallow black and yellow rubber strips with slightly chamfered
  // faces. Height follows the terrain over the full width of the lane.
  for(const [v,l,r] of [[-7.962,-20.675,-11.892],[11.876,-17.599,-12.218],[15.418,-21.32,-17.991]]){
   const n=Math.round((r-l)/.557);
   for(let j=0;j<n;j++){
    const a=lerp(l,r,j/n),b=lerp(l,r,(j+1)/n);
    const p=(x,z,y)=>s.v(x,s.floor(x,v+z)+y,v+z);
    for(let [e,f,y,h] of [[-.19,-.092,.08,.124],[-.092,.092,.124,.124],[.092,.19,.124,.08]]){
     s.tops.quad(p(a,e,y),p(a,f,h),p(b,f,h),p(b,e,y),j%2?0xedc55c:0x363b3b)
    }
   }
  }
  // Removable fluted canopy over the west pedestrian lane.
  const a=-19.246,r=1.543,v0=5.614,v1=11.69;
  const grid=(x,v)=>[x,s.floor(x,v)+2.487+.496*(1-((x-a)/r)**2),v];
  for(let j=0;j<=4;j++){
   const v=lerp(v0,v1,j*.25);
   for(let q of [-1,1]){
    const u=a+q*(r-.069),y=s.floor(u,v);
    s.post(u,y+1.289,v,.041,2.45,soft);
    s.box(u,y+.125,v,.362,.078,.341,0x575d60);
    if(j<4)brace(s,[u,y+2.127,v],[u,y+2.421,v+.749],.035,0x929aa0,5)
   }
   for(let i=0;i<12;i++){
    const u=a-r+i*r/6,w=u+r/6;
    const A=grid(u,v),B=grid(w,v);
    brace(s,A,B,.032,0xccccbe,5);
    if(j===4)continue;
    const V=lerp(v0,v1,(j+1)*.25),C=grid(w,V),D1=grid(u,V);
    s.tops.quad(s.v(...A),s.v(...D1),s.v(...C),s.v(...B),j%2?0x97a1a3:0x9fa8a9);
    s.tops.quad(s.v(...A),s.v(...B),s.v(...C),s.v(...D1),0x6b7575)
   }
  }
  block(a,(v0+v1)*.5,2*r,v1-v0,2.471,2.934);
  for(const [x,v,radius,n,base] of [[-17.809,14.329,1.71,4,0xb73240],[-21.792,13.861,1.597,12,0x963851]]){
   const y=s.floor(x,v);
   s.post(x,y+.183,v,.288,.206,0x48555b);
   s.post(x,y+1.411,v,.043,2.581,0xd4d2c4);
   const p=(i,b=1,h=2.248)=>{
    const t=tau*i/n+PI*.25;
    return [x+radius*Math.sin(t)*b,y+h,v+radius*Math.cos(t)*b]
   };
   for(let j=0;j<n;j++){
    let a=p(j),b=p(j+1),c=p(j,.241,2.525),d=p(j+1,.241,2.525);
    s.tops.quad(s.v(...a),s.v(...b),s.v(...d),s.v(...c),j%2?base:base-0x0b0603);
    s.tops.quad(s.v(...a),s.v(...c),s.v(...d),s.v(...b),0x752739);
    s.tops.tri(s.v(...c),s.v(...d),s.v(x,y+2.69,v),base);
    brace(s,a,c,.017,0xb15b60,4);
    s.tops.quad(s.v(...a),s.v(...p(j,1,2.126)),s.v(...p(j+1,1,2.126)),s.v(...b),base)
   }
   block(x,v,.174,.174,.028,2.608)
  }
  // A smooth, pale stone edge and a darker joint. Use the same
  // parametric arc as the markings and the grass-side bollards.
  for(let i=0;i<108;i++){
   const dot=(j,t,y)=>{
    const [x,z]=gateCurve(j/54-1),u=x*(1+t*.019),v=z+t*.51;
    return s.v(u,s.floor(u,v)+y,v)
   };
   s.tops.quad(dot(i,0,.173),dot(i,.42,.173),dot(i+1,.42,.173),dot(i+1,0,.173),i%3?0xcfcfc4:0xc3c4bb);
   s.tops.quad(dot(i,.42,.173),dot(i,.42,.061),dot(i+1,.42,.061),dot(i+1,.42,.173),0x959791);
   s.tops.quad(dot(i,0,.173),dot(i+1,0,.173),dot(i+1,0,-.016),dot(i,0,-.016),0xa2a391)
  }
 }
 function forecourt(site,kind,w,d,v){
  const size=kind==='south'?1536:1024,c=canvas(size,size),white='#e4e5d7',yellow='#f1bd54';
  c.scale(size/w,size/d);c.translate(w/2,d/2-v);
  const line=(x,y,X,Y,t=.117,col=white)=>{
   c.lineWidth=t;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
  };
  const rect=(x,y,w,d,col)=>{c.fillStyle=col;c.fillRect(x-w/2,y-d/2,w,d)};
  const arrow=(x,y,dir,turn=0)=>{
   c.save();c.translate(x,y);c.scale(1,dir);
   c.fillStyle=white;c.fillRect(-.118,-1.863,.236,2.471);
   c.beginPath();c.moveTo(-.526,.568);c.lineTo(.526,.568);c.lineTo(0,1.889);c.fill();
   if(turn){
    c.scale(turn,1);c.beginPath();
    for(let [a,b]of [[0,-.967],[.754,-.043],[.896,-.429],[1.162,.617],[.306,.33],[.61,.145],[0,-.423]])c.lineTo(a,b);
    c.fill()
   }
   c.restore()
  };
  const tiles=(x,y,w,d)=>{
   c.save();c.beginPath();c.rect(x-w/2,y-d/2,w,d);c.clip();rect(x,y,w,d,'#787a79');
   for(let j=-Math.ceil(d/1.201);j<=d/1.201;j++)line(x-w/2,y+j*.609,x+w/2,y+j*.609,.026,'#62605d');
   for(let i=-Math.ceil(w/2.14);i<=w/2.14;i++)line(x+i*1.097,y-d/2,x+i*1.097,y+d/2,.031,'#666361');
   c.restore()
  };
  const dash=(x,y,u,t,n)=>{
   for(let i=0;i<n;i++)rect(x+i*u,y+i*t,Math.abs(u)||.18,Math.abs(t)*.52||.18,white)
  };
  const hatch=(x,y,w,d)=>{
   c.save();c.strokeStyle=yellow;c.lineWidth=.179;c.strokeRect(x-w/2,y-d/2,w,d);
   c.beginPath();c.rect(x-w/2,y-d/2,w,d);c.clip();
   for(let k=-12;k<=12;k++)line(x+k*1.414,y-d/2,x+k*1.414-d,y+d/2,.173,yellow);
   c.restore()
  };
  const tar='#42464a';
  // Let the pavement follow the taper of the access lanes. Both corners
  // of a chamfer use the same station as the adjacent asphalt edge.
  const approach=(edges,outside,y)=>{
   c.save();c.beginPath();
   for(const [z,a,b]of edges)c.lineTo(a-outside,z);
   for(const [z,a,b]of edges.slice().reverse())c.lineTo(b+outside,z);
   c.closePath();
   if(outside){
    c.clip();tiles(0,y,w,d)
   }else{
    c.fillStyle=tar;c.fill()
   }
   c.restore()
  };
  if(kind==='east'){
   tiles(0,1.859,53.488,19.407);
   const verge=[[-7.84,-10.86,10.86],[17.83,-10.86,10.86],[23.28,-10.832,10.26],
    [30.17,-10.699,9.53],[33.11,-10.27,8.731],[38.196,-9.014,5.027],
    [43.764,-8.958,4.113],[49.113,-9.041,4.029],[51.627,-9.823,4.613]];
   approach(verge,3.171,19);
   approach(verge,0,19);
   const {start,nose,half}=eastBed,edgeWidth=half+.691;
   c.beginPath();c.roundRect(-edgeWidth,start-.24,2*edgeWidth,nose-start+.962,[.68,.68,3.014,3.014]);
   c.strokeStyle=yellow;c.lineWidth=.137;c.stroke();
   hatch(eastHatch.x,eastHatch.z,eastHatch.w,eastHatch.d);
   for(const q of [-1,1]){
    arrow(q*7.722,20.457,-q,q<0?1:0);arrow(q*7.707,-3.44,-q);
    const edge=([z,a,b])=>[q<0?a+.414:b-.414,z];
    for(let i=1;i<verge.length-1;i++)line(...edge(verge[i-1]),...edge(verge[i]),.124);
    // Small return kerb with dark rain channels on the approach.
    for(let i=1;i<verge.length;i++){
     const [x,z]=edge(verge[i-1]),[X,Z]=edge(verge[i]);
     line(x+q*.319,z,X+q*.319,Z,.168,'#bdb8a9');
     line(x+q*.527,z,X+q*.527,Z,.087,'#474a4b')
    }
    for(let j=0;j<6;j++)rect(q*(6.551+.647*j),7.17,.269,2.065,white)
   }
   for(const q of [-1,1]){
    line(eastHatch.x+q*.174,eastHatch.z+eastHatch.d*.5,-2.11+q*.174,37.061,.15,yellow);
    line(-2.11+q*.174,37.061,-2.551+q*.174,47.315,.15,yellow)
   }
  }
  if(kind==='north'){
   const verge=[[-20.774,-3.511,3.511],[-16.178,-4.092,4.845],[-11.176,-5.419,6.838],
    [-8.33,-6.155,7.947],[18.722,-6.155,7.947],[25.11,-5.351,6.802],[31.493,-5.269,5.311]];
   tiles(0,-.817,35.472,6.128);
   // Stone apron in front of the door. Stop inside the south bank, with
   // a narrower edge behind the east cabin where the canal turns.
   c.save();c.beginPath();
   for(const p of [[-7.6,4.21],[-11.52,4.21],[-17.802,2.372],[-21.403,1.194],
    [-21.403,-6.436],[-9.254,-6.436],[-7.6,-4.871]])c.lineTo(...p);
   c.clip();tiles(-13.158,-.817,17.142,12.379);c.restore();
   approach(verge,3.412,5.5);
   tiles(0,10.314,21.394,11.293);
   approach(verge,0,5.5);
   for(let i=1;i<verge.length;i++)for(let j=1;j<=2;j++){
    const [z,a,b]=verge[i-1],[Z,A,B]=verge[i];
    line(j===1?a:b,z,j===1?A:B,Z,.225,'#adab9f')
   }
   for(const [,x,dir,width] of northLanes){
    arrow(x,-6.197,dir);arrow(x,9.921,dir);
    rect(x,dir<0?4.566:-3.416,width-.283,.209,white)
   }
   for(const q of [-1,1]){
    const x=q<0?-5.912:7.683;
    line(x,-8.237,q*3.151,-20.687,.126);
    line(x,18.617,q*4.928,31.425,.126);
    line(x,-8.237,x,18.617,.126)
   }
   for(let j=0;j<15;j++)rect(-5.478+j*.911,16.2,.447,3.4,white);
   // Both boundaries of the reversible lane use double yellow dashes.
   // Only the taper and its arrows change with traffic direction.
   for(const z of [-9.131,18.656])for(const q of [-1,1]){
    line(edge[peak?3:2]+q*.132,z,q*.132,z<0?-20.713:31.441,.124,yellow)
   }
   for(const x of edge.slice(2,4)){
    for(let j=0;j<12;j++)for(const q of [-1,1])rect(x+q*.122,-8.442+j*2.411,.114,1.366,yellow)
   }
   dash(edge[1],-8,0,3.141,8)
  }
  if(kind==='west'){
   // The apron continues all the way to the street. Its central
   // inset and side walks have separate stone joints and borders.
   tiles(0,13.677,50.742,42.895);
   for(let j=0;j<32;j++)for(const q of [-1,1]){
    const z=5.455+j*.855;
    rect(q*19.27,z,9.264,.829,j%5?'#84817a':'#83817b')
   }
   c.fillStyle='#5c5d61';c.beginPath();
   for(let [a,b]of [[-3.48,-31],[-14.984,-10.23],[-14.984,15.954],[-16.245,26.664],
    [-15.998,35.434],[15.998,35.434],[16.245,26.664],[14.984,15.954],[14.984,-10.23],[3.48,-31]])c.lineTo(a,b);
   c.fill();
   const face='#938e82';
   rect(0,15.422,15.833,24.517,'#726f6a');
   for(let j=0;j<23;j++)line(-7.867,3.528+j*1.079,7.867,3.528+j*1.079,.044,'#625f5d');
   for(let j=-6;j<=6;j++)line(j*1.139,3.263,j*1.139,27.43,.041,'#65625e');
   for(const z of [3.374,14.706,27.433])rect(0,z,15.806,.291,face);
   for(const q of [-1,1]){
    line(q*7.749,3.294,q*7.749,27.519,.264,face);
    line(q*14.312,-10.406,q*14.312,12.93,.127);
    rect(q*11.774,5.66,4.847,.179,white);
    arrow(q*11.756,9.118,-q);arrow(q*11.876,-6.46,-q);
    line(q*9.242,-9.081,q*9.242,10.553,.133);
    dash(7.091*q,-8.91,0,2.971,7)
   }
  }
  if(kind==='south'){
   // The two approaches share one unmarked apron. Trace the stone
   // kerb between them in the wall frame so the apparent point in
   // the routing graph does not become a pointed island in the image.
   const road='#656160',cold='#54595a',edge='#e7e6db';
   const paint=(ps,col)=>{
    c.fillStyle=col;c.beginPath();
    for(const [x,v] of ps)c.lineTo(x,v);
    c.closePath();c.fill()
   };
   const arc=[];
   for(let i=-86;i<=86;i++)arc.push(gateCurve(i/86));
   const blend=c.createLinearGradient(0,-48,0,-12);
   blend.addColorStop(0,cold);blend.addColorStop(1,road);
   paint([[-47.34,-11.96],[-47.34,-22.533],[-42.08,-23.94],[-41.923,-54.34],
    ...arc,[44.482,-54.34],[44.226,-23.063],[46.88,-22.03],[46.88,-12.14]],blend);
   // Lay each lane up to its lamp row with short broken lines and
   // arrows. The two-way stem continues through the far crossing.
   for(const [q,u] of [[-1,37.168],[1,38.926]]){
    const x=q*u;
    rect(x,-56.137,7.209,5.448,cold);
    line(x+q*3.268,-56.52,x+q*3.268,-30.15,.149);
    for(let i=0;i<2;i++)line(x,-54.871+i*7.29,x,-51.409+i*7.29,.178);
    arrow(x-q*1.474,-37.07,q<0?1:-1,q<0?1:-1);
    arrow(x+q*1.439,-37.054,q<0?1:-1);
    c.strokeStyle='#eae9e1';c.lineWidth=.137;c.beginPath();
    c.moveTo(x+q*3.268,-30.16);c.bezierCurveTo(x+q*3.268,-25.169,44.162*q,-23.76,46.761*q,-23.221);c.stroke()
   }
   const ink=c.createLinearGradient(0,-13.69,0,28);
   ink.addColorStop(0,road);ink.addColorStop(.46,'#686564');ink.addColorStop(1,'#74706b');
   paint([[-47.33,-12.26],[46.89,-12.45],[45,11],[24.32,15.064],[19.11,43.332],
    [-19.11,43.332],[-24.32,15.064],[-46.95,11]],ink);
   for(let q of [-1,1]){
    tiles(26.161*q,31.42,13.291,34.174);
    tiles(q*35.354,3.897,23.612,21.888);
    line(12.162*q,5.44,q*12.162,19.496,.081,edge);
    line(q*15.665,4.951,q*15.665,19.588,.159,'#f1c04d');
    line(q*15.665,19.588,q*14.769,24.59,.15,'#f1c04d');
    for(let j=0;j<5;j++)line(q*(14.769-j*1.263),24.59+3.69*j,q*(14.086-j*1.263),26.6+3.69*j,.13,'#d9b253');
    c.strokeStyle='#dedcd5';c.lineWidth=.175;c.beginPath();
    const bank=q>0?19.663:22.275;
    c.moveTo(q*(bank+3.599),-9.56);c.quadraticCurveTo(q*bank,-8.482,q*bank,-3.272);
    c.lineTo(q*bank,4.691);c.quadraticCurveTo(q*bank,10.019,q*22.133,14.542);c.stroke()
   }
   // Faint saw cuts in the concrete. Avoid a repeated square-tile
   // grid across either driving lane.
   for(let j=-5;j<6;j++)line(j*4.276,-10.931,j*4.276,14.598,.027,'#49474584');
   for(let j=0;j<5;j++)line(-22.53,-9.519+j*5.112,21.362,-9.519+j*5.112,.047,'#4c494570');
   line(-17.493,-7.608,-12.142,-7.608,.145);
   line(-12.142,-7.608,-12.142,-5.383,.144);
   line(-12.142,-5.383,-17.493,-5.383,.145);
   line(-17.463,9.411,-14.362,9.411,.146);
   line(-14.362,9.411,-14.362,11.531,.143);
   line(-14.362,11.531,-17.463,11.531,.144);
   line(-10.721,30.664,10.721,30.664,.104,'#d1cbba');
   line(-10.721,19.074,-4.646,19.074,.104,'#d1cbba');
   for(const x of [-10.721,-4.646,10.721])line(x,19.074,x,30.664,.094,'#d1cbba');
   for(let i=0;i<6;i++)line(-11.21,18.178+2.01*i,-12.141,18.178+2.01*i,.181);
   // Keep the central face of the grass and the stone disk exposed.
   c.strokeStyle='#dad9cd';c.lineWidth=.318;
   c.beginPath();for(const pt of arc)c.lineTo(...pt);c.stroke();
   c.strokeStyle='#efeee5';c.lineWidth=.144;
   c.beginPath();for(const [x,z] of arc)c.lineTo(1.013*x,z+.453);c.stroke()
  }
  const noise=c.getImageData(0,0,size,size);
  let h=29;
  for(let i=0;i<noise.data.length;i+=4){
   if(noise.data[i+3]===0)continue;
   h=(Math.imul(48271,h)+771)>>>0;const k=(h>>>27)*.522-8;
   for(let j=0;j<3;j++)noise.data[i+j]+=k
  }
  c.putImageData(noise,0,0);
  const map=texture(c);map.anisotropy=8;
  const mat=new T.MeshStandardMaterial({map,alphaTest:.48,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3,roughness:.9});
  const floor=new Batch();groundPatch(floor,...site.pt(0,v),w,d,site.angle,.078);
  const o=floor.build(mat,false,false);
  o.name='Jiulonghu court · '+kind;seasonal(mat,'paving');partition(o,151,460)
 }

 function northGarden(f,buf,beds){
  const s=axis([-159.93,-321.6,-.059],f,buf);
  for(const q of [-1,1]){
   for(const [u,v,d]of [[17.877,20.04,32.79],[19.346,59.67,32.671]]){
    for(const [x,w,h,c]of [[-5.517,1.842,.713,0x9eaf57],[-2.716,3.484,.877,0x708337],
      [-.636,.88,.936,0x554136],[1.24,2.914,.957,0x607c34],[4.011,2.403,.834,0x7c9744],[6.168,1.658,.717,0x485e2d]]){
     beds.bed(s,q*(x+u),v,w,d,h,c)
    }
    for(const side of [-1,1])beds.bed(s,q*(u+.252),v+side*d*.5,14.116,1.054,.616,0x557432)
   }
  }
  const j=axis([-20,340.1,-.062],f,buf);
  for(const [x,w]of [[-26.2,12.7],[-10.747,16.72],[8.83,18.35],[24.274,10.85]]){
   beds.bed(j,x,-23.448,w,1.901,.645,0x5e7839);
   beds.bed(j,x,-24.922,w,1.163,.507,0x773e37)
  }
 }
 function crest(bronze=false,limestone=false){
  const ring=(r,col)=>{c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,tau);c.fill()};
  const small=bronze||limestone,c=canvas(small?512:1024);if(small)c.scale(.5,.5);c.translate(512,512);c.scale(120,120);
  if(limestone){ring(4.14,'#8c8a82');ring(3.949,'#d0cfc7')}
  else {ring(4.14,bronze?'#725840':'#b5a793');ring(4.028,bronze?'#30231e':'#6d624d');ring(3.954,bronze?'#4a382d':'#baa58b')}
  c.save();c.clip();
  if(!small){
   const discolor=c.createRadialGradient(.18,3.52,.64,0,.33,6.711);
   discolor.addColorStop(0,'#8f604792');discolor.addColorStop(.483,'#f2e3c590');discolor.addColorStop(1,'#ded2c872');
   c.fillStyle=discolor;c.fillRect(-4.4,-4.4,8.8,8.8)
  }
  let seed=416;
  function r(){return ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>5)/134217728}
  for(let j=0;j<4200;j++){
   const x=(r()-.5)*8,z=(r()-.5)*8;
   c.fillStyle=j%2?'#dfd4bf24':'#44351220';c.fillRect(x,z,.083*r(),.059*r())
  }
  c.restore();
  const relief=(a,b,fill)=>{
   c.save();c.translate(a,b);c.strokeStyle=c.fillStyle=fill;
   const circ=(u,v,d,t)=>{
    c.beginPath();c.arc(u,v,d,0,tau);c.lineWidth=t;if(t===0)c.fill();else c.stroke()
   };
   circ(0,0,4.02,.132);circ(0,0,3.79,.059);circ(0,0,2.561,.076);
   for(let i of [-1,1])circ(3.051*i,1.011,.161,0);
   c.lineWidth=.18;c.beginPath();c.moveTo(0,3.172);c.lineTo(-2.89,-1.771);c.lineTo(2.89,-1.771);c.closePath();c.stroke();
   c.beginPath();c.arc(0,.246,1.04,PI*1.128,PI*1.872);c.lineWidth=.119;c.stroke();
   c.fillRect(-.093,-.923,.186,.19);
   for(let j=-3;j<=3;j+=2)c.fillRect(.228*j-.083,-.142,.166,.911);
   for(let [x,y,w,d]of [[-.86,-.234,1.72,.163],[-.789,.172,1.578,.136],[-.842,.703,1.684,.124],[-.709,.967,1.418,.177],[-.511,1.323,1.022,.158],[-.307,1.719,.614,.157]])c.fillRect(x,y,w,d);
   c.save();c.scale(.01,.01);c.textAlign='center';c.textBaseline='middle';
   if(limestone){c.font='bold 48px KaiTi, STKaiti, serif';c.fillText('东南大学',0,-215,208)}
   c.font='bold 39px Georgia';c.fillText('1902',-177,16,91);
   c.font='bold 38px KaiTi, STKaiti, serif';c.fillText('南京',176,16,82);
   const latin='SOUTHEAST UNIVERSITY';c.font='bold 55px Georgia';
   for(let j=0;j<latin.length;j++){
    c.save();c.rotate((j-9.5)*.169);c.fillText(latin[j],0,-313,41);c.restore()
   }
   c.font='bold 61px KaiTi, STKaiti, serif';
   for(let j=0;j<4;j++){
    c.save();c.rotate([.687,.297,-.297,-.687][j]);c.fillText('止于至善'[j],0,316,57);c.restore()
   }
   c.restore();c.restore()
  };
  if(limestone){relief(.036,.096,'#686862');relief(0,0,'#eeeee7')}
  else{relief(.016,.079,'#6e5d49');relief(0,.042,'#897863');relief(0,0,bronze?'#e1b478':'#d6ccbd')}

  return c
 }
 function avenue(f,buf,beds){
  const s=axis(jiulongEntry,f,buf);
  const c=canvas(1024);
  c.translate(512,512);c.scale(30,30);
  const ring=(r,col)=>{
   c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,tau);c.fill()
  };
  ring(15.601,'#757772');ring(15.356,'#85847b');
  c.save();c.clip();c.strokeStyle='#77776d';c.lineWidth=.025;
  for(let j=-20;j<=20;j++){
   c.beginPath();c.moveTo(-19,j*.89);c.lineTo(19,j*.89);
   c.moveTo(j*.89,-19);c.lineTo(j*.89,19);c.stroke()
  }
  c.restore();
  // In the grounds department close-up, the stone carries a downward
  // triangle, auditorium, year, location and motto. Build a relief in
  // layers with low raking shadows and a separate walkable stone edge.
  ring(5.073,'#576331');
  const reliefCtx=crest();c.drawImage(reliefCtx.canvas,-4.267,-4.267,8.534,8.534);
  const z=-48.24,map=texture(c);map.anisotropy=8;
  const stone=new Batch(),ink=texture(reliefCtx);ink.anisotropy=8;
  const top=new T.MeshLambertMaterial({map:ink,alphaTest:.42,side:T.DoubleSide});
  groundPatch(stone,...s.pt(0,z),8.534,8.534,s.angle,.231);
  const emblem=stone.build(top,false,false);emblem.name='Southeast · stone relief';seasonal(top,'paving');
  for(let i=0;i<72;i++){
   const pt=(j,h)=>{
    const u=4.11*Math.cos(j*tau/72),v=z+4.11*Math.sin(j*tau/72);
    return s.v(u,s.floor(u,v)+h,v)
   };
   buf.quad(pt(i,.018),pt(i+1,.018),pt(i+1,.232),pt(i,.232),0xb6ac9e)
  }
  // Cut the raised stonework into actual slopes. Lettering is retained
  // in the separate diffuse relief so that it is legible in a long shot.
  const stoneTop=0xd8cdbd,stoneEdge=0x978370;
  function ribbon(x1,v1,x2,v2,w,h=.304,col=stoneTop){
   const d=Math.hypot(x2-x1,v2-v1),c=(x2-x1)/d,t=(v2-v1)/d;
   const get=(x,v,q,off,rise)=>{
    const a=x+off*c-q*w*.5*t,b=z+v+off*t+q*w*.5*c;
    return s.v(a,s.floor(a,b)+rise,b)
   };
   const U=(q,y)=>get(x1,v1,q,-.007,y),V=(q,y)=>get(x2,v2,q,.007,y);
   buf.quad(U(-1,h),U(1,h),V(1,h),V(-1,h),col);
   for(let q of [-1,1]){
    buf.quad(U(q,.224),U(q,h),V(q,h),V(q,.224),stoneEdge);
    const pt=q<0?U:V;
    buf.quad(pt(-1,.22),pt(1,.22),pt(1,h),pt(-1,h),stoneEdge)
   }
  }
  for(let [r,w,h,n] of [[4.026,.142,.314,96],[3.789,.049,.271,96],[2.566,.068,.302,80]]){
   for(let j=0;j<n;j++){
    const p=i=>[Math.cos(tau*i/n)*r,Math.sin(tau*i/n)*r];
    ribbon(...p(j),...p(j+1),w,h)
   }
  }
  for(let q of [-1,1])ribbon(q*2.887,-1.778,0,3.173,.202,.343);
  ribbon(-2.946,-1.771,2.946,-1.771,.201,.345);
  const bars=[[-.86,-.151,1.72,.163],[-.789,.24,1.578,.136],[-.842,.765,1.684,.124],[-.709,1.055,1.418,.177],
   [-.511,1.402,1.022,.158],[-.307,1.798,.614,.157]];
  for(const [x,v,w,d] of bars)ribbon(x,v,x+w,v,d,.311);
  for(let j=-3;j<=3;j+=2)ribbon(.228*j,-.156,.228*j,.789,.149,.309);
  for(let j=0;j<20;j++){
   const p=i=>[1.04*Math.cos(PI*(1.128+i*.0372)),.246+1.04*Math.sin(PI*(1.128+i*.0372))];
   ribbon(...p(j),...p(j+1),.115,.309)
  }
  for(let q of [-1,1]){
   const x=q*3.051,v=z+1.011;
   s.post(x,s.floor(x,v)+.274,v,.171,.095,stoneTop)
  }

  const p=s.ring(0,z,4.11,48).map(p=>s.pt(...p));
  const y=height(...s.pt(0,z));
  addShape(p,y-.31,y+.374,(x,z)=>height(x,z)+.231);
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,alphaTest:.45,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const floor=new Batch();groundPatch(floor,...s.pt(0,z),34.134,34.134,s.angle,.054);
  const g=floor.build(mat,false,false);
  g.name='South entrance · paved roundel';seasonal(mat,'paving');
  for(const q of [-1,1]){
   for(let i=0;i<5;i++){
    const x=q*14.075*Math.sin(.231+i*.285),v=z+14.075*Math.cos(.231+i*.285),y=s.floor(x,v);
    s.post(x,y+.221,v,.169,.37,0xa5a59f);s.post(x,y+.416,v,.178,.066,0xe5e4da)
   }
   for(let i=0;i<5;i++){
    const x=q*(2.439+i*5.61),v=gateCurve(x/32.791)[1]-1.071,y=s.floor(x,v);
    s.post(x,y+.453,v,.086,.894,0x4c5452);
    s.post(x,y+.76,v,.09,.142,0xd1d3c4)
   }
  }
  // The green shoulder curves around the roundel. All straight runs
  // stop at the transverse paths. Break up the median so its two
  // walks remain visible from the gate as in the alumni aerial.
  const strips=[[54.1,76.94],[82.663,97.721],[103.142,132.64],
   [154.42,172.691],[178.573,193.434],[198.302,214.711],[219.473,236.452],
   [242.731,259.364],[264.741,280.306],[286.034,301.364],[307.012,334.688]];
  const greens=[0x8ea73b,0x89a341,0x809c43,0x88ae55];
  for(const q of [-1,1]){
   for(let i=0;i<strips.length;i++){
    const [a,b]=strips[i],v=-(a+b)/2,d=b-a;
    const mid=i===6||i===7;
    beds.bed(s,q*(i<3?21.38:21.06),v,5.086,d+.42,.924,i%4?0x673b43:0x633d46);
    beds.bed(s,q*25.794,v,3.186,d,.521,greens[(i+2)%4]);
    if(!mid){
     const x=i%3===2?8.993:9.187,u=i%3===2?4.691:5.053;
     const shrink=i?0:8.894;
     beds.bed(s,q*x,v-shrink*.5,u,d-shrink,.463,greens[i%4]);
     if(i!==0)beds.bed(s,q*14.955,-a-.96,6.821,1.899,.47,0x799c46);
     beds.bed(s,q*14.955,-b+.852,6.81,1.66,.438,0x88a53a)
    }
    const count=Math.max(3,Math.round(d/4.3));
    for(let j=0;j<count;j++){
     const t=(j+.5)/count,r=1.18+.174*Math.sin(3.27*j+i+q);
     beds.ball(s,q*(28.792+.241*Math.sin(j*5)),lerp(-a,-b,t),r,1.053+.192*r,j%3?0x587633:0x506e3a)
    }
   }
   // Footpath 41 is on the inside of the planted arc. Do not put
   // a straight bar across its oblique approach to the paved disk.
   beds.line(s,[[q*6.633,-56.072],[q*10.28,-53.838],[q*13.741,-51.842],
    [q*17.042,-49.423],[q*20.712,-47.358],[q*24.361,-46.271],[q*27.112,-46.054]],
    2.154,.648,0x93ad42);
   beds.line(s,[[q*6.819,-65.697],[q*12.69,-61.334],[q*18.114,-57.42]],1.969,.514,0x82a344)
  }
  for(const [a,b] of [[65.33,76.625],...strips.slice(1,6),...strips.slice(8)]){
   const n=Math.ceil((b-a)/8.21),d=(b-a)/n;
   for(let j=0;j<n;j++)beds.bed(s,-.041,-a-(j+.5)*d,4.393,d-1.192,.473+(j%3)*.044,greens[j%4])
  }
 }
 function flagCourt(f,buf,beds){
  // The mapped footpath ring and aerial sequence locate the flagpole
  // between the two carriageways, well north of the stone inlay.
  const s=axis([-114.26,420.32,PI-.062],f,buf);
  const c=canvas(1024);c.translate(512,512);c.scale(29.55,29.55);
  const disk=(r,col)=>{
   c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,tau);c.fill()
  };
  disk(16.96,'#6f7261');disk(16.733,'#a2a196');
  c.strokeStyle='#78776b';c.lineWidth=.017;
  for(let j=0;j<96;j++){
   const a=tau*j/96;c.beginPath();c.moveTo(0,0);c.lineTo(16.7*Math.cos(a),16.7*Math.sin(a));c.stroke()
  }
  for(const r of [6.414,12.77]){
   const gap=r>9?7.836:1.942;
   disk(r+1.053,'#90887c');disk(r+.975,'#53622d');disk(r-.982,'#777462');disk(r-1.053,'#a7a79d');
   for(let i=0;i<4;i++){
    c.fillStyle='#a09f96';const w=i%2?2.648:gap;c.fillRect(-w,r-1.227,2*w,2.446);c.rotate(PI/2)
   }
  }
  c.save();c.clip();
  for(let j=-6;j<7;j++){
   c.beginPath();c.moveTo(j,-6.2);c.lineTo(j,6.2);c.moveTo(-6.2,j);c.lineTo(6.2,j);c.stroke()
  }
  c.restore();
  const map=texture(c);map.anisotropy=8;
  const material=new T.MeshLambertMaterial({map,alphaTest:.42,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const g=new Batch();groundPatch(g,s.x,s.z,34.657,34.657,s.angle,.061);
  const o=g.build(material,false,false);o.name='Jiulonghu flag · circular square';seasonal(material,'paving');
  for(const r of [6.414,12.77])for(let j=0;j<4;j++){
   // The original circular walk is a polygon, just under 9.0 m
   // in radius at the south. Cut wider slots for its two axial paths.
   const width=r>9?.616:.298,offset=r>9?.223:.298;
   const path=Array.from({length:13},(_,i)=>{
    const a=j*PI*.5+(j%2?width:offset)+i*(PI*.5-width-offset)/12;
    return [r*Math.cos(a),r*Math.sin(a)]
   });
   beds.line(s,path,r>9?2.09:1.678,.453,r<9?0x547a39:0x628c41)
  }
  mast(s,0,0);
  addShape(s.ring(0,0,.204,12).map(p=>s.pt(...p)),s.base+.31,s.base+21.364)
 }
 function crossing(buf,s,x,z,width=6.673,depth=3.742){
  const L=Math.floor(width/.832),white=0xe2e2d8;
  const bar=(u,v,length,w,cl=white)=>groundPatch(buf,...s.pt(u,v),length,w,s.angle,.09,cl);
  for(let j=0;j<L;j++)bar(x,z+width*((j+.5)/L-.5),depth,.412);
  for(const q of [-1,1])bar(x+q*(depth*.5+.834),z-q*width*.242,.174,width*.48)
 }
 function bridgeCourt(f){
  const c=canvas(768,1024);
  c.scale(24,1024/44);c.translate(16,22);
  c.fillStyle='#969687';
  c.fillRect(-3.18,-17.58,6.36,36.934);
  for(let j=-20;j<20;j++)for(let i=-3;i<3;i++){
   const y=j*.932;
   if(y< -17.579||y>18.4)continue;
   c.fillStyle=['#b5b4ae','#aeac9c','#bfbcb0','#b7b5a9'][(j*j-i+7)%4];
   c.fillRect(i*1.06+.009,y,1.033,.897)
  }
  for(const side of [-1,1]){
   // Paired amber beds and narrow pale borders at the landward end.
   c.save();c.scale(side,1);
   c.beginPath();c.moveTo(3.137,-6.84);
   c.bezierCurveTo(6.12,-7.14,10.72,-8.67,11.294,-6.701);
   c.bezierCurveTo(12.01,-3.302,8.813,7.361,3.129,6.734);
   c.closePath();c.fillStyle='#74664a';c.fill();c.lineWidth=.663;c.strokeStyle='#bcbdac';c.stroke();
   c.beginPath();c.moveTo(3.431,-5.422);
   c.bezierCurveTo(7.481,-5.449,9.481,-1.849,8.815,.753);
   c.bezierCurveTo(8.442,3.38,5.003,5.806,3.399,5.732);
   c.closePath();c.fillStyle='#b67828';c.fill();
   for(let j=0;j<282;j++){
    const x=3.47+Math.abs(Math.sin(2.416*j))*5.316,y=Math.sin(84.144*j)*5.522;
    if(Math.hypot(x-3.47,y)>5.3)continue;
    c.fillStyle=['#d18c3d','#b69c57','#86662f'][j%3];c.fillRect(x,y,.152,.189)
   }
   c.restore()
  }
  const s=axis([-324.67,-151.045,-.0242],f),map=texture(c),floor=new Batch();
  groundPatch(floor,s.x,s.z,32,44,s.angle,.061);
  const mat=new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
  const p=floor.build(mat,false,false);p.name='Jiuqu · north approach';seasonal(mat,'paving');
  for(const q of [-1,1])for(let j=0;j<77;j++){
   const r=Math.sqrt((j+.55)/77)*5.091,a=(j*2.39996323)%(PI)-PI*.5,v=r*Math.sin(a),u=q*(3.502+r*Math.cos(a));
   s.post(u,s.floor(u,v)+.163,v,.291,.14+.082*Math.sin(25*j),[0xa48135,0xd19b4d,0xb28a3f][j%3])
  }
 }

 function junctions(){
  const marks=new Batch(),touched=[];
  // Position crosswalks on the original street tangents. Discard any
  // that would overlap a second carriageway, kerb cut or raised deck.
  const links=[
   [320,[411,-85.8],-1],[432,[412.1,-76.6],1],[229,[411,-85.8],1],[321,[401.9,-85.2],-1],
   [229,[412.1,-76.6],-1],[321,[402.9,-76.1],1],[320,[481.9,-89.7],1],[432,[482.095,-80.62],-1],
   [320,[593.4,-95.9],1],[432,[593.8,-87.2],-1],[322,[593.4,-95.9],1],
   [100,[-67.7,518.7],-1],[100,[-68.2,511],1],[103,[-145.9,515.9],-1],[103,[-145.3,523.9],1],
   [100,[-80.7,314.6],-1],[103,[-159,319.1],1],
   [225,[728,-95],1],[225,[728.6,-64.5],1],[238,[727.8,-103.6],-1],[238,[721.9,-577.8],1],
   [228,[730,62.5],-1],[325,[729.3,103.3],1],[325,[739.4,610.7],-1],[302,[866.6,-6.3],-1],
   [302,[866.6,-6.3],1],[320,[727.8,-103.6],1],[432,[728,-95],-1],
   [99,[729.3,103.3],-1],[261,[739.4,610.7],1],[261,[381.9,622.8],1],
   [259,[274,-586],1],[362,[-137.1,645.1],1],[89,[-804.9,96.5],-1],[89,[-804.9,96.5],1],
   [360,[-205.6,-438.2],1],[467,[-127.2,-432.9],1],[334,[-191.6,-207.2],1],[331,[-113.4,-211.4],-1]];
  for(const [i,[x,z],q]of links){
   const ps=D.roads[i][2],path=segments(ps);
   let near=Infinity,at;
   for(let {x:a,z:b,c,s,l,t}of path.out){
    const d=clamp((x-a)*c+(z-b)*s,0,l),len=Math.hypot(x-a-d*c,z-b-d*s);
    if(len<near){near=len;at=t+d}
   }
   const d=at+q*8.812;
   if(d<3.5||d>path.length-3.5||near>1)continue;
   const [A,B,r]=path.at(d);
   if(motorRoad(A,B,ps,2.2)||gateZone(A,B)||touched.some(p=>Math.hypot(p[0]-A,p[1]-B)<6.32))continue;
   crossing(marks,axis([A,B,-r]),0,0);touched.push([A,B])
  }
  SEULoop.paint(marks,touched);Nangong.paint(marks,touched);
  ValleyLayout.paint(marks);SEUAvenues.paint(marks);SEUApproach.paint(marks);
  if(!marks.p.length)return;
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const o=marks.build(mat,false,false);
  o.name='Jiulonghu · pedestrian crossings';seasonal(mat,'paving');partition(o,182,465);
  state.get(D).stripes=touched
 }
 function build(f){
  const steel=new Batch(),original=seed,beds=new SEUHedges(true);
  eastern(f,steel);western(f,steel);northern(f,steel);avenue(f,steel,beds);flagCourt(f,steel,beds);
  forecourt(axis(eas),'east',56,68,19);
  forecourt(axis(west),'west',52,69,1);
  forecourt(axis(north),'north',43,57,5.5);
  gateLane(axis(jiulongEntry,f,steel));
  for(const q of [-1,1]){
   const axisLocal=axis(jiulongEntry),[x,z]=axisLocal.pt(q*30.944,-59.166);
   lamp(f,steel,x,z,PI/2+.062,'中央大道')
  }
  forecourt(axis(jiulongEntry),'south',95,106.88,-5.741);
  junctions();bridgeCourt(f);SEUWest.bridge(f);SEURim.edge(f);Nangong.gardens(f,beds);northGarden(f,steel,beds);beds.finish();SEUSouth.streetFurniture(f,steel);AdminCourt.paving(f);SEUApproach.accents(f,steel);
  const o=steel.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
  o.name='Jiulonghu · entrance gates';partition(o,162,729);seed=original
 }
 return {prepare,route,road,walk,peak,northLanes,apron,gateZone,clearLawn,turf,crest,streetPaint,build,lamp,boards,northLodge}
})();
