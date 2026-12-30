'use strict';
// Spatial hash for pedestrian contact with water edges, raised paths and tree trunks.
let surfaceCells=new Map();
const cellAt=(x,z)=>Math.floor(x/30)*1024+Math.floor(z/30);
function indexSurfaces(){
 surfaceCells=new Map();
 const cell=(i,j)=>{
  const id=i*1024+j;
  if(!surfaceCells.has(id))surfaceCells.set(id,{water:[],wood:[],paths:[],shelters:[]});
  return surfaceCells.get(id)
 };
 const place=(x,z,u,v,kind,item)=>{
  for(let i=Math.floor(x/30);i<=Math.floor(u/30);i++)
   for(let j=Math.floor(z/30);j<=Math.floor(v/30);j++){
    const list=cell(i,j)[kind];
    // Several consecutive boxes may cover the same bend of a stream.
    if(kind!=='water'||list[list.length-1]!==item)list.push(item)
   }
 };
 for(let [type,poly] of D.areas){
  if(type!=='water'&&type!=='pool')continue;
  if(D.k==='seu'&&SEURim.bounds(poly,(...r)=>place(...r,'water',poly)))continue;
  const xs=poly[0].map(v=>v[0]),zs=poly[0].map(v=>v[1]);
  place(Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs),'water',poly)
 }
 for(let b of D.b){
  if(b.k!=='cover')continue;
  const xs=b.p[0].map(a=>a[0]),zs=b.p[0].map(a=>a[1]);
  place(Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs),'shelters',b)
 }
 for(let [index,[type,w,p,flag]] of D.roads.entries()){
  if(type!=='road'&&type!=='walk'||NanyangCascade.has(p)||NanyangLake.has(p)||Jiuqu.matches(D.roads[index][4]))continue;
  if(SeaDrive.has(p)||BusinessSchool.cover(p)||HonBuilding.cover(p)||BizTwo.cover(p)||ComputingTwo.cover(p)||ShawHouse.cover(p)||ArtsFour.cover(p)||MedLibrary.cover(p)||Tahir.cover(p)||Frontier.cover(p)||CollegeSouth.cover(p)||CollegeNorth.cover(p))continue;
  if(flag&&D.k==='nus'&&KentLink.onDeck((p[0][0]+p.at(-1)[0])*.5,(p[0][1]+p.at(-1)[1])*.5))continue;
  const path=segments(p),r=Math.max(.76,w*.5);
  for(let segment of path.out){
   let {x,z,l,c,s}=segment,u=x+c*l,v=z+s*l;
   place(Math.min(x,u)-r,Math.min(z,v)-r,Math.max(x,u)+r,Math.max(z,v)+r,'paths',
    {...segment,r,viaduct:D.valley?.decks[index],sheltered:flag===2,raised:flag===1,lake:flag===1&&northLakeBridge(p),length:path.length,lift:type==='road'?.057:HeritageTrail.onPath(p)?.162:.026})
  }
 }
 const plant=([x,z,size,deck,,,,high])=>{
  const r=.23+.0022*size,base=deck??height(x,z);
  place(x-r,z-r,x+r,z+r,'wood',[x,z,r*r,base,base+(high??size*(tropic?.121:.108))])
 };
 visibleTrees.forEach(plant)
}
function pedestrianY(x,z,checkTree=true,eye=Infinity){
 const ground=footingAt(x,z,EngineSection.ground(x,z,eye),eye);
 const grid=surfaceCells.get(cellAt(x,z)),h=window.RotorFlight?.zone?.deck(x,z,ground)??ground;
 if(AdmCourt.wet(x,z,h))return null;
 if(!grid)return WalkPaving.above(x,z,h);
 if(checkTree)for(let [u,v,r,lo,hi] of grid.wood)if(h+1.88>lo&&h<hi&&(u-x)**2+(v-z)**2<r)return null;
 const grade=Liangjiang.grade(x,z,true)??SEUAvenues.grade(x,z,true);
 if(grade!==null)return WalkPaving.above(x,z,Math.max(h,grade));
 let maxRise=-1;
 for(let a of grid.paths){
  if(a.viaduct)continue;
  let dx=x-a.x,dz=z-a.z,t=clamp(dx*a.c+dz*a.s,0,a.l);
  if((dx-t*a.c)**2+(dz-t*a.s)**2>a.r*a.r)continue;
  const add=a.raised?roadLift(a.t+t,a.length,a.lake):a.lift;
  maxRise=Math.max(maxRise,add)
 }
 if(D.k==='xdu'&&(x-308.72)**2+(z-376.26)**2<30.37*30.37&&h-ground<.2&&h<height(x,z)+.176)return Math.max(h,height(x,z)+.14);
 // Crescent Bay has a stepped approach on the land side. Do not add
 // the crown of a bridge to the top of a step at the overlap.
 if(maxRise>.1&&D.k==='seu'&&WenzhengCourt.bridge(x,z))return Math.max(h,height(x,z)+maxRise);
 // The paths below the two timber overlooks sit on terrain.
 if(D.k==='nwpu'&&z>240&&z<554&&x< -65&&x> -265&&h>height(x,z)+.022)return WalkPaving.above(x,z,h);
 if(maxRise>=0)return WalkPaving.above(x,z,h+maxRise);
 if(grid.water.some(p=>inside(x,z,p))&&h<height(x,z)+.16)return null;
 return WalkPaving.above(x,z,h)
}
function validLanding(x,z,eye=Infinity){
 if(Math.max(Math.abs(x),Math.abs(z))>=D.r-60.01)return false;
 const h=pedestrianY(x,z,true,eye);
 return h!==null&&solidHeight(x,z,h+1.78)-h<.46
}

