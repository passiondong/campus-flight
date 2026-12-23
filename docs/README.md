# 云游校园 · Campus Flight

**双击 [CampusFlight.html](CampusFlight.html) 就能飞。** 这是一个独立的离线网页，内含四校地图、模型、程序和字体之外的全部运行资源。建议用开启图形加速的 Chrome 或 Edge。没有服务器、登录或密钥要求。网页可以单独复制。界面使用系统字体。

[图文导览](index.html) 可切换校区和季节，点击航线起飞，也能从相册直达地标。「夏冬与昼夜」的四幅同机位图片可以直接进入对应模式。下方「建筑索引」支持按校区、名称、编号、建模方式和高度等查找，点击记录即可飞到模型所在处。[80 秒实机预览](CampusFlight.mp4) 为网页压缩版，含原创合成配乐。导览、预览图、视频和数据要保持相对路径。

| 校园 | 建筑轮廓 | 地标 | 航线 | 建议第一站 |
|---|---:|---:|---:|---|
| [西安电子科技大学南校区](CampusFlight.html#xdu) | 115 | 21 | 5 | [穿过钟塔连廊](CampusFlight.html?flight=1#xdu) |
| [东南大学九龙湖校区](CampusFlight.html#seu) | 202 | 23 | 7 | [从湖面穿入人文楼](CampusFlight.html?flight=4#seu) |
| [新加坡国立大学肯特岗校区](CampusFlight.html#nus) | 445 | 18 | 7 | [大学文化中心礼堂](CampusFlight.html?flight=3#nus) |
| [南洋理工大学云南园校区](CampusFlight.html#ntu) | 353 | 18 | 8 | [沿艺术学院的草坡起飞](CampusFlight.html?flight=1#ntu) |

校内及与校界相交的建筑多边形合计 1,115 个，含顶棚、附属建筑、多边形分片和并入相邻楼体的记录。各阶段的统计与校核见 [数据来源](SOURCES.md)、[验证报告](验证报告.md) 和 [建筑参考资料](data/建筑参考资料.md)。

## 玩法

| 操作 | 效果 |
|---|---|
| 鼠标拖动、方向键、L | 环顾、转向、锁定鼠标。Esc 释放鼠标或关闭面板 |
| W A S D、E / Q、Shift | 移动、升降、加速。滚轮沿视线推进或拉远 |
| G、R | 落地漫步或重新起飞、重回全景 |
| 点楼或地图、F | 查看建筑、看入口、跨校搜索。可用中英文、路名、公交站、模型编号、OSM 对象编号或校区内十进制度坐标 |
| O | 环绕当前选中的建筑或地标一周，可暂停、调速和接管 |
| T、[、] | 启停自动漫游、上一站、下一站 |
| K、进度条、倍速 | 低空航线暂停或继续、定位和变速。拖动画面或按移动键接管 |
| M | 地图、卫星底图、路线规划。支持拖动和缩放 |
| B、P、Tab、H | 收藏视角、导出无界面 PNG、隐藏界面、查看帮助 |

- **第一人称**　进入设置，选择「跟随视线」。按 L 后移动鼠标，按住 W 沿视线飞行。「实体」会避让大部分墙面和屋顶，「穿越」便于检查模型。地形、栏杆和桌椅等处仍可能发生小范围穿模。
- **触屏和手柄**　左摇杆移动、右侧滑动或右摇杆环视。触屏右侧加减键或手柄左右扳机控制高度。标准手柄 A 切换步行，B 接管，X 漫游或暂停航线，Y 换季。
- **环绕一周**　点选任意建筑、地标或场景内的地图位置，按 O 或点「环绕」。相机会围绕目标转一圈，沿途为邻楼和树梢留出高度。K 暂停，P 保存照片。离场景边缘太近时可把选点往里移。
- **看楼高和路牌**　按 M 后点「楼高」查看分级颜色，点「依据」可按高度数据来源着色。两种模式都能叠加卫星底图，放大后显示米数。再次点亮起的按钮关闭。普通地图放大后能点路名和公交站。用 F 搜索「梧桐大道」或「Nanyang Avenue」，再点「看路牌」进入街景视角。路牌位置、站台外观和交通为模拟。
- **自选航线**　M 展开地图，点「规划航线」，放置 2 至 20 个点，选择高度再起飞。总长上限 8 公里。每校一条最近规划，收藏视角按校区显示。浏览器可能限制本地文件存储，移动网页或清理浏览数据也可能重置收藏。
- **季节和声音**　西安、南京冬季为积雪和落叶效果。新加坡冬季默认为热带雨季，在「冬季天气」里也能选择想象中的飘雪。支持晴昼、日落和夜航。环境声需手动打开，使用浏览器合成风、雨、鸟鸣、水声和脚步，无需麦克风。
- **性能**　卡顿时选流畅、关闭人群和车流、缩小窗口。图形余量充足时可选精细。在高分辨率或部分图形设备上，后期处理会自动简化。手机可用支持 WebGL 的浏览器通过静态网站访问同一份网页，部分手机文件管理器只预览 HTML 文本。

## 文件和复用

- 完整离线包中的 `models/{xdu,seu,nus,ntu}.glb` 是四份自包含 glTF 2.0 夏季静态模型。导入 Blender 时选 glTF 2.0。地形、道路、建筑和植被共用同一个局部原点，单位米，+X 东、+Y 上、−Z 北。四校原点独立。夏冬切换、天气、水面反射、交通、人群、音效、交互和主要视觉效果由网页程序生成。GLB 的树木、材质和灯光表现较简化。
- `data/buildings.csv` 为 UTF-8 BOM 建筑表。对应的四份 GeoJSON、校界 `boundary.geojson`、地标 `stops.geojson` 均为 WGS84 近似经纬度，坐标顺序为经度、纬度。模型参数、中心、高程基准近似量和航线列表见 `data/index.json`。
- `scene_id` 是本版校区代码加序号，可和 GLB 各建筑节点的 `extras.sceneId` 对应。少量并入邻楼的轮廓没有独立节点。局部共享的梁柱、窗框、家具等合并到 `Structures and street furniture`，不能靠隐藏单个楼体节点完整隐藏所有细节。
- `height_m` 为建模高度，`model_base_y_m` 为局部基底，`tower_m` 为单列构架顶高。楼层、入口与地面会随模型简化。屋顶取色是材质色提示，树木、行人和车流为示意。使用 `height_source`、`source_note`、`state`、`entry_approx`、`plan_source` 和 `reference` 核对依据。建筑名称优先保留地图记录，别名和校方资料可能与其有差异。
- 经纬度换算近似式为 `lon=lon0+x/mx` 和 `lat=lat0-z/my`。每校的 `center` 与 `metresPerDegree` 分别保存 `[lon0,lat0]` 和 `[mx,my]`。本项目供虚拟游览，不能作为测绘、工程、无人机飞行、校内通行或应急指引。

## 修改与复现

1. 进入仓库的 `src` 目录或解压完整离线包中的 `CampusFlight-source.zip`，打开 `web/index.html` 可以调试。用 Python 3.12 在解压目录执行 `python pack.py`，生成 `release/CampusFlight.html`。仅打包网页使用标准库，不用 npm 或网络。
2. `web/xdu.js`、`web/seu.js`、`web/nus.js`、`web/ntu.js` 及 `web/lanes.js` 已包含处理结果。修改 `routes.js` 和 `flybys.js` 可编辑视点和低空航线。通用楼体与屋顶从 `world.js`、`detail.js`、`frontage.js` 等生成，专项建筑按文件分开。
3. 模型再导出与验证需要 Chromium、Playwright、Pillow 和 Shapely。安装依赖后执行 `python reproduce.py --export`，会重新导出场景清单、表格、GLB 和预览图。使用环境变量 `CAMPUS_CHROME` 指定浏览器，或安装 Playwright Chromium。检查图形加速和磁盘空间。
4. 若需复现短片，依次运行 `python cinema.py`、`python score.py`、`python cinema.py --join`。需要 numpy、imageio-ffmpeg 和系统中文字体。影片不参与网页运行。
5. 可选测试为 `python checks.py` 和 `python reproduce.py --test`。用 `npm install --no-save gltf-validator` 安装校验器后可运行 `node validate/check.cjs xdu seu nus ntu`。选装 `npm install --no-save three@0.160.1 gltf-validator` 后，`python glb_check.py` 可再次载入静态模型并核对编号。执行 `python report.py`、`python guide.py` 和 `python pack.py --zip` 生成说明、导览和源码归档。
6. 上游数据脚本保留了分阶段采样、匹配和修改逻辑。原始区域地图包、参考照片、论文和完整卫星栅格不在压缩包中。部分预处理需要单独获取原始资料、执行人工配准并安装 rasterio、requests、scipy、osmium、networkx、pyshp 等依赖。不要在唯一的工程副本上直接运行 `build.py`，它会重建早期底图并替换后续精修成果。

## 直达地址

在 HTML 文件名后组合查询参数和校区代号，例 [冬季日落的东南大学](CampusFlight.html?season=winter&light=gold#seu)、[南洋理工的飘雪特效](CampusFlight.html?season=snow#ntu)、[新加坡国立大学的流畅漫游](CampusFlight.html?q=0&tour=1#nus)。可用 `q=0/1/2`、`season=summer/winter/snow`、`light=day/gold/night` 和 `flight=序号`、`stop=序号` 或 `tour=1`。序号从 1 开始。也可以用建筑表的编号直达，如 [梅园食堂](CampusFlight.html?building=seu-0000#seu)。网页完全本地运行，点开外部资料链接另需联网。

