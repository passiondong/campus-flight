"""Small-scale campus-specific adjustments. Run after calibrate.py and compare.py."""
from check import *
from collections import Counter
from height_fit import fit,build
from statistics import median
import re
# Storeys verified in public project records. Metres per storey remain estimates.
SLEB='https://sleb.sg/Building/BuildingDetail?BuildID='
documented={
 141912974:(15,4.3,SLEB+'299'),141912946:(6,4.4,SLEB+'903'),
 141912951:(7,4.4,SLEB+'195'),141910273:(5,4.4,SLEB+'901'),
 141913023:(5,4.7,SLEB+'911'),
 1060426986:(8,4.5,'https://www.nus.edu.sg/alumnet/thealumnus/issue-128/community/alumni-happenings/details/E7-Engineering%27s-New-Home')
}
def adjust(k):
 d=read(k)
 remote=json.loads(Path('raw/'+k+'heights.json').read_bytes())
 cn=Path('raw/'+k+'cal.json')
 cnbh={r[0]:r for r in json.loads(cn.read_bytes())} if cn.exists() else {}
 values={}
 if k in ('nus','ntu'):
  values={b['id']:(ob,h) for b,ob,gl,h in fit(build(k))}
 for b in d['b']:
  if not b['i']:continue
  t=b['id'];g,o=remote.get(str(t),[None,None])
  prior={w:b[w] for w in ['n','k','s','h','l']}
  if t in documented:
   l,step,url=documented[t]
   if b['s']==2:b['rawMap']=b['h']
   b.update(l=l,h=round(l*step,1),s=4,method='documented storeys',sourceUrl=url)
  if t==140087728:
   # The height tag on S14 is incompatible with its five mapped levels.
   b.update(h=20.5,l=5,s=1,rawMap=b['h'])
  if not b['s'] and t in values and t not in (49968763,83889088,83889089,83889090,163560748) and not re.search('Pavilion|Water Tank|Auditorium',b['n'],re.I):
   ob,h=values[t]
   if ob[1]>.57 and ob[3]-ob[2]<max(10,ob[0]*.51):
    # Do not extrapolate single large/ambiguous signals to small buildings.
    adjust=.80 if ob[1]>.77 else .57
    if b['a']<385:adjust*=.55
    if b['k']=='gym':adjust*=.66
    if b['n'].startswith('LT '):h=min(h,14.6)
    h=round(b['h']*(1-adjust)+min(b['h']*1.7,h)*adjust,1)
    b.update(h=h,s=3,remote=ob[0],method='OB-2023 calibrated',l=max(1,round(h/({'res':3.3,'gym':5.3}.get(b['k'],4.1)))))
  # The two residential groups along the south side appear as "building=yes" on the map.
  if k=='xdu' and not b['n'] and b['z']>150 and (1183390326<=t<=1183390340 or 1434612369<=t<=1434612418):
   arr=[];b['k']='res'
   if t in cnbh and cnbh[t][-2]>.48:arr.append(cnbh[t][6])
   if g and g[1]>.50 and g[2]>.28:arr.append(g[0])
   typical=26.5 if b['x']<-259 else 22.6
   if arr:
    u=median(arr);h=round(.66*u+.34*typical,1)
    b.update(h=h,l=max(5,round(h/3.06)),s=3,remote=round(u,1),method='CNBH / 3D-GloBFP residential')
   else:b.update(h=typical,l=round(typical/3.06),s=0,method='neighbouring residential units')
  if k=='seu' and not b['s'] and g and g[1]>.62 and g[2]>.50 and b['k']=='edu' and b['a']>=580 and not re.search('门$|馆$|食堂|餐厅',b['n']):
   if g[0]>.6*b['h'] and g[0]<1.68*b['h']:
    h=.53*b['h']+.47*g[0]
    b.update(h=round(h,1),l=round(h/4.1),s=3,remote=g[0],method='3D-GloBFP and type')
  if any(b[key]!=value for key,value in prior.items()) and 'original' not in b:b['original']=prior
 print(k,Counter(b['s'] for b in d['b'] if b['i']),Counter(b.get('method') for b in d['b'] if b['i']))
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in ['xdu','seu','nus','ntu']:adjust(k)

