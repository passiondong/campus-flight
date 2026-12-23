"""Compare building height evidence against known levels, with overlap tests in metres."""
from check import *
import numpy as np
sys.path.insert(0,'libs')
from shapely.geometry import Polygon
from shapely import STRtree, contains_xy
from shapely.ops import unary_union
from rasterio.warp import transform
from collections import Counter
def poly(rings):
 return Polygon(rings[0],rings[1:]).buffer(0)
def read_globe(k):
 hs,rings=zip(*json.load(open('raw/'+k+'_glob.json')))
 ps=[poly(rr) for rr in rings]
 return hs,ps,STRtree(ps)
def evaluate_globe(p,hs,ps,tree):
 info=[]
 for j in tree.query(p):
  r=ps[j];a=r.intersection(p).area
  if a>max(p.area*.01,r.area*.04):
   info.append([a,hs[j],a/(p.area+r.area-a)])
 if not info:return None
 a,h,s=np.array(info).T
 return [round(np.average(h,weights=a),1),round(min(1.,a.sum()/p.area),2),round(s.max(),2),len(h)]
def read_tiles(k):
 tiles=[]
 for path in sorted(Path('raw').glob(k+'_open*.npz')):
  d=np.load(path);tiles.append((d['data'],d['affine']))
 return tiles
def evaluate_open(p,lon,lat,mx,my,tiles):
 x,z,r,b=p.bounds
 X,Z=np.meshgrid(np.arange(x+.5,r,1.5),np.arange(z+.5,b,1.5))
 inner=p.buffer(-1.8)
 if inner.area<.45*p.area:inner=p
 mask=contains_xy(inner,X,Z)
 if mask.sum()<12:return
 x,y=transform('EPSG:4326','EPSG:32648',(lon+X[mask]/mx).tolist(),(lat-Z[mask]/my).tolist())
 vals=[]
 for data,a in tiles:
  i=np.floor((np.array(x)-a[2])/a[0]).astype(int);j=np.floor((np.array(y)-a[5])/a[4]).astype(int)
  valid=(i>=0)&(j>=0)&(j<data.shape[1])&(i<data.shape[2])
  if valid.any():vals.append(data[:,j[valid],i[valid]])
 if not vals:return
 v,c=np.concatenate(vals,axis=1)
 good=(c>.49)&(v>1.)
 if good.sum()<8:return
 a,h,b=np.percentile(v[good],[20,50,80])
 return [round(h.item(),1),round(float(good.sum()/len(x)),2),round(a.item(),1),round(b.item(),1)]
def main(k):
 d=read(k);globe=read_globe(k);tiles=read_tiles(k)
 out={}
 for b in d['b']:
  if b['a']<60 or b['k']=='cover':continue
  p=poly(b['p'])
  if not p.area:continue
  gl=evaluate_globe(p,*globe)
  ob=evaluate_open(p,d['lon'],d['lat'],d['mx'],d['my'],tiles) if tiles else None
  if gl or ob:out[b['id']]=[gl,ob]
 print(k,len(tiles))
 Path('raw/'+k+'heights.json').write_text(json.dumps(out,separators=(',',':')))
 for j,method in enumerate(['GloBFP','OB-2023']):
  rows=[]
  for b in d['b']:
   u=out.get(b['id'],[None,None])[j]
   if u and u[1]>.48 and b['i'] and b['a']>=150:
    rows.append((b['h'],u[0],b['s'],b['k'],b['n'][:25]))
  if not rows:continue
  print(method,dict(Counter(row[2] for row in rows)))
  for source in [(1,2),(3,),(0,)]:
   result=np.array([[a,b] for a,b,s,t,n in rows if s in source and t!='small'])
   if len(result)>3:
    diff=result[:,1]-result[:,0]
    print(k,method,source,len(diff),'means',np.round(np.mean(result,axis=0),1),'MAE,med,90%',np.round([np.mean(abs(diff)),np.median(abs(diff)),np.percentile(abs(diff),90)],1),'corr',round(np.corrcoef(result.T)[0,1],2))
if __name__=='__main__':
 for k in sys.argv[1:] or ['xdu','seu','nus','ntu']:main(k)

