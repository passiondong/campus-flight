'use strict';
// SEU Jiulonghu Campus station. The original way 863326702 is on
// layer -1, below Shuanglong Avenue. It is not a 20 m tall building!
// Keep its coordinates and array slot, but draw the entrances on grade.
// Coordinates of the three OSM nodes refer to points, not roof centres.
// Estimate the roof extents from imagery relative to the road and curb.
const SEUMetro=(()=>{
 const group=new WeakMap();
 const snapshot='https://zwc.seu.edu.cn/2015/0402/c4296a120515/page.htm';
 const exits=[
  [2,8001768686,884.21,-915.06,892.463,-923.146,-.06385,7.192,19.817],
  [1,8001768687,887.85,-1074.5,891.489,-1065.437,Math.PI+.0372,7.111,18.624],
  [3,8001768685,949.96,-914.4,952.311,-921.932,-.0234,5.663,17.619]
 ];
 // At the island, take the WEST zebra across both carriageways of Jiyin.
 // Do not send students along the car bridge on Shuanglong Avenue.
 const approach=[[893.232,-911.631],[893.649,-906.651],[897.716,-899.725],
  [901.653,-894.73],[902.292,-879.126],[902.455,-868.617],[908.071,-804.497],
  [908.992,-793.512],[910.36,-780.302],[911.027,-763.773],[911.434,-742.621]];
 const box=(x,z,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w*.5,z+b*d*.5]);
 function prepare(d,paths){
  if(d.k!=='seu'||group.has(d))return;
  const i=d.b.findIndex(b=>b.id===863326702);
  if(i<0||d.roads[177]?.[4]!=='双龙大道')return;
  const source=d.b[i],plots=[];
  for(let [n,id,ox,oz,x,z,az,w,l]of exits){
   const b={id:n===2?source.id:'seu-metro-'+n,x,z,k:'cover',s:0,l:1,h:n===3?3.704:4.837,
    n:'东大九龙湖校区站 · '+n+' 号口',zh:'南京地铁 3 号线',alias:'地铁站 '+n+'号口 东大九龙湖校区地铁站 地铁出口',
    a:w*l,i:1,metro:{n,id,ox,oz,az,w,l},sourceUrl:snapshot,
    sourceLabel:'东南大学总务处实拍 · 地面出口示意，地下站厅不开放',
    method:'Public entrances in relation 11748789. Estimated roof sizes and paving. No underground rooms.'};
   if(n===2)b.substructure={layer:-1,p:source.p,x:source.x,z:source.z,area:source.a};
   const s=new Site({...b,y:0},-1,null,null,null,az);
   b.p=[box(0,0,w,l).map(t=>s.pt(...t))];
   if(n===2)d.b[i]=b;else d.b.push(b);
   plots.push(b)
  }
  const edges=[];
  function path(points,width,style){
   const ps=points.map(p=>p.slice());
   d.roads.push(['walk',width,ps,0,'','footway']);paths.set(ps,style);
   for(let j=1;j<ps.length;j++){
    const [x,z]=ps[j-1],[u,v]=ps[j],l=Math.hypot(x-u,z-v);
    edges.push({x,z,l,c:(u-x)/l,s:(v-z)/l,r:width*.5})
   }
  }
  path(approach.slice(0,6),5.278,'seuStone');
  path(approach.slice(6),4.592,'seuStone');
  path([[890.923,-1075.217],[890.282,-1082.351],[897.87,-1082.441],[899.122,-1037.773],
   [899.371,-964.43],[900.358,-918.268],[901.653,-894.73]],3.948,'seuStone');
  path([[952.657,-912.394],[952.887,-899.59],[953.419,-879.281],[951.061,-872.321]],3.88,'seuStone');
  group.set(d,{plots,edges});
  d.trees=d.trees.filter(([x,z])=>!onPlaza(d,x,z))
 }
 function onPlaza(d,x,z){
  if(x<871||x>972||z> -738||z< -1093)return false;
  const data=group.get(d);if(!data)return false;
  for(const b of data.plots)if(Math.abs(x-b.x)<7.712&&Math.abs(z-b.z)<18.43)return true;
  for(const p of data.edges){
   const u=x-p.x,v=z-p.z,m=Math.max(0,Math.min(p.l,u*p.c+v*p.s));
   if((u-p.c*m)**2+(v-p.s*m)**2<(p.r+.916)**2)return true
  }
  return false
 }
 const clear=(x,z)=>D.k==='seu'&&onPlaza(D,x,z);
 function sign(s,z,n,h,w){
  const c=canvas(1536,204);
  const mz=s.b.mozhou;
  c.fillStyle=mz?'#172956':'#121825';c.fillRect(0,0,1536,204);
  c.textAlign='center';c.textBaseline='middle';
  function label(t,x,y,size,max,col='#eff4f9',weight=500){
   c.font=weight+' '+size+'px "Microsoft YaHei UI","Noto Sans SC",sans-serif';c.fillStyle=col;
   c.fillText(t,x,y,max)
  }
  c.fillStyle='#087e5e';c.fillRect(9,14,124,176);
  label('3',71,107,132,97,'#e9f9e8',600);
  label('号线',207,78,51,128);label('LINE 3',207,141,33,117);
  c.strokeStyle='#c0cad1';c.lineWidth=4;c.strokeRect(1391,39,121,121);
  label(n,1451,105,94,91,'#fcfdff',600);
  // Generic rail pictogram and the bilingual name as seen on the lintel.
  c.lineWidth=7;c.beginPath();c.roundRect(375,51,87,78,18);c.stroke();
  c.fillStyle='#eff4f9';c.fillRect(386,64,64,31);
  for(let q of [-1,1]){
   c.beginPath();c.arc(418+q*25,112,5,0,Math.PI*2);c.fill();
   c.beginPath();c.moveTo(418+q*22,129);c.lineTo(418+q*37,157);c.stroke()
  }
  c.fillRect(383,144,70,6);
  label(mz?'秣周东路站':'东大九龙湖校区站',880,73,91,774);
  label(mz?'MOZHOUDONGLU':'SEU JIULONGHU CAMPUS',880,148,42,781);
  const mat=new T.MeshBasicMaterial({map:texture(c)});
  mat.map.anisotropy=8;
  const plane=mesh(new T.PlaneGeometry(w,.836),mat,false,false);
  plane.name='SEU · Metro exit '+n;plane.position.set(...s.v(0,h,z));plane.rotation.y=-s.angle
 }
 // Use the existing terrain cutout for the pool as a precedent. Each
 // mask is in the same coordinates as its stairwell and under the coping.
 // Emit no clipping code at all for the other campuses.
 function openings(){
  const plots=group.get(D)?.plots;
  if(!plots)return '';
  const f=n=>n.toFixed(7);
  const clip=({x,z,metro,mozhou})=>{
   const {w,l,az}=metro||mozhou;
   const c=Math.cos(az),s=Math.sin(az);
   return '{vec2 a=mat2('+[c,-s,s,c].map(f).join(',')+ ')*(vPlace.xz-vec2('+f(x)+','+f(z)+'));'+
    'if(abs(a.x)<'+f(w*.5-.164)+'&&a.y>'+f(-l*.5+.333)+'&&a.y<'+f(l*.5-3.273)+')discard;}'
  }
  let body='if(abs(vPlace.x-922.)<41.&&abs(vPlace.z+994.)<87.){'+plots.map(clip).join('')+'}\n';
  const south=D.b.filter(b=>b.mozhou?.pit);
  if(south.length)body+='if(abs(vPlace.x-990.)<57.&&abs(vPlace.z-2000.)<94.){'+south.map(clip).join('')+'}\n';
  return body
 }
 // Only the first flight is visible. The concourse and trains are not
 // part of the map. Keep a solid walking limit behind the top landing.
 function flight(s,h,w,l,roofed){
  const r=w*.5,d=l*.5,A=d-3.362,B=-d+.366;
  const steps=24,rise=.155,run=.323,pit=A-steps*run,low=-steps*rise;
  recordPrism(s,box(0,(A+B)*.5,w-.3,A-B),h-4.17,h+1.075);
  const mirror=s.b.mozhou?.n===3?-1:1;
  const mass=(x,y,z,W,H,L,col)=>{
   const [u,v]=s.pt(x*mirror,z);
   s.f.box(u,s.base+h+y,v,W,H,L,col,-s.angle)
  };
  const at=(x,y,z)=>s.v(x*mirror,h+y,z);
  const rail=(x,y,d0,d1,w,t,c)=>{
   const value=(v)=>y+Math.max(low,Math.min(0,(v-A)*rise/run));
   let section=z=>[[x-w,value(z),z],[x+w,value(z),z],[x+w,value(z)+t,z],[x-w,value(z)+t,z]];
   let last=section(d0);
   for(const a of [A,pit,d1]){
    const end=section(a);
    for(let j=0;j<4;j++){
     const k=(j+1)%4;
     s.tops.quad(at(...last[j]),at(...end[j]),at(...end[k]),at(...last[k]),c,1,1,s.i)
    }
    last=end
   }
  };
  const middle=(A+B)*.5;
  for(const q of [-1,1]){
   mass(q*(r-.21),low*.5,middle,.374,-low+.528,A-B+.45,0x7f8281);
   for(let j=0;j<6;j++){
    mass(q*(r-.395),-.37-j*.597,middle,.026,.576,A-B+.054,0x999c99);
    mass(q*(r-.414),-.375-j*.597,middle,.021,.081,A-B+.067,j===3?0x357761:0x909390)
   }
   const x=q*(r-.7);
   rail(x,.87,A+1.115,B+.094,.045,.074,0xbcc6c5);
   for(let i=0;i<7;i++)mass(x,.432-i*4*rise,A-4*run*i,.043,.876,.043,0x919ea4);
   mass(x,.423,A+1.107,.078,.89,.077,0xaab2b1);
   if(q===1)continue;
   // Middle handrail between the two stair lanes.
   if(!roofed)continue;
   const a=s.b.mozhou?r-1.844:-.842;
   rail(a,.005,A+1.038,pit-.73,.086,.886,0x90a5a9);
   rail(a,.89,A+1.038,pit-.73,.102,.08,0x252b2e);
   for(let i=0;i<=5;i++){
    const y=i*.151;
    mass(a,y+.062,A+1.028+.255*Math.sin(Math.PI*i/5.3),.206,.16,.164,0x283338)
   }
  }
  const special=roofed?1.464:0;
  for(let k=0;k<steps;k++){
   const z=A-(k+.5)*run,y=-(k+1)*rise,t=k/(steps-1);
   const col=new T.Color(0xb7b6b0).multiplyScalar(.98-.764*t);
   mass(-special*.5,y-.101,z,w-.721-special,.201,run+.018,col);
   mass(-special*.5,y+.007,z-.134,w-.794-special,.02,.042,0x655f59);
   if(special){
    const x=r-.38-special*.5;
    mass(x,y-.101,z,special,.201,run+.018,0x596063);
    mass(x,y+.008,z-.142,special-.228,.019,.032,0xcaa849);
    for(const q of [-1,1])mass(x+q*(special*.5-.169),y+.013,z,.041,.015,.299,0xc99b38)
   }
  }
  if(roofed){
   const x=r-.38-special;
   rail(x,.004,A+1.019,pit-.764,.091,.879,0x81959e);
   rail(x,.883,A+1.019,pit-.764,.106,.078,0x252c2e);
   mass(x,.432,A+1.026,.177,.924,.263,0x394449)
  }else{
   rail(0,.911,A+1.015,B+.074,.046,.059,0xc6cdca);
   for(let i=0;i<7;i++)mass(0,.451-i*4*rise,A-4*run*i,.048,.935,.048,0xa7aeae);
   mass(0,.481,A+1.007,.058,.97,.058,0xadadad)
  }
  mass(0,low-.113,(B+pit)*.5,w-.336,.251,pit-B+.136,0x535959);
  mass(0,low*.5,B+.1,w-.217,-low+.081,.217,0x414546);
  mass(0,-.22,(B+pit)*.5,w-.31,.587,pit-B+.079,0x858a8b);
  if(!roofed){
   mass(0,.385,B+.013,w-.166,1.119,.266,0xbabbb8);
   mass(0,1.204,B+.013,w-.256,.633,.137,0x81979d);
   mass(0,1.485,B+.013,w,.109,.157,0x384047);
   recordPrism(s,box(0,B,w,.354),h-.22,h+1.56)
  }else{
   mass(0,1.294,B+.191,w-.799,.156,.039,0x1c7a62);
   for(let j=0;j<9;j++)mass((j-4)*.694,1.818,B+.167,.027,3.883,.025,0x9a9b99)
  }
 }
 function entry(s){
  const {n,w,l}=s.b.metro,roofed=n!==3;
  const r=w*.5,d=l*.5,f=0xe8e6de,trim=0xc0c4c2,asphalt=0x595d5f,iron=0x343e48;
  const h=height(...s.pt(0,d))-s.base+.147;
  const pad=new Batch(),front=(x,y,z)=>s.v(x,h+y,z);
  groundPatch(pad,...s.pt(0,d+3.07),w+3.673,8.912,s.angle,.055,0xbfb7aa);
  groundPatch(pad,...s.pt(0,d+.074),w+.216,1.5,s.angle,.093,0xd5d1c8);
  for(let j=0;j<16;j++)groundPatch(pad,...s.pt((j-7.5)*.346,d+1.74),.328,.409,s.angle,.091,0xdbc17a);
  const mat=seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving');
  pad.build(mat,false,false).name='Station forecourt';
  // The stair geometry is visible through the shell and from overhead.
  const landing=d-1.624;
  s.box(0,h-.167,landing,w-.165,.337,3.569,0xa6a9aa);
  addShape(box(0,landing,w-.149,3.57).map(p=>s.pt(...p)),s.base+h-.4,s.base+h,()=>s.base+h);
  flight(s,h,w,l,roofed);
  for(let j=0;j<10;j++)s.box(0,h+.013,d-2.714+j*.068,w-.941,.019,.027,asphalt);
  for(let j=-2;j<=2;j++)s.box(j*1.07,h+.018,d-1.277,.017,.021,2.286,0x808485);
  const Y=h+3.922;
  const pane=new Batch();
  for(const q of [-1,1]){
   const x=q*(r-.176);
   s.box(x,h+.351,0,.33,1.033,l-.271,0xb4b8b9);
   s.box(x,h+.931,0,.35,.091,l-.181,0x919da1);
   s.box(q*(r-.372),h+.512,d-2.654,.124,1.041,1.474,0xa7aaac);
   s.box(q*(r-.371),h+1.023,d-2.622,.153,.077,1.692,iron);
   for(const v of [-d+.44,d-.607]){
    if(!roofed&&v<0)continue;
    s.box(q*(r-.25),h+1.852,v,.491,4.361,.76,f);
    s.box(q*(r-.25),h+.243,v,.517,.509,.795,trim);
    for(const y of [.529,1.978,3.429])s.box(q*(r-.25),h+y,v,.496,.018,.773,0xa6a4a3)
   }
   for(let j=0;j<=10;j++){
    const z=-d+.691+j*(l-1.536)/10,M=roofed?3.858:1.494;
    s.box(x,h+.5*(M+.943),z,.116,M-.877,.077,iron);
    if(j===10)continue;
    const p=(k,y)=>front(x,y,z+k*(l-1.536)/10);
    pane.quad(p(0,.946),p(1,.946),p(1,M),p(0,M),0x92b3bd)
   }
   recordPrism(s,box(x,0,.323,l),h-.34,h+(roofed?3.915:1.46));
   s.box(x,h+(roofed?3.826:1.496),0,.163,.131,l,iron)
  }
  pane.build(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.42,depthWrite:false,roughness:.231,metalness:.187}),false,false);
  if(roofed){
   s.box(0,Y+.17,0,w+.419,.378,l+1.918,f);
   s.box(0,Y+.402,0,w+.441,.096,l+1.936,0xafb4b6);
   s.box(0,Y+.481,0,w+.257,.062,l+1.838,0xe2e3df);
   s.box(0,Y-.074,0,w-.056,.109,l+1.769,trim);
   for(let j=0;j<15;j++)s.box(0,Y-.135,d+.319-j*1.337,w-.273,.017,.027,0x939798);
   for(let j=0;j<=6;j++)s.box((j-3)*.963,Y-.134,0,.017,.018,l+.526,0xa1a3a1);
   for(let j=0;j<5;j++){
    const x=(j-2)*1.212;
    s.post(x,Y-.147,d+.284,.113,.052,0xb3b2a7);
    s.post(x,Y-.175,d+.284,.092,.031,0xffffef)
   }
   for(const q of [-1,1])for(let j=-2;j<=2;j++){
    const z=1.181+j*2.67;
    s.box(q*1.773,Y-.237,z,.162,.175,1.44,0x485051);
    s.box(q*1.773,Y-.333,z,.127,.051,1.37,0xf4f3de)
   }
   s.box(0,h+2.095,-d+.172,w,4.293,.262,f)
  }
  const v=d-.602;
  s.box(0,h+3.336,v,w-.313,.941,.302,0x222833);
  sign(s,v+.153,n,h+3.337,w-.995);
  if(!roofed)s.box(0,h+3.975,v,w+.117,.233,.905,0xbcc2c2);
  return true
 }
 return {prepare,entry,clear,approach,openings,flight,sign}
})();
