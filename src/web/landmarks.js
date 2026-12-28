'use strict';
function liWenzheng(s){
 // Keep the corner towers and the upper library, hollow out two public levels.
 for(let i of [-1,1])s.block(42.75*i,0,43.5,94,-1.6,11.05,2,0xdce0d8,0xbab9b1,2);
 Wenzheng.upper(s);
 makeLibrary(s);Wenzheng.clad(s)
}
function heritage(s){Nantah.house(s)}
function museum(s){NaturalHistory.build(s)}
function specialBuildings(b,site){
 if(D.k==='seu'&&b.id==='seu-xh-hut')return SEUXinghua.build(site(0));
 if(D.k==='seu'&&b.id==='seu-yinxiang')return SEUBypass.station(site(.06671));
 if(D.k==='seu'&&b.suyuan)return SEUSuyuan.build(site(b.az||0));
 if(D.k==='seu'&&b.yougu)return Yougu.build(site(0));
 if(D.k==='seu'&&b.eastLake)return EastLake.build(site(b.az||0));
 if(D.k==='seu'&&b.id==='seu-youth-train')return LakePark.build(site(LakePark.angle));
 if(D.k==='seu'&&b.id==='seu-youju')return Youju.build(site(Youju.angle));
 if(D.k==='seu'&&b.id==='seu-future')return FutureLab.build(site(FutureLab.angle));
 if(D.k==='seu'&&b.meiSite)return MeiSite.build(site(MeiSite.angle));
 if(D.k==='seu'&&b.retired)return true;
 if(D.k==='seu'&&b.metro)return SEUMetro.entry(site(b.metro.az));
 if(D.k==='seu'&&b.id==='seu-ne')return NortheastGate.build(site(NortheastGate.angle));
 if(D.k==='seu'&&b.stream)return SEUStream.gallery(site(SEUStream.angle));
 if(D.k==='seu'&&b.facility)return SEUFacilities.build(site(b.siteAngle));
 if(D.k==='seu'&&b.north)return NorthCampus.build(site(b.northAngle));
 if(D.k==='seu'&&b.plum)return PlumGarden.build(site(PlumGarden.angle));
 if(dormitorySEU(b,site))return true;
 if(D.k==='seu'&&CollegeWings.build(b,site))return true;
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
  case 533743289:return true; // included with the neighbouring EMB
  case 405664349:LifeSciences.emb(site(-.365));return true;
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
  case 506855835:WestHill.tct(site(.0052-PI/2));return true;
  case 49967856:WestHill.hss(site(-.784));return true;
  case 49968758:WestHill.registrar(site(-.784));return true;
  case 49967851:WestHill.wkw(site(-.7791));return true;
  case 49967874:WestHill.rtp(site(-.097));return true;
  case -21406048:WestHill.spms(site(PI/2-.765));return true;
  case 49968067:LifeSciences.sbs(site(0));return true;
  case 49968619:nanyangHall(site(-.783));return true;
  case 83889958:theArc(site(0));return true;
  case 49968559:grassFaculty(site(0));return true;
  case 549677715:civilTowers(site(-.055));return true;
  case 1056927514:trialsHall(site(-.051));return true;
  case 1056927537:biomed(site(-.076));return true;
  case 1056927534:keyuan(site(-.063));return true;
  case 1056927536:electronics(site(-.056));return true;
  case 300030302:CollegeWings.arts(site(-.057),59.22,16.2);return true;
  case 300030321:CollegeWings.arts(site(-.064),55,17.9);return true;
  case 300030306:CollegeWings.arts(site(-.05),56.5,16.2);return true;
  case 300030319:CollegeWings.arts(site(-.067),0,0,true);return true;
  case 1056927538:humanities(site(-.07));return true;
  case 300020024:auditoriumComplex(site(-.04),0);return true;
  case 300020023:auditoriumComplex(site(-.04),1);return true;
  case 300020030:auditoriumComplex(site(-.896),2);return true;
  case 1301015351:return SEUSouth.park(site(0));
  case 'seu-road-23':case 'seu-road-east':return SEUSouthRoad.roadBuilding(site(0));
  case 1301015352:case 1301015353:case 1301015354:case 1301015355:case 1301015356:
  case 1301015357:case 1301015358:case 1301015359:case 1301015360:return SEUSouthRoad.former(site(0));
  case 'seu-kindergarten':return SEUSouth.nursery(site(0));
  case 300020042:administration(site(-.0615));return true;
  case 300020032:case 300020037:southPavilion(site(-.062),b.id===300020032?-1:1);return true;
  case 300165432:case 300165442:SEUWays.northLodge(site(PI-.082));return true;
  case 300162243:case 300162244:eastPavilion(site(-PI/2-.05297));return true;
  case 300030325:jizhongHall(site(-.055));return true;
  case 1315047648:Zhishan.build(site(-.054));return true;
  case 300030310:liWenzheng(site(-.064));return true;
  case 630686661:TaoYuanHalls.north(site(-PI/2-.2554));return true;
  case 300020021:TaoYuanHalls.old(site(PI-.065));return true;
  case 299961611:JuYuanHall.make(site(-PI/2-.0525));return true;
  case 'seu-westpost':return SEUServices.station(site(SEUServices.angle(0)),0);
  case 630142838:return SEUServices.station(site(SEUServices.angle(1)),1);
  case 171400094:meiNorthHall(site(-.04779));return true;
  case 171399649:meiyuan(site(-.0354));return true;
  case 630686644:arena(site(-.064));return true;
  case 389084380:hive(site(hiveAngle));return true;
  case 49968763:heritage(site(-.69));return true;
  case 54619794:museum(site(.315));return true;
  case 480561924:theWave(site(1.839));return true;
  case 1488713409:academy(site(-.065));return true;
  case 1173229006:return true;
  case 54583490:return KentGallery.make(site(.327));
  case 54583485:return ArtsForum.make(site(.327));
  case 142078783:return ArtsTen.make(site(PI-.44755));
  case 142079009:case 142079842:return true; // Lower FASS passages by LT10.
  case 142078782:return ArtsLecture.make(site(-2.0337963267948966));
  case 140087193:return DeckHouse.build(site(-.463));
  case 142078389:return ArtsFour.build(site(-.44755));
  case 142079010:return true; // LT 9 link built with the canteen.
  case -15347235:case 142077688:return ArtsWings.build(site(.327),b.id);
  case 140087835:return KentLink.theatre(site(.327));
  case 144351224: // LT3 to the Chinese Library, part of KentLink.
  case 140087374: // Wan Boo Sow Chinese Library, north wing.
  case 1202236080:return true; // Infill within the south reading wing.
  case 1162748913:TechnoEdge.connect(site(-.436));return true;
  case 730959512:TechnoEdge.build(site(-.436));return true;
  case 139978993:EngineeringEA.build(site(.345));return true;
  case 139970613:E4Block.main(site(E4Block.axis));return true;
  case 628777635:case 139976284:case 139974570:case 140075155:
  case 139971771:case 139974600:case 139978478:
  case 139979278:case 139974601:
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
  case 54619721:return ComputingOne.make(site(PI*.5-.682));
  case 54619699:return ComputingTwo.build(site(-.44));
  case 54619685:return HonBuilding.build(site(-.44));
  case 54619697:return BizTwo.build(site);
  case 142082467:return BizLecture.make(site,16);
  case 142082470:return BizLecture.make(site,17);
  case 142083506:return BizLecture.make(site,18);
  case 142083509:return BizLecture.make(site,19);
  case 142083842:case 142083508:return true; // Raised HSS / LT18 gallery
  case 162903005:case 1151101081:case 1158481787:return true; // BIZ2 service and sheltered approach
  case 140087160:return BusinessSchool.build(site(.366));
  case 1136943223:return KentGuild.small(site(0));
  case 54619694:return KentGuild.build(site(0));
  case 1429049929:return RidgeHouse.build(site(.766));
  case 858981035:return KentGuild.old(site(0));
  case 142080252:return ShawHouse.build(site(-.44));
  case 1150078058:return true; // Glass porte-cochere built with COM1.
  case -15780831:seaLab(site(-.431));return true;
  case 1060426986:e7(site(-.456));return true;
  case 141913116:return MedLibrary.build(site(MedLibrary.A));
  case 1203132426:return true; // Library driveway and overhead reading rooms.
  case 1151101075:case 1186359925:case 1207742839:case 141910524:return true; // C4 link roofs and the LT27 access ramp.
  case 141907703:return ScienceWay.build(site(LimTjoe.A)); // Covered walkway from C4 to LT27.
  case 141907104:return SciencePair.build(site(LimTjoe.A),SciencePair.hall28);
  case 141907010:return SciencePair.build(site(LimTjoe.A),SciencePair.hall29);
  case 141907258:return LimTjoe.build(site(LimTjoe.A));
  case 141906506:return ScienceSixteen.build(site(Frontier.A));
  case 141910213:return Frontier.build(site(Frontier.A));
  case 874067395:case 1086101788:return true; // The Frontier roof and the landscaped bridge.
  case 141912739:return Tahir.build(site(Tahir.A));
  case 141906130:return WetSciences.build(site(Tahir.A));
  case 141910523:case 141910559:return MedicalFour.build(site(Tahir.A),b.id===141910523);
  case 1086101786:return true; // Suspended crossing on Science Drive 2, modeled with S9.
  case 141912974:md6(site(-1.214));return true;
  case -22059478:DesignCourt.first(site(.343));return true;
  case 140079084:DesignCourt.third(site(1.1284));return true;
  case 628774809:sde4(site(.327));return true;
  case 732229040:case 732229041:case 732229048:case 732229053:case 732229054:{
   const j=westProfiles.findIndex(row=>row[0]===b.id);
   collegeWest(site(westProfiles[j][1]),j);return true
  }
  case 124236990:return CollegeDining.build(site(CollegeSouth.A));
  case 124230875:return CollegeHalls.build(site(-.88-PI/2));
  case 124549211:return AcaciaWing.build(site(-.254),true);
  case 124543531:return AcaciaWing.build(site(-.703),false);
  case 124543532:return CollegeHalls.build(site(-.144),true);
  case 124411297:return TembusuWest.build(site(.003));
  case 124230878:return CollegeTower.build(site(CollegeSouth.A),false);
  case 124542228:return CollegeTower.build(site(-.415),true);
  case 124543527:return NorthFacade.build(site(.18),false);
  case 124543999:return NorthFacade.build(site(.394),true);
  case 124543528:return NorthSport.build(site(-.11),false);
  case 124543998:return NorthSport.build(site(.4-PI/2),true);
  case 124543529:return NorthDining.build(site(.187));
  case -7765113:utrWing(site(-.346),true);return true;
  case -7765114:utrWing(site(-.234),false);return true;
  case 124550688:TownGreen.auditorium(site(-.147));return true;
  case -15314907:CreatePlaza.cover(site(.625));return true;
  case 125842215:CreateCampus.tower(site(-.348));return true;
  case 420847275:CreateCampus.east(site(-.448));return true;
  case 125774787:Riady.build(site(Riady.az));return true;
  case 438349842:return true; // canopy built with the atrium
  case 124549217:TownGreen.erc(site(0));return true;
 }
 return false
}
