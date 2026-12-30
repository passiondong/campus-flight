# 街景素材、场馆依据与改动

这个项目使用开源的 [Three.js r160](https://github.com/mrdoob/three.js/tree/r160)。画面由浏览器实时绘制。所有任务和对白均为游戏创作。角色造型、车漆、车牌、商铺菜单和场馆内的名字仅用于游戏。五校地理范围与地图数据库见 [地理数据来源](SOURCES.md)。

## 五校新场景和动物

[五校漫步](walks.html)共有 115 个出发位置，[街景对照](streets.html)提供 22 组同机位游戏截图。[五校实景笔记](https://github.com/passiondong/campus-flight/blob/main/references/five-campuses.md)列出新增十五组的参照照片和可玩入口。照片用来观察比例、光线和材料。地形与建筑数据详见[地理来源](SOURCES.md)。

- 西工大启翔湖的黑天鹅参考[西工大新闻网](https://news.nwpu.edu.cn/info/1002/82948.htm)和[黑天鹅外形](https://www.birdfact.com/birds/black-swan)。颈部由多段连接，低头取食时喙部接近水面。
- 东大九曲桥旁的水鸟参考[校园野鸭记述](https://www.fx361.com/page/2020/0412/25429980.shtml)。西电钟塔广场的灰喜鹊参考[校园救助报道](https://finance.sina.com.cn/roll/2025-07-21/doc-infhfvxi3139570.shtml)。
- 新国大草坪的爪哇八哥参考[自然史记录](https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2022/07/NIS-2022-0075.pdf)和[Birds of Singapore](https://singaporebirds.com/species/javan-myna)。南洋湖的水獭参考[南洋理工校园摄影](https://www.ntu.edu.sg/hey/search-stories/detail/otters--owls-and-campus-cats--one-student-s-heartwarming-shots-of-ntu-wildlife)。
- 动物的数量、具体地点、水中路线、受惊起飞和互动距离根据游戏需要编排，不能据此判断现实分布。模型、动画和水面尾迹由程序生成。

## 早期四校街景的实景参照

[街景对照](streets.html)中的图片来自本项目更新前后、相同视场和机位的第一人称渲染。图中行人和车流会移动。街景参考只用于核对可见特征，未将网页照片、全景瓦片或第三方 3D 模型嵌入游戏。道路空间以项目地图为基础，颜色、路面文字、绿植密度、校车站位和班次都有艺术处理。

- **东南大学**　参考[校方的校园建设图文](https://zwc.seu.edu.cn/2018/1022/c60881a243520/pagem.htm)调整九龙湖红色慢行道、林荫、路缘、绿篱和灯具。
- **西安电子科技大学**　[校方发布的校园道路图文](https://m.thepaper.cn/newsDetail_forward_32872796)用于核对原外环北路、内环北路与厚德路、求真路的对应关系及街道特征。[校园建筑照片](https://talent.sciencenet.cn/index.php?s=Info%2Findex%2Fid%2F22300)辅助观察教学楼外观。单车位和绿篱按游戏道路净空布置。
- **NUS**　[中央图书馆、中央广场与 IT 站的历史记录](https://theisbman.home.blog/2018/12/07/isb1101-the-central-forum-clb-and-it/)包含历史街景和站点照片。[D1 校车照片](https://landtransportguru.net/nus-isb-d1/)用于观察车身色带、车窗、车门和线路牌。游戏中的进站、停靠和离站为短环线演示。工程区以本地路网和新加坡过街设施的视觉特征补足标线。
- **NTU**　[南洋大道路侧记录，第 9–10 页](https://cdn5.f-cdn.com/files/download/241506020/work-29.pdf#page=9)收录了 2024 年 7 月 Google Street View 画面。路名牌、低矮红篱、护栏、灯杆、分岔口标线和减速提示均据此重新建模。[校园绿化介绍](https://www.ntu.edu.sg/alumni/alumni-stories-news/detail/the-call-of-nature)及[蓝线校车照片](https://landtransportguru.net/ntu-campus-loop-blue/)补充植被和车辆外观。

新加坡地点另附[Google Maps 街景链接](https://developers.google.com/maps/documentation/urls/get-started)，点击后才会打开外部网站。地图服务按位置选择附近可用的全景，拍摄日期、朝向和覆盖范围可能变化。游戏内路线适合探索，不适合现实导航。

## 角色与衣橱

- 新增的复古球衫、都市针织、机能工装和水洗丹宁使用 MakeHuman 系统服装网格 `male_casualsuit04`、`male_casualsuit03`、`male_casualsuit02` 和 `male_casualsuit05`。原作者 Data Collection AB、Joel Palmius、Jonas Hauquier。四份资产于 2020 年 9 月以 CC0 发布。本项目重新适配到十二个角色，制作了版型变化、布料图案、配色、配饰和动作。
- 八位原创主角均为虚构成年人。通过内置 ImageGen 生成八张原创面部研究图，在离线制作中对齐三维网格，混合皮肤、眼睑和眉毛细节。另有四位按提供的参考图调整造型的成年角色，使用按网格展开的照片衍生面部纹理，程序重建头部、衣物与发型。原图不随项目分发。角色卡片和十六套搭配的预览由游戏模型渲染。服装参考与制作说明见[人物设计](art-direction.md)。
- 坦克 X7 的车体、炮塔、履带和悬挂外观由本项目的 `tracked.js` 生成，造型及性能为游戏设计。

## 乐器、表演和动作

- 乐器的四个原始 GLB 由 [vinish.dev](https://vinish.dev/free-3d-models/musical-instruments) 提供，分别为 Acoustic Guitar、Electric Guitar、Guitar Amp 和 Microphone on Stand，许可为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目转换顶点、量化数据、合并纹理图集、重建索引，按游戏人物的握把和按弦位置调整比例、挂点与朝向。处理后的资源在 `stage-pack.js` 中，`stage-kit.js` 负责加载。此处署名仅用于标明出处。
- 《下课以后》的伴奏由 OpenAI Sound 为本项目生成。成品截取 24 秒循环，做了交叉淡化、响度调整和单声道压缩，数据随游戏附在 `courtyard-song.js` 中。伴奏为器乐，唱词由本项目创作并按节拍显示。游戏没有录制或克隆真人歌声。该音频与乐器模型分别管理。
- 近处慢跑者和并肩行走者使用 [three-procedural-locomotion v0.12.0](https://github.com/PabloMesquida/three-procedural-locomotion/tree/v0.12.0) 中的步态控制器，作者 Pablo Mesquida。基于提交 `55513e46e0998af456953eefc95942ba53b1b90c` 构建，沿用项目的 Three.js r160。版权声明与 MIT 全文保存在 `locomotion-core.js`。游戏将控制器驱动的骨架旋转映射回各人的现有骨架，导航和碰撞由校园控制器处理。
- 步行、慢跑、快跑、同伴对话与热身的方向采样来自 [CMU Motion Capture Database](https://mocap.cs.cmu.edu/)，经 Bruce Hahne 转换的 [BVH 文件镜像](https://github.com/una-dinosauria/cmu-mocap/tree/09a07f54f3bbb58797325f009282d0b2048a2871)。使用 `02_01`、`07_01`、`35_16`、`02_03`、`35_17`、`09_01`、`18_09`、`19_09`、`77_21`、`114_12`。用 Three.js BVHLoader 读取，提取肢体方向和躯干转角，按周期重采样后压缩到 `capture-data.js`。游戏按当前身材解算手腕、肘部和落脚，不附原始 BVH。

> The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

## 引擎与运行资源

- [Three.js MIT 许可](THREE-LICENSE.txt) 覆盖引擎及相关加载器。附带的 glTF、RGBE 等组件已改写为可直接加载的本地脚本。[Meshoptimizer](https://github.com/zeux/meshoptimizer) 解码器的 [MIT 许可](MESHOPT-LICENSE.txt) 随程序提供。独立网页内保留了两份许可文字。
- 数据放在源码的 `web/street-assets.js` 中，使用 Base64 内嵌浏览器运行版本。`web/street-vendor.js` 包含加载器和解码器。在线版按内容摘要加载本站资源，离线版把同一批资源内嵌在 HTML 中。下列链接用于追溯来源，不参与游戏加载。
- 以下素材作者以 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 提供对应资源。引擎、地图、学校公开资料、程序代码和新制作的游戏内容各有独立来源，不能由素材的 CC0 推断整个项目的许可。

## 车与人

- Tevy 的 [Family Sedan](https://tevy.dev/models/family-sedan)、[Supercar](https://tevy.dev/models/supercar)、[SUV](https://tevy.dev/models/suv)、[Hatchback](https://tevy.dev/models/hatchback)、[Estate Car](https://tevy.dev/models/estate-car) 和 [Casual Walker](https://tevy.dev/models/casual-walker)。使用 v1 模型，处理纹理与材质，接入程序控制的车轮、悬架、车门、灯光、牌照、转向与车内仪表。前三种车型可供驾驶。
- [MakeHuman 社区系统资产](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) 和 [MPFB 资产许可](https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.ASSETS.md)。基于系统网格、形变、眼眉、发型、衣鞋、纹理和权重数据，处理了头部、衣物和角色适配。网页使用为游戏整理的着装角色与局部几何。算法代码和图形资源的许可分开处理。
- [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) 的 Standard 动作。导入后为游戏骨架重新映射与重采样，和程序控制的步态、乘车姿势、骑行、挥手、表情、运动及用餐动作混合。`motions.bin` 保存动作采样，`speech.bin` 保存面部形变数据。对话通过文字呈现。

## 光照、地面与植物

[Poly Haven 资产许可](https://polyhaven.com/license)。下列资源经过裁剪、颜色转换、缩放、通道提取、法线处理、压缩或图集整理。HDR 反射和天空图用于光照，画面并非校园实拍。

- [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)、[Evening Road](https://polyhaven.com/a/evening_road_01_puresky)、[Kloofendal Overcast](https://polyhaven.com/a/kloofendal_overcast_puresky)、[Park Parking](https://polyhaven.com/a/park_parking)。
- [Asphalt 04](https://polyhaven.com/a/asphalt_04)、[Asphalt 02](https://polyhaven.com/a/asphalt_02)、[Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02)、[Concrete Tiles 02](https://polyhaven.com/a/concrete_tiles_02)、[Brick Pavement 03](https://polyhaven.com/a/brick_pavement_03)、[Snow 02](https://polyhaven.com/a/snow_02)。
- [Leafy Grass](https://polyhaven.com/a/leafy_grass)、[Bark Platanus](https://polyhaven.com/a/bark_platanus)、[Fir Tree 01](https://polyhaven.com/a/fir_tree_01)、[Island Tree 01](https://polyhaven.com/a/island_tree_01)、[Jacaranda Tree](https://polyhaven.com/a/jacaranda_tree)。
- [Terrazzo Tiles](https://polyhaven.com/a/terrazzo_tiles)、[White Plaster 02](https://polyhaven.com/a/white_plaster_02)、[Wood Table 001](https://polyhaven.com/a/wood_table_001)。

## 东南大学九龙湖校区

建筑由游戏中的程序几何生成。学校和设计单位的公开介绍用于核对位置、体量和少数特征。没有把学校照片或第三方图纸放进场景。入口、可通行区域、房间划分、家具与动线为近似设计，不提供现实通行指引。

| 场馆 | 参照 | 游戏中的取舍 |
|---|---|---|
| 李文正图书馆 | [图书馆介绍](https://lib.seu.edu.cn/do/list.php?fid=626) 与 [读者指南](https://lib.seu.edu.cn/upload_files/article/1_20250909123456.pdf#page=6) | 北门接一层，南门接二层，区分东西两侧。提供借还、座位和对话任务。其余楼层与藏书位置未经逐项还原 |
| 九龙湖游泳馆 | [竣工介绍](https://jbjsc.seu.edu.cn/2023/0412/c44715a445582/page.htm)、[开工资料](https://www.seu.edu.cn/2019/0430/c17406a271243/page.htm) 和 [设计资料](https://www.gooood.cn/natatorium-of-southeast-university-by-zhou-qi-studio-architects-and-engineers-associates-of-southeast-university.htm) | 对公开资料中的池宽差异，模型取竣工介绍的 25 米，池长 50 米。加入分道线、看台、出发台和个人计时 |
| 九龙湖体育馆 | [东大场馆资料](https://xxgk.seu.edu.cn/2014/0530/c10805a68705/page.htm)、[建设资料](https://jbjsc.seu.edu.cn/2017/0406/c18724a202518/page.htm) | 按 2,996 个固定座席和 1,480 个活动座席布置。场地和器材参考 [FIBA 场地规则](https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2024-v10a.pdf#page=6) 及 [器材规格](https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2024-official-basketball-rules-and-basketball-equipment.pdf#page=9)。仅模拟主场和部分通道 |
| 梅园食堂 | [东大餐饮服务介绍](https://zwc.seu.edu.cn/cyfw_61983/list.htm) | 参考公开介绍和建筑轮廓制作两层可游览空间。窗口、餐品、桌号、员工和回收路线为剧情服务 |

出发页的车景和演示片均从本项目的 3D 场景取景。短片为离线分帧渲染、重新构图与剪辑的无声视频，编码为 H.264。画面帧率不能代表任一设备的实时游戏帧率。

## 新增场景

敞篷车、直升机、喷射背囊、球场布置和比赛动作为本项目的程序化内容。人物名称与比赛身份为游戏设定。比赛使用自编的球员姓名与模拟数据。
