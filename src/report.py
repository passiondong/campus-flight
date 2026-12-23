"""Build human-readable validation notes and a per-building bibliography."""
import csv,json,shutil
from pathlib import Path
from collections import Counter
def read(n):return json.loads(Path(n).read_text(encoding='utf8'))
def qa(n):return read('qa/'+n+'.json')
def clean(v):return str(v).replace('|',' / ').replace('\n',' ').replace('<','&lt;').replace('>','&gt;')
out=Path('release')
for name in ['SOURCES.md','README.md']:shutil.copyfile(name,out/name)
shutil.copyfile('web/THREE-LICENSE.txt',out/'THREE-LICENSE.txt')
maps=read(out/'data/index.json')['maps']
rows=list(csv.DictReader(open(out/'data/buildings.csv',encoding='utf-8-sig')))
refs=[r for r in rows if r['reference'] or r['reference_other']]
links=['# 逐栋建筑参考资料','',f'共 {len(refs)} 条建筑轮廓有单独的外部资料链接。相连或同组建筑可共用同一项依据。其余底图和建模方法见 [数据来源](../SOURCES.md)。表列高度为建模值，单位为米。','']
for k,data in maps.items():
 c=data['campus']
 links.extend(['## '+c['title']+' · '+c['sub'],'','| 模型索引 | 名称 | 高度 | 依据 | 外部参考 |','|---|---|---:|---|---|'])
 for r in refs:
  if r['campus']!=k:continue
  label=r['name']
  if r['name_alt'] and r['name_alt']!=label:label+=' · '+r['name_alt']
  src=' / '.join(dict.fromkeys(v for v in (r['state'],r['height_source'],r['source_note']) if v))
  names={'reference':'资料','reference_other':'补充','osm_url':'OSM'}
  urls=' · '.join('['+txt+']('+r[n].replace(' ','%20').replace(')','%29')+')' for n,txt in names.items() if r[n])
  links.append('| '+' | '.join(map(clean,[r['scene_id'],label,r['height_m'],src,urls]))+' |')
 links.append('')
(out/'data/建筑参考资料.md').write_text('\n'.join(links),encoding='utf8')
def allof(data,k):return sum(r[k] for r in data.values())
def cases(data):return [r for arr in data.values() for r in arr]
glb={k:qa(k+'-validation') for k in maps};bench=qa('benchmark')
custom,fly=cases(qa('custom-routes')),cases(qa('flybys'))
traffic,walk,adm,people,transit,sport,browser,entries=map(qa,['traffic','walk','adm-walk','people','transit','sport','browser','entries'])
gaps=[p['clearance'] for p in custom]
report=['# 四校模型验证记录','','本机测试使用 Windows、Chrome、WebGL 2 和 RTX 3080。在浏览器独立配置中关闭网络，再用本地文件地址打开打包版本。数据与路径测试也会直接加载同一版 web/index.html。下表为样本场景结果，不能保证所有设备、位置或任意手绘轨迹均有相同表现。','','## 模型和地理文件','','| 校区 | 轮廓 | 地标 | 低空航线 | GLB 三角面 | GLB 大小 | 错误 / 警告 |','|---|---:|---:|---:|---:|---:|---:|']
for k,data in maps.items():
 g=glb[k];m=g['issues'];n=g['info']['totalTriangleCount'];s=data['counts']
 assert m['numErrors']==m['numWarnings']==0
 size=(out/'models'/(k+'.glb')).stat().st_size
 report.append(f"| {k.upper()} | {s['inCampus']} | {s['stops']} | {s['shortFlights']} | {n:,} | {size/1e6:.1f} MB | {m['numErrors']} / {m['numWarnings']} |")
reader=Path('qa/models-loaded.json')
if reader.exists():
 independent=qa('models-loaded')
 assert all(not v['unmatched'] and not v['bad'] and not v['render_error'] and v['total']==glb[k]['info']['totalTriangleCount'] for k,v in independent.items())
 report.extend(['',f"通过独立 Three.js GLTFLoader 读取四个导出文件并在浏览器中实际渲染，共校核 {allof(independent,'number_of_ids'):,} 个独立校内建筑节点。与 GeoJSON 逐项核对，索引完全匹配。另有 3 条轮廓并入相邻楼体。"])
assert len(rows)==len(set(r['scene_id'] for r in rows))==1115
assert sum(f['collisions']+f['treehits'] for f in fly)==0
assert not any(r['problems'] or r['outside'] for r in transit.values())
assert not any(r['faults'] for r in traffic.values())
assert not any(r['hits'] for r in people.values())
assert not any(r['blocked'] for r in walk) and not adm['hits']
assert not any(r['bad'] for r in entries.values())
assert not browser['errors'] and not browser['external_requests']
assert all(not r['webgl'] for k,q,r in bench)
orbit_stats=qa('orbits')
assert not any(r['failures'] or r['edge'] or r['open'] for r in orbit_stats.values())
report.extend(['',f"静态模型用 Khronos glTF Validator {glb['xdu']['validatorVersion']} 校验。导出建筑和校界 GeoJSON 时通过 Shapely 有效性检查。建筑索引共 {len(rows):,} 条且互不重复。",'','## 飞行和步行','',
 f"- 80 个地标各检查 5 个镜头时刻，核对到主要楼体的距离和地面间隙。27 条低空航线每条检查 961 个位置，未检测到路径与建筑或树木的碰撞。校核使用简化碰撞模型，未覆盖每片叶子、扶手和装饰。",
 f"- 逐一检查 1,115 个建筑轮廓与 80 个地标的独立环绕镜头。共 {allof(orbit_stats,'planned'):,} 条闭合路径，{allof(orbit_stats,'points'):,} 个采样位置，最低计算净空约 {min(r['worst'] for r in orbit_stats.values()):.2f} 米。用每个地标的推荐起始角和各楼统一的测试起始角。自由改变起始角或自选坐标不在这组记录中。",
 f"- 站间、全景与预设航线间的转场共 {allof(transit,'examples')} 组，检查 {allof(transit,'total'):,} 个位置，未触发越界或净空告警。",
 f"- {len(custom)} 条自选航线覆盖三个高度档位和折返点，检查 {sum(v['n'] for v in custom):,} 个位置。对地面和静态建筑的最小计算净空约 {min(gaps):.2f} 米。该值是模拟结果。",
 f"- 入口视角共检查 {allof(entries,'count')} 个轮廓，{allof(entries,'claimed')} 个可以定位到入口前方，检查未发现视点位于实体内部。算法核对视角，不验证现实中能否通行。",
 f"- {len(walk)} 个代表性步行场景覆盖台阶、广场、通廊等，未出现卡住。另测南大 ADM 屋顶草坡，往返 {adm['travelled']:.1f} 米，最高上升 {adm['highest']:.1f} 米。",
 f"- {allof(traffic,'vehicles')} 辆车（含 {allof(traffic,'shuttles')} 辆巴士）的路径检查 {allof(traffic,'samples'):,} 个样本。{allof(people,'people'):,} 名行人与骑行者的路径检查 {allof(people,'samples'):,} 个样本。代表校园氛围，未按实际班次或人口统计。",
 f"- 对 {sum(sum(r['count'].values()) for r in sport.values())} 处生成球场或球台的位置检查了实体和树木覆盖。项目没有核实每项设施的现实数量。",
 '','## 离线和交互','',
 f"浏览器脚本检查导览的 {browser['guide_link_states']} 种航线与地标链接、16 个天气直达地址和 5 种视口。实际点击并播放东大冬季游泳馆航线，从地标图进入南大艺术学院，测试跨校搜索、坐标、中文输入法事件、收藏、截图、季节与灯光切换、航线增删、倍速、拖动和恢复规划。测试期间未观察到主动对外 HTTP 请求或脚本错误。视频解码检查 1,920 × 1,080，30 帧每秒，80 秒，2,400 帧，立体声。",'',
 '在同一浏览器标签连续两轮切换四校。每次依次渲染夏日、当地冬季、日落飘雪和夏夜，共 32 次采样。像素统计与人工看图确认季节和光照变化。未发现 WebGL 错误。','',
 '触控在浏览器模拟的 320 × 640、390 × 844、844 × 390、1180 × 820 视口测试，未逐一实测手机。手柄用合成标准输入验证映射、死区、切换和断开。音频用 OfflineAudioContext 渲染并校验信号。未验证所有实体手柄和扬声器。','',
 '## 短时渲染采样','',
 '浏览器画布窗口 1440 × 900，各校每档在代表视角摇摄。丢弃最初 18 帧，接着采 105 帧，使用 requestAnimationFrame 间隔。流畅档会降低内部渲染分辨率。帧率受刷新率限制，P95 是第 95 百分位帧间隔。','',
 '| 校区 | 画质 | 平均帧率 | P95 毫秒 | 最大绘制三角面计数 | WebGL 错误码 |','|---|---|---:|---:|---:|---:|'])
for k,q,d in bench:report.append(f"| {k.upper()} | {['流畅','标准','精细'][q]} | {d['fps']} | {d['p95_ms']} | {d['triangles']:,} | {d['webgl']} |")
report.extend(['','复现实验可参阅 [README](README.md) 及源码中的 qa 目录。外部参照、误差与建模限制在 [SOURCES](SOURCES.md)。'])
(out/'验证报告.md').write_text('\n'.join(report)+'\n',encoding='utf8')
print('Summary and reference notes ready')
