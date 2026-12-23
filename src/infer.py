from heights import *
from check import read
from shapely import contains_xy
from shapely.geometry import Polygon
def sample(k):
 d=read(k); tile={'xdu':'X109Y35','seu':'X119Y31'}[k]
 with rio.open('raw/'+tile+'.tif') as r:
  x,y=dict(sites(r))[k]
  w=from_bounds(x-1800,y-1800,x+1800,y+1800,r.transform).round_offsets().round_lengths()
  a=r.read(1,window=w)
  x,y=rio.transform.xy(r.window_transform(w),*np.indices(a.shape).reshape(2,-1))
  xx,zz=transform(r.crs,'EPSG:4326',x,y)
  xx=(np.array(xx)-d['lon'])*d['mx'];zz=(d['lat']-np.array(zz))*d['my']
  rows=[]
  for b in d['b']:
   if not b['i']:continue
   p=Polygon(b['p'][0],b['p'][1:])
   vals=a.ravel()[contains_xy(p,xx,zz)]
   if not len(vals):continue
   q=vals[np.isfinite(vals)]
   if len(q)<3:continue
   med,hi=np.percentile(q,[50,85])
   rows.append([b['id'],b['n'],b['k'],b['a'],b['h'],b['s'],round(med,1),round(hi,1),round(len(q)/len(vals),2),len(q)])
  Path('raw/'+k+'cal.json').write_text(json.dumps(rows,ensure_ascii=False),encoding='utf8')
  print(k,len(rows))
  for r in sorted(rows,key=lambda i:-i[3])[:22]:print(*r[1:])
  truth=[r for r in rows if r[5]==1]
  if truth:print('validation mean absolute difference (median,85pct)',len(truth),np.mean([[abs(r[4]-r[f]) for f in [6,7]] for r in truth],axis=0))
for k in ['xdu','seu']:sample(k)

