# Campus Flight 源码

本目录是独立的构建目录。请从这里执行 Python 脚本。双击 [web/index.html](web/index.html) 调试四校场景。用 `python pack.py` 生成单文件 `release/CampusFlight.html`。使用 Git 仓库时，更新 Pages 和重新导出模型的步骤见 [开发指南](../BUILD.md)。



1. 进入仓库的 `src` 目录或解压完整离线包中的 `CampusFlight-source.zip`，打开 `web/index.html` 可以调试。用 Python 3.12 在解压目录执行 `python pack.py`，生成 `release/CampusFlight.html`。仅打包网页使用标准库，不用 npm 或网络。
2. `web/xdu.js`、`web/seu.js`、`web/nus.js`、`web/ntu.js` 及 `web/lanes.js` 已包含处理结果。修改 `routes.js` 和 `flybys.js` 可编辑视点和低空航线。通用楼体与屋顶从 `world.js`、`detail.js`、`frontage.js` 等生成，专项建筑按文件分开。
3. 模型再导出与验证需要 Chromium、Playwright、Pillow 和 Shapely。安装依赖后执行 `python reproduce.py --export`，会重新导出场景清单、表格、GLB 和预览图。使用环境变量 `CAMPUS_CHROME` 指定浏览器，或安装 Playwright Chromium。检查图形加速和磁盘空间。
4. 若需复现短片，依次运行 `python cinema.py`、`python score.py`、`python cinema.py --join`。需要 numpy、imageio-ffmpeg 和系统中文字体。影片不参与网页运行。
5. 可选测试为 `python checks.py` 和 `python reproduce.py --test`。用 `npm install --no-save gltf-validator` 安装校验器后可运行 `node validate/check.cjs xdu seu nus ntu`。选装 `npm install --no-save three@0.160.1 gltf-validator` 后，`python glb_check.py` 可再次载入静态模型并核对编号。执行 `python report.py`、`python guide.py` 和 `python pack.py --zip` 生成说明、导览和源码归档。
6. 上游数据脚本保留了分阶段采样、匹配和修改逻辑。原始区域地图包、参考照片、论文和完整卫星栅格不在压缩包中。部分预处理需要单独获取原始资料、执行人工配准并安装 rasterio、requests、scipy、osmium、networkx、pyshp 等依赖。不要在唯一的工程副本上直接运行 `build.py`，它会重建早期底图并替换后续精修成果。

