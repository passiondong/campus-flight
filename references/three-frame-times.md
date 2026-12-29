# 三校漫步实机记录

[进入游戏](https://passiondong.github.io/campus-flight/walks.html) · [建筑前后对照及照片来源](three-campuses.md) · [在自己的设备上复测](../BUILD.md)

## 流畅档和自动档

本次三校步行和转向共测 36 段，含 12 次独立启动、12 段新地点漫步和 12 段原有街景复测。流畅档 30 段，自动档 6 段。合计 448.0 秒，25,894 帧，最长一帧 89.1 毫秒，超过 100 毫秒的共 0 帧。仅统计移动采样时间。驾驶、快速切换地点和设备恢复另列。

前三组实验使用同一台 Windows 电脑、Intel UHD Graphics 770 集成显卡、Chrome 无头模式、1320 × 763 窗口和 1 倍像素密度。所有链接进入第一人称并显示帧率。画布分辨率根据负载动态变化。先在空白页初始化 WebGL，再载入本地单文件，避免驱动首次启动失败影响对比。未计入联网下载时间。

- 帧间隔按相邻动画回调的时间差计算。P95 表示约 95% 的帧间隔不超过这个数值。最后一列统计超过 100 毫秒的帧数。距离是镜头累计移动的近似值，转身和障碍物都会影响它。
- 数据是短时样本。天气、浏览器、后台程序和显卡温度都能影响实际表现。流畅档限制初始绘图尺寸，自动档在电脑上从更高的细节等级起步。这里没有 MacBook Air 的硬件数据。

### 1　从链接直接进入

下列每个地点均独立启动。启动时间取自游戏就绪时的页面计时器。再等约 1.5 秒，模拟前进、跑动、左转、停步、右转和继续前进，共约 12.3 秒。两档分别选择对帧率较敏感的地点，地点不同的两行不宜直接对比。

| 流畅档 | 启动（秒） | 距离（米） | 平均 FPS | P95（毫秒） | 最长（毫秒） | 超 100 毫秒 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [西电 · 大学生活动中心 · 湖边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xstudent&avatar=0&q=0&meter=1#xdu) | 8.7 | 31 | 59.27 | 19.3 | 64.3 | 0 |
| [西电 · 竹园餐厅 · 一楼大厅](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xmeals&avatar=0&q=0&meter=1#xdu) | 9.7 | 19 | 59.85 | 18.5 | 53.8 | 0 |
| [NUS · 尤索夫伊沙楼 · 街角连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=yihroad&avatar=0&q=0&meter=1#nus) | 16.8 | 34 | 57.74 | 21.4 | 56.7 | 0 |
| [NUS · 杨秀桃音乐厅 · 池座](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ysthall&avatar=0&q=0&meter=1#nus) | 16.9 | 19 | 59.51 | 19.0 | 39.5 | 0 |
| [NTU · The Arc · 中庭树下](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arccourt&avatar=0&q=0&meter=1#ntu) | 14.6 | 17 | 59.34 | 19.2 | 32.6 | 0 |
| [NTU · 李伟南图书馆 · 借阅大厅](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lwnhall&avatar=0&q=0&meter=1#ntu) | 15.4 | 22 | 59.76 | 18.7 | 34.6 | 0 |

| 自动档 | 启动（秒） | 距离（米） | 平均 FPS | P95（毫秒） | 最长（毫秒） | 超 100 毫秒 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [西电 · 大学生活动中心 · 湖边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xstudent&avatar=0&q=auto&meter=1#xdu) | 11.0 | 31 | 56.88 | 23.4 | 82.9 | 0 |
| [西电 · 海棠餐厅 · 红砖外廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xhaitang&avatar=0&q=auto&meter=1#xdu) | 10.4 | 34 | 55.44 | 23.0 | 68.1 | 0 |
| [NUS · 尤索夫伊沙楼 · 街角连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=yihroad&avatar=0&q=auto&meter=1#nus) | 18.8 | 34 | 51.09 | 27.7 | 47.7 | 0 |
| [NUS · 杨秀桃音乐厅 · 池座](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ysthall&avatar=0&q=auto&meter=1#nus) | 18.9 | 19 | 57.67 | 22.8 | 38.5 | 0 |
| [NTU · The Arc · 中庭树下](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arccourt&avatar=0&q=auto&meter=1#ntu) | 17.0 | 17 | 55.97 | 24.5 | 51.1 | 0 |
| [NTU · 李伟南图书馆 · 台阶](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lwnentry&avatar=0&q=auto&meter=1#ntu) | 16.6 | 30 | 50.26 | 26.5 | 43.5 | 0 |

**湖畔转身的专项复测**　西电活动中心的自动画质会绘制湖面倒影。首次转向湖岸时，倒影里不同衣物的光照程序可能同时开始工作。现在水面中的行人共用一套光照计算，仍保留人物动作、轮廓、肤色和衣物贴图。主画面继续使用各自的材质。同样的启动方式和按键下，修改倒影前的开发版本最长为 141.5 毫秒。上表所列的常规测试之后又做了两次专项复测。调整后三次的最长帧间隔依次为 82.9、90.3、62.0 毫秒。样本数量少，无法据此预测其他设备或地点的改善幅度。

### 2　新地点的第一人称行走

流畅档。同校各地点在同一会话内依次进入。每处先等 3 秒，再模拟跑步、步行、后退和转向，持续约 12.5 秒。

| 地点 | 距离（米） | 平均 FPS | P95（毫秒） | 最长（毫秒） | 超 100 毫秒 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [西电 · 竹园餐厅 · 一楼大厅](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xmeals&avatar=0&q=0&meter=1#xdu) | 14 | 59.77 | 18.4 | 49.4 | 0 |
| [西电 · 大学生活动中心 · 湖边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xstudent&avatar=0&q=0&meter=1#xdu) | 22 | 59.77 | 18.6 | 53.2 | 0 |
| [西电 · 竹园餐厅 · 树池边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xzhuyuan&avatar=0&q=0&meter=1#xdu) | 22 | 59.84 | 18.6 | 40.2 | 0 |
| [西电 · 海棠餐厅 · 红砖外廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xhaitang&avatar=0&q=0&meter=1#xdu) | 22 | 59.29 | 19.4 | 89.1 | 0 |
| [NUS · 杨秀桃音乐厅 · 池座](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ysthall&avatar=0&q=0&meter=1#nus) | 8 | 59.84 | 18.6 | 37.4 | 0 |
| [NUS · 杨秀桃音乐厅 · 楼座](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ystcircle&avatar=0&q=0&meter=1#nus) | 9 | 60.01 | 18.3 | 26.5 | 0 |
| [NUS · 杨秀桃音乐厅 · 三角钢琴](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ystpiano&avatar=0&q=0&meter=1#nus) | 15 | 60.01 | 18.4 | 27.9 | 0 |
| [NUS · 尤索夫伊沙楼 · 采光大阶梯](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=yihstairs&avatar=0&q=0&meter=1#nus) | 29 | 58.24 | 20.8 | 32.8 | 0 |
| [NTU · The Arc · 中庭树下](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arccourt&avatar=0&q=0&meter=1#ntu) | 16 | 59.52 | 18.8 | 43.8 | 0 |
| [NTU · The Arc · 上层回廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=arcdeck&avatar=0&q=0&meter=1#ntu) | 14 | 59.77 | 18.7 | 22.6 | 0 |
| [NTU · 李伟南图书馆 · 台阶](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lwnentry&avatar=0&q=0&meter=1#ntu) | 22 | 55.74 | 23.0 | 67.9 | 0 |
| [NTU · 李伟南图书馆 · 借阅大厅](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lwnhall&avatar=0&q=0&meter=1#ntu) | 16 | 59.20 | 19.2 | 55.0 | 0 |

### 3　相同街道的新旧版对比

比较上一个公开版本 [8329977](https://github.com/passiondong/campus-flight/commit/83299776f3b4f250721f2b7a2f9d2d8c3160b2dd) 和三校漫步版。第三人称，流畅档，动作和时间同上一组。每行两版起始镜头位置一致，输入动作按时间执行。人物、车辆和帧间隔会让轨迹略有差别。

| 地点 | 平均 FPS（前 → 后） | P95 毫秒（前 → 后） | 最长一帧毫秒（前 → 后） | 超 100 毫秒（前 → 后） |
| --- | ---: | ---: | ---: | ---: |
| 西电 · 钟塔广场 | 59.92 → 59.76 | 19.1 → 18.5 | 40.1 → 45.5 | 0 → 0 |
| 西电 · 竹园外街 | 59.66 → 59.77 | 19.5 → 18.5 | 31.0 → 46.1 | 0 → 0 |
| 西电 · 海棠餐厅路口 | 60.00 → 59.92 | 18.2 → 18.3 | 19.9 → 20.9 | 0 → 0 |
| 西电 · 教学楼 A 楼外 | 58.00 → 58.49 | 21.4 → 21.1 | 45.3 → 34.5 | 0 → 0 |
| NUS · YIH 下层入口 | 56.22 → 56.97 | 22.1 → 21.5 | 42.4 → 37.2 | 0 → 0 |
| NUS · 音乐学院侧面 | 58.64 → 59.39 | 20.5 → 19.6 | 32.7 → 25.5 | 0 → 0 |
| NUS · 音乐学院门前 | 55.93 → 56.46 | 25.1 → 22.4 | 41.4 → 32.9 | 0 → 0 |
| NUS · 中央图书馆 | 51.76 → 51.02 | 26.0 → 27.3 | 62.5 → 37.3 | 0 → 0 |
| NTU · The Arc 外侧 | 57.07 → 56.44 | 22.3 → 21.3 | 36.4 → 32.6 | 0 → 0 |
| NTU · 北区长廊 | 59.84 → 59.92 | 18.5 → 18.7 | 22.3 → 21.5 | 0 → 0 |
| NTU · The Arc 回廊外 | 57.05 → 57.43 | 22.9 → 20.9 | 38.6 → 43.1 | 0 → 0 |
| NTU · The Hive 中庭 | 52.32 → 51.12 | 24.4 → 23.9 | 57.5 → 63.2 | 0 → 0 |

### 南洋理工复测

一次开发测试中 The Hive 中庭降到 44.90 FPS。为区分机器负载波动和渲染开销，保留上表单轮测试，另用同一台电脑将上个公开版本、细分中庭前后的两个开发版本排列成三组，轮换先后顺序。每个版本每组都重新启动 Chrome，从 The Arc 开始，依次走同样的四段路。The Hive 中庭的三次平均 FPS，旧版为 52.87、52.29、51.75，保留原分区的开发版为 54.38、53.36、53.82。这组对照在修正显卡上下文恢复和车辆材质释放前完成。下列数字取这三次的中位数。三角面数是每帧提交给渲染器的数量。

- The Arc 外侧　平均 FPS 从 56.36 到 57.19，每帧三角面数从 502,510 到 463,574。
- 北区长廊　平均 FPS 从 59.20 到 59.84，每帧三角面数从 376,949 到 344,059。
- The Arc 回廊外　平均 FPS 从 58.55 到 57.40，每帧三角面数从 384,673 到 354,216。
- The Hive 中庭　平均 FPS 从 52.29 到 53.82，每帧三角面数从 506,890 到 469,221。

试过再将中庭划成更小的区域，减少背后楼层的绘制。每帧提交的三角面数中位数降到 410,327，平均帧率中位数为 53.34 FPS，未观察到稳定的提速。发布版沿用原来的中庭分区。


## 首次看向人群时的停顿

这组单独检查尤索夫伊沙楼外的转角。使用另一台 Windows 电脑、RTX 3080、Edge 无头模式、1440 × 900 窗口、模拟 2 倍像素密度和自动画质。每组在一个浏览器进程中开三个新页面，每次游戏就绪后等约 1.25 秒，再开始前进，约一半时开始跑步和左转，共 5.5 秒。两组都已有本轮建筑，前一组取自加入附近行人材质试绘和三校漫步菜单前的开发版本。后续场景仍有可能在初次使用新材质时停顿。

| 批次 | 启动秒数（前 → 后） | 平均 FPS（前 → 后） | 最长一帧毫秒（前 → 后） | 超 100 毫秒（前 → 后） |
| --- | ---: | ---: | ---: | ---: |
| 1 | 15.50 → 15.74 | 48.53 → 48.84 | 116.4 → 73.4 | 1 → 0 |
| 2 | 13.59 → 13.66 | 46.22 → 52.13 | 225.6 → 44.4 | 3 → 0 |
| 3 | 13.56 → 13.62 | 50.30 → 51.15 | 54.2 → 55.3 | 0 → 0 |

## 连续驾驶与步行

同一台 RTX 3080 电脑，Edge 无头模式，本地单文件版。下表在游戏就绪后等两个动画帧再采样。第一段在南洋理工模拟敞篷车起步、转向、制动和倒车，第二段在尤索夫伊沙楼步行、跑步、后退和转向。均循环执行同一组按键，计入受阻和停留时间。驾驶距离用车内里程计，步行距离用镜头轨迹。窗口尺寸及画质不同，不横向比较。

| 线路 | 采样（秒） | 距离（米） | 平均 FPS | P95（毫秒） | 最长（毫秒） | 超 100 毫秒 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| NTU · 1320 × 763，1 倍，流畅档 | 64.0 | 272 | 58.06 | 21.6 | 108.5 | 1 |
| NUS · 1440 × 900，2 倍，自动档 | 48.0 | 74 | 57.34 | 21.4 | 88.9 | 0 |

## 新国大雨树的显卡缓冲区

沿街能看见远处的树冠，但只有近处才需要细枝。原先这些树枝使用全校共用的缓冲区，走近其中一棵就可能把全校的细枝都传给显卡。新版按街景的可见范围分区提交。核对了树干、树枝和细枝的 433,596 个三角面。按空间位置排序后，523 组边界数据以及各组的顶点位置、法线、颜色、纹理坐标与修改前一致。

在同一台 RTX 3080 上用 1440 × 900 窗口、1 倍像素密度和流畅档比较两个开发版本。依次进入尤索夫伊沙楼、中央图书馆、E4 办公室、音乐学院、尤索夫伊沙楼街角和音乐厅，每站等约 1.1 秒，再统计 WebGL 缓冲区分配。首站由 186.5 MB 变为 134.6 MB，末站由 196.5 MB 变为 144.6 MB。这里按 1 MB 等于一百万字节计算，计入静态顶点、索引和动态缓冲区。贴图、浏览器内存、驱动内部副本均未计入。走遍更多区域后，已上传的树枝会保留，实际节省量因路线而异。

## 在同一校区反复换地点

另一项压力测试在 RTX 3080 的 Edge 浏览器里打开本地单文件版，1216 × 760 窗口、流畅档、第一人称。各校独立启动一次，依次跳转至该校全部新增起点，每站观察 40 个动画帧，连续五轮，共 135 次。每次都检查了落点、绘制调用、页面是否重载以及 WebGL 错误。第一轮包含首次准备视野内模型和材质的时间，最慢一次为 283 毫秒，出现在 [NUS · 尤索夫伊沙楼 · 街角连廊](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=yihroad&avatar=0&q=0&meter=1#nus)。余下四轮的最大帧间隔为 68 毫秒。这项测试观察快速切换地点时的停顿，和正常步行帧率分开统计。

另在同一台机器上开启逐项耗时记录，重走第一次切换。进入尤索夫伊沙楼街角的首帧为 335 毫秒，其中多次创建近景行人，还触发了额外的离屏绘制。西电教学楼 B 楼的首帧为 167 毫秒。逐项记录本身会增加耗时，这轮只用于定位问题。

## WebKit 兼容性

在 Windows 上通过 Playwright 启动 WebKit，使用 1280 × 790 窗口、模拟 2 倍像素密度和流畅档，每处前进并转向 5.1 秒。三个入口均可加载，移动过程中未发现 WebGL 错误。这组测试运行较慢，分别为 [西电 · 竹园餐厅 · 树池边](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=xzhuyuan&avatar=0&q=0&meter=1#xdu) 10.76 FPS、[NUS · 杨秀桃音乐厅 · 池座](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=ysthall&avatar=0&q=0&meter=1#nus) 11.69 FPS、[NTU · 李伟南图书馆 · 借阅大厅](https://passiondong.github.io/campus-flight/CampusFlight.html?walk=lwnhall&avatar=0&q=0&meter=1#ntu) 11.30 FPS。这台机器上的 WebKit 与 MacBook Air 上的 Safari 使用不同的系统和图形环境，无法据此推断 Mac 实机帧率。

为了查看这个测试环境本身的开销，在同一窗口尺寸和像素密度下另开空白网页，不载入游戏。用 WebGL 2 每帧只清空颜色和深度缓冲，不画几何体，关闭抗锯齿，分别采样约 3.3 秒。画布为 886 × 547 像素、在页面上铺满窗口时，Windows 版 WebKit 两轮为 17.59 和 17.69 FPS，同一机器的 Edge 为 60.00 和 59.99 FPS。把 WebKit 画布缩小到 320 × 198 后测得 18.26 FPS。这个对照说明当前 Windows 无头浏览器的显示开销会影响读数，不能用作 Mac 性能预测。

## 三校集显驾驶复测

另用 Intel UHD 770 集显，在 1320 × 763 窗口、无头 Chrome 和流畅档下执行同样的 64 秒驾驶操作。每次从对应校区的默认驾驶位置出发，使用相同的按键时间表。前方路况、转弯和受阻时间会影响行驶距离。

- 南洋理工行驶约 300 米，平均 56.81 FPS，P95 帧间隔 23.6 毫秒，最长 64.8 毫秒，超过 100 毫秒的共 0 帧。
- 西电行驶约 192 米，平均 57.38 FPS，P95 帧间隔 21.9 毫秒，最长 83.3 毫秒，超过 100 毫秒的共 0 帧。
- NUS 行驶约 222 米，平均 54.05 FPS，P95 帧间隔 24.3 毫秒，最长 111.2 毫秒，超过 100 毫秒的共 1 帧。

细分中庭的试验版在 RTX 3080 的一次长测中出现 334.4 毫秒的帧间隔，集显上跑同样的路线最长 64.0 毫秒。为检查这次停顿，随后在 RTX 3080 上单独重测含转向和倒车的前 19.8 秒。试验版两次最长帧间隔为 318.6、84.1 毫秒，未细分的开发版两次为 89.5、317.4 毫秒。两种分区都出现过明显的长帧，因此继续追踪倒车小窗。

## 图形恢复与快速换地点

用浏览器的 WebGL 扩展在加载南洋理工时模拟图形上下文丢失，再让它在楼宇建好、行人尚未加载完时恢复。旧的恢复流程在这个时间点会跳过材质准备。开车时一旦倒车小窗看见水面，就可能停下来等水面着色器。新版在图形设备恢复后重新准备场景，倒车小窗也会提前准备水面。

在 RTX 3080 上用流畅档启动，窗口 1320 × 763，前进、左转、制动、倒车，采样 10.4 秒。为了单独重现等待过程，测试脚本刻意跳过场景的首批材质准备。修改前最长一帧 321.8 毫秒，加上独立的水面准备后为 90.1 毫秒。再用完整游戏模拟设备重置，加载中重置的两次最长帧间隔为 89.4 和 87.8 毫秒，进入车辆后重置的两次为 83.9 和 98.4 毫秒。采样从恢复画面后开始，未计入设备中断及重新加载资源的时间。

连续切换新国大自然历史博物馆的路线时，地面箭头复用材质。切到远景的汽车会等渲染程序准备完成后再释放相关材质。另做了 6 次启动，其中 4 次在加载中模拟上下文丢失。每次轮换 21 个起点 12 遍，共 1,512 次。逐点检查了落点平面位置、高度、可通行性和 WebGL 错误。复测加载中断、行车及换路线可以运行 [图形恢复测试](../src/test_recovery.py)。
