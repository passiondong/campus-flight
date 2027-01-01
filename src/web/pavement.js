'use strict';
// Spatial index of motor roads. On intersecting streets trim both kerbs and markings.
let streetGrid=new Map();
function indexStreets(){
 streetGrid.clear();Curbside.prepare();
 roadsideClear=D.k==='seu'?manualPlantingClear(true):null;
 for(let [type,w,ps,flag] of D.roads){
  if(type!=='road'||flag===1)continue;
  const r=w*.5;
  for(let edge of segments(ps).out){
   let {x,z,l,c,s}=edge,X=x+l*c,Z=z+l*s;
   const lo=(a,b)=>Math.floor((Math.min(a,b)-r-3)/24);
   const hi=(a,b)=>Math.floor((Math.max(a,b)+r+3)/24);
   const v={...edge,ps,r};
   for(let i=lo(x,X);i<=hi(x,X);i++)for(let j=lo(z,Z);j<=hi(z,Z);j++){
    let key=i*2048+j;
    if(!streetGrid.has(key))streetGrid.set(key,[]);
    streetGrid.get(key).push(v)
   }
  }
 }
}
function motorRoad(x,z,except=null,margin=0){
 const list=streetGrid.get(Math.floor(x/24)*2048+Math.floor(z/24));
 if(!list)return false;
 for(let v of list){
  if(v.ps===except)continue;
  let u=x-v.x,t=z-v.z,d=clamp(u*v.c+t*v.s,0,v.l);
  if((u-d*v.c)**2+(t-d*v.s)**2<(v.r+margin)**2)return true
 }
 return false
}
// The centre lines in the routing data omit the kerbs. A shoe can be
// 13.5 cm below the rendered sidewalk even on a perfectly flat road.
// Reuse the final, clipped vertex arrays, including the mitres at bends.
// Only integer triangle references and a small grid are extra storage.
const WalkPaving=(()=>{
 const cells=new Map(),sources=[];
 function clear(){cells.clear();sources.length=0}
 function collect(geometry){
  const a=geometry.attributes.position.array,id=sources.push(a)-1;
  for(let j=0;j<a.length;j+=9){
   const x0=Math.floor(Math.min(a[j],a[j+3],a[j+6])/8);
   const x1=Math.floor(Math.max(a[j],a[j+3],a[j+6])/8);
   const z0=Math.floor(Math.min(a[j+2],a[j+5],a[j+8])/8);
   const z1=Math.floor(Math.max(a[j+2],a[j+5],a[j+8])/8);
   for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
    const key=x*2048+z;
    let bin=cells.get(key);
    if(!bin)cells.set(key,bin=[]);
    bin.push(id,j)
   }
  }
 }
 function above(x,z,y){
  const bin=cells.get(Math.floor(x/8)*2048+Math.floor(z/8));
  if(!bin)return y;
  let top=y;
  for(let i=0;i<bin.length;i+=2){
   const p=sources[bin[i]],j=bin[i+1];
   const ax=p[j],az=p[j+2],bx=p[j+3]-ax,bz=p[j+5]-az,cx=p[j+6]-ax,cz=p[j+8]-az;
   const det=bx*cz-cx*bz;
   if(Math.abs(det)<1e-7)continue;
   const dx=x-ax,dz=z-az,u=(dx*cz-dz*cx)/det;
   if(u<-.00001||u>1.00001)continue;
   const v=(dz*bx-dx*bz)/det;
   if(v<-.00001||u+v>1.00001)continue;
   const value=p[j+1]*(1-u-v)+p[j+4]*u+p[j+7]*v;
   // Keep separate storeys, bridges and tunnels on their own walk meshes.
   if(value>top&&value-y<.324)top=value
  }
  return top
 }
 return {clear,collect,above}
})();
function roadSurface(){
 WalkPaving.clear();
 const builders={},mats=[];
 function mk(key){
  if(!builders[key])builders[key]=new Batch();
  return builders[key]
 }
 function streetTexture(mode){
  if(mode==='npuGateway')return NWPU.gatePaint();
  if(mode==='granite')return HeritageTrail.granite();
  if(mode.startsWith('seu'))return SEUWays.streetPaint(mode);
  let c=canvas(512,512),path=mode==='path'||mode==='sidewalk',road=mode==='lane'||mode==='asphalt';
  c.fillStyle=path?'#cebfa9':road?'#6f7477':'#b3b5ac';c.fillRect(0,0,512,512);
  if(path){
   const nx=mode==='path'?6:4,ny=10;
   for(let j=-1;j<ny;j++)for(let i=-1;i<nx;i++){
    c.fillStyle=pick(['#c9c6b7','#d7cfbe','#d2ccbc','#c9c6ba','#cec9bc','#cfc9b7']);
    c.fillRect((i+(j%2)*.5)*512/nx+1.2,j*512/ny+1.2,512/nx-2.4,512/ny-2.4)
   }
   c.lineWidth=1;c.strokeStyle='#857e7355';
   for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++)c.strokeRect((i+(j%2)*.5)*512/nx,j*512/ny,512/nx,512/ny)
  }
  if(road){
   let g=c.createLinearGradient(0,0,512,0);
   for(let i of [0,.09,.25,.31,.5,.69,.75,.91,1])g.addColorStop(i,i===0||i===1?'#2e30354f':i===.5?'#20282b16':'#ffffff06');
   c.fillStyle=g;c.fillRect(0,0,512,512);
   if(mode==='lane'){c.fillStyle='#f9eebccc';c.fillRect(252,80,8,264)}
  }
  let pixels=c.getImageData(0,0,512,512);
  for(let i=0;i<pixels.data.length;i+=4){
   let v=(rand()-.5)*(path?12:30);for(let j=0;j<3;j++)pixels.data[i+j]+=v
  }
  c.putImageData(pixels,0,0);
  return texture(c,true)
 }
 function offsetShape(pts,ps,from,to,offset,material){
  const details=SEUWays.road(ps),mozhou=details?.mozhou;
  const gateway=D.k==='nwpu'&&from===-10.5&&to===10.5&&D.roads.some(r=>r[2]===ps&&r[4]==='东祥路');
  const g=mk(material),pedestrian=from>0&&material==='seuStone'||material==='sidewalk'||material==='seuWalk'||material==='seuCityWalk';
  let dist=0;
  function strip(kit,A,B,C,E,len){
   if(gateway&&NWPU.approach(mk,A,B,C,E))return;
   let col=material==='asphalt'||material==='lane'?Curbside.paint(ps,(A[0]+C[0])*.5,(A[2]+C[2])*.5):0xffffff;
   let v=material==='lane'?9:material==='path'?5:6;
   let t=dist/v,l=t+len/v;
   kit.tri(A,B,C,col,[0,t,1,t,1,l]);
   kit.tri(A,C,E,col,[0,t,1,l,0,l])
  }
  function at(p,m,h){
   if(pedestrian&&from>0&&p.bay)m+=p.bay;
   let x=p.x+p.nx*m,z=p.z+p.nz*m;return [x,height(x,z)+h,z]
  }
  for(let i=1;i<pts.length;i++){
   let a=pts[i-1],b=pts[i],len=Math.hypot(a.x-b.x,a.z-b.z);
   if(len<.05)continue;
   if(pedestrian){
    const blocked=t=>{
     const m=(from+to)*.5;
     const u=m+(from>0&&a.bay||0),v=m+(from>0&&b.bay||0);
     const x=lerp(a.x+a.nx*u,b.x+b.nx*v,t),z=lerp(a.z+a.nz*u,b.z+b.nz*v,t);
     return SEUWays.apron(x,z)||details?.linkWest&&from<0&&x< -92.91&&x> -446||SEUAvenues.apron(x,z,.219)||mozhou&&ValleyLayout.span(x,z)||SEUWest.path(x,z)||SEULoop.apron(x,z,.12)||D.valley&&ValleyLayout.atEntry(x,z)||motorRoad(x,z,ps,.64)
    };
    let l=blocked(0),r=blocked(1);
    if(l&&r||!l&&!r&&blocked(.5))continue;
    if(l!==r){
     let lo=0,hi=1;
     for(let j=0;j<5;j++){
      let mid=(lo+hi)*.5;
      if(blocked(mid)===l)lo=mid;else hi=mid
     }
     let t=(lo+hi)*.5;
     const p={x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),nx:lerp(a.nx,b.nx,t),nz:lerp(a.nz,b.nz,t)};
     p.bay=lerp(a.bay||0,b.bay||0,t);
     if(l)a=p;else b=p;
     len*=l?1-t:t
    }
   }
   let A=at(a,from,offset),B=at(a,to,offset),C=at(b,to,offset),E=at(b,from,offset);
   const local=material==='seuTwo'||material==='seuDivided'||material==='seuSix'||material==='seuWide';
   const junction=local&&SEUAvenues.apron((a.x+b.x)*.5,(a.z+b.z)*.5,.681)||mozhou&&ValleyLayout.junction((a.x+b.x)*.5,(a.z+b.z)*.5)||(local||material==='lane')&&motorRoad((a.x+b.x)*.5,(a.z+b.z)*.5,ps,1.38);
   strip(junction?mk(local?'seuEmpty':'asphalt'):g,A,B,C,E,len);
   if(!pedestrian&&(a.bay||b.bay)){
    // Resurface the old edge stripe and continue the asphalt right up
    // to the displaced kerb on both tapers of the boarding area.
    const m=to-.504,n=to+(a.bay||0)+.013,r=to+(b.bay||0)+.013;
    strip(mk('seuEmpty'),at(a,m,.068),at(a,n,.068),at(b,r,.068),at(b,m,.068),len)
   }
   if(material==='granite'){
    for(let [l,r]of [[A,E],[B,C]]){
     mk('curb').quad(l,r,[r[0],r[1]-.269,r[2]],[l[0],l[1]-.269,l[2]],0x918f88)
    }
   }
   if(pedestrian){
    let curb=mk('curb'),L=from<0?B:A,R=from<0?C:E;
    curb.quad(L,R,[R[0],R[1]-.15,R[2]],[L[0],L[1]-.15,L[2]],0x9a9486)
   }
   dist+=len
  }
 }
 for(let [mode,w,ps,flag,name,category] of D.roads){
  if(SeaDrive.has(ps)||BusinessSchool.cover(ps)||HonBuilding.cover(ps)||BizTwo.cover(ps)||ComputingTwo.cover(ps)||ShawHouse.cover(ps)||ArtsFour.cover(ps)||MedLibrary.cover(ps)||Tahir.cover(ps)||Frontier.cover(ps)||CollegeSouth.cover(ps)||CollegeNorth.cover(ps)||BusinessSchool.forecourt(ps)||(D.k==='xdu'&&ps===D.roads[267]?.[2])||NanyangLake.has(ps)||!['road','walk'].includes(mode)||flag===1||ps.length<2)continue;
  let path=segments(ps);
  if(!path.out.length||path.length<3&&!HeritageTrail.onPath(ps))continue;
  let street=mode==='road';
  // The stadium forecourts already have surveyed granite bands. Retain
  // the three walking lines in the route graph, but do not paint over them.
  if(!street&&D.k==='seu'&&(ps===D.roads[435]?.[2]||ps===D.roads[591]?.[2]||ps===D.roads[440]?.[2]))continue;
  if(!street&&path.length<7&&!HeritageTrail.onPath(ps)||Math.min(...ps.map(([x,z])=>Math.max(Math.abs(x),Math.abs(z))))>D.r-80)continue;
  let pts=[];
  const detail=SEUWays.road(ps),step=detail?.trackBank?1.15:detail?.bays?1.424:detail?.mozhou||detail?.city?2.238:5;
  for(let j=0;j<path.out.length;j++){
   let edge=path.out[j],n=Math.max(1,Math.ceil(edge.l/(HeritageTrail.onPath(ps)?1.31:step)));
   let prev=path.out[j-1]||edge;
   let denom=Math.max(1+edge.c*prev.c+edge.s*prev.s,.84);
   for(let i=0;i<n;i++){
    let x=edge.x+edge.c*i*edge.l/n,z=edge.z+edge.s*i*edge.l/n;
    let nx=i?-edge.s:-(prev.s+edge.s)/denom,nz=i?edge.c:(prev.c+edge.c)/denom;
    pts.push({x,z,nx,nz})
   }
  }
  const end=path.out.at(-1);
  pts.push({x:end.x+end.l*end.c,z:end.z+end.l*end.s,nx:-end.s,nz:end.c});
  if(detail?.nangong)continue;
  if(!street&&D.k==='seu'&&ps===D.roads[434]?.[2]){
   // The courts extend under the perimeter path. Use exactly the same
   // terrain triangles for both. Independent 5 m strips cut through the paint.
   const g=mk(SEUWays.walk(ps)||'path');
   for(const [i,e] of path.out.entries()){
    const mx=e.x+e.l*e.c*.5,mz=e.z+e.l*e.s*.5;
    const off=g.uv.length;
    // Each run continues to the outside corner. Stagger overlapping
    // runs by two millimetres to avoid coplanar fragments on the turn.
    groundPatch(g,mx,mz,w,e.l+w,Math.atan2(e.s,e.c)-PI*.5,.056+i*.002);
    for(let i=off+1;i<g.uv.length;i+=2)g.uv[i]=(g.uv[i]-.5)*(e.l+w)/5+(mx*e.c+mz*e.s)/5
   }
   continue
  }
  Curbside.pave(ps,pts,mk);
  const half=detail?.circle?5.746:w/2;
  if(detail?.bays)for(const p of pts)p.bay=SEULoop.shift(detail.bays,p.x,p.z);
  if(street){
   if(detail?.yanhu){
    // Use the existing centreline. Both 2.89 m parking strips lie
    // outside the two through lanes. Follow the turn to the northeast.
    for(const side of [-1,1]){
     const a=side*half,b=side*(half+2.89),c=side*(half+5.516);
     offsetShape(pts,ps,Math.min(a,b),Math.max(a,b),.044,'seuEmpty');
     offsetShape(pts,ps,Math.min(b,c),Math.max(b,c),.133,'sidewalk')
    }
   }else if(w>=6.5&&!ValleyLayout.apron(ps)){
    for(let side of [-1,1]){
     // Each direction of Dongnan University Road has a separate line.
     // A continuous median replaces the two overlapping inner pavements.
     if((detail?.arterial||detail?.city||detail?.ring||detail?.circle)&&side<0)continue;
     const inside=side*half,outside=side*(half+(detail?.city?2.663:detail?.arterial?3.036:detail?.ring?2.331:detail?.station?2.19:detail?.i===226?2.352:1.38));
     const line=side<0&&detail?.trackBank?SEURim.bankEdge(pts,mk('seuEmpty')):pts;
     offsetShape(line,ps,Math.min(inside,outside),Math.max(inside,outside),.135,detail?.active?'seuWalk':detail?.city?'seuCityWalk':'sidewalk')
    }
   }
   if(detail?.ring){
    // Short secondary footways are set back behind a planted strip.
    let trail=[];
    for(const p of pts){
     if(SEULoop.secondWalk(detail.i,p.x,p.z))trail.push(p);
     else if(trail.length){
      offsetShape(trail,ps,half+3.701,half+5.776,.092,'seuStone');trail=[]
     }
    }
    if(trail.length)offsetShape(trail,ps,half+3.701,half+5.776,.092,'seuStone')
   }
   offsetShape(pts,ps,-half,half,.057,detail?.asphalt||(ValleyLayout.apron(ps)?'asphalt':eastClear(...ps[0])&&eastClear(...ps.at(-1))?'path':w>=6.5&&path.length>20?'lane':'asphalt'))
  }else offsetShape(pts,ps,-half,half,HeritageTrail.onPath(ps)?.162:.026,HeritageTrail.onPath(ps)?'granite':SEUWays.walk(ps)||'path')
 }
 if(D.k==='seu'){SEUSouth.median(mk('seuEmpty'));Liangjiang.paint(mk);SEULoop.median(mk);SEULoop.surface(mk);SEUWest.surface(mk);SEUAvenues.surface(mk);EastLake.paving(mk);SEUApproach.surface(mk)}
 if(D.k==='xdu')xidianStoneApron(mk);
 if(D.valley)ValleyLayout.driveway(mk('asphalt'));
 for(let k in builders){
  const tex=k==='curb'?null:streetTexture(k);
  let m=new T.MeshStandardMaterial({map:tex,vertexColors:true,side:T.DoubleSide,metalness:0,roughness:.83,envMapIntensity:.36,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:k==='path'?-1:-2});
  let o=builders[k].build(m,false,false);
  if(o){
   partition(o,520,k==='curb'?485:k==='path'?570:780);
   const kind=k==='seuJog'||k==='seuStone'?'path':k==='seuWalk'||k==='seuCityWalk'?'sidewalk':k.startsWith('seu')||k==='npuGateway'?'asphalt':k;
   if(k==='seuJog'||k==='seuStone'||k==='seuCityWalk')m.userData.seuPaint=-2;
   o.userData.surface=kind;
   m.userData.surface=kind;
   if((kind==='sidewalk'||k==='seuStone')&&!o.geometry.index)WalkPaving.collect(o.geometry);
   if(k==='npuGateway'||k==='seuWalk'||k==='seuTwo'||k==='seuDivided'||k==='seuSix'||k==='seuWide')m.userData.seuPaint=k==='seuWalk'?-1:2;
   seasonal(m,'paving');mats.push(m)
  }
 }
 return mats
}

