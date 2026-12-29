# 开发与验证

## 运行和修改网页

在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1 --directory docs`，用 Chrome 或 Edge 打开 [本地网站](http://127.0.0.1:8080/)。`docs/CampusFlight.html` 需要同目录下的 `play/`，请一起部署。离线单文件由下方命令生成，位置为 `src/release/CampusFlight.html`。也可在出发页点击「下载四校离线版」。运行游戏无需地图密钥或独立 GLB。

- `src/web/{xdu,seu,nus,ntu}.js` 保存处理后的四校场景和卫星底图，`lanes.js` 包含道路数据。
- 从 `routes.js`、`flybys.js` 修改地标和航线，从 `world.js`、`detail.js`、`frontage.js` 和各建筑脚本修改外观。季节、导航和声音从 `climate.js`、`ui.js` 和 `sound.js` 进入。
- 出发页来自 `src/portal/home.html`、`home.css` 和 `home.js`。四校地图来自 `src/guide-template.html`、`guide.css` 和 `registry.js`。静态站点提供独立网页和地理文件下载，完整离线导览另有 GLB 下载。
- 驾驶、路人、室内、活动和照片功能的源代码在 `src/web/`。[源码指南](src/README.md)列出了各模块和测试方法。提前处理的游戏素材随 `street-assets.js` 一起打包，运行时无需请求外网。

在仓库根目录使用 Python 3.12。只构建三维网页和离线游戏可用标准库完成。重建游戏和站点统一使用仓库根目录的 site_build.py。src/pack.py 仅供历史导出流程使用。

```sh
python site_build.py --player-only
```

同步网页、导览和署名文章需要 Python-Markdown，导览会读取 `docs/data` 已导出的索引。当前仓库包含生成的静态文件，GitHub Pages 可直接使用 `/docs`。

```sh
python -m pip install Markdown==3.6
python site_build.py
```

## 更新衣橱、建筑和实机短片

- `src/web/kent-catalogue.js` 记录 NUS 漫游地图和游戏内搜索共享的片区、主题和位置。编辑 `scenic-start.js` 后同步更新目录及 `search.js` 的别名。`src/kent_directory.py` 在构建时检查位置、分组和预览图，使用现有地图生成 `docs/kent.html`。
- `src/portal/walkthrough.html` 和 `portraits.html` 分别引用 `docs/gallery/heritage/` 和 `docs/gallery/portraits/` 中的游戏渲染。前后两张图应使用同一机位，保持现有锚点可用。
- `district.html` 在 `src/portal/`，其 20 组游戏前后对照图位于 `docs/gallery/district/`。在同一校区、季节、画质和机位拍摄，图片按 16:9 裁切。将新地标追加到现有列表末尾，确保原链接的序号保持稳定，再同步 `data/index.json` 和 `data/stops.geojson`。
- 中国校区重点模块为 `jiuqu.js`、`wenzheng.js`、`axis.js` 和 `east-stone.js`。新加坡校区的 `sg-ground.js` 在 `dressCampus` 后执行，建筑模块包含 `hive.js`、`gaia.js`、`adm.js`、`park.js` 和大学城模块。两个校区组共用室内寻路、接触面与渲染器。
- `guest-cast.js` 存储四套外形调整。`guest-skin.js` 提供由项目方所给图像生成的面部纹理。原始照片未收录。原有的角色及服装序号保持不变。运动服共用一套按体型裁剪的网格，在着色器中选择配色、图案和版型。
- `src/light_pages.py` 从打包脚本收集全部资源。单个文件可能含多个 `CFAssets` 赋值，缺失声明或同名重复会让构建报错。乐器、动作片段和伴奏随本站资源交付，用户手动点按后才播放伴奏。


- `src/web/eng4-block.js` 建立 E4 周边与折板立面，`eng4-house.js` 按楼层创建支撑面与楼梯，`eng4-lift.js` 负责电梯与入口，`eng4-office.js` 负责办公室陈设和互动。`scenic-start.js` 提供 `engsign`、`e4`、`e40706`、`office` 等漫步起点。
- `social-motion.js` 在对话镜头中处理短句的头部转向、回应和口型过渡。独立对照页 `src/portal/expressions.html` 使用 `docs/gallery/expressions/` 中的二十四张 4 × 3 画面图集，时间点以页面中的 `times` 为准。
- `lookbook.js` 和 `studio-light.js` 使用与游戏相同的角色。服装顺序和配色保存于 `atelier.js` 和 `persona.js`。修改后保留已有的查询参数和本地存储编号，同时更新 `src/portal/extra.js` 和 `extra.html`。衣橱记录在[人物设计](docs/art-direction.md)。
- 先在仓库根目录生成离线游戏。安装下节的测试依赖后，在 `src` 中运行 `python lookbook_previews.py`。该脚本在离线浏览器中渲染 384 张 WebP，每张含四套造型。可加 `--players ye kai --tints 0 3 --out qa/looks` 先抽查。发布前核对 `docs/gallery/wardrobe` 全部缩略图。
- 实机短片使用 `imageio-ffmpeg`。在 `src` 运行 `python reel.py --preview` 检查分镜，`python reel.py` 采集各段，再运行 `python reel.py --join`。可用 `--shots hello,run` 重拍指定分镜。将核对后的无声短片从 `src/release/CampusFlight.mp4` 复制至 `docs/CampusFlight.mp4`。

## 测试

建议在虚拟环境中安装依赖。用环境变量 `CAMPUS_CHROME` 指向已安装的 Chrome 可执行文件，也可安装 Playwright Chromium。Chromium 需要 WebGL 2，视频测试需要 H.264 支持，建议使用 Chrome。

```sh
python -m pip install playwright Pillow shapely
python -m playwright install chromium
python smoke_test.py
```

脚本在本机临时端口托管 `docs`。它检查出发页的 144 张车型天气预览、四校驾驶与地图入口、顺风车、卫星图、航线和地标数、预览片播放、资料链接，以及手机和桌面排版。结束时关闭浏览器和服务。离线版的测试结果见[验证记录](docs/验证报告.md)。

## 检查三校漫步

`src/portal/walks.html` 直接链接到 27 个可玩的步行起点。六张预览是游戏渲染，位于 `docs/gallery/three/`。来源和还原范围见[三校漫步](references/three-campuses.md)。各校共用起点逻辑，NUS 的八个起点同时列入肯特岗地图。修改目录时也要更新 `src/web/search.js` 的 `photoWalks`，再测试键盘和触屏跳转。

```sh
python src/test_walks.py
python src/test_smooth.py --quality 0 --size 1320x763 --turns --seconds 12.5 xstudent xmeals yihroad ysthall arccourt lwnhall
python src/test_kent_print.py
python src/test_recovery.py
```

第一项检查四组分享参数、同校切换菜单、27 个起点、4 段从分享位置直走的路线和 16 条场馆步行路线。每段仅在起点设置位置，之后按 40 Hz 步进游戏的移动和碰撞逻辑，沿路检查台阶高度、菜单、座位和起身。它不测量帧率。加 `--source` 可直接加载开发网页。第二项按实际时间计量，可以把地点替换成链接的 `walk` 值。

第三项检查 NUS 室内的 97 张标牌图集和 186 张地面阴影贴图。在支持后台绘制的 Chromium 中，测试还会禁用 Worker 再加载一次，逐张比对原始像素的 SHA-256。加 `--webkit` 可检查 WebKit 的绘制路径。在缺少 OffscreenCanvas 的环境里只验证本地绘制。

第四项使用 Chromium 的 `WEBGL_lose_context` 扩展，检查在加载新国大和游玩另外两校期间重置图形设备后的恢复过程。它会连续切换博物馆路线，检查地面箭头是否复用材质，调出南洋理工的倒车画面，再从竹园餐厅切换到活动中心湖畔。

[分路段测试记录](references/three-frame-times.md)列出了每次启动、步行与转向的采样条件。上面的 `--turns` 命令从新页面开始，不含记录中人为设置的等待时间。复测尤索夫伊沙楼首次转向的三个样本，可以运行下面的命令。

```sh
python src/test_smooth.py --quality auto --size 1440x900 --scale 2 --seconds 5.5 yihroad yihroad yihroad
```

## 复测帧率和街景

先执行 `python site_build.py`。使用与 `src/test_museum.py` 相同的 Playwright 和浏览器配置，从仓库根目录执行下面的命令。两次运行保持窗口、供电、浏览器、图形加速和后台负载一致。输出记录浏览器报告的渲染器、初始加载时间、实际画布宽度、平均 FPS、帧间隔分位数及超过 100 毫秒的帧数。

```sh
python src/test_smooth.py --quality auto --scale 2 --seconds 6 seu nus ntu xdu clb
python src/test_smooth.py --quality 0 --scale 2 --seconds 6 seu nus ntu xdu clb
python src/test_smooth.py --street --quality 0 --scale 2 --seconds 6
```

`--street` 遍历七个第一人称街景。也可以单独测试 `lake`、`qiuzhen`、`houde`、`clb`、`eng`、`nanyang`、`circle`。默认使用 Chromium 系列浏览器，设置 `CAMPUS_CHROME` 可指定浏览器路径。已安装 Playwright 的 WebKit 运行时可加 `--browser webkit` 做兼容性检查。

要复测刚进街道的转身和倒车，使用 `--turns`。游戏就绪后等两次动画帧回调，随后立即采样。步行路线先跑动、左转，接着前进、后退和右转。驾车路线先加速，约 8 秒后转向、刹车和倒车，约 14 秒后再前进。输出的 `rearFrames` 是倒车小窗开启时的帧数，步行为零。需要专门测首次编译时，分开执行每个地点，关闭占用显卡的其他程序。浏览器或驱动已有的缓存也会影响结果。

```sh
python src/test_smooth.py --size 1320x763 --turns --quality 0 --seconds 12.6 clb ntu juyuan
python src/test_smooth.py --size 1320x763 --turns --quality 0 --seconds 15.8 seu
```

以下参数近似复测四校的短路线。启动和加载时间单独记录。加上 `--settle` 后，车辆先加速 0.9 秒，步行先在原地等待约一个测试周期再向前 0.4 秒。采样开始后驾驶会加速再刹车，步行会跑动并向左转。原测试还在同一个进程内记录了其他视角的绘制调用，机器负载和动画时序会影响结果。

```sh
python src/test_smooth.py --size 1320x763 --settle --quality 0 --seconds 5.4 seu nus
python src/test_smooth.py --size 1320x763 --settle --quality 0 --seconds 5.5 ntu xdu
python src/test_smooth.py --size 1320x763 --settle --quality 0 --seconds 6.9 juyuan
```

`--source` 直接打开开发版。默认测试打包后的离线游戏。浏览器动画帧回调间隔包含主线程和显示调度的等待。倍率 2 只模拟像素密度，无法复现另一台电脑的 GPU 驱动和散热。帧率对比要同时看引擎渲染尺寸和卡顿长帧。测试报告只输出到命令行。

- `src/web/frame-pace.js` 管理 WebGL 2 启动、画质、动态分辨率和可选性能显示。URL 支持 `q=auto`、`q=0`、`q=1`、`q=2` 和 `meter=1`。没有显式参数时读取浏览器偏好。
- `src/web/street-visibility.js` 和 `street-index.js` 处理可见范围、距离细节和几何缓冲。`surface-stream.js`、`warm-view.js` 处理渲染程序的准备和复用。
- `src/web/curbside.js`、`nanyang-corner.js`、`campus-shuttle.js` 与 `verge-shade.js` 负责街道、校车和路边植被。`src/web/scenic-start.js` 与 `src/portal/extra.js` 共同维护步行入口。
- `src/portal/streets.html` 的场景名与 `docs/gallery/streets/` 中的 WebP 文件对应。更新对比图时在前后版本使用相同的第一人称相机和视场，导出为 896 × 525。原始参考照片不进入构建。
- 车展页的脚本在构建时按依赖顺序打包为压缩的 JSON 数组。衣橱美术页和游戏共用 `docs/play/look-study.*.webp`。源文件变动后应运行完整构建并核对 `docs/play/files.json`，避免手动挪动带摘要的文件。

## 发布到 GitHub Pages

1. 先在本机检查 `docs/index.html` 和 `docs/atlas.html`，确认键鼠、地图和短片工作正常。请保留 `docs/.nojekyll`、署名、数据文件和第三方许可。只上传本仓库，不包含额外的模型压缩包、浏览器资料或个人存档。
2. 建议通过 Git 或 GitHub Desktop 提交整个目录。项目的图片和源文件较多，[GitHub 网页上传](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)每批最多 100 个文件，单文件上限为 25 MiB。大型 GLB 可作为单独的发行附件管理。
3. 如在个人账号新建一个空仓库，以下命令在包含本文件的项目根目录执行。将 `YOUR-NAME` 和仓库名替换为自己的信息。已有仓库请采用现有 Git 工作流，先核对差异。

```sh
git init -b main
git add .
git status --short
git commit -m "Publish the four-campus explorer"
git remote add origin https://github.com/YOUR-NAME/campus-flight.git
git push -u origin main
```

4. 参考 [GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)，在仓库的 **Settings → Pages** 里选择 **Deploy from a branch**，指定 **main**、**/docs** 后保存。部署完成后从 Pages 提供的地址访问，确认能进入东大和另外三个校区。
5. 如需允许他人复用自己创作的代码，请单独确定适用的许可及范围。[NOTICE](NOTICE.md)、[地图来源](docs/SOURCES.md)与[游戏素材](docs/STREET-ASSETS.md)说明第三方内容及数据库的条件。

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

## 李光前自然历史博物馆

在根目录运行 `python site_build.py` 后，使用 `python src/test_museum.py` 检查离线版。测试在新的浏览器上下文中启动，走完四组往返路线，并用触控和键盘检查观察手册、集章明信片与灯光。

- `src/web/history-gallery.js` 使用自然历史馆外立面相同的局部坐标系。旋梯与长楼梯的可行走表面和寻路点分别在该模块与 `museum-walk.js` 中维护。
- `sauropods.js`、`sperm-whale.js` 与 `case-life.js` 共用曲线骨架生成器。展品在玩家接近展厅时生成，标本图版共用纹理。光影由 `fossil-light.js` 和展厅材质处理。
- 修改 `scenic-start.js` 的起点时，同步检查 `kent-catalogue.js`、`search.js` 与 `src/portal/museum.html` 的链接。八张导览图位于 `docs/gallery/kent/lk*.webp`，均为游戏截图。
- [馆藏和照片出处](docs/SOURCES.md) · [实机验证记录](docs/验证报告.md)

## 九龙湖导览

三页入口位于 `src/portal/jiulong*.html`。在仓库根目录运行 `python site_build.py` 会同步游戏、首页、导览、图鉴和文章。图像位于 `docs/gallery/jiulong/`。同机位对照和北门晚高峰示意保留原始 1440 × 810 像素。图鉴的地标、航线和光照小图使用原尺寸 AVIF，八张全景海报保留 JPEG。离线游戏不依赖导览图像。

[原始交付变更清单](references/jiulonghu/CHANGES.tsv) · [验收记录](references/jiulonghu/CHECKS.md) · [坐标复核与复算步骤](references/jiulonghu/ALIGNMENT.md)
