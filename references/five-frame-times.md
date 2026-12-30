# 五校移动测试

[在线游玩](https://passiondong.github.io/campus-flight/) · [选择 115 个起点](https://passiondong.github.io/campus-flight/walks.html) · [建筑和照片说明](five-campuses.md) · [复测环境](../BUILD.md)

2026 年 12 月 30 日

在 Windows 的 Intel UHD Graphics 770 集显上，用无头 Chrome 和 WebGL 2（Direct3D 11）记录了 52 段移动，共 35,015 帧、约 10.6 分钟。设备像素比为 1。使用本机单文件，单独为每所学校打开页面，先在空白页初始化 WebGL，加载和网络用时另计。本次没有在 MacBook Air 或实体手机上测帧率。

「流畅」用 1320 × 763 的窗口，「自动」用 1920 × 1080 的窗口。两档均会按负载调整内部渲染分辨率与远景细节。窗口大小和实际绘图尺寸会有差别。表中每项范围来自该组各段的独立统计。P95 表示约 95% 的帧间隔小于或等于该值，单位为毫秒。

| 测试 | 路段数 | 各段平均 FPS 的范围 | P95 帧间隔范围（毫秒） | 最长一帧（毫秒） | 超过 100 毫秒的帧数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 流畅 · 步行及转身 | 20 | 47.21–59.87 | 18.3–30.8 | 67.0 | 0 |
| 自动 · 步行及转身 | 17 | 42.76–59.12 | 18.9–28.2 | 80.5 | 0 |
| 自动 · 敞篷车 | 5 | 47.80–55.84 | 22.5–31.4 | 69.3 | 0 |
| 自动 · 航拍 | 5 | 55.99–59.99 | 18.7–23.1 | 40.6 | 0 |
| 自动 · 直升机 | 5 | 55.39–57.79 | 20.9–22.2 | 75.8 | 0 |

## 与较早的测试版本对照

同一台电脑上的开发过程采样。流畅档以最初合并的五校版本为参照，自动档以加入新室内起点后的较早版本为参照。各档使用相同的测试地点和输入时序。两个参考版本的单文件 SHA-256 前缀分别是 1fcdd7d5d1bab77b 和 f72ec337bdce1ca4。西工大图书馆南门的起点后移了约 8 米，以便竖屏也能看到完整的馆名。校园内容、天气光照计算和可见细节都发生过调整，结果不能单独归因于某项改动。

| 档位与版本 | 各段平均 FPS 中位数 | 各段 P95 中位数（毫秒） | 最长一帧（毫秒） | 超过 100 毫秒的帧数 |
| --- | ---: | ---: | ---: | ---: |
| 流畅 · 早期测试版 | 56.83 | 23.85 | 83.1 | 0 |
| 流畅 · 本版 | 57.02 | 21.25 | 67.0 | 0 |
| 自动 · 早期测试版 | 51.66 | 26.50 | 253.5 | 20 |
| 自动 · 本版 | 53.90 | 22.80 | 80.5 | 0 |

## 输入和统计

- 步行采用人物跟随视角。每到一个起点等 3 秒及至少 22 次动画帧回调，再等两帧，开始跑步、左转、前进、后退和右转。每轮 12 秒。地点链接只负责进入游戏，自动复测请用各表下方的命令。
- 每次驾驶从敞篷车加速开始。预热约 0.9 秒，采样至 81% 时松开加速并刹车。随后用 1 秒准备航拍，相机朝向学校默认目标，沿横向移动约 200 米并下降。最后从 49 米的设定高度起飞，直升机向前，预热约 1 秒，采样至 64% 时加右转。
- 每段 FPS 为浏览器动画帧回调数除以该段的实际时间。用 performance.now() 记录相邻回调间隔。P95 和 P99 取排序后从零计的对应索引并向下取整。排队、主线程和显示调度的等待会反映在间隔里。重复测试会受设备负载、驱动、着色器缓存与散热影响。
- 全部 52 段完成后都检查 WebGL 错误标志。校内人群调度、短暂停顿、转向路径和预热时长会随设备变化。结果只覆盖列出的路线和夏季日间场景。
- 本版离线游戏的 SHA-256 为 fb99fabd00673ff67b8151d42039035af54763999a00b78a64830c2f6221e619。

## 流畅档 · 20 条步行路线

浏览器视口为 1320 × 763，每段约 12.5 秒。同一所学校内在原页面换起点。下表的宽度为采样开始、第 5 秒与第 10 秒时内部渲染宽度的范围，单位为像素。

| 校园 | 步行起点 | 渲染宽度 | 平均 FPS | P95 帧间隔 | P99 帧间隔 | 最长一帧 | 超过 100 ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 西工大 | [启真湖畔看图书馆](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=qizhen&avatar=1&meter=1&q=0&season=summer&light=day#nwpu) | 1031–1148 | 54.71 | 21.4 | 22.9 | 45.4 | 0 |
| 西工大 | [东门校名石](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=nwpu&avatar=1&meter=1&q=0&season=summer&light=day#nwpu) | 1148 | 59.87 | 18.3 | 19.0 | 19.9 | 0 |
| 西工大 | [运输机展示坪](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=transport&avatar=1&meter=1&q=0&season=summer&light=day#nwpu) | 1148 | 58.17 | 20.2 | 21.7 | 23.5 | 0 |
| 西工大 | [启翔湖北岸望秦岭](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=qinling&avatar=1&meter=1&q=0&season=summer&light=day#nwpu) | 1031–1148 | 58.05 | 21.1 | 28.2 | 33.3 | 0 |
| 东大 | [紫金山实验室 · 镜池](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=wvpool&avatar=1&meter=1&q=0&season=summer&light=day#seu) | 1031–1148 | 56.00 | 22.9 | 25.9 | 31.5 | 0 |
| 东大 | [九龙湖 · 滨水步道](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lakewalk&avatar=1&meter=1&q=0&season=summer&light=day#seu) | 918–1031 | 55.60 | 22.6 | 27.0 | 54.9 | 0 |
| 东大 | [南门 · 景观大道](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=gatewalk&avatar=1&meter=1&q=0&season=summer&light=day#seu) | 1031 | 56.67 | 23.8 | 30.9 | 40.8 | 0 |
| 东大 | [南大门 · 校名墙](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=seustone&avatar=1&meter=1&q=0&season=summer&light=day#seu) | 918–1031 | 59.76 | 19.6 | 22.9 | 27.8 | 0 |
| 西电 | [大学生活动中心 · 湖边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xstudent&avatar=1&meter=1&q=0&season=summer&light=day#xdu) | 1148 | 56.25 | 21.3 | 24.6 | 55.9 | 0 |
| 西电 | [求真路 · 林荫骑行道](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=qiuzhen&avatar=1&meter=1&q=0&season=summer&light=day#xdu) | 1148 | 57.36 | 20.2 | 21.8 | 24.8 | 0 |
| 西电 | [竹园餐厅 · 树池边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xzhuyuan&avatar=1&meter=1&q=0&season=summer&light=day#xdu) | 1031–1148 | 56.00 | 22.0 | 23.9 | 24.9 | 0 |
| 西电 | [钟塔广场](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=tower&avatar=1&meter=1&q=0&season=summer&light=day#xdu) | 1031–1148 | 58.31 | 21.2 | 26.7 | 33.9 | 0 |
| 新国大 | [Kent Ridge Crescent · 中央图书馆站](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ridgebus&avatar=1&meter=1&q=0&season=summer&light=day#nus) | 916–918 | 53.33 | 23.7 | 29.9 | 34.6 | 0 |
| 新国大 | [尤索夫伊沙楼 · 街角连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=yihroad&avatar=1&meter=1&q=0&season=summer&light=day#nus) | 916 | 59.67 | 19.0 | 21.0 | 26.3 | 0 |
| 新国大 | [Town Green](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=green&avatar=1&meter=1&q=0&season=summer&light=day#nus) | 916–918 | 47.21 | 30.8 | 42.7 | 67.0 | 0 |
| 新国大 | [Engineering Drive 2 · 工程区连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=engdrive2&avatar=1&meter=1&q=0&season=summer&light=day#nus) | 916 | 57.93 | 20.2 | 24.1 | 30.6 | 0 |
| 南洋理工 | [Nanyang Circle · 岔路口](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=circlebend&avatar=1&meter=1&q=0&season=summer&light=day#ntu) | 918–1031 | 55.65 | 22.5 | 25.2 | 44.7 | 0 |
| 南洋理工 | [The Hive · 采光中庭](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=hivecourt&avatar=1&meter=1&q=0&season=summer&light=day#ntu) | 918 | 57.36 | 20.9 | 22.2 | 25.4 | 0 |
| 南洋理工 | [The Arc · 中庭树下](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arccourt&avatar=1&meter=1&q=0&season=summer&light=day#ntu) | 918–1031 | 58.64 | 20.5 | 28.6 | 32.7 | 0 |
| 南洋理工 | [南洋湖 · 水上栈桥](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=nanyanglake&avatar=1&meter=1&q=0&season=summer&light=day#ntu) | 918–1031 | 52.65 | 24.9 | 28.4 | 49.8 | 0 |

```sh
python src/test_smooth.py --quality 0 --size 1320x763 --sequence --seconds 12.5 qizhen nwpu transport qinling wvpool lakewalk gatewalk seustone xstudent qiuzhen xzhuyuan tower ridgebus yihroad green engdrive2 circlebend hivecourt arccourt nanyanglake
```

## 自动档 · 17 条步行路线

浏览器视口为 1920 × 1080，每段约 13.5 秒。同一所学校内在原页面换起点。下表的宽度为采样开始、第 5 秒与第 10 秒时内部渲染宽度的范围，单位为像素。

| 校园 | 步行起点 | 渲染宽度 | 平均 FPS | P95 帧间隔 | P99 帧间隔 | 最长一帧 | 超过 100 ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 西工大 | [图书馆南侧入口](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=nwdoor&avatar=1&meter=1&q=auto&season=summer&light=day#nwpu) | 1056–1315 | 56.32 | 20.8 | 24.1 | 58.2 | 0 |
| 西工大 | [馆内沙盘与服务台](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=nwfoyer&avatar=1&meter=1&q=auto&season=summer&light=day#nwpu) | 1170 | 56.86 | 20.2 | 22.4 | 38.5 | 0 |
| 西工大 | [启真湖畔看图书馆](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=qizhen&avatar=1&meter=1&q=auto&season=summer&light=day#nwpu) | 1170 | 55.21 | 20.6 | 23.0 | 59.1 | 0 |
| 东大 | [南门 · 景观大道](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=gatewalk&avatar=1&meter=1&q=auto&season=summer&light=day#seu) | 1056–1315 | 53.53 | 24.7 | 32.2 | 53.3 | 0 |
| 东大 | [至善亭 · 毕业星空](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=starshow&avatar=1&meter=1&q=auto&season=summer&light=day#seu) | 1056 | 55.03 | 21.0 | 22.4 | 55.0 | 0 |
| 东大 | [紫金山实验室 · 镜池](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=wvpool&avatar=1&meter=1&q=auto&season=summer&light=day#seu) | 1056 | 54.94 | 23.9 | 29.0 | 47.8 | 0 |
| 西电 | [大学生活动中心 · 湖边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xstudent&avatar=1&meter=1&q=auto&season=summer&light=day#xdu) | 1170–1476 | 53.90 | 22.8 | 28.5 | 53.6 | 0 |
| 西电 | [图书馆 · 3D 打印演示](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xprint&avatar=1&meter=1&q=auto&season=summer&light=day#xdu) | 1170 | 55.49 | 20.9 | 26.1 | 61.7 | 0 |
| 西电 | [钟塔前](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=clock&avatar=1&meter=1&q=auto&season=summer&light=day#xdu) | 1170–1315 | 59.12 | 18.9 | 26.1 | 80.5 | 0 |
| 新国大 | [Town Green](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=green&avatar=1&meter=1&q=auto&season=summer&light=day#nus) | 1056–1315 | 42.76 | 28.2 | 36.8 | 54.4 | 0 |
| 新国大 | [李棕中心 · 食堂](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=flavours&avatar=1&meter=1&q=auto&season=summer&light=day#nus) | 1056 | 52.39 | 22.3 | 24.1 | 36.9 | 0 |
| 新国大 | [Engineering Drive 2 · 工程区连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=engdrive2&avatar=1&meter=1&q=auto&season=summer&light=day#nus) | 1056 | 50.53 | 23.9 | 30.8 | 37.9 | 0 |
| 新国大 | [Kent Ridge Crescent · 中央图书馆站](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ridgebus&avatar=1&meter=1&q=auto&season=summer&light=day#nus) | 1056 | 46.13 | 26.6 | 38.4 | 69.3 | 0 |
| 南洋理工 | [Gaia](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=gaia&avatar=1&meter=1&q=auto&season=summer&light=day#ntu) | 1056–1476 | 49.25 | 26.9 | 35.2 | 50.8 | 0 |
| 南洋理工 | [The Arc · 中庭树下](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arccourt&avatar=1&meter=1&q=auto&season=summer&light=day#ntu) | 1170–1315 | 57.56 | 19.9 | 21.6 | 33.5 | 0 |
| 南洋理工 | [The Hive · 采光中庭](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=hivecourt&avatar=1&meter=1&q=auto&season=summer&light=day#ntu) | 1056–1170 | 50.47 | 24.6 | 33.5 | 64.7 | 0 |
| 南洋理工 | [南洋湖 · 水上栈桥](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=nanyanglake&avatar=1&meter=1&q=auto&season=summer&light=day#ntu) | 1056 | 51.59 | 24.1 | 28.8 | 42.9 | 0 |

```sh
python src/test_smooth.py --quality auto --size 1920x1080 --sequence --seconds 13.5 nwdoor nwfoyer qizhen gatewalk starshow wvpool xstudent xprint clock green flavours engdrive2 ridgebus gaia arccourt hivecourt nanyanglake
```

## 自动档 · 敞篷车、航拍与直升机

视口 1920 × 1080。每所学校连续完成三段，每段约 10.4 秒。驾驶与直升机有键盘输入。航拍使用固定的相机路径。表中宽度为各段逐帧内部渲染宽度的中位数。驾驶里程只计采样段，飞行里程计入起飞预热。

| 校园 | 模式 | 距离（米） | 渲染宽度 | 平均 FPS | P95 帧间隔 | P99 帧间隔 | 最长一帧 | 超过 100 ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 西工大 | [驾驶](https://passiondong.github.io/campus-flight/CampusFlight.html?drive=sl63&q=auto&meter=1#nwpu) | 184.6 | 1170 | 55.84 | 22.5 | 27.2 | 36.1 | 0 |
| 西工大 | 航拍 | — | 1170 | 59.69 | 19.2 | 20.6 | 23.1 | 0 |
| 西工大 | 直升机 | 237.2 | 1315 | 56.63 | 21.9 | 24.8 | 26.8 | 0 |
| 东大 | [驾驶](https://passiondong.github.io/campus-flight/CampusFlight.html?drive=sl63&q=auto&meter=1#seu) | 145.6 | 1170 | 47.80 | 27.0 | 35.2 | 56.7 | 0 |
| 东大 | 航拍 | — | 1056 | 58.22 | 20.9 | 22.5 | 40.6 | 0 |
| 东大 | 直升机 | 234.5 | 1056 | 55.39 | 22.2 | 26.9 | 56.7 | 0 |
| 西电 | [驾驶](https://passiondong.github.io/campus-flight/CampusFlight.html?drive=sl63&q=auto&meter=1#xdu) | 72.7 | 1170 | 54.84 | 24.0 | 30.6 | 61.8 | 0 |
| 西电 | 航拍 | — | 1315 | 59.99 | 18.7 | 19.7 | 21.5 | 0 |
| 西电 | 直升机 | 237.3 | 1315 | 56.62 | 21.9 | 24.2 | 30.0 | 0 |
| 新国大 | [驾驶](https://passiondong.github.io/campus-flight/CampusFlight.html?drive=sl63&q=auto&meter=1#nus) | 38.9 | 1170 | 51.67 | 25.9 | 33.0 | 69.3 | 0 |
| 新国大 | 航拍 | — | 1056 | 55.99 | 21.9 | 24.2 | 26.4 | 0 |
| 新国大 | 直升机 | 236.7 | 1056 | 57.50 | 21.6 | 24.8 | 75.8 | 0 |
| 南洋理工 | [驾驶](https://passiondong.github.io/campus-flight/CampusFlight.html?drive=sl63&q=auto&meter=1#ntu) | 93.5 | 1056 | 50.89 | 31.4 | 38.1 | 42.4 | 0 |
| 南洋理工 | 航拍 | — | 1056 | 58.40 | 23.1 | 26.4 | 30.5 | 0 |
| 南洋理工 | 直升机 | 237 | 1056 | 57.79 | 20.9 | 23.0 | 42.9 | 0 |

```sh
python src/test_smooth.py --quality auto --size 1920x1080 --fly --seconds 10.4 car-nwpu car-seu car-xdu car-nus car-ntu
```

## 另一次跨浏览器检查

另一台 Windows 电脑上，在 1440 × 900 视口和 2 倍设备像素比下，用 Playwright 无头模式复测两个地点。每次在新的浏览器进程中打开本机单文件，等待约 3 秒后走跑、转身 12.5 秒。下表是各段的平均 FPS 和采样到的绘图尺寸，独立于上面集显的 52 段。

| 步行起点 | 画质 | Edge 159.0.4402.78 · RTX 3080 | Edge 绘图尺寸 | Windows WebKit 27.2 | WebKit 绘图尺寸 |
| --- | --- | ---: | --- | ---: | --- |
| 西工大图书馆南侧 | 自动 | 57.92 | 1400 × 875 | 9.21 | 1247 × 779、945 × 590 |
| 新国大大学城草坪 | 自动 | 53.22 | 1247 × 779、945 × 590 | 8.31 | 1247 × 779、945 × 590 |
| 西工大图书馆南侧 | 流畅 | 59.60 | 1252 × 783 | 9.25 | 1002 × 626、880 × 550 |
| 新国大大学城草坪 | 流畅 | 53.25 | 1125 × 703、1002 × 626 | 8.42 | 1002 × 626、880 × 550 |

同一台测试机没有提供可核验的 WebKit 显卡名称。Windows WebKit 能从网页进入五校并完成移动和转向，但此环境未达到流畅目标。作为对照，同一环境下只在 945 × 590 的 WebGL 画布上换色时约 29.3 FPS。浏览器、图形后端和屏幕缩放都会影响计时。这些结果只描述上述 Windows 环境，不能据此外推 Safari 或 MacBook Air 的帧率。

保持两倍像素比和完整界面，在 800 × 500 小窗口下重复自动档测试。Windows WebKit 在西工大图书馆为 20.19 FPS，大学城草坪为 16.66 FPS。若高分屏转向时卡顿，可先退出全屏、缩小浏览器窗口再试「流畅」。更换视口也会影响绘图尺寸、界面排布和细节层级。

从项目根目录复测下面两处时，可分别执行每个地点。Chromium 系列浏览器可设置 CAMPUS_CHROME。使用 WebKit 需要先安装 Playwright 的 WebKit 运行时。

```sh
python src/test_smooth.py --sequence --quality auto --scale 2 --size 1440x900 --seconds 12.5 nwdoor green
python src/test_smooth.py --sequence --browser webkit --quality auto --scale 2 --size 1440x900 --seconds 12.5 nwdoor green
python src/test_smooth.py --sequence --browser webkit --quality auto --scale 2 --size 800x500 --seconds 12.5 nwdoor green
```


## 其他核对

- 在同一帧切换小型静态细节的距离筛选。比较五校 120 对白天和 144 对夜间的画面，共有 103 对减少三角形提交，264 对的像素都相同。测试点包括新国大大学城草坪、东大南门与屋顶、西工大图书馆和启翔湖。精细画质和照片模式保留远处的细节。未覆盖的视角仍可能观察到细节切换。
- 同一帧、同一相机切换近处建筑的深度预绘制，检查 18 个起点的四个方向。72 对画面逐像素比对一致。遮挡优化默认只用于非触屏的桌面设备，并在 Mac 上关闭。
- 用 320 × 160 的材质测试图，在每像素 0.7 米、横向移动 0.13 像素和纵向移动 0.21 像素的条件下，观察远景纹理的闪烁。渲染后绿色通道差值的均方根（0 到 255）从草地 3.88、铺装 5.28、屋面 1.67 降到 0.55、0.41、0.44。此项只测独立材质，不能代表整帧或整校。
- 在同一相机下对照树冠细节，只在远景和自适应负载较高时使用简化的树冠。近处树木、照片模式和静态导出保留原有几何。四种乐器道具的两档简化模型经过逐字节核对。
