"""Offline footprint interchange in GeoJSON, plus CSV and documentation.
Run after metadata.collect. The full campus database is in web/{campus}.js.
"""
import sys,csv,json
from pathlib import Path
from collections import Counter
sys.path.insert(0,'libs')
from shapely.geometry import Polygon,MultiPolygon,shape
from shapely.geometry.polygon import orient
from shapely.validation import make_valid
from check import read
classes=['体量估算','地图楼层换算','地图高度标注','遥感辅助估算','公开资料换算','公开建筑高度']
titles={'xdu':'西安电子科技大学南校区','seu':'东南大学九龙湖校区','nus':'新加坡国立大学肯特岗校区','ntu':'南洋理工大学云南园校区'}
license_url='https://opendatacommons.org/licenses/odbl/1-0/'
data_url='https://www.openstreetmap.org/copyright'
note='© OpenStreetMap contributors, ODbL 1.0. Additional estimates, corrections and manual reconstructions documented in SOURCES.md.'
def pieces(poly):
 if poly.geom_type=='Polygon':yield poly
 elif hasattr(poly,'geoms'):
  for x in poly.geoms:yield from pieces(x)
def export_data():
 docs=json.loads(Path('qa/scenes.json').read_text(encoding='utf8'))
 out=Path('release/data');out.mkdir(exist_ok=True,parents=True)
 rows=[];summary={};campus=[];pois=[];repairs=[]
 for k,title in titles.items():
  d=read(k);scene=docs[k];details=scene['footprints']
  def ll(x,z):return [round(d['lon']+x/d['mx'],8),round(d['lat']-z/d['my'],8)]
  def geom(p,id_):
   poly=Polygon(p[0],p[1:])
   if not poly.is_valid:repairs.append((k,id_));poly=make_valid(poly)
   sets=[]
   for v in pieces(poly):
    v=orient(v,sign=-1.0) # the following conversion reverses Z
    llp=[[ll(x,z) for x,z in r.coords] for r in [v.exterior,*v.interiors]]
    if not Polygon(llp[0],llp[1:]).is_valid:
     llp=[[[d['lon']+x/d['mx'],d['lat']-z/d['my']] for x,z in r.coords] for r in [v.exterior,*v.interiors]]
    sets.append(llp)
   assert sets,(k,id_)
   result={'type':'Polygon','coordinates':sets[0]} if len(sets)==1 else {'type':'MultiPolygon','coordinates':sets}
   assert shape(result).is_valid,(k,id_)
   return result
  def feature(p,t,id_):return {'type':'Feature','id':id_,'geometry':geom(p,id_),'properties':t}
  def collection(name,features):return dict(type='FeatureCollection',name=name,attribution=note,copyright_url=data_url,license=license_url,features=features)
  for i,p in enumerate(d['border']):
   campus.append(feature(p,dict(code=k,university=title),k+str(i)))
  for i,p in enumerate(scene['campus']['poi']):
   name,x,z,dist,bearing,eye,look,*more=p
   props=dict(campus=k,stop=i+1,name=name,cameraRadius=dist,bearingFromSouth=bearing,eyeOffset=eye,aimOffset=look,notes=more[0] if more else '')
   pois.append(dict(type='Feature',id=f'{k}-stop-{i+1}',geometry=dict(type='Point',coordinates=ll(x,z)),properties=props))
  features=[];sources=Counter()
  if len(details)!=len(d['b']):raise ValueError(k+' snapshot mismatch')
  for i,(rec,m) in enumerate(zip(d['b'],details)):
   assert rec['id']==m['id']
   if not rec['i']:continue
   b={**rec,**m};id_=b['id'];mid=f'{k}-{i:04d}';x,z=b['x'],b['z']
   latlon=ll(x,z)
   kind='' if b.get('manual') else 'relation' if id_<0 else 'way'
   osm=('https://www.openstreetmap.org/'+kind+'/'+str(abs(id_))) if kind else ''
   if b.get('valley'):basis='相邻街区示意轮廓'
   elif b.get('manual'):basis='按影像或图纸估算轮廓'
   elif b.get('osmEnvelope'):basis='据地图及影像调整轮廓'
   else:basis='地图轮廓简化'
   if id_ in [314372011,1173229006,1148733066]:detail='已并入相邻建筑'
   elif b.get('valley'):detail='无线谷示意模型'
   elif b.get('parts'):detail='地图建筑分部'
   elif m.get('detailed'):detail='专用构件或家族模型'
   else:detail='通用建筑模型'
   sources[classes[b['s']]]+=1
   props=dict(scene_id=mid,campus=k,campus_name=title,name=b['n'] or b.get('zh') or '未命名建筑',name_alt=b.get('zh',''),
    model_id=id_,osm_type=kind,osm_url=osm,longitude=latlon[0],latitude=latlon[1],x_m=x,z_m=z,
    model_base_y_m=round(b['y']-b['h'],3),height_m=round(b['h'],3),tower_m=b.get('tower',''),levels_model=b['l'],
    footprint_m2=b['a'],height_source=classes[b['s']],source_note=b.get('sourceLabel',''),plan_source=basis,
    roof_rgb='#%06X'%b['roofRGB'] if b.get('roofRGB') else '',entry_approx=m.get('entryApprox',False),
    model_type=detail,category=b['k'],shelter_type=b.get("shelterType",""),entrance_count=m['gates'],parts=len(b.get('parts',[])),
    state='校外相邻街区示意' if b.get('valley') else '设计或施工阶段示意' if b.get('design') or b.get('designModel') else '',
    reference=b.get('sourceUrl',''),reference_other=b.get('referenceUrl','') or b.get('designUrl',''),
    notes=b.get('method',''),plan_notes=b.get('planNote',''),keywords=b.get('alias',''))
   features.append(feature(b['p'],props,mid))
   rows.append(props)
  file=out/(k+'.geojson')
  file.write_text(json.dumps(collection(title,features),ensure_ascii=False,separators=(',',':')),encoding='utf8')
  summary[k]={**{n:v for n,v in scene.items() if n!='footprints'},'heightSources':dict(sources),'satDate':d['satDate'],'winterSatDate':d.get('winterSatDate'),'osmCount':len(set(r['osm_url'] for r in rows if r['campus']==k and r['osm_url']))}
  print(k,len(features),summary[k]['osmCount'],len(features)-len(set(f['properties']['model_id'] for f in features)))
 for fn,features in [('boundary',campus),('stops',pois)]:
  (out/(fn+'.geojson')).write_text(json.dumps(collection(fn,features),ensure_ascii=False,separators=(',',':')),encoding='utf8')
 with (out/'buildings.csv').open('w',newline='',encoding='utf-8-sig') as f:
  w=csv.DictWriter(f,fieldnames=rows[0].keys())
  w.writeheader()
  for r in rows:
   w.writerow({k:("'"+v if isinstance(v,str) and v[:1] in ['=','+','-','@','\t','\r'] else v) for k,v in r.items()})
 (out/'index.json').write_text(json.dumps({'attribution':note,'license':license_url,'records':len(rows),'repairs':repairs,'maps':summary},ensure_ascii=False,indent=1),encoding='utf8')
 print(len(rows),'records,',len(pois),'stops,',len(repairs),'polygon repairs',repairs[:5])
if __name__=='__main__':export_data()
