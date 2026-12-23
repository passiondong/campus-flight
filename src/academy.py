"""Zhongshan Academy remains a schematic reconstruction. The official progress
reports confirm Buildings 1–5, not the exact footprints or eaves heights."""
from check import *
def update():
 d=read('seu')
 b=next(b for b in d['b'] if b['id']==1488713409)
 b.setdefault('preSurvey',{a:b[a] for a in ('h','l','s','n')})
 b.update(zh='钟山书院 · 院落示意',alias='松氲苑 东大论坛 Zhongshan Academy 生态岛',h=14.6,l=2,s=0,
  azimuth=-.065,concept=True,
  sourceLabel='五栋围合院落 · 布局和高度为示意',
  sourceUrl='https://www.seu.edu.cn/2023/0621/c124a449349/page.htm',
  progressUrl='https://jbjsc.seu.edu.cn/2025/1103/c44715a544605/page.htm',
  method='SEU confirms five buildings and garden courts. Roof sectors inferred from two Sentinel-2 views. Layout, storeys and heights schematic.')
 def world(x,z):
  return [round(b['x']+x*cos(-.065)-z*sin(-.065),2),round(b['z']+x*sin(-.065)+z*cos(-.065),2)]
 d['roads']=[p for p in d['roads'] if p[5]!='academy_walk']
 for route in [[(-6,45),(-6,54),(4,60),(26,60),(41,58),(55,57)],[(-6,54),(-31,56),(-49,54),(-59,42),(-61,23),(-61,-18),(-58,-43),(-51,-59),(-20,-65),(17,-67),(45,-56),(52,-30),(54,-5),(54,13),(51,41),(41,58)]]:
  d['roads'].append(['walk',3.48,[world(x,z) for x,z in route],0,'','academy_walk'])
 Path('web/seu.js').write_text('window.maps.seu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
