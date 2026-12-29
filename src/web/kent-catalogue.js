'use strict';
// District, building tour and playable destinations. Also used by the
// static campus directory. Paths here refer to WalkIn ids, never URLs.
const KentCatalogue=[
 ["engineering","工程学院","Engineering",[
  ["engsign","E4 工程四号楼","从雨树下的红白字牌走进庭院，乘电梯到七层，沿走廊找 E4-07-06。","engsign engdrive2 e4 e40706 office e4court e4stairs e4shade e4ramp e40404 ecubes cuberoom clubwall westwalk bakery"],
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
 ["colleges","大学城南书院","UTown South",[
  ["hallwalk","步行 · 穿过书院餐厅","从 Tembusu 临街门厅出发，穿过木顶的南餐厅，走进 Acacia 工作坊看书院沙盘。","hallwalk hallback"],
  ["tembusu","Tembusu · 书院大厅","从白色双翼下走进门厅，到服务台和同学聊天，在公共休息室找米色扶手椅。","tembusu tctower tcfoyer tclounge tcsofa"],
  ["tcgame","放映室 · 桌上足球","经过深红色靠枕和壁画，走到球桌前与 Theo 对战。键盘或触屏都能移动球杆、射门。","tcgame tcbox"],
  ["stagewalk","步行 · 登上露天舞台","从放映室出发，沿连廊下到花池边的台阶。走上木舞台，在话筒前转身望向看台。","stagewalk stageback tcstage tccourt tcmic tcaudience tcwest tcunder"],
  ["tclib","西翼 · 阅览室和天台","在紫色书架之间读两篇书院小记，沿楼梯登上屋顶露台。","tclib tclibdoor tcnote tcroof tcbench tcwll"],
  ["tcabbey","The Abbey 与 Oasis","走进排练室，在架子鼓或电子琴前坐下。隔壁是有山景壁画的安静角。","tcabbey tcdrum tckeys tcoasis"],
  ["forumwalk","步行 · Tembusu 论坛","从厅外的长阶梯到第一排。越过蓝椅和两侧的学院旗，看看主讲席和投影。","forumwalk forumback tcmph tcentry tcforum tcflags tctalk tclectern"],
  ["southdining","南餐厅 · 一起吃饭","两座书院共用的餐厅。任选一份游戏套餐，在长桌入座，吃好后去绿色回收台还餐盘。","southdining southhall southline southfood southnoodle southvege southseat southtray southstairs"],
  ["acacia","Acacia · 沙盘和休息区","这里以前叫 Cinnamon Wing。看看工作坊的双塔沙盘，或去对面的沙发和靠窗书角坐一会。","acacia acdesk aclab acmodel aclounge acmovie acnook"],
  ["grovewalk","步行 · 庭院与两翼","从树下一路走过下沉庭院，看看按旧 USP 资料布置的写作中心和旁边的多媒体教室。","grovewalk groveback acav acwalk acfront accourt acarc acwrite acqr acpc"],
  ["acread","Acacia · 两座教学楼","走过两座连桥，去南翼找主题书架和懒人沙发，然后转到西翼的研讨教室。","acread acbooks acbean acpass acwest acseminar acproject"],
  ["ctph","Chua Thian Poh Hall","从玻璃门走进多用途厅，绕过球网，在场边的木看台上坐下。这里模拟了羽毛球活动的布场。","ctph ctpham ctphbench"]
 ]],
 ["north","大学城北书院","UTown North",[
  ["pinewalk","步行 · 两座体育馆之间","从 CAPT 体育馆走进书院门厅，上台阶穿过北餐厅，再到 RC4 看迎新会。反向走也有指引。","pinewalk pineback"],
  ["captcourt","CAPT · 红伞与庭院","从 College Avenue East 的檐下走进门厅，经过自动售货机和木平台，选张圆桌坐下。","captcourt captparasol capteast captgate captbermuda"],
  ["captseed","CAPT · The Flying Seed","找一找学生客厅里的打印角，再去信箱和一楼阅读室看看。","captseed captprint captmail captread"],
  ["seedwalk","步行 · 三间主题活动室","从学生客厅走到露天楼梯，去 B1 烘焙间。还可以坐在键盘前，或者到隔壁打桌上足球。","seedwalk seedback captstair captbake captblack captpiano captarena cappool capkick"],
  ["captlift","CAPT · 乘电梯上楼","二楼有茶会客厅。去六楼和十二楼看自习室，再去十七楼看窗外的肯特岗。","captlift capttea captsix capttwelve captview"],
  ["capthall","CAPT · 羽毛球场与研讨室","绕过篮架到球网旁，在木看台坐下。球馆后面还有两间小班讨论室。","capthall captpass captbench capsr1 capsr2"],
  ["northhall","北餐厅 · 天窗与吊扇","这座餐厅连接 CAPT 与 RC4。经过户外木廊，入内看天窗，走上开放麦舞台。","northhall northglass northstage northmic northdeck"],
  ["chefwalk","步行 · 去北餐厅吃饭","从 RC4 楼下跟随箭头走到餐台，挑一份游戏套餐，找个空座，吃好后把餐盘送去回收区。","chefwalk chefback northfood northnoodle northvege northcurry northmalay northseat northtray"],
  ["rc4fair","RC4 · 迎新会","五面旗悬在场馆尽头。穿过两排迎新摊位，和同学聊聊，在场边坐下。","rc4fair rc4court rc4flags rc4booth rc4stand"],
  ["rc4oasis","RC4 · 公共客厅与 Oasis","从一楼活动室走到粉色休息室。橙色懒人沙发在灯牌下，还可以在书院客厅打一局台球。","rc4oasis rc4bean rc4main rc4sign rc4lobby rc4colo rc4sing rc4green rc4study rc4work"],
  ["orchidwalk","步行 · 蓝呢台球桌","从 RC4 门厅下楼，沿着海浪墙绘去游戏室。点球桌瞄准，拖动滑杆调力度，再出杆。","orchidwalk orchidback rc4stairs rc4games rc4pool rc4kicker rc4music rc4drum rc4fitness rc4bakes"],
  ["rc4lift","RC4 · 高层公共客厅","坐电梯到不同楼层，经过彩色相册墙和木饰面客厅。走到十七楼朝东的落地窗旁看看。","rc4lift rc4read rc4aquila rc4noctua rc4draco rc4view"]
 ]],
 ["library","图书馆与文社","Libraries & Arts",[
  ["clfoyer","中央图书馆","从 Forum 正门入馆，走上木构书桥，再去楼上找张安静的书桌。","clfoyer ridgebus central clguide books bookbridge cllift clforumlift clstudy cldigital clstack clquiet clpark clp3 cltech"],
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
  ["ysthall","杨秀桃音乐学院","从玻璃前厅进入音乐厅，坐在池座看三角钢琴，或从左侧楼梯上楼，俯瞰舞台。","ysthall ystcourt ystglass ystcircle ystpiano yststairs"],
  ["ucc","大学文化中心","穿过铜色门廊进礼堂，站上舞台回望座席，再从门口去李光前自然历史博物馆。","ucc ucfoyer ucstage ucbirds museum"],
  ["lkdino","李光前馆 · 恐龙展厅","从访客中心进馆，沿玻璃围栏看三具恐龙骨架，再去找螺旋形的菊石和雨林里的大王花。","lkdino lkfoyer lkdesk lkcast lkbloom lkwalk lkback"],
  ["lkwhale","李光前馆 · 抹香鲸","沿蓝色展墙看鲸骨，从头骨、肋骨走到尾椎。经过珊瑚礁展柜，还能找到昆虫图版。","lkwhale lkribs lkreef lkwings lkseawalk lkseaback"],
  ["lkheritage","李光前馆 · 自然史展廊","走上夹层切换恐龙展厅的灯光，绕到棱皮龟标本旁，拉开木柜里的蝴蝶抽屉。","lkheritage lkturtle lkdrawer lkbalcony lkloftwalk lkloftback lkbridgewalk lkbridgeback"]
 ]],
 ["central","校园中心","Campus Life",[
  ["usfront","大学运动中心","沿弧形的红色格片绕到大门，经过木色挑檐下的开放走廊。","usfront usarc usc"],
  ["university","行政楼与学生中心","在旗庭看行政楼和李光前翼楼，沿街角连廊走近尤索夫伊沙楼，坐上天窗下的阶梯。","university hall chian yusof yih yihstairs yihroad"]
 ]],
 ["medicine","医学院与食堂","Medicine & The Frontier",[
  ["msl","图书馆两侧入口","从 Medical Drive 的斑马线看弧形幕墙，沿中庭穿到 LT29 一侧的雨棚和落客区。","msl mscross msgate msback msrear"],
  ["mswhite","白色旋梯与一楼咖啡店","在 Good Day Café 选一份轻食，经过展墙和实验室，绕白色旋梯或坐 PL1 电梯上楼。","mswhite mscafe msboard mslab msreturn mslift"],
  ["msstacks","馆藏与安静自习区","在二楼的绿色书架旁借一本校园小记，带去三楼安静区读，或去弧窗前坐坐。","msstacks msdesk mscheck msreading mspods msrecord msedit msquiet msblue msglass"],
  ["mscascade","The Cascade 与讨论室","从三楼沿木阶坐席走上四楼，回头看天窗和挑空，再去找玻璃讨论室。","mscascade msroom3 msgroup mstop mslounge msroom4 mshall4"],
  ["shelfwalk","步行 · 在食堂和图书馆之间","从食堂下楼，经过 LT27 与 LT29，从斑马线到图书馆门口，再沿盲道走到中庭。也可以从中庭出发找午餐。","shelfwalk shelfback"],
  ["tahirwalk","步行 · 从巴士站到 MD1","沿 Science 草坪上坡，经过折返坡道，穿过一排档口到露台，再沿雨棚到 MD1 门厅。","tahirwalk tahirback"],
  ["md1","MD1 · 从街角看塔楼","从食堂方向走过落客区，抬头看铜色竖片和横向百叶。沿楼梯左侧的平层通道进入门厅。","md1 mdfront mdporch mdstep md1door md1entry md1seat mdlift"],
  ["mdwing","MD1 · 教学翼","从二楼连廊走到楼梯，或在一楼乘电梯到三楼，沿蓝色路牌找到红色地毯和六角装饰墙。","mdwing mdsecond mdlink mdup mdlanding mdhex"],
  ["lt37","LT37 · 坐进大讲堂","沿过道选一排入座，或走到讲台放映三页校园导览。点击「走进这一页」就能跳到画面中的地点。","lt37 lt37view lt37rear lt37stage lt37talk"],
  ["s9look","S9 与科学二道","在草坪上看 S9 转角的白色框架，穿过柱廊，再到医学院看两栋低楼的遮阳百叶。","s9look s9corner s9porch s9pass md4a md4pair"],
  ["frontier","The Frontier · 露台与草坡","从草坪看敞开的屋檐和垂藤，穿过排柱，在有风扇的用餐区找张空桌。","frontier frarcade frgreen frtables"],
  ["frchicken","15 个档口的午餐","沿着一楼的招牌选一份主食，到桌边坐下用餐，最后把餐盘送到回收台。","frchicken frjuice frfood frmeal frtray"],
  ["frcool","空调餐区与多功能厅","到玻璃厅点一份台式饭，在窗边坐坐。楼上的 C4-02-01 也可以进去看看。","frcool frrice frseat frmpr frhall"],
  ["frpit","PitStop · 天井与圆亭","从果汁档旁的升降梯到二楼，穿过木格栅，在黄色沙发旁玩一局校园配对。","frpit frsky frstair frlift frloft frclub frsun frpairs frstudy frlock"],
  ["frbridge","从食堂到 MD4 的绿桥","由屋顶花园走上连桥，在岔路看向 MD7，或顺着另一边的楼梯下到 MD4。","frbridge frgarden frspan frbranch frsteps frbelow"]
 ]],
 ["science","理学院与讲堂","Faculty of Science",[
  ["sciword","站台、草坪与 Science 白字","从 18301 站台出发，沿草坪走向红砖铺地和 S16 的弧形外墙。","sciword lt27stop lt27wait s16loop"],
  ["s16","S16 · 从落客区到食堂","沿一楼白柱进门，抬头看立体字牌。可以爬楼梯去二楼，或沿有盖步道和两段折返坡道到 C4。","s16 s16porch s16door s16lift s16stairs s16link s16food s16ramp s16turn s16east"],
  ["s16nine","S16 · 九楼与会议室","坐电梯到九楼，穿过磨砂曲线玻璃门。经过前台后，在会议桌旁坐下。","s16nine s16desk s16meet s16table"],
  ["s16hybrid","三间不同的理科教室","从三楼能拼成小组的桌椅走到绿椅教室，再坐电梯到五楼，在蓝墙旁找六角桌。","s16hybrid s16pod s16solo s16blue s16lab"],
  ["lt31","LT31 · 200 个蓝色座位","从三楼电梯厅走进 LT31，选个靠过道的位置。也可以走到讲台，放映三页校园导览。","lt31 lt31blue lt31view lt31rear lt31talk"],
  ["fosbanner","从车站穿过理学院门厅","沿蓝柱黄顶的走道进门，到长桌边坐坐。前往图书馆可以从 LT29 侧面过街，去食堂则从彩柱走廊另一端上楼。","fosbanner foswalk fosmeet fostable foslink foscan foslib foscross"],
  ["lectwalk","步行 · 从车站走进 LT27","从 18301 站台出发，穿过有蓝色圆柱的走道和理学院门厅，经银幕右侧走上讲台。","lectwalk lectback"],
  ["lt27","LT27 · 楼梯与两处入口","从书店旁的室外楼梯绕到最后一排，或从理学院门厅进场，从前排看向弧形座席。","lt27 lt27up lt27back lt27rear lt27entry"],
  ["lt27view","LT27 · 630 席的扇形讲堂","在浅木座椅旁入座，看两台投影机和弧形顶棚。走到讲台可切换幻灯片，或坐到嘉宾席。","lt27view lt27curve lt27front lt27pod lt27talk lt27seat"],
  ["lt28","LT28 · 三组阶梯座席","从门厅左侧进入，沿过道走到后排，转身看向讲台。300 个座位的排布为推测复原。","lt28 lt28rear lt28view lt28talk lt28road"],
  ["lt29","LT29 · 靠图书馆的讲堂","沿中间过道走到投影前，再走上讲台。230 个座位的排布和色彩为推测复原。","lt29 lt29rear lt29view lt29talk"]
 ]]
];
