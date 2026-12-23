"""Last XDU update. Reconcile official dormitory plans with the OSM polygons.
Heights are floor conversions. Inferred names within a project are descriptive.
"""
from additions import *
sys.path.insert(0,'libs')
from shapely.geometry import Point,Polygon,LineString
from shapely.ops import unary_union
campus='https://jjc.xidian.edu.cn/info/1039/'
def project(x,z,ox=0,oz=0):return [round(ox+cos(.48)*x-sin(.48)*z,2),round(oz+cos(.48)*z+sin(.48)*x,2)]
def update():
 d=read('xdu')
 d['b']=[b for b in d['b'] if not str(b['id']).startswith('xdu-23')]
 d['roads']=[p for p in d['roads'] if p[5]!='residence_walk']
 index={b['id']:b for b in d['b']}
 add=[]
 for bid,p,part in [(1434536793,2,'西楼'),(1434536794,2,'东楼'),(1434536795,1,'西楼'),(1434536796,1,'东北楼'),(1434536797,1,'东南楼')]:
  b=index[bid];add.append(b)
  h,l=(26.8,8) if p==1 else (21.1,6)
  t='研究生公寓'+('一期' if p==1 else '二期')
  b.setdefault('preSurvey',{i:b[i] for i in ('h','l','s','n')})
  b.update(n=t+' · '+part,alias=t+' 海棠 '+('18 19 20' if p==1 else '21 22')+' 研究生宿舍',h=h,l=l,s=4,phase=p,
   method='Xidian university project brief, '+str(l)+' floors. Assignment by footprint group. Height estimated from floor count.',
   sourceUrl=campus+('2128.htm' if p==1 else '2348.htm'),azimuth=.48)
 for bid,name in [(1434612415,'南塔'),(1434612416,'北塔')]:
  b=index[bid]
  b.setdefault('preSurvey',{i:b.get(i) for i in ('h','l','s','n','method','a')})
  b.setdefault('osmEnvelope',b['p'][0])
  b.update(n='单身教师公寓项目 · '+name,alias='教师公寓 单身宿舍 教职工 学生宿舍 教师学生公寓 双塔',l=17,h=53.8,s=4,phase=3,
           method='Two mapped blocks match the campus site plan, interpreted as the two dormitory towers. Model depth estimated from published floor area. Height converted from 17 floors.',
           sourceUrl=campus+'2138.htm',azimuth=.48,sourceLabel='总平面推定位置 · 校方公布层数')
  b['p']=[[project(u,v,b['x'],b['z']) for u,v in ((-21,-8.84),(21,-8.84),(21,8.84),(-21,8.84))]]
  b['a']=round(Polygon(b['p'][0]).area)
  add.append(b)
 # Two bright parallel roofs, opposite the hospital. Width and total floor
 # plate are constrained by Xidian's drawing and 46,200.69 m² / 11 storeys.
 for sub,name,x,z in [('north','北楼',13,-59),('south','南楼',10,-5.92)]:
  w=46.35
  p=[[-w,-11.37],[w,-11.37],[w,11.37],[-w,11.37]]
  if sub=='north':p[3:]=[[-w+11.34,11.37],[-w+11.34,16.26],[-w,16.26]]
  b=local_shape('xdu-23-'+sub,'23 号学生公寓 · '+name,'res',*project(x,z,692,-170),p,.48,11,35.5,campus+'2581.htm',
    'Xidian project site plan, 11 floors. Paired buildings fitted to the hospital, street network and the two parallel roofs in Sentinel-2. Position and elevation approximate.',4)
  b.update(alias='竹园 长安校区 23号公寓 23#学生公寓 二十三号学生公寓 新公寓 研究生公寓',
    sourceLabel='图纸及卫星图估位 · 校方公布层数',phase=4)
  d['b'].append(b);add.append(b)
 for sub in [[[-40,6],[-40,-28],[62,-28],[62,16]],[[-46,-28],[-40,-28]],[[14,-46],[14,-28]],[[10,-18],[10,-28]],[[10,5.53],[10,18]],[[65,-114],[65,-27],[62,-27]]]:
  d['roads'].append(['walk',3.51,[project(x,z,692,-170) for x,z in sub],0,'','residence_walk'])
 shapes=[Polygon(b['p'][0]) for b in add]
 campusMask=unary_union(shapes)
 b=index[1434536794]
 fore=Polygon([project(x,z,b['x'],b['z']) for x,z in [(-37,12.7),(35,12.7),(35,41.28),(-37,41.28)]])
 campusMask=unary_union((campusMask,fore))
 for b,p in zip(add,shapes):
  print(b['n'],b['x'],b['z'],b['a'],b['l'],'road overlaps',len([1 for t,w,v,*_ in d['roads'] if t in ('road','walk') and LineString(v).intersects(p.buffer(-.4))]))
 for tag in ('trees','benches','bush','rocks'):
  source=d if tag=='trees' else d['gardens']
  before=len(source[tag])
  mask=campusMask.buffer(3.79)
  source[tag]=[t for t in source[tag] if not mask.contains(Point(*t[:2]))]
  print('Excluded',before-len(source[tag]),tag)
 for z in [18.15,27.35,36.41]:
  for x in [-36.11,31.25]:
   X,Z=project(x,z,b['x'],b['z']);d['trees'].append([X,Z,67,1])
 Path('web/xdu.js').write_text('window.maps.xdu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
