"""Concept reconstruction of SEU Engineering Research Complex (in construction).
Architectural rendering, road context and 2026 Sentinel-2 shadows constrain the
plan. The part layout and terrace elevations are visual estimates.
"""
from additions import *
sys.path.insert(0,'libs')
from shapely.geometry import Polygon,Point,LineString
source='https://swin.cscec.com/xwzx/xwkx/202408/3812072.html'
def insert():
 d=read('seu');bid='seu-engineering'
 xmin,zmin=-368,311
 a=-.065
 outer=[[-95,-74],[-52,-112],[-15,-112],[19,-73],[19,-60],[51,-31],[59,-34],[87,-12],[88,78],[52,102],[-9,102],[-95,28]]
 plan=local_shape(bid,'工科综合科研大楼','university',xmin,zmin,outer,a,11,47.7,source,'Construction partner 2024 · maximum structure height 47.7 m, top of tower frame 85 m',5)
 plan.update(alias='新工科 工科综合科研楼 工科楼 观光塔 Engineering Research Complex',zh='工科综合科研大楼 · 设计复原',tower=85,
             design=True,referenceNotes='Indicative reconstruction from ACCTN architectural rendering. Construction site in 2026. Heights concern the design.',
             designUrl='https://www.acctn.com/casexq.html?content=258',progressUrl='https://jbjsc.seu.edu.cn/2026/0702/c18723a575430/page.htm')
 plan['wings']=[
  [[-94,-24],[-94,-73],[-53,-112],[-15,-112],[17,-73],[17,-38],[-3,-38],[-4,-59],[-25,-87],[-46,-87],[-69,-66],[-69,-41],[-45,-15],[-71,-7]],
  [[33,-9],[55,-34],[86,-11],[87,77],[52,102],[-9,102],[-42,72],[-34,48],[-12,54],[4,77],[40,77],[61,60],[61,7]],
  [[-94,-39],[-65,-31],[-63,14],[-33,39],[-41,69],[-94,26]],
  [[0,-44],[15,-51],[39,-41],[54,-29],[41,-14],[25,-26],[1,-36]]
 ]
 d['b']=[b for b in d['b'] if b['id']!=bid]+[plan]
 mask=Polygon(plan['p'][0])
 print('Site envelope',mask.area,'m2, flagged roads:',[(n,r) for r,w,p,_,n,c in d['roads'] if r in ('road','walk') and mask.intersects(LineString(p))])
 for k in ('trees','bush','benches'):
  table=d if k=='trees' else d['gardens']
  old=len(table[k])
  table[k]=[t for t in table[k] if not mask.contains(Point(t[:2]))]
  print(k,old-len(table[k]))
 print('Other buildings intersecting:',[b['id'] for b in d['b'] if b['id']!=bid and Polygon(b['p'][0]).intersects(mask)])
 Path('web/seu.js').write_text('window.maps.seu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':insert()
