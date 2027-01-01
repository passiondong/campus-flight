 // All launch links are relative to the current deployment, including project subpaths.
 const local=location.protocol==='file:';
 const walks={
  seu:{lakeside:'月牙湾',lakewalk:'九龙湖 · 滨水步道',library:'李文正图书馆',landing:'图书馆南门',reflection:'月牙湾 · 图书馆倒影',plaque:'图书馆门廊',zhishan:'至善亭 · 北草坪',oculus:'至善亭 · 八角穹顶',bookwall:'李文正图书馆 · 挑空书墙',lantern:'九龙湖体育馆 · 东广场',basketentry:'体育馆 · 主馆入口',poolfront:'游泳馆 · 南门七拱',rooftop:'人文社科楼 · 屋顶花园',salon:'人文社科楼 · 水岸展廊',gatewalk:'南门 · 景观大道',seustone:'南大门 · 校名墙',seuseal:'南门 · 石刻校徽',flag:'中央大道 · 国旗广场',goldwisdom:'金智楼 · 蓝顶角塔',jincourt:'金智楼 · 内庭',computing:'计算机楼 · 玻璃连廊',parterre:'图书馆 · 西花园',bridge:'九曲桥',riverbend:'九曲桥 · 观景座',jiao:'焦廷标馆',foyer:'大学生活动中心',humanities:'人文社科综合楼',lecture:'教学区',shore:'湖岸步道',arena:'九龙湖体育馆',gate:'东门林荫道',south:'南大门',valley:'江宁无线谷'},
  nus:{hallwalk:"穿过南餐厅去 Acacia",ridgebus:'中央图书馆站 · AS8',engdrive2:'工程区 · 连廊路口',hallback:"工作坊步行回 Tembusu",tembusu:"Tembusu · 东门下客区",tctower:"Tembusu · 从路边看双翼",tcfoyer:"Tembusu · 穿堂与前台",tclounge:"公共休息室 · 红靠枕",tcsofa:"公共休息室 · 扶手椅",tcgame:"桌上足球 · 对战 Theo",tcbox:"The Box Office · 放映室",stagewalk:"放映室步行去露天舞台",stageback:"露天舞台步行回放映室",tcstage:"下沉庭院 · 从楼上看舞台",tccourt:"木舞台 · 望向塔楼",tcmic:"木舞台 · 话筒",tcaudience:"下沉庭院 · 台前座位",tcwest:"Tembusu · 西侧连廊",tcunder:"Tembusu · 廊桥下",tclib:"阅览室 · 紫色书墙",tclibdoor:"阅览室 · 自动门",tcnote:"阅览室 · 书院小记",tcroof:"西翼 · 屋顶露台",tcbench:"西翼 · 临空书桌",tcwll:"Tembusu · 西翼入口",tcabbey:"The Abbey · 排练室",tcdrum:"The Abbey · 鼓架",tckeys:"The Abbey · 电子琴",tcoasis:"Oasis · 安静角",forumwalk:"从外阶走进书院论坛",forumback:"从前排走到厅外广场",tcmph:"Tembusu · 多用途厅外阶",tcentry:"论坛 · 玻璃门外",tcforum:"Tembusu Forum · 后排全景",tcflags:"论坛 · 彩旗与蓝椅",tctalk:"论坛 · 第一排",tclectern:"论坛 · 花台与主讲席",southdining:"南餐厅 · 从街边进门",southhall:"南餐厅 · 木条吊顶",southline:"南餐厅 · 自助取餐区",southfood:"中式小炒 · 海南鸡饭",southnoodle:"汤面 · 鱼丸米粉",southvege:"素食 · 豆腐双拼",southseat:"南餐厅 · 靠过道入座",southtray:"南餐厅 · 还餐盘",southstairs:"两座书院间的台阶",acacia:"Acacia · 临街入口",acdesk:"Acacia · 服务台",aclab:"工作坊 · 书院模型",acmodel:"工作坊 · 观赏沙盘",aclounge:"Acacia · 公共休息区",acmovie:"休息区 · 沙发座",acnook:"Acacia · 靠窗读书角",grovewalk:"树下长椅步行去多媒体教室",groveback:"教学翼走回 Acacia",acav:"Acacia · 树下长椅",acwalk:"Acacia · 教学翼外廊",acfront:"庭院 · 台阶上看木平台",accourt:"Acacia · 弧形庭院",acarc:"弧形座台 · 树荫",acwrite:"南翼 · 写作中心",acqr:"南翼 · 多媒体教室",acpc:"多媒体教室 · 电脑座",acread:"南翼 · 阅览室",acbooks:"阅览室 · 主题书架",acbean:"阅览室 · 懒人沙发",acpass:"通向南学习翼的桥",acwest:"西学习翼 · 连桥",acseminar:"西翼 · 研讨教室",acproject:"西翼 · 课题展板",ctph:"Chua Thian Poh Hall · 入口",ctpham:"球馆 · 两片羽毛球场",ctphbench:"球馆 · 木看台",pinewalk:"从 CAPT 体育馆走到 RC4 迎新会",pineback:"从五面院旗走回 CAPT 体育馆",captcourt:"CAPT · 遮阳伞下的庭院",captparasol:"CAPT · 在伞下坐坐",capteast:"CAPT · 临街入口",captgate:"CAPT · 正门招牌",captbermuda:"CAPT · Bermuda Triangle",captseed:"CAPT · The Flying Seed",captprint:"CAPT · 打印角",captmail:"CAPT · 信箱",captread:"CAPT · 一楼阅读室",seedwalk:"从 The Flying Seed 走去烘焙间",seedback:"从烘焙间上楼去 The Flying Seed",captstair:"CAPT · 通往 B1",captbake:"CAPT · 活动厨房",captblack:"CAPT · Black Box 排练室",captpiano:"CAPT · 键盘前",captarena:"CAPT · The Arena",cappool:"CAPT · 台球开练",capkick:"CAPT · 桌上足球",captlift:"CAPT · 书院电梯",capttea:"CAPT · 二楼茶会客厅",captsix:"CAPT · 六楼自习室",capttwelve:"CAPT · 十二楼自习室",captview:"CAPT · 十七楼窗景",capthall:"CAPT · 多功能体育馆",captpass:"CAPT · 体育馆北门",captbench:"CAPT · 场边看台",capsr1:"CAPT · 研讨室 1",capsr2:"CAPT · 研讨室 2",northhall:"北餐厅 · 玻璃天窗",northglass:"北餐厅 · 中央大厅",northstage:"北餐厅 · 开放麦舞台",northmic:"北餐厅 · 站到话筒前",northdeck:"北餐厅 · 木色长廊",chefwalk:"从 RC4 迎新导览点走去取餐",chefback:"从取餐台走回 RC4 电梯",northfood:"北餐厅 · 海南鸡饭",northnoodle:"北餐厅 · 鱼丸米粉",northvege:"北餐厅 · 素食",northcurry:"北餐厅 · 印度风味",northmalay:"北餐厅 · 马来风味",northseat:"北餐厅 · 厅内靠过道",northtray:"北餐厅 · 回收餐盘",rc4fair:"RC4 · 迎新摊位与五面院旗",rc4court:"RC4 · 多功能馆",rc4flags:"RC4 · 学院旗与灯架",rc4booth:"RC4 · 迎新摊位",rc4stand:"RC4 · 坐在看台边",rc4oasis:"RC4 · Oasis 休息室",rc4bean:"RC4 · 懒人沙发",rc4main:"RC4 · College Avenue East 正门",rc4sign:"RC4 · 雨棚与入口招牌",rc4lobby:"RC4 · 一楼门厅",rc4colo:"RC4 · COLO 公共客厅",rc4sing:"RC4 · 卡拉 OK 角",rc4green:"RC4 · 客厅台球桌",rc4study:"RC4 · 窗边自习室",rc4work:"RC4 · 电脑桌",orchidwalk:"RC4 门厅步行去蓝呢台球桌",orchidback:"从 RC4 游戏室回到一楼门厅",rc4stairs:"RC4 · 庭院下楼",rc4games:"RC4 · 海浪墙绘",rc4pool:"RC4 · 蓝呢台球桌",rc4kicker:"RC4 · 桌上足球",rc4music:"RC4 · 乐队排练室",rc4drum:"RC4 · 鼓手座位",rc4fitness:"RC4 · 健身房",rc4bakes:"RC4 · TR4 烘焙间",rc4lift:"RC4 · 书院电梯",rc4read:"RC4 · 二楼讨论桌",rc4aquila:"RC4 · Aquila 四楼休息室",rc4noctua:"RC4 · Noctua 八楼客厅",rc4draco:"RC4 · Draco 十七楼客厅",rc4view:"RC4 · 靠窗看校园",e4:'E4 · 庭院',e40706:'E4 · 七层走廊',office:'E4-07-06 · 办公室',e4court:'E4 · 西侧棕榈庭院',e4stairs:'E4 · 露天楼梯',e4shade:'E4 · 七层折板走廊',e4ramp:'E4 至 E5 有盖坡道',shelfback:'图书馆步行去 The Frontier',tahirback:'MD1 步行回 LT27 车站',tahirwalk:'从车站步行到 MD1',lt28road:'LT28 · 从过街处看拱顶',lectwalk:'车站步行去 LT27',lectback:'LT27 走回站台',shelfwalk:'食堂步行去医学与科学图书馆',lt27:'LT27 · Lim Seng Tjoe 讲堂',lt27up:'LT27 · 室外双跑梯',lt27back:'LT27 · 后排侧门',lt27rear:'LT27 · 最后一排',lt27view:'LT27 · 十一排入座',lt27curve:'LT27 · 弧形过道',lt27front:'LT27 · 第一排',lt27pod:'LT27 · 台上视角',lt27talk:'LT27 · 放映校园导览',lt27seat:'LT27 · 嘉宾席',lt27entry:'LT27 · 门厅入口',foswalk:'理学院 · 蓝柱连廊',fosbanner:'理学院 · 欢迎横幅',fosmeet:'理学院 · 讲堂门厅',fostable:'理学院 · 在长桌小坐',foslink:'理学院 · 彩柱长廊',foscan:'C4 · 下楼去讲堂',foslib:'LT29 · 去图书馆',foscross:'LT29 · 图书馆过街处',lt28:'LT28 · 教室入口',lt28rear:'LT28 · 上层座席',lt28view:'LT28 · 过道旁入座',lt28talk:'LT28 · 讲台投影',lt29:'LT29 · 图书馆旁的讲堂',lt29rear:'LT29 · 后排看台',lt29view:'LT29 · 中央入座',lt29talk:'LT29 · 演示台',s16hybrid:'S16-03-06 · 拼桌教室',s16pod:'S16-03-06 · 小组座位',s16solo:'S16-03-07 · 阶梯旁的教室',s16lab:'S16-05-98 · 靠窗教室',lt27stop:'LT27 · 车站 18301',lt27wait:'LT27 · 站台长椅',sciword:'Science · 草坪白字',s16loop:'Science Drive 1 · 弯道',s16:'S16 · NUS 理学院',s16porch:'S16 · 落客区',s16door:'S16 · 挑空门厅',s16lift:'S16 · 一楼电梯',s16stairs:'S16 · 去二楼',s16link:'S16 · 二楼连廊',s16food:'S16 到 C4 · 有盖步道',s16ramp:'LT27 到食堂 · 折返坡道',s16turn:'C4 · 斜坡上行',s16east:'C4 · 食堂东门',s16blue:'S16 · 五楼蓝墙',s16nine:'S16 · 九楼玻璃门',s16desk:'S16 · 九楼接待台',s16meet:'S16-09-04 · 会议室',s16table:'S16-09-04 · 桌边',lt31:'S16 · LT31 入口',lt31blue:'LT31 · 蓝色座席',lt31view:'LT31 · 靠过道入座',lt31rear:'LT31 · 讲堂后排',lt31talk:'LT31 · 投影讲台',frontier:'The Frontier · 理学院食堂',frarcade:'The Frontier · 林荫廊下',frgreen:'Academic Green · 草坪',frfood:'C4 · 沿档口逛一圈',frjuice:'The Frontier · 果汁档',frchicken:'The Frontier · 鸡饭档',frmeal:'The Frontier · 靠过道的餐桌',frtray:'The Frontier · 回收台',frtables:'理学院食堂 · 午饭时间',frcool:'C4 · 空调用餐区',frrice:'C4 · 台式饭档',frseat:'空调区 · 窗边小桌',frlift:'C4 · 一楼电梯厅',frsky:'C4 · 天井与绿植',frstair:'C4 · 露台楼梯',frloft:'C4 · 二楼天井',frmpr:'多用途室 · C4-02-01',frhall:'C4-02-01 · 开放日',frclub:'PitStop · 休息区入口',frpit:'PitStop@Science · 木格栅圆亭',frsun:'PitStop · 弧形黄沙发',frpairs:'PitStop · 校园翻牌游戏',frstudy:'C4 · 自习桌与电脑',frlock:'C4 · 储物柜走廊',frgarden:'The Frontier · 屋顶花园',frbridge:'The Frontier · 绿廊桥',frspan:'步道 · 从 C4 去 MD4',frbranch:'绿桥 · MD7 转角',frsteps:'绿桥 · MD4 侧楼梯',frbelow:'草坪 · 廊下垂藤',md1:'MD1 · 翁俊民基金会大楼',mdfront:'从食堂远眺 MD1',mdporch:'MD1 · 玻璃雨棚',md1door:'门厅的石灰石墙',md1entry:'MD1 · 玻璃门',md1seat:'一楼等候区',mdlift:'MD1 · 一楼电梯',mdstep:'MD1 · 室外大台阶',mdsecond:'二楼 · 大台阶平台',mdlink:'二楼 · 通往教学区的连廊',mdup:'从二楼步行上三楼',mdlanding:'三楼 · 转角大厅',mdwing:'MD1 · 三楼教学翼',mdhex:'LT37 · 六角墙前廊',lt37:'LT37 · 阶梯讲堂',lt37view:'LT37 · 中排过道',lt37rear:'LT37 · 后排全景',lt37stage:'LT37 · 面向讲台',lt37talk:'LT37 · 操作投影',s9look:'S9 · 湿科学楼与 MD1',s9corner:'S9 · 弧形白边幕墙',s9porch:'S9 · 架空柱廊',s9pass:'Science Drive 2 · 连桥下方',md4a:'MD4A · 医学院西端',md4pair:'MD4 · 水平遮阳百叶',msl:'医学与科学图书馆 · Medical Drive',mscross:'MSL · Medical Drive 斑马线',msgate:'MSL · 弧幕正门',msrear:'MSL · LT29 落客区',msback:'MSL · 后门雨棚',mswhite:'MSL 1F · 白色旋梯',mscafe:'MSL 1F · Good Day Café',msboard:'MSL 1F · 数字展墙',mslab:'MSL 1F · 数字学术实验室',msreturn:'MSL 1F · 还书箱',mslift:'MSL 1F · PL1 电梯',msdesk:'MSL 2F · 咨询台',msstacks:'MSL 2F · 馆藏书架',mscheck:'MSL 2F · 自助借阅机',msreading:'MSL 2F · 阅览桌',mspods:'MSL 2F · 24 小时自习区',msrecord:'MSL 2F · 录制室',msedit:'MSL 2F · 后期工作间',msquiet:'MSL 3F · 安静区',msblue:'MSL 3F · 蓝色自习格',msglass:'MSL 3F · 弧窗长桌',mscascade:'MSL 3F · The Cascade',msroom3:'MSL 3F · 玻璃讨论室',msgroup:'MSL 3F · 小组学习区',mstop:'MSL 4F · 天窗下的平台',mslounge:'MSL 4F · Study Lounge',msroom4:'MSL 4F · 讨论室 1',mshall4:'MSL 4F · 讨论室走廊',cbcerebro:'Cerebro · 入座',cbround:'Cerebro · 圆背椅',cbclass:'COM1 · 研讨室 1',cbstudio1:'研讨室 1 · 入座',cbstudiogate:'COM1 · RoboLiving Studio 门外',cbprint:'COM1 · 地下打印区',cbprintup:'COM1 · 一楼打印区',cbplone:'COM1 · 编程机房 1',cbpltwo:'COM1 · 编程机房 2',cbdesk1:'编程机房 1 · 入座',cbdesk2:'编程机房 2 · 入座',cbsection:'编程机房 1 · 后排',cbdown:'COM1 · 地下自习区楼梯',cblook:'COM1 · 转角看自习区',cbstudy:'COM1 · 窗边长桌',cbseat:'COM1 · 靠窗入座',cblift:'COM1 · 地下层电梯',cbhall:'COM1 · 一楼去 B1',ccside:'COM2 · 上楼去 COM1',ccglass:'COM2 · 二楼玻璃门',ccschool:'从 COM2 正门步行到 COM1 二楼',ccgate:'COM2 · Computing Drive 正门',ccshop:'Cool Spot · 课间小卖部',ccorder:'Cool Spot · 点单',cctable:'Cool Spot · 休息桌',ccreturn:'Cool Spot · 还餐盘',ccprint:'LT19 · 打印角',ccwalk:'从 LT19 步行到 Cool Spot',ccback:'从 Cool Spot 回 LT19',cclift:'COM2 · 电梯',ccbridge:'COM2 · 去 COM1 连廊',ccfoyer:'COM2 · 讲堂门厅',ccb1:'COM2 · 地下层',lt17:'LT17 · 扇形讲堂',lt17desk:'LT17 · 讲台',lt17seat:'LT17 · 中排入座',lt16:'LT16 · 扇形讲堂',lt16desk:'LT16 · 讲台',lt16seat:'LT16 · 中排入座',hsflat3:'HSS · 研讨室 3-2',hsflat4:'HSS · 研讨室 4-1',bbclass:'BIZ2 · 5-11 研讨室',bbfront:'BIZ2 · 5-11 讲台',bizreturn:'The Terrace 步行回 BIZ2',bizwalk:'Bizad Club 步行到 The Terrace',seadoor:'The Terrace · 南入口',seatea:'The Terrace · 饮品座位',seahome:'The Terrace · 回 BIZ2',seatree:'The Terrace · 从南侧看树',ltrear:'LT19 · 后门',ltterrace:'LT19 · 去 The Terrace',ltwest:'LT18 · 后门',ltcomp:'LT19 · 去 COM2',ltsteps:'LT19 · B1 连廊',lt19:'LT19 · 阶梯讲堂',lt19desk:'LT19 · 讲台',lt19seat:'LT19 · 中排入座',lt19foyer:'LT19 · 拱廊',lt18:'LT18 · 阶梯讲堂',lt18desk:'LT18 · 讲台',lt18seat:'LT18 · 中排入座',lt18way:'LT18 · 前门',hsway:'HSS · 三楼去 BIZ2',bbsky:'BIZ2 · 俯瞰小庭院',bbjoin:'BIZ2 · 图书馆连廊',bbsit:'BIZ2 · 走廊长椅',bbinez:'Bizad Club · 聊迎新',bbalia:'Opp HSSML · 聊花车',bbseat:'The Pulse · 窗边沙发',bbtalk:'BIZ2 · 等车的同学',bbclub:'BIZ2 · Bizad Club',bbinside:'Bizad Club · 活动桌',bbpulseup:'BIZ2 · 去 The Pulse',bbpulse:'BIZ2 · The Pulse',bbsofa:'The Pulse · 休息区',bboffice:'BIZ2 · 本科办公室',bbnlift:'BIZ2 · 教学翼电梯',bb2:'BIZ2 · 通往 HSS',bb3:'BIZ2 · 三层走廊',bb4:'BIZ2 · 四层连廊',biz2:'BIZ2 · Business Link',bbwait:'BIZ2 · 车站',bbopp:'Opp HSSML · 车站',bbunder:'BIZ2 · 穿楼车道',bbdoor:'BIZ2 · 一楼入口',bbalift:'BIZ2 · 主楼电梯',hspods:'HSS · 学习隔间',hsgreen:'HSS · Green 2',hsdesk:'HSS · 公用电脑',hsmba:'HSS · MBA Lounge',hsmsc:'HSS · MSc Lounge',hshub:'HSS · 三楼讨论区',hsseminar:'HSS · 三楼研讨室',hsroom4:'HSS · 四楼大教室',hsrag:'HSS · BizRAG 中庭',hsart:'HSS · 三楼展廊',hsstudy:'HSS · 连廊书桌',tomoro:'HSS · TOMORO COFFEE',hsorder:'TOMORO · 点单',hstable:'TOMORO · 窗边座位',hsreturn:'TOMORO · 回收',hscafe2:'HSS · 咖啡层',hsmural:'TOMORO · 咖啡墙',hscollection:'HSSML · 馆藏区',hsbooks:'HSSML · 书架',hskiosk:'HSSML · 自助借阅',hsquiet:'HSS · 预约自习区',hsstudy:'HSS · 多用途室',hsglass:'HSS · 安静层',hssign:'HSS · 花园馆名',hsstairs:'HSS · 自习室楼梯',hssml:'韩瑞生纪念图书馆',hsentry:'HSS · 一楼入口',hslift:'HSS · 一号电梯',hsp2:'HSS · 二号电梯',hseast:'HSS · 咖啡层电梯',hsplaque:'HSS · 纪念铭牌',mbbridge:'BIZ1 → HSS · 连桥',hs2f:'HSS · 2F 访客平台',tengate:'AS4 · 一楼去 LT10',tenramp:'LT 10 · 东连廊',tenweststairs:'LT 10 · 西侧台阶',as1lower:'AS1 · 二楼连廊',lt10:'LT 10 · 后排',tenclock:'LT 10 · 电子钟',tenproject:'LT 10 · 投影演示',tenchair:'LT 10 · 观众席',as4psy:'AS4 · 心理学系',as4illusion:'AS4 · 视觉实验',as4lift:'AS4 · 二楼电梯',as4drive:'AS4 · 车道入口',as4hall:'AS4 · 二层通廊',as4deck:'AS4 · 前往食堂',as4stair:'AS4 · 二号楼梯',kggym:'NUSS · 训练区',kgbistro:'会所 · 露天茶座',kggymdoor:'会所 · 去健身房',kgweight:'健身房 · 力量训练',kgcourt:'校友会所 · 网球场',kgcourtone:'会所 · 一号场',kgcafe:'Café on the Ridge · 泳池边',kgtable:'池边咖啡馆 · 窗边',kgorder:'Café on the Ridge · 点餐',kgseat:'池边 · 红伞躺椅',kgmatch:'The Ridge · 泳池全景',kgsun:'会所 · 健身房窗景',ridgewalk:'The Ridge · 木平台',ridgeview:'The Ridge · 看泳池',kgswim:'NUSS · 50 米出发点',kgreturn:'NUSS · 泳池尽头',kgpool:'会所 · 泳池阳光露台',kggate:'肯特岗校友会所 · 门廊',kgstair:'会所 · 弧形楼梯',kgview:'会所 · 二层回廊',kglounge:'会所 · 休息厅',kglift:'会所 · 电梯厅',shterrace:'校友露台 · 有盖步道',shrings:'校友露台 · 汇流',shsquare:'学院广场 · 大理石雕塑',shupper:'校友露台 · 连桥',shlook:'校友楼 · 三楼观景窗',shhistory:'校友楼 · 校史展板',shmosaic:'校友楼 · 水池雕塑',shbridge:'商学院 · 校友天桥',shlift:'校友楼 · 电梯厅',shdoor:'校友楼 · 主入口',shwater:'校友楼 · 水景回廊',shstair:'校友楼 · 螺旋梯',shfoyer:'校友楼 · 捐赠人大厅',mbmural:'BIZ1 · 创意主题墙',mbwalkway:'BIZ1 · 楼下通道',mblab:'BIZ1 · 模拟交易实验室',mbticker:'交易室 · 模拟行情屏',mbsteps2:'BIZ1 · 二楼挑空连廊',mb24:'BIZ1 2-4 · 研讨教室',mblearn:'研讨课 · 服务设计',mbstudy:'BIZ1 · 倾斜窗柱',mbhistory:'BIZ1 · 校史长廊',mbpods:'BIZ1 · 自习隔间 I',mbpod2:'BIZ1 · 自习隔间 II',mbstairs:'BIZ1 · 中庭楼梯',mbupper:'BIZ1 · 顶层回廊',mrb:'商学院 · 正门阶梯',mbatrium:'BIZ1 · 中庭',mblift:'BIZ1 · 电梯厅',mbcareer:'BIZ1 · 职业咨询',mbdonor:'BIZ1 · 捐赠墙',mbinfo:'BIZ1 · 咨询台',mbspread:'The Spread · 咖啡馆',mborder:'The Spread · 点餐',seaseminar:'COM3 · 研讨室 21',seaorange:'COM3 · 二楼会客区',seacycle:'COM3 · B3 自行车广场',seabike:'COM3 · 车库',seacreek:'COM3 · 溪边步桥',seawood:'COM3 · 木格栅入口',seavalley:'COM3 · 谷底楼梯',seasign:'Sea Building · NUS 字标',seaarrival:'COM3 · 下客区',seaentry:'COM3 · B1 电梯厅',searoad:'Research Link · 桥下',searoof:'COM3 · 屋顶花园',seapatio:'COM3 · 露天花架',seacover:'COM3 · 玻璃雨棚',searoofstep:'COM3 · 上屋顶的楼梯',seasky:'The Terrace · 天窗上方',seahall:'COM3 · 多用途厅',seatalk:'COM3 · 作品展',seaglass:'COM3 · 采光井内侧',seasocial:'COM3 · 共享门厅',comwalk:'COM1 步行至 The Terrace',comreturn:'The Terrace 步行回 COM1',seamakers:'COM3 · Makers@SoC',seaprint:'Makers@SoC · 打印圆顶',searice:'The Terrace · 鸡饭',seakopi:'The Terrace · 咖啡档',seapine:'The Terrace · 木饰灯盘',sealink:'COM1 → COM3 · 连廊',seaspiral:'COM3 · 螺旋楼梯',seab1:'COM3 · 楼梯下层',seawell:'COM3 · 玻璃采光井',sealift:'COM3 · 电梯',com3:'COM3 · The Terrace',seadome:'The Terrace · 圆顶',com1foyer:'COM1 · 二楼学习区',cerebro:'Cerebro@SoC · 课室外',com1chat:'COM1 · 和 Jamie 聊天',com1desk:'COM1 · 自习桌',com1case:'COM1 · 计算机展品',com1:'COM1 · 计算机学院',com1in:'COM1 · 玻璃门厅',com1history:'COM1 · 校史展柜',com1lift:'COM1 · 电梯',com1rail:'COM1 · 二楼栏杆',lt9:'LT9 · 阶梯讲堂',lt9stage:'LT9 · 投影讲台',lt9porch:'LT9 · 讲堂后门',lt9row:'LT9 · 中排看台',lunchwalk:'中央馆步行至 The Deck',bookwalk:'The Deck 步行回中央馆',deck:'The Deck · 圆厅',deckorder:'The Deck · 选餐',deckseat:'The Deck · 入座',deckreturn:'The Deck · 还餐盘',deckgreen:'The Deck · 夹层',decklow:'The Deck · 下层',deckhill:'The Deck · 坡道边',decklink:'LT9 · 食堂连廊',assteps:'AS8 · 大台阶',astcr:'咖啡馆 · 落地窗',aswalk:'AS8 · 图书馆指路牌',asbench:'文社 · 长桌连廊',as1:'AS1 · 三层教室',as6:'AS6 · 二层连廊',asbridge:'AS6 · 通往中央馆',asforum:'图书馆 · 连廊出口',e5drop:'E5 · 下客点',e5lane:'E5 · 黄色连廊',ecubes:'E4 · E-Cubes',cuberoom:'E-Cube 1 · 研讨室',bakery:'E4 · Arise & Shine 面包店',clubwall:'E4 · CDE Club 社团墙',westwalk:'E4 · 西翼学习长廊',e40404:'E4-04-04 · 活动室门口',cdetour:'工程区导览 · 从 E2 到 E4-07-06',common:'E3 · The Common Ground',activeclass:'E3 · 圆桌教室',e3hall:'E3 六层 · 教学走廊',cheers:'E3 · Cheers 便利店',e3print:'E3 · 打印角与售卖机',e3bridge:'E3 至 E4 · 短桥',engsign:'E4 · 工程学院草坪',edic:'E2A · 设计与创新中心',ediclift:'E2A · 一层电梯',edicbridge:'E2A · 天窗下的黄桥',ediclab:'E2A · 工作室展窗',e2lift:'E2 · B1 电梯厅',techhub:'E2 · Tech Hub',pitstop:'E1 · PitStop@CDE',spacebar:'E1-04-14 · 休息室',pooltable:'E1-04-14 · 蓝呢台球桌',bluecafe:'E1 · 蓝伞座位区',teramp:'E1 至 Techno Edge · 高架连廊',tegarden:'Techno Edge · 岩石花园',tecafe:'Techno Edge · 三层咖啡区',teplot:'Techno Edge · 社区花圃',telift:'Techno Edge · 三层电梯',telift1:'Techno Edge · 一层电梯',erccafe:'ERC · 草坪咖啡厅',ercstudio:'ERC · Radio Pulze 直播间',ercbowl:'ERC · 雨树木平台',ercstudy:'ERC 二层 · The Study',ercview:'ERC 三层 · 临窗自习室',erccourt:'ERC · 雨树回廊',erclift:'ERC · 树庭电梯',finefood:'Town Plaza · Fine Food',cllift:'中央图书馆 · 六层电梯',clforumlift:'图书馆 · Forum 玻璃电梯',clfoyer:'CLB · 休息区',chlib:'雲茂潮中文图书馆',as8:'AS8 · 临街露台',aslab:'AS8-02-01 · 电脑室',asart:'AS8 · 中庭画廊',ascafe:'咖啡馆 · 窗边座位',asentrance:'AS8 · 巴士站入口',ascourt:'AS8 · 白色中庭',asramp:'AS8 · 交错坡道',asview:'AS8 · 四楼露台',aslift:'AS8 · 电梯',ascoffee:'The Coffee Roaster',asbrew:'AS8 · 咖啡吧台',asrest:'AS8 · PitStop',aslink:'AS8 · 四层连廊',chlreading:'中文馆 · 自习隔间',chlcase:'中文馆 · 东南亚特藏',clp3:'中文馆 · LP3 电梯',cltech:'中央馆 · Tech Central',engbridge:'Engineering Bridge',e4return:'中文馆步行至 E4',librarywalk:'E4 步行至中文图书馆',e5hall:'E5 · 东西走廊',clguide:'CLB · 服务台',bookbridge:'BookBridge · 书墙内廊',clstudy:'图书馆三层 · 讨论区',cldigital:'图书馆四层 · 项目室',clstack:'图书馆五层 · 馆藏书架',clquiet:'图书馆六层 · 静读区',clpark:'图书馆 · 公园侧楼梯',tplounge:'Town Plaza · 旋梯',tpsr:'Town Plaza · 二层研讨室',tplift:'CREATE · 广场电梯',skycreate:'CREATE · 空中花园',royals:'Town Plaza · The Royals Bistro',tpwater:'CREATE · 水庭',tpudon:'Udon Don Bar · 木顶露台',tphwang:'CREATE · Hwang’s',tpsapore:'CREATE · Sapore',ercwest:'ERC · 西侧落客区',nakfoyer:'义安公司礼堂 · 红墙长廊',nakstage:'义安公司礼堂 · 舞台',nak:'义安公司礼堂 · 后排座席',faceng:'工程学院 EA · 主入口',spaceframe:'EA · 空间网架雨棚',coil:'EA · 螺旋雕塑',engseven:'E7 · 垂直花园',e7hall:'E7 · 南侧雨棚',e7stair:'E7 · 东侧长阶',techno:'Techno Edge · 林荫外廊',teseats:'Techno Edge · 天井',tecoffee:'Techno Edge · 档口',green:'Town Green',plaza:'大学城广场',sde:'SDE4',riady:'李棕中心 · 草坪正面',oculus:'李棕中心 · 圆形天窗',riadycafe:'李棕中心 · 橙椅露台',flavours:'李棕中心 · 食堂',riadygym:'李棕中心 · 健身房',riadypool:'李棕中心 · 无边泳池',riadydrop:'李棕中心 · 落客区',riadygallery:'李棕中心 · 环廊',sdedrop:'SDE1 · 锯齿形雨棚',sdestair:'SDE1 · 庭院入口',sdelobby:'SDE1 · 门廊',sderound:'SDE1 · 弧形窗',sdejungle:'SDE1 · 林荫内院',sdebutterfly:'SDE3 · 蝶形百叶',sderain:'SDE4 · 林下步道',sdeplaza:'SDE4 · 展览平台',sdegallery:'SDE4 · 模型展台',sdebaffle:'SDE4 · 六层设计工作室',sdeterrace:'SDE4 · 空中花园',sdescreen:'SDE4 · 折板幕墙',museum:'李光前自然历史博物馆',books:'图书馆廊桥',yih:'YIH 北侧入口',terrace:'学习露台',central:'中央图书馆',hall:'University Hall',ucc:'文化中心 · 铜色门廊',ucbirds:'文化中心 · 双鸟雕塑',ucfoyer:'文化中心 · 玻璃中庭',ucstage:'文化中心 · 礼堂舞台',usfront:'USC · 运动中心正门',usarc:'USC · 弧形百叶',university:'University Hall · 旗庭',chian:'李光前翼楼',erc:'教育资源中心',create:'CREATE',yusof:'Yusof Ishak House',usc:'体育中心'},
  ntu:{lakebench:'南洋湖 · 临水凉亭',garden:'南大牌坊',nanave:'南洋大道 · 华裔馆路口',circlebend:'南洋大道 · 环路岔口',heritage:'华裔馆 · 镜水广场',chcfoyer:'华裔馆 · 朱门大厅',chcwell:'华裔馆 · 八角天井',chcupper:'华裔馆 · 二层回廊',shhk:'新加坡福建会馆大楼 · 门廊',shhkgarden:'福建会馆大楼 · 阶梯花园',chcgate:'华裔馆 · 棕榈步道',science:'生物科学学院 · 科学广场',tcm:'南大中医诊所 · 门廊',emb:'李光前医学院 · 实验医学楼',skyway:'南洋道 · 医学院天桥',spms:'物理与数学科学院 · 入口草坡',sphall:'SPMS · 玻璃天窗中庭',spdrive:'SPMS · 弧形门廊',rtp:'研究科技广场 · 南洋道',rthall:'研究科技广场 · 天井',wkw:'黄金辉传播与信息学院 · 入口',registrar:'南大行政楼 · 蓝玻璃草坡',tct:'陈振传讲堂 · 镜池水柱',wings:'北区草坪 · The Wind and Wings',tctsteps:'陈振传讲堂 · 白色门廊',wkcourt:'黄金辉学院 · 彩伞庭院',wkstudy:'黄金辉学院 · 采光长廊',portico:'华裔馆 · 朱门石阶',fountain:'云南园 · 椭圆喷泉',motto:'云南园 · 校训坡',memorial:'建校纪念碑',gardenpath:'云南园 · 纪念碑石桥',pavilion:'云南园 · 八角亭',moongate:'云南园 · 月门',waterfall:'云南园 · 六米瀑布',marsh:'云南园 · 架空观景台',nanyanglake:'南洋湖 · 水上栈桥',butterfly:'南洋湖 · 蝴蝶园花架',adm:'艺术、设计与媒体学院',auditorium:'南洋礼堂 · 棕榈广场',vibrance:'南洋礼堂 · 铜雕',spine:'北区长廊 · 李伟南图书馆',arc:'The Arc · 北区学习中心',wave:'The Wave · 木拱体育馆',hive:'The Hive',hivelift:'The Hive · B5 电梯厅',uob:'UOB Innovation Hub · 南门花台',admbridge:'ADM · 池上石板桥',admeast:'ADM · 东侧台阶',admroof:'ADM · 草顶步道',admred:'ADM · 三环绿篱',hivelounge:'The Hive · B4 玻璃回廊',hiveclass:'The Hive · B4 弧形教室',hiveread:'The Hive · B5 学习圆桌',hivesky:'The Hive · L3 采光廊',hivecourt:'The Hive · 采光中庭',gaia:'Gaia',gaiaeast:'Gaia · 东坡'},
  xdu:{xbikes:'图书馆 · 单车泊位',xinfo:'图书馆 · 服务台',xtype:'图书馆 · 机械打字机',xprint:'图书馆 · 3D 打印演示',tower:'钟塔广场',qiuzhen:'求真路 · 林荫骑行道',houde:'厚德路 · 北环林荫',clock:'钟塔前',invengo:'远望谷体育馆 · 圆形广场',bronze:'远望谷体育馆 · 大台阶',cipher:'网安大楼 · 网安天下',cyport:'网络安全创新研究大楼',rotunda:'图书馆 · 环窗圆厅',xmuseum:'西电博物馆 · 馆前广场',xmdoor:'西电博物馆 · 展厅入口',xdish:'西电博物馆 · 通信与雷达',xscope:'西电博物馆 · 二层展廊',xbowl:'远望谷 · 东阶',studyroom:'图书馆 · 阅览区',librarywall:'图书馆 · 弧廊',forum:'礼仪广场 · 扇形看台',atrium:'钟塔连廊',gallery:'D 楼过厅',east:'东门校名石',stone:'东门题词石'}
 };
 walks.nwpu={
  qizhen:'启真湖畔看图书馆',
  nwpu:'东门校名石',
  hezun:'何尊广场',
  cast:'铸剑勇士',
  sail:'图书馆东桥',
  nwlib:'图书馆柱廊',
  nwdoor:'图书馆南侧入口',
  nwfoyer:'馆内沙盘与服务台',
  nwdesk:'图书馆读者服务',
  nwstairs:'阅览厅双向扶梯',
  nwstack:'藏书区',
  nwstudy:'二层临窗阅览区',
  qzl:'启真楼南步道',
  westclass:'教学西楼广场',
  eastclass:'教学东楼南侧',
  aoxiang:'云天苑田径场看体育馆',
  yuntian:'云天苑宿舍',
  xingtian:'星天苑田径场',
  npufood:'海天苑餐厅',
  qixiang:'启翔湖亲水平台 · 黑天鹅',
  qinling:'启翔湖北岸望秦岭',
  airpark:'户外停机坪',
  transport:'运输机展示坪',
  npuarts:'三航艺术馆',
 };
 Object.assign(walks.seu,{
  starshow:'至善亭 · 毕业星空（夜景）',starlane:'教学区 · 星空走廊',smartroom:'教一 · 智慧教室',
  wvpark:'无线谷 · 西侧花园',
  wvrib:'无线谷 · 银色长厅',
  wvceni:'无线谷 · CENI',
  wvlab:'无线谷 · 科研楼间花园',
  wvsouth:'无线谷 · 南侧入口',
  wvplaza:'无线谷 · 双塔裙楼',
  wvroof:'无线谷 · 屋顶球场',
  wvnotch:'无线谷 · 联合楼南院',
  wvcourt:'无线谷 · 科研连廊',
  wvnorth:'紫金山实验室 · 北广场',
  wvsign:'紫金山实验室 · 南门门廊',
  wvtown:'无线谷 · 未来网络小镇街角',
  wvtwin:'无线谷 · 双塔',
  wva5:'无线谷 · A5 楼转角',
  wvpool:'紫金山实验室 · 镜池',
  wvwing:'无线谷 · 科研楼',
  wva1:'无线谷 · A1 楼端立面',
  wvcross:'无线谷 · 东区架空通道',
  wvnwalk:'无线谷 · 东区北排',
  wvswalk:'无线谷 · 东区南排',
 });
 Object.assign(walks.xdu,{xzhuyuan:'竹园餐厅 · 树池边',xmeals:'竹园餐厅 · 一楼大厅',xcounter:'竹园餐厅 · 风味窗口',xhaitang:'海棠餐厅 · 红砖外廊',xdingxiang:'丁香餐厅 · 林荫路',xstudent:'大学生活动中心 · 湖边',xxinyuan:'信远楼 · 转角玻璃梯',xportico:'信远楼 · 挑空门廊',xlecture:'教学楼 B 楼 · 架空层',xclass:'教学楼 A 楼 · 林间入口'});
 Object.assign(walks.nus,{ysthall:'杨秀桃音乐厅 · 池座',ystcourt:'杨秀桃音乐学院 · 门前广场',ystglass:'杨秀桃音乐学院 · 玻璃前厅',ystcircle:'杨秀桃音乐厅 · 楼座',ystpiano:'杨秀桃音乐厅 · 三角钢琴',yststairs:'杨秀桃音乐厅 · 楼座入口',yihstairs:'尤索夫伊沙楼 · 采光大阶梯',yihroad:'尤索夫伊沙楼 · 街角连廊'});
 Object.assign(walks.ntu,{arccourt:'The Arc · 中庭树下',arcdeck:'The Arc · 上层回廊',arcgarden:'The Arc · 垂直花园',nshops:'北区长廊 · 书店街角',ntrade:'北区长廊 · 拱顶街市',lwnentry:'李伟南图书馆 · 台阶',lwnhall:'李伟南图书馆 · 借阅大厅',lwnread:'李伟南图书馆 · 阶梯阅读区',lwnlevel:'李伟南图书馆 · 环廊'});
 const streetTrips=[
  ['song','GUITAR','路边弹唱','听一段吉他，问问《下课以后》的歌词。','music'],
  ['reader','BOOK CLUB','长椅读书会','看看身旁的人在读什么，换一本推荐。','read'],
  ['jog','RUN CLUB','一起热身','找慢跑社的领跑员，沿树荫跑一小段。','run'],
  ['rest','JIULONGHU','坐在九曲桥上','在东大坐下来看看湖水，按 C 切换视角。','riverbend']
 ];
 for(const o of Object.values(walks))Object.assign(o,{music:'路边弹唱',read:'长椅读书会',run:'慢跑社'});
 const mainTrips=[
  ['lake','九龙湖 · 日落','湖畔散步','从月牙湾看夕阳映在图书馆的外墙上。'],
  ['flyover','空中 · 直升机','阿帕奇环校','从选中的学校起飞。按 K 环校，C 进入驾驶舱。'],
  ['boost','个人飞行','矢量飞行','从停机坪上空出发。按住 Shift 加速，E 上升，Q 下降。'],
  ['valley','九龙湖南侧','江宁无线谷','从中心楼前出发，沿水岸向西看双塔和架空连廊。']
 ];
 const utTrips=[
  ['utownwalk','大学城','Town Green','从绿地穿过廊下，走向教育资源中心。','green'],
  ['patio','大学城','学习露台','逛逛草坪北端的自习区，和同学聊聊。','terrace'],
  ['reading','肯特岗','中央图书馆','上台阶，穿过自动门。靠近空椅按 X 坐下。','central'],
  ['uhall','肯特岗','University Hall','沿着前庭草坪走向入口，抬头看门廊。','hall']
 ];
 const seuTrips=[
  ['seuCrown','湖畔','人文社科综合楼','沿玻璃基座走到庭院，抬头看塔顶的格栅。','humanities'],
  ['seuJiao','台阶前','焦廷标馆','走上台阶，看红色入口和折线形的金属屋面。','jiao'],
  ['seuTeach','教二','教学区','沿着教学楼前的林荫路散步，留意身边经过的自行车。','lecture'],
  ['seuLib','南广场','李文正图书馆','沿中轴走向门厅，回头看看月牙湾。','library']
 ];
 const e4Trips=[
  ['e4Entry','01　/　庭院','Engineering 4','沿连廊走向玻璃门，进门后在电梯前选楼层。','e4'],
  ['e4Hall','02　/　七层','七层走廊','沿地面标记走，在 E4-07-06 门牌前左转。','e40706'],
  ['e4Room','03　/　室内','E4-07-06 办公室','坐下打字、开台灯、放下卷帘。按 C 切换视角。','office']
 ];
 const homeGames=[
  ['spurs','橘园 · 菊菊园','圣安东尼奥马刺','马刺'],
  ['warriors','桃园','金州勇士','勇士'],
  ['bulls','梅园','芝加哥公牛','公牛']
 ];
 function trip(parent,info){
  const [key,place,name,text]=info,link=document.createElement('a');
  link.className='take';link.id='trip-'+key;
  link.innerHTML='<div><img alt="" loading="lazy" decoding="async" src="'+asset+key+'.webp"><em>'+place+'</em></div>'+
   '<div><div><h3>'+name+'</h3>'+icon('rightarrow')+'</div><p>'+text+'</p></div>';
  get(parent).append(link)
 }
 for(const c of streetTrips)trip('clubTrips',c);
 for(const c of mainTrips)trip('routes',c);
 for(const c of utTrips)trip('singapore',c);
 for(const c of seuTrips)trip('seuWalks',c);
 for(const c of e4Trips)trip('e4Trips',c);
 for(const c of homeGames)trip('matches',c);
 const dlg=get('sendLink'),linkPick=get('linkPick'),field=get('shareLine');
 const startPoint=get('walkPoint'),role=get('roleChoice'),startBySchool={};
 let leg=1;
 const outfit=get('lookChoice'),tint=get('tintChoice'),pose=get('studioChoice');
 const roleParam=()=>Object.fromEntries([['player',role.value],['outfit',outfit.value],['tint',tint.value]].filter(([,v])=>v!==''));
 const paint=['28515f','265996','a04732','654365','147463','99334b','c4923d','607078'];
 const chipButtons=['湖蓝','宝蓝','陶红','紫藤','松绿','枣红','暖黄','烟灰'].map((name,i)=>{
  tint.add(new Option(name,i));
  const b=document.createElement('button');
  b.type='button';b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--coat','#'+paint[i]);
  b.onclick=()=>{tint.value=String(i);refresh()};get('chips').append(b);
  return b
 });
 const faces=[...role.options].filter(o=>o.value).map(o=>{
  const p=document.createElement('button'),img=document.createElement('img'),caption=document.createElement('span');
  p.type='button';p.dataset.name=o.value;
  caption.textContent=o.text.split(' · ')[0];
  img.alt='';img.src=asset+'cast-'+o.value+'.webp';img.loading='lazy';img.decoding='async';
  p.append(img,caption);p.title=o.text;p.onclick=()=>{role.value=o.value;if(!outfit.value||outfit.value==='auto')collection=null;refresh()};
  get('portraits').append(p);
  return p
 });
 // Each button displays one quarter of a real, offline-rendered game capture.
 // Only the two sheets for the visible character and tint are requested.
 // Keep the primary action next to the current look on narrow screens,
 // while retaining one link, one tab stop and one sharing target.
 const narrowCast=matchMedia('(max-width:730px)');
 function positionTry(){
  const test=get('studioGo'),notes=get('castNotes'),row=get('rackNote').parentNode,send=get('wardrobe').querySelector('.sendSmall');
  row.append(narrowCast.matches?test:notes);
  send.before(narrowCast.matches?notes:test)
 }
 positionTry();narrowCast.addEventListener('change',positionTry);
 const fitIds=['auto','daily','sport','smart','winter','club','studio','utility','denim','ivy','tennis','coast','lift','track','noir','varsity','gig'];
 const favorite={fei:3,hong:7,ku:1,zhan:6},defaults={ning:14,ye:9,jay:15,maya:10,shen:14,lin:10,lan:11,kai:12,hong:14,ku:15,zhan:15,fei:14};
 let collection=null;
 get('freshSet').onclick=()=>{collection='new';refresh()};
 get('dailySet').onclick=()=>{collection='core';refresh()};
 get('signature').onclick=()=>{outfit.value='auto';tint.value=String(favorite[role.value]??0);collection=null;refresh()};
 outfit.addEventListener('change',()=>{collection=null});
 role.addEventListener('change',()=>{if(!outfit.value||outfit.value==='auto')collection=null});
 const rack=[...outfit.options].filter(o=>o.value&&o.value!=='auto').map((o,i)=>{
  const b=document.createElement('button'),img=document.createElement('img'),caption=document.createElement('span'),frame=document.createElement('i');
  b.type='button';b.dataset.look=o.value;b.title='选择'+o.text;
  caption.textContent=o.text;
  img.alt='';img.loading='lazy';img.decoding='async';
  img.style.left=(-100*(i%4))+'%';
  frame.append(img);b.append(frame,caption);get('rack').append(b);
  b.onclick=()=>{outfit.value=o.value;refresh()};
  return {b,img,group:['active','evening','style','daily'][i>>2],series:i<8?'new':'core'}
 });
 function reflectCast(){
  let last={};
  try{last=JSON.parse(localStorage.getItem('campus.look.1'))||{}}catch{}
  const choice=role.value||(faces.some(p=>p.dataset.name===last.face)?last.face:'ning');
  const comparePortrait=Object.hasOwn(favorite,choice),castLink=get('castNotes');
  castLink.href=(comparePortrait?'portraits':'expressions')+'.html#'+choice;
  castLink.firstChild.textContent=comparePortrait?'肖像对照 ':'表情近景 ';
  const guest=role.value&&Object.hasOwn(favorite,role.value);
  const ink=tint.value!==''?tint.value:guest?String(favorite[choice]):Number.isInteger(last.tint)&&paint[last.tint]?String(last.tint):'0';
  const look=outfit.value||(guest?'auto':fitIds[last.outfit])||'auto';
  const auto=look==='auto',worn=auto?fitIds[get('season').value==='winter'?4:defaults[choice]]:look;
  const groupShown=collection||(fitIds.indexOf(worn)>8?'new':'core');
  get('freshSet').setAttribute('aria-pressed',String(groupShown==='new'));
  get('dailySet').setAttribute('aria-pressed',String(groupShown==='core'));
  get('signature').setAttribute('aria-pressed',String(auto));
  const name=faces.find(p=>p.dataset.name===choice).textContent;
  const female=['fei','ye','maya','lin','lan'].includes(choice);
  const labels={noir:choice==='fei'?'缎面礼裙':'礼服西装',coast:female?'比基尼':'海滩短裤',ivy:female?'学院百褶':'学院西服',daily:choice==='lan'?'竞泳风':choice==='kai'?'教练服':'日常'};
  for(const o of outfit.options)if(Object.hasOwn(labels,o.value))o.textContent=labels[o.value];
  const text=get('rackNote'),fitName=[...outfit.options].find(p=>p.value===worn).text;
  const note=name+'　/　'+fitName+'　·　'+chipButtons[+ink].title;
  if(text.textContent!==note)text.textContent=note;
  for(const p of faces)p.setAttribute('aria-pressed',String(p.dataset.name===choice));
  for(const {b,img,group,series} of rack){
   b.hidden=groupShown!==series;
   b.setAttribute('aria-pressed',String(b.dataset.look===worn));
   if(Object.hasOwn(labels,b.dataset.look)){
    const label=labels[b.dataset.look];if(b.lastElementChild.textContent!==label)b.lastElementChild.textContent=label;b.title='选择'+label
   }
   if(b.hidden)continue;
   const url=asset+'wardrobe/'+group+'-'+choice+'-'+ink+'.webp';
   if(img.getAttribute('src')!==url)img.src=url;

  }
  chipButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(ink===String(i))));
  return {player:choice,tint:ink,outfit:look}
 }
 addEventListener('pageshow',ev=>{if(ev.persisted){syncGraphics();refresh()}});
 addEventListener('storage',ev=>{if(ev.key==='cf.graphics'){syncGraphics();refresh()}else if(ev.key==='campus.look.1')refresh()});
 const rideChoice=get('rideChoice'),rideBySchool={};
 rideChoice.onchange=()=>{
  rideBySchool[active]=rideChoice.value;
  refresh();linkPick.value='cruiseNow'
 };
 function setupDepartures(q,season,light,launch){
  const school=schools[active][0];
  if(startPoint.dataset.key!==active){
   startPoint.dataset.key=active;
   startPoint.replaceChildren(...Object.entries(walks[active]).map(([k,t])=>new Option(t,k)));
   if(startBySchool[active] in walks[active])startPoint.value=startBySchool[active]
  }
  const build=(args,k=active)=>launch({q,season,light,...args},k);
  const set=(id,args,k=active)=>get(id).href=build(args,k);
  if(rideChoice.dataset.key!==active){
   rideChoice.dataset.key=active;
   rideChoice.replaceChildren(...CampusRides[active].map(([id,label])=>new Option(label,id)));
   if(rideBySchool[active])rideChoice.value=rideBySchool[active]
  }
  const cruiseLabel=rideChoice.selectedOptions[0].textContent;
  get('driveMap').href=get('tourLibrary').href='drives.html#'+active+'/'+rideChoice.value;
  const view=get('cameraMode').value;
  set('cruiseNow',{drive:get('vehicle').value,cruise:rideChoice.value,...(view?{camera:view}:{})});
  get('cruiseNow').title='自动巡航至'+cruiseLabel+'附近 · 随时可以接管';
  get('cruiseNow').setAttribute('aria-label','观光巡航至'+cruiseLabel);
  const chosen=reflectCast();
  get('strollSchool').textContent=school;
  for(const [id,,,,code] of streetTrips){
   const region=code==='riverbend'?'seu':active,key='trip-'+id;
   set(key,{...chosen,walk:code,avatar:1},region);
   if(region!=='seu'){
    const img=get(key).querySelector('img'),src=asset+id+'-'+region+'.webp';
    if(img.getAttribute('src')!==src)img.src=src
   }else{
    const img=get(key).querySelector('img'),src=asset+id+'.webp';
    if(img.getAttribute('src')!==src)img.src=src
   }
  }
  const sceneStart={nwpu:'qizhen',seu:'lakewalk',xdu:'qiuzhen',nus:'ridgebus',ntu:'circlebend'}[active];
  get('compareNow').href='streets.html#'+sceneStart;
  set('streetNow',{walk:sceneStart,q:0,avatar:0});
  get('streetNow').title=school+' · '+walks[active][sceneStart]+' · 第一人称';
  set('walkNow',{walk:startPoint.value,avatar:1});
  set('studioGo',{...chosen,walk:startPoint.value,avatar:1,studio:pose.value});
  set('x7Drive',{drive:'tank',...(get('cameraMode').value?{camera:get('cameraMode').value}:{})});
  set('x7Free',{drive:'tank',play:'free'});
  for(const [key,,,,code] of seuTrips)set('trip-'+key,{walk:code,avatar:1},'seu');
  for(const [key,,,,code] of e4Trips)set('trip-'+key,{walk:code,avatar:1},'nus');
  get('walkHere').href=get('walkNow').href;
  get('walkNow').title=school+' · '+walks[active][startPoint.value];
  set('airNow',{air:'apache'});
  set('jetNow',{jet:1});
  set('visorNow',{jet:active==='seu'?'valley':1,camera:'helmet'});
  get('visorTitle').textContent=(active==='seu'?'无线谷':school)+' · 第一人称飞行';
  const highlights={
   seu:[['lakewalk','九龙湖'],['starshow','毕业星空'],['wvpool','紫金山实验室']],
   xdu:[['tower','钟塔'],['xstudent','活动中心'],['xprint','3D 打印']],
   nwpu:[['qizhen','启真湖'],['nwdoor','图书馆'],['transport','停机坪']],
   nus:[['green','Town Green'],['e4','工程四号楼'],['flavours','食堂']],
   ntu:[['garden','云南园'],['hivecourt','蜂巢'],['gaia','Gaia']]
  }[active];
  const shortcuts=['anchorOne','anchorTwo','anchorThree'];
  const directory=get('campusWalks');
  directory.href='walks.html?'+new URLSearchParams({q,season,light})+'#'+active;
  for(const [i,[walk,name]] of highlights.entries()){
   const id=shortcuts[i];
   set(id,{walk,avatar:0});
   get(id).textContent=name
  }
  set('trip-lake',{walk:'lakeside',light:'gold'},'seu');
  set('trip-flyover',{air:'apache',state:'tour'});
  set('trip-boost',{jet:1});
  set('trip-valley',{walk:'valley',avatar:1},'seu');
  set('twojets',{jet:1,gear:'pack'});
  set('gunplay',{jet:1,play:'free'});
  set('valleyDrive',{drive:get('vehicle').value,dest:'valley'},'seu');
  for(const [index,[key]] of homeGames.entries()){
   set('trip-'+key,{game:key,leg},'seu');
   get('trip-'+key).querySelector('p').textContent='主场迎战'+homeGames[(index+leg)%3][2]+'　·　第'+leg+'场'
  }
  get('gameOne').setAttribute('aria-pressed',String(leg===1));
  get('gameTwo').setAttribute('aria-pressed',String(leg===2));
  for(const [key,,,,code] of utTrips)set('trip-'+key,{walk:code,avatar:1},'nus');
  for(const code of ['create','yusof','erc','sde','plaza','museum'])set(code+'Nus',{walk:code,avatar:1},'nus');
  set('flyNus',{jet:1},'nus');
  const keep=linkPick.value;
  linkPick.replaceChildren();
  function group(title,items){
   const opt=document.createElement('optgroup');opt.label=title;
   for(const [k,t] of items)opt.append(new Option(t,k));
   linkPick.append(opt)
  }
  group(school,[['drive','驾驶 · '+get('vehicle').selectedOptions[0].textContent],['cruiseNow','观光巡航 · '+cruiseLabel],['walkNow','漫步 · '+walks[active][startPoint.value]],['streetNow','流畅街景 · '+walks[active][sceneStart]],['studioGo','试穿 · '+pose.selectedOptions[0].text],['airNow','阿帕奇直升机'],['x7Drive','X7 坦克'],['x7Free','X7 坦克 · 自由战斗'],['jetNow','矢量飞行'],['twojets','双喷背囊'],['fly','自由飞行'],['gunplay','自由战斗 · 含受伤效果']]);
  group(school+' · 地标与飞行',[[ 'visorNow',get('visorTitle').textContent],...shortcuts.map(id=>[id,get(id).textContent])]);
  group('下课以后',streetTrips.map(([key,,title])=>['trip-'+key,title]));
  group('NUS · Engineering 4',e4Trips.map(([key,,title])=>['trip-'+key,title]));
  group('东南大学 · 模拟比赛',homeGames.map(([key,place,team])=>['trip-'+key,place+' · '+team+' 第'+leg+'场']));
  group('九龙湖与无线谷',[...seuTrips.map(([key,,title])=>['trip-'+key,title]),['trip-valley','无线谷南广场'],['valleyDrive','驾车去无线谷'],['shuttle','四站接送'],['pick-pool','游泳馆'],['pick-ball','投篮练习']]);
  group('新国大',[...utTrips.map(([key,,name])=>['trip-'+key,name]),['sdeNus','SDE4'],['museumNus','李光前自然历史博物馆'],['plazaNus','大学城广场'],['createNus','CREATE'],['yusofNus','Yusof Ishak House'],['ercNus','ERC']]);
  if([...linkPick.options].some(o=>o.value===keep))linkPick.value=keep
 }
 startPoint.onchange=()=>{startBySchool[active]=startPoint.value;refresh()};
 get('gameOne').onclick=()=>{leg=1;refresh()};
 get('gameTwo').onclick=()=>{leg=2;refresh()};
 function describeLink(){
  const anchor=get(linkPick.value);
  const url=new URL(anchor.href,location.href);
  get('linkGo').href=url.href;
  const who=url.searchParams.get('player');
  const label=(el,key)=>[...el.options].find(o=>o.value===url.searchParams.get(key))?.text;
  const extra=[who?label(role,'player'):'各自的角色',label(outfit,'outfit'),label(tint,'tint')].filter(Boolean).join(' · ');
  const area=schools[url.hash.slice(1)]?.[0]||'云游校园';
  field.value=local?'https://passiondong.github.io/campus-flight/CampusFlight.html'+url.search+url.hash:url.href;
  get('shareDetails').textContent=(local?'复制在线链接，当前设备仍可离线游玩。':'')+area+' · '+extra+' · '+(label(get('quality'),'q')||get('quality').selectedOptions[0].textContent)+'画质';
  get('shareNote').textContent='';
  get('copyLink').textContent='复制链接';
  get('nativeShare').hidden=!navigator.share
 }
 get('share').onclick=()=>{describeLink();dlg.showModal();linkPick.focus()};
 for(const b of document.querySelectorAll('[data-link]'))b.onclick=()=>{linkPick.value=b.dataset.link;get('share').click()};
 linkPick.onchange=describeLink;
 get('endShare').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 get('nativeShare').onclick=async()=>{
  try{await navigator.share({title:'云游校园',text:linkPick.selectedOptions[0].textContent,url:field.value})}
  catch(e){if(e.name!=='AbortError')get('shareNote').textContent='可以使用下方的复制按钮。'}
 };
 field.onclick=()=>field.select();
 get('copyLink').onclick=async()=>{
  try{await navigator.clipboard.writeText(field.value);get('shareNote').textContent='链接已复制，可以发给朋友了。'}
  catch{field.focus();field.select();get('shareNote').textContent='已选中内容，请按 Ctrl+C 或长按复制。'}
 };

 // Build a self-contained HTML on demand. Never download another copy of
 // the same games when the user only visits the site.
 const saved=new Map(),note=get('saveNote');
 let packing=false;
 function asBase64(data){
  if(data.toBase64)return data.toBase64();
  let s='';
  for(let i=0;i<data.length;i+=24576)s+=btoa(String.fromCharCode(...data.subarray(i,i+24576)));
  return s
 }
 async function fetchPart(path){
  const response=await fetch(path,{cache:'force-cache'});
  if(!response.ok)throw Error(path);
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(!bytes.length)throw Error('empty');
  const gzip=bytes[0]===31&&bytes[1]===139;
  const raw=gzip?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():bytes;
  if(window.crypto?.subtle){
   const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',raw));
   const head=[...hash.slice(0,8)].map(n=>n.toString(16).padStart(2,'0')).join('');
   if(path.split('.')[1]!==head)throw Error('integrity')
  }
  return asBase64(bytes)
 }
 async function archive(link,e){
  if(local||saved.has(link))return;
  e.preventDefault();if(packing)return;
  packing=true;link.setAttribute('aria-busy','true');
  const title=link.querySelector('small'),old=title.textContent,name=link.getAttribute('href');
  const show=msg=>{title.textContent=msg;note.textContent=msg};
  try{
   show('准备离线文件…');
   const entry=await fetch(name,{cache:'no-cache'});
   if(!entry.ok)throw Error('shell');
   let html=await entry.text();
   const paths=Array.from(new Set(html.match(/play\/[a-z0-9-]+\.[a-f0-9]{16}\.(?:bin|webp)/g))).sort();
   if(!paths.length||!html.includes('/*LOCAL*/null'))throw Error('manifest');
   let index=0,count=0;
   const blocks={};
   async function work(){
    while(index<paths.length){
     const path=paths[index++],data=await fetchPart(path);
     if(path.endsWith('.webp'))html=html.replaceAll(path,'data:image/webp;base64,'+data);
     else blocks[path]=data;
     show('正在打包　'+(++count)+' / '+paths.length)
    }
   }
   const checks=await Promise.allSettled([work(),work(),work()]);
   if(checks.some(r=>r.status==='rejected'))throw Error('parts');
   const table=Object.fromEntries(Object.keys(blocks).sort().map(k=>[k,blocks[k]]));
   const blob=new Blob([html.replace('/*LOCAL*/null',JSON.stringify(table))],{type:'text/html;charset=utf-8'});
   const url=URL.createObjectURL(blob);saved.set(link,url);
   title.textContent='保存到本机 · '+(blob.size/1e6).toFixed(1)+' MB';
   link.href=url;link.download=name;
   note.textContent=name+' 已准备好。如果浏览器没有启动下载，请再点击一次保存。';
   link.click()
  }catch{
   note.textContent='没有生成完整文件。请确认网络正常，并使用支持解压的新版浏览器重新下载。';
   title.textContent=old
  }finally{packing=false;link.removeAttribute('aria-busy')}
 }
 get('saveCampus').onclick=e=>archive(get('saveCampus'),e);
