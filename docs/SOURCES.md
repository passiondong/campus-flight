# 数据来源、处理和使用范围

本版基于 2026 年 12 月采集或核对的公开资料。各底图、建筑高度和设计资料的年份不同。人工复原使用公开平面、校方介绍、图片和设计说明作参照，网页中的三维几何和材质由程序绘制。原始照片、论文、第三方图纸未随包分发。项目由独立作者制作，未经五校官方认证。

[五校实景笔记](https://github.com/passiondong/campus-flight/blob/main/references/five-campuses.md) · [街景对照](streets.html) · [逐栋建筑资料](data/建筑参考资料.md)

## 五校地形、外围街道与天际线

西电和西工大共用一片秦岭地形，新国大和南洋理工共用新加坡及周边地形，东南大学采用南京南部的地形。详细校区位于中央，可以游玩。外围道路、楼群、山地和港口用于远眺。相邻校区的远景可能重叠，统计按每个校区的视野分别计算。

- © [Overture Maps contributors](https://docs.overturemaps.org/attribution/)。建筑和道路数据源包括 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)、[Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints)、[Esri Community Maps contributors](https://communitymaps.arcgis.com/)、[Google Open Buildings](https://sites.research.google/gr/open-buildings/) 和 [Qian Shi 等人，A First High-quality Vector Data of Buildings in East Asian Countries Based on a Comprehensive Large-scale Mapping Framework](https://doi.org/10.5281/zenodo.8174931)（Zenodo，2023）。前两项来源采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，后三项含 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 资料。采用 2026-12-16.0 版本 的建筑和交通图层，保留地上建筑轮廓和带 OSM 来源的道路，裁剪、简化并转换到米制坐标。脚本将建筑外接矩形转换为有方向的体块，优先使用数据中的高度或层数。缺失的尺寸、窗格和照明由程序估算。
- 可复用的外围数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。[区域数据](https://raw.githubusercontent.com/passiondong/campus-flight/main/src/web/hinterland.js) 的 `blocks` 存放建筑，`streets` 存放道路和建筑脚部投影。处理过程见 [overture_clip.py](https://github.com/passiondong/campus-flight/blob/main/src/overture_clip.py)、[skyline.py](https://github.com/passiondong/campus-flight/blob/main/src/skyline.py) 和 [hinterland.py](https://github.com/passiondong/campus-flight/blob/main/src/hinterland.py)。地形和影像部分按其上游许可使用。
- [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 提供 Terrarium 数字高程。Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. [详细署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。降低平原采样密度，保留秦岭山脊与坡度。新加坡海面经过平滑，河口与岛边形状有简化。
- [ESA WorldCover Annual Composites](https://registry.opendata.aws/esa-worldcover-vito-composites/) 的 2021 年 RGBNIR 年度合成数据用于区分水面、树木和建成区。取区域中值影像，裁剪、重采样并调整色调。© ESA WorldCover project 2021. Contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium. [数据说明](https://esa-worldcover.org/en/data-access) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
- 从肯特岗高处望向巴西班让时，远处的集装箱、桥吊和船只参考[新加坡海事及港务管理局](https://www.mpa.gov.sg/events-careers/events/event-details/sea-exploration-tour)和[巴西班让码头照片](https://www.vesselfinder.com/news/23963-Singapores-First-Energy-Storage-System-at-PSAs-Pasir-Panjang-Terminal)。岸线参照上面的卫星合成数据，港区用重复几何表现。船位、作业与灯光为游戏创作。

| 视野 | 外围体块 | 高度缺失时估算 | 由楼层换算 | 有高度值 | 道路片段 |
|---|---:|---:|---:|---:|---:|
| 西工大 | 2,976 | 2,968 | 1 | 7 | 2,492 |
| 西电 | 3,500 | 3,422 | 69 | 9 | 4,275 |
| 东大 | 4,360 | 3,862 | 114 | 384 | 2,008 |
| 新国大 | 5,230 | 2,376 | 2,576 | 278 | 6,055 |
| 南洋理工 | 4,680 | 2,944 | 1,676 | 60 | 2,898 |

## 西北工业大学长安校区

105 条建筑和地标记录中，59 条有地图轮廓依据，46 条按影像或图纸估计。用 [校区图](https://www.nwpu.edu.cn/info/1047/1051.htm)、[图说工大](https://xgdst.nwpu.edu.cn/tsgd.htm)和 [OpenStreetMap 校界](https://www.openstreetmap.org/way/273391732) 核对分区。坐标系为 WGS84，原点北纬 34.02980°、东经 108.76010°。夏、冬卫星图取同一幅宽约 5.8 千米的区域。

[图书馆](https://news.nwpu.edu.cn/info/1002/30095.htm)、[启真楼](https://news.nwpu.edu.cn/info/1002/53742.htm)、[启翔楼](https://news.nwpu.edu.cn/info/1003/48994.htm)、[2 号实验楼](https://jijian.nwpu.edu.cn/info/1059/6853.htm)、[翱翔体育馆](https://news.nwpu.edu.cn/info/1002/72342.htm)和[三航展区](https://www.nwpu.edu.cn/info/1198/91178.htm)采用校方公开的照片或楼层资料。图书馆内的服务台、上下行扶梯和两层可玩区域参考[馆内照片](https://news.nwpu.edu.cn/info/1003/77831.htm)设计，座位、书架和通道按游戏动线安排。其余楼层表现外墙和灯光。

## 从照片到可走的校园

[四校 92 组同机位对照](walkthrough.html#nus-engsign) 的左右两张均由游戏渲染。照片、校园导览和设计单位的项目介绍用于判断建筑比例、材料、楼体关系和光线。下表按机位列出主要参考，点最右一列可去原网站查看。照片年代不同，树木、店面、路牌与施工状态可能和今天有差异。照片里看不到的尺寸、楼层关系和内部活动会按游戏需要补全。

[新国大漫游](kent.html) 的地图由当前游戏中的道路和建筑轮廓简化生成，按片区选点。工程四号楼的七层走廊、办公室和互动家具属于游戏创作。对照 [工学院导览](https://nus.edu.sg/oam/virtual-tour/cde/)、[文社学院无障碍路线图](https://osa.nus.edu.sg/wp-content/uploads/2025/03/250224-FASS-Access-Route-Faculty-Map.pdf)、[计算机学院场地照片](https://www.comp.nus.edu.sg/about/venues/)、[校园参访图集](https://www.sohu.com/a/589334802_121124015)和[商学院自助参观手册](https://bba.nus.edu.sg/wp-content/uploads/sites/51/2025/05/NUS-BIZ-School-Self-Guided-Walking-Tour-2025.pdf)安排楼间连接、公共区域和教室。游戏内的走线、开放范围和人物不表示现实情况。

南洋理工的华裔馆参考旧南洋大学行政楼翻新前的外观。云南园附近的华裔馆和另一处中医诊所分别建模。

### 肯特岗 · 56 组

| 游戏画面 | 建模变化 | 参考照片与说明 |
| --- | --- | --- |
| [Engineering 4](walkthrough.html#nus-e4court) | 连续的折面铝板包住西端转角。楼下是深窗带和黄梁，门厅电梯可以直达七层。 | [ar43.com](https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/) |
| [EA 工程学院](walkthrough.html#nus-faceng) | 按工程学院实拍重做两翼交会的窄窗、圆窗塔、礼堂入口和草坪前的螺旋雕塑。 | [green-ic.org](https://www.green-ic.org/contacts-and-location/) |
| [EA 玻璃雨棚](walkthrough.html#nus-spaceframe) | 在两层错开的节点之间放入三角形支撑，穿过雨棚能看到门厅和台阶。 | [commons.wikimedia.org](https://commons.wikimedia.org/wiki/File:NUS_Engineering,_Singapore.jpg) |
| [E7 工程楼](walkthrough.html#nus-engseven) | 把竖向绿墙、窄窗和深色格片按立面实拍分层，入口前保留街角的人行道。 | [a61.com.sg](https://a61.com.sg/projects/nus-e7) |
| [Techno Edge](walkthrough.html#nus-techno) | 沿工程学院一侧的林荫外廊进入食堂，橙色遮阳伞后是通往档口的天井。 | [theridge.sg](https://theridge.sg/2021/03/21/reopening-of-techno-edge/) |
| [校务大楼](walkthrough.html#nus-university) | 旗庭和草坪后方是两侧的水平窗带，通高的中庭里能看到几道连桥。 | [edukatesg.com](https://edukatesg.com/portfolio/nus-university-hall-lee-kong-chian-wing-kent-ridge-2026-photo-guide/) |
| [大学文化中心](walkthrough.html#nus-ucc) | 新建铜色框架和发光题名，门廊后方为玻璃中庭，可步行至礼堂舞台。 | [theridge.sg](https://theridge.sg/2018/04/09/reopening-of-the-university-cultural-centre/) |
| [大学运动中心](walkthrough.html#nus-usfront) | 弧形红色格片沿运动馆侧面排开，主入口的木色挑檐下方留出通道。 | [news.nus.edu.sg](https://news.nus.edu.sg/new-sporting-arena-on-campus/) |
| [SDE4 设计楼](walkthrough.html#nus-sderain) | 从草坡看向薄屋顶和外露的白色柱网。公共楼梯与工作室外的空中花园贯通。 | [news.nus.edu.sg](https://news.nus.edu.sg/nus-launches-singapores-first-new-build-net-zero-energy-building/) |
| [SDE1 雨棚](walkthrough.html#nus-sdedrop) | 入口处的锯齿雨棚与上方的洞孔遮阳板错开，雨棚下可以穿行。 | [cpgcorp.com.sg](https://cpgcorp.com.sg/project/nus-school-of-design-and-environment-1-3/) |
| [李棕中心](walkthrough.html#nus-riady) | 从 Town Green 草坪看悬挑圆顶。到环形天井下可以转入食堂、露台或楼上泳池。 | [dpa.com.sg](https://www.dpa.com.sg/projects/dpd-stephen-riady-centre/) |
| [工程学院草坪](walkthrough.html#nus-engsign) | 雨树下立着红白两色的工程学院字牌。沿庭院进楼，乘电梯到游戏里的 E4 七层办公室。 | [nus.edu.sg](https://nus.edu.sg/oam/virtual-tour/cde/) |
| [E4 内院](walkthrough.html#nus-e4ramp) | 浅色横梁、上层遮阳片和黄色廊底围成庭院，连廊从右边通往 E5。 | [ar43.com](https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/) |
| [E2A 设计与创新中心](walkthrough.html#nus-edic) | 把入口改成一宽一窄的台阶。树池后方是高窗，窗外竖着彩色标识。 | [ar43.com](https://www.ar43.com/en/projects/engineering-design-innovation-centre/) |
| [教育资源中心](walkthrough.html#nus-erccafe) | 从草坪对面看通长的浅色层板和红色格栅。走进玻璃门，可以去咖啡厅和楼上自习室。 | [uci.nus.edu.sg](https://uci.nus.edu.sg/campus-life/campus-services/utown/education-resource-centre/) |
| [CREATE 研究楼](walkthrough.html#nus-skycreate) | 重新错开高层实验楼和低层翼楼，外侧的绿化露台交替伸出。 | [perkinswill.com](https://perkinswill.com/project/create-campus-for-research-excellence-and-technological-enterprise/) |
| [Town Plaza 水庭](walkthrough.html#nus-tpwater) | 沿浅水池走过树阵和户外座位，抬头能看到跨楼的网架顶棚。 | [dpa.com.sg](https://www.dpa.com.sg/projects/createnus-utown/) |
| [中央图书馆](walkthrough.html#nus-clfoyer) | 从 Forum 走向主入口，挑空处可以看到木构书桥，进馆后可上楼看书。 | [a61.com.sg](https://a61.com.sg/projects/aa-to-nus-central-library) |
| [AS8 临街立面](walkthrough.html#nus-as8) | 玻璃横带在转角折回，深色顶檐挑出露台。入口下有坡道、楼梯和咖啡馆。 | [a61.com.sg](https://a61.com.sg/projects/nus-as8) |
| [The Deck 文社食堂](walkthrough.html#nus-deck) | 沿山坡分出多层用餐区，圆厅天窗周围留出一圈座位，外侧连着 LT9。 | [chs.nus.edu.sg](https://chs.nus.edu.sg/virtual-tour) |
| [COM1 主入口](walkthrough.html#nus-com1) | 白色题字悬在玻璃雨棚上。门里有校史展柜，往里走能到机房和窗边自习区。 | [comp.nus.edu.sg](https://www.comp.nus.edu.sg/about/venues/) |
| [COM1 门厅](walkthrough.html#nus-cblook) | 从玻璃门看向内侧楼梯、电子屏和印有学院历史的展墙。可搭电梯上二楼，或去地下自习区。 | [nus.edu.sg](https://nus.edu.sg/oam/virtual-tour/computing/) |
| [COM2 与教学楼连廊](walkthrough.html#nus-ccschool) | 落客区沿街种着一排棕榈。上台阶穿过门厅，从侧楼梯可以走到 COM1。 | [comp.nus.edu.sg](https://www.comp.nus.edu.sg/about/venues/) |
| [COM3 弧形庭院](walkthrough.html#nus-com3) | 重新抬高跨越低谷的弯曲楼体。长窗下是深廊，柱间留出步道和草坪。 | [laudarchitects.com](https://www.laudarchitects.com/nus-com3-1) |
| [COM3 与 The Terrace](walkthrough.html#nus-searoof) | 从屋顶看弧形主楼与两座采光天井的关系。沿旋转楼梯可以走到食堂。 | [news.nus.edu.sg](https://news.nus.edu.sg/not-just-for-dining-the-new-terrace-offers-common-spaces-e-sports-and-more/) |
| [商学院一号楼](walkthrough.html#nus-mrb) | 白色斜柱横跨多层玻璃幕墙。入口台阶通向中庭，楼上的连廊通往图书馆。 | [nus.edu.sg](https://nus.edu.sg/oam/virtual-tour/business/) |
| [韩瑞生纪念图书馆](walkthrough.html#nus-hssml) | 把街角入口、层叠窗带和上方的深色格栅分开。楼内有阅览区、自习桌和展廊。 | [nus.edu.sg](https://www.nus.edu.sg/nuslibraries/spaces/our-libraries/hon-sui-sen-memorial-library) |
| [商学院二号楼](walkthrough.html#nus-biz2) | 顺着 Business Link 的坡度调整楼体和站台。玻璃走廊跨过车道，下方可步行通行。 | [bba.nus.edu.sg](https://bba.nus.edu.sg/wp-content/uploads/sites/51/2025/05/NUS-BIZ-School-Self-Guided-Walking-Tour-2025.pdf) |
| [校友楼 · 汇流](walkthrough.html#nus-shrings) | 树下的雕塑沿步道排列，旁边是木座椅，上层连桥通往校友会所。 | [nus.edu.sg](https://nus.edu.sg/alumnet/alumnihouse/alumni-complex) |
| [校友会所 · 露天泳池](walkthrough.html#nus-kgpool) | 沿泳池排布阳伞和躺椅，长窗内侧是咖啡馆。从泳道端点可以计时游泳。 | [nuss.org.sg](https://www.nuss.org.sg/our-guild-houses/kent-ridge/) |
| [校友会所 · 网球场](walkthrough.html#nus-kgcourt) | 顺着山坡把围网球场、架空连桥、泳池和会所分层，可以沿看台走到池边。 | [nuss.org.sg](https://www.nuss.org.sg/sports-recreation/tennis/) |
| [医学与科学图书馆](walkthrough.html#nus-msl) | Medical Drive 一侧的弧形幕墙换上深竖片，斑马线通向玻璃门。进门可绕白色旋梯上四楼。 | [designinglibraries.org.uk](https://designinglibraries.org.uk/case-studies/the-national-university-of-singapore-medicine-and-science-library/) |
| [图书馆落客区](walkthrough.html#nus-msrear) | 从 LT29 一侧进馆，坡道和人行道在雨棚下汇合。进门向右找电梯，向前看中庭。 | [lib.nus.edu.sg](https://lib.nus.edu.sg/learning/digital_pub/teli/libtours/medicine-science-library/level-1/app-files/index.html) |
| [MD1 · 翁俊民基金会大楼](walkthrough.html#nus-md1) | 从落客区仰望高楼。铜色竖片分段错位，玻璃雨棚下有一条平层通道，一楼可乘电梯。 | [ecas.com.sg](https://www.ecas.com.sg/featured_item/medical-school-building-nus/) |
| [S9 · Wet Sciences Building](walkthrough.html#nus-s9look) | 沿 Science Drive 2 看白色框架、深蓝色水平窗带和桥下的柱廊，左侧是 MD1。 | [beca.com](https://www.beca.com/what-we-do/projects/buildings/national-university-of-singapore-wet-sciences-building) |
| [The Frontier · 从绿桥看食堂](walkthrough.html#nus-frontier) | 从桥上看低矮的斜屋面、爬藤和树荫下的露台。十五个档口可以点餐，也可以上二楼休息。 | [ar43.com](https://www.ar43.com/en/projects/frontier-canteen-nus/) |
| [食堂和医学院间的绿桥](walkthrough.html#nus-frbridge) | 从草坪回望 C4 的天井与绿桥。顺着桥走到岔口，沿楼梯可以下到 MD4。 | [ar43.com](https://www.ar43.com/en/projects/frontier-canteen-nus/) |
| [站台旁的 Science 草坪](walkthrough.html#nus-sciword) | 沿 18301 站台走向草坪，从雨树下看白色字母和橙色的小心形，树后是讲堂。 | [snas.org.sg](https://snas.org.sg/directions) |
| [S16 与 LT31](walkthrough.html#nus-s16) | 红砖车道尽头是黑白相间的弧形墙。经过落客区，进入有立体字和挑空的门厅。 | [snas.org.sg](https://snas.org.sg/directions) |
| [Lim Seng Tjoe 讲堂](walkthrough.html#nus-lt27) | 从室外双跑梯可以直接到最后一排。留意瓷砖墙上的黑体字、金属压顶和球形灯。 | [commons.wikimedia.org](https://commons.wikimedia.org/wiki/File:NUS_SoC_LT27.JPG) |
| [蓝柱连廊与欢迎横幅](walkthrough.html#nus-fosbanner) | 从 LT27 站台沿黄顶走到理学院门厅，在长桌旁转往讲堂或食堂。 | [stat.nus.edu.sg](https://www.stat.nus.edu.sg/directions-to-lt-27-28-29/) |
| [Lower Kent Ridge Road](walkthrough.html#nus-lt28road) | 从车行道看 LT28 的弧形屋顶和蓝色纪念牌，往前是两排雨树间的 LT27 站台。 | [snasforum.org.sg](https://www.snasforum.org.sg/venue) |
| [Tembusu · 临街一楼](walkthrough.html#nus-tembusu) | 看白柱如何撑起车道边的门廊。沿着门厅穿过塔楼，能走到和邻院共用的餐厅。 | [tembusu.nus.edu.sg](https://tembusu.nus.edu.sg/college-life/) |
| [Tembusu 与 Acacia](walkthrough.html#nus-hallwalk) | 沿 College Avenue East 看两座塔楼的窗檐、端墙和中间采光槽。落地后可以沿箭头穿过南餐厅。 | [www.dpa.com.sg](https://www.dpa.com.sg/projects/nus-university-town/) |
| [Tembusu · 露天舞台](walkthrough.html#nus-stagewalk) | 从放映室出来，走到下沉的木平台。近处是话筒，两侧有树池，台阶向着舞台收拢。 | [tembusu.nus.edu.sg](https://tembusu.nus.edu.sg/college-life/student-spaces/) |
| [Tembusu · 论坛](walkthrough.html#nus-forumwalk) | 从入口向里看，白色横幅和院旗分列两侧。沿着蓝色座椅中间的过道走到第一排。 | [tembusu.nus.edu.sg](https://tembusu.nus.edu.sg/wp-content/uploads/2022/04/TembusuCollege_Brochure-2022.pdf#page=12) |
| [南餐厅 · 木顶和长桌](walkthrough.html#nus-southdining) | 两端的台阶接上了塔楼不同高度的门厅。沿中央过道穿过餐桌，可以去档口取一份饭。 | [tembusu3.nus.edu.sg](https://tembusu3.nus.edu.sg/treehouse/2017/11/a-day-in-the-life-of-christine-the-dining-hall-supervisor/) |
| [Acacia · 书院入口](walkthrough.html#nus-acacia) | 学院沿用原 Cinnamon Wing 的一部分空间。沿街的白檐下可以穿过门厅去工作坊。 | [news.nus.edu.sg](https://news.nus.edu.sg/acacia-college/) |
| [Acacia · 弧形庭院](walkthrough.html#nus-grovewalk) | 站在扇形木台上向上看。坡上的连桥、阶梯和花池把两座教学翼连到一起。 | [www.dpa.com.sg](https://www.dpa.com.sg/projects/nus-university-town/) |
| [CAPT · 庭院红伞](walkthrough.html#nus-captcourt) | 沿木平台穿过红伞、树池和小圆桌，可以转身走下楼梯，去 B1 的三间主题活动室。 | [capt.nus.edu.sg](https://capt.nus.edu.sg/the-capt-experience/living-capt/living-capt-details__trashed/facilities-rooms) |
| [CAPT · 俯看多功能馆](walkthrough.html#nus-captlift) | 观察住宿层错落的褐色窗檐和临街的体育馆。走到门厅可以乘电梯去高层自习室。 | [capt.nus.edu.sg](https://capt.nus.edu.sg/wp-content/uploads/rb_nus_capt_bro22_v2.pdf#page=5) |
| [书院之间的北餐厅](walkthrough.html#nus-pinewalk) | 两座高楼沿不同方向展开，中间是餐厅天窗。进场后可以从 CAPT 球馆出发，穿过这片建筑群。 | [www.guanho.com](https://www.guanho.com/ka-ut) |
| [北餐厅 · 大天窗](walkthrough.html#nus-northhall) | 站在取餐区前看木格栅、天窗和吊扇。开放麦的小舞台设在窗边过道一侧。 | [capt.nus.edu.sg](https://capt.nus.edu.sg/wp-content/uploads/rb_nus_capt_bro22_v2.pdf#page=8) |
| [北餐厅 · 外廊](walkthrough.html#nus-northdeck) | 顺着木色天花和一列餐桌向前走，街道一侧是低矮栏杆和树荫。 | [www.guanho.com](https://www.guanho.com/ka-ut) |
| [RC4 · 迎新会](walkthrough.html#nus-rc4fair) | 体育馆两侧换成蓝白拼色的墙面。五面旗按实景次序排列，摊位和同学是游戏里的迎新布置。 | [rc4.nus.edu.sg](https://rc4.nus.edu.sg/college-facilities/) |
| [RC4 · 一楼公共客厅](walkthrough.html#nus-rc4colo) | 大窗边是木色墙板和照片角，走廊上另有一间粉墙的 Oasis。相册用原创色块表达。 | [rc4.nus.edu.sg](https://rc4.nus.edu.sg/2026/04/08/inside-rc4-a-y1s-guide-to-the-spaces-youll-actually-use/) |

#### 大学城南北书院

- [大学城地图](https://map.nus.edu.sg/download/University-Town-Map.pdf)用于定位塔楼、连桥和 College Avenue 两侧的步行空间。外墙遮阳构件、木顶外廊与庭院也参考 [DP Architects 项目图](https://www.dpa.com.sg/projects/nus-university-town/)和[承建方照片](https://www.guanho.com/ka-ut)。
- **Tembusu**　对照[学生空间照片](https://tembusu.nus.edu.sg/college-life/student-spaces/)调整放映室的条纹墙、紫色阅览角、乐队室和下沉式剧场。论坛的蓝色座椅与红墙参考[书院手册第 12 页](https://tembusu.nus.edu.sg/wp-content/uploads/2022/04/TembusuCollege_Brochure-2022.pdf#page=12)。共享食堂的木梁和取餐柜参考[工作人员访谈中的餐厅照片](https://tembusu3.nus.edu.sg/treehouse/2017/11/a-day-in-the-life-of-christine-the-dining-hall-supervisor/)。
- **Acacia**　[校方介绍](https://news.nus.edu.sg/acacia-college/)说明了 Acacia 与原 Cinnamon Wing 的关系。公共空间参考[书院问答](https://acacia.nus.edu.sg/discover-acacia-faq/)和[教学翼实景](https://usp.nus.edu.sg/blog/highlights/a-lobe-of-ideas-usp-learning-resources/)。靠近工作坊的沙盘、教学活动和阅读内容为游戏设计。
- **CAPT**　[设施图集](https://capt.nus.edu.sg/the-capt-experience/living-capt/living-capt-details__trashed/facilities-rooms)与[书院手册](https://capt.nus.edu.sg/wp-content/uploads/rb_nus_capt_bro22_v2.pdf#page=5)用于核对塔楼、红伞、活动室和北餐厅。[学生指南第 19 页起](https://captlife.com/wp-content/uploads/2021/04/FINAL14-Oct-CAPT-Compass-AY2021-Sem-1.pdf#page=19)提供部分楼层与活动室用途。
- **RC4**　对照[设施照片](https://rc4.nus.edu.sg/college-facilities/)、[学生导览](https://rc4.nus.edu.sg/2026/04/08/inside-rc4-a-y1s-guide-to-the-spaces-youll-actually-use/)和[开放日手册](https://rc4.nus.edu.sg/wp-content/uploads/2025/08/RC4-Open-House-Brochure-2025-Web.pdf.pdf#page=9)调整公共客厅、活动室、粉墙与球馆的院旗。迎新会与开放麦是游戏场景。
- 游戏开放选定楼层的公共空间。私人的宿舍房间没有建模。电梯停靠、出入口、室内隔墙和家具位置经过简化，照片中的人物与相册没有搬进游戏。

#### 医学与科学图书馆

图书馆沿用 OpenStreetMap 的轮廓，以 [NUS Libraries 的分层导览](https://www.nus.edu.sg/nuslibraries/spaces/our-libraries/medicine-science-library) 和[楼层平面图](https://lib.nus.edu.sg/learning/gen_pub/outreach/msl/MSLMap_2024.pdf)校准两处入口、楼梯、挑空、书架和讨论室的相对位置。可从[一楼](https://lib.nus.edu.sg/learning/digital_pub/teli/libtours/medicine-science-library/level-1/app-files/index.html)、[二楼](https://lib.nus.edu.sg/learning/digital_pub/teli/libtours/medicine-science-library/level-2/app-files/index.html)、[三楼](https://lib.nus.edu.sg/learning/digital_pub/teli/libtours/medicine-science-library/level-3/app-files/index.html)和[四楼](https://lib.nus.edu.sg/learning/digital_pub/teli/libtours/medicine-science-library/level-4/app-files/index.html)的全景查看室内用色和家具。借阅项目、菜单和讨论室互动为游戏内容。

#### 理学院讲堂与 S16

- [统计与数据科学系的步行照片](https://www.stat.nus.edu.sg/directions-to-lt-27-28-29/)和 [SNAS 的会场图](https://www.snasforum.org.sg/venue)用于定位车站、横幅、门厅、用餐区、LT27 前门和 LT28、LT29 的入口。道路端的纪念牌取自 NUS 120 周年期间的照片。
- LT27 的外墙和梯道参考 [2007 年的照片](https://commons.wikimedia.org/wiki/File:Lim_Seng_Tjoe_Lecture_Theatre,_National_University_of_Singapore_-_20070125.jpg)及另一角度的[书店外墙](https://commons.wikimedia.org/wiki/File:NUS_SoC_LT27.JPG)。[2024 年的内景](https://commons.wikimedia.org/wiki/File:NUS_Lecture_Theatre_27_20240322_092729.jpg)与 [NUSPS 的活动照片](https://nusps.org/latest-events/nhg-keynote-lecture)用于估算弧形阶梯、浅木椅、绿色软垫、顶棚和投影机的位置。
- 按[院方场地表](https://nus.atlassian.net/wiki/spaces/TLF/pages/31851061/FoS%2BTeaching%2BVenues)设置 LT27、LT28、LT29 和 LT31 的座位总数，分别为 630、300、230 和 200。未取得逐座测绘数据，分排、过道宽度和座椅朝向为估算，LT28、LT29 的室内材质主要依据同区讲堂推测。
- [S16 实景路径](https://snas.org.sg/directions)和 [LT31 到达说明](https://www.stat.nus.edu.sg/directions-to-lt-31/)提供了落客区、楼层和走廊关系。教室参考 [S16-03-05/06](https://nus.atlassian.net/wiki/spaces/TLF/pages/31852103/S16%2B03-05%2B06%2BHybrid%2BReady)、[S16-03-07](https://nus.atlassian.net/wiki/spaces/TLF/pages/31852108/S16%2B03-07%2BHybrid%2BReady)、[S16-05-98/99](https://nus.atlassian.net/wiki/spaces/TLF/pages/31852113/S16%2B05-98%2B99%2BHybrid%2BReady) 的官方照片。游戏只开放五个电梯站层，各层只做可游玩的部分。

#### 食堂和医学院

- [AR43 的 The Frontier 项目](https://www.ar43.com/en/projects/frontier-canteen-nus/)可查看树下餐区、屋顶、天井和连桥。依据[校园餐饮目录](https://uci.nus.edu.sg/campus-life/campus-services/retail-dining/kent-ridge/)与[学院导览](https://chs.nus.edu.sg/virtual-tour/)设置 15 个档口和 700 个餐位。[PitStop@Science](https://www.science.nus.edu.sg/student-life-and-services/wellness-academic-financial-support/pitstopscience/) 位于二楼。桌椅摆位、菜品和翻牌游戏为场景设计，现实中的开放范围、菜单和开放时间以校方为准。
- 从巴士站穿过食堂走向 MD1，主要走向参考 [2026 年 5 月校方图解，第 8 至 10 页](https://bpb-us-w2.wpmucdn.com/blog.nus.edu.sg/dist/4/6173/files/2026/06/Map-to-MD1-version-18-May-2026-Walk-ISB.pdf#page=8)与[理学院通行示意图](https://osa.nus.edu.sg/wp-content/uploads/2025/11/FoS-Access-Route-Faculty-Map_31-10-25.pdf)。路径标注的米数来自游戏内的中心线，不对应实测里程。
- MD1 塔楼外墙参考 [CitiWall 的立面工程](https://citiwall.com.sg/building-facade-md1-tahir-foundation-building/)和 [SLEB 的建筑记录](https://sleb.sg/Building/BuildingDetail?BuildID=281)。[医学院 LT37 的路线照片](https://medicine.nus.edu.sg/dbmi/wp-content/uploads/sites/27/2023/05/Directional-Guide-to-LT37.pdf)用于核对玻璃门厅、连廊、六边形装饰和走廊地毯。[校方场地表](https://nus.atlassian.net/wiki/spaces/TLF/pages/31851038/FoM%2BTeaching%2BVenues)给出 350 人容量，内部排布为估算。楼外模型延伸至屋顶，室内只开放门厅和教学通道涉及的三层。
- S9 的弧角和深色条窗参考 [Beca 的项目介绍](https://www.beca.com/what-we-do/projects/buildings/national-university-of-singapore-wet-sciences-building)及[校方的照片](https://news.nus.edu.sg/nus-raises-s300-million-through-second-green-bond-to-finance-sustainable-infrastructure-projects/)。MD4、MD4A 的外观参考 [BCA 项目册，第 48 页](https://isomer-user-content.by.gov.sg/338/87182419-95b4-494c-bc13-2350f92e0cbb/gm2013.pdf#page=48)和 MD1 周边照片。三座楼在本轮以外观为主。

### 云南园校区 · 20 组

| 游戏画面 | 建模变化 | 参考照片与说明 |
| --- | --- | --- |
| [华裔馆](walkthrough.html#ntu-heritage) | 正门重新分成两层绿瓦屋面。沿着喷泉走上石阶，穿过朱门可以进天井、登二层回廊。 | [ura.gov.sg](https://www.ura.gov.sg/conservation/find-a-building/conservation-portal/042-fnyu/) |
| [云南园与华裔馆](walkthrough.html#ntu-portico) | 从花园回望主楼，红砖侧翼、悬挑门楼、窗格和两侧的雨树一起构成前院。外观以翻新前的照片为准。 | [ntuhistoryspeaks.wordpress.com](https://ntuhistoryspeaks.wordpress.com/chinese-heritage-centre-site3/) |
| [镜水广场](walkthrough.html#ntu-fountain) | 椭圆池沿分成内外两圈。金属喷头上方的水柱有高低变化，落点会荡开水纹。 | [stxla.com](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/) |
| [建校纪念碑](walkthrough.html#ntu-memorial) | 石桥对正纪念碑，两侧补了低栏、湿地植物和景石。碑文字号和笔画按游戏画面简化。 | [stxla.com](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/) |
| [南洋大学牌坊](walkthrough.html#ntu-garden) | 按正面照片重新搭出绿瓦、白梁和四根门柱。穿过写有「南洋大学」的牌坊，就能沿石径前往园内。 | [stxla.com](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/) |
| [云南园上空](walkthrough.html#ntu-moongate) | 按园林设计图和航拍照调整水面、红亭、园路、纪念碑和校训坡之间的关系。 | [stxla.com](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/) |
| [中医诊所](walkthrough.html#ntu-tcm) | 南大中医诊所在生物科学学院。门口补上木色板墙、中英文门楣、玻璃门和两盆绿植。 | [ntu.edu.sg](https://www.ntu.edu.sg/tcm/contact-us) |
| [生物科学学院](walkthrough.html#ntu-science) | 蓝玻璃连桥跨过两翼之间的入口，下方留出行人穿行的科学广场。 | [ntu.edu.sg](https://www.ntu.edu.sg/sbs/about-us/contact-us) |
| [The Hive · 入口](walkthrough.html#ntu-uob) | 原来的 The Hive 在 2026 年改名为 UOB Innovation Hub。入口花台的三排字和弧形窗带会在黄昏亮起。 | [ntu.edu.sg](https://www.ntu.edu.sg/innovates/news-events/news/detail/a-new-home-for-big-ideas-to-thrive) |
| [The Hive · 立面](walkthrough.html#ntu-hive) | 沿曲面展开预制板的横纹，深槽、竖缝、褐色楼梯笼和外侧种植槽各自分层。 | [heatherwick.com](https://heatherwick.com/project/learning-hub-the-hive/) |
| [The Hive · 中庭](walkthrough.html#ntu-hivelounge) | 在 B5 学习圆桌旁坐下，再搭电梯到高层，能看到一层层弧形回廊和下垂的藤蔓。 | [cpgconsultants.com.sg](https://cpgconsultants.com.sg/blog/projects/the-hive-learning-hub-nanyang-technological-university-of-singapore/) |
| [The Hive · 小组课](walkthrough.html#ntu-hiveclass) | 从 B4 玻璃门进入教室，找一把空椅坐下。室内参考公开课堂照片，位置和投影内容为游戏设计。 | [archinect.com](https://archinect.com/news/article/122754938/look-inside-heatherwick-studio-s-newly-opened-learning-hub-at-ntu-singapore) |
| [实验医学楼](walkthrough.html#ntu-emb) | 玻璃外墙细分为竖向窗框，建筑顶部和连桥各自收边，树梢后面露出入口。 | [ntu.edu.sg](https://www.ntu.edu.sg/medicine/about-us/our-dual-campus) |
| [物理与数学科学院](walkthrough.html#ntu-spms) | 弧面玻璃中庭把两侧的窗列连在一起。沿草坡走到雨棚下，可从门厅进楼。 | [virtualtours.ntu.edu.sg](https://virtualtours.ntu.edu.sg/spms/spmstour/) |
| [研究科技广场](walkthrough.html#ntu-rtp) | 沿南洋道依次展开弧形玻璃幕墙、连廊和内院。穿过入口可到中央天井。 | [ntu.edu.sg](https://www.ntu.edu.sg/sarc/about-us/contact-us) |
| [黄金辉传播与信息学院](walkthrough.html#ntu-wkw) | 把入口圆弧与相邻侧翼分开，深蓝色窗格外有一圈白色挑檐。校内还有彩伞庭院。 | [ntu.edu.sg](https://www.ntu.edu.sg/wkwsci/about-us/our-facilities) |
| [陈振传讲堂](walkthrough.html#ntu-tct) | 讲堂正面由玻璃厅、白色门廊和上方的题名墙组成，走到镜池边能看见喷泉。 | [um.org](https://www.um.org/umap2018/umap-venue-guidance.pdf#page=2) |
| [南大行政楼](walkthrough.html#ntu-registrar) | 原来的整排凹窗改成连续的蓝色幕墙，入口前保留草坡和车行环路。 | [ntu.edu.sg](https://www.ntu.edu.sg/convocation/information-for-guests) |
| [艺术学院 · 绿坡屋顶](walkthrough.html#ntu-admroof) | 两块草坡从地面升起，弧形幕墙围住中间的水庭，沿屋顶台阶能够走到坡顶。 | [ntu.edu.sg](https://www.ntu.edu.sg/adm/research) |
| [艺术学院 · 水庭](walkthrough.html#ntu-admbridge) | 补出扇形木阶、池边步道和横跨水面的踏石。沿弧线转弯可以走到玻璃墙前。 | [ntu.edu.sg](https://www.ntu.edu.sg/research/srgs/venue) |

### 九龙湖校区 · 10 组

| 游戏画面 | 建模变化 | 参考照片与说明 |
| --- | --- | --- |
| [九龙湖校区南大门](walkthrough.html#seu-south) | 从校外望向中央大道，能看到门楼、校徽圆铺地、花坛和远处的国旗广场依次展开。 | [sfl.seu.edu.cn](https://sfl.seu.edu.cn/_upload/article/files/5c/78/d0c6194442d9affd595ab6f00c01/13edb960-162b-40f3-ad5c-6984c7ba18d6.pdf) |
| [校名墙](walkthrough.html#seu-seustone) | 把国旗移到大道中段的广场，校门正面保留石材分缝、金色题名和两侧门柱。 | [history.seu.edu.cn](https://history.seu.edu.cn/2022/0527/c18650a409482/page.htm) |
| [国旗广场](walkthrough.html#seu-flag) | 旗杆回到圆形铺地中心，花坛沿两侧展开。两翼建筑的角塔带有蓝色挑檐。 | [news.seu.edu.cn](https://news.seu.edu.cn/2020/1001/c5495a348853/page.htm) |
| [金智楼](walkthrough.html#seu-goldwisdom) | 从大道一侧能看到石材外墙、落地玻璃和蓝色角塔。穿过楼下通道可以进入内庭。 | [seuef.seu.edu.cn](https://seuef.seu.edu.cn/1005/list.htm) |
| [至善亭](walkthrough.html#seu-zhishan) | 把占满整块台地的方楼改成四面相通的亭子。可以从台阶进去，抬头看八角穹顶。 | [history.seu.edu.cn](https://history.seu.edu.cn/2022/0527/c18650a409482/page.htm) |
| [李文正图书馆](walkthrough.html#seu-library) | 拆开屋顶，补上两个内庭和中间的通道。南侧保留通往二层的主台阶。 | [seu.edu.cn](https://www.seu.edu.cn/2013/1203/c124a52493/page.htm) |
| [月牙湾和草坪](walkthrough.html#seu-reflection) | 清出弧形大草坪，按现有步道重排花坛，让视线从月牙湾延伸到图书馆。 | [zwc.seu.edu.cn](https://zwc.seu.edu.cn/2013/1210/c4322a39985/page.htm) |
| [人文社科综合楼](walkthrough.html#seu-rooftop) | 临湖玻璃厅向内退让，上层露台换成木色铺装与种植池，斜廊屋顶可以步行。 | [jbjsc.seu.edu.cn](https://jbjsc.seu.edu.cn/2026/0616/c18724a571843/page.htm) |
| [七拱游泳馆](walkthrough.html#seu-poolfront) | 屋面交线换成浅色金属压条，抬高相邻拱间的汇水处，补上外窗和南门步道。 | [jbjsc.seu.edu.cn](https://jbjsc.seu.edu.cn/2024/0430/c44715a489537/page.htm) |
| [九龙湖体育馆](walkthrough.html#seu-lantern) | 重排银色折板、楼梯和三组入口，窄灯柱沿广场两侧布置，中间的玻璃门可以走进。 | [seu.edu.cn](https://www.seu.edu.cn/2023/0913/c154a464380/page.htm) |

### 西电南校区 · 6 组

| 游戏画面 | 建模变化 | 参考照片与说明 |
| --- | --- | --- |
| [西电博物馆](walkthrough.html#xdu-xmuseum) | 按入口近照补上红色中英文馆名、铜色墙面和条窗。内设两层展廊，展品陈列为示意。 | [pd.xidian.edu.cn](https://pd.xidian.edu.cn/info/1104/1339.htm) |
| [博物馆与远望谷](walkthrough.html#xdu-xbowl) | 这个角度可以看出博物馆、东侧台阶和金色碗形体育馆之间的高差。 | [jjh.xidian.edu.cn](https://jjh.xidian.edu.cn/info/1108/1014.htm) |
| [网安大楼](walkthrough.html#xdu-cipher) | 根据校方照片补上网安天下雕塑，用两条弯曲的金属带、方块和球杆表现前后关系。 | [news.xidian.edu.cn](https://news.xidian.edu.cn/info/1014/314826.htm) |
| [图书馆圆厅](walkthrough.html#xdu-rotunda) | 弧形落地窗背后有阅览区。走进自动门，可以在书桌前坐下，或到书架翻阅校园小品。 | [news.xidian.edu.cn](https://news.xidian.edu.cn/info/1014/32568.htm) |
| [远望谷体育馆](walkthrough.html#xdu-invengo) | 恢复圆形广场、深色分缝和看台前的大台阶，调整训练馆与主馆的衔接。 | [jjh.xidian.edu.cn](https://jjh.xidian.edu.cn/info/1108/1014.htm) |
| [D 楼钟塔](walkthrough.html#xdu-atrium) | 把连廊一侧的实墙换成通透的屏风。站在钟塔下，能看到光线穿过格栅的变化。 | [news.xidian.edu.cn](https://news.xidian.edu.cn/xyfm/1.htm) |

## 第一辑 · 四校照片校准与游戏机位

[并排对照 20 组场景](district.html)　·　[五校地图](atlas.html)　·　[人物和街头表演](STREET-ASSETS.md)

以下资料于 2026 年 12 月核对。先根据游戏底图与地图轮廓摆放建筑，再对比地面照片、斜视图和航拍。重复的开间、楼板、门洞和阶梯给出比例参照。设计效果图只用于推测材料和改造意图。对照页左右均为三维游戏的截图，公开照片仅在原网站查看。场景会合并支架、栏杆、灯具等小构件，尺寸、植物与细部有估算。

### 东南大学九龙湖校区

- [李文正图书馆](district.html#book)　参考 [东大教育基金会](https://seuef.seu.edu.cn/1012/) 的立面和 [校友会九龙湖校区图集](https://seuaa.seu.edu.cn/2023/1228/c51495a477424/pagem.htm) 的湖岸方向。重新安排南侧石阶、入口绿植、玻璃门厅、吊杆、匾框与二层入口标志。室内与感应门服务于游戏探索。
- [焦廷标馆](district.html#jiao)　对照 [场馆介绍与照片](https://seuef.seu.edu.cn/1014/list.htm) 和 [材料学院校景](https://smse.seu.edu.cn/_t637/xyfg/listm.htm)，补红墙外侧的立体字、后退玻璃与横向遮阳。门前车辆是游戏模型，数量和车位仅示意。
- [九曲桥](district.html#lake)　从 [校园影集](https://smse.seu.edu.cn/_t637/xyfg/listm.htm) 和地图线形核对水面上的折段。[桥面改造报道](https://www.sohu.com/a/146569915_741845) 含旧状与设计图。游戏沿七段折线制作连续桥面，在转角截接波纹铺地、花箱与透明护栏，设置九张可坐长椅。座位数与装饰布置是游戏选择。

### 西安电子科技大学南校区

- [钟塔和礼仪广场](district.html#tower)　从 [西电校园风景](https://www.xidian.edu.cn/xxgk/xydy/xyfj/5.htm)、[西电新闻网校景](https://news.xidian.edu.cn/info/2105/94684.htm)、[D 楼广场斜视](https://www.sohu.com/a/833842384_100189681) 与 [台阶图](https://talent.sciencenet.cn/index.php?s=Info%2Findex%2Fid%2F22300) 对比塔身、时钟、屋顶格架和两侧架空体量。[校园照片集](https://smapse.ru/xidian-university-sidyanskij-universitet/) 补充看台轮廓。把扇区分成九条窄通道与较宽的石座，通行高度和外观使用同一剖面。塔钟使用北京时间。
- [东门](district.html#gate)　对照 [校名石正面](https://www.isacteach.com/university/xidian-university/)、[入口照片](https://dzpx.com/xueli/xiandianzikejidaxue) 与 [图集](https://www.sohu.com/a/498277119_120093770)，分开校名石与广场内的题词石。文字另参考 [西电新闻网](https://news.xidian.edu.cn/info/1482/197780.htm)。石材纹理、柱间距、花坛和灯具根据目视估算。
- 两校远山依据 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 的分层高程采样。取约 10 级地形瓦片，沿方位角生成远山轮廓，不请求在线瓦片。校名匾额选用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的部分字形轮廓，SIL Open Font License 1.1 许可随 `stone-names.js` 收录。字形没有复刻原题字者的签名。

### 新加坡国立大学肯特岗校区

- [Engineering 4](district.html#e4)　[AR43 建筑师项目图集](https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/) 与 [RTF 项目说明](https://www.re-thinkingthefuture.com/public-building/a5454-faculty-of-engineering-e4-nus-by-ar43-architects-pte-ltd/)，项目年份为 2014 年，摄影 Albert Lim KS。按 [正面](https://www.ar43.com/wp-content/uploads/2021/09/Institutional-Building-Singapore-Architects.jpeg)、[转角](https://www.ar43.com/wp-content/uploads/2021/09/C9C4137-1920x1280-1.jpg)、[走廊近照](https://www.ar43.com/wp-content/uploads/2021/09/C9C4587-1920x1280-1.jpg) 布置外屏、窗带、托臂、楼名、方柱、吊架和庭院铺地。主翼九开间共 27 排铝折板。外梯和坡道按游戏地面标高校正，办公室、门牌和电梯仅为互动设计。
- 大学城与 [ERC](district.html#erc)　参考 [NUS Residential Life](https://blog.nus.edu.sg/reslife/2022/07/19/3-lesser-known-facts-about-utowns-design/) 与 [海峡时报的 ERC 西侧照片](https://www.straitstimes.com/tech/tech-news/nus-to-pilot-sp-groups-digital-solutions-to-improve-energy-efficiency)，按可见的草缘曲线、玻璃下沿、双层檐与柱脚修整。保留露台与草地活动空间。
- [CREATE](district.html#create)　[DP Architects、Perkins + Will 与 DP Façade](https://www.dpa.com.sg/projects/createnus-utown/) 的公开项目照片用于塔楼框架和低层遮阳构造。
- [中央馆 BookBridge](district.html#books)　对照 [NUS Libraries](https://blog.nus.edu.sg/linus/2023/09/14/a-virtual-peek-inside-our-award-winning-bookbridge/) 与 [联合早报](https://www.zaobao.com.sg/realtime/singapore/story20240815-4494141) 的门廊、玻璃侧窗和门楣，保留移门和阅览区。

### 南洋理工大学主校区

- [The Hive](district.html#hive)　参考 [Heatherwick Studio 项目图集](https://heatherwick.com/project/learning-hub-the-hive/) 与 [NTU 校园艺术导览](https://www.ntu.edu.sg/life-at-ntu/museum/campus-art-trail)。沿圆塔外缘增加混凝土分层和窗间细部，展开底层架空空间，调整中庭植栽与栏杆。保留玩家熟悉的地点名称和 `hive` 入口。
- [Gaia](district.html#gaia)　对照 [NTU 商学院](https://www.ntu.edu.sg/business/news-events/news/story-detail/welcome-to-gaia)、[Singapore Architect](https://singaporearchitect.sg/projects/timber-rhythms-exploring-the-new-gaiantu) 和 [ArchDaily 图集](https://www.archdaily.com/1011622/gaia-nanyang-technological-university-singapore-toyo-ito-and-associates-plus-raglan-squire-and-partners)。双庭院、天窗、过桥、木梁、百叶和坡地入口按照片重排。入口标识参照 [校方更名说明](https://www.ntu.edu.sg/news/detail/ntu-celebrates-30-years-of-nbs-and-commemorates-dr-wee-cho-yaw-s-legacy)，仍兼容 `gaia`。
- ADM　参考 [2020 年入学资料封面](https://www.ntu.edu.sg/docs/librariesprovider114/ma-in-arts/ma-in-arts-%28research%29/forms-information-for-current-students/briefing-materials-and-graduate-student-handbook/briefing-slides-for-new-research-students-%28updated-august-2020%29.pdf#page=1) 和 [学院资料封面](https://www.ntu.edu.sg/docs/librariesprovider114/downloads/global-search/brochure-for-school-chair-full-prof-in-adm-%281%29.pdf#page=1) 的坡顶、折返玻璃、水院、坐阶与檐篷。游戏的小喷头为静态几何。
- [云南园南大牌坊](district.html#yun)　对照 [GoAheadFan95 的斜视照片](https://commons.wikimedia.org/wiki/File:Former_Nanyang_University_Arch,_Yunnan_Garden,_October_2025.jpg)、[TheSmartLocal 正面照片](https://thesmartlocal.com/read/yunnan-garden/) 与 [NTU 博物馆的瓦件说明](https://www.ntu.edu.sg/life-at-ntu/museum/news/articles/preserving-the-original-nanyang-university-arch-roof-tiles-on-lianhe-zaobao)，重排门额、三段屋脊、柱脚、花木与引道。未能看清的背面装饰采用简化处理。

## 早期照片与场景取舍

### 新加坡国立大学

- **Engineering 4**　[AR43 的 E4 项目及 Albert Lim K.S. 的照片](https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/)展示八层体量、竖向折板、廊道和遮阳构件。[NUS 的公开楼宇地址](https://www.ece.nus.edu.sg/commslab/aboutus.html)用于核对楼名。模型按公开地图定位，立面重建了折叠遮阳板、栏杆、管线、陶色走廊、蓝色楼牌和门厅，周边有 E4A、E5、雨棚、连廊和庭院绿化。楼层高度、楼梯、电梯、房间方位和家具由游戏设计。E4-07-06 是场景内的互动房间，不表示实际房间的用途或使用人。
- **图书馆和大学城**　参照 [NUS BookBridge](https://blog.nus.edu.sg/linus/2023/09/14/a-virtual-peek-inside-our-award-winning-bookbridge/)、[Architects 61](https://a61.com.sg/projects/aa-to-nus-central-library)、[NUS 设计奖介绍](https://nus.edu.sg/nuslibraries/whats-on-listing/news/bookbridge-won-the-if-design-award-2022)调整中央图书馆台阶、连桥、玻璃分格和入口。[大学城照片](https://blog.nus.edu.sg/reslife/files/2022/07/photo_2022-07-15_18-23-28.jpg)、[NUS 住宿书院设计](https://blog.nus.edu.sg/reslife/2022/07/19/3-lesser-known-facts-about-utowns-design/)、[CREATE 校区图](https://sec.ethz.ch/About/find-us.html)和[住宿书院档案](https://legacy.yale-nus.edu.sg/stories/residential-colleges)用于草坪、教育资源中心、CREATE、廊下自习桌、屋顶和宿舍群的比例与色调。
- **教学与公共建筑**　[SDE4 校方资料](https://www.nus.edu.sg/newshub/pressrel/2019/2019-01/SDE4_Annex_2.pdf)和[建筑摄影](https://divisare.com/projects/461818-serie-architects-multiply-architects-rory-gardiner-nus-school-of-design-environment-4)用于屋檐、外部楼梯和透空立面。[Yusof Ishak House 改造](https://design-anthology.com/story/usof-ishak-house-erik-lheureux-singapore)用于遮阳、入口和夜间层次。[University Hall 外观](https://murauchi.info/weblog/2010/06/singapore2_national_university_of_singapore.html)用于校准架空层和门廊关系。
- **李光前自然历史博物馆**　参照 [博物馆访谈](https://lkcnhm.nus.edu.sg/the-man-behind-the-lkcnhm-building/)、[Tierra Design 景观资料](https://tierradesign.com.sg/projects/lee-kong-chian-natural-history-museum/)与[照明案例](https://www.lighting.co.jp/en/projects/lee-kong-chian-natural-history-museum/)，组合非对称岩面、层叠绿植、门廊与指示牌。植物为程序生成。
- **展厅与夹层**　楼层名称和藏品线索来自[馆方常见问题](https://lkcnhm.nus.edu.sg/faq/)、[生物多样性展厅](https://lkcnhm.nus.edu.sg/exhibition/biodiversity-gallery/)与[自然史展廊](https://lkcnhm.nus.edu.sg/exhibition/heritage-gallery/)。夹层的棱皮龟对应 1883 年西格拉普一带的标本记录。
- **三具恐龙和一具鲸骨**　[博物馆古生物学访谈](https://lkcnhm.nus.edu.sg/interview-with-an-evolutionary-paleobiologist-dr-emanuel-tschopp/)用于核对恐龙名称与产地，[NUS 的鲸骨展出报道](https://news.nus.edu.sg/jubilee-whale-unveiled/)用于核对 Jubi Lee 的年代与长度。鲸骨区按翻修前资料表现，无法反映现场开放状态。
- **建模取舍**　参照 [Little Day Out 的展厅和标本柜照片](https://www.littledayout.com/lee-kong-chian-natural-history-museum-a-window-to-the-natural-world/)、[TheSmartLocal 的灯光照片](https://thesmartlocal.com/read/lee-kong-chian-natural-history-museum/)和[参观者的鲸骨侧面照片](https://damianwithsandra.com/2016/09/11/lee-kong-chian-natural-history-museum/)。游戏没有附带这些照片。骨架、图版与器物用程序重新绘制。楼梯、展台尺度、参观动线、鱼群、虚构访客、集章玩法与灯光选择均为游戏设计。场景未获馆方认证，不能用于实地导航或科研测量。

### 东南大学

- **九龙湖西北侧**　[东南大学基本建设处的交付说明](https://jbjsc.seu.edu.cn/2024/0430/c44715a489537/page.htm)载明人文社科科研楼主楼 18 层，高 87 米。参考[项目进度照片](https://jbjsc.seu.edu.cn/2024/0402/c18723a486273/page.htm)与[校方资料](https://jbjsc.seu.edu.cn/2024/0402/c44715a486265/page.htm)处理塔顶格栅、退台、透明基座、庭院与滨湖步道。游戏中也用「人文社科综合楼」索引这处建筑。
- **月牙湾与教学区**　[东大基金会校园影像](https://seuef.seu.edu.cn/1012/)、[考试地点示意](https://mba.seu.edu.cn/2024/1204/c6611a513542/page.htm)及[东大基建项目图集](https://jbjsc.seu.edu.cn/2012/0530/c7402a68831/page.htm)用于校准李文正图书馆开间、柱廊、湖岸、教室入口与铺地。[焦廷标馆照片](https://seuef.seu.edu.cn/1014/list.htm)和[校园建筑资料](https://www.seu.edu.cn/2017/0531/c17410a190422/page.htm)作为焦廷标馆附近的尺度和用色参照。室内、路人和互动内容为游戏创作。

模型中的照片参照主要影响几何、颜色和构件重复规律。网站预览与演示均由游戏渲染，未将上述网站照片用作游戏贴图。地图轮廓、高度与参考链接见[逐栋建筑表](data/建筑参考资料.md)。

## 从地图到三维场景

1. **平面和校界**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。西电和东大用 OSM API 区域数据。西工大结合校界和可用的校内轮廓。新加坡从 [Geofabrik 马来西亚、新加坡和文莱区域提取](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html)。处理了轮廓内洞、多部件、道路、步道、运动场、林地与水域，并补画或调整若干缺失项。方法见 extract.py、build.py、parts.py、surround.py、lanes.py 和后续分校脚本。GeoJSON、CSV 及源码中从 OSM 派生的数据库按 ODbL 1.0 提供。独立数据源及软件保留各自许可和署名。
2. **地势**　[Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) 的 Terrarium 高程瓦片，缩放级别 14，参见 [Tilezen 地形署名与上游清单](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。用 dem.py、build.py 取样、平滑并生成每校 321 × 321 的地形网格，对运动场、桥梁、道路和局部建筑基础另作处理。全球地形数据署名为 Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey。网格密度不代表测量分辨率。楼边台阶、地下空间、挡墙和山坡容易失真。
3. **植被**　© ESA WorldCover project 2021. Contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium. 参见 [WorldCover 数据页](https://esa-worldcover.org/en/data-access)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。用 sat.py 采样 2021 年 RGB 和近红外合成图辅助估计绿量。landscape.py 等脚本结合绿地和空地布置树木，排除部分道路与球场。树种、栽植位置、座椅、灯杆及人车分布主要为程序生成。
4. **近期影像**　Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). 近期图像来自 [Sentinel-2 Level-2A COG](https://registry.opendata.aws/sentinel-2-l2a-cogs/)，通过 [Earth Search STAC](https://earth-search.aws.element84.com/v1) 查询。recent.py、orthos.py 和 roofs.py 进行波段裁切、坐标变换、像元中心对齐、调色、合成和压缩。可见光与近红外分辨率约 10 米，无法辨别具体门窗。网页中雨雪、光照和天气均为绘制效果。
5. **高度**　优先保留明确建筑高度和校方层数，其他使用楼层与建筑类型、下列遥感或建筑数据辅助估算。高度是用来生成外观的模型参数。层数换算不等于实测高度，塔冠、栏杆、构架、不同楼翼和坡地可能使真实可见高度与表列值不同。

| 学校 | 平面数据提取范围，西南至东北，经纬度 | 卫星底图 | 辅助屋顶色样 |
|---|---|---|---|
| 西电 | 108.817,34.114 至 108.842,34.136 | 2026-07-21 / 2026-11-28 | S2B 49SBT，两期 |
| 西工大 | 北纬 34.02980°、东经 108.76010° 为中心，底图边长约 5.8 千米 | 2026-07-21 / 2026-11-28 | S2 49SBT，两期底图，屋顶配色另作估计 |
| 东大原校区 | 118.800,31.876 至 118.831,31.902 | 2026-10-07 / 2026-11-26 | S2B 50SPA，两期 |
| 新国大 | 103.762,1.286 至 103.789,1.310 | 2026-03-25 | S2C 48NUG，加 2025-12-05 |
| 南洋理工 | 103.669,1.335 至 103.697,1.362 | 2026-03-25 | S2C 48NUG，加 2025-12-05 |

“夏季”和“冬季”是视觉模式。上列日期指用于地表和小地图的卫星影像，南京夏季采用 10 月影像，新加坡两个季节共用 3 月底图。首批四校使用同一校区的两期影像对建筑轮廓内缩约 3.85 米后采样，剔除明显的植被、深色阴影和过亮像元。有效色样用于调整 306 个轮廓的屋顶材质。颜色经归一和变换，边缘混色、树冠和成像日期仍可能导致偏差。屋顶结构和材质类型有推测成分。

## 建筑高度和依据

- Wanben Wu (2023), [CNBH-10 m，2020 年中国建筑高度](https://doi.org/10.5281/zenodo.7923866)，CC BY 4.0。取 X109Y35 和 X119Y31，按地图轮廓与内缩区采样、去异常、分类型约束，主要见 heights.py、infer.py、calibrate.py。
- Yangzi Che 等 (2025), [3D-GloBFP，全球三维建筑轮廓数据](https://doi.org/10.5281/zenodo.15459025)，CC BY 4.0。用 2020 年区域子集与地图叠置，取重叠匹配和高度特征。相关脚本为 globfiles.py、globbounds.py、compare.py。
- Google Research, [Open Buildings 2.5D Temporal v1](https://sites.research.google/gr/open-buildings/temporal/)，采用 CC BY 4.0，使用 2023 年新加坡区域的高度和建筑存在信息。openbuild.py 取样，compare.py、height_fit.py 和 refine.py 结合已标层数、类型和轮廓尺度校准。不同来源的年份和观测对象有差异，校准没有独立测绘真值。
- 以上 CC BY 数据的许可见 [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)。上游资料经裁剪、聚合、简化、对齐和部分校正。部分高楼分栋或连成一个大底盘，楼层和外形简化时会损失高差。
- [五校建筑表](data/buildings.csv)共有 1,301 条记录。高度来源包括公开建筑高度 29 条、地图高度标注 8 条、公开资料换算 30 条、地图楼层换算 591 条、遥感辅助估算 175 条和体量估算 468 条。通用建筑模型 699 条，专用构件或家族模型 564 条，无线谷示意模型 25 条，地图建筑分部 10 条，另有 3 条并入相邻楼体。
- 434 条建筑记录的入口根据临近步道、墙长及前方空地推算，网页用「示意入口」标记。其他入口也有艺术化简化，门并不都能进入。可游览室内包括长安校区图书馆、礼堂、泳馆、球馆、部分餐厅、中庭、门廊、架空层和展厅等处。
- 路名和候车站名从 OSM 提取。补回了在首轮小建筑分类中丢失的部分雨棚与候车亭属性。对 46 个新加坡站点与邻近有顶结构进行匹配，在模型中增加独立柱、顶板、座椅和双面站牌。路牌选择路灯杆安装，位置、颜色和字体为设计示意，不能用作真实公交路线表。
- 1,167 个基于 OSM 的轮廓来自 1,163 个不同 OSM 对象。另有 109 个按影像或图纸估算的轮廓及 25 个相邻街区示意轮廓。西电 23 号公寓两座楼、未来楼和测试分析中心参考图纸与影像配准，训练馆南侧浅色屋顶用途未核实。东大游泳馆参考航拍和图纸，工科综合科研大楼参考设计。表中 2 条「设计或施工阶段示意」记录不代表已经按图建成。

## 校园和建筑参照

更多逐栋链接、模型编号和资料备注见 [建筑参考资料](data/建筑参考资料.md) 和 [建筑表](data/buildings.csv)。资料链接用于追溯位置、层数、造型或设计概念。对于没有街景或图纸的侧面、后立面、细部、钟面、牌匾和内饰，保留比例和识别特征，细节为示意。

- **西安电子科技大学**　[校园地图入口](https://xyzh.xidian.edu.cn/info/1236/8719.htm)、[南校区地图](https://map.xidian.cc/htmls/south_3d.html)、[校园地理信息系统](https://gis.xidian.edu.cn/)、[基建资料](https://jjh.xidian.edu.cn/info/1108/1014.htm)、[楼宇命名与题字](https://news.xidian.edu.cn/info/2105/94684.htm)、[校园风景](https://www.xidian.edu.cn/xxgk/xydy/xyfj/7.htm)、[学生公寓资料](https://jjc.xidian.edu.cn/info/1039/2581.htm)、[未来楼](https://jjc.xidian.edu.cn/info/1039/2378.htm)、[测试分析中心](https://jjc.xidian.edu.cn/info/1039/2511.htm)。
- **东南大学**　[图书馆](https://lib.seu.edu.cn/list.php?fid=219)、[校友资料](https://seuaa.seu.edu.cn/2023/1228/c51495a477424/page.htm)、[校方信息公开](https://xxgk.seu.edu.cn/2020/1123/c10805a354074/page.htm)、[建筑学院](https://arch.seu.edu.cn/2024/0918/c9122a503245/page.htm)、[周琦工作室游泳馆图文](https://www.gooood.cn/natatorium-of-southeast-university-by-zhou-qi-studio-architects-and-engineers-associates-of-southeast-university.htm)、[基建处](https://jbjsc.seu.edu.cn/18724/list.htm)、[工科综合科研大楼](https://swin.cscec.com/xwzx/xwkx/202408/3812072.html)、[校园景观](https://news.seu.edu.cn/2020/0505/c5541a326841/page.htm)。
- **National University of Singapore**　[校园地图](https://map.nus.edu.sg/)、[李光前博物馆](https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/2024/11/LKCNHM-Special-Report_2021.pdf)、[CREATE](https://www.dpa.com.sg/projects/createnus-utown/)、[SDE4](https://www.archdaily.com/912021/nus-school-of-design-and-environment-serie-architects-plus-multiply-architects-plus-surbana-jurong)、[E7](https://a61.com.sg/projects/nus-e7)、[MD6](https://rmjm.com/portfolio/centre-of-translational-medicine-yong-loo-lin-school-of-medicine/)、[MD1](https://www.ewc.com.sg/project/nus-md1-vivarium-research-facility/)、[COM3](https://www.laudarchitects.com/nus-com3-1)、[Yusof Ishak House](https://www.holcimfoundation.org/news/2025/nus-yusof-ishak-house-project-update)、[BCA Green Mark](https://www1.bca.gov.sg/docs/default-source/docs-corp-buildsg/bca-awards/gm201643b69efccfdd4446bc1ddd54a1a7b3c7.pdf#page=132)。
- **Nanyang Technological University**　[校园艺术](https://www.ntu.edu.sg/life-at-ntu/museum/campus-art-trail)、[ADM 草坡屋顶](https://www.ntu.edu.sg/news/detail/art-blooms-on-iconic-sloping-grass-roof-at-ntu-singapore)、[云南园](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/)、[The Arc](https://kirk.studio/projects/the-arc-ntu)、[南洋礼堂](https://www.ntu.edu.sg/life-at-ntu/recreational-spaces-facilities/nanyang-auditorium)、[The Hive](https://heatherwick.com/project/learning-hub-the-hive/)、[North Spine](https://www.me.com.sg/project/NTU-north-spine)、[图书馆地图](https://www.ntu.edu.sg/media/docs/default-source/ntu-library/lib-map.pdf)、[Gaia](https://singaporearchitect.sg/projects/timber-rhythms-exploring-the-new-gaiantu)、[North Hill](https://web.p-t-group.com/en/project-detail.php?projects_id=263)。

## 引擎与展示

使用 [Three.js r160](https://github.com/mrdoob/three.js/tree/r160) 及其 MIT 许可，© 2010–2023 three.js authors。许可原文见 [Three.js MIT 许可](THREE-LICENSE.txt) 和单页程序内。预览片用程序渲染并由 FFmpeg 编码。地面材质、光照、车辆、人物与动作的出处见[街景素材与许可](STREET-ASSETS.md)。预览图与无声演示片均取自游戏场景。网页只在主动点开资料链接时访问外部网站。

## 扩展街区与新国大大学城

东南大学范围外的江宁无线谷采用 25 个示意建筑记录，建筑表以「校外相邻街区示意」标注。地理数据与主场景使用相同的署名方式。道路连接、层高、门窗、球场主题及室内动线按游戏需要简化。

新国大大学城的场景参考 [NUS 教育资源中心](https://uci.nus.edu.sg/campus-life/campus-services/utown/education-resource-centre/) 和 [NUS 学习空间介绍](https://blog.nus.edu.sg/reslife/2015/04/12/exam-special-seven-great-study-spots-in-nus/)。草坪、自习桌、阅览室等为程序化构建，未嵌入参考网页的照片。
