# 云游校园 · Campus Flight

**[在线游览四校](https://passiondong.github.io/campus-flight/)** · [下载完整离线包](https://github.com/passiondong/campus-flight/releases/latest/download/CampusFlight-Offline.zip)（268 MB，含四校 GLB 模型和 1080p 视频） · [版本说明与校验值](https://github.com/passiondong/campus-flight/releases/latest)

从西安的钟塔飞到新加坡的热带山坡。用浏览器探索四座三维校园，在夏天和冬天之间切换，也可以降到地面，沿步道寻找下一栋楼。

**Explore four campuses in China and Singapore in a browser.** Fly, walk, follow a route or inspect the satellite map. The standalone HTML works offline with WebGL 2.

| 西安电子科技大学 · 南校区 | 东南大学 · 九龙湖校区 |
|:---:|:---:|
| ![西电钟塔](docs/preview/xdu-summer.jpg) | ![东大冬景](docs/preview/seu-winter.jpg) |
| **XDU** · 115 个轮廓 · 21 处地标 · 5 条航线 | **SEU** · 202 个轮廓 · 23 处地标 · 7 条航线 |
| **新加坡国立大学 · 肯特岗校区** | **南洋理工大学 · 云南园校区** |
| ![NUS 大学城](docs/preview/nus-summer.jpg) | ![NTU The Hive](docs/preview/ntu-summer.jpg) |
| **NUS** · 445 个轮廓 · 18 处地标 · 7 条航线 | **NTU** · 353 个轮廓 · 18 处地标 · 8 条航线 |

场景截图使用 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的地图数据、Mapzen Terrain Tiles 和 ESA WorldCover。Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026). [完整署名和处理说明](docs/SOURCES.md)

## 第一次游览

1. 下载并解压仓库，在 Chrome 或 Edge 打开 `docs/index.html`。选校区和季节，点「自由飞行」或任选一条低空航线。只带走一个文件时，保存 `docs/CampusFlight.html` 即可。GitHub 文件浏览页展示的是源码。
2. 鼠标拖动环视，**WASD** 移动，**E / Q** 升降，**Shift** 加速。**G** 落地或起飞，**R** 回全景，**H** 查看帮助。
3. **M** 展开地图，点「卫星」比较底图和建筑，或自己规划航线。**F** 可搜索楼名和编号。试试输入 `The Hive`，再按 **O** 绕楼一周。**P** 保存截图。

中国两校的冬季会落雪，新加坡冬季默认是雨季，可在设置里打开想象中的飘雪。卡顿时选择「流畅」，关闭车流和人群。播放环境声需要手动开启。

[游览手册](docs/README.md) · [80 秒实机预览](docs/CampusFlight.mp4) · [开发与测试](BUILD.md) · [离线版验证记录](docs/验证报告.md)

## 场景与数据

| 要做的事 | 从哪里开始 |
|---|---|
| 调整建筑、天气或视角 | 用 `src/web/index.html` 调试，从 [前端源文件](src/web/) 修改，再运行 `python site_build.py --player-only` |
| 对照建筑与模型 | [建筑表](docs/data/buildings.csv) 的 `scene_id` 能对应到 GLB 节点和搜索框。[建筑参考](docs/data/建筑参考资料.md) 记录逐栋依据 |
| 在 GIS 中查看 | [校界](docs/data/boundary.geojson)、[地标](docs/data/stops.geojson) 及 [四校轮廓](docs/data/) 使用近似 WGS84 经纬度。各校局部原点和比例见 [index.json](docs/data/index.json) |
| 导出可编辑静态模型 | 按 [开发指南](BUILD.md) 重新生成四个夏季 GLB，用 Blender 导入。网页可独立运行，无需加载 GLB |

共 1,115 个校内或与校界相交的建筑轮廓，含顶棚、附属结构与分片，其中 3 个并入相邻楼体。80 处地标、27 条预设低空航线。楼高、外观和入口有估算成分，地形经过平滑。项目为独立的虚拟游览作品，与四校无官方隶属关系。请勿用作测绘、工程或现实通行指引。

## 署名与复用

地图及从 OpenStreetMap 派生的数据库遵循 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。Three.js 采用 [MIT 许可](docs/THREE-LICENSE.txt)。其余数据各有来源与条件，详见 [NOTICE](NOTICE.md) 和 [数据来源](docs/SOURCES.md)。
