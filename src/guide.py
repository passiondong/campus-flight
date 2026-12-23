"""Bundle the offline interactive guide. The web player itself needs only pack.py."""
from pathlib import Path
import json,csv,shutil
release=Path('release')
meta=json.loads((release/'data/index.json').read_text(encoding='utf8'))
def compact(o):
 return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
template=Path('guide-template.html').read_text(encoding='utf8')
records=[]
with (release/'data/buildings.csv').open(encoding='utf-8-sig') as f:
 for r in csv.DictReader(f):
  records.append([r['campus'],r['scene_id'],r['name'],r['name_alt'],float(r['height_m']),int(r['levels_model']),r['height_source'],r['model_type'],r['keywords'],r['state'],int(r['footprint_m2']),r['roof_rgb'],r['model_id']])
registry=Path('registry.js').read_text(encoding='utf8').replace('/*BLOCKS*/',compact(records))
template=template.replace('/*REGISTRY*/',registry).replace('/*THEME*/','/*THEME*/'+Path('registry.css').read_text(encoding='utf8'))
if not Path('qa/weather-xdu-summer-day.jpg').is_file():
 from season_test import inspect_seasons
 inspect_seasons(release)
for k,r in meta['maps'].items():
 for tag in ('summer-day','winter-day','winter-gold','summer-night'):
  fn=k+'-'+tag+'.jpg'
  shutil.copyfile(Path('qa/weather-'+fn),release/'preview'/fn)
 for variant in ['summer','winter']+['s'+str(i+1) for i in range(len(r['campus']['poi']))]+['f'+str(i+1) for i in range(len(r['flights']))]:
  assert (release/'preview'/(k+'-'+variant+'.jpg')).is_file()
 r['size']=round((release/'models'/(k+'.glb')).stat().st_size/1e6)
(release/'使用说明.html').write_text(template.replace('/*THEME*/',Path('guide.css').read_text(encoding='utf8')).replace('/*META*/',compact(meta['maps'])),encoding='utf8')
print('Built guide')
