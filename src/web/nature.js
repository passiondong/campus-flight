'use strict';
function clusterGeometry(parts){
 const pos=[],rgb=[],g=new T.IcosahedronGeometry(1,0),v=new V(),color=new T.Color();
 for(const [x,y,z,w,h,d,tint] of parts){
  let p=g.attributes.position;
  for(let j=0;j<p.count;j++){
   v.fromBufferAttribute(p,j);
   pos.push(x+v.x*w,y+v.y*h,z+v.z*d);
   const c=tint*(.85+v.y*.22);
   rgb.push(c,c,c)
  }
 }
 g.dispose();
 const out=new T.BufferGeometry();
 out.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 out.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 out.computeVertexNormals();return out
}
function branches(){
 let p=[];
 function fork(a,b,w){
  const r=new V().subVectors(b,a).normalize(),t=new V().crossVectors(r,new V(0,0,1)).normalize().multiplyScalar(w);
  for(let j=0;j<3;j++){
   let pa=a.clone().add(t),pb=b.clone().addScaledVector(t,.48);t.applyAxisAngle(r,tau/3);
   let pc=a.clone().add(t),pd=b.clone().addScaledVector(t,.48);p.push(...pa.toArray(),...pb.toArray(),...pc.toArray(),...pc.toArray(),...pb.toArray(),...pd.toArray())
  }
 }
 for(let j=0;j<6;j++){
  let a=j*2.4,y=.1+j*.08;
  let end=new V(Math.sin(a)*(.62-j*.056),.82+j*.073,Math.cos(a)*(.62-j*.056));
  fork(new V(0,y,0),end,.033);
  let mid=new V(0,y,0).lerp(end,.68);
  for(let k of [-1,1])fork(mid,mid.clone().add(new V(.32*Math.sin(a+k*1.29),.32,.32*Math.cos(a+k*1.29))),.017)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g
}
function evergreen(){
 let p=[],colors=[];
 function tri(a,b,c,t){
  p.push(...a,...b,...c);
  for(let k of [t,t,t+.15])colors.push(k,k,k)
 }
 for(let j=0;j<3;j++){
  let h=-.61+j*.36,r=1.02-j*.19;
  const at=i=>[Math.sin(.33*j+tau*i/8)*r,h-(i%2)*.056,Math.cos(.33*j+tau*i/8)*r];
  for(let i=0;i<8;i++){
   tri(at(i),at(i+1),[0,h+.81-j*.065,0],.7+j*.16);
   tri(at(i+1),at(i),[0,h+.12,0],.5)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
}
// Use the same exclusions for baked contact shadows and for live trees.
// Some manually planted specimens are intentionally inside these sites.
function seuReplanted(x,z){
 // At the CENI west return a SuYuan verge planting fell on the footpath.
 return D.k==='seu'&&(GardenHalls.portal(x,z)||ValleyLayout.courtWalk(x,z)||SEUEastBank.clear(x,z)||WenzhengCourt.trees(x,z)||SEUSouthRoad.clear(x,z)||(Math.abs(x+283.156)<1.978&&z>1828.183&&z<1835.814)||
  FutureLab.clear(x,z)||MeiSite.clear(x,z)||SuqianGarden.clear(x,z)||NetworkCentre.clear(x,z)||Youju.clear(x,z)||LakePark.clear(x,z)||EastLake.clear(x,z)||Yougu.clear(x,z))
}
function woodland(){
 const decid=[],ever=[],trunks=[],twigs=[],palms=[],rows={};
 const custom=D.k==='seu'||D.k==='nus';foliage=null;
 function add(x,z,size,form=0,deck,sited=false,speciesName){
  if(deck==null&&XidianLibrary.open(x,z)||Changan.onPlaza(x,z)||Nantah.clear(x,z)||TownGreen.clear(x,z)||sdeOutside(x,z)||DesignCourt.opening(x,z)||SlopeGarden.clear(x,z)||deck==null&&(KentGallery.open(x,z)||ArtsForum.clear(x,z)||DeckHouse.clear(x,z)||ComputingOne.clear(x,z)||BizLecture.beside(x,z)||BusinessSchool.clear(x,z)||HonBuilding.clear(x,z)||BizTwo.clear(x,z)||ShawHouse.clear(x,z)||KentGuild.clear(x,z)||ArtsFour.clear(x,z)||MedLibrary.clear(x,z)||Tahir.clear(x,z)||Frontier.clear(x,z)||CollegeSouth.clear(x,z)||CollegeNorth.clear(x,z)||SeaTerrace.clear(x,z)||WestHill.clear(x,z)||LifeSciences.clear(x,z)||EngineeringEA.clear(x,z)||E4Block.clear(x,z)||TechnoEdge.clear(x,z)||E7Lab.clear(x,z)||hallAxisClear(x,z)||sportsWalkClear(x,z)||cultureClear(x,z)))return;
    if(D.k==='ntu'&&deck==null&&(AdmCourt.clear(x,z)||inSpineCourt(x,z)||auditoriumPlaza(x,z)||waveForecourt(x,z)))return;
  if(classWalk(x,z)||onPlayingArea(x,z)||lakeApron(x,z)||crescentView(x,z)||workshopApron(x,z)||courtsClear(x,z))return;
  if(form!==3&&eastClear(x,z)||CourtPark.plumClear(x,z,3.6))return;
  if(D.k==='xdu'&&Math.abs(x-136)<110&&z<-41&&z>-283){
   let u=(x-136.2)*.887+(z+169.8)*.463,v=(z+169.8)*.887-(x-136.2)*.463;
   if(form!==4&&Math.abs(u)<52&&v>-49&&v<0)return;
   if(Math.abs(u)<16.25&&v>=0&&v<76)return
  }
  if(D.k==='ntu'&&pavilionClear(x,z,3.3))return;
  if(D.k==='seu'&&x>479&&x<543&&Math.abs(z+100.5+.04*(x-507))<8.73)return;
  if(D.k==='seu'&&Math.abs(x-664.8)<53&&Math.abs(z+131.2+.04*(x-664.8))<25.7)return;
  if(D.k==='seu'&&deck==null&&x< -375&&z>717){
   const p=SEURim.bankTree(x,z);
   if(p)[x,z]=p
  }
  if(!sited&&SEUAvenues.setback(x,z)||SEUMetro.clear(x,z)||SEURim.contains(x,z)||SEUWest.path(x,z)||SEULoop.setback(x,z)||SEULoop.insideIsland(x,z,1.23)||SEULoop.reserve(x,z,1.236)||Deyue.open(x,z)||Liangjiang.near(x,z,.571)||SEUFields.interior(x,z)||!sited&&SEUWays.gateZone(x,z)||SEUWays.clearLawn(x,z))return;
  for(let [u,v,a,l,d] of athletics){
   let t=(x-u)*Math.cos(a)+(z-v)*Math.sin(a),r=(z-v)*Math.cos(a)-(x-u)*Math.sin(a);
   if(Math.hypot(Math.max(0,Math.abs(t)-(l-d)/2),r)<d/2+4.5)return
  }
  if(!sited&&(CollegeWings.closeCourt(x,z)||SEUEntries.clear(x,z)||Nangong.clear(x,z)))return;
  if(!sited&&D.k==='seu'&&Math.abs(x+99)<49&&Math.abs(z-659)<23)return;
  if(D.k==='seu'&&z>393&&z<624&&Math.abs(x+105)<89){
   let u=Math.abs(.9980786*(x+99.1)-.06196*(z-659.9)),v=.06196*(x+99.1)+.9980786*(z-659.9);
   if(u>28&&u<80&&v< -73&&v> -219){
    size=Math.min(size,(u>58?52:39)+Math.abs(.093*v%7.41));form=1
   }
  }
  if(D.k==='seu'&&z>1669&&z<1923)size=ValleyLayout.courtHeight(x,z,size);
  // Crown dimensions are also shared with the local vehicle reflection.
  let s=size/100,y=deck??height(x,z),h=s*(tropic?11:9.2),w=s*(3.45+rand()*1.4);
  let color=pick(tropic?[0x2e7147,0x377043,0x49844a,0x659744,0x458142,0x54893c]:[0x729a42,0x93af4e,0x528844,0x468149,0x91af46,0x639f57]);
  let pine=!tropic&&rand()<.23&&form!==1&&(form!==4||!LakePark.clear(x,z)),palm=tropic&&(form===2||rand()<.075);
  let angle=rand()*tau;
  if(form===4?(FutureLab.clear(x,z)||MeiSite.clear(x,z)||SuqianGarden.clear(x,z)):seuReplanted(x,z)||openLanding(x,z))return;
  if(roadsideClear&&!roadsideClear([x,z],.32+.0022*size))return;
  if(speciesName||custom&&!palm&&!pine){
   Planting.add(rows,x,y,z,deck,form,size,h,w,angle,speciesName);
   return
  }
  visibleTrees.push([x,z,size,deck,pine?1:palm?2:0,w]);
  if(palm){
   palms.push([x,y+h*.97,z,w,h*.32,w,pick([0x5f953f,0x4d8b45,0x44823f]),angle]);
   trunks.push([x,y+h*.49,z,.22*s,h*.99,.22*s,0x887559,0]);return
  }
  if(pine)ever.push([x,y+h*.65,z,w*.837,h*.7,w*.837,0x467e58,angle]);
  else{
   decid.push([x,y+h*.73,z,w,h*.39,w,color,angle]);
   twigs.push([x,y+h*.36,z,w,h*.51,w,0x685644,angle])
  }
  const avenue=D.k==='xdu'&&!pine&&motorRoad(x,z,null,4.812);
  trunks.push([x,y+h*.28,z,s*.235,h*.64,s*.235,avenue?0x715513:0x71553d,0])
 }
 for(const t of D.trees){
  if(D.k==='seu'&&t[0]< -216&&t[0]> -536&&t[1]>405&&t[1]<532){
   const [x,z,size,...rest]=t;
   add(x,z,SEUFields.northStrip(x,z,size),...rest)
  }else add(...t)
 }
 planted=planted.filter(manualPlantingClear());
 for(let plant of planted)add(...plant);
 if(D.k==='seu'){
  const before=seed;
  GardenHalls.shade(add);SEUStream.shade(add);NortheastGate.shade(add);SEULoop.avenue(add);SEUWest.shade(add);SEUAvenues.shade(add);SEURim.eastGrove(add);SEUSouthRoad.plant(add);NetworkCentre.shade(add);Youju.shade(add);LakePark.shade(add);EastLake.shade(add);Yougu.shade(add);SEUApproach.shade(add);
  WenzhengCourt.grove(add);ValleyLayout.shade(add);SEUEastBank.trees(add);SEUFields.southGrove(add);
  seed=before
 }
 if(D.k==='nus'){NaturalHistory.trees(rows);EducationCentre.trees(rows);CreateCampus.outdoorTrees(add,rows);TechnoEdge.trees(add);E7Lab.trees(add)}
 Curbside.plant(add);
 if(Object.keys(rows).length)Planting.bind(rows);
 const broad=decid.length?Grove.broad():null,pine=ever.length?Grove.conifer():null;
 function group(rows,geo,leaf){
  if(!rows.length){geo.dispose();return}
  let mat=new T.MeshLambertMaterial({vertexColors:geo.hasAttribute('color')});
  const far=leaf?clusterGeometry([[0,0,0,1.15,1.14,1.1,.96]]):null;
  let detail=leaf?broad.crown:pine.crown;
  const middle=Grove.middle(!leaf);
  treeParts.push(middle);
  let o=tileRows(rows,geo,mat,{far,threshold:435,detail,middle,span:162,lowDetail:true,type:leaf?'elm':'pine'});
  treeParts.push({material:detail.mat});
  treeParts.push({material:mat});
  if(leaf){foliage={material:mat};if(!tropic)weatherLayers.push(o)}
 }
 group(decid,clusterGeometry([[0,.35,0,.76,.93,.74,1.1],[-.39,-.13,.18,.73,.71,.72,.89],[.44,-.15,.21,.7,.73,.66,.97],[0,-.2,-.51,.78,.66,.64,.80]]),true);
 group(ever,evergreen(),false);
 if(palms.length){
  let g=new T.BufferGeometry(),p=[];
  for(let j=0;j<11;j++){
   let a=j*2.4,u=Math.cos(a),v=Math.sin(a),h=.22+.12*(j%3),f=.8+.1*(j%4);
   let A=[0,0,0],B=[u*.53-v*.16,h,v*.53+u*.16],C=[u*f,-.4+.08*(j%5),v*f],E=[u*.53+v*.16,h,v*.53-u*.16];
   p.push(...A,...B,...E,...B,...C,...E)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();
  let mat=new T.MeshLambertMaterial({side:T.DoubleSide}),close=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  tileRows(palms,g,mat,{detail:{geo:palmMesh(),mat:close,distance:203},type:'palm'});
  treeParts.push({material:mat},{material:close})
 }
 const bark=Grove.trunks();
 Curbside.lime(bark.mat,true);
 tileRows(trunks,new T.CylinderGeometry(.55,1,1,5,1,true),Curbside.lime(new T.MeshLambertMaterial(),false),{cast:true,max:660,detail:bark,span:162,lowDetail:true,type:'trunk'});
 if(twigs.length){
  broad.limbs.geo.scale(1,.39/.51,1);broad.limbs.geo.translate(0,.37/.51,0);
  tileRows(twigs,branches(),new T.MeshLambertMaterial({side:T.DoubleSide}),{cast:true,max:375,detail:broad.limbs,span:162,lowDetail:true,type:'limbs'})
 }
 if(ever.length)tileRows(ever,new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,0,0,0,0,0],3)),new T.MeshBasicMaterial({visible:false}),{cast:false,max:302,detail:pine.limbs,span:162,lowDetail:true,type:'fir'});
}
let planted=[];
function squares(c){
 if(D.k==='ntu')residencePaving(c);
 planted=[];
 if(D.k==='xdu'){processionGround(c);eastPaving(c);courseGround(c);diningForecourt(c)}
 if(D.k==='seu')SEUWays.turf(c,planted);
}

