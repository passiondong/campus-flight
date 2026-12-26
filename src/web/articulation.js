'use strict';
// Silent dialogue. These are broad mouth-shape classes, not a synthesizer.
// Initial and vowel classes were grouped offline with pypinyin 0.56 for the
// characters in the game's script. Polyphonic characters use a common reading.
const SpeechCue=(()=>{
 const groups={"05":"一丁七习井京亭仅今以仪伊低体你例依信停其净凌凝几击刺力医印即厅历及另听启咨喜器四地型基境奇姿子字季宁定尼尽己已席应底庭廷引形影径心怡急性息情意戏技抵拟提擎新旗易星映景晰晴曦替期机李析林梨梯椅次欣此气汽清漆理璃礼离积移立第篱精系紀紧紫级纪细经继绩翼脊膝自艺荫菁行衣裔西计记请资赢起轻辑迎近进迹逆邻醒里金钉银镜陵隐集青静音顶饮骑鳍黎齐","01":"三下两乔交享亮他代件价伞佳倒健像元先光全兰关再冠减刊划刚到前加化华单南卡原参叫台号向含呀告员响哪唐唤啦嗨囊团园圆圈在块坛堂塔塘塞墙夏外大天太央夹奥奶她好姜它安完宽导将小尧岗岚岛岩岸崖嵌巷带年广廊延建开弯弹强当往待忘快念态悬想感愿才打扬抢抬拉拿挂按挑挡换掉探掩摇操擦改效教散料断旋早旷显晃晚暂暖曜朗望杂权杆材条来杨枣架栏校样桃框桥棠椒楠榄橄檐欢段江汤沿洋浅浩浪海消涵淮渲湾源滑灿炀点烟焦煎爱牙狭玄玩环现瓦田电画盖相看眼瞰短研碍碗端筐答签简算管箭篮糕纳线练缘罐网翔老考耗聊联肖肩脚腩航舱花苑茄草荐菜蓝藏要见观览角言讲话该详调谈谦赛赶趟跨跳踏踩载轿较辆达还远连选逛道遥邀那采量链键间阳阿降院陶难雅靛靠韩项颜颠餐館馆香驾骁验高鲜鸟黄","31":"上产传创刷刹創勺占叉双召商善场宅察少尝展山川巢差常庄张战找抄招捎掌摔撞敞朝札染查栅沙湛潮炒烧然照状畅瞻砂稍穿窄窗站章绍绕苒装让超转软长闪障","14":"不布幕木步母沐目部铺","04":"与乎九于云互五休会估修六具剧务勿区午去取句吴呼回固图圖土均域女娱存宿寓对就局屈屋岁巡巨库度弧归录徐恢户护挥据推故无旧昏曲最桂桔橘武氲流浏浴涂混湖滚灰炖牛物独率球琥留盔碎究突素组绘续绿肚育舞菇菊蓄虚裙规训许论询读谷足距路轮运退途速遇邱郁钮队阻陆随隼雨雾需露顾预骨","03":"业个为乐也了二些介伟位何侧借偉儿内册写冷切列刻卫却叠可叶各合呢味和哥喝围夜姐学學客尾层很得微怎截择掠接文斜更月未杰柯根格横歇测灯特珂界登的确禾科稳等策类累约纬结给维缺而耶肯能色节藤血街衡褐课谢贴越跟违野铁问阅阶隔雪页饿骼黑","02":"东从伙作供候做公共冬功动勇又友口右同后国坐多头奏宋尤工左座廓总恐悠我或所托扣投拖拱挪控搜攻斗有松构果栋楼油泳活游火用由空童笼筒索红络统综缩罗获落豆走躲过送通都锁锅错阔陡龙","32":"中冲卓受周守容州忠手收昼柔桌熔硕种筹粥终肘说轴重钟首","34":"主书住入准出助厨吹垂处如属数書术束柱树水注瞬祝竖筑舒蔬触逐除顺鼠","13":"么们倍别北喷备奔媒彭朋本梅棚每没碑碰篷背被配门","35":"之事似使值制势十史吃士失始实室师式志持指掷支日时是植止池直矢知石示置至致芝视试质赤迟适食驰驶","33":"乘人什伸升哲圣城声射尘征成折摄撑撤政整橙正沈深澄澈热生着社称程绳者舍蒸认设身车辙这遮针阵陈","11":"买伴便保八办包半变吗吧宝巴帕帮帽忙慢扳把报拍排斑旁板柏标满漫炮爬爸片版牌班畔白百盘瞄秒编表败跑边遍面飘饱马麦麻","23":"份分封扉枫蜂锋非风飞","24":"伏俯傅副复夫扶服腹覆辅附","15":"兵匹名命品坪壁密屏平并拼明柄比毕碧笔米臂茗评避闭鸣","12":"博坡墨摸播末模波漠玻珀破秣膜默","21":"反发坊房放方法烦犯番罚翻范访返防饭"};
 const symbols=new Map();
 for(const [k,text] of Object.entries(groups))for(const c of text)symbols.set(c,Number(k));
 const heads=[[.114,-.06,.08],[0,0,0],[.092,.18,.33],[.18,-.12,.49]];
 const vowels=[[.02,0,0],[.838,.33,.06],[.594,-.56,.9],[.476,.29,0],[.268,-.72,1],[.341,.8,0]];
 const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 function line(text,time=null){
  const track=[],mark=(t,pose,stress=0)=>track.push([t,...pose,stress]);
  let at=0,count=0;
  mark(0,vowels[0]);
  for(const c of text){
   const rest=/[\s、，。；：？！,“”「」…—.,!?:;·]/.test(c);
   if(rest){
    const length=/[。！？!?…]/.test(c)?.251:.139;
    mark(at+.04,vowels[0]);mark(at+length,vowels[0]);at+=length;
    count=0;continue
   }
   const k=symbols.get(c)??(/[bmp]/i.test(c)?15:/[ou]/i.test(c)?2:/[ae]/i.test(c)?1:5);
   const opening=k%10,head=Math.floor(k/10);
   const accent=count%4===0?.87:count%3===0?.394:.119;
   const duration=(.162+.009*(k%3)+.037*accent)*(/[a-z]/i.test(c)?.63:1);
   if(head||count===0)mark(at+.119*duration,heads[head],accent*.41);
   else mark(at+.13*duration,[.192,-.021,.106],accent*.31);
   const mid=vowels[opening];
   mark(at+duration*.583,[mid[0]*(.79+.21*accent),mid[1],mid[2]],accent);
   if(head===1)mark(at+duration*.799,[mid[0]*.644,mid[1]*.54,mid[2]*.79],accent*.48);
   at+=duration;count++
  }
  mark(at+.024,vowels[0]);
  const period=time||clamp(at+.27,1.12,14.7);
  return {time:period,track,pace:Math.max(.02,(at+.024)/period)}
 }
 function animate(a,p,dt,canTalk){
  const cue=p?.speech;
  if(a.note!==cue){
   a.note=cue;a.talk=0;a.word=0;
   if(!a.diction)return 0
  }
  a.talk=(a.talk||0)+dt;
  const d=a.diction.value;
  let open=0,spread=0,round=0,stress=0;
  if(cue?.track&&canTalk&&a.talk<cue.time){
   const t=a.talk*cue.pace,seq=cue.track;
   while(a.word+2<seq.length&&seq[a.word+1][0]<t)a.word++;
   const x=seq[a.word],y=seq[a.word+1]||x;
   const k=ease((t-x[0])/Math.max(.001,y[0]-x[0]));
   open=lerp(x[1],y[1],k);spread=lerp(x[2],y[2],k);
   round=lerp(x[3],y[3],k);stress=lerp(x[4],y[4],k)
  }
  d.x=Motor.blend(d.x,spread,33,dt);
  d.y=Motor.blend(d.y,round,36,dt);
  d.z=Motor.blend(d.z,stress,8.3,dt);
  return open
 }
 return {line,animate}
})();
