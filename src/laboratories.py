"""Register the two Xidian research buildings to the mapped dormitories.
Scale and tilt come from adjacent buildings west of the 554 x 404 project
drawing. Roof outlines follow the project drawings and 2026 satellite check.
"""
from graduate import *
import numpy as np
def update():
 d=read('xdu')
 d['b']=[b for b in d['b'] if not str(b['id']).startswith('xdu-lab-')]
 d['roads']=[r for r in d['roads'] if r[5]!='research_lane']
 records={b['id']:b for b in d['b']}
 refs=[(1434612372,71,63),(1434612373,71,110),(1183390329,78,166),(1183390330,81,210),(1183390337,81,261),(1183390338,81,308)]
 p=np.array([complex(x,z) for _,x,z in refs]);q=np.array([complex(records[t]['x'],records[t]['z']) for t,_,_ in refs])
 a,c=np.linalg.lstsq(np.stack([p,np.ones_like(p)],axis=1),q,rcond=None)[0]
 print('Control RMS (m)',round(float(np.mean(abs(p*a+c-q)**2)**.5),3),'m/px',round(float(abs(a)),4))
 def register(x,z):
  u=complex(x,z)*a+c
  return round(float(u.real),2),round(float(u.imag),2)
 x,z=register(247.7,169.6)
 t,u=register(203.5,242.7)
 def offset(i,j):return project(i,j,x,z)
 def quad(w,h):return [[-w,-h],[w,-h],[w,h],[-w,h]]
 future=[[-37.3,-23.4],[37.3,-23.4],[37.3,23.4],[19.75,23.4],[19.75,-5.9],[-19.75,-5.9],[-19.75,23.4],[-37.3,23.4]]
 test=[[-29.9,-37.93],[29.9,-37.93],[29.9,-20.35],[5.24,-20.35],[5.24,20.35],[29.9,20.35],[29.9,37.93],[-29.9,37.93],[-29.9,20.35],[-13.05,20.35],[-13.05,-20.35],[-29.9,-20.35]]
 add=[]
 for i,name,alias,lx,lz,pts,link,h in [('future','未来信息科技创新研究大楼','未来信息大楼 微电子学院 集成电路学部 未来楼 创新研究大楼',x,z,future,'2378.htm',52.2),
   ('test','测试分析中心大楼','分析测试中心 测试大楼 实验室',t,u,test,'2511.htm',51.7)]:
  b=local_shape('xdu-lab-'+i,name,'edu',lx,lz,pts,.48,11,h,campus+link,
    '11 storeys per Xidian. Height estimated. Site aligned to 6 mapped blocks west of the official drawing, checked against 2026 imagery. Exterior design approximation.',4)
  b.update(alias=alias,sourceLabel='校方总平面估位 · 楼层换算',designModel=True)
  add.append(b)
 b=local_shape('xdu-lab-roof','训练馆南侧浅色屋顶','small',320.9,503.9,quad(49.4,29.3),.48,1,12.4,
 'https://registry.opendata.aws/sentinel-2-l2a-cogs/', 'Bright roof just south of the sports hall on two 2026 Sentinel-2 scenes. Generic enclosure, identity and height unknown.',0)
 b.update(alias='训练馆南侧 影像估位',sourceLabel='影像估位 · 用途未核实 · 估高')
 add.append(b)
 for v in add:
  sh=Polygon(v['p'][0])
  print(v['n'],v['x'],v['z'],v['a'],'in border',sh.within(Polygon(d['border'][0][0])), 'overlaps',[(o['id'],o['n']) for o in d['b'] if sh.intersects(Polygon(o['p'][0]))],[(r[0],r[5]) for r in d['roads'] if sh.intersects(LineString(r[2]))])
  d['b'].append(v)
 # Ground links are plausible pedestrian circulation, not surveyed streets.
 for pts in [[[-51,-95],[-51,-32],[-51,38],[-51,144],[41,144],[41,37],[48,37],[48,-33],[-51,-33]],
   [[-51,38],[41,38]],[[-51,93],[-18,93]],[[-51,86],[-102,87]],[[41,93],[4,93]],
   [[-2,38],[-2,6]],[[41,7],[49,7]],[[-51,-95],[26,-95],[26,-153]]]:
  d['roads'].append(['walk',4.05,[offset(i,j) for i,j in pts],0,'','research_lane'])
 zone=unary_union([Polygon([offset(i,j) for i,j in [(-55,-40),(55,-40),(56,151),(-55,151)]]),Polygon(b['p'][0]).buffer(5)])
 for tag in ('trees','benches','bush','rocks'):
  source=d if tag=='trees' else d['gardens']
  before=len(source[tag])
  source[tag]=[t for t in source[tag] if not zone.contains(Point(*t[:2]))]
  print('Removed under new models',before-len(source[tag]),tag)
 for i in range(10):
  for dx in [-44.72,35.6]:
   if dx>0 and i<4:continue
   dz=-24.1+i*17.71
   if abs(dz-93)<7 or abs(dz-38)<7:continue
   d['trees'].append([*offset(dx,dz),70+i*7%29,1])
 for i in range(6):
  for dz in [31.42,45.2]:
   if i in (2,3):continue
   d['trees'].append([*offset(-36.2+13.24*i,dz),58+i*6%15,1])
 Path('web/xdu.js').write_text('window.maps.xdu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
