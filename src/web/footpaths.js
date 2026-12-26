'use strict';
// Ambient people follow a pair of narrow tracks on mapped pedestrian paths.
// Trim the tracks at driveways, obstacles, water edges, abrupt grades and stairways.
let trails=[],residents=[],ambientTime=0,activity=true;
function canOpenUmbrella(x,y,z){
 if(solidHeight(x,z)>y+1)return false;
 const grid=surfaceCells.get(cellAt(x,z));
 if(!grid)return true;
 for(let a of grid.paths){
  if(!a.sheltered)continue;
  const u=x-a.x,v=z-a.z,d=clamp(a.c*u+a.s*v,0,a.l);
  if((u-a.c*d)**2+(v-a.s*d)**2<(a.r+.26)**2)return false
 }
 return !grid.shelters?.some(b=>inside(x,z,b.p))
}
function clearTrack(route){
 // Secondary pass at much smaller intervals for narrow columns and rails.
 for(let d=0;d<route.total;d+=.175){
  const [x,z]=route.point(d);
  if(!partsIndex.has(partCell(x,z))&&!nearby(x,z).length)continue;
  let y=height(x,z);
  if(solidHeight(x,z,y+1.84)>y+.19)return false
 }
 return true
}
function trailClear(x,z){
 // Wenzheng's flower beds are decorative, too low to count as walls.
 // Respect their stone edges when seeding walks and placing local groups.
 if(D.k==='seu'&&Math.abs(x+135)<26&&z>6&&z<45){
  const u=Math.abs(.9979527*(x+142)-.0639563*(z+77)),v=.0639563*(x+142)+.9979527*(z+77);
  if((Math.abs(u-9.42)<3.89||Math.abs(u-19.16)<3.89)&&
     (Math.abs(v-88.12)<2.894||Math.abs(v-101.45)<3.46||Math.abs(v-114.67)<3.46))return false
 }
 if(motorRoad(x,z,null,.42))return false;
 const ground=height(x,z),h=pedestrianY(x,z,true,ground+1.72);
 if(h===null||Math.abs(h-ground)>.31||solidHeight(x,z,h+1.84)>h+.17)return false;
 const grid=surfaceCells.get(cellAt(x,z));
 if(grid?.wood.some(([u,v])=>(x-u)**2+(z-v)**2<.48))return false;
 if(grid?.water.some(poly=>inside(x,z,poly)))return false;
 return true
}
function walkTrack(points,offset){
 // Build a stadium-like route with semicircular turns only on clear ground.
 let result=[];
 function round(x,z,a){
  for(let i=1;i<8;i++){
   const r=offset,u=PI*i/8;
   result.push([x+r*Math.sin(u-a),z+r*Math.cos(u-a)])
  }
 }
 for(let j=0;j<points.length;j++){
  const [x,z,a]=points[j];
  result.push([x-offset*Math.sin(a),z+offset*Math.cos(a)])
 }
 round(...points.at(-1));
 for(let j=points.length-1;j>=0;j--){
  const [x,z,a]=points[j];result.push([x+offset*Math.sin(a),z-offset*Math.cos(a)])
 }
 round(points[0][0],points[0][1],points[0][2]+PI);
 result.push(result[0]);
 return loopSampler(result)
}
function footPaths(){
 const saved=seed;seed=774249;
 trails=[];residents=[];ambientTime=0;
 let unsorted=[];
 for(let [type,width,pts,lift,name,sub] of D.roads){
  if(type!=='walk'||lift===1||sub==='steps'||pts.length<2)continue;
  const e=segments(pts);if(e.length<17)continue;
  const [x,z]=e.at(e.length/2);
  if(!D.border.some(a=>inside(x,z,a)))continue;
  const priority=Math.min(...school.poi.map(([n,u,v])=>Math.hypot(x-u,z-v)));
  unsorted.push({e,width,sub,order:priority*.7+rand()*222-(sub==='cycleway'?118:0)})
 }
 unsorted.sort((a,b)=>a.order-b.order);
 for(let {e,width,sub} of unsorted){
  let run=[],grade=0,spacing=clamp(width*.219,.39,.63);
  const source=segments(e.out.map(o=>[o.x,o.z]).concat([e.at(e.length).slice(0,2)]));
  function commit(){
   if(run.length>=18){
    let pts=run.slice(2,-2);
    const [x,z]=pts[Math.floor(pts.length/2)];
    if(trails.some(t=>Math.hypot(t.x-x,t.z-z)<6.8))return;
    let route=walkTrack(pts,spacing),total=route.total;
    if(total<24||!clearTrack(route))return;
    const room=Math.ceil(total/(tropic?83:60));
    const number=clamp(room+(rand()<.24?1:0),1,11),phase=rand();
    const cycling=(sub==='cycleway'||(width>=2.45&&!tropic&&rand()<.091))&&grade<.082&&total>106;
    let velocity=cycling?3.69+rand()*1.41:1.12+rand()*.45;
    trails.push({route,x,z,number,grade,width,sub});
    for(let i=0;i<number;i++){
     const height=.926+rand()*.123,accent=pick([0x42739e,0xecece4,0xce8c58,0xd76257,0x36585f,0x76abab,0xffefce,0xdfb74e,0x4e6579,0x575357,0x94b582,0xdcd2c5,0x4a5170,0xb69089]);
     residents.push({route,offset:total*((phase+(i+rand()*.35)/number)%1),pace:velocity,s:height,bike:cycling,accent,
      skin:pick([0xffdbbb,0xf0b990,0xcd9973,0xe0a67d,0xf4c2a0,0xf6c6a8,0xe0ae86,0xf4c59d]),
      bag:pick([0x2a3a4a,0x604747,0x627574,0x35554b,0xab785a,0x798088,0x38343a,0,0]),
      trousers:pick([0x33394a,0x2c3540,0x76736e,0x545c62,0x626d7e,0x596e81,0x382e2a]),
      shoe:pick([0xffffff,0xeee7dc,0xbbc1c1,0x544b45]),cap:rand(),hair:rand()>.64,step:rand()*tau})
    }
   }
  }
  for(let d=1.6;d<source.length-1.4;d+=1.17){
   const [x,z]=source.at(d),[u,v]=source.at(d-1.11),[X,Z]=source.at(d+1.11);
   const a=Math.atan2(Z-v,X-u),dx=-Math.sin(a)*(spacing+.11),dz=Math.cos(a)*(spacing+.11);
   let g=Math.abs(height(X,Z)-height(u,v))*.45;
   let good=g<.167&&Math.hypot(X-u,Z-v)>2&&trailClear(x,z)&&trailClear(x+dx,z+dz)&&trailClear(x-dx,z-dz);
   if(good){run.push([x,z,a]);grade=Math.max(grade,g)}
   if(!good||run.length===185){commit();run=[];grade=0}
  }
  commit();
  if(residents.length>=426)break
 }
 if(typeof Promenade!=='undefined')Promenade.routes();
 seed=saved
}
