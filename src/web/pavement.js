'use strict';
// Spatial index of motor roads. On intersecting streets trim both kerbs and markings.
let streetGrid=new Map();
function indexStreets(){
 streetGrid.clear();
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
function roadSurface(){
 const builders={},mats=[];
 function mk(key){
  if(!builders[key])builders[key]=new Batch();
  return builders[key]
 }
 function streetTexture(mode){
  if(mode==='granite')return HeritageTrail.granite();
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
  const g=mk(material);
  let dist=0;
  function strip(kit,A,B,C,E,len){
   let col=0xffffff;
   let v=material==='lane'?9:material==='path'?5:6;
   let t=dist/v,l=t+len/v;
   kit.tri(A,B,C,col,[0,t,1,t,1,l]);
   kit.tri(A,C,E,col,[0,t,1,l,0,l])
  }
  function at(p,m,h){
   let x=p.x+p.nx*m,z=p.z+p.nz*m;return [x,height(x,z)+h,z]
  }
  for(let i=1;i<pts.length;i++){
   let a=pts[i-1],b=pts[i],len=Math.hypot(a.x-b.x,a.z-b.z);
   if(len<.05)continue;
   if(material==='sidewalk'){
    const blocked=t=>{
     const m=(from+to)*.5;
     return motorRoad(lerp(a.x+a.nx*m,b.x+b.nx*m,t),lerp(a.z+a.nz*m,b.z+b.nz*m,t),ps,.64)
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
     if(l)a=p;else b=p;
     len*=l?1-t:t
    }
   }
   let A=at(a,from,offset),B=at(a,to,offset),C=at(b,to,offset),E=at(b,from,offset);
   const junction=material==='lane'&&motorRoad((a.x+b.x)*.5,(a.z+b.z)*.5,ps,1.38);
   strip(junction?mk('asphalt'):g,A,B,C,E,len);
   if(material==='granite'){
    for(let [l,r]of [[A,E],[B,C]]){
     mk('curb').quad(l,r,[r[0],r[1]-.269,r[2]],[l[0],l[1]-.269,l[2]],0x918f88)
    }
   }
   if(material==='sidewalk'){
    let curb=mk('curb'),L=from<0?B:A,R=from<0?C:E;
    curb.quad(L,R,[R[0],R[1]-.15,R[2]],[L[0],L[1]-.15,L[2]],0x9a9486)
   }
   dist+=len
  }
 }
 for(let [mode,w,ps,flag,name,category] of D.roads){
  if(SeaDrive.has(ps)||BusinessSchool.cover(ps)||HonBuilding.cover(ps)||BizTwo.cover(ps)||ComputingTwo.cover(ps)||ShawHouse.cover(ps)||ArtsFour.cover(ps)||MedLibrary.cover(ps)||Tahir.cover(ps)||Frontier.cover(ps)||CollegeSouth.cover(ps)||CollegeNorth.cover(ps)||BusinessSchool.forecourt(ps)||(D.k==='xdu'&&ps===D.roads[267]?.[2])||JlhSouth.forecourt(ps)||NanyangLake.has(ps)||!['road','walk'].includes(mode)||flag===1||ps.length<2)continue;
  let path=segments(ps);
  if(!path.out.length||path.length<3&&!HeritageTrail.onPath(ps))continue;
  let street=mode==='road';
  if(!street&&path.length<7&&!HeritageTrail.onPath(ps)||Math.min(...ps.map(([x,z])=>Math.max(Math.abs(x),Math.abs(z))))>D.r-80)continue;
  let pts=[];
  for(let j=0;j<path.out.length;j++){
   let edge=path.out[j],n=Math.max(1,Math.ceil(edge.l/(HeritageTrail.onPath(ps)?1.31:5)));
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
  const half=w/2;
  if(street){
   if(w>=6.5){
    for(let side of [-1,1]){
     const inside=side*half,outside=side*(half+1.38);
     offsetShape(pts,ps,Math.min(inside,outside),Math.max(inside,outside),.135,'sidewalk')
    }
   }
   offsetShape(pts,ps,-half,half,.057,eastClear(...ps[0])&&eastClear(...ps.at(-1))?'path':w>=6.5&&path.length>20?'lane':'asphalt')
  }else offsetShape(pts,ps,-half,half,HeritageTrail.onPath(ps)?.162:.026,HeritageTrail.onPath(ps)?'granite':'path')
 }
 for(let k in builders){
  const tex=k==='curb'?null:streetTexture(k);
  let m=new T.MeshStandardMaterial({map:tex,vertexColors:true,side:T.DoubleSide,metalness:0,roughness:.83,envMapIntensity:.36,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:k==='path'?-1:-2});
  let o=builders[k].build(m,false,false);
  if(o){
   partition(o,520,k==='curb'?485:k==='path'?570:780);
   o.userData.surface=k;
   m.userData.surface=k;
   seasonal(m,'paving');mats.push(m)
  }
 }
 return mats
}

