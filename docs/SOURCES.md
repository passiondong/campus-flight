# 数据来源、处理和使用范围

本版基于 2026 年 12 月采集或核对的公开资料。各底图、建筑高度和设计资料的年份不同。人工复原使用公开平面、校方介绍、图片和设计说明作参照，网页中的三维几何和材质由程序绘制。原始照片、论文、第三方图纸未随包分发。项目未经四校官方认证。

## 公开照片与场景取舍

### 新加坡国立大学

- **Engineering 4**　[AR43 的 E4 项目及 Albert Lim K.S. 的照片](https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/)展示八层体量、竖向折板、廊道和遮阳构件。[NUS 的公开楼宇地址](https://www.ece.nus.edu.sg/commslab/aboutus.html)用于核对楼名。模型按公开地图定位，立面重建了折叠遮阳板、栏杆、管线、陶色走廊、蓝色楼牌和门厅，周边有 E4A、E5、雨棚、连廊和庭院绿化。楼层高度、楼梯、电梯、房间方位和家具由游戏设计。E4-07-06 是场景内的互动房间，不表示实际房间的用途或使用人。
- **图书馆和大学城**　参照 [NUS BookBridge](https://blog.nus.edu.sg/linus/2023/09/14/a-virtual-peek-inside-our-award-winning-bookbridge/)、[Architects 61](https://a61.com.sg/projects/aa-to-nus-central-library)、[NUS 设计奖介绍](https://nus.edu.sg/nuslibraries/whats-on-listing/news/bookbridge-won-the-if-design-award-2022)调整中央图书馆台阶、连桥、玻璃分格和入口。[大学城照片](https://www.todayonline.com/photos/gallery-utown-major-hub-nus-students-and-faculty)、[NUS 住宿书院设计](https://blog.nus.edu.sg/reslife/2022/07/19/3-lesser-known-facts-about-utowns-design/)、[CREATE 校区图](https://sec.ethz.ch/About/find-us.html)和[住宿书院档案](https://legacy.yale-nus.edu.sg/stories/residential-colleges)用于草坪、教育资源中心、CREATE、廊下自习桌、屋顶和宿舍群的比例与色调。
- **教学与公共建筑**　[SDE4 校方资料](https://www.nus.edu.sg/newshub/pressrel/2019/2019-01/SDE4_Annex_2.pdf)和[建筑摄影](https://divisare.com/projects/461818-serie-architects-multiply-architects-rory-gardiner-nus-school-of-design-environment-4)用于屋檐、外部楼梯和透空立面。[Yusof Ishak House 改造](https://design-anthology.com/story/usof-ishak-house-erik-lheureux-singapore)用于遮阳、入口和夜间层次。[University Hall 外观](https://murauchi.info/weblog/2010/06/singapore2_national_university_of_singapore.html)用于校准架空层和门廊关系。
- **李光前自然历史博物馆**　参照 [博物馆访谈](https://lkcnhm.nus.edu.sg/the-man-behind-the-lkcnhm-building/)、[Tierra Design 景观资料](https://tierradesign.com.sg/projects/lee-kong-chian-natural-history-museum/)与[照明案例](https://www.lighting.co.jp/en/projects/lee-kong-chian-natural-history-museum/)，组合非对称岩面、层叠绿植、门廊与指示牌。植物为程序生成。

### 东南大学

- **九龙湖西北侧**　[东南大学基本建设处的交付说明](https://jbjsc.seu.edu.cn/2024/0430/c44715a489537/page.htm)载明人文社科科研楼主楼 18 层，高 87 米。参考[项目进度照片](https://jbjsc.seu.edu.cn/2024/0402/c18723a486273/page.htm)与[校方资料](https://jbjsc.seu.edu.cn/2024/0402/c44715a486265/page.htm)处理塔顶格栅、退台、透明基座、庭院与滨湖步道。游戏中也用「人文社科综合楼」索引这处建筑。
- **月牙湾与教学区**　[东大基金会校园影像](https://seuef.seu.edu.cn/1012/)、[考试地点示意](https://mba.seu.edu.cn/2024/1204/c6611a513542/page.htm)及[东大基建项目图集](https://jbjsc.seu.edu.cn/2012/0530/c7402a68831/page.htm)用于校准李文正图书馆开间、柱廊、湖岸、教室入口与铺地。[焦廷标馆照片](https://seuef.seu.edu.cn/1014/list.htm)和[校园建筑资料](https://www.seu.edu.cn/2017/0531/c17410a190422/page.htm)作为焦廷标馆附近的尺度和用色参照。室内、路人和互动内容为游戏创作。

模型中的照片参照主要影响几何、颜色和构件重复规律。网站预览与演示均由游戏渲染，未将上述网站照片用作游戏贴图。地图轮廓、高度与参考链接见[逐栋建筑表](data/建筑参考资料.md)。

## 从地图到三维场景

1. **平面和校界**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。西电和东大用 OSM API 区域数据。新加坡从 [Geofabrik 马来西亚、新加坡和文莱区域提取](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html)。处理了轮廓内洞、多部件、道路、步道、运动场、林地与水域，并补画或调整若干缺失项。方法见 extract.py、build.py、parts.py、surround.py、lanes.py 和后续分校脚本。GeoJSON、CSV 及源码中从 OSM 派生的数据库按 ODbL 1.0 提供。独立数据源及软件保留各自许可和署名。
2. **地势**　[Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) 的 Terrarium 高程瓦片，缩放级别 14，参见 [Tilezen 地形署名与上游清单](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。用 dem.py、build.py 取样、平滑并生成每校 321 × 321 的地形网格，对运动场、桥梁、道路和局部建筑基础另作处理。全球地形数据署名为 Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey。网格密度不代表测量分辨率。楼边台阶、地下空间、挡墙和山坡容易失真。
3. **植被**　© ESA WorldCover project 2021. Contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium. 参见 [WorldCover 数据页](https://esa-worldcover.org/en/data-access)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。用 sat.py 采样 2021 年 RGB 和近红外合成图辅助估计绿量。landscape.py 等脚本结合绿地和空地布置树木，排除部分道路与球场。树种、栽植位置、座椅、灯杆及人车分布主要为程序生成。
4. **近期影像**　Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). 近期图像来自 [Sentinel-2 Level-2A COG](https://registry.opendata.aws/sentinel-2-l2a-cogs/)，通过 [Earth Search STAC](https://earth-search.aws.element84.com/v1) 查询。recent.py、orthos.py 和 roofs.py 进行波段裁切、坐标变换、像元中心对齐、调色、合成和压缩。可见光与近红外分辨率约 10 米，无法辨别具体门窗。网页中雨雪、光照和天气均为绘制效果。
5. **高度**　优先保留明确建筑高度和校方层数，其他使用楼层与建筑类型、下列遥感或建筑数据辅助估算。高度是用来生成外观的模型参数。层数换算不等于实测高度，塔冠、栏杆、构架、不同楼翼和坡地可能使真实可见高度与表列值不同。

| 学校 | 平面数据提取范围，西南至东北，经纬度 | 卫星底图 | 辅助屋顶色样 |
|---|---|---|---|
| 西电 | 108.817,34.114 至 108.842,34.136 | 2026-07-21 / 2026-11-28 | S2B 49SBT，两期 |
| 东大原校区 | 118.800,31.876 至 118.831,31.902 | 2026-10-07 / 2026-11-26 | S2B 50SPA，两期 |
| 新国大 | 103.762,1.286 至 103.789,1.310 | 2026-03-25 | S2C 48NUG，加 2025-12-05 |
| 南洋理工 | 103.669,1.335 至 103.697,1.362 | 2026-03-25 | S2C 48NUG，加 2025-12-05 |

“夏季”和“冬季”是视觉模式。上列日期指用于地表和小地图的卫星影像，南京夏季采用 10 月影像，新加坡两个季节共用 3 月底图。使用同一校区的两期影像对建筑轮廓内缩约 3.85 米后采样，剔除明显的植被、深色阴影和过亮像元。有效色样用于调整 307 个轮廓的屋顶材质。颜色经归一和变换，边缘混色、树冠和成像日期仍可能导致偏差。屋顶结构和材质类型有推测成分。

## 建筑高度和依据

- Wanben Wu (2023), [CNBH-10 m，2020 年中国建筑高度](https://doi.org/10.5281/zenodo.7923866)，CC BY 4.0。取 X109Y35 和 X119Y31，按地图轮廓与内缩区采样、去异常、分类型约束，主要见 heights.py、infer.py、calibrate.py。
- Yangzi Che 等 (2025), [3D-GloBFP，全球三维建筑轮廓数据](https://doi.org/10.5281/zenodo.15459025)，CC BY 4.0。用 2020 年区域子集与地图叠置，取重叠匹配和高度特征。相关脚本为 globfiles.py、globbounds.py、compare.py。
- Google Research, [Open Buildings 2.5D Temporal v1](https://sites.research.google/gr/open-buildings/temporal/)，采用 CC BY 4.0，使用 2023 年新加坡区域的高度和建筑存在信息。openbuild.py 取样，compare.py、height_fit.py 和 refine.py 结合已标层数、类型和轮廓尺度校准。不同来源的年份和观测对象有差异，校准没有独立测绘真值。
- 以上 CC BY 数据的许可见 [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)。上游资料经裁剪、聚合、简化、对齐和部分校正。部分高楼分栋或连成一个大底盘，楼层和外形简化时会损失高差。
- 1,144 个轮廓中，公开建筑高度 29，地图高度 16，公开资料层数换算 25，地图楼层换算 579，遥感辅助估计 184，体量估算 311。通用模型 868，专项构件或同类建筑系列 233，无线谷示意模型 29，地图多分部建筑 11，另有 3 个并入相邻楼体。以当版 buildings.csv 为准。
- 573 处入口根据临近步道、墙长及前方空地推算，网页用「示意入口」标记。其他入口也有艺术化简化，门并不都能进入。可游览室内集中在礼堂、泳馆、球馆、部分餐厅、中庭、门廊、架空层和展厅等处。
- 路名和候车站名从 OSM 提取。补回了在首轮小建筑分类中丢失的部分雨棚与候车亭属性。对 46 个新加坡站点与邻近有顶结构进行匹配，在模型中增加独立柱、顶板、座椅和双面站牌。路牌选择路灯杆安装，位置、颜色和字体为设计示意，不能用作真实公交路线表。
- 1,108 个基于 OSM 的轮廓来自 1,104 个不同 OSM 对象。另有 7 个手工补画轮廓。西电 23 号公寓两座楼、未来楼和测试分析中心参考图纸与影像配准，训练馆南侧浅色屋顶用途未核实。东大游泳馆参考航拍和图纸，工科综合科研大楼参考设计。表中 3 条「设计或施工阶段示意」记录不代表已经按图建成。

## 校园和建筑参照

更多逐栋链接、模型编号和资料备注见 [建筑参考资料](data/建筑参考资料.md) 和 [建筑表](data/buildings.csv)。资料链接用于追溯位置、层数、造型或设计概念。对于没有街景或图纸的侧面、后立面、细部、钟面、牌匾和内饰，保留比例和识别特征，细节为示意。

- **西安电子科技大学**　[校园地图入口](https://xyzh.xidian.edu.cn/info/1236/8719.htm)、[南校区地图](https://map.xidian.cc/htmls/south_3d.html)、[校园地理信息系统](https://gis.xidian.edu.cn/)、[基建资料](https://jjh.xidian.edu.cn/info/1108/1014.htm)、[楼宇命名与题字](https://news.xidian.edu.cn/info/2105/94684.htm)、[校园风景](https://www.xidian.edu.cn/xxgk/xydy/xyfj/7.htm)、[学生公寓资料](https://jjc.xidian.edu.cn/info/1039/2581.htm)、[未来楼](https://jjc.xidian.edu.cn/info/1039/2378.htm)、[测试分析中心](https://jjc.xidian.edu.cn/info/1039/2511.htm)。
- **东南大学**　[图书馆](https://lib.seu.edu.cn/list.php?fid=219)、[校友资料](https://seuaa.seu.edu.cn/2023/1228/c51495a477424/page.htm)、[校方信息公开](https://xxgk.seu.edu.cn/2020/1123/c10805a354074/page.htm)、[建筑学院](https://arch.seu.edu.cn/2024/0918/c9122a503245/page.htm)、[周琦工作室游泳馆图文](https://www.gooood.cn/natatorium-of-southeast-university-by-zhou-qi-studio-architects-and-engineers-associates-of-southeast-university.htm)、[基建处](https://jbjsc.seu.edu.cn/18724/list.htm)、[工科综合科研大楼](https://swin.cscec.com/xwzx/xwkx/202408/3812072.html)、[校园景观](https://news.seu.edu.cn/2020/0505/c5541a326841/page.htm)。
- **National University of Singapore**　[校园地图](https://map.nus.edu.sg/)、[李光前博物馆](https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/2024/11/LKCNHM-Special-Report_2021.pdf)、[CREATE](https://www.dpa.com.sg/projects/createnus-utown/)、[SDE4](https://www.archdaily.com/912021/nus-school-of-design-and-environment-serie-architects-plus-multiply-architects-plus-surbana-jurong)、[E7](https://a61.com.sg/projects/nus-e7)、[MD6](https://rmjm.com/portfolio/centre-of-translational-medicine-yong-loo-lin-school-of-medicine/)、[MD1](https://www.ewc.com.sg/project/nus-md1-vivarium-research-facility/)、[COM3](https://www.laudarchitects.com/nus-com3-1)、[Yusof Ishak House](https://www.holcimfoundation.org/news/2025/nus-yusof-ishak-house-project-update)、[BCA Green Mark](https://www1.bca.gov.sg/docs/default-source/docs-corp-buildsg/bca-awards/gm201643b69efccfdd4446bc1ddd54a1a7b3c7.pdf#page=132)。
- **Nanyang Technological University**　[校园艺术](https://www.ntu.edu.sg/life-at-ntu/museum/campus-art-trail)、[ADM 草坡屋顶](https://www.ntu.edu.sg/news/detail/art-blooms-on-iconic-sloping-grass-roof-at-ntu-singapore)、[云南园](https://www.stxla.com/page_media/yunnan-garden-rejuvenation/)、[The Arc](https://kirk.studio/projects/the-arc-ntu)、[南洋礼堂](https://www.ntu.edu.sg/life-at-ntu/recreational-spaces-facilities/nanyang-auditorium)、[The Hive](https://heatherwick.com/project/learning-hub-the-hive/)、[North Spine](https://www.me.com.sg/project/NTU-north-spine)、[图书馆地图](https://www.ntu.edu.sg/media/docs/default-source/ntu-library/lib-map.pdf)、[Gaia](https://singaporearchitect.sg/projects/timber-rhythms-exploring-the-new-gaiantu)、[North Hill](https://web.p-t-group.com/en/project-detail.php?projects_id=263)。

## 引擎与展示

使用 [Three.js r160](https://github.com/mrdoob/three.js/tree/r160) 及其 MIT 许可，© 2010–2023 three.js authors。许可原文见 [Three.js MIT 许可](THREE-LICENSE.txt) 和单页程序内。预览片用程序渲染并由 FFmpeg 编码。地面材质、光照、车辆、人物与动作的出处见[街景素材与许可](STREET-ASSETS.md)。预览图与无声演示片均取自游戏场景。网页只在主动点开资料链接时访问外部网站。

## 扩展街区与新国大大学城

东南大学范围外的江宁无线谷采用 29 个示意建筑记录，建筑表以「校外相邻街区示意」标注。地理数据与主场景使用相同的署名方式。道路连接、层高、门窗、球场主题及室内动线按游戏需要简化。

新国大大学城的场景参考 [NUS 教育资源中心](https://uci.nus.edu.sg/campus-life/campus-services/utown/education-resource-centre/) 和 [NUS 学习空间介绍](https://blog.nus.edu.sg/reslife/2015/04/12/exam-special-seven-great-study-spots-in-nus/)。草坪、自习桌、阅览室等为程序化构建，未嵌入参考网页的照片。
