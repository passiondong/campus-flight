# 署名与复用范围

本仓库同时包含程序、从多个来源整理的地图数据库、生成的画面和说明文档。各部分的适用条款分别列出。

- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。从 OSM 派生的数据库按 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。经处理的数据随 [docs/data](docs/data/) 及 [src/web](src/web/) 中的校区文件、路网和建筑记录一并提供。处理步骤与变更说明见 [SOURCES](docs/SOURCES.md)。
- © [Overture Maps contributors](https://docs.overturemaps.org/attribution/)。建筑和道路数据源包括 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)、[Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints)、[Esri Community Maps contributors](https://communitymaps.arcgis.com/)、[Google Open Buildings](https://sites.research.google/gr/open-buildings/) 和 [Qian Shi 等人，A First High-quality Vector Data of Buildings in East Asian Countries Based on a Comprehensive Large-scale Mapping Framework](https://doi.org/10.5281/zenodo.8174931)（Zenodo，2023）。前两项来源采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，后三项含 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 资料。外围体块和道路经裁剪、估算与简化，派生数据库同样遵循 ODbL 1.0。[数据](src/web/hinterland.js)和[生成方式](BUILD.md)随仓库公开。
- 地形基于 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)。Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. [上游署名清单](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- © ESA WorldCover project 2021. Contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium. [数据与许可](https://esa-worldcover.org/en/data-access) 植被和远景还使用 [2021 年 RGBNIR 合成影像](https://registry.opendata.aws/esa-worldcover-vito-composites/)，经裁剪、重采样和调色。[授权信息](docs/SOURCES.md)。
- 卫星图和取色使用 [Sentinel-2 L2A](https://registry.opendata.aws/sentinel-2-l2a-cogs/)。Contains modified Copernicus Sentinel data (2021, 2023, 2025, 2026).
- 建筑高度估计使用 [Wu, CNBH](https://doi.org/10.5281/zenodo.7923866)、[Che 等，3D-GloBFP](https://doi.org/10.5281/zenodo.15459025) 和 [Google Open Buildings Temporal](https://sites.research.google/gr/open-buildings/temporal/)。采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，加工涉及裁剪、配准、筛选、统计和高度校正。
- [Three.js](https://github.com/mrdoob/three.js/tree/r160) 的 [MIT 许可全文](src/web/THREE-LICENSE.txt) 随源文件及独立网页提供。该许可只适用于相应组件。
- [Meshoptimizer](https://github.com/zeux/meshoptimizer) 的 [MIT 许可](src/web/MESHOPT-LICENSE.txt) 与 Three.js 解码组件随代码提供。人物、车辆、动作、材质和场馆的来源与改动见 [街景素材和场馆依据](docs/STREET-ASSETS.md)。
- 原创代码、模型外观、视频和文档暂未另授统一许可。第三方资料保留各自条款。原始论文、照片及完整上游栅格未收录在仓库中。项目中的学校名称用于识别地点。

## 角色与载具

四位成人角色的面部贴图源于项目方提供的图像。仓库包含这些衍生纹理和角色渲染，原始照片未随包分发。其他角色、球队阵容和室内活动为游戏创作。学校、车型和球队名称仅用于描述地点与设计参考。本项目由独立作者制作，未经这些机构、品牌或联盟背书。载具为程序化近似模型。公开分发前请检查素材、商标与署名要求。

## 九龙湖与无线谷

[实景参考与推定范围](references/jiulonghu/REFERENCES.md) · [影像与位置复核](references/jiulonghu/ALIGNMENT.md) · [模型记录](docs/data/jiulong-models.tsv) · [变更清单](references/jiulonghu/CHANGES.tsv)

导览对照图均为本项目的游戏渲染。外部照片用于比对，未收录原图。位置复核使用了哥白尼哨兵卫星数据。Contains modified Copernicus Sentinel data (2026).

## 长安校区与五校街景

[同机位对照与公开照片](references/five-campuses.md) · [地图和高度估计](docs/SOURCES.md) · [逐栋出处](docs/data/建筑参考资料.md)。室内、动物和远景只用于游戏。
