'use strict';
// District, building tour and playable destinations. Also used by the
// static campus directory. Paths here refer to WalkIn ids, never URLs.
const KentCatalogue=[
 ["engineering","工程学院","Engineering",[
  ["engsign","E4 工程四号楼","从雨树下的红白字牌走进庭院，乘电梯到七层，沿走廊找 E4-07-06。","engsign e4 e40706 office e4court e4stairs e4shade e4ramp e40404 ecubes cuberoom clubwall westwalk bakery"],
  ["cdetour","E1、E2 与 E2A","从 E2 地下层走到学习区，沿连桥看设计与创新中心，再去 E1 打台球。","cdetour e2lift techhub edic edicbridge ediclab ediclift pitstop spacebar pooltable bluecafe"],
  ["common","E3 与 E5","从 E3 的圆桌教室出来，穿过打印区和玻璃连廊，再到 E5 外廊看工程区的高差。","common activeclass e3hall e3bridge e3print cheers e5drop e5hall e5lane engbridge"],
  ["faceng","EA 与 E7","站在草坪上看白色螺旋雕塑，沿着三角形玻璃雨棚往门厅走。","faceng coil spaceframe engseven e7hall e7stair"],
  ["techno","Techno Edge","穿过高架连廊，到橙色伞下的露台找张桌子坐坐。","techno teramp tegarden teplot tecafe tecoffee teseats telift telift1"]
 ]],
 ["computing","计算机学院","Computing",[
  ["cblook","COM1 窗边自习区","站在楼梯中间俯看挑空的学习区。下楼到靠窗的长桌旁，可以坐下自习。","cblook cbdown cbstudy cbseat cbplone cbdesk1 cbsection cbpltwo cbdesk2 cbprint cblift cbhall"],
  ["com1","COM1 门厅与教室","玻璃雨棚后面是校史展柜。上二楼，可以进 Cerebro 或研讨室 1 坐下听课。","com1 com1in com1history com1case com1lift com1rail cbprintup cbstudiogate com1foyer com1chat com1desk cerebro cbcerebro cbround cbclass cbstudio1"],
  ["ccschool","COM2 与 Cool Spot","从正门走到 COM1 二楼，也可以去 Cool Spot 点餐，或在 LT19 外打印一张路线卡。","ccschool ccgate ccfoyer ccside ccglass ccbridge cclift ccb1 ccwalk ccback ccshop ccorder cctable ccreturn ccprint"],
  ["lt16","LT16 与 LT17","从后排走到讲台，在两侧通道找座位，坐下看投影。","lt16 lt16seat lt16desk lt17 lt17seat lt17desk"],
  ["seaarrival","COM3 庭院与屋顶","从下客区看弧形主楼。坐电梯上屋顶看花园，或从谷底到溪边散步。","seaarrival seasign seaentry searoad sealift seaspiral searoof searoofstep seacover seasky seapatio seab1 seaglass seahall seatalk seaseminar seaorange seacycle seabike seacreek seawood seavalley"],
  ["com3","The Terrace","从树下走进食堂，沿木格栅去点餐。吃过饭可以到 Makers@SoC 看看。","com3 comwalk comreturn seadome seatree seadoor seakopi searice seatea seahome seapine seamakers seaprint sealink seasocial seawell"]
 ]],
 ["utown","大学城","University Town",[
  ["erccafe","教育资源中心","圆形顶灯下是咖啡厅。绕过雨树下的木平台，再去看看电台直播间和三楼自习室。","erccafe erc erccourt ercbowl ercstudio ercstudy ercview ercwest erclift nak nakfoyer nakstage terrace"],
  ["music","Town Green 草坪","从树荫走到草坪，听同学弹唱，坐在长椅旁聊一本书，或跟慢跑社一起热身。","music read run green"],
  ["tpwater","CREATE 与 Town Plaza","沿树荫和浅水池穿过研究楼群，到广场的木顶露台歇一会。","tpwater create skycreate plaza royals finefood tplounge tpsr tplift tpudon tphwang tpsapore"],
  ["riady","李棕中心","从草坪走到圆形天窗下。顺着环廊找食堂、健身房和楼上的泳池。","riady oculus riadygallery riadydrop riadycafe flavours riadygym riadypool"]
 ]],
 ["library","图书馆与文社","Libraries & Arts",[
  ["clfoyer","中央图书馆","从 Forum 正门入馆，走上木构书桥，再去楼上找张安静的书桌。","clfoyer central clguide books bookbridge cllift clforumlift clstudy cldigital clstack clquiet clpark clp3 cltech"],
  ["chlib","雲茂潮中文图书馆","在中文阅览区坐下，或沿着有盖连廊往返工程学院。","chlib chlreading chlcase librarywalk e4return lunchwalk bookwalk"],
  ["as8","AS8 与咖啡馆","蓝色横窗下藏着大台阶和中庭。走上露台，能看到街对面的图书馆。","as8 asentrance ascourt assteps asramp asview aslift aslab asart ascoffee astcr asbrew ascafe asrest aslink aswalk"],
  ["as4hall","AS1、AS4 与 AS6","沿坡上的长廊探索文社学院，看看心理学展柜，再去课室或食堂。","as4hall as4psy as4illusion as4deck as4stair as4lift as4drive as1 as1lower as6 asbridge asbench asforum"],
  ["deck","The Deck 与 LT9","从天窗下的圆厅沿斜坡找摊位，点餐后去桌旁吃饭。另一头的连廊直达 LT9。","deck deckorder deckseat deckreturn deckgreen decklow deckhill decklink lt9 lt9porch lt9stage lt9row"],
  ["lt10","LT10 阶梯讲堂","从两端连廊进入讲堂，坐在后排看投影，或沿阶梯下到讲台。","lt10 tenchair tengate tenramp tenweststairs tenclock tenproject"]
 ]],
 ["biz","商学院","Business",[
  ["mrb","BIZ1 · Mochtar Riady","沿白色斜柱下的大台阶进入挑空中庭，到楼上看展墙、模拟交易实验室和自习隔间。","mrb mbatrium mblift mbsteps2 mbstairs mbupper mbwalkway mbstudy mblab mbticker mb24 mblearn mbhistory mbmural mbcareer mbdonor mbinfo mbpods mbpod2 mbspread mborder mbbridge"],
  ["hssml","韩瑞生纪念图书馆","从二楼入口进馆，沿楼梯到书架和安静自习区，再到楼上找小组讨论桌。","hssml hssign hsentry hs2f hslift hsstairs hsp2 hseast hsplaque hscollection hsbooks hskiosk hsquiet hsstudy hsglass hsbridgebooks hspods hsgreen hsdesk hsmba hsmsc hshub hsway"],
  ["hsrag","学生展廊与咖啡馆","从学生花车模型走到展墙，去教室里看看，或到楼下咖啡馆坐坐。","hsrag hsart hsseminar hsroom4 hsflat3 hsflat4 hsmural tomoro hsorder hstable hsreturn hscafe2"],
  ["biz2","BIZ2 与 Bizad Club","从车站走进教学楼，沿楼梯上到学生会的活动空间，穿过连廊找教室。","biz2 bbwait bbopp bbunder bbdoor bbalift bb2 bb3 bb4 bbnlift bbsky bbjoin bbsit bbclub bbinside bbtalk bbinez bbalia bbpulse bbpulseup bbseat bbsofa bboffice bbclass bbfront bizwalk bizreturn"],
  ["lt19","LT18 与 LT19","沿阶梯穿过讲堂，从另一端去 COM2，或往 The Terrace 走。","lt19 lt19seat lt19desk lt19foyer ltrear ltterrace ltwest ltcomp ltsteps lt18 lt18seat lt18desk lt18way"]
 ]],
 ["alumni","校友楼与会所","Alumni & Sports",[
  ["shrings","校友楼与连桥","从庭院里的白色雕塑出发，经过水景和校史展板，再走上连桥。","shrings shterrace shsquare shupper shlook shhistory shmosaic shbridge shlift shdoor shwater shstair shfoyer"],
  ["kgpool","肯特岗校友会所","沿泳池走到出发台，试试计时游泳。长窗另一侧是咖啡馆，上楼能看到健身房。","kgpool kgswim kgreturn kgmatch ridgeview ridgewalk kggate kgstair kgview kglounge kglift kgbistro kgcafe kgtable kgorder kgseat kgsun kggymdoor kggym kgweight kgcourt kgcourtone"]
 ]],
 ["design","设计与文化","Design & Culture",[
  ["sderain","SDE4 与设计学院","走上林荫斜坡，看轻薄的屋顶和外露柱网。沿台阶去楼上的露台，或穿过锯齿雨棚。","sderain sde sdestair sdelobby sderound sdejungle sdebutterfly sdeplaza sdegallery sdebaffle sdeterrace sdescreen sdedrop"],
  ["ucc","大学文化中心与博物馆","穿过铜色门廊进礼堂，站上舞台回望座席。附近还有李光前自然历史博物馆。","ucc ucfoyer ucstage ucbirds museum"]
 ]],
 ["central","校园中心","Campus Life",[
  ["usfront","大学运动中心","沿弧形的红色格片绕到大门，经过木色挑檐下的开放走廊。","usfront usarc usc"],
  ["university","行政楼与学生中心","站在旗庭看行政楼和李光前翼楼，或去尤索夫伊沙楼的下层入口。","university hall chian yusof yih"]
 ]]
];
