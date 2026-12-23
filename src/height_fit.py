"""Cross-check Open Buildings height signals with local OSM on held-out spatial blocks.
No measured heights or level counts are replaced by these predictions.
"""
from check import read,Path,json
import numpy as np
from math import *
def prior(b):
 k,a=b['k'],b['a']
 if k=='res':return 18.9
 if k=='gym':return 18.
 if k in ('small','cover'):return 3.5
 if 'canteen' in b['n'].lower():return 8.2
 return 8.2 if a<300 else 12.3 if a<1050 else 20.5
def robust(X,y,test):
 w=np.ones(len(y))
 for _ in range(6):
  reg=np.diag([0.]+[3.]*(X.shape[1]-1))
  coef=np.linalg.solve(X.T@(X*w[:,None])+reg,X.T@(y*w))
  w=np.minimum(1.,.26/(np.abs(X@coef-y)+1e-6))
 return test@coef
def build(k):
 d=read(k);data=json.loads(Path('raw/'+k+'heights.json').read_bytes())
 rows=[]
 for b in d['b']:
  gl,ob=data.get(str(b['id']),[None,None])
  # Several named polygons may share a parent relation. Use unambiguous shapes only.
  if b['id']==-20216893:continue
  if not b['i'] or not ob or ob[1]<.48 or b['a']<150 or b['k'] in ('small','cover') or b['id'] in [140087728,141906024,141907010,141907104]:continue
  h,o,lo,hi=ob;P=prior(b)
  if h<3:continue
  match=gl and gl[1]>.60 and gl[2]>.43
  x,z=b['x'],b['z']
  ix=round((x/d['r']+1)*(d['g']-1)*.5);iz=round((z/d['r']+1)*(d['g']-1)*.5)
  ground=d['ht'][iz*d['g']+ix]*.1
  rows.append((b,[(1.),log(h/20),log(b['a']/1450),+(b['k']=='res'),o-.7,(hi-lo)/h,ground/20,log(gl[0]/20) if match else 0, int(bool(match))],P,(floor(x/220)*11+floor(z/220)*7)%5,ob,gl))
 return rows
def fit(rows,verbose=False):
 X=np.array([r[1] for r in rows])
 ht=np.array([r[0]['h'] for r in rows]);P=np.array([r[2] for r in rows])
 folds=np.array([r[3] for r in rows])
 reliable=np.array([r[0]['s'] in (1,2) for r in rows])
 def score(name,pred):
  err=abs(ht-pred)[reliable]
  if verbose:print(name,len(err),np.round([err.mean(),np.median(err),np.percentile(err,90)],2))
 score('type',P)
 results={}
 for nf in (2,4,7,9):
  use=X[:,:nf]
  predicted=np.zeros_like(ht)
  for f in range(5):
   train=(folds!=f)&reliable;test=(folds==f)
   predicted[test]=np.exp(robust(use[train],np.log(ht[train]),use[test]))
  score(nf,predicted);score('blend',predicted*.72+P*.28)
  if nf==4:
   results['estimated']=np.exp(robust(use[reliable],np.log(ht[reliable]),use[~reliable]))
 return [(r[0],r[4],r[5],round(float(p),1)) for r,p in zip([t for t,v in zip(rows,reliable) if not v],results['estimated'])]
if __name__=='__main__':
 for k in ('nus','ntu'):
  print(k)
  for b,ob,gl,p in fit(build(k),True):
   if b['a']>800:print(b['id'],b['n'][:18],b['h'],p,ob[0],gl[0] if gl else None)

