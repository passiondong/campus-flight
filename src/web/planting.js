'use strict';
// Sample along paths and shorelines in local coordinates. Narrow paths and the main vista stay clear.
function gardenBeds(){
 const park=D.areas.find(a=>a[4]==='Yunnan Garden');
 if(!park)return;
 const water=D.areas.filter(a=>a[0]==='water'&&a[1][0].some(([x,z])=>x>60&&x<400&&z>190&&z<790));
 const structures=D.b.filter(b=>b.x>40&&b.x<399&&b.z>180&&b.z<790);
 const tracks=D.roads.filter(a=>a[2].some(([x,z])=>x>58&&x<409&&z>165&&z<809)).filter(a=>['walk','road'].includes(a[0]));
 const line=[];
 for(let [,w,ps] of tracks)for(let i=1;i<ps.length;i++){
  const [x,z]=ps[i-1],[a,c]=ps[i],u=a-x,v=c-z,l2=u*u+v*v;
  if(l2>.01)line.push([x,z,u,v,l2,w/2,Math.min(a,x)-w-4,Math.min(c,z)-w-4,Math.max(a,x)+w+4,Math.max(c,z)+w+4])
 }
 // The same footpaths are tested for every little clump in Yunnan Garden.
 // Index their existing padded bounds; the exact segment and bank rules
 // below still decide placement. Preserve ordering and the seeded sequence.
 const lanes=new Map(),key=(x,z)=>Math.floor(x/20)*65536+Math.floor(z/20);
 for(const edge of line){
  for(let i=Math.floor(edge[6]/20);i<=Math.floor(edge[8]/20);i++)
   for(let j=Math.floor(edge[7]/20);j<=Math.floor(edge[9]/20);j++){
    const k=i*65536+j;
    if(!lanes.has(k))lanes.set(k,[]);
    lanes.get(k).push(edge)
   }
 }
 const empty=[];
 const bounded=rings=>{
  let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity;
  for(const [x,z] of rings[0]){
   minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
  }
  return (x,z)=>x>=minX&&x<=maxX&&z>=minZ&&z<=maxZ&&inside(x,z,rings)
 };
 const halls=structures.map(b=>bounded(b.p)),pools=water.map(a=>bounded(a[1]));
 function clear(x,z,size,bank=false){
  if(Nantah.clear(x,z)||!inside(x,z,park[1]))return false;
  if(Math.hypot(x-229.25,z-662.36)<9||Math.hypot(x-174,z-594)<6.1)return false;
  for(let [a,b,u,v,ll,w,x0,z0,x1,z1] of lanes.get(key(x,z))||empty){
   if(x<x0||z<z0||x>x1||z>z1)continue;
   let t=clamp(((x-a)*u+(z-b)*v)/ll,0,1);
   if((x-a-t*u)**2+(z-b-t*v)**2<(size+w)**2)return false
  }
  if(!bank)for(const pool of pools)if(pool(x,z))return false;
  for(const hall of halls)if(hall(x,z))return false;
  return true
 }
 const shrubs=[];
 const color=()=>pick([0x508238,0x79a43e,0x90ac4b,0x6e9133,0x48773a,0x67863d]);
 let saved=seed;seed=82145;
 for(let z=216;z<773;z+=8.9)for(let x=72;x<390;x+=8.9){
  let u=x+rand()*7,v=z+rand()*7;
  const axisWidth=Math.abs((u-174)*.774-(v-594)*.633);
  if(axisWidth<10||rand()<.35||!clear(u,v,1.5))continue;
  planted.push([u,v,67+rand()*66,rand()<.17?2:1])
 }
 for(let [,w,p] of tracks){
  const a=segments(p),d=rand(),col=color();
  if(d<.22)continue;
  for(let side of [-1,1]){
   for(let t=1.6;t<a.length;t+=1.21){
    let [x,z]=a.at(t,(w*.5+1.41)*side);
    if(!clear(x,z,.86))continue;
    shrubs.push([x,height(x,z)+.39,z,.93,.55+rand()*.41,.88,col,rand()*tau]);
    if(d<.48&&rand()<.53)shrubs.push([x,height(x,z)+.89,z,.58,.35,.64,pick([0xd26955,0xf0b560,0xe29b8d]),rand()*tau])
   }
  }
 }
 for(let [,rings] of water)for(let ring of rings){
  const a=segments([...ring,ring[0]]);
  for(let t=1;t<a.length;t+=1.04){
   const [x,z]=a.at(t);
   if(!clear(x,z,1,true)||rand()<.37)continue;
   let rock=rand()<.26;
   shrubs.push([x,height(x,z)+.23,z,.64+rand()*.32,(rock?.41:.68)*(.6+rand()),.82,rock?pick([0x8d8c7f,0x756f69,0xafa393]):color(),rand()*tau])
  }
 }
 const beds=shrubs.filter(([x,y,z])=>!pavilionClear(x,z,.52));
 const isRock=a=>[0x8d8c7f,0x756f69,0xafa393].includes(a[6]);
 const rocks=beds.filter(isRock);
 if(rocks.length)tileRows(rocks,new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),{max:317,cast:false});
 Understory.row(beds.filter(a=>!isRock(a)));
 seed=saved
}

