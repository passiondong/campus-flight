'use strict';
// Dialogue set in the virtual campus. Only offer destinations that can be
// visited on this map. The location is read from the speaker's home room.
const KentTalk=(()=>{
 const visit=k=>['去 '+WalkIn.points.nus[k][0],()=>WalkIn.go(k)];
 function place(p){
  const id=p.id||'';
  if(id.startsWith('lk-'))return '李光前自然历史博物馆';
  if(id==='capt-guide'||id==='cappool'||id==='acuOwen')return 'UTown · CAPT';
  if(/^rc4|^rcfair/.test(id)||id==='acuMaxine')return 'UTown · RC4';
  if(/^un(chef|dine)/.test(id))return 'UTown · 北餐厅';
  if(id==='bbclubguest')return 'BIZ2 · Bizad Club';
  if(id==='bbpulse')return 'BIZ2 · The Pulse';
  if(id==='bbtoeast')return 'BIZ2 · 巴士站';
  if(id==='bbtowest')return 'Opp HSSML · 巴士站';
  if(/^krg-(run|stretch)/.test(id))return 'L3 · NUSS 健身房';
  if(/^krg-(cafe|bar)/.test(id))return 'L2 · Café on the Ridge';
  if(/^krg-/.test(id))return 'NUSS · Kent Ridge Guild House';
  if(/^bizlab/.test(id))return 'BIZ1 · 模拟交易室';
  if(/^bizclass/.test(id))return 'BIZ1 · 2-4 研讨室';
  if(/^bizpod/.test(id))return 'BIZ1 · 自习区';
  if(id==='bizhistory')return 'BIZ1 · 校史展';
  if(id==='bizbar'||/^bizbrunch/.test(id))return 'The Spread · 商学院';
  if(/^biz/.test(id))return 'BIZ1 · 商学院中庭';
  if(id==='seacycle')return 'COM3 · 自行车广场';
  if(id==='searoof')return 'COM3 · 屋顶花园';
  if(id==='seahall')return 'COM3 · 多用途厅';
  if(id==='seamaker')return 'COM3 · Makers@SoC';
  if(/^sea(diner|cook)/.test(id))return 'COM3 · The Terrace';
  if(/^cbclass/.test(id))return id==='cbclassSophie'?'COM1 · Cerebro':'COM1 · 研讨室 1';
  if(/^cb(read|lab|page)/.test(id))return id==='cbpageupper'?'COM1 · 一楼打印区':'COM1 · 地下学习区';
  if(/^com1/.test(id))return 'COM1 · 二楼学习区';
  if(/^deck/.test(id))return 'The Deck · 文社食堂';
  if(/^cc(break|vendor)/.test(id))return 'LT16 · Cool Spot';
  if(id==='hsbar'||id.startsWith('hscoffee'))return 'HSS · TOMORO Coffee';
  if(id.startsWith('hspod')||id.startsWith('hsdata'))return 'HSS · 小组学习区';
  if(id.startsWith('hsfloats'))return 'HSS · BizRAG 展廊';
  if(/^hs/.test(id))return id==='hsbooks'?'HSSML · 馆藏区':id.startsWith('hsmpr')?'HSS · 多用途室':'HSS · 安静自习区';
  if(id==='tenlecturer')return 'LT 10 · 讲台';
  if(id==='as4-visit')return 'AS4 · 心理学系';
  if(id.startsWith('as8')){
   if(id==='as8guestGrace')return 'AS8 · PitStop';
   if(/^as8(brewer|guest|wait)/.test(id))return 'AS8 · The Coffee Roaster';
   return 'AS8 · 中庭'
  }
  if(/^chw/.test(id))return '雲茂潮中文图书馆';
  if(/^ch/.test(id))return 'CLB · 东南亚特藏';
  if(/^cl/.test(id))return 'Central Library';
  if(/^erc/.test(id))return 'Education Resource Centre';
  if(/^radio/.test(id))return 'ERC · 电台';
  return p.homeHall||'Kent Ridge'
 }
 function speak(p,say,photo,bye){
  const id=p.id||'',guided=(line,...spots)=>{
   const v=spots.filter(k=>WalkIn.points.nus[k]).map(visit);
   say(line,[...v,photo,bye])
  };
  if(id.startsWith('lk-')&&MuseumVisitors.lines[id.slice(3)])return guided(...MuseumVisitors.lines[id.slice(3)]);
  if(id==='cbclassSophie')return guided('下节课还早。我想去楼下找个位置，和大家核对一遍明天的演示。','cblook','cbstudy','cbclass');
  if(/^cbclass/.test(id))return guided('今天学的是怎么用曲线画三维图形。屏幕上的线看起来像海浪，等会儿打算去机房试试。','cbstudio1','cbplone','cbcerebro');
  if(id==='capt-guide')return guided('我们从这边上几级台阶就到北餐厅。想去琴房的话，搭旁边的电梯去 B1。西侧庭院还有几把红伞，雨停了可以去那儿坐坐。','captlift','captblack','captcourt');
  if(id==='rc4-guide')return guided('我正准备去迎新会。顺着一楼长廊一直往西，进体育馆就能看到五面旗。想找个安静的地方，可以去 Oasis 那几张懒人沙发。','rc4fair','rc4oasis','chefwalk');
  if(id==='acuOwen')return guided('一楼这间阅读室离球馆很近。我下午还要去六楼温习，那里有一整面白板。','captsix','capsr1','capttea');
  if(id==='acuMaxine')return guided('这里和 Oasis 不一样，可以一起看书。要是觉得累，跟我去客厅看看今天有什么活动？','rc4colo','rc4oasis');
  if(id==='rc4pool'||id==='cappool'){
   const r=id==='rc4pool';
   return guided('点桌面就能瞄准，黄线是目标球大概会走的方向。一次六颗，看你几杆能清台。旁边的桌上足球也能玩。',r?'rc4pool':'cappool',r?'rc4kicker':'capkick')
  }
  if(/^rcfair/.test(id)){
   if(['rcfair1','rcfair3','rcfair4'].includes(id))return guided('等活动结束我想去吃饭。我们和 CAPT 共用一个餐厅，顺着指引就能找到取餐台。','chefwalk','northfood','northseat');
   if(['rcfair2','rcfair6'].includes(id))return guided('看到蓝旗了吗？那是 Draco。十七楼的窗户能望到书院外面。要是想看整排旗帜，往场地中间退几步就行。','rc4flags','rc4lift','rc4view');
   return guided('欢迎来迎新会，想去活动室看看吗？B1 的游戏室有两张球桌，旁边是琴房。要去找朋友的话，也可以从这里走到 CAPT。','orchidwalk','rc4music','pineback')
  }
  if(/^undine/.test(id))return guided('我喜欢天窗底下这几排长桌。你看那边还搭了一个小舞台，到了开放麦的晚上就热闹了。','northmic','northfood','northtray');
  if(id==='tcdesk')return guided('欢迎来 Tembusu。餐厅在两座书院中间，顺着蓝牌子上台阶就到。想去吹风，穿过门厅到花池那边，往下看就是舞台。','hallwalk','stagewalk','tcgame');
  if(id==='tcroom')return guided('我在改社团的海报。旁边那张沙发可以看到屏幕，放映室在走廊对面，你去过吗？','tcsofa','tcbox','tcabbey');
  if(id==='tcfoos')return guided('来一局桌上足球吧，先得三分就赢了。想一起看球的话，旁边沙发还有空位。','tcgame','tclounge');
  if(/^tcWest/.test(id))return guided('从书架上抽了一本薄薄的小册子，里面写的是住在这儿的同学过的一天。在天台等雨停的时候读正好。','tcnote','tcbench','tcoasis');
  if(/^tcaud/.test(id))return guided('今天的节目还没开始。上台试试站在话筒前是什么感觉？抬头还能看见白色连廊。','tcmic','tcwest','stageback');
  if(/^tcf\d/.test(id))return guided('第一次来这里听论坛吗？前排能看到嘉宾席的名牌。结束后我准备去书院餐厅。','tctalk','tclectern','southfood');
  if(/^awcourt/.test(id))return guided('树荫底下能看见两座桥。沿下面走，穿过写作中心就能去多媒体教室。上到连桥，还能到阅览室。','acwrite','acread','acseminar');
  if(/^acu/.test(id))return guided('我们做的那对小楼放在工作坊里了。从塔楼进门，看到玻璃隔间就是。','acmodel','accourt','acav');
  if(/^utdine/.test(id))return guided('今晚这里两边都有空位。餐台尽头有绿色回收台，吃好把托盘放上去就行。','southseat','southtray');
  if(/^u[nt]chef/.test(id)){
   const hall=Venues.rooms.find(v=>v.servingHall&&!!v.north===(id[1]==='n'));
   const [type,...menu]=CollegeDining.menu[Number(id.slice(6))];
   if(Mealtime.busy)say(Mealtime.status==='empty'?'绿色回收台在取餐区两头，托盘放上去就行。':'餐桌都在窗边，找个位置慢慢吃吧。',[bye]);
   else say('今天这边有'+menu.slice(2).join('、')+'。你想尝哪一种？',[['选份餐点',()=>DeckKitchen.order(hall,type,menu)],bye]);
   return
  }
  if(id==='bbclubguest')return guided('正在给迎新活动画路线图呢。要找同伴的话，到门外右边那座木楼梯上五楼，The Pulse 里有几张长沙发，常有人在那儿讨论。','bbpulseup','bbsofa','bizwalk');
  if(id==='bbpulse')return guided('这里是 The Pulse，隔着走廊就是本科办公室。我们刚开完会，还空着两个位子，一起坐会儿吧。','bbseat','bboffice','bbclub');
  if(id==='bbtoeast')return guided('你看马路从楼底下穿过去了。上头有座长长的走廊。从车站旁边的门上二楼，走到尽头再右转，就能去图书馆。','bbdoor','bbalift','bb2');
  if(id==='bbtowest')return guided('对面就是商学院二号楼。刚才去图书馆看了学生做的花车模型，居然用了这么多小零件。','hsrag','bbwait','bbclub');
  if(id==='krg-bar'){
   const cafe=Venues.rooms.find(o=>o.cafeName==='Café on the Ridge');
   if(!cafe)return;
   if(Mealtime.busy)say(Mealtime.status==='empty'?'绿色回收台在柜台旁，放下餐具就好。':'靠窗还有两张桌子，坐下就能看到泳池。',[bye]);
   else say('今天有三文鱼贝果和两种松饼。游完泳想喝点什么？',[['看看菜单',()=>GuildCafe.order(cafe)],photo,bye]);
   return
  }
  if(id==='krg-greeter')return guided('欢迎来校友会所。上面回廊的连桥通向校友楼。去泳池可以乘电梯到二楼，沿球场走到尽头。','kglift','shfoyer','kgpool');
  if(id.startsWith('krg-cafe'))return guided('我喜欢这排窗边的位子，早上有人在外面游泳。咖啡柜台对面有楼梯，上去就是健身房。','kgorder','kgsun');
  if(/^krg-(run|stretch)/.test(id))return guided('我从这里能看到泳池的另一头。想游一次五十米吗？到第五道就能开始计时。','kgswim','kgcafe');
  if(id==='bizbar'){
   const cafe=Venues.rooms.find(o=>o.cafeName==='The Spread');
   if(!cafe)return;
   if(Mealtime.busy)say(Mealtime.status==='empty'?'还托盘的话，沿着柜台往里面走，绿色牌子底下就能放。':'冰咖啡上桌了。里边木格栅旁还有空位。',[bye]);
   else say('刚烤好一炉香蕉松饼。想吃咸口的，试试三文鱼贝果吧。',[['看菜单',()=>BizSpread.order(cafe)],photo,bye]);
   return
  }
  if(id==='bizhost'){
   const look=['那面彩色的墙是什么？',()=>guided('那是捐赠墙。上面的连廊在二楼，站在那儿能看见两排圆桌。','mbdonor','mbhistory')];
   const where=['图书馆怎么走？',()=>guided('去中庭另一头坐电梯到二楼，沿北侧的连廊找图书馆指示牌。','mblift','mbbridge','hssml')];
   say('欢迎来商学院！从大门进来，沿着吊旗走就能找到电梯和职业咨询办公室。',[look,where,photo,bye]);return
  }
  if(id.startsWith('frseat')){
   const things=['等下要去图书馆找一张靠窗的桌子。','今天风不小，坐在垂藤旁边很舒服。','吃完沿草地走到对面，正好能看到 MD1 那排铜色的板。'];
   guided(things[Number(id.slice(6))%3],'mswhite','md1');return
  }
  if(id.startsWith('frcook')&&FrontierMarket.chat(p,say,bye))return;
  if(id.startsWith('deckcook')&&DeckKitchen.chat(p,say,bye))return;
  if(id.startsWith('deckseat')){
   const row=['天窗下面的圆台是我们约好碰头的地方。今天打算去咖啡馆坐坐。','顺着写着回收的绿牌就能还餐具。我习惯吃完去图书馆复习。','这里风很舒服。往圆厅那边走，楼梯旁边就是去 AS1 的长廊。'][+id.slice(8)%3];
   guided(row,'as1','ascoffee');return
  }
  if(id.startsWith('hsdata'))return guided('屏幕右边是每小时点咖啡的人数。什么时候排队最久，得看前一小时还有多少人没拿到饮料。下课去楼下看看？','tomoro','hsdesk');
  if(id.startsWith('hspod'))return guided('我习惯在绿色隔间里读书。旁边长桌上的电脑也能用，找一把空椅子坐下吧。','hsgreen','hsdesk','hsart');
  if(id==='hsfloats1')return guided('从这条连桥过去，就是商学院的中庭。同学们做的花车装饰就在楼上，站在纪念牌前一抬头就能看到。','hsrag','hsart','mbbridge');
  if(id==='ccvendor'){
   const cafe=Venues.rooms.find(o=>o.isCom2);
   if(!cafe)return;
   if(Mealtime.busy)say(Mealtime.status==='empty'?'吃好啦？餐桌后面的绿色牌子下就是回收台。':'从这边绕过冰柜，木桌那边有位子。',[bye]);
   else say('冰咖啡和咖椰吐司刚做好。想吃点清爽的？今天还有水果杯和柠檬茶。',[['看菜单',()=>ComputingBreak.order(cafe)],photo,bye]);
   return
  }
  if(id.startsWith('ccbreak')){
   if(id==='ccbreaklunch')return guided('下一节课在 LT17，吃完这口就得走了。你要去教室吗？沿着这排商店走到尽头就能看到门牌。','lt17','ccprint','lt16');
   return guided(id==='ccbreakwait'?'我在等室友，一会儿去 LT16 占座。顺着咖啡香走过来，一下课就能买到点心。':'去 LT19 那边的打印角吧，那里能打印从商学院过来的路线卡，不用上下楼。','ccorder','lt16','ccprint')
  }
  if(id==='hsbar'){
   const cafe=Venues.rooms.find(o=>o.isHSS);
   if(!cafe)return;
   if(Mealtime.busy)say(Mealtime.status==='empty'?'把托盘放到绿色牌子下就好。':'那边有空的圆桌，趁热吃吧。',[bye]);
   else say('要不要来一杯拿铁，配块巧克力松饼？今天也有冰茶和贝果。',[['看菜单',()=>HonCoffee.order(cafe)],photo,bye]);
   return
  }
  if(id.startsWith('hscoffee'))return guided(id==='hscoffee2'?'课间我们在这里碰头。靠窗的位子光线好，沙发就留给想打个盹的人吧。':'进门看到墙上的大咖啡杯就到啦。我打算再坐一会儿，下楼借本书。','hsorder','hsmural','hskiosk');
  if(id==='hsbooks'){
   guided('感应门进来，左手边有台亮蓝灯的借阅机。我把四篇校园短文留在里面了，翻到最后还能亲自去故事里的地方。','hskiosk','hsquiet','hseast');return
  }
  if(/^hs(read|mpr)/.test(id)){
   guided(id==='hsread-b'?'我复习时喜欢靠着隔板坐。里面就是藏书区，刚才路过时还见到几本运营管理的书。':'休息的时候我喜欢去小花园。坐一号电梯到 2F，出电梯走到有两块纪念牌的大厅，往外就能看见棕榈树。','hscollection','hssign','hslift');return
  }
  if(id==='tenlecturer'){
   guided('往后面坐几排试试，点「看投影」能参加两个小实验。下课后从电子钟旁的门出去，穿过连廊就是 AS4。','tenchair','as4lift','as4illusion');return
  }
  if(id==='as4-visit'){
   guided('刚才有两个同学在走廊尽头争论橙色圆点的大小。往食堂的方向走，猜猜哪个更大？你还可以把旁边的圆暂时藏起来。','as4illusion','as4deck','as4lift');return
  }
  if(id==='as8brewer'){
   const roast=['你自己喝哪一种？',()=>say('我喜欢先抿一口黑咖啡，等它稍凉一点，再试一口。你也可以坐在玻璃转角旁边，刚好看得到中庭。',[
     ['哪里能坐？',()=>guided('小圆桌还有空位。走近空椅子，点一下入座，起身时朝前走就行。想坐沙发的话，隔壁是 PitStop。','asrest')],bye])];
   const ask=['我想去图书馆',()=>guided('穿过中庭去 AS8 电梯，选 L4。出电梯后跟着连廊的蓝色指示牌，经 AS6 二层去中央馆。','aslift','clguide')];
   say('你是从巴士站上来的吧？进门就能闻到咖啡香。要在这里歇会儿吗？',[roast,ask,photo,bye]);return
  }
  if(id.startsWith('seacook')){
   const i=Number(id.slice(7)),r=Venues.rooms.find(q=>q.diningName);
   if(r&&DeckKitchen.menu[i]){
    if(Mealtime.busy)say(Mealtime.status==='empty'?'空盘就送去绿色的回收台吧。':'先坐下来尝尝，有空再来！',[bye]);
    else say(({5:'喝咖啡还是茶？怕热的话，来杯青柠汁也好。',6:'酿豆腐，配叻沙还是清汤？',9:'今天有烧鸡和白斩鸡。想吃酸甜口味的话，可以选柠檬鸡。',8:'想多吃点菜吗？有青菜、豆腐，还有菇类。'})[i],[['看看菜单',()=>DeckKitchen.order(r,i)],['在哪儿坐？',()=>guided('天窗下的树旁边有几张空桌。靠窗的饮品档也有座位。','seadome','seakopi')],bye]);
    return
   }
  }
  if(id.startsWith('seadiner')){
   const seat=[
    ['我在等今天的报告搭档。跟他说了「大树旁边」，结果他跑到楼顶去了。你也可以坐这边。','seadome','sealift'],
    ['我喜欢这里的鸡饭。你看树后面那排亮着灯的小店，沿着弧形柜台过去就能找到。','searice','com3'],
    ['你也要去 COM1 吗？等我把餐盘还了。沿着顶上挂蓝牌的连廊走，途中不用下楼。','sealink','com1history'],
    ['从这边出去就能看见两条通道。平着走，过了 LT19 后门就是商学院四楼。走旁边的楼梯下去，第三层可以进讲堂的前门。','ltrear','lt19foyer','seakopi']
   ][Number(id.slice(8))];
   if(seat){guided(...seat);return}
  }
  if(id.startsWith('cbread')){
   if(id.endsWith('3')||id.endsWith('2'))return guided('这里的长桌够我们几个人摊开笔记。沿着窗户这侧走，再从木扶手楼梯上去，就能回一楼。','cbdown','cbhall','cbseat');
   return guided('阳光好的时候，我喜欢坐在窗边。这儿是地下层，走到另一端就是编程机房。','cbseat','cbplone','cbpltwo')
  }
  if(id.startsWith('cblab'))return guided(id.startsWith('cblab1')?'今天在做地形网格练习。我想把校园的小山坡画出来，先试试屏幕上那条曲线。':'我在试着用点和线画校园。像一楼的连廊就能把三座楼连在一起。','cbdesk1','cbdesk2','cblook');
  if(id.startsWith('cbpage'))return guided('我来打印上课要用的讲义。地下层有几张适合讨论的长桌，要不要一起去？','cblook','cbdesk1','cblift');
  if(id.startsWith('com1')){
   const choice={
    com1Nora:'写报告的时候，我喜欢坐靠近木墙这边。要看学院最早用的电脑吗？一楼有一排小展柜。',
    com1Jamie:'刚读到远程教学那段。1992 年就有人隔着太平洋给这里的学生上课了，楼下的时间线里能看到。',
    com1Sid:'我还差一页投影就能交稿了。你看到那根绿色的柱子了吗？走过去就到 Cerebro 了。',
    com1Lea:'我在等下一节课。你要是想看特别老的键盘，可以下楼去门厅看看。'
   };
   guided(choice[id]||'刚才来得晚，还好这里有张大桌子。我们在等最后一个组员，他还在楼下看展。','com1history','cerebro');return
  }
  const friendly={
   seacycle:['刚把车停好，坐下来喝口水。沿小桥走到头，左手边的楼梯能上到下客区。进玻璃门坐电梯，就到餐厅了。','seaarrival','com3'],
   searoof:['风一吹，格栅的影子落在书上，有点像五线谱。沿着树池走到弧形雨棚，那里有楼梯可以下去。','seacover','seawell'],
   seahall:['这边今天是学生作品展。喜欢屏幕上的曲线吗？顺着楼梯走到玻璃门后面，工作室里可以自己打印一座小圆顶。','seamakers','seaprint'],
   seamaker:['我想把食堂屋顶那扇圆窗缩小，装进背包。后面工作台上有一台贴着 04 的打印机，过来试试？','seaprint','seadome'],
   as8steps:['我在这里等人，正好能看见咖啡馆的门。沿台阶上去，转过栏杆，再顺着坡道就能到电脑室。','aslab','ascoffee'],
   as1read:['这排教室就在黄色吊顶的另一头。去咖啡馆的话，沿着带长桌的走廊回到 AS8，再搭电梯下一楼。','aslink','ascoffee'],
   as6pass:['从这里去中央图书馆，沿蓝牌转两个直角弯。你会看见玻璃电梯和四楼的入口。','clforumlift','clstudy'],
   as8wait:['我上次等一杯咖啡的工夫，朋友从坡道一路绕到了二楼。我还以为得坐电梯呢。','ascourt','asramp'],
   as8guestMia:['我在赶小组报告。坐这儿能看见人从圆弧玻璃那头走过来，刚好等组员。','ascourt','clstudy'],
   as8guestAmir:['一会儿有场讲座。我想从四楼的连廊过去，不怕淋雨。','aslift','aslink'],
   as8guestGrace:['我把书签夹在下一页就忘了时间。你要不要也找个地方坐坐？沙发旁边还有几盒桌游。','asrest','ascoffee'],
   as8look:['我在等对面回廊的人。这里的白色平台很像相框，人一走过去，就是一张照片。','asramp','asview'],
   as8meet:['我们说好在坡道底下集合。第一次来，我还从走廊绕了整整一圈。','aslift','ascoffee'],
   as8meet2:['从旁边那扇玻璃门出来，往左看就能看到圆形咖啡店招牌。','ascoffee','asrest'],
   as8info:['沿着坡道上楼时留意脚下。走到最上面，还能回头看到刚走过的桥。','asramp','asview'],
   as8laptop:['我先在这儿把最后一页排好版，再去图书馆找组员。','cldigital','clquiet'],
   clbGuide:['要看看书桥吗？这里的游戏导览可以带你进去。要找中文馆，先到五层转 LP3 或走专用楼梯。','bookbridge','clp3','chlib'],
   clbCafe:['柜台旁边有空桌子。喝完东西想休息一会儿，可以去门厅那边找张沙发。','clfoyer','clguide'],
   clb0:['我等雨停了再回去。站在门口往上看，横跨大厅的书桥就像一排发光的书。','central','bookbridge'],
   clb1:['同学说在升降机那儿见，我刚发现外头还有一部玻璃的。','clforumlift','cllift'],
   clb2:['我们读书会正打算找一间讨论室，今天想聊聊街道和建筑。','clstudy','bookbridge'],
   clb3:['在五层的书架尽头能翻校园手记。我最喜欢那篇写遮阳板的，你也去找找看？','clstack','e4'],
   clstacks:['架头有字母和数字。看见 A、B、C、D 就能翻开校园手记，每一篇还会带你去文里写的地方。','clstack','clguide'],
   chw1:['这里是雲茂潮中文图书馆。入门经过圆环往里走是自习区，坐 LP3 下一层可以去东南亚特藏。','chlreading','chlcase'],
   chwa:['我从工程学院过来，在画着波浪的墙边转弯，顺着黄色天花板走，刚好就到圆环门了。','e4return','chlib'],
   e5hallEmma:['你也在找中文馆吗？沿着 E5 这条走廊走到天桥，过桥后留意那幅波浪壁画。','librarywalk','engbridge'],
   e5hallTom:['我刚从天桥那头回来。那边的中文馆有扇圆环门，在黄色顶棚底下。','chlib','e4'],
   ercHost:['想坐外面还是屋里？沿着屋檐走可以看到 Town Green，那边的桌上经常摆满笔记本。','ercview','green'],
   ercWait:['我把作业写完再下楼去坐一会儿，今天的草坪应该很热闹。','green','ercstudy'],
   cdeBakery:['我刚把面包摆上柜。你往工程楼里走，会看到电梯，七楼那间办公室也可以去看看。','cdetour','office'],
   e3Shop:['这边是 E3。来买饮料的同学常问打印机在哪儿，我可以带你去。','e3print','common'],
   tpUdonChef:['窗口旁边有空位。吃完可以去旁边的水庭走走，傍晚那里能看到楼上的灯。','tpwater','skycreate'],
   tphwang:['出门就能看到水池和对面的玻璃塔。你抬头看看，那上面还有好几座空中花园。','skycreate','tpwater']
  };
  const item=friendly[id];
  if(item){guided(...item);return}
  const options=[
   [/^bizclass/,['刚才在讲台上讨论了一个咖啡馆排队的问题。你过去看看，点一下就能试着回答。','mblearn','mbspread']],
   [/^bizlab/,['你看窗户上面那条绿红相间的灯带，都是给练习用的模拟行情。坐在靠玻璃墙这排，能一直看到对面的中庭。','mblab','mbstairs']],
   [/^bizhistory/,['你也喜欢看校史吗？原来 1961 年这里的工商管理还只是经济系的一门课。展板前可以点开不同的年份。','mbhistory','mbdonor']],
   [/^bizpod0/,['这一排望出去正好能看到楼下。我来这里和同学对一下演示稿。','mbhistory','mbpod2']],
   [/^bizpod/,['我习惯坐蓝色隔间，这一排窗户早上很亮。你也可以坐在对面，那儿还有空位。','mbpods','mbatrium']],
   [/^bizcareers/,['我刚陪同学练完一场模拟面试。你在玻璃门外看见的那排椅子，就是大家等候的地方。','mbatrium','mbspread']],
   [/^bizbrunch/,['这份松饼趁热吃最香。点完餐可以把托盘端去中庭，坐在圆桌旁看人来人往。','mborder','mbatrium']],
   [/^bizbook[03]/,['小组约好在红桌子这边碰头。你猜怎么着？从那头数和从这头数，第三张桌子居然不一样。','mbspread','mbatrium']],
   [/^bizbook/,['读到一半我会抬头看天窗。你也可以上楼，二楼有一排红色隔间，坐进去就安静了。','mbpods','mblift']],
   [/^chw/,['这里的单人桌有隔板，我喜欢坐在里面看旧报纸。你从入口看过来，先看到的是木色圆环。','chlib','clp3']],
   [/^ch/,['我在找一册关于海峡港口的资料。这层能去中央馆，也可以上楼去看中文书。','chlib','clstack']],
   [/^clq/,['这边说话要轻一点。我常坐在窗边，看书累了就抬头看两眼树。','clstudy','cllift']],
   [/^clr/,['从桌边起身走到架头，那里可以翻开一册校园手记。','clstack','clguide']],
   [/^clp/,['我们想把小组项目放到玻璃幕墙前面展示。大厅外的另一部电梯可以直达这一层。','clforumlift','cltech']],
   [/^cld/,['我在等队友一起过一遍展示稿。四层的研讨空间也值得去看看。','cldigital','cltech']],
   [/^radio/,['我们在录一段大学城的声音。剪完这段采访，我要去大草坪走走。','green','ercview']],
   [/^erc/,p.seated&&p.desk==='book'?['我最喜欢薄薄的窗框投在桌上的影子。念书念到下一章，影子也悄悄移到另一边了。','ercview','erccafe']:['我在看 Town Green 那边有没有朋友。顺着楼下的弯檐走，能找到咖啡馆和电台。','erccafe','ercstudio']],
   [/^tpud|^tpBar/,['我在等一碗乌冬面。木顶下面有风，你来这边坐吧。','tpudon','tpwater']],
   [/^tpd/,['这边的座位能望见广场。再往玻璃塔那边走，楼上的空中花园也可以去。','tphwang','skycreate']],
   [/^tpUtown|^tpFount|^tpGdns/,['绕到水庭边看，水里能同时映出树和楼顶。上面还有一座空中花园。','tpwater','skycreate']],
   [/^tp/,['午饭时间一过就比较好找位置了。想去别处逛逛的话，外面就是 Town Plaza。','plaza','tpudon']],
   [/^cdeCube/,['我在排练下次社团分享。站到台前就能看见，后排也能看清投影。','ecubes','clubwall']],
   [/^cde/,['社团墙上有这几年的活动。你找得到我们经常去开会的地方吗？','ecubes','bakery']],
   [/^e3/,['报告写得差不多了。想去看看 E4 吗？顺着走廊过去就是。','e3bridge','e4']],
   [/^pitTea|^ps/,['我到 SpaceBar 歇一会儿。想动一动的话，另一头可以打台球。','spacebar','pooltable']],
   [/^edic/,['我刚把桌上的作品收好。连接两栋楼的桥正好能看见工作室的窗。','ediclab','edicbridge']],
   [/^tegarden|^tecafe/,['我喜欢坐在屋檐下面。先喝一杯，再绕到种蔬菜的那边看看。','tegarden','teplot']],
   [/^techno/,['这边午饭时特别热闹。吃完坐电梯上去，还有咖啡馆和露台可以逛。','telift1','tecafe']]
  ];
  const row=options.find(([re])=>re.test(id));
  if(row)guided(...row[1]);
  else guided(p.seated?'你也可以找把空椅子坐坐。走到旁边，面向它，按 X 或下方的入座键。':'我正要去中央图书馆。你想一起去，还是去大学城逛逛？','clguide','plaza')
 }
 return {place,speak}
})();
