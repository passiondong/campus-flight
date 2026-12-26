'use strict';
function liWenzheng(s){
 // Keep the corner towers and the upper library, hollow out two public levels.
 for(let i of [-1,1])s.block(42.75*i,0,43.5,94,-1.6,11.05,2,0xdce0d8,0xbab9b1,2);
 s.block(0,0,129,94,9.45,18.55,4,0xdce0d8,0xbab9b1,2);
 makeLibrary(s);Wenzheng.clad(s)
}
function heritage(s){
 const terr=0x507764;
 s.block(0,0,112,13,-2,13,3,0xf3e0c5,0x446456);
 s.block(0,0,27,22,-2,19,4,pearl,terr);
 for(let i=-52;i<=52;i+=4)s.box(i,5.2,6.8,.52,11,.68,pearl);
 function hip(x,w,d,y,h){
  let a=[[-1,-1],[1,-1],[1,1],[-1,1]],ring=(u,v)=>a.map(([i,j])=>[x+i*u/2,j*v/2]);
  s.belt(ring(w,d),ring(w-4,d-4),y,y+.36,0x3b6356);
  s.belt(ring(w-4,d-4),ring(w-d*.8,.5),y+.36,y+h,terr);
  s.box(x,y+h,0,w-d*.75,.57,1,0x68937e);
  for(let a of [-1,1])for(let b of [-1,1])s.box(x+a*w*.49,y+.26,b*d*.49,.57,1.4,.57,0x904532)
 }
 hip(0,117,17,11,4.3);hip(0,33,26,17,5);
 for(let a of [-1,1]){s.block(a*49,0,13,16,10,4,1,pearl,terr);hip(a*49,18,20,14,4)}
 s.stairs(0,11,25,2,12);s.box(0,10,11.3,16,3,.65,0x733925);
 s.sign('南洋大学',0,10,11.7,12,2.7,'#ffe7a6')
}
function museum(s){NaturalHistory.build(s)}
function specialBuildings(b,site){
 if(dormitorySEU(b,site))return true;
 if(teachingSEU[b.id]){classroomSEU(site(-.064));return true}
 if(b.id===1056927550){lanYuan(site(-.097));return true}
 if(canteens[b.id]){const [a,w,d,k]=canteens[b.id];canteen(site(a),w,d,k);return true}
 if(D.k==='ntu'&&b.hall&&b.l>3){
  if(/^1[78]/.test(b.unit))waterfrontHall(site(0));else hillResidence(site(0));
  return true
 }
 if(D.k==='ntu'&&b.n==='Chinese Pavilion'){gardenPavilion(site(-.277));return true}
 if(D.k==='ntu'&&academicWings[b.id]){
  let wing=academicWings[b.id];teachingWing(site(wing[0]),wing);return true
 }
 switch(b.id){
  case 'xdu-lab-roof':inferredRoof(site(.48));return true;
  case 'xdu-lab-test':newResearch(site(.48+PI/2),true);return true;
  case 'xdu-lab-future':newResearch(site(.48),false);return true;
  case 'seu-engineering':engineering(site(b.azimuth));return true;
  case 'seu-natatorium':natatorium(site(b.azimuth));return true;
  case 518497755:northFood(site(1.161));return true;
  case 1466470682:lakePavilion(site(.87));return true;
  case 533743289:raisedLink(site(0));return true;
  case 49967705:northSpine(site(1.575));return true;
  case 49967706:southSpine(site(.792));return true;
  case 158043081:lectureWing(site(.478),142.17,'A');return true;
  case 158043076:bWing(site(.483));return true;
  case 159349032:lectureWing(site(.490),146.08,'C');return true;
  case 159349091:lectureWing(site(.471),127.7,'F');return true;
  case 291295729:xinyuan(site(.485));return true;
  case 159349113:officeAnnex(site(.498+PI/2));return true;
  case 290847631:workshop(site(.487));return true;
  case 158043092:eastCourt(site(xduAxis),false);return true;
  case 158043098:eastCourt(site(xduAxis),true);return true;
  case 49968619:nanyangHall(site(-.783));return true;
  case 83889958:theArc(site(0));return true;
  case 49968559:grassFaculty(site(0));return true;
  case 549677715:civilTowers(site(-.055));return true;
  case 1056927514:trialsHall(site(-.051));return true;
  case 1056927537:biomed(site(-.076));return true;
  case 1056927534:keyuan(site(-.063));return true;
  case 1056927536:electronics(site(-.056));return true;
  case 300030302:civilWing(site(-.057),59.22,16.2);return true;
  case 300030321:civilWing(site(-.064),55,17.9);return true;
  case 300030306:civilWing(site(-.05),56.5,16.2);return true;
  case 300030319:civilWing(site(-.067),0,0,true);return true;
  case 1056927538:humanities(site(-.07));return true;
  case 300020024:auditoriumComplex(site(-.04),0);return true;
  case 300020023:auditoriumComplex(site(-.04),1);return true;
  case 300020030:auditoriumComplex(site(-.896),2);return true;
  case 300020042:administration(site(-.0615));return true;
  case 300020032:case 300020037:southPavilion(site(-.062),b.id===300020032?-1:1);return true;
  case 300162243:case 300162244:eastPavilion(site(1.524));return true;
  case 300030325:jizhongHall(site(-.055));return true;
  case 300030310:liWenzheng(site(-.064));return true;
  case 171399649:meiyuan(site(-.0354));return true;
  case 630686644:arena(site(-.064));return true;
  case 389084380:hive(site(hiveAngle));return true;
  case 49968763:heritage(site(-.69));return true;
  case 54619794:museum(site(.315));return true;
  case 480561924:theWave(site(1.839));return true;
  case 1488713409:academy(site(-.065));return true;
  case 1173229006:return true;
  case 54583490:return kentLibrary(site(.327));
  // This smaller footprint is wholly enclosed by the library above.
  // Its uncut lower facade would pass through the reading room.
  case 1202236080:{
   const wing=site(.327),start=8.27;
   wing.mass(outline(wing),start,b.h-start,3,0xd0cfc5,0xa8b6b7,2);
   return true
  }
  case 139970613:E4Block.main(site(E4Block.axis));return true;
  case 139960333:case 54583929:case 139974638:case 139974766:case 140074798:
   return E4Block.neighbour(site(E4Block.axis),b.id);
  case 54583491:ishakHouse(site(-.437));return true;
  case 730956214:universitySports(site(-.08));return true;
  case 54583930:culturalCentre(site(.351));return true;
  case 314372011:return true; // drop-off canopy handled by culturalCentre
  case 111973157:conservatory(site(0));return true;
  case 140087580:case 140087584:universityHall(site(.32),b.id===140087580);return true;
  case -15522104:gaia(site(gaiaAxis));return true;
  case 1148733066:return true;
  case -15780831:seaLab(site(-.431));return true;
  case 1060426986:e7(site(-.456));return true;
  case 141912739:md1(site(.351));return true;
  case 141912974:md6(site(-1.214));return true;
  case 628774809:sde4(site(.327));return true;
  case 732229040:case 732229041:case 732229048:case 732229053:case 732229054:{
   const j=westProfiles.findIndex(row=>row[0]===b.id);
   collegeWest(site(westProfiles[j][1]),j);return true
  }
  case 124230878:collegeHill(site(-.432),0);return true;
  case 124542228:collegeHill(site(-.415),1);return true;
  case 124543527:collegeHill(site(.18),2);return true;
  case 124543999:collegeHill(site(.394),3);return true;
  case -7765113:utrWing(site(-.346),true);return true;
  case -7765114:utrWing(site(-.234),false);return true;
  case 124550688:TownGreen.auditorium(site(-.147));return true;
  case -15314907:CreatePlaza.cover(site(.625));return true;
  case 125842215:createTower(site(.625));return true;
  case 125774787:gardenTerraces(site(0),true);return true;
  case 124549217:TownGreen.erc(site(0));return true;
 }
 return false
}
