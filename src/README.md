# Campus Flight 源码

请在本目录执行以下命令。网站打包和 GitHub Pages 发布流程见仓库根目录的[开发指南](../BUILD.md)。

1. 进入仓库的 `src` 目录或解压完整离线包中的 `CampusFlight-source.zip`，打开 `web/index.html` 可以调试。用 Python 3.12 在解压目录执行 `python pack.py`，生成 `release/CampusFlight.html`。仅打包网页使用标准库，不用 npm 或网络。
2. `web/xdu.js`、`web/seu.js`、`web/nus.js`、`web/ntu.js` 及 `web/lanes.js` 已包含处理结果。修改 `routes.js` 和 `flybys.js` 可编辑视点和低空航线。通用楼体与屋顶从 `world.js`、`detail.js`、`frontage.js` 等生成，专项建筑按文件分开。
3. 模型再导出与验证需要 Chromium、Playwright、Pillow 和 Shapely。安装依赖后执行 `python reproduce.py --export`，会重新导出场景清单、表格、GLB 和预览图。使用环境变量 `CAMPUS_CHROME` 指定浏览器，或安装 Playwright Chromium。检查图形加速和磁盘空间。
4. 若需复现短片，先在仓库根目录执行 `python site_build.py --player-only`，再进入 `src` 运行 `python reel.py` 和 `python reel.py --join`。需要 imageio-ffmpeg、Playwright、浏览器和系统中文字体。17 段实机场景保存在本地工作目录，合并成约 57 秒的无声视频。影片不参与网页运行。
5. 游戏与物理测试见下文。原有场景的测试为 `python checks.py` 和 `python reproduce.py --test`。用 `npm install --no-save gltf-validator` 安装校验器后可运行 `node validate/check.cjs xdu seu nus ntu`。选装 `npm install --no-save three@0.160.1 gltf-validator` 后，`python glb_check.py` 可再次载入静态模型并核对编号。执行 `python report.py`、`python guide.py` 和 `python pack.py --zip` 生成说明、导览和源码归档。
6. 上游数据脚本保留了分阶段采样、匹配和修改逻辑。原始区域地图包、参考照片、论文和完整卫星栅格不在压缩包中。部分预处理需要单独获取原始资料、执行人工配准并安装 rasterio、requests、scipy、osmium、networkx、pyshp 等依赖。不要在唯一的工程副本上直接运行 `build.py`，它会重建早期底图并替换后续精修成果。

## 街景与驾驶

- `web/drive-model.js` 以固定时间步计算车身与轮胎运动。`drive-roads.js` 和 `drive-nav.js` 处理车道及路线。`road-fleet.js` 与 `crossings.js` 处理近处车流和斑马线。
- `street-life.js` 和 `conversations.js` 管理角色与对话。`portrait-pair.js` 管理合影。资源与许可见[街景说明](STREET-ASSETS.md)。
- 先执行 `python pack.py`，再执行 `python game_test.py`、`python encounters_test.py`。测试使用全新的浏览器上下文，离线检查游戏操作及行人避让。
- 可选的 `python shuttle_test.py` 按真实时间完成四段顺风车行程，交替使用跟车与驾驶位。每次预留约十分钟，开启浏览器图形加速。默认使用标准档，附加 `--quality 0` 测流畅档，`--quality 2` 测精细档。数据分别写入 `qa/shuttle.json`、`qa/shuttle-smooth.json` 和 `qa/shuttle-detail.json`，同档历史结果会被替换。测试统计巡航段，排除上车和对话时间。
- 安装 Node.js 后可直接运行 `node steer_test.cjs`、`node drive_motion.cjs`、`node gaze_test.cjs`、`node hoops_test.cjs`，不需要安装 npm 包。
- 出发页的模板位于 `portal/`。命令 `python portal/shoot.py` 重新渲染 108 张选车预览图到 `qa/garage/`。检查后可同步到 `../docs/gallery/garage/`，再从仓库根目录更新网站。
