# 开发与验证

## 运行和修改网页

使用支持 WebGL 2 的 Chrome 或 Edge 打开 `docs/index.html` 游览，打开 `src/web/index.html` 调试。无需密钥、服务器或 npm。完整 HTML 在 `docs/CampusFlight.html`，不依赖 GLB。地图与季节数据已经存入四个校区脚本。

- `src/web/{xdu,seu,nus,ntu}.js` 保存处理后的四校场景和卫星底图，`lanes.js` 包含道路数据。
- 从 `routes.js`、`flybys.js` 修改地标和航线，从 `world.js`、`detail.js`、`frontage.js` 和各建筑脚本修改外观。季节、导航和声音从 `climate.js`、`ui.js` 和 `sound.js` 进入。
- 导览来自 `src/guide-template.html`、`guide.css` 和 `registry.js`。静态站点提供独立网页和地理文件下载，完整离线导览另有 GLB 下载。

在仓库根目录使用 Python 3.12。只同步三维网页可用标准库完成。

```sh
python site_build.py --player-only
```

同步网页、导览和署名文章需要 Python-Markdown，导览会读取 `docs/data` 已导出的索引。当前仓库包含生成的静态文件，GitHub Pages 可直接使用 `/docs`。

```sh
python -m pip install Markdown==3.6
python site_build.py
```

## 测试

建议在虚拟环境中安装依赖。用环境变量 `CAMPUS_CHROME` 指向已安装的 Chrome 可执行文件，也可安装 Playwright Chromium。Chromium 需要 WebGL 2，视频测试需要 H.264 和 AAC 支持，建议使用 Chrome。

```sh
python -m pip install playwright Pillow shapely
python -m playwright install chromium
python smoke_test.py
```

脚本在本机临时端口托管 `docs`。它依次从导览进入四个冬季场景，检查卫星图、航线和地标数、预览片播放、资料链接，以及手机和桌面宽度下的排版。结束时关闭浏览器和服务。离线版的历史测试结果见 [验证记录](docs/验证报告.md)。

## 重新导出 GLB 和资料

以下步骤在 `src` 目录执行，输出到 `src/release`。需要较多图形和磁盘资源。保留自己的改动和历史测试记录后再运行。

```sh
cd src
python reproduce.py --export
python reproduce.py --test
```

导出使用已精修的场景，生成模型、表格、缩略图和离线导览。重新导出后，把 `src/release/data` 和 `src/release/preview` 的内容同步到仓库根目录的 `docs/data` 和 `docs/preview`，再回根目录运行 `python site_build.py`。调整过地标或建筑后逐项核对数量、引用、署名和截图。影片与历史报告不随脚本自动更新。输出文件、GLB 和原始数据不进入普通 Git 提交。

[更多导出、影片和校验步骤](src/README.md) · [底图与估算方法](docs/SOURCES.md)

仓库只带选定的中间数据与已处理结果。早期 GIS 生成脚本依赖另外获取的区域文件和手工修订。`build.py` 会覆盖精修后的校区数据，如需试验请用独立副本。
