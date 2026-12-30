'use strict';
// All five campuses share one local index. No query or coordinate leaves the browser.
const campusTerms={
 xdu:['XDU','西电','西电南校区','西安电子科技大学','Xidian University','Xidian'],
 seu:['SEU','东大','九龙湖','东南大学','九龙湖校区','东南大学九龙湖校区','Southeast University','Jiulonghu'],
 nus:['NUS','国大','新国大','新加坡国立大学','肯特岗','Kent Ridge','National University of Singapore'],
 ntu:['NTU','南大','南洋理工','南洋理工大学','南洋理工大学新加坡','南大新加坡','NTU Singapore','Nanyang Technological University']
};
const localNames={
 '钟塔':'钟楼 钟表 clock tower 西电大钟','图书馆':'library','南大牌坊':'Chinese Heritage Arch','中央图书馆':'CLB Central Library',
 'The Hive':'蜂巢 小笼包 UOB Innovation Hub Learning Hub South','The Arc':'Learning Hub North 圆弧','Gaia 商学院':'Wee Cho Yaw Plaza NTU business school 木构商学院',
 '艺术、设计与媒体学院':'ADM school of art design media 绿色屋顶 艺术学院','云南园':'Yunnan Garden 南大 花园','南大湖':'Nanyang Lake 南洋湖',
 '李光前自然历史博物馆':'LKCNHM Lee Kong Chian Natural History Museum dinosaur 恐龙','田径场':'体育场 操场 stadium sports field',
 '华裔馆':'Chinese Heritage Centre CHC 華裔館 华医馆 南洋大学原行政楼','李文正图书馆':'图书馆 Library Li Wenzheng','九龙湖体育馆':'gym 体育中心',
 '大学体育中心':'USC University Sports Centre 体育馆','大学文化中心':'UCC auditorium Ho Bee 礼堂',
 'Crescent 与 Pioneer':'Crespion 先锋 宿舍','North Hill 北山宿舍区':'北山 Binjai Tanjong Banyan',
 'Nanyang Crescent 宿舍区':'Tamarind Saraca 宿舍 Hall 7','尤索夫伊沙楼':'YIH Yusof Ishak House','SDE4':'建筑学院 设计与环境学院',
 '南洋礼堂':'Nanyang Auditorium','The Wave':'波浪馆 体育馆','南洋湖畔展厅':'Nanyang Lake Pavilion'
};
function folded(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/[\s.·•_\-–—’'()、,，]/g,'')}
const finder=new Map(),sortName=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
// Order outside-to-inside, so a player can explore related rooms
// without reloading the campus from the directory.
const photoWalks={
 nwpu:'nwpu hezun cast qizhen qzl sail nwlib nwdoor nwfoyer nwdesk nwstack nwstairs nwstudy westclass eastclass npufood yuntian aoxiang xingtian qixiang qinling airpark transport npuarts'.split(' '),
 seu:'seustone gate bookwall lakewalk bridge gatewalk parterre arena lantern wvsouth valley wvnotch wvcourt wvlab wvpark wvrib wvceni wvtown wvtwin wvplaza wva5 wva1 wvwing wvroof wvcross wvnwalk wvswalk wvsign wvnorth wvpool starshow pavilion starlane smartroom'.split(' '),
 xdu:'xstudent xmeals xzhuyuan xcounter xhaitang xdingxiang xxinyuan xportico xlecture xclass qiuzhen tower clock rotunda xbikes xinfo xtype xprint'.split(' '),
 nus:'ysthall yihstairs ystcourt ystglass yststairs ystcircle ystpiano yihroad e4 engdrive2 e40706 office ridgebus green erc lkfoyer riady oculus riadycafe flavours'.split(' '),
 ntu:'arccourt lwnentry arcgarden arcdeck ntrade nshops lwnhall lwnread lwnlevel garden heritage chcwell nanyanglake circlebend hivecourt gaia gaiaeast waterfall lakebench'.split(' ')
};
function searchIndex(k){
 if(finder.has(k))return finder.get(k);
 const entries=[],used=new Set();
 const add=(item,text)=>{
  if(item.kind==='walk'&&photoWalks[k]?.includes(item.walk))text=[...text,'五校漫步'];
  item.fields=text.filter(Boolean).map(folded);
  item.raw=text.filter(Boolean).join(' ').normalize('NFKC').toLowerCase();
  entries.push(item)
 };
 const code=schools[k],data=maps[k];
 if(k==='nwpu')for(const [walk,[name,x,z]]of Object.entries(WalkIn.points[k])){
  add({k,kind:'walk',walk,name,x,z,sub:'长安校区 · 步行到这里'},[name,walk,'长安校区漫步',walk==='qixiang'?'黑天鹅 观鸟 湖边木栈台 天鹅 Swan':''])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lkdino","LKCNHM","自然历史博物馆","李光前","dinosaur Prince Apollonia Twinky sauropods 恐龙 梁龙"],
  ["lkdesk","LKCNHM","自然历史博物馆","李光前","访客中心 手册 ticket museum desk"],
  ["lkfoyer","LKCNHM","自然历史博物馆","李光前","foyer entrance 入口"],
  ["lkcast","LKCNHM","自然历史博物馆","李光前","菊石 ammonites fossil 螺旋"],
  ["lkbloom","LKCNHM","自然历史博物馆","李光前","Rafflesia 雨林 大王花"],
  ["lkwalk","LKCNHM","自然历史博物馆","李光前","进馆 步行 entrance museum"],
  ["lkback","LKCNHM","自然历史博物馆","李光前","步行 返程 广场"],
  ["lkwhale","LKCNHM","自然历史博物馆","李光前","Jubi Lee Jubilee Whale sperm whale 鲸骨 抹香鲸"],
  ["lkribs","LKCNHM","自然历史博物馆","李光前","Jubi Lee ribs 抹香鲸 肋骨"],
  ["lkreef","LKCNHM","自然历史博物馆","李光前","珊瑚礁 reef 鱼群 珊瑚"],
  ["lkwings","LKCNHM","自然历史博物馆","李光前","昆虫 蝴蝶 butterfly"],
  ["lkseawalk","LKCNHM","自然历史博物馆","李光前","步行 恐龙 鲸骨 抹香鲸"],
  ["lkseaback","LKCNHM","自然历史博物馆","李光前","返程 步行 恐龙 鲸骨"],
  ["lkheritage","LKCNHM","自然历史博物馆","李光前","夹层 灯光 恐龙 俯瞰 Heritage Gallery"],
  ["lkturtle","LKCNHM","自然历史博物馆","李光前","1883 Siglap 棱皮龟 leatherback turtle"],
  ["lkdrawer","LKCNHM","自然历史博物馆","李光前","标本 抽屉 蝴蝶 archive drawers"],
  ["lkbalcony","LKCNHM","自然历史博物馆","李光前","夹层 恐龙 投影 观景"],
  ["lkloftwalk","LKCNHM","自然历史博物馆","李光前","标本 旋梯 步行 夹层"],
  ["lkloftback","LKCNHM","自然历史博物馆","李光前","旋梯 步行 返程"],
  ["lkbridgewalk","LKCNHM","自然历史博物馆","李光前","步行 夹层 长楼梯 珊瑚礁"],
  ["lkbridgeback","LKCNHM","自然历史博物馆","李光前","步行 长楼梯 返程 珊瑚礁"],
  ["hallwalk","Tembusu","Acacia","UniversityTown","DiningHall","南餐厅","书院","步行","沙盘"],
  ["hallback","Acacia","Tembusu","返程","南餐厅","工作坊"],
  ["stagewalk","Tembusu","Amphitheatre","BoxOffice","看台","话筒","户外","舞台","导航"],
  ["stageback","Tembusu","BoxOffice","返程","舞台","放映室"],
  ["grovewalk","Acacia","Cinnamon","WestLearnLobe","SouthLearnLobe","庭院","写作","多媒体","导航"],
  ["groveback","Acacia","Cinnamon","返程","南翼","树池"],
  ["forumwalk","Tembusu","Forum","多用途厅","阶梯","论坛","前排","步行"],
  ["forumback","Tembusu","Forum","返程","外阶"],
  ["tembusu","TembusuCollege","香灰莉木","书院","东门","学院","学生宿舍"],
  ["tctower","TC","Tembusu","双翼","书院","塔楼","白楼"],
  ["tcfoyer","Tembusu","Lobby","门厅","前台"],
  ["tclounge","CommonLounge","Tembusu","休息室","公共","沙发"],
  ["tcsofa","Tembusu","扶手椅","入座","休息"],
  ["tcbox","TheBoxOffice","Tembusu","投影","放映室","休息室"],
  ["tcgame","Tembusu","桌上足球","foosball","tabletop","BoxOffice","小游戏","双杆"],
  ["tcwest","Tembusu","西廊","连桥","露天舞台"],
  ["tcstage","Amphitheatre","Tembusu","舞台","下沉庭院"],
  ["tcaudience","Tembusu","户外剧场","舞台","观众席"],
  ["tcmic","Tembusu","户外舞台","麦克风","话筒"],
  ["tccourt","Tembusu","舞台","仰望","塔楼"],
  ["tcunder","Tembusu","Amphitheatre","白桥","桥下","连廊"],
  ["tcwll","Tembusu","WestLearnLobe","西翼","入口"],
  ["tclib","ReadingRoom","Tembusu","阅览室","书墙","紫色","图书馆"],
  ["tcnote","ReadingRoom","书院小记","Tembusu","翻书","阅读","自习"],
  ["tclibdoor","Tembusu","ReadingRoom","门口"],
  ["tcabbey","TheAbbey","Tembusu","排练室","乐队","音乐室"],
  ["tcdrum","Tembusu","TheAbbey","架子鼓","排练","鼓"],
  ["tckeys","Tembusu","TheAbbey","琴","键盘","乐器"],
  ["tcoasis","Oasis","Tembusu","安静","冥想","壁画"],
  ["tcroof","Tembusu","WestLearnLobe","天台","屋顶","露台"],
  ["tcbench","Tembusu","天台","屋顶","座位","书桌"],
  ["tcmph","Tembusu","MPH","MultiPurposeHall","多用途厅","论坛","入口"],
  ["tcentry","Tembusu","Forum","论坛","玻璃门","入口"],
  ["tcforum","Forum","Tembusu","论坛","演讲","多功能厅"],
  ["tcflags","Forum","Tembusu","彩旗","观众","软椅","论坛"],
  ["tctalk","Tembusu","Forum","入座","前排","座椅"],
  ["tclectern","Tembusu","Forum","嘉宾","主讲席","论坛"],
  ["southdining","UTown","SouthDiningHall","Tembusu","Acacia","南餐厅","书院","食堂"],
  ["southhall","SouthDiningHall","Tembusu","Acacia","长桌","木顶"],
  ["southline","UTown","南餐厅","自助","餐档"],
  ["southfood","UTown","南餐厅","Asian","中餐","海南鸡饭","取餐"],
  ["southnoodle","UTown","南餐厅","Noodles","鱼丸米粉","汤面","取餐"],
  ["southvege","UTown","南餐厅","Vegetarian","素食","取餐"],
  ["southseat","Tembusu","Acacia","南餐厅","入座","就餐"],
  ["southtray","UTown","南餐厅","托盘","餐盘","回收"],
  ["southstairs","SouthDiningHall","Tembusu","Acacia","书院","餐厅","台阶"],
  ["acacia","AcaciaCollege","CinnamonWing","USP","肉桂","相思","书院","入口"],
  ["acdesk","AcaciaCollege","Cinnamon","服务台","前台","大厅"],
  ["aclab","Acacia","创意空间","CoLab","工作坊","沙盘"],
  ["acmodel","Acacia","书院","模型","沙盘","建筑"],
  ["aclounge","Acacia","StudentLounge","休息区","电影"],
  ["acmovie","Acacia","沙发","入座","休息室","电影"],
  ["acnook","Acacia","书角","豆袋","休息区"],
  ["acav","Acacia","学院","书院","树下","长椅","坐下"],
  ["acwalk","Acacia","LearnLobe","外廊","连廊"],
  ["acfront","Acacia","楼梯","下沉庭院","木平台"],
  ["accourt","Acacia","Cinnamon","Courtyard","下沉庭院","露天","弧形","座台"],
  ["acarc","Acacia","庭院","树荫","座位"],
  ["acwest","Acacia","WestLearnLobe","旧USP","西楼","书院","教学翼"],
  ["acpass","Acacia","SouthLearnLobe","肉桂","教学翼","南楼","连桥"],
  ["acread","Acacia","Cinnamon","ReadingRoom","阅读","南学习翼"],
  ["acbooks","Acacia","Cinnamon","ReadingRoom","书架","书桌"],
  ["acbean","Acacia","懒人沙发","豆袋","阅读","休息"],
  ["acwrite","WritingCentre","Acacia","USP","写作中心","旧址"],
  ["acqr","Acacia","QRC","MultimediaLab","多媒体教室","电脑室","旧址"],
  ["acpc","Acacia","QRC","MultimediaLab","电脑座","入座"],
  ["acseminar","SeminarRoom","Acacia","WestLearnLobe","研讨教室"],
  ["acproject","ProjectSpace","Acacia","展板","教学翼"],
  ["ctph","Acacia","Cinnamon","CTPH","ChuaThianPohHall","入口","蔡天宝","多用途厅"],
  ["ctpham","CTPH","ChuaThianPohHall","羽毛球","双场"],
  ["ctphbench","Acacia","CTPH","木看台","羽毛球","入座"],
  ["captcourt","CAPT","爱丽丝彼得陈学院","庭院","College","Alice","Peter","Tan","Courtyard","遮阳伞"],
  ["captparasol","CAPT","Red","Parasol","木桌","红伞","庭院","休息"],
  ["capteast","CAPT","主入口","8","CollegeAvenueEast","东门"],
  ["captgate","CAPT","标识","校牌","广场","雨棚"],
  ["captbermuda","CAPT","零食","自动售货机","Bermuda","Triangle"],
  ["captseed","CAPT","TheFlyingSeed","书院","客厅","学生休息室","一楼"],
  ["captprint","CAPT","TheFlyingSeed","打印机","打印角","电脑"],
  ["captmail","CAPT","Mailroom","邮局","信箱","一楼"],
  ["captread","CAPT","ReadingRoom","一楼","阅读室"],
  ["captstair","CAPT","户外楼梯","B1","下沉","主题活动室"],
  ["captblack","CAPT","B1","TR2","BlackBox","音乐室","鼓组","排练"],
  ["captpiano","CAPT","键盘","乐队","B1","TR2"],
  ["captbake","CAPT","B1","TR1","TheWorkshop","烘焙","厨房"],
  ["captarena","CAPT","游戏室","B1","TR3","TheArena","桌球"],
  ["cappool","CAPT","游戏","台球","桌球","billiards","pool","sixball"],
  ["capkick","CAPT","游戏","桌上足球","桌式足球","foosball"],
  ["captlift","CAPT","电梯","Lift","去","17楼","6楼","12楼","B1"],
  ["capttea","CAPT","2楼","MasterCommons","二楼","茶会","客厅"],
  ["captsix","CAPT","自习室","StudyRoom","6楼","六楼"],
  ["capttwelve","CAPT","自习室","StudyRoom","12楼","十二楼"],
  ["captview","CAPT","17层","十七楼","高层","风景","远眺","视野"],
  ["capthall","CAPT","MPSH","体育馆","多功能厅","羽毛球","篮球"],
  ["captbench","CAPT","MPSH","体育馆","看台","休息"],
  ["captpass","CAPT","SportsHall","体育馆","入口"],
  ["capsr1","CAPT","SR1","讨论室","研讨室","教室","SeminarRoom1"],
  ["capsr2","CAPT","SR2","讨论室","研讨室","教室","SeminarRoom2"],
  ["rc4main","RC4","第四书院","入口","ResidentialCollege4","CollegeAvenueEast"],
  ["rc4sign","RC4","双翼","第四书院","入口","招牌","雨棚"],
  ["rc4lobby","RC4","第四书院","一楼","Lift","书院门厅"],
  ["rc4colo","RC4","COLO","电视","相册","公共客厅","CommonLounge"],
  ["rc4sing","RC4","COLO","卡拉OK","音响","karaoke"],
  ["rc4green","RC4","COLO","台球","桌球","pool"],
  ["rc4oasis","RC4","Oasis","放松","懒人沙发","绿洲"],
  ["rc4bean","RC4","Oasis","橙色沙发","休息","坐下"],
  ["rc4study","RC4","自习室","阅览","写作"],
  ["rc4work","RC4","电脑桌","活动室"],
  ["rc4stairs","RC4","户外","楼梯","下楼","庭院"],
  ["rc4games","RC4","台球","游戏室","虎鲸","壁画","海浪","GamesRoom"],
  ["rc4pool","RC4","台球","游戏","桌球","billiards","pool","六球"],
  ["rc4kicker","RC4","桌上足球","桌式足球","游戏","foosball"],
  ["rc4music","RC4","B1","MusicRoom","琴房","排练室"],
  ["rc4drum","RC4","音乐","鼓架","鼓手","乐队","互动"],
  ["rc4fitness","RC4","健身房","Gym","杠铃","卧推","跑步机"],
  ["rc4bakes","RC4","ThemedRoom4","B1","TR4","烘焙","厨房"],
  ["rc4lift","RC4","第四书院","电梯","Lift","四楼","八楼","十七楼","B1"],
  ["rc4read","RC4","二楼","讨论桌","阅读"],
  ["rc4aquila","RC4","Aquila","4楼","休息室"],
  ["rc4noctua","RC4","Noctua","8楼","客厅","相册墙"],
  ["rc4draco","RC4","Draco","十七楼","17楼","客厅"],
  ["rc4view","RC4","Draco","观景窗","高层","17楼","远眺"],
  ["rc4fair","RC4","迎新","社团","体育馆","五面旗","多功能厅","HouseFair","MPSH"],
  ["rc4court","RC4","MPSH","活动","迎新","入口"],
  ["rc4flags","RC4","院旗","吊旗","灯架","Aquila","Noctua","Ursa","Leo","Draco"],
  ["rc4booth","RC4","HouseFair","同学","迎新","摊位"],
  ["rc4stand","RC4","MPSH","场边","看台","休息"],
  ["northhall","CAPT","RC4","NorthDiningHall","北餐厅","天窗","吊扇"],
  ["northglass","RC4","CAPT","玻璃天窗","大吊扇","大厅"],
  ["northstage","RC4","NorthDiningHall","晚会","OpenMic","舞台"],
  ["northmic","RC4","CAPT","开放麦","话筒","上台"],
  ["northdeck","CAPT","餐厅外廊","长廊","临街","露台"],
  ["northseat","RC4","CAPT","北餐厅","入座","长桌"],
  ["northfood","RC4","CAPT","北餐厅","取餐","吃饭","中餐","海南鸡饭"],
  ["northnoodle","RC4","CAPT","北餐厅","汤面","鱼丸米粉"],
  ["northvege","RC4","CAPT","北餐厅","素食","取餐","蔬菜"],
  ["northcurry","RC4","CAPT","北餐厅","印度风味","咖喱饭"],
  ["northmalay","RC4","CAPT","北餐厅","马来风味","椰浆饭"],
  ["northtray","RC4","CAPT","北餐厅","收盘","归还","回收","餐盘"],
  ["pinewalk","CAPT","RC4","体育馆","串门","多功能厅","穿过北餐厅","步行","导航"],
  ["pineback","迎新会","旗帜","步行","反向","CAPT","MPSH","导航"],
  ["orchidwalk","RC4","门厅","台球","桌球","楼梯","导航","步行"],
  ["orchidback","RC4","B1","上楼","客厅","导航","台球"],
  ["chefwalk","RC4","北餐厅","取餐","导航","取餐台","吃饭"],
  ["chefback","RC4","导航","北餐厅","取餐台","第四书院","门厅"],
  ["seedwalk","CAPT","飞行种子","学生休息室","烘焙","导航","步行"],
  ["seedback","CAPT","步行","导航","B1","烘焙","一楼","客厅"],
  ["shelfback","食堂","C4","步行","返程","午餐"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["tahirback","返程","经食堂","MD1","18301","导航"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["tahirwalk","Tahir","医学院","站台","MD1","路线","导航","18301"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt28road","120","LT28","LowerKentRidgeRoad","车道","科学大道","路口"],
  ["lectwalk","去讲堂","上课","导航","蓝柱","连廊","步行"],
  ["lectback","去车站","站台","返程","LT27"],
  ["shelfwalk","书架","导航","步行","MSL","LT29","去图书馆"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt27","LimSengTjoe","LectureTheatre27","LT27","外墙","理学院","书店"],
  ["lt27up","LT27","楼梯","门厅","上台阶"],
  ["lt27back","玻璃门","高区","入口"],
  ["lt27rear","后排","扇形","前排","讲台"],
  ["lt27view","听课","630","seats","投影","入座"],
  ["lt27curve","浅木","绿椅","台阶","弧顶"],
  ["lt27front","前排阶梯","折叠桌"],
  ["lt27pod","讲台","演讲台","投影仪"],
  ["lt27talk","投影","座谈会","幻灯片"],
  ["lt27seat","圆桌","嘉宾入座","沙发"],
  ["lt27entry","Foyer","前门","投影入口"],
  ["foswalk","黄色顶棚","导览","18301"],
  ["fosbanner","入口","FOYER","FACULTYOFSCIENCE"],
  ["fosmeet","休息区","门厅","长桌","LT28"],
  ["fostable","休息","长桌","自习"],
  ["foslink","走廊","风扇","栏杆","食堂"],
  ["foscan","楼梯","食堂","出口","LT27"],
  ["foslib","MSL","图书馆","通道"],
  ["foscross","MSL","落客区","过街","人行横道"],
  ["lt28","LectureTheatre28","入口","讲堂"],
  ["lt28rear","阶梯教室","300","后排"],
  ["lt28view","讲堂","听课","入座","演示"],
  ["lt28talk","上课","讲台","幻灯片"],
  ["lt29","LT29","教室","入口","LectureTheatre29"],
  ["lt29rear","230","seats","后排"],
  ["lt29view","阶梯教室","入座","过道"],
  ["lt29talk","演示厅","讲台","投影"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["s16hybrid","S160306","Hybrid","白板","拼桌","理学院"],
  ["s16pod","拼桌","分组","自习","桌边"],
  ["s16solo","S160307","绿椅","独立课桌","三层"],
  ["s16lab","S160598","Seminar","窗帘","分组","蓝椅","5F","五楼"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt27stop","巴士","18301","Science","Drive","LowerKentRidgeRoad","BusStop","候车亭"],
  ["lt27wait","候车","等车","公交车站"],
  ["sciword","Science","Faculty","草坪","心形","橘心","理学院"],
  ["s16loop","ScienceDrive1","Carpark10","10号","停车场"],
  ["s16","S16","Science","Faculty","of","Science","理学院","LT31","统计","数学","科学讲堂"],
  ["s16porch","DropOff","ScienceAuditorium","红砖","落客","车道"],
  ["s16door","门厅","Faculty","入口"],
  ["s16lift","L1","Lift","Level1","一楼","三楼","五楼","九楼","电梯"],
  ["s16stairs","楼梯","Stairs","S16-02","C4"],
  ["s16link","二楼","TheFrontier","过街","走廊","雨棚"],
  ["s16food","ScienceCanteen","C4","走廊","往食堂"],
  ["s16ramp","AccessibleRoute","Ramp","坡道","LT27","TheFrontier","MD1","近路"],
  ["s16turn","折返","坡道","有盖","通道"],
  ["s16east","食堂","东门","走廊"],
  ["s16blue","理学院","五楼","5F","Dean","Faculty"],
  ["s16nine","九楼","Lobby","Reception","9F","波纹"],
  ["s16desk","Faculty","of","Science","九楼","接待台"],
  ["s16meet","S16-09-04","S160904","MeetingRoom","会议室","九层"],
  ["s16table","会议桌","入座","会议厅"],
  ["lt31","Auditorium","LectureTheatre31","S16-03","LT31","3楼","三层"],
  ["lt31blue","阶梯教室","蓝椅","前排"],
  ["lt31view","入座","LectureTheatre31","第六排","看投影"],
  ["lt31rear","后排","讲堂","阶梯","科学"],
  ["lt31talk","投影","开讲","讲台","科学讲堂"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["frontier","ScienceCanteen","C4","Frontier","理科","食阁","露台","餐厅"],
  ["frarcade","外廊","主入口","草坪","MD1"],
  ["frgreen","FrontierGreen","草坪","教学绿地","学术绿地"],
  ["frfood","食堂","档口","菜单","美食"],
  ["frjuice","鲜榨果汁","水果","Fruit","Juice"],
  ["frchicken","鸡饭","白切鸡","海南","烧鸡","点餐"],
  ["frmeal","食堂","午饭","用餐","就餐"],
  ["frtray","还餐具","餐盘","回收","TrayReturn"],
  ["frtables","主厅","大厅","聚餐","吃饭"],
  ["frcool","空调餐厅","空调食堂","Aircon"],
  ["frrice","台湾饭","卤肉饭","台式饭"],
  ["frseat","靠窗","午餐","空调","小桌"],
  ["frlift","理学院食堂","电梯","一楼","Lift"],
  ["frsky","天窗","庭院","采光井"],
  ["frstair","楼梯","二楼连廊"],
  ["frloft","上层","回廊","天井","绿植"],
  ["frmpr","C40201","MPR","多功能厅","多功能室","Multipurpose"],
  ["frhall","开放日","活动厅"],
  ["frclub","PitStopScience","休息室","入口"],
  ["frpit","PitStop","PitStopScience","理学院休息区","圆亭","木条"],
  ["frsun","黄色座椅","沙发","休息"],
  ["frpairs","小游戏","翻翻看","翻牌","记忆","配对"],
  ["frstudy","学习区","study","cluster","电脑","自习"],
  ["frlock","储物柜","二楼","连廊"],
  ["frgarden","平台","屋顶","草坡","花园","观景"],
  ["frbridge","桥上看食堂","绿桥","露台","Bridge"],
  ["frspan","高架","绿廊","连桥","有盖步道"],
  ["frbranch","横廊","MD7","枝廊"],
  ["frsteps","MD4","台阶","草坪"],
  ["frbelow","桥下","垂藤","近景"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["md1","TahirFoundationBuilding","MD1","翁俊民","科学通道","门廊","医学院","大台阶"],
  ["mdfront","铜色幕墙","竖向遮阳板","ScienceDrive2","塔楼","门前广场"],
  ["mdporch","悬挑雨棚","落客区","横向百叶","楼梯入口"],
  ["md1door","平层","入口","进楼","电梯方向","门厅"],
  ["md1entry","自动门","电梯间通道","大厅","楼内"],
  ["md1seat","等候椅","等候区","红色","坐下"],
  ["mdlift","电梯","医学院","垂直交通","讲堂","三楼"],
  ["mdstep","大楼梯","阶梯入口","二楼"],
  ["mdsecond","二层露台","俯瞰","二楼楼梯"],
  ["mdlink","2F","雨棚","玻璃长廊","MD2","连接"],
  ["mdup","三楼步梯","手扶","楼梯板","走到LT37"],
  ["mdlanding","LT37方向","三楼","电梯外","楼梯上方"],
  ["mdwing","LearningWing","KwanImThongHoodChoTemple","教学区","观音堂","LT37方向"],
  ["mdhex","红地毯","六边形","黄","红橙","讲堂入口"],
  ["lt37","LectureTheatre37","LT37","350座","医学院","大讲堂","红座椅"],
  ["lt37view","坐下","听课","观众席","G排","讲堂中间"],
  ["lt37rear","后排","放映","白板","俯瞰"],
  ["lt37stage","讲台","木饰面","麦克风","投影","讲堂音响"],
  ["lt37talk","投影仪","讲台视角","图片导览","切幻灯片"],
  ["s9look","WetScienceBuilding","S9","湿实验楼","湿科学大楼","图解","玻璃幕墙","草坪"],
  ["s9corner","S9","白色边框","百叶","玻璃","蓝色","立面"],
  ["s9porch","S9","玻璃盒子","底层","通廊"],
  ["s9pass","MD1","MD4","S9","雨棚","上坡","车道","弯道"],
  ["md4a","MD4A","MD4","端墙","百叶","遮阳板"],
  ["md4pair","MD4","窗带","医学院","玻璃幕墙"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["msl","MSL","Medicine+Science","MedicineScienceLibrary","医学图书馆","科学图书馆","弧形幕墙","正门","地标"],
  ["mscross","MSL","入口","斑马线","MedicalDrive","过街"],
  ["msgate","MSL","主入口","MainEntrance","自动门","MedicineScience"],
  ["msrear","LT29","MSL","后门","落客点","盲道","车道","Dropoff"],
  ["msback","MSL","EntranceII","旋梯","入口","雨棚","LT29"],
  ["mswhite","MSL","螺旋楼梯","Atrium","SpiralStaircase","中庭","白色楼梯"],
  ["mscafe","MSL","GoodDayCafe","GoodDay","咖啡厅","咖啡店","咖啡","点餐"],
  ["msboard","MSL","LED","数字展厅","展览","电子屏","入口"],
  ["mslab","MSL","DigitalScholarshipLab","数字实验室","工作站"],
  ["msreturn","MSL","还书","Bookdrop","归还","图书"],
  ["mslift","MSL","电梯","PL1","Lift","升降机"],
  ["msdesk","MSL","图书馆助理","LibraryDesk","咨询台","数字前台","借阅"],
  ["msstacks","MSL","书架","书库","书丛","RBR","Collections","借书","藏书区"],
  ["mscheck","MSL","自助借书","自助借还","SelfCheck","机器","借阅"],
  ["msreading","MSL","藏书区","读书","靠窗","书桌"],
  ["mspods","MSL","隔板","24h","24小时","Olive","Pods","自习座位","自修室"],
  ["msrecord","MSL","RecordingRoom","录播间","绿幕","摄影棚","录音室","录影"],
  ["msedit","MSL","PostEditing","剪辑室","音频制作","视频剪辑"],
  ["msquiet","MSL","QuietZone","安静区","阅读","校园小记"],
  ["msblue","MSL","蓝色隔板","阅览","阅读区","自习区","StudyCarrel"],
  ["msglass","MSL","自修","阅读区","窗户","玻璃窗","景观"],
  ["mscascade","MSL","TheCascade","Cascade","阶梯","大台阶","橙色","看台"],
  ["msroom3","MSL","DiscussionRoom","小组讨论","讨论间","研讨室"],
  ["msgroup","MSL","GroupStudy","小组学习","共学","长桌"],
  ["mstop","MSL","天窗","Cascade","平台","挑空","TheCascade"],
  ["mslounge","MSL","研讨区","休息室","StudyLounge","红色单椅"],
  ["msroom4","MSL","DiscussionRoom1","讨论间1","讨论室","小组会议","研讨间"],
  ["mshall4","MSL","讨论区","研讨间","玻璃门","走廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cbcerebro","COM1","二楼","02-05","课室","Cerebro"],
  ["cbround","COM1","二楼","02-05","圆背椅","讲台"],
  ["cbclass","COM1","02-06","大屏幕","Seminar","Room","1","研讨课"],
  ["cbstudio1","COM1","Seminar","Room","1","听课","入座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cbstudiogate","COM1","L1","Robotics","Living","Studio","机器人","研究室","走廊"],
  ["cbprint","COM1","B1","打印机","打印区","Printing"],
  ["cbprintup","COM1","打印","一楼","学习区","L1"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cbplone","COM1","PL1","B12","机房","地下","Programming","Lab","1","一体机"],
  ["cbpltwo","COM1","B09","PL2","机房","地下","Programming","lab","2"],
  ["cbdesk1","COM1","B1","Lab1","机位","入座","一体机"],
  ["cbdesk2","COM1","B1","Lab2","机位","入座","电脑"],
  ["cbsection","COM1","PL1","B1","Lab","1","后排","机房","投影"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cbdown","COM1","B1","学生自习区","地下学习区","楼梯","通高窗"],
  ["cblook","COM1","L1","Student","area","窗边","楼梯","B1","自习区"],
  ["cbstudy","COM1","地下","圆头学习桌","自习区","Student","Area","Basement"],
  ["cbseat","COM1","地下","靠窗","空座","入座","自习","B1"],
  ["cblift","COM1","B1","机房","自习","电梯"],
  ["cbhall","COM1","B1","入口","电梯","楼层","一楼","地下学生自习区"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ccside","COM2","COM1","通道","楼梯"],
  ["ccglass","COM2","通道","学生社团","玻璃门","连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ccschool","Computing","Drive","COM1","玻璃门","计算机楼","正门","楼梯","Level","2","步行","导航"],
  ["ccgate","COM2","Computing","2","计算机学院","校门","入口","小卖部","门廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ccshop","LT16","Cold","Cool","Spot","小卖部","社团","COM2","咖啡","学生"],
  ["ccorder","COM2","点餐","咖椰吐司","奶茶","水果","咖啡","LT16"],
  ["cctable","Cool","Spot","桌子","座位","吃点心"],
  ["ccreturn","Cool","Spot","回收台","盘子","BIZ2"],
  ["ccprint","BIZ2","COM2","LT17","LT19","打印机","打印角","路线卡","print"],
  ["ccwalk","LT17","到","LT16","小卖部","打印","导航","步行","路线","卡","课间"],
  ["ccback","Cool","Spot","回","打印机","LT19","教室","课间","步行"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cclift","COM2","B1","电梯","Level","1","2","3","4","BIZ2"],
  ["ccbridge","Computing","2","连廊","COM1","计算机学院"],
  ["ccfoyer","Computing","计算机楼","LT17","LT19","Foyer","门厅","上层"],
  ["ccb1","COM2","Basement","1","地下层","过道","低层"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt17","LT","17","Lecture","theatre","讲堂","计算机学院","商学院","楼梯","阶梯","课室","LT17"],
  ["lt17desk","演示","投影幕","讲台","课程","LT17"],
  ["lt17seat","LT17","座位","中排","讲堂","课室","入座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt16","LT","16","Lecture","theatre","讲堂","计算机学院","商学院","楼梯","阶梯","课室","LT16"],
  ["lt16desk","演示","投影幕","讲台","课程","LT16"],
  ["lt16seat","LT16","座位","中排","讲堂","课室","入座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hsflat3","3-2","平地课室","直排桌","研讨室","HSS","三楼"],
  ["hsflat4","4-1","四楼","平地教室","HSS","商学院","研讨室"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bbclass","5-11","5","11","511","商学院","五楼","双屏","投影","seminar","room"],
  ["bbfront","研讨室","5-11","5/11","投影","白板","讲台","BIZ2"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bizreturn","回商学院","The","Terrace","食堂","BIZ2","四楼","社团","步行","LT19"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bizwalk","去食堂","鸡饭","咖啡","The","Terrace","商学院","BIZ2","四楼","步行","餐盘","LT19"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seadoor","The","Terrace","食堂","BIZ2","入口","连廊","商学院","南侧","食堂"],
  ["seatea","The","Terrace","BIZ2","饮料","空座","入座","窗边"],
  ["seahome","COM3","走廊","LT19","回商学院","BIZ2","食堂"],
  ["seatree","The","Terrace","食堂","饭堂","树下","圆顶","入口"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ltrear","BIZ2","L4","LT19","后门","讲堂","门牌"],
  ["ltterrace","LT19","通往","COM3","The","Terrace","食堂","连廊"],
  ["ltwest","LT18","后门","3层","BIZ2"],
  ["ltcomp","LT19","通往","COM2","4楼","BIZ2"],
  ["ltsteps","LT19","COM2","B1","楼下","走廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt19","Lecture","Theatre","19","LT","19","商学院","阶梯","讲堂","课堂","计算机","课室"],
  ["lt19desk","LT19","讲台","投影","幕布","路线","导览"],
  ["lt19seat","LT19","入座","课室","讲台","中排"],
  ["lt19foyer","LT19","拱顶","大厅","玻璃","讲堂","低层连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt18","Lecture","Theatre","18","LT","18","教学楼","商学院","阶梯教室","讲堂","课堂","自习"],
  ["lt18desk","LT18","投影","讲台","幕布","导览","HSS"],
  ["lt18seat","LT18","入座","座位","中排","讲座"],
  ["lt18way","LT18","入口","门牌","BIZ2","二层"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hsway","HSSML","商学院","3楼","LT18","图书馆","连廊","BIZ2"],
  ["bbsky","HSSML","连廊","绿化","庭院","俯瞰","LT18"],
  ["bbjoin","去","HSSML","3","BIZ2","2","商学院","LT18","走廊","连廊","电梯"],
  ["bbsit","BIZ2","L2","长椅","连廊","室外","花园","休息"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bbinez","Inez","迎新","学生社团","聊天","活动"],
  ["bbalia","Alia","候车","Opp","HSSML","站台","聊天","车站","乘车"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bbseat","The","Pulse","休息室","窗前","沙发","坐下","Jocelyn"],
  ["bbtalk","BIZ2","等车的学生","候车","校园巴士","Kai","问路"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bbclub","L4","学生社团","商学院","活动室","俱乐部","四楼","入口"],
  ["bbinside","Inez","社团","同学","讨论","活动"],
  ["bbpulseup","上楼","楼梯","五层","本科","BIZ2","The","Pulse"],
  ["bbpulse","Business","Undergraduate","Lounge","The","Pulse","BIZ2","5-16","学生休息区","5楼"],
  ["bbsofa","Jocelyn","休息室","讨论","本科生","The","Pulse","BIZ2"],
  ["bboffice","BBA","Office","本科办公室","5","楼","NUS","商学院","学生服务"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bbnlift","BIZ2","图书馆","教学翼","电梯"],
  ["bb2","BIZ2","二层","通往","HSSML","韩瑞生","图书馆","LT18"],
  ["bb3","BIZ2","三层","商学院","COM2","LT19"],
  ["bb4","BIZ2","四层","商学院","计算机","COM2"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["biz2","BIZ","2","Business","School","商学院","路牌","巴士","商科","青年","楼"],
  ["bbwait","BIZ2","Bus","Stop","巴士站","公交","车站","长椅"],
  ["bbopp","Opp","Hon","Sui","Sen","Memorial","Library","HSSML","Bus","Stop","车站","巴士","商学院","对面","车站","坐下"],
  ["bbunder","Business","Link","车道","穿楼","公交","车站","道路"],
  ["bbdoor","商学院","BIZ2","门厅","商科","一楼","巴士站"],
  ["bbalift","BIZ2","主楼","电梯","Business","Link"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hspods","Study","Pods","自习","讨论","学习区","三层","商学院"],
  ["hsgreen","Green","2","私人隔间","自习","HSS"],
  ["hsdesk","上机","HSS","三楼","图书馆","公共电脑"],
  ["hsmba","HSS","门禁","MBA","三楼","休息室"],
  ["hsmsc","HSS","门禁","MSc","四层","休息室"],
  ["hshub","Open","Discussion","HSS","讨论区","自习室","商学","图书馆"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hsseminar","商学院","HSS","研讨室","Seminar","Room","75","课桌"],
  ["hsroom4","HSS","商学院","4","楼","Seminar","四楼","讲台","讲座","研讨课"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hsrag","RAG","商学","活动","花车","展廊","图录","HSS","2F"],
  ["hsart","BizRAG","Receiving","and","Giving","三楼画廊","展览","商学院"],
  ["hsbridgebooks","连桥","HSS","书桌","2F","读书","同学"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["tomoro","咖啡店","TOMORO","COFFEE","商学院","藏书","自习室","HSS","二楼"],
  ["hsorder","咖啡","点单","取餐","Coffee","TOMORO"],
  ["hstable","TOMORO","Coffee","休息","吃饭","桌椅","座位"],
  ["hsreturn","TOMORO","咖啡","回收","餐盘"],
  ["hscafe2","2层","休息区","沙发","咖啡厅","商学院","休闲"],
  ["hsmural","TOMORO","咖啡","彩绘","墙","杯子"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hscollection","HSSML","Collection","图书馆","藏书区","书库","Reserve","RBR"],
  ["hsbooks","HSSML","书架","翻阅","校园手记","RBR","读书"],
  ["hskiosk","HSSML","自助","借阅","还书","借书","阅读","校园手记"],
  ["hsquiet","Quiet","Study","Area","图书馆","预约","安静自习","01","08","书桌"],
  ["hsstudy","MPR","Multi","Purpose","Room","小组讨论","木桌","自习室"],
  ["hsglass","自习区","图书馆","玻璃门阅览室"],
  ["hssign","HSSML","西花园","馆名","棕榈","大字","Hon","Sui","Sen"],
  ["hsstairs","L1","台阶","图书馆","咖啡馆","自习室","楼梯"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["hssml","商学院","HSSML","Hon","Sui","Sen","Memorial","Library","HSS","韩瑞生","纪念","图书馆","西门"],
  ["hsentry","G","门厅","停车场","CP12","入口","门廊","落客","图书馆","HSS"],
  ["hslift","HSS-P1","电梯","藏书","自习室","2F","访客"],
  ["hsp2","HSS-P2","lift","elevator","2F","电梯"],
  ["hseast","Coffee","咖啡","TOMORO","二楼","HSS","EAST","电梯"],
  ["hsplaque","HSS","商学院","大厅","短楼梯","奠基","纪念"],
  ["mbbridge","天桥","HSSML","2F","BIZ","1","商学院","MRB","桥","图书馆","连廊"],
  ["hs2f","HSSML","BIZ1","2F","商学院","平台","连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["tengate","FASS","LT","10","LT10","AS4","一楼","讲堂入口"],
  ["tenramp","AS1","AS4","LT10","窄廊","斜坡","侧门"],
  ["tenweststairs","AS1","AS4","LT10","西侧连廊","台阶","阶梯"],
  ["as1lower","AS1","AS4","LT10","Level","2","lower","FASS","二楼","连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt10","LT10","Lecture","Theatre","10","LT","十号讲堂","第十","阶梯教室","心理学","AS4"],
  ["tenclock","时钟","投影","心理学","LT10"],
  ["tenproject","LT10","演示","投影","实验","讲台","讲堂","视觉"],
  ["tenchair","LT10","入座","桌椅","上课","讲座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["as4psy","心理学","系","接待处","Psychology","Department"],
  ["as4illusion","艾宾浩斯","错觉","展板","心理学","实验","图像","视觉","perception"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["as4lift","楼层","选层","AS4-P1","电梯","心理学系","Psychology","直梯"],
  ["as4drive","Driveway","下客","接驳","电梯","AS4","车道"],
  ["as4hall","FASS","AS4","文社学院","连廊","文社食堂","The","Deck"],
  ["as4deck","食堂","The","Deck","文社学院","AS4"],
  ["as4stair","Staircase","2","二号","楼梯","AS4"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["kggym","健身房","跑步机","训练区","器械","健身","运动","三楼","Treadmill"],
  ["kgbistro","露台","红伞","露天茶座","游泳池","咖啡","露天","花园"],
  ["kggymdoor","健身房","楼梯","三楼","健身中心"],
  ["kgweight","哑铃","训练凳","举重","健身房","力量训练"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["kgcourt","天台","网球场","KRGH","NUSS","网球","Alumni","House","Tennis"],
  ["kgcourtone","天台","网球场","球网","看台","Tennis","court","roof"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["kgcafe","NUSS","校友会所","咖啡馆","游泳池","餐厅","二楼"],
  ["kgtable","喝咖啡","窗边","餐厅","Café","休息"],
  ["kgorder","点餐","冰咖啡","松饼","池边餐厅","NUSS"],
  ["kgseat","躺椅","休息","游泳","红伞","泳池"],
  ["kgmatch","酒店","正立面","NUSS","空中泳池"],
  ["kgsun","健身房","校友会所","健身中心","玻璃窗","跑步机","gym","NUSS"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ridgewalk","酒店","客房","木平台","花园","泳池","庭院","空中花园","The","Ridge","NUS"],
  ["ridgeview","泳池","中庭","看台","The","Ridge","Hotel"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["kgswim","第五道","NUSS","游泳","计时","泳池","游泳池","50米","新加坡国立大学"],
  ["kgreturn","泳池","第五道","反向","游泳","NUSS"],
  ["kgpool","Swimming","Pool","露台","水面","50米","泳池","棕榈","NUSS"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["kggate","NUSS","Kent","Ridge","Guild","House","KRGH","校友会所","正门","门廊"],
  ["kgstair","NUSS","Guild","House","楼梯","弧形楼梯"],
  ["kgview","NUSS","回廊","连桥","校友会所"],
  ["kglounge","NUSS","大厅","沙发","休息厅","接待"],
  ["kglift","NUSS","KRGH","直梯","选层","泳池","网球场"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["shterrace","Alumni","Terrace","校友庭院","露台","过道","校友楼","NUSS"],
  ["shrings","The","Confluence","不锈钢","环","雕塑","五道环","校友露台"],
  ["shsquare","The","Faculty","Square","13","大理石","校友雕塑","纪念","校友庭院"],
  ["shupper","Link","Bridge","KRGH","NUSS","二楼","天桥","校友会所"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["shlook","校友楼","三楼","玻璃窗","楼下","大厅","观景窗"],
  ["shhistory","NUS","History","七个主题","校友","楼","沿革","1905","校史","展览","校史墙"],
  ["shmosaic","雕塑","水池","蓝色","水","毕业","校友会所"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["shbridge","Shaw","Foundation","Alumni","House","商学院","校友楼","四楼","天桥","BIZ1"],
  ["shlift","SFAH","电梯","校友楼","礼堂"],
  ["shdoor","校友楼","邵氏基金会","校友会所","新加坡国立大学","NUS","Alumni"],
  ["shwater","水景","The","Waterway","蓝色","马赛克","校友楼"],
  ["shstair","旋转楼梯","螺旋","楼梯","旋梯","校友楼"],
  ["shfoyer","Benefactors","Foyer","邵氏基金会校友楼","灯柱","题字","大厅"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["mbmural","Innovation","创意","彩绘","商学院","墙绘","滑翔机"],
  ["mbwalkway","商学院","桥下","架空","底层","通道","入口"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["mblab","Investment","Management","Trading","Lab","商学院","模拟","交易","实验室"],
  ["mbticker","BIZ1","行情屏","股票","模拟","教室"],
  ["mbsteps2","商学院","高架","楼梯","天窗","俯视","彩旗"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["mb24","Leong","Siew","Meng","Seminar","Room","2-4","商学院","教室","研讨室"],
  ["mblearn","案例","讲台","研讨课","讨论课","服务设计","2-4"],
  ["mbstudy","研讨室","课桌","白板","弧形座位"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["mbhistory","Heritage","Wall","Our","1961","1965","1987","2002","校史墙"],
  ["mbpods","Study","Pods","1","自习","隔间","红色"],
  ["mbpod2","Study","Pods","2","自习","彩色","蓝色"],
  ["mbstairs","楼梯","室内","广告牌","圆桌","吊旗"],
  ["mbupper","六层","楼梯","回廊","俯视","中庭","天窗"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["mrb","BIZ1","MRB","Business","School","Mochtar","Riady","Building","力宝","商学院","正门","金属字"],
  ["mbatrium","Atrium","商学院","大堂","中庭","楼梯","挑空"],
  ["mblift","商学院","电梯","阅览室","六楼","选层"],
  ["mbcareer","BIZCareers","Office","职业发展","办公室"],
  ["mbdonor","Donor","Wall","商学院","彩色玻璃"],
  ["mbinfo","接待","商学院","前台","Rachel"],
  ["mbspread","The","Spread","咖啡馆","商学院","拼接屏"],
  ["mborder","点餐","咖啡","松饼","贝果","The","Spread","菜单"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seaseminar","Seminar","Room","21","02-40","二楼"],
  ["seaorange","休息","橙色椅子","二楼"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seacycle","B3","自行车库","广场","车棚","Tess"],
  ["seabike","B3","自行车","停车场"],
  ["seacreek","B3","小桥","桥下","谷底","绿荫"],
  ["seawood","B3","木格栅","广场","吊扇"],
  ["seavalley","B3","楼梯","下客区"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seasign","COM3","门牌","下客处","Research","Link","11"],
  ["seaarrival","B1","主入口","玻璃门"],
  ["seaentry","B1","楼梯","电梯","门厅"],
  ["searoad","COM3","车道","架空层"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["searoof","Roof","花架","屋顶花园"],
  ["seapatio","格栅","日光","椅子","同学","露天"],
  ["seacover","圆形","玻璃","雨棚","楼梯入口"],
  ["searoofstep","L2","屋顶楼梯"],
  ["seasky","楼顶","天窗","圆顶","俯瞰","roof"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seahall","COM3","多用途厅","演讲","厅","Multipurpose","Hall"],
  ["seatalk","COM3","圆桌","研讨会","展示厅","学生"],
  ["seaglass","COM3","旋梯","玻璃窗","采光井"],
  ["seasocial","COM3","公共","门厅","采光井"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["comwalk","COM1","鸡饭","步行","走廊","点餐","计算机学院","食堂"],
  ["comreturn","COM3","回","COM1","正门","计算机学院","连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["seamakers","Makers@SoC","COM3","创客","工作坊","3D","打印"],
  ["seaprint","3D","Print","打印","04","纪念品"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["searice","鸡饭","Chicken","Rice","计算机学院","餐厅","档口"],
  ["seakopi","Kopi","Teh","咖啡","茶","食堂"],
  ["seapine","校园食堂","伞状灯盘","木饰回廊","档口"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["sealink","COM1","Link","COM3","雨棚","连廊"],
  ["seaspiral","COM3","楼梯","向上","spiral","stairs"],
  ["seab1","COM3","B1","共用门厅"],
  ["seawell","COM3","round","common","seats","glass","study","area","采光井","软椅"],
  ["sealift","COM3","Lift","屋顶花园电梯"],
  ["com3","The","Terrace","Canteen","计算机学院食堂","COM3","餐厅"],
  ["seadome","The","Terrace","天窗","COM3","食堂","圆顶"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["com1foyer","COM1","Level","2","Foyer","student","area","学习区","彩色柱子"],
  ["cerebro","Cerebro","SoC","COM1","02","05","课室"],
  ["com1chat","COM1","talk","Jamie","聊天"],
  ["com1desk","COM1","desk","入座自习"],
  ["com1case","COM1","timeline","展柜","计算机展","校史时间线"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["com1","COM1","School","of","Computing","计算机学院","13","Computing","Drive"],
  ["com1in","COM1","Lobby","glass","entrance","门厅"],
  ["com1history","COM1","校史","计算机展柜","电脑","History","display"],
  ["com1lift","COM1","Lift","电梯"],
  ["com1rail","COM1","foyer","阳台","俯瞰门厅"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lt9","LectureTheatre9","LT9","演讲厅","阶梯教室","文社讲堂"],
  ["lt9stage","讲台","投影","投影仪","课件","翻页"],
  ["lt9porch","LT9","讲堂后门","入口","连廊"],
  ["lt9row","LT9","座位","阶梯讲堂","中排","入座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["lunchwalk","去吃饭","导航","TheDeck","路线","AS6","AS1","午餐","lunchwalk"],
  ["bookwalk","回图书馆","导航","TheDeck","步行","CLB","AS1","AS6","bookwalk"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["deck","TheDeck","文社食堂","艺术与社会科学学院食堂","圆厅","FASSCanteen"],
  ["deckorder","TheDeck","选餐","点餐","午餐","饮料","印度香饭","印度风味"],
  ["deckseat","TheDeck","入座","座位","吃午饭","用餐"],
  ["deckreturn","餐盘","还餐具","TrayReturn"],
  ["deckgreen","TheDeck","二楼","餐厅","绿色吊顶","档口"],
  ["decklow","TheDeck","下层","南侧","露台"],
  ["deckhill","TheDeck","山坡","楼梯","入口","露台"],
  ["decklink","AS1","TheDeck","食堂连廊","LT9","LectureTheatre9"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["assteps","AS8台阶","大台阶","AS8入口阶梯"],
  ["astcr","烘焙坊","咖啡窗","TCR落地窗","咖啡馆窗边"],
  ["aswalk","AS8无障碍坡道","AS6方向","AS8L4坡道"],
  ["asbench","黄色长廊","黄色走廊","文社长桌","AS1有盖连廊"],
  ["as1","AS1","研讨室","文社学院","AS103"],
  ["as6","AS6","计算机","AS602","AS6通道"],
  ["asbridge","AS6连桥","图书馆连廊"],
  ["asforum","中央馆四楼入口","Forum上层"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["aslab","AS8电脑室","AS80201","AS8-02-01","ComputerRoom"],
  ["asart","AS8画廊","白墙画廊"],
  ["ascafe","咖啡馆入座","咖啡座"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["as8","AS8","文社学院","文社楼","FASS","行政楼","FacultyofArtsandSocialSciences"],
  ["asentrance","CLB站","中央馆巴士站","肯特岗路","AS8入口"],
  ["ascourt","白色中庭","AS8中庭","ASPATIO"],
  ["asramp","AS8坡道","AS8Ramps","无障碍坡道"],
  ["asview","街景露台","AS8露台","文社露台"],
  ["aslift","AS8电梯","文社楼电梯"],
  ["ascoffee","AS8咖啡馆","TCR","TheCoffeeRoaster","咖啡烘焙坊"],
  ["asbrew","咖啡师","咖啡吧台","AS8柜台","Kai"],
  ["asrest","PitStopFASS","AS8休息室","学生休息室","文社休息室"],
  ["aslink","AS8连廊","FASS连廊","文社连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["chlib","中文图书馆","中文馆","雲茂潮中文圖書館","云茂潮","WanBooSow","CHL","WBS"],
  ["chlreading","中文馆隔间","学习隔间","中文馆自习"],
  ["chlcase","中文馆特藏","东南亚特藏","csea"],
  ["clp3","LP3","中文馆电梯"],
  ["cltech","TechCentral","数字学术","实验室"],
  ["engbridge","天桥","工程桥","工程天桥","过街天桥","EngineeringBridge"],
  ["e4return","中文馆回E4","返回E4","中文馆导览"],
  ["librarywalk","中文馆导览","图书馆导览","E4过天桥","图书馆步行"],
  ["e5hall","东西长廊","E5一层","东西走廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cllift","中央图书馆电梯","CLB","Lift"],
  ["clforumlift","Forum","电梯","外廊","玻璃"],
  ["clfoyer","图书馆","红色沙发","书店","NUSCoop"],
  ["clguide","图书馆","导览","服务台","ServiceDesk"],
  ["bookbridge","书墙","内廊","珍本","书桥","书廊","珍本书墙"],
  ["clstudy","图书馆讨论区","图书馆三楼","讨论区","学习桌"],
  ["cldigital","图书馆四楼","数字学习空间","项目室","讨论室","数字学术"],
  ["clstack","图书馆五楼","主书架","馆藏","书架","校园手记"],
  ["clquiet","图书馆六楼","自习室","安静阅览","静读区","阅览室"],
  ["clpark","公园侧","楼梯","侧楼梯","CLB"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["tpwater","喷泉","水池","水庭","CREATE","广场","喷水池"],
  ["tpudon","乌冬面","木顶","餐厅","水庭","Udon","Don","Bar"],
  ["tphwang","韩国餐厅","韩餐","Hwang","Innovation"],
  ["tpsapore","Sapore","意大利餐厅","Research","Town","Plaza"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["finefood","UTown","餐厅","美食广场","食阁","FineFood","Fine","Food"],
  ["tplounge","TownPlaza","Spiral","staircase","旋转楼梯","旋梯","研讨室"],
  ["tpsr","SR3","SR8","SR9","SR2","研讨室","Seminar"],
  ["tplift","CREATE","电梯","升降机","lift"],
  ["skycreate","sky","gardens","CREATE","研究中心","花园","空中花园"],
  ["royals","bistro","royals","townplaza"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["erccafe","ERC","Learning","Cafe","Starbucks","UTown","星巴克","学习咖啡厅","草坪咖啡厅"],
  ["ercstudio","ERC","Radio","Pulze","校园电台","直播间","glass","radio","UTown"],
  ["ercbowl","ERC","Rain","Tree","木平台","树庭","环形木座","Tree","Deck","UTown"],
  ["ercstudy","ERC","The","Study","自习室","二层","图书","阅读","UTown"],
  ["ercview","ERC","Ian","Peony","Ferguson","Study","L3","三层","自习室","临窗","UTown"],
  ["erccourt","ERC","Rain","Tree","Atrium","庭院","中庭","回廊","雨树","UTown"],
  ["erclift","ERC","L1","lift","电梯","树庭电梯","UTown"],
  ["ercwest","ERC","Drop","Off","西侧","落客处","UTown"],
  ["nakfoyer","ERC","Ngee","Ann","Kongsi","Auditorium","NAK","红墙","长廊","义安公司礼堂","UTown"],
  ["nakstage","ERC","Ngee","Ann","Kongsi","Auditorium","舞台","讲台","UTown"],
  ["nak","Ngee","Ann","Kongsi","Auditorium","NAK","ERC","礼堂","报告厅","座位","UTown"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["teramp","TE连廊","TE三层连廊","E1连廊"],
  ["tegarden","岩石花园","石灯","RockGarden","BBQpit","烧烤园"],
  ["tecafe","三层咖啡","星巴克","Starbucks","ToGather","咖啡吧"],
  ["teplot","花圃","社区花园","CommunityGarden","CommunityPlot"],
  ["telift","TE三层电梯","TE电梯","TE3","LiftLobby2"],
  ["telift1","TE一层电梯","Lift2","食堂电梯","TE1"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["pooltable","台球桌","开球","落袋","台球","billiard","CueBall","PoolTable"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["edic","E2A","EngineeringDesignandInnovationCentre","EDIC","创新中心","设计创新中心"],
  ["ediclift","E2A电梯","E2ALift"],
  ["edicbridge","中庭天窗","黄桥","斜桥","EDICBridge"],
  ["ediclab","工作室","电子工位","EDICWorkshop"],
  ["e2lift","E2电梯","B1电梯","E2B1","E2Lift"],
  ["techhub","TechHub","E2科技","E2三层"],
  ["pitstop","E1","PitStop","PitStopCDE","学生休息室","E10414","E1-04-14"],
  ["spacebar","SpaceBar","TheSpaceBar","休息室","Billiards"],
  ["bluecafe","蓝伞座位区","蓝伞","露天座位"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["engsign","NUSENGINEERING","EngineeringLetters","工程草坪","合影","三维字","地标大字"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["cdetour","CDE导览","工程区导览","工程导览","CDEwalk","步行导览","E4导览"],
  ["common","CommonGround","Common","THECOMMONGROUND","E3自习区","自习桌"],
  ["activeclass","ALR","E3教室","E3研讨课","圆桌教室"],
  ["e3hall","E3","六层走廊","教学楼","E3-06","研讨课","辅导室"],
  ["cheers","Cheers","便利店","工程超市","自助商店"],
  ["e3print","E3打印","kiosk","自助售卖机","自动售货机"],
  ["e3bridge","E3连廊","E3桥","有盖短桥","E4面包店"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["bakery","Arise","Shine","Bakery","面包店","面包"],
  ["clubwall","CDEClub","CDE社团墙","社团墙","学生生活"],
  ["westwalk","E4西翼","学习廊","西翼自习桌"],
  ["e40404","E40404","E4-04-04","ActiveLearningRoom","主动学习室"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["e5drop","E5","Dropoff","Drop-off","下客点","送客点","工程五号楼"],
  ["e5lane","E5连廊","工程通道"],
  ["ecubes","E-Cubes","E-Cube","ECube","ECubes","研讨室","研讨教室","工程教室"],
  ["cuberoom","E-Cube1","E4-04-01","研讨室1","折叠隔墙"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["admbridge","水庭","石板桥","ADM水池","棕榈"],
  ["admeast","艺术学院水庭","ADM东侧"],
  ["admroof","艺术学院屋顶","草顶","草坡","ADM步道"],
  ["admred","第三天堂","红色绿篱","TheThirdParadise","ADM入口"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["uob","UOB花台","大华创新中心入口","TheHive南门","蜂巢字牌"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["hiveclass","蜂巢教室","小笼包教室","教室","Classroom","HiveClass","TutorialRoom","B4教室"],
  ["hiveread","蜂巢底层","学习圆桌","HiveStudy","AtriumTable"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["hivelift","大华银行创新中心","大华创新中心","UOBInnovationHub","TheHive","LHS","NTU蜂巢","小笼包"],
  ["hivelounge","HiveB4","蜂巢回廊","HiveLobby"],
  ["hivesky","UOBl3","L3蜂巢","HiveL3"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["gardenpath","云南园石桥","花岗岩桥","纪念碑小径","观赏石","YunnanGardenWalk"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["riady","李棕中心","李棕体育馆","Stephen","Riady","Centre","University","Town","Town","Green","大学城","草坪正面"],
  ["oculus","李棕中心","中庭","挑高","天窗","天井","广场","光井","Oculus","Atrium"],
  ["riadycafe","SRC","李棕中心","咖啡座","自习","露台","Café"],
  ["flavours","李棕中心","UTown","食堂","餐厅","美食广场","Flavours","food","Dining"],
  ["riadygym","李棕中心","跑步机","Gym","健身","运动"],
  ["riadypool","新国大","李棕中心","无边泳池","游泳池","屋顶泳池","三楼","Recreation","Pool","Infinity","UTown","Swimming"],
  ["riadydrop","李棕中心","体育馆","落客区","落客点","冲孔板","雨棚","Drop-off"],
  ["riadygallery","李棕中心","回廊","弧廊","环廊","天窗","观景台"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["sdedrop","SDE1","设计与环境学院","建筑学院","西门","落客点","蝴蝶","百叶","锯齿形雨棚","Sawtooth","Adaptive","reuse"],
  ["sdestair","SDE1","台阶","庭院入口","楼梯"],
  ["sdelobby","SDE1","主楼","入口","迎宾门廊"],
  ["sderound","SDE1","圆厅","弧形窗","南楼","教师楼","Rotunda"],
  ["sdejungle","SDE1","花园","内院","热带庭院","绿植","雨林","Jungle","Court"],
  ["sdebutterfly","SDE3","SDE","蝶形百叶","建筑","立面","改造","Brise","Soleil"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["sderain","SDE4","建筑学院","雨树","步道","草坡","设计与环境学院","雨水花园","Garden"],
  ["sdeplaza","SDE4","展览","楼梯","活动","三层","开放空间","Exhibition","Plaza"],
  ["sdegallery","SDE4","模型展台","建筑","设计","四层","模型","Gallery"],
  ["sdebaffle","SDE4","六楼","设计","工作室","画室","绘图","建筑师","建筑学院","6F","Studio","Design"],
  ["sdeterrace","SDE4","花园","绿植","走廊","光伏","露台","六层","Terrace"],
  ["sdescreen","SDE4","折板","幕墙","西立面","建筑","Volumes"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='xdu')for(const [walk,...alias]of [
  ["xtype","打字机","typewriter","电文"],
  ["xprint","3D 打印机","打印演示","3D printer","模型"],
  ["xinfo","读者服务台","图书馆员","信息咨询","library desk"],
  ["xbikes","自行车","单车泊位","bikes"],
  ["xzhuyuan","竹园食堂","竹园","餐厅","Zhuyuan","Bamboo"],
  ["xmeals","竹园","竹园餐厅","食堂","餐厅","大厅","自习","就餐","Zhuyuan","Dining","Hall"],
  ["xcounter","竹园","一楼","窗口","菜单","档口","美食","竹园食堂","Steamed","Buns"],
  ["xhaitang","海棠食堂","海棠","餐厅","Haitang","Begonia"],
  ["xdingxiang","丁香食堂","丁香","餐厅","Dingxiang","Lilac"],
  ["xstudent","大学生活动中心","大活","学生活动中心","湖畔","Student","Centre"],
  ["xxinyuan","信远楼","信远","玻璃楼梯","Xinyuan"],
  ["xportico","信远楼","信远楼入口","石柱","Xinyuan","Entrance"],
  ["xlecture","教学楼","B楼","B栋","B区","教学楼B座","课间走廊"],
  ["xclass","教学楼","A楼","A栋","A区","教学楼A座","教学楼入口"],
  ["xmuseum","西电博物馆","博物馆","西安电子科技大学博物馆","远望谷","Xidian","University","Museum","电子科技博物馆","馆前广场"],
  ["xmdoor","西电","博物馆","入口","参观","进馆","展厅","序厅","Museum"],
  ["xdish","西电","博物馆","通信厅","雷达厅","通信","雷达","电报机","电键","Radar"],
  ["xscope","西电","博物馆","计算机厅","计算机","二楼","展览","电子元器件","示波器","电子测量","未来厅","二层展廊"],
  ["xbowl","西电","远望谷","体育馆","入口","东阶","东楼梯","大金碗","露台"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='seu')for(const [walk,...alias]of [
  ["seustone","校名墙","南门校名石","南大门","南校门"],
  ["seuseal","校标","校徽","校徽石","止于至善","校徽广场","石刻"],
  ["goldwisdom","金智楼","电子电工实验楼","金智角楼","角塔","电子楼"],
  ["jincourt","金智连廊","金智楼内庭","电子电工","学院内院"],
  ["computing","计算机楼","软件楼","计算机学院","玻璃连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["shhk","SHHK","HSS","CoHASS","Singapore","Hokkien","Huay","Kuan","Building","人文艺术与社会科学院","福建会馆","学院楼","48","Nanyang","Avenue"],
  ["shhkgarden","SHHK","HSS","花园","阶梯花园","连廊","玻璃桥"],
  ["chcgate","华裔馆","华医馆","南洋道","棕榈步道","46","Nanyang","Avenue","路牌","Palm","Walk"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["chcfoyer","华裔馆","门厅","大厅","华医馆","Chinese","Heritage","foyer","门廊","entrance","南洋大学"],
  ["chcwell","八角天井","八角中庭","天井","八角井","atrium","lightwell"],
  ["chcupper","华裔馆","华医馆","二楼","楼上","展廊","上层","图展","华裔馆二层回廊","二层","图片展","Exhibition","Nantah","Pictorial","楼梯"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["wings","The","Wind","and","Wings","风与翼","青奥会","青年奥运","雕塑","北区草坪"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["registrar","行政楼","行政大楼","蓝玻璃","行政处","Administration","Registrar","AdministrationBuilding"],
  ["tct","陈振传","讲堂","陳振傳","TCTLT","Tan","Chin","Tuan","Lecture","Theatre","喷泉","镜池","北区"],
  ["tctsteps","红砖阶","梯级","步道","讲堂门廊","LectureTheatre"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["wkw","WKWSCI","黄金辉","传播","媒体","信息学院","黄金辉传播与信息学院","Wee","Kim","Wee","Communication","Information"],
  ["wkcourt","彩伞","雨伞","中庭","courtyard"],
  ["wkstudy","媒体","传播学院","连廊","长廊","学习区"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["rtp","Research","Techno","Plaza","RTP","科技广场","南洋道50号"],
  ["rthall","RTP天井","研究科技广场","天井","大堂"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["spms","SPMS","spms","School","Physical","Mathematical","Sciences","物理与数学学院","草坡"],
  ["sphall","自习区","数学学院","学习中庭","物理","数学","科学","中庭"],
  ["spdrive","门廊","SPMS","圆弧","落客区","环道"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["emb","云南园医学院","LKCMedicine","李光前医学院","Experimental","Medicine","Building","EMB","实验医学楼"],
  ["skyway","南洋道","NanyangDrive","SBS","skyway","天桥","连廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["science","理学院","蓝色连廊","SBS","Science","College","Biological","sbs"],
  ["tcm","华医馆","南大中医诊所","TCM","ntutcm","中医馆","NTU中医","ChineseMedicine","Clinic"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ucstage","礼堂舞台","霍氏礼堂","HoBeeAuditorium","钢琴","观众席","演奏厅"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ucc","UCC","文化中心","铜色门廊","大学文化中心","CulturalCentre"],
  ["ucbirds","UCC雕塑","铜鸟","双鸟"],
  ["ucfoyer","中庭","玻璃中庭","剧院门厅","HoBee"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["usfront","体育馆正门","体育中心","USC","SportsCentre"],
  ["usarc","弧形百叶","SportsCentre","红色百叶"],
  ["university","旗庭","国大行政楼","旗杆","Hall"],
  ["chian","李光前翼楼","LeeKongChianWing","李光前楼"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["engseven","E7","垂直绿墙","绿墙","E7工程楼"],
  ["e7hall","E7门廊","落客区"],
  ["e7stair","E7楼梯","EastSteps","E7东侧"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["techno","TechnoEdge","Techno","南食堂","工程食堂"],
  ["teseats","食堂天井","天井小院","露天餐厅"],
  ["tecoffee","Kopi","咖啡","新国大食堂","Hawker"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='nus')for(const [walk,...alias]of [
  ["ysthall","音乐厅","杨秀桃","杨秀桃音乐学院","YST","YSTCM","Concert","Hall","Yong","Siew","Toh","Conservatory","Music","池座"],
  ["ystcourt","杨秀桃","音乐学院","广场","音乐厅","YSTCM","Conservatory","Music"],
  ["ystglass","杨秀桃","YST","门厅","玻璃大厅","Foyer"],
  ["ystcircle","楼座","音乐厅","YST","Balcony","二层","俯瞰"],
  ["ystpiano","钢琴","舞台","音乐厅","YST","Grand","Piano","Stage"],
  ["yststairs","楼座入口","音乐厅","楼梯","YST","Balcony","Stairs"],
  ["yihstairs","尤索夫伊沙楼","学生中心","YIH","Yusof","Ishak","House","Commons","阶梯","风扇"],
  ["yihroad","尤索夫伊沙楼","学生中心","YIH","Yusof","Ishak","House","街角","入口"],
  ["e4court","E4西侧","天井","Engineering4","棕榈庭院"],
  ["e4stairs","E4外梯","露天楼梯","E4楼梯"],
  ["e4shade","西晒","折板走廊","遮阳板","七楼","E4Fins"],
  ["e4ramp","E5","有盖走廊","E4A连廊","无障碍坡道"],
  ["faceng","EA","工程学院","礼堂","EA主入口","Engineering","Auditorium"],
  ["spaceframe","EA连廊","空间网架","空间桁架","LT7A"],
  ["coil","雕塑","双螺旋","EA螺旋","花园"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='xdu')for(const [walk,...alias]of [
  ["invengo","大金碗","圆形广场","远望谷体育馆","gym"],
  ["bronze","体育馆正门","铜幕墙","训练馆"],
  ["cipher","网安天下","智创未来","网安雕塑"],
  ["cyport","网安大楼","网络安全","网安楼","北门"],
  ["rotunda","长安校区图书馆","图书馆","圆厅"],
  ["studyroom","长安图书馆","自习区","自习室","阅览区","书架"],
  ["librarywall","曲廊","图书馆东侧","图书墙","弧廊"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='seu')for(const [walk,...alias]of [
  ["lantern","体育馆","东广场","灯柱","体育馆外墙","体育馆东门"],
  ["basketentry","体育馆","主馆","进馆","篮球馆","东侧入口"],
  ["poolfront","九龙湖游泳馆","七拱","南门","红顶","游泳馆入口","Natatorium"],
  ["rooftop","人文楼","屋顶花园","斜廊","人文社科","综合楼","平台"],
  ["salon","人文社科综合楼","水岸展廊","临湖","湖畔","玻璃展廊"],
  ["gatewalk","南门","景观大道","绿篱","中轴"],
  ["parterre","李文正图书馆","花坛","西花园","图书馆广场"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='seu')for(const [walk,...alias]of [
  ["starshow","毕业星空","至善亭","毕业季","星空投影","夜空中最亮的星","Graduation"],
  ["zhishan","至善亭","北草坪","Zhishan","Pavilion","1902","东南大学止于至善"],
  ["oculus","至善亭","穹顶","校徽","校名柱","八角","蟠石穹顶"],
  ["bookwall","图书馆书墙","书架","二层","图书馆中庭","李文正图书馆","书墙"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["moongate","月门","月洞门","圆拱","Moon","Gate","竹林"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["lakebench","南洋湖","临水凉亭","坐下","湖畔","Lake","shelter"],
  ["nanyanglake","南大湖","湖畔","水上栈桥","Nanyang","Lake","bridge","水獭","otter"],
  ["butterfly","花架","蝴蝶园","Butterfly","Garden"],
  ["adm","艺术学院","绿屋顶","ADM","School","of","Art","Design","Media","反射池"],
  ["auditorium","Nanyang","Auditorium","南洋礼堂","南洋大礼堂","庆典"],
  ["vibrance","Vibrance","铜雕","Anthony","Poon"],
  ["arccourt","The","Arc","北区学习中心","螺旋楼梯","旋梯","树池","中庭","Learning","Hub","North"],
  ["arcdeck","The","Arc","空中走廊","旋梯","Learning","Hub","North"],
  ["arcgarden","The","Arc","绿墙","北区学习中心","垂直绿化"],
  ["nshops","North","Spine","Bookshop","书店","书店街","商店"],
  ["ntrade","North","Spine","Plaza","天棚","商店"],
  ["lwnentry","李伟南图书馆","李偉南圖書館","李伟南","北区长廊","Lee","Wee","Nam","Library","LWN","LWNL","North","Spine","入口"],
  ["lwnhall","李伟南图书馆","图书馆","借阅大厅","LWN","Library","Learning","Commons"],
  ["lwnread","李伟南图书馆","LWN","Library","自习","阅览桌","读书","学习区"],
  ["lwnlevel","李伟南图书馆","LWN","Library","环廊","上层","Level","4"],
  ["spine","北区长廊","North","Spine","Lee","Wee","Nam","Library","李伟南图书馆","李偉南圖書館"],
  ["arc","The","Arc","Learning","Hub","North","北区学习中心"],
  ["wave","The","Wave","Sports","Hall","波浪体育馆","波浪馆","胶合木"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='ntu')for(const [walk,...alias]of [
  ["heritage","华裔馆","华医馆","華裔館","Chinese","Heritage","Centre","CHC","南洋大学旧行政楼"],
  ["portico","门廊","朱门","石阶","牌匾"],
  ["fountain","喷泉","倒影","广场","云南园","fountain","Yunnan","Garden"],
  ["motto","自强不息","力求上进","自強不息","力求上進","校训坡"],
  ["memorial","建校纪念碑","南洋大学","纪念碑","Memorial"],
  ["pavilion","凉亭","八角亭","亭子","Chinese","Pavilion"],
  ["waterfall","云南园瀑布","瀑布","waterfall","南大湖瀑布"],
  ["marsh","架空步道","瀑布近景","观景栈道","湿地","wetland","boardwalk"]
 ]){
  const [name,x,z]=WalkIn.points[k][walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行看实景 · 抵达后可自由探索'},[name,...alias])
 }
 if(k==='seu')for(const [walk,sub,...aliases] of [
  // Named walks share their coordinates with the map and direct links.
  ['westgate','浅色三跨门楼 · 南工路西端','西门','西门楼','West Gate','校门'],
  ['westin','从校内看西门','西门内侧'],
  ['eastgate','校名石与两侧门岗','东门','东门校名石','East Gate','校门'],
  ['northgate','平峰两进两出，晚高峰一进三出。西侧校名柱参照旧照。','北门','North Gate','校门','北门潮汐车道','潮汐车道','两江东路北门'],
  ['northlane','沿白色岗亭旁的通道进校','北门人行通道','非机动车道'],
  ['southstone','石材门柱和金色校名','南门校名墙','南大门校名墙','South Gate'],
  ['badge','向下看校徽 · 向北走到国旗广场','地徽','校徽','南门广场'],
  ['flag','南北中轴线 · 国旗台和绿篱','国旗台','升旗广场','旗杆','升旗台','旗台','升旗','中央大道'],
  ['nangong','沿林荫道向西看','南工路','校内公路','林荫大道','Nangong Road','公路','主干道','校园公路','道路'],
  ['roadname','纪忠楼旁的双语路牌','蓝白路牌','南工路牌','指路牌'],
  ['westroad','沿西南角看外扩路口和四边斑马线','两江西路','西门路口','公路','主干道','道路'],
  ['sanjiang','主环路与放射状步道','三江路','三江西路','环路'],
  ['lawn','沿弧形步道看月牙湾和图书馆','大草坪','图书馆草坪','中央草坪'],
  ['pavilion','穿过拱门看北面的亭记','至善亭','止于至善','Zhishan'],
  ['bronze','北侧小广场和碑记','至善亭记','至善亭北面'],
  ['taostand','从跑道内看七段拱顶和分色坐席','桃园操场','桃园田径场','桃园体育场','桃园看台','操场','田径场','运动场','看台'],
  ['taosteps','穿过入口沿台阶登上西看台','看台台阶','看台入口'],
  ['taoseat','沿台阶走，在过道旁按 X 坐下','看台上层','桃园主席台'],
  ['taorun','跑道向北 · 看台在左','桃园跑道','桃园运动场','跑道','百米直道'],
  ['taohall','西看台下的六道直道，从南北两端的门回到室外','室内跑道','体测','80米直道','桃园室内田径场'],
  ['meirun','直道与整片足球场','梅园田径场','梅园操场','梅园运动场','梅园跑道','操场','运动场','跑道','田径场'],
  ['jurun','沿西侧直道走向橘园宿舍','橘园田径场','橘园操场','桔园操场','橘园运动场','橘园跑道','操场','运动场','跑道','田径场'],
  ['jusand','跳远助跑区与沙坑','跳远','沙坑'],
  ['tennis','蓝绿色场地与遮阳棚','网球场','梅园网球'],
  ['handball','灰蓝双场与红白条纹球门','手球','手球场'],
  ['volley','北排六片，南邻网球区','排球','排球场'],
  ['sporthall','上台阶走向花瓣形金属屋面','体育馆西门','体育馆台阶'],
  ['archpool','弧顶、V 形支柱和高窗','游泳馆南门','红陶拱','泳池'],
  ['lakewalk','沿湖岸向九曲桥走','环湖跑道','湖边步道','九龙湖跑步'],
  ['ninebridge','从北岸走向木椅和波纹铺地','九曲桥北','桥头'],
  ['hmcourt','夹在两翼之间的庭院楼梯和玻璃连廊','人文楼中庭','人文社科楼梯','人文庭院'],
  ['hmtop','从平台俯瞰椭圆形草坪','人文连廊','人文楼平台'],
  ['academy','从低檐下走向圆院','钟山书院入口','书院大门','钟山书院'],
  ['pines','双松与东大论坛 · 景观推定','双松','松氲苑','东大论坛'],
  ['jinzhi','玻璃连体与角塔','金智楼','Jinzhi'],
  ['administration','院楼门廊、灰屋面与绿化','行政楼','行政楼门口','办公楼'],
  ['southpark','从东南大学路看南门对面的园区','国家大学科技园','东大科技园','科技园','江宁园区'],
  ['parkcourt','沿通廊进入园区庭院','创新中心','科技园内院'],
  ['wvpark','西区柱廊和交错步道','无线谷西区','无线谷花园','无线谷西园'],
  ['wvrib','弧顶与长向的条形构件','无线谷长厅','银色长厅'],
  ['wvceni','楼顶标识和入口立面','CENI','未来网络试验设施','无线谷西楼'],
  ['wvlab','科研楼间的步道、遮阳与架空层','科研楼间步道','无线谷内院'],
  ['wvsouth','从秣周东路看南门和两侧车道','中国无线谷','无线谷南门','未来网络谷'],
  ['wvplaza','悠湖方向的弧形转角和高塔','无线谷裙楼','双塔入口'],
  ['westpost','西门候车室旧址，带白色外廊的快递点','西门快递服务中心','西门快递','西门站点','收寄快递'],
  ['eastpost','2025 年旧址参考，现址未核实','东门快递服务中心','梅园快递','快递站','东门站点'],
  ['plumgate','南门东侧，题石旁是敞开的门廊','芳馨','无锡梅园','梅园题石','芳馨天下'],
  ['plumpool','隔水看香海堂和倒影，冬季可赏梅','东大梅园','梅园池畔','九龙湖梅园','梅园水池','梅园倒影'],
  ['xianghall','白石栏杆、临水平台和木格扇','香海堂','香海堂平台','梅园正堂'],
  ['xiangxue','从内院花街铺地望向东侧小轩','香雪轩','梅园内院'],
  ['qingfen','沿草坡进入水榭旁的曲廊','清芬轩','梅园水榭','梅园草坪'],
  ['yiliang','从北面上台阶，穿过六角亭看池水','宜两亭','梅园六角亭','梅亭'],
  ['plumview','从香海堂檐下向北看山石和亭子','梅园长廊','香海堂廊下','宜两亭远眺'],
  ['liangbridge','从北侧便道向东过桥，两边是石栏和高灯','两江北路三孔桥','三孔桥','北湖桥'],
  ['quay','从人文楼沿湖边平台走向三孔桥','人文楼西平台','人文社科楼西侧','接桥台阶'],
  ['hqlake','从近水一端仰看玻璃厅和退台','报告厅西侧','人文楼临水端'],
  ['deyue','沿方格铺地走向看台中央的石阶','湖边剧场','得月台广场','水边剧场'],
  ['dytiers','从岸边台阶看向水面，夜间会亮灯','得月台座阶','得月台阶梯','临湖看台'],
  ['hospital','从入口西南侧看三层门厅和侧翼','东南大学医院','校医院','卫生所','医务室'],
  ['clinicwalk','从东侧穿过架空廊看门前广场','校医院连廊','医院走廊'],
  ['qingjiao','从西南面看蓝色坡屋顶和成组阳台','青教公寓','青年教师公寓'],
  ['northcourt','从南侧短路走向低楼檐下','总务处','总务处院落'],
  ['jwest','从教学楼方向看圆形报告厅和焦廷标馆','焦廷标馆西侧','圆形报告厅','大活广场'],
  ['waterhall','沿灰砖廊看圆窗和临水坐沿','图书馆东侧水廊','水廊','临水走廊','灰砖廊'],
  ['circles','从双排圆形漏窗走进长廊','圆窗','漏窗','图书馆东岸'],
  ['eastcreek','沿溪流和小桥向北绕回图书馆','溪上小桥','图书馆东侧水系'],
  ['taomarket','两座食堂之间的店铺与小巷','桃园超市','四季领鲜','苏果便利','桃园水果店'],
  ['mechdoor','从路旁看机械楼的浅色大雨棚和双语门墙','机械楼东门','机械楼入口','机械楼雨棚'],
  ['taosand','沿东侧双道跑向场地北侧','桃园沙坑','桃园跳远'],
  ['meisand','从跳远区回望梅园宿舍','梅园沙坑','梅园跳远'],
  ['northeast','沿浅色石路走向双拱和转闸','东北门','东北门内','地铁三号线','校门'],
  ['nebridge','沿小桥从双龙大道一侧入校','东北门外','东北门桥','地铁接驳','东北门人行桥'],
  ['westbridge','沿北侧的石栏杆走向西门','西门桥','南工路桥','西门南池'],
  ['westbank','沿弯曲水道走向两江西路','北水道','西门水岸'],
  ['shuttle','看双向停靠区、立式站牌和休息椅','接驳车','港湾式站台','二环路'],
  ['meicircle','三段弧形花池，外侧接梅园','梅园环岛','两江东路转盘','环岛','转盘'],
  ['northcircle','沿转盘西北角看两江北路和中心绿篱','北门环岛','北门转盘'],
  ['youhu','看西侧树池、石材裙楼和转角玻璃','人才公寓','悠湖人才公寓','悠湖公寓'],
  ['yucourt','水墙、草坪和玻璃廊架，沿东面通道可到南院','公寓花园','悠湖屋顶花园'],
  ['yupavilion','登上亭前石阶，穿过斜向木格栅','公寓格栅亭'],
  ['yustair','沿外梯登上裙房，向右通往两座庭院','悠湖西岸','悠湖台阶'],
  ['yulake','沿红色路面向北走，右侧是湖和喷泉','悠湖环湖步道','悠湖跑道'],
  ['wvroof','西边为篮球场，东边为网球场，场地种类据俯视图推定','屋顶球场','无线谷球场'],
  ['wvnotch','穿过两片竖向遮阳板之间的入口院','联合楼南院','无线谷联合楼'],
  ['taovb','两排纵向球网','桃园排球','桃园排球场'],
  ['taobeach','桃园排球场东侧，两片沙地','沙排','沙滩排球','沙排场'],
  ['taoskate','蓝色圆角场 · 用途和边界按资料推定','轮滑','轮滑场'],
  ['taoarch','从白棚望向靶位 · 棚架和靶位布置为估计','射箭','射箭教学场地'],
  ['jutennis','灰色硬地、双打边线与三组小棚，布局按航拍估计','橘园网球','橘园室外网球场'],
  ['moat','沿橘园操场南侧望向东南大学路','护校河','护校河步道','南高南路步道'],
  ['meibank','田径场外，沿南高东路望向网球场','梅园护校河','南高东路步道'],
  ['metro2','望向 2 号口，转身沿铺地可到吉印大道。站厅未开放。','地铁站','东大九龙湖校区地铁站','地铁2号口','东大九龙湖校区站'],
  ['metrogate','沿西侧斑马线过吉印大道，直行至东北门左转','地铁口到东北门','东北门步行','吉印大道斑马线'],
  ['jiyin','在南幅桥外侧，沿栏杆和盲道向东走','吉印大道','吉印大道跨湖桥','双幅桥'],
  ['jicanal','桥两边接两幅车道间的步道，向西是湖面','吉印大道中段','渠上小桥'],
  ['future','三江东路旁，面向浅色石墙与青色玻璃','P13','未来技术学院','未来技术楼门前'],
  ['futurewest','半圆形墙面旁的入口雨棚','未来技术楼西侧','P13西门'],
  ['meisite','体育馆以南，2026 年 11 月施工外观','梅园宿舍综合体','梅园新宿舍','梅园宿舍工地'],
  ['meinew','从玫瑰园看在建食堂和宿舍，右侧的小路通往原餐厅。','在建食堂','新食堂','梅园新食堂','梅园宿舍施工食堂'],
  ['rose','两江东路旁，沿浅色园路走向花床','玫瑰园','梅园玫瑰','宿迁园'],
  ['netsouth','南侧五塔的北广场。可沿石阶抵达三处门廊，或向北穿过两座弧形雨棚之间。','悠谷二期','紫金山金融街区','未来网络产业创新综合体'],
  ['netdome','回望秣周东路，两座雨棚围绕广场。南面可见五层裙楼。','悠谷二期广场'],
  ['youju','正门朝北，穿过接待区便是临水栈道。入口与水榭按照片估算，客房不开放。','悠湖酒店','U HOUSE','南京未来网络科技交流中心'],
  ['youdeck','沿木栈道向湖中走。水榭与酒店之间有座短桥，两侧可回看弧形挑檐。','悠居水榭','悠居酒店木栈道'],
  ['train','车头位于东端。沿木站台往西走，可以看到车厢小店的外摆。涂装原创，车厢内部未开放。','青春小店','未来号','绿皮火车'],
  ['ucourt','红网包围的球场。入口在临近广场的两个角上。西北侧能看到公园标志和微风发电装置。','星光篮球场','零碳公园'],
  ['ucafe','沿车厢边走可前往篮球场，也可转入草坪。','悠湖咖啡','机车咖啡'],
  ['ugrass','沿红色跑道可以绕过半岛顶端。踩着草坪向北走，酒店屋面和水榭会逐渐展开。','悠湖草坪','悠湖半岛'],
  ['holake','看红色门厅和悬挑雨篷。沿湖向南绕过白色塔楼，可走到秣周东路。','假日酒店','上秦淮假日酒店','酒店门厅'],
  ['metrohy','面向酒店一侧的地铁口，右边通往悠湖。这里只能走到楼梯上沿。','秣周东路站','无线谷地铁站'],
  ['hubridge','拾级而上，向左经过弯曲的桥面，可越过秣周东路。楼梯位置按通行需要推定。','悠湖连桥','秣周东路天桥'],
  ['yougu','铜色圆厅在三层裙房前。这里是悠湖街以东的孵化器，街西还有一组新楼。','悠谷孵化器','未来网络小镇'],
  ['uarch','面对砂之船红砖立面。左侧是跨路连桥，身后是悠湖公园。','砂之船','砂之船奥莱'],
  ['youstreet','沿街向南，西侧是新落成的未来网络科技中心，东侧是悠谷。','悠湖街'],
  ['bayview','站在购物公园西南侧，看白色曲面立面和狭长采光带。往北可回到悠湖街及秣周东路。','悠湖湾','悠湖湾购物公园'],
  ['taobei','红柱、外廊和室外楼梯','桃园北食堂','新桃园','桃北','食堂'],
  ['taoting','北广场入口','桃园食堂','桃园南食堂','桃园餐厅','食堂'],
  ['tjb','物理学院 · 玻璃转角','物理学院'],
  ['chemhall','化院 · 西南角','化工楼','化学化工学院'],
  ['mat','材料学院 · 转角塔','材料学院','材料A楼'],
  ['artsview','文科楼群 · 入口','文科A楼','文科楼'],
  ['schoolm','经济管理学院 · 东南角','经管学院','经济管理学院'],
  ['csview','中轴线 · 计算机楼','计算机学院'],
  ['gpc','工业发展与培训中心楼 · 西侧','工培','工业发展与培训中心'],
  ['mech','机械楼 · 南门厅','机械楼','机械学院'],
  ['transport','实验楼 · 临街门厅','土木实验楼'],
  ['guest','弧形门廊 · 玻璃雨棚','东大宾馆'],
  ['juplaza','立德树人 · 生为首位','橘园花坛','立德树人','生为首位'],
  ['juref','门前台阶 · 食堂牌匾','橘园门廊'],
  ['jusouth','侧门 · 南侧入口','橘园南门'],
  ['jizhong','西南角 · 竖匾','纪忠楼','纪中楼'],
  ['starlane','教一至教五 · 西侧四层连廊','星空走廊','星空长廊','教学楼连廊','教三','星空廊'],
  ['smartroom','教一 · 第四层 · 可入座','教一','智慧教室','教一智慧教室','教室','教学楼一'],
  ['teachwalk','教学区 · 骑楼与连廊','九龙湖教学楼','教学区中轴'],
  ['infotech','信息电子教学综合楼 · 前庭','信息电子','信息楼'],
  ['biomed','生医科研综合楼 · 北侧','生医楼','生医科研楼'],
  ['keyuan','科远楼 · 能环科研综合楼','科远楼','能环楼'],
  ['engcourt',InstituteSite.active?'中庭与钢连廊 · 2026 年 11 月':'中庭与空中连廊 · 设计示意','工科综合科研大楼','工科大楼','工科楼','工科中庭'],
  ['engfront',InstituteSite.active?'东立面 · 施工阶段':'东立面 · 设计示意','工科楼草坪'],
  ['trialhall','沿街灰色窗洞和角部竖匾','四联跨','试验大厅','交通学院试验中心'],
  ['lanapt','兰园 · 南广场','兰园','兰园宿舍','兰园学生公寓','兰园公寓','Lan Yuan'],
  ['laninner','兰园 · 北侧主楼','兰园庭院','兰园主楼'],
  ['juapt','橘园宿舍 · 林荫道','橘园宿舍','橘园学生公寓'],
  ['juyuan','东广场 · 直行进楼','橘园食堂','桔园食堂','橘园餐厅','Juyuan','食堂','桔园餐厅','橘园食堂一楼'],
  ['jucanteen','一楼 · 大伙快餐和烘焙','橘园一楼','橘园食堂内部'],
  ['juflavour','二楼 · 风味窗口和教工专座','橘园二楼','教工餐厅'],
  ['juroom','包间 · 十人圆桌','橘园私房菜','橘园圆桌','橘园包间'],
  ['jubooth','二楼 · 卡座','橘园卡座'],
  ['jubread','一楼 · 面包和茶饮','橘园烘焙','橘园饮品'],
  ['justair','一楼 · 楼梯口','橘园楼梯'],
  ['taolane','宿舍内院 · 自行车','桃园单车道'],
  ['meiapt','门廊与内院','梅园宿舍','梅园公寓'],
  ['taoapt','亭廊与林荫路','桃园宿舍','桃园公寓'],
  ['tao910','南侧门厅和单车位','桃园9舍','桃园10舍','桃园9-10舍','桃园南门厅'],
  ['taonew','新宿舍 · 太阳能屋面','桃园九舍','桃园十舍'],
  ['wvtown','悠湖街边的立字和它后面的两座玻璃塔楼。街角位置由两张实景图估算。','南京未来网络小镇','未来网络小镇立字','无线谷街角'],
  ['netentry','沿东侧近看金属竖肋、街角花池和斜拉雨棚。','科技中心东入口','网络科技中心东门','东侧雨棚'],
  ['wvtwin','高区塔楼与连体裙房','无线谷双塔'],
  ['purple','南侧门厅','紫金山实验室入口'],
  ['jumeal','取餐 · 入座 · 还盘','橘园取餐','爱心套餐'],
  ['wvnorth','北侧研发楼','无线谷北广场','紫金山实验室北楼'],
  ['wva1','参照移动通信实验室的楼端近照，具体楼位为推定。','无线谷A1','移动通信国家重点实验室','A1楼','无线谷实验楼'],
  ['wva5','南端转角的双语楼名、楼号和屋顶天线。楼位由实景推定。','无线谷A5','紫金山实验室A5','A5楼'],
  ['wvpool','沿南广场看主楼、玻璃厅与镜池倒影。','紫金山实验室镜池','无线谷镜池','无线谷倒影'],
  ['wvwing','东区科研楼','无线谷科研楼'],
  ['wvsign','紫金山实验室南门的白色门廊与标识墙','无线谷入口','中国无线谷入口','紫金山实验室南门','PML','南门门廊'],
  ['valley','南广场与水池','无线谷','紫金山实验室','CNV','中国无线谷中心楼','无线谷中心楼','南京无线谷'],
  ['wvcourt','科研连廊下漫步','无线谷连廊','科研楼连廊'],
  ['south','从校名墙南侧看门楼','南门','九龙湖南门','九龙湖校区南门','南门入口','学校正门','校门'],
  ['gate','进入东门后沿南工路往西走','南工路东段','东门大道'],
  ['arena','体育馆东面 · 入口外广场','体育馆','九龙湖体育馆东侧','体育馆广场'],
  ['bridge','沿红色步道走过湖面，看野鸭从桥边游过','九曲桥面','九曲桥步道','野鸭','水鸟','观鸟'],
  ['riverbend','桥上木椅 · 可坐下看湖','九曲桥座椅','九曲桥长椅','九曲桥转角'],
  ['library','从南面沿中轴线走近图书馆','图书馆正面','李文正','九龙湖图书馆','图书馆入口'],
  ['landing','从大台阶前往南门廊','李文正图书馆南门','图书馆台阶'],
  ['plaque','走到馆名匾额下方','图书馆门廊','图书馆牌匾'],
  ['lakeside','隔水看图书馆南面','月牙湾湖畔','月牙湾南岸'],
  ['reflection','低处看水面倒影','月牙湾倒影','图书馆倒影'],
  ['shore','从图书馆前沿弧形岸线步行','月牙湾步道','图书馆湖边'],
  ['humanities','临湖看塔楼、露台与低层玻璃厅','人文楼','人文社科楼','人文楼湖畔'],
  ['jiao','正门前的台阶和折面墙','焦廷标馆入口','焦廷标'],
  ['foyer','从入口广场走近玻璃门厅','大活','学生活动中心','大学生活动中心正门'],
  ['lecture','沿楼间步道进入教学区','教学区入口','综合教学区','教学楼'],
  ['civilhall','东广场 · 看土木和交通学院的双塔','土木交通楼','土木学院','土木交通教学科研楼'],
  ['taoroof','从底线看弧形桁架、拉索和蓝色篮架','桃园篮球场','篮球棚','北侧拱棚','桃园球场','篮球场雨棚','篮球场'],
  ['taoopen','沿场边往北看三跨白棚','桃园篮球场','桃园球场','桃园露天篮球场','露天篮球场'],
  ['taobench','沿围网向北走，经过白色小棚','南高东路','桃园篮球场东侧','篮球场步道','球场围网'],
  ['gflag','沿旗台一侧走向主馆大台阶','体育馆旗台','体育馆东广场','九龙湖体育馆','灯笼'],
  ['ngbay','从路边停车带看南工路和纪忠楼','南工路西段','路边停车','南工路停车带','纪忠楼西段'],
  ['wvcross','沿东西向廊下步道穿过科研楼','无线谷东区','东区架空通道','科研楼架空','无线谷连廊','科研连廊'],
  ['wvnwalk','北排蓝灰窗旁的花园步道','东区北排','东区科研楼','无线谷北排','科研楼花园'],
  ['wvswalk','在南排内院看架空挑廊与步道','东区南排','无线谷南排','东区内院','无线谷步道'],
  ['jinzhilab','看南楼的白色檐口和窗带','金智楼南楼','电工电子实验中心','电子电工实验楼','金智楼'],
  ['qingkou','橙色停车标识与折角白楼','清水西苑','苏源公寓','苏源研究生公寓','B1','清水西苑入口'],
  ['sybus','从校车前方看车头、候车棚与站牌','接驳车','苏源站','苏源校车','苏源接驳车','苏源研究生公寓','校车'],
  ['sycoach','候车棚下看白色车身和蓝色校名','校车','橘园校车','白色校车','苏源公交站'],
  ['syturn','从对面看两段过街线与接驳站','苏源大道','苏源路口','清水西苑路口','南京公路'],
  ['syunder','从西侧人行道看上方的高架','绕越高速','苏源大道高架','苏源大道桥下','绕城高速','苏源大道'],
  ['suybridge','从桥外侧的人行道回望九龙湖','苏源大道桥','苏源大道跨河桥','苏源大道','苏源桥','跨河桥'],
  ['symoz','路口东面通往无线谷','秣周东路','苏源大道与秣周东路交叉口','秣周东路西口','苏源大道'],
  ['xinggate','木架下的竖牌和坡屋顶门房','杏花村入口','杏花村','秣陵杏花村','东南大学路'],
  ['xingcross','护校河与杏花村之间的过街线','东南大学路','梅园南门外','东南大学路斑马线'],
  ['xinglotus','从步道边向西看水生植物','荷花','杏花村荷塘','杏花村','荷塘','荷叶'],
  ['xinglake','沿弯曲的湖岸望向校区','杏花村水塘','弯湖','杏花村','杏花村步道'],
  ['yinx','从南侧看收费棚和分流岛','殷巷互通','殷巷收费站','绕城高速','绕越高速','殷巷'],
  ['slunder','上层为连接双龙大道的匝道','双龙大道','殷巷互通','双龙大道高架','双龙大道桥下'],
  ['slbridge','桥外侧的步道、护栏与上方匝道','双龙大道桥','双龙大道跨河桥','双龙大道','跨河桥'],
  ['slspur','在辅路桥上看并行主桥','辅路桥','双龙大道辅路','双龙大道','双龙大道桥'],
  ['civilgate','南侧入口 · 竖向窗带与学院门牌','交通学院','交通学院入口']
 ]){
  const [name,x,z]=WalkIn.points.seu[walk];
  add({k,kind:'walk',walk,name,x,z,sub},[name,...aliases])
 }
 if(k==='nus')for(const [walk,sub,...alias]of [
  ['office','七层办公室 · 直接进门','E40706','E4-07-06','E4 07 06','E4办公室','E4七楼办公室','工程四号楼办公室','E4 7层','07-06'],
  ['e4','从庭院进楼 · 电梯与楼梯','E4','Engineering 4','Engineering4','Engineering 4楼','工程四号楼','工程4楼','E4楼'],
  ['e40706','七层走廊 · 找门牌','E4 corridor','E4走廊','E4七层','七楼走廊']
 ]){
  const [name,x,z]=WalkIn.points.nus[walk];
  add({k,kind:'walk',walk,name,x,z,sub},[name,...alias])
 }
 if(k==='nus'){
  // Cover the historic stops and the three positions created by
  // Promenade after their actors have been placed on the lawn.
  const seen=new Set(entries.map(e=>e.walk));
  for(const area of KentCatalogue)for(const [id,label,,keys]of area[3])for(const walk of keys.split(' ')){
   if(seen.has(walk)||!WalkIn.points[k][walk])continue;
   const [name,x,z]=WalkIn.points[k][walk];
   seen.add(walk);
   add({k,kind:'walk',walk,name,x,z,sub:label},[name,walk,label])
  }
 }
 for(let p of code.poi){
  let b=data.b.find(t=>t.i&&Math.hypot(t.x-p[1],t.z-p[2])<5);
  if(b&&p[0]!=='钟塔')used.add(b);
  else b=undefined;
  add({k,kind:'pin',p,b,name:p[0],x:p[1],z:p[2]},[p[0],b?.n,b?.zh,b?.alias,localNames[p[0]]])
 }
 for(let b of data.b){
  if(used.has(b))continue;
  const name=b.n||b.zh||'未命名建筑';
  add({k,kind:'place',name,b,x:b.x,z:b.z,idOnly:!b.i||!(b.zh||b.n||b.alias)},[b.n,b.zh,b.alias,b.hall,b.unit,b.hall&&b.unit?b.hall+' '+b.unit:null])
 }
 for(let route of flybys[k]){
  add({k,kind:'play',name:route.name,route},[route.name,...route.poIs])
 }
 for(let v of streetIndex(k)){
  add({...v},[v.name,v.direction?v.name+v.direction:null,v.shuttle?'接驳车 校车 循环巴士 校园巴士 campus shuttle':null,v.kind==='road'?'道路 街道 路牌 road':'车站 站台 公交 校巴 bus stop'])
 }
 // Walk-ins can be placed by a building module or the local activity
 // system without requiring another manually maintained search list.
 const listed=new Set(entries.filter(e=>e.kind==='walk').map(e=>e.walk));
 for(const [walk,[name,x,z]] of Object.entries(WalkIn.points[k]||{})){
  if(listed.has(walk))continue;
  const alias=({hive:'The Hive 蜂巢',hivecourt:'The Hive 蜂巢',gaiaeast:'Gaia 商学院',
   tower:'钟塔 钟楼',clock:'钟塔 钟楼',qiuzhen:'求真广场',garden:'Yunnan Garden 云南园',
   music:'吉他 音乐',run:'跑步 健身',read:'读书 阅读'})[walk];
  add({k,kind:'walk',walk,name,x,z,sub:'步行到这里'},[name,walk,alias])
 }
 finder.set(k,entries);
 return entries
}
const placeDist=(x,z)=>Math.hypot(x-camera.position.x,z-camera.position.z);
function displayDistance(x,z){
 const d=placeDist(x,z);
 return d<999.5?Math.round(d)+' m':(d/1000).toFixed(1)+' km'
}
function findPlaces(raw){
 const match=buildingRecord(raw);if(match)return [match];
 let q=folded(raw),out=[];
 if(!q)return [];
 const nums=raw.match(/\d{1,3}\.\d{3,}/g);
 const id=raw.trim().match(/^(?:(?:https?:\/\/(?:www\.)?openstreetmap\.org\/)?(way|relation)[ /])?#?(-?\d{5,})(?:[?#].*)?$/i);
 const code=Object.keys(campusTerms).find(k=>campusTerms[k].some(s=>folded(s)===q));
 for(const [k,s] of Object.entries(schools)){
  const here=k===D.k;
  if(nums?.length===2){
   const [lat,lon]=nums.map(Number).sort((a,b)=>a-b),d=maps[k];
   const x=(lon-d.lon)*d.mx,z=(d.lat-lat)*d.my;
   if(Math.max(Math.abs(x),Math.abs(z))<d.r-65)out.push({k,kind:'coord',x,z,name:lat.toFixed(5)+'° N　'+lon.toFixed(5)+'° E',score:-200});
   continue
  }
  const schoolMatch=campusTerms[k].some(n=>folded(n).includes(q))||folded(s.title+s.sub).includes(q);
  if(schoolMatch)out.push({k,name:s.title,sub:s.sub,kind:'home',score:k===code?-180:45});
  if(code)continue;
  let campus=campusTerms[k].map(folded).filter(c=>q.startsWith(c)&&q.length>c.length).sort((a,b)=>b.length-a.length)[0];
  // Keep the complete gate name 南大门 when parsing the campus prefix 南大.
  if(campus==='南大'&&q.startsWith('南大门'))campus=undefined;
  let term=campus?q.slice(campus.length):q;
  let tokens=raw.toLowerCase().normalize('NFKC').split(/\s+/).map(folded).filter(t=>t&&t!==campus);
  for(let entry of searchIndex(k)){
   const b=entry.b;
   if(id){
    const osmType=id[1]?.toLowerCase();
    if(b&&(String(b.id)===id[2]||String(-b.id)===id[2]&&b.id<0)&&(!osmType||osmType===(b.id<0?'relation':'way')))
     out.push({...entry,score:-150});
    continue
   }
   if(entry.idOnly){
    if(b?.manual&&String(b.id)===raw)out.push({...entry,score:-150});
    continue
   }
   const names=entry.fields;
   let rank=names[0]===term||k==='seu'&&names[0]===q?0:names.includes(term)?2:entry.raw.split(/[\s·/]+/).includes(term)?5:names.some(n=>n.startsWith(term))?10:names.some(n=>n.includes(term))?16:tokens.length>1&&tokens.every(t=>names.some(n=>n.includes(t)))?23:100;
   if(b?.manual&&folded(b.id)===term)rank=0;
   if(rank===100)continue;
   let score=rank+(here?0:7)+(campus?-32:0)+(entry.kind==='place'?2:entry.kind==='play'?(names[0]===term?-2:10):['road','bus'].includes(entry.kind)?6:0);
   out.push({...entry,score,d:here&&entry.x!=null?placeDist(entry.x,entry.z):Infinity})
  }
 }
 return out.sort((a,b)=>a.score-b.score||sortName.compare(a.name,b.name)||a.d-b.d)
}
async function jumpTo(entry){
 if(!entry||loading)return;
 const {k,kind,x,z,name,b,p,route}=entry;
 closePanel();
 if(k!==D.k)await load(k);
 if(k!==D.k||!window.ready)return;
 if(kind==='walk'){WalkIn.go(entry.walk);return}
 if(kind==='home'){reset();return}
 if(kind==='play'){beginFlyby(route);return}
 if(kind==='road'||kind==='bus'){openStreet(entry);return}
 if(kind==='coord'){select('地图选点',x,z);return}
 select(name,x,z,b)
}
function search(){
 if(!openPanel('search','飞往目的地'))return;
 panel.insertAdjacentHTML('beforeend','<input type="search" autocomplete="off" placeholder="搜建筑、编号、航线或经纬度" aria-label="搜索五个校区" aria-controls="results" enterkeyhint="search"><div id="results"></div>');
 const input=panel.querySelector('input'),results=$('results');
 let index=-1;
 function title(text){
  const p=document.createElement('div');p.className='rubric';p.textContent=text;results.append(p)
 }
 function add(entry){
  const {k,kind,x,z,name,b,route}=entry,local=k===D.k;
  const note=kind==='walk'?entry.sub:kind==='play'?'低空航线 · '+route.seconds+' 秒':kind==='home'?entry.sub:kind==='pin'?'地标':kind==='coord'?'坐标':kind==='bus'?(entry.direction?'公交站 · '+entry.direction:'公交站'):kind==='road'?'道路':b?.zh&&b.zh!==name?b.zh:b?.n?'建筑':'OSM '+b?.id;
  const sub=[schools[k].en,note,local&&x!=null?displayDistance(x,z):''].filter(Boolean).join('　·　');
  const row=button(results,name,()=>jumpTo(entry),'row found',sub);
  row.insertAdjacentHTML('afterbegin',icon(kind==='walk'?'walk':kind==='play'?'play':kind==='home'?'home':kind==='pin'?'pin':'arrow'));
  row.onpointermove=()=>{results.querySelector('.pick')?.classList.remove('pick');index=-1};
 }
 function render(){
  const q=input.value.trim();results.replaceChildren();index=-1;panel.scrollTop=0;
  if(!q){
   const points=photoWalks[D.k];
   if(points){
    const menu=document.createElement('nav');
    menu.className='kentSelector';menu.setAttribute('aria-label','五校漫步');
    results.append(menu);
    button(menu,'五校漫步　·　本校 '+points.length+' 个起点　›',()=>{
     index=-1;results.replaceChildren(menu);menu.replaceChildren();panel.scrollTop=0;
     button(menu,'‹　全部地点',()=>{
      render();
      if(!matchMedia('(pointer:coarse)').matches)input.focus({preventScroll:true})
     },'kentBack');
     title('五校漫步　·　'+schools[D.k].en);
     for(const walk of points){
      const [name,x,z]=WalkIn.points[D.k][walk];
      add({k:D.k,kind:'walk',walk,name,x,z,sub:'步行起点'})
     }
     if(!matchMedia('(pointer:coarse)').matches)input.focus({preventScroll:true})
    },'kentBack')
   }
   if(D.k==='nus'){
    const entries=new Map(searchIndex('nus').filter(e=>e.kind==='walk').map(e=>[e.walk,e]));
    const stop=k=>{
     const a=WalkIn.points.nus[k];
     add(entries.get(k)||{k:'nus',kind:'walk',name:a[0],x:a[1],z:a[2],walk:k,sub:'到这里散步'})
    };
    // Reuse the same district list as the static Kent Ridge guide.
    // Keep keyboard navigation on the visible buttons only.
    const menu=document.createElement('nav');
    menu.className='kentSelector';menu.setAttribute('aria-label','按片区和建筑浏览');
    function groupView(area,group=null){
     index=-1;results.replaceChildren(menu);panel.scrollTop=0;menu.replaceChildren();
     const back=button(menu,group?'‹  '+area[1]:'‹  全部片区',()=>group?groupView(area):render(),'kentBack');
     back.title=group?'返回建筑列表':'切换片区';
     if(group){
      title(group[1]);
      for(let k of group[3].split(' '))stop(k)
     }else{
      title(area[1]+' · '+area[2]);
      for(const g of area[3]){
       const n=g[3].split(' ').length;
       const b=button(results,g[1],()=>groupView(area,g),'row found',n+' 个位置　·　'+g[2]);
       b.insertAdjacentHTML('afterbegin',icon('walk'))
      }
     }
     if(!matchMedia('(pointer:coarse)').matches)input.focus({preventScroll:true})
    }
    title('肯特岗 · '+Object.keys(WalkIn.points.nus).length+' 个步行位置');
    results.append(menu);
    for(const a of KentCatalogue)button(menu,a[1],()=>groupView(a),'kentArea');
    title('常用入口');
    for(let k of ['engsign','office','cblook','erccafe','librarywalk','lunchwalk','comwalk'])stop(k)
   }
   cameraList(results,'');
   title('低空航线');
   flightButtons(results,'');
   const entries=searchIndex(D.k);
   if(D.k==='nwpu'){
    title('长安校区　·　步行起点');
    for(const e of entries)if(e.kind==='walk')add(e)
   }
   if(D.k==='seu'){
    title('漫步　·　校门、操场与无线谷');
    for(const k of ['westgate','northgate','eastgate','southstone','taostand','meirun','jurun','wvlab','wvpark']){
     const e=entries.find(e=>e.kind==='walk'&&e.walk===k);
     if(e)add(e)
    }
   }
   title('校内地标　'+school.poi.length);
   for(let e of entries)if(e.kind==='pin')add(e);
   title('更多建筑');
   const extra=entries.filter(e=>e.kind==='place'&&!e.idOnly).sort((a,b)=>sortName.compare(a.name,b.name));
   for(let e of extra)add(e);
   title('校园道路与站点');
   for(let e of entries)if(e.kind==='road'||e.kind==='bus')add(e);
   return
  }
  const matches=findPlaces(q);
  if(matches.length){
   title(matches.length+' 个结果');
   for(let e of matches)add(e)
  }
  cameraList(results,q.toLowerCase());
  if(!results.childElementCount)title('没有匹配结果。试试校名、楼号或校区内坐标。')
 }
 input.oninput=render;
 input.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(!['Enter','ArrowUp','ArrowDown'].includes(e.key))return;
  const rows=Array.from(results.querySelectorAll('button:not(.forget)'));
  if(!rows.length)return;
  e.preventDefault();e.stopPropagation();
  if(e.key==='Enter'){rows[Math.max(index,0)]?.click();return}
  rows[index]?.classList.remove('pick');
  index=index<0?(e.key==='ArrowDown'?0:rows.length-1):(index+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;
  rows[index].classList.add('pick');rows[index].scrollIntoView({block:'nearest'})
 };
 render();if(!matchMedia('(pointer:coarse)').matches)input.focus()
}
