"""Restore roads visible below COM3, public names and building evidence."""
from check import *
def update():
 d=read('nus')
 raw=json.loads(Path('raw/nus.json').read_text(encoding='utf8'))['elements']
 parts={r['id']:r for r in raw if r['type']=='way' and r['id'] in (644246500,1167145244)}
 nodes={i for r in parts.values() for i in r['nodes']}
 pts={r['id']:[round((r['lon']-d['lon'])*d['mx'],1),round((d['lat']-r['lat'])*d['my'],1)] for r in raw if r['type']=='node' and r['id'] in nodes}
 d['roads']=[p for p in d['roads'] if p[4]!='Research Link' or p[3]!=2]
 for w in parts.values():
  p=[pts[i] for i in w['nodes']]
  print(w['id'],p)
  d['roads'].append(['road',6.5 if w['tags']['lanes']=='2' else 3.2,p,2,'Research Link','service'])
 lookup={b['id']:b for b in d['b']}
 lookup[-15780831].update(alias='Sea Building School of Computing COM 3 计算机学院 计算机三号楼',zh='COM3 · Sea Building',sourceUrl='https://www.laudarchitects.com/nus-com3-1',method='Six levels from OSM confirmed by LAUD. Terrace and internal levels inferred on the smoothed slope.')
 for bid,name in [(140087580,'李光前翼'),(140087584,'陈振传翼')]:
  b=lookup[bid]
  b.update(alias='University Hall UHall Administration 国大行政楼 行政中心 '+name,sourceUrl='https://tanchintuan.com/wp-content/uploads/2014/10/NUS-Devt-Yearbook-01.10.2007.pdf',method='OSM 5 levels. Seven levels for the complex in a 2007 NUS yearbook. The estimated height is above the upper ground datum.',complexLevels=7)
 Path('web/nus.js').write_text('window.maps.nus='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
