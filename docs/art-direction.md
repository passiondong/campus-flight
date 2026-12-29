# 人物与穿搭

[逐帧对照十二人的说话与聆听](expressions.html)　·　[打开试衣间](index.html#wardrobe)　·　[放大看脸](CampusFlight.html?walk=library&avatar=1&player=maya&outfit=utility&tint=4&studio=face#seu)　·　[观察跑姿](CampusFlight.html?walk=library&avatar=1&player=kai&outfit=club&tint=0&studio=run#seu)　·　[摆拍](CampusFlight.html?walk=e4&avatar=1&player=ye&outfit=studio&tint=3&studio=pose#nus)

## 先试一张脸

在下面选一个角色，镜头会自动进入近景。横拖转向，滚轮或双指调整远近。切到「跑步」后可以按慢放，停在手腕经过胯侧或脚跟离地的瞬间。

| 角色 | 重点 | 试穿 |
| --- | --- | --- |
| 宏宏 | 眉弓、下颌、发际与鬓角，礼服领口和衬衣门襟 | [近景](CampusFlight.html?walk=e4&player=hong&avatar=on&studio=face#nus) · [全身](CampusFlight.html?walk=e4&player=hong&avatar=on&studio=full#nus) |
| 库库 | 短卷发、浅色虹膜和胡须边缘，蓝金运动套装 | [近景](CampusFlight.html?walk=tower&player=ku&avatar=on&studio=face#xdu) · [跑动](CampusFlight.html?walk=tower&player=ku&avatar=on&studio=run#xdu) |
| 老詹 | 眉骨、面颊、短发与浓密胡须，金紫运动套装 | [近景](CampusFlight.html?walk=hive&player=zhan&avatar=on&studio=face#ntu) · [跑动](CampusFlight.html?walk=hive&player=zhan&avatar=on&studio=run#ntu) |
| 菲菲 | 眼尾、脸颊、唇形、耳坠和长发，深色缎面礼裙 | [近景](CampusFlight.html?walk=music&player=fei&avatar=on&studio=face#seu) · [摆拍](CampusFlight.html?walk=music&player=fei&avatar=on&studio=pose#seu) |

四位嘉宾以项目方提供的图像为造型参考，每人三张。程序在现有成人骨架上分别调整脸部轮廓、毛发、衣服和材质，保留眨眼、口型、手掌和坐姿动作。制作时把眼角、鼻翼、唇峰等标记与头部网格对齐，按皮肤表面的 UV 坐标展开纹理。脸随网格转动，嘴唇和眼睑保留活动空间。[转到四人近景对照](portraits.html#fei)，可以在相同机位看正面、斜侧和表情。游戏、源码和缩略图均有从这些照片得到的外观信息，原始照片未收录。少量视角无法确定完整头形，侧面、发量和衣料细部有推测。

## 十六套衣服，两组试穿

![小叶穿学院百褶、网球装、海岸装和健身背心](gallery/wardrobe/active-ye-3.webp)

**小叶 · 球场与派对**　学院百褶、网球装、海岸装和健身背心。学院套装有折领、领结、盾形徽记与格纹百褶。网球裙加密了褶裥，内层有短裤。海岸和训练款共用按体型裁剪的运动底模，图案和布料由材质计算。

![菲菲的律动训练、缎面礼裙、篮球球衣和乐队短袖](gallery/wardrobe/evening-fei-3.webp)

**菲菲 · 球场与派对**　律动训练、缎面礼裙、篮球球衣、乐队短袖。礼服一栏会随人物更换版型。菲菲用缎面裙，宏宏用深色翻领礼服。裙摆跟着髋和膝弯曲，坐下时会向前铺在腿上。


![小叶穿着复古球衫、都市针织、机能工装和水洗丹宁的游戏画面](gallery/wardrobe/style-ye-3.webp)

**小叶 · 紫藤**　从左到右是复古球衫、都市针织、机能工装和水洗丹宁。选一件衣服后点「试穿」，拖动人物看背面，切到「跑步」看手臂和衣袖。慢放和暂停可以停在脚跟触地或手肘经过身体的瞬间。

![陆骁穿着日常、训练、正装和冬装的游戏画面](gallery/wardrobe/daily-kai-4.webp)

**陆骁 · 松绿**　基础衣橱保留日常、训练、正装和冬装。「随季」按当前场景和室内外情况选择。色板改变布料的主色与部分配件，牛仔水洗、织纹、鞋底和衬衫原色会保留。

十二位成年主角共用动作骨架规则。十六套服装各有八种配色。每次展示一个系列，首页只取对应人物和配色的两张图，每张展示四种搭配。以上预览均由 WebGL 中的实际模型渲染。进入游戏后可以自由环视，预览背景和布光与校园场景略有区别。

## 从面部到脚步

- **面部**　原有八位虚构成年角色的美术参考由内置 ImageGen 生成。离线使用 [MediaPipe Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker) 的面部特征点对齐参考和网格。眼睑、瞳孔反光、嘴角和视线会随动作变化。程序使用预处理好的贴图和网格，玩家无需打开摄像头。
- **身体**　行走和跑步共用落脚、支撑、腾空的时序，速度与体型决定步频和摆动幅度。跑动时肘部弯曲，肩、胸、髋交替旋转。手腕稍晚于前臂回摆。鞋底跟随坡度，起步、急停和换方向时逐步过渡。
- **互动**　在 [工程四号楼办公室](CampusFlight.html?walk=office&avatar=1&player=ning&outfit=denim&tint=1#nus) 靠近书桌按 **X**。手腕和指尖按键盘位置调整。还可以坐进会客椅或沙发，回到校园后试试挥手和交谈。近处角色使用更精细的手部和表情，远处人群采用轻量模型。

## 路上的人

![图书馆门前弹吉他](gallery/song.webp)

[东大广场的弹唱](CampusFlight.html?walk=music#seu) 把右手拨弦、左手握把、眼神和文字口型放在同一时间线上。伴奏是 24 秒的原创器乐循环，按键或点按后播放。[西电的阅读点](CampusFlight.html?walk=read#xdu) 可以请角色推荐书目。两人并肩行走时会轮流开口，看向对方，路窄时前后错开。慢跑和热身使用了真人动作捕捉数据，详见[街景素材](STREET-ASSETS.md)。

## 近看表情和动作

![人物造型面板的脸部预览](gallery/cast-close.webp)

在[试衣间](CampusFlight.html?walk=library&avatar=1&player=ye&outfit=winter&tint=3&studio=face#seu)选「近景」。轻拖看眉弓、眼睑和下颌的侧面，再换人对比发际线与嘴角。

![李文正图书馆前的跑步动作](gallery/cast-motion.webp)

在[跑姿预览](CampusFlight.html?walk=library&avatar=1&player=kai&outfit=club&tint=4&studio=run#seu)切到侧面，打开慢放。留意落脚时膝盖的回弹、足尖离地和手肘的弯曲。

![东大图书馆内与虚构馆员交谈](gallery/cast-talk.webp)

在[李文正图书馆](CampusFlight.html?walk=landing&avatar=1#seu)靠近馆员按 **X**。说话和等待回答时，角色会有不同的注视和点头动作。嘴部开合按文字节奏推算。角色的脸和台词均为游戏创作。

![E4 窗边工位与坐姿](gallery/cast-desk.webp)

在[窗边的工位](CampusFlight.html?walk=office&avatar=1&player=ning&outfit=denim&tint=1#nus)切换第一、第三人称。窄屏相机的中心落在键盘和座位之间。

## 人物服装设计参考

2026 年 12 月查阅。只取用潮流方向与搭配思路，游戏内未提取品牌标志、图片、图案或成衣模型。

- 复古球衫 club。橄榄球衫的横向色块、翻领和运动休闲混搭，参考 [Who What Wear](https://www.whowhatwear.com/fashion/shopping/preppy-sportswear-trend-2026) 与 [Vogue](https://www.vogue.com/article/6-menswear-trend-predictions-for-spring-summer-2026)。
- 都市针织 studio。V 领套衫、衬衫叠穿和菱格嵌花，参考 [Vogue](https://www.vogue.com/article/how-to-style-v-neck-sweater) 与 [British Vogue](https://www.vogue.co.uk/article/best-argyle-knitwear)。
- 机能工装 utility。抽绳户外外套、立领和工装袋，参考 [Harper’s Bazaar](https://www.harpersbazaar.com/fashion/trends/a70583541/spring-jacket-trends-2026/) 与 [Vogue Arabia](https://www.voguearabia.com/article/utility-fashion-trend-summer-2026)。
- 水洗丹宁 denim。宽松外套、直筒牛仔裤和同色水洗搭配，参考 [British Vogue](https://www.vogue.co.uk/article/copenhagen-fashion-week-denim-trends) 与 [Vogue](https://www.vogue.com/article/runway-denim-trends-spring-2026)。

- 小型斜挎包、织带与利落的金属吊坠，参考 [British Vogue 口袋包趋势](https://www.vogue.co.uk/article/pocket-bag-trend)、[British Vogue 珠宝趋势](https://www.vogue.co.uk/article/2026-jewellery-trends) 和 [Vogue Arabia 长项链搭配](https://www.voguearabia.com/article/long-pendant-necklace)。配饰全部用程序化表面生成，和原套装合批绘制。

## 本地素材

- 使用项目已有 MakeHuman 系统资产 male_casualsuit02、male_casualsuit03、male_casualsuit04、male_casualsuit05 的网格。四份 .mhclo 均注明 2020 年 9 月发布为 CC0，原作者 Data Collection AB、Joel Palmius、Jonas Hauquier。保留原角色骨架和身份，裸露的臂、小腿与手来自项目内成人人体模型。服装结构、针织图案、袖章、牛仔水洗、纽扣、口袋、鞋袜、毛发与动作由项目代码计算。服装资料保存在 collection-pack.js 和 collection.js 中。

## 步态与关节参考

- [Pontzer 等，Control and function of arm swing in human walking and running](https://pubmed.ncbi.nlm.nih.gov/19181900/) 提示摆臂与肩带、躯干的协同关系。
- [Straight arm walking, bent arm running](https://pubmed.ncbi.nlm.nih.gov/31289110/) 区分步行时较直的臂姿与跑步时较大的肘屈角。
- [The biomechanics of running and running styles](https://www.tandfonline.com/doi/full/10.1080/14763141.2021.1873411) 提供落地、支撑和腾空三个阶段的设计参考。游戏中的动作幅度和手腕迟滞参数由手工调节，未复用受保护的动作数据。

## 本轮八位原创角色的面部研究

![八张原创成年角色的光照、眼睛与皮肤参考](play/look-study.89dfada87750e433.webp)

以下为制作这张参考图使用的完整 ImageGen 提示词。四位嘉宾的照片和研究图分开保管。角色选择与说话对照里的图全部由游戏渲染。

    Use case: photorealistic-natural
    Asset type: high-end editorial character casting contact sheet, albedo and facial anatomy reference for an original 3D game.
    One seamless 3:2 landscape photograph plate neatly divided into exactly 4 equal columns by 2 equal rows. Eight completely original, distinct fictional ADULT fashion models (ages 25-33), one very tight headshot per cell. Exactly front facing at eye level looking directly into the lens, head vertical with no tilt, 105mm portrait lens. The heads must all be the same scale. Fill the frame of each cell with the face from a little above the hairline to a little below the chin. Eyes around 43 percent down within each cell. Both ears visible, hair pulled or neatly brushed back, no fringe. A very little of a charcoal crewneck at bottom. No jewelry, no glasses, no accessories.
    Design exceptionally beautiful, magnetic and distinctly different looking faces with harmonious proportions. Premium beauty campaign photography, luminous healthy real skin retaining fine pores and elegant makeup, glossy dark eyes with soft catchlights and well groomed brows. Relaxed lips sealed, a faint warm smile at corners, no teeth. Soft nearly shadowless frontal studio diffusion evenly illuminating the nose, brows, ears and chin. No hard shadows, no smoothing, no dramatic side light. Pale warm grey background. NO labels or text, no borders or gaps.
    Top row from left to right
    1. Charismatic 29-year-old East Asian man with dark brushed-back wavy hair, cultivated angular high cheekbones, clean tapered jaw, exceptionally straight well-drawn eyebrows, fine nose, beautiful warm eyes, light honey skin, clean shaven.
    2. Ethereal 27-year-old East Asian woman with a soft heart-oval face, smooth forehead, delicate straight nose, gently upturned almond eyes with defined double eyelids, refined straight dark brows, luminous light peach ivory complexion, soft rose gradient lips and delicate pink cheeks. Glossy near-black hair pulled back.
    3. Powerful 33-year-old dark brown skinned Black man with short tightly coiled black hair, strong broad jaw, sculpted athletic cheekbones, thick groomed eyebrows, kind dark eyes and very neatly shaped black full short boxed beard and moustache.
    4. Glamorous 26-year-old Black woman with rich deep brown skin, high cheekbones and a sculpted oval face, large expressive eyes, elegant arched eyebrows and glossy plum-rose lips. Hair drawn neatly back.
    Bottom row from left to right
    5. Gentle 28-year-old East Asian man with fine features, longer face, fair golden skin, calm eyes, espresso brown short hair, straight brows, slight dimples, refined and clean shaven.
    6. Regal 28-year-old East Asian woman, glamorous vintage fashion portrait aesthetic, expressive dark arched brows and dramatic luminous eyes with slender swept eyeliner, defined cheekbones, tapered chin, porcelain skin with soft blush, crisp rich red lips with a beautifully shaped cupid's bow. Thick dark hair swept away from face.
    7. 26-year-old athletic Southeast Asian woman with warm sunkissed skin, defined cheeks, oval face, full coral pink lips with sheen, bold brows and a tiny dusting of freckles. Neat dark ponytail off her face.
    8. Exceptionally handsome 30-year-old man with golden brown skin, hazel green eyes, short tight dark curls, wide elegant chin, soft dimples, carefully edged short beard and moustache, easy charm.
    Eight entirely fictional identities. No celebrities, no resemblance to any existing person. All adults. Very high definition skin, crisp pupils and fine hair detail.

## 早期面部美术参考的完整提示词

以下为原始英文生成指令。工具为内置 ImageGen。原图仅作表面细节参考，游戏中的脸由三维网格和材质实时绘制。

    Use case: photorealistic-natural
    Asset type: professional character study for an original 3D campus exploration game, face surface reference sheet.
    Create ONE very high resolution landscape contact sheet of EIGHT distinct fictional adults, head portraits filled edge to edge in an exact 4 columns x 2 rows grid, 3072 x 2048. Each of the eight frames is equally sized, tight straight-on neutral passport angle, eye level camera, 100mm lens. All extremely attractive but still authentic, healthy, individual, clearly adults in their mid to late twenties. In each cell center the face, fill from hairline to just below chin, ears and jawline completely visible. All have hair combed neatly back off the forehead, no hair covers brows or cheeks. Dark high crew neck tees. Eyes looking into lens, lips fully closed together and relaxed with a faint friendly lift at corners. No eyeglasses or other accessories.
    Top row left to right: 1. East Asian male, black straight swept hair, tapered jaw, natural brows, warm amber tan, handsome and athletic, long dark brown eyes. 2. East Asian woman, refined soft oval heart face, delicate nose, almond eyes, subtle muted rose lip tint, black bob tucked back, light skin. 3. Olive skinned Mediterranean man with strong cheekbones, dark thick arched brows, dark hair, fresh hint of stubble. 4. Deep brown skinned Black woman with soft round cheeks, expressive eyes, close coiled black curls, full lips.
    Bottom row left to right: 5. East Asian man with slim longer face, brown hair, straighter brows, lean and scholarly, an easy smile. 6. East Asian woman with a delicate V line jaw, fair peach skin, warm hazel eyes, subtle freckles, brown hair pulled back. 7. Athletic Southeast Asian woman, sun-kissed skin, high cheekbones, almond eyes with long lashes, healthy coral pink lips, dark hair pulled back in a ponytail. 8. Athletic tan man, chiseled square jaw, short dark cropped hair, dark eyes, subtle beard shadow.
    Technical quality: large uniform diffuse white frontal illumination, even exposure without cast shadows, simple light grey background. High microdetail of real skin pores, hairline, individual brows and eyelashes, realistic color variation. All faces tack sharp, no smoothing filters. No typography, no lines, no logo, no recognizable person, no celebrity.
