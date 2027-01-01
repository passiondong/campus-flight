'use strict';
let paths=[],traffic=[],lamps=[],lampLights,trafficGroups=[],streetSeason=[],ticker=0;
// An overhanging lantern can be metres from its post. Keep the emitting
// point for night lights, and a separate origin at kerb height for traffic.
const lampFeet=[];
function outreachLamp(x,z,u,y,v,paired=false){
 lampFeet[lamps.length]={x,z,paired};
 lamps.push(u,y,v)
}
function segments(points){
 let out=[],length=0;
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[a,b]=points[i],l=Math.hypot(a-x,b-z);
  if(l<.1)continue;
  let c=(a-x)/l,s=(b-z)/l;
  out.push({x,z,l,c,s,t:length});length+=l
 }
 function at(d,o=0){
  let i=0,j=out.length;
  while(i+1<j){const mid=(i+j)>>1;if(out[mid].t<=d)i=mid;else j=mid}
  let v=out[i];
  return [v.x+(d-v.t)*v.c-o*v.s,v.z+(d-v.t)*v.s+o*v.c,-Math.atan2(v.s,v.c)]
 }
 return {out,length,at}
}
function mark(f,x,z,angle,t){
 const y=height(x,z);
 if(t==='street'){
  if(courtsClear(x,z)||DesignCourt.opening(x,z)||D.k==='ntu'&&WestHill.clear(x,z))return;
  f.post(x,y+3.17,z,.115,7.3,0x536468);
  f.post(x,y+.12,z,.185,1.17,0x445456);
  f.box(x,y+6.8,z,.8,.21,.66,0xffefbf,angle);
  lamps.push(x,y+6.6,z)
 }else if(t==='bus'){
  let c=Math.cos(angle),s=Math.sin(angle);
  f.box(x,y+3.2,z,7.4,.34,2.6,0x617b84,angle);
  f.box(x,y+1.44,z,6.7,2.65,.13,0x87b1b3,angle);
  for(let i of [-1,1])f.post(x+3.2*i*c,y+1.55,z-3.2*i*s,.13,3.25,iron);
  f.box(x+s*.46,y+.55,z+c*.46,4.27,.2,.62,stone,angle);
  f.box(x,y+2.8,z,5,.53,.35,0x3c6f7d,angle)
 }
}
function bridges(f){
 streetPlates=[];wayboard=null;
 paths=[];lampFeet.length=0;lamps=D.valley?ValleyLayout.fixtures.slice():[];traffic=[];trafficGroups=[];streetSeason=[];
 const lane=new Batch(),lightGrid=new Set(),foot=new Batch();
 function barSlope(p,q,y,v,w,h,col){
  let l=Math.hypot(q[0]-p[0],q[1]-p[1]);
  if(l<.1)return;
  let a=(q[1]-p[1])/l*w*.5,b=(p[0]-q[0])/l*w*.5;
  let [x,z]=p,[u,t]=q;
  let A=[x-a,y,z-b],B=[x+a,y,z+b],C=[u+a,v,t+b],E=[u-a,v,t-b];
  foot.quad(A,B,C,E,col);
  if(h>0){
   let lower=([x,y,z])=>[x,y-h,z];
   foot.quad(A,E,lower(E),lower(A),col);foot.quad(B,C,lower(C),lower(B),col);
   foot.quad(lower(A),lower(B),lower(C),lower(E),col)
  }
 }
 for(let [index,[mode,w,pts,flag,name,category]] of D.roads.entries()){
  if(NanyangCascade.has(pts))continue;
  const viaduct=D.valley?.decks[index];
  if(!['walk','road','fence','wall','hedge'].includes(mode))continue;
  const path=segments(pts),{length,at}=path;
  if(length<1)continue;
  if(Jiuqu.matches(name)){Jiuqu.build(f,foot,pts,path);continue}
  const road=mode==='road',walk=mode==='walk',fence=!road&&!walk;
  if(road&&length>3)paths.push(path);
  if(SeaDrive.has(pts)||BusinessSchool.cover(pts)||HonBuilding.cover(pts)||BizTwo.cover(pts)||ComputingTwo.cover(pts)||ShawHouse.cover(pts)||ArtsFour.cover(pts)||Tahir.cover(pts)||MedLibrary.cover(pts)||Frontier.cover(pts)||CollegeSouth.cover(pts)||CollegeNorth.cover(pts))continue;
  if(flag===1||walk&&flag===2||fence){
   const smallBridge=flag===1&&walk&&SEUStream.crossing(index);
   let count=Math.ceil(length/(smallBridge?2.67:6.5)),span=length/count;
   const over=flag===2,rail=flag===1,lake=road&&rail&&northLakeBridge(pts);
   if(road&&rail&&D.k==='seu'&&viaduct&&SEUBypass.deck(f,foot,index))continue;
   if(road&&rail&&SEUAvenues.structure(f,foot,index))continue;
   if(lake){Liangjiang.build(f,foot);continue}
   const raised=(d,x,z)=>height(x,z)+(over?3.3:viaduct?WirelessValley.lift(d,length,viaduct):rail?roadLift(d,length,lake):mode==='fence'?1.5:1.27);
   for(let i=0;i<count;i++){
    let d=i*span,n=d+span,p=at(d),q=at(n),y=raised(d,p[0],p[1]),v=raised(n,q[0],q[1]);
    if(walk&&(over||rail)&&KentLink.onDeck((p[0]+q[0])*.5,(p[1]+q[1])*.5))continue;
    // The library’s mapped internal divider and old overhead stair landing
    // are replaced by the passable foyer and the six rebuilt levels.
    if(D.k==='nus'&&(mode==='wall'||over)&&KentGallery.indoors((p[0]+q[0])*.5,(p[1]+q[1])*.5))continue;
    if(over&&D.k==='nus'&&p[0]>-262&&p[0]<-98&&p[1]>-728&&p[1]<-575&&CreatePlaza.inRoof(p[0],p[1]))continue;
    if(fence){
     if(mode==='fence'){
      f.post(p[0],y-.74,p[1],.07,1.59,iron);
      for(let j=0;j<3;j++)barSlope(p,q,y-j*.56,v-j*.56,.1,.09,iron)
     }else barSlope(p,q,y,v,mode==='hedge'?1.3:.48,1.57,mode==='hedge'?0x557840:stone)
    }else{
     if(viaduct&&i%5===0&&y-height(p[0],p[1])>3.2&&!motorRoad(p[0],p[1],pts,2.2)){
      const h=y-height(p[0],p[1]);f.post(p[0],y-h*.5-.09,p[1],1,h,0x888b87);f.box(p[0],y-.85,p[1],1.56,1.2,w*.74,0xb4b6ad,p[2])
     }
     barSlope(p,q,y,v,w+.46,over?.27:.5,over?0xb6c2c2:walk?0xc8bfa4:0x7b8185);
     for(let sign of [-1,1]){
      const u=at(d,w*.49*sign),t=at(n,w*.49*sign);
      if(over){
       if(!tropic||!motorRoad(u[0],u[1],null,.241))f.post(u[0],y-1.85,u[1],.106,3.7,0xd8d8ce)
      }else{
       if(smallBridge)SEUStream.rail(u,t,y,v);
       barSlope(u,t,y+1.15,v+1.15,.2,.18,pearl);barSlope(u,t,y+.45,v+.45,.16,.12,stone);
       const posts=smallBridge?1:3;
       for(let j=0;j<posts+(smallBridge&&i===count-1?1:0);j++)f.post(lerp(u[0],t[0],j/posts),lerp(y,v,j/posts)+.56,lerp(u[1],t[1],j/posts),.099,1.14,pearl)
      }
     }
    }
   }
  }
  if(road&&w>=4&&!flag&&length>22&&!SEUWays.road(pts)?.lotLane){
   const n=Math.max(1,Math.floor(length/34));
   // Move along this kerb, never across the street. At a tight bend,
   // checking only *other* streets misses a second arm of the same road.
   function position(t,side){
    const offset=(w*.5+(D.k==='seu'&&name==='南工路'?1.961:D.k==='seu'&&index===35?5.766:1.16))*side;
    if(!roadsideClear)return at(t,offset);
    for(const shift of [0,2.154,-2.154,4.366,-4.366,6.876,-6.876]){
     if(t+shift<2||t+shift>length-2)continue;
     let [x,z,a]=at(t+shift,offset);
     if(index===97)[x,z]=SEUWest.lamp(x,z);
     // The pull-in opens at the gap in the parked row on Yanhu.
     if(D.k==='seu'&&index===35&&Math.abs(x-1101.42)<11.307&&Math.abs(z+31.21)<4.97)
      [x,z,a]=at(t+shift+13.637,offset);
     if(roadsideClear([x,z],.328))return [x,z,a]
    }
   }
   for(let i=0;i<n;i++){
    const dist=(i+.48)*length/n,side=i%2?1:-1,pole=position(dist,side);
    if(!pole)continue;
    const [x,z,a]=pole;
    if(D.k==='seu'&&name==='中心楼前路'&&x>65&&x<127)continue;
    let key=Math.floor(x/17)+':'+Math.floor(z/17);
    if(ComputingOne.clear(x,z)||BizLecture.beside(x,z)||BusinessSchool.clear(x,z)||HonBuilding.clear(x,z)||BizTwo.clear(x,z)||ShawHouse.clear(x,z)||KentGuild.clear(x,z)||ArtsFour.clear(x,z)||MedLibrary.clear(x,z)||Tahir.clear(x,z)||Frontier.clear(x,z)||CollegeSouth.clear(x,z)||CollegeNorth.clear(x,z)||D.k==='nus'&&Math.abs(x+383.9)<12.7&&Math.abs(z+713.4)<9.88||(Math.max(Math.abs(x),Math.abs(z))>1200&&!(D.valley&&x>-570&&x<1020&&z<2090&&z>1000&&category!=='motorway_link'))||lightGrid.has(key)||motorRoad(x,z,pts,.53))continue;
    if(SEUAvenues.reserve(x,z)||SEURim.noLamp(x,z)||SEULoop.insideIsland(x,z,1.1)||SEULoop.reserve(x,z,.45)||Liangjiang.near(x,z,1.571)||SEUSouth.noLamp(x,z)||SEUWays.gateZone(x,z)||SEUWays.road(pts)?.gate||D.valley&&ValleyLayout.covered(x,z))continue;
    lightGrid.add(key);
    if(SEUWays.lamp(f,foot,x,z,a,name)){
     for(const dx of [2.723,-2.723,4.946,-4.946]){
      const u=x+Math.cos(a)*dx,v=z-Math.sin(a)*dx;
      if(roadsideClear&&!roadsideClear([u,v],.241))continue;
      if(!SEULoop.reserve(u,v,.58)&&!motorRoad(u,v,pts,.87)&&!SEUWays.gateZone(u,v))queueStreetSign(u,v,a,name);
      break
     }
     if(w>=6.5&&length>82){
      const opposite=position(dist,-side);
      if(!opposite)continue;
      const [A,B,azimuth]=opposite;
      const k=Math.floor(A/17)+':'+Math.floor(B/17);
      if(!SEUAvenues.reserve(A,B)&&!SEURim.noLamp(A,B)&&!SEULoop.insideIsland(A,B,1.1)&&!SEULoop.reserve(A,B,.45)&&!lightGrid.has(k)&&!motorRoad(A,B,pts,.53)&&!SEUWays.gateZone(A,B)&&!D.b.some(b=>Math.abs(b.x-A)<128&&Math.abs(b.z-B)<128&&inside(A,B,b.p))){
       SEUWays.lamp(f,foot,A,B,azimuth,name);lightGrid.add(k)
      }
     }
    }else{
     if(D.k==='ntu'&&(index===1733||index===1734))continue;
     if(!SEUAvenues.lamp(f,foot,x,z,a,i%2?1:-1,pts))mark(f,x,z,a,'street');
     queueStreetSign(x,z,a,name)
    }
   }
  }
 }
 for(let [j,[t,x,z,name]] of D.markers.entries()){
  if(t!=='bus'&&t!=='cross'||SEULoop.station(D.markers[j]))continue;
  if(D.k==='nus'&&j===208&&t==='cross')continue;
  let best=24,angle=0,ox=0,oz=0;
  for(let path of paths)for(let p of path.out){
   let u=clamp((x-p.x)*p.c+(z-p.z)*p.s,0,p.l),dx=p.x+u*p.c-x,dz=p.z+u*p.s-z,d=Math.hypot(dx,dz);
   if(d<best){best=d;angle=-Math.atan2(p.s,p.c);ox=dx;oz=dz}
  }
  if(t==='bus'){
   if(D.k==='nus'&&(j===80||j===85||j===31))continue;
   // AS8 includes a continuous glass shelter on the mapped CLB stop.
   if(D.k==='nus'&&Math.abs(x+366.7)<.14&&Math.abs(z-190.7)<.14)continue;
   if(D.k==='nus'&&Math.abs(x+54.4)<.2&&Math.abs(z-340.6)<.2){x+=2.45;z-=1.12}
   if(D.k==='seu'&&SEUAvenues.platform(f,D.markers[j]))continue;
   const canopy=D.b[D.busShelters?.[j]];
   if(canopy){
    const edge=outlineAzimuth(canopy),sides=edge?.l>4.6;
    if(sides)angle=-edge.a;
    let X=canopy.x,Z=canopy.z;
    if(!inside(X,Z,canopy.p)||Math.hypot(x-X,z-Z)>4){X=x;Z=z}
    const c=Math.cos(angle),s=Math.sin(angle),y=height(X,Z),face=Math.sign(ox*s+oz*c)||1;
    const top=Math.max(y+2.54,Math.min(y+2.96,canopy.y-.647));
    f.box(X,top,Z,5,.53,.35,0x24527a,angle);
    for(let side of [-1,1]){
     const u=X+side*2.15*c,v=Z-side*2.15*s,h=height(u,v);
     f.post(u,(h+canopy.y)*.5-.14,v,.091,canopy.y-h+.22,0x768989);
     f.box(u,h+.48,v,.186,1.36,.186,0x526b74,angle)
    }
    const mx=X+s*face*.27,mz=Z+c*face*.27;
    for(let step of [0,1,2])f.box(mx+s*face*.166*(step-1),y+.49,mz+c*face*.166*(step-1),3.85,.095,.146,step===1?0xac8053:0xa77345,angle);
    for(let i of [-1,0,1])f.box(mx+1.57*i*c,y+.17,mz-1.57*i*s,.17,.55,.46,0x52656d,angle);
    queueStreetSign(X,Z,angle,name,true,top)
   }else{
    mark(f,x,z,angle,t);queueStreetSign(x,z,angle,name,true)
   }
  }
  else if(best<4&&!Curbside.crossings.has(j)){
   for(let j=-2;j<=2;j++){
    let a=x+ox+j*.88*Math.cos(angle),b=z+oz-j*.88*Math.sin(angle);
    f.box(a,height(a,b)+.07,b,.44,.05,4.6,0xe5e4d7,angle)
   }
  }
 }
 for(let [kind,p,s,rect,n,area] of D.areas){
  if(kind!=='pitch'||!rect.length||area<110)continue;
  let [[x,z],[a,b],[u,v]]=rect,w=Math.hypot(x-a,z-b),d=Math.hypot(a-u,b-v),r=Math.atan2(b-z,a-x);
  if(d>w){[w,d]=[d,w];r+=PI/2}
  let X=(x+u)*.5,Z=(z+v)*.5,pt=(j,k)=>[X+Math.cos(r)*j-Math.sin(r)*k,Z+Math.sin(r)*j+Math.cos(r)*k];
  if(D.k==='seu'&&Math.hypot(X-828.7,Z-358.6)<12)continue;
  if(s==='soccer'&&w>50){
   for(let sign of [-1,1]){
    let o=pt(sign*w*.465,0),y=height(...o);
    for(let e of [-1,1]){let [x,z]=pt(sign*w*.465,e*3.66);f.post(x,y+1.2,z,.095,2.5,pearl)}
    f.box(o[0],y+2.48,o[1],.14,.14,7.45,pearl,-r)
   }
  }
 }
 if(D.k==='seu'){SEULoop.furniture(f);SEUWays.build(f)}
 Curbside.fixtures(f,foot);
 paintStreetNames(f);equipCourts(f);
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 foot.build(mat);
 cars()
}
function completeLighting(){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(lamps,3));
 let c=canvas(64),gradient=c.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'#fff');gradient.addColorStop(.082,'#fffce2ed');gradient.addColorStop(.151,'#ffe9b0a2');gradient.addColorStop(.292,'#ffce6b3b');gradient.addColorStop(.52,'#ffbd6517');gradient.addColorStop(1,'#ffac4200');c.fillStyle=gradient;c.fillRect(0,0,64,64);
 lampLights=new T.Points(g,new T.PointsMaterial({map:texture(c),color:0xfff1cf,size:6.24,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));world.add(lampLights);
 lampMap()
}


