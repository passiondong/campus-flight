'use strict';
function liWenzheng(s){
 const sand=0xccc5b3,slate=0x858b8a;
 // Keep the corner towers and the upper library, hollow out two public levels.
 for(let i of [-1,1])s.block(42.75*i,0,43.5,94,-1.6,11.05,2,0xdce0d8,0xbab9b1,2);
 s.block(0,0,129,94,9.45,18.55,4,0xdce0d8,0xbab9b1,2);
 makeLibrary(s);
 for(let j of [-1,1]){
  s.block(j*81,0,34,32,-1,21,4,0xe1ddce,slate);
  s.box(j*81,20.5,0,35,1,34,sand);
  for(let f=1;f<=4;f++)s.box(j*81,5*f,0,35,.55,33,stone);
  for(let u of [-1,1]){
   s.block(j*62,u*43,13,13,-1,33,0,sand,slate);
   s.box(j*62,31.6,u*43,15,.81,15,0xc2baa8);
   s.box(j*62,32.3,u*43,16,.63,16,pearl);
   for(let a=-1;a<=1;a++)s.box(j*62+a*3.2,16,u*49.58,.24,29,.26,0x918e81);
   s.box(j*65,16,u*49.7,1.4,26,.38,slate);
   s.box(j*94,12,u*12,7,26,9,sand);
   s.box(j*94,25,u*12,9,1,11,stone);
   s.box(j*94,26,u*12,10,1,12,pearl)
  }
 }
 for(let side of [-1,1]){
  for(let x=-52;x<=52;x+=4){
   if(Math.abs(x)<8)continue;
   s.box(x,13.2,side*48.4,1.68,30.1,3.15,0xe0dac9);
   s.box(x,27.1,side*48.4,2.35,.78,3.65,stone);
   s.box(x,1.9,side*48.4,2.4,7.6,3.5,sand)
  }
  for(let i=0;i<70;i++)s.box(-55+i*1.59,28.9,side*50.5,.4,.95,3.6,pearl);
  s.box(0,27.9,side*49,118,1,6.3,stone);
  s.box(0,29.35,side*49,117,.55,7.65,pearl);
  for(let j of [-1,1])s.box(j*33.25,5.1,side*48.2,50.5,1.1,4,sand);
  s.box(0,11.7,side*50,40,1.1,9.4,pearl);
  for(let a of [-18,-9,9,18])s.box(a,6.8,side*53.7,1.5,11,1.5,sand)
 }
 s.box(0,9.56,47.3,16,2.48,.5,0x343d41);
 // Sliding double doors replace the former solid entrance panel.
 libraryPlaque(s);
 s.box(0,1.878,51.925,45,5.644,9.85,stone);const low=s.stairs(0,57,40,4.7,27,.42,10);
 landingRail(s,0,57,12,4.7,low,27,.42);
 for(let a of [-1,1])for(let j=0;j<27;j++){
  const h=lerp(5.48,low+.78,j/27);s.box(a*20.4,(h+low-1)/2,57+j*.42,1,h-low+1,.44,sand)
 }
 for(let a of [-1,1])for(let j of [-1,1]){
  s.box(a*34,28.4,j*20,31,1.35,30,slate);
  for(let i=0;i<8;i++)s.box(a*34,29.32,j*20-12+i*3.4,30,.5,.35,stone)
 }
 s.box(0,28.5,0,22,2,76,0x63808a);
 for(let i=-36;i<=36;i+=4)s.box(0,29.6,i,22,.36,.5,pearl);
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
function museum(s){
 const rock=0xa29e89;
 s.block(0,0,70,51,-3,28.2,0,rock,0x929287);
 for(let a of [-1,1]){
  for(let i=0;i<35;i++){
   let x=-34+2*i,top=22+Math.sin(i*.18)*3+rand()*2;
   s.box(x,top/2,a*25.8,2.12,top,1.6+rand()*1.8,pick([0xa29b84,0xaaa58e,0xb4ae97,0x928f7d]));
   if(i>4&&i<20){
    let h=11+Math.cos(i*.36)*3;
    s.box(x,h,a*27.6,2.07,3.3,1.5,0x4a6256);
    s.box(x,h-1.6,a*28.7,2.02,.66,2.1,stone);
    s.box(x,h-1.1,a*29,2.2,1+rand()*1.45,2.03,pick([0x5c8744,0x7f9740,0x47704a]))
   }
  }
  s.box(a*35.25,12,-5,1,20,31,0x98977c);
  for(let j=0;j<10;j++)s.box(a*36,5+j*1.7,1,1.5,1.05,24,0x657d57);
 }
 s.block(14,20,34,18,-2,8,2,pearl,0xbbb9aa,2);
 s.box(15,6,27,40,.83,7,pearl);s.sign('LEE KONG CHIAN NATURAL HISTORY MUSEUM',12,4.8,29.22,32,2.7);
 s.box(0,25.3,0,53,1.4,34,0x697d55);s.box(8,26.2,-5,15,2.2,18,0xaaa899)
}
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
  case 124550688:raisedLink(site(0),true);return true;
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
  case 124550688:TownGreen.auditorium(site(-.147));return true;
  case 125842215:createTower(site(.625));return true;
  case 125774787:gardenTerraces(site(0),true);return true;
  case 124549217:gardenTerraces(site(0),false);return true;
 }
 return false
}
