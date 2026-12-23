"""Bake conservative height corrections, preserving mapped level/height evidence."""
from check import *
from collections import Counter
import re
def main(k):
 d=read(k);file=Path('raw/'+k+'cal.json')
 est={r[0]:r for r in json.loads(file.read_text(encoding='utf8'))} if file.exists() else {}
 f=Path('raw/'+k+'parts.json')
 components=json.loads(f.read_text(encoding='utf8')) if f.exists() else {}
 for b in d['b']:
  if 'original' in b:
   b.update(b.pop('original'))
  for key in ['method','sourceUrl','remote','rawMap','certainty']:b.pop(key,None)
  old={i:b[i] for i in ['n','k','s','h','l']}
  if b['s']==2 and b['l']>1 and b['h']/b['l']>6.4:
   b.update(s=1,h=round(b['l']*4.1,1))
  if b['id']==290903205:b['n']='图书馆西侧建筑（名称待核）'
  if b['id']==389084380:b.update(h=38.3,s=5,method='Published architectural height',sourceUrl='https://lkaaarchitecturalreferences.wordpress.com/wp-content/uploads/2018/05/heatherwick_singapore-university.pdf#page=4')
  if b['id']==1434552854:b.update(n='远望谷体育馆 · 大金碗',l=2,k='gym',h=23.6,s=5,method='Xidian / architectural height',sourceUrl='https://jjh.xidian.edu.cn/info/1108/1014.htm')
  if b['id']==1434552862:b.update(n='远望谷体育馆 · 训练馆',l=2,k='gym',h=13)
  if b['id']==630686644:b.update(h=30.5,l=3)
  if b['id']==300030310:b.update(h=33,l=6)
  if b['id']==158043094:b.update(h=35,l=7)
  if b['id']==54619794:b.update(h=25.2,l=7,s=1)
  if b['id']==49968763:b.update(h=22,l=4,s=0)
  if re.search('食堂|餐厅|行政楼|行政辅楼|信远楼|水房',b['n']):
   b['k']='edu'
   if b['s']==1:b['h']=round(b['l']*4.2,1)
   elif b['s']==0:b.update(h=4.1*(5 if b['a']>4800 else 3),l=5 if b['a']>4800 else 3)
  row=est.get(b['id'])
  if not b['s'] and row and row[-2]>=.55 and row[-1]>=7 and b['id'] not in [1434552854,1434552862,158043094,300030310,630686644,300020024] and b['k'] not in ['small','cover','gym'] and b['a']>=580 and not re.search('门$|亭$',b['n']):
   raw=row[6]
   # Blend median of valid cell centres with the prior, cap implausible floor heights.
   t=.66 if row[-1]>12 else .5
   if b['k']=='res':t=.42
   if b['h']<10 and raw>16:t=.39
   new=round((1-t)*b['h']+raw*t,1)
   levels=max(1,round(new/(3.35 if b['k']=='res' else 4.13)))
   b.update(h=new,l=levels,s=3,remote=raw)
  if b['id']==-15522104:b['zh']='Gaia · 南洋商学院'
  if b['id']==389084380:b['zh']='蜂巢 · UOB Innovation Hub'
  if b['id']==49968559:b['zh']='艺术、设计与媒体学院 ADM'
  if b['id']==54583490:b['zh']='中央图书馆'
  if b['id']==54619794:b['zh']='李光前自然历史博物馆'
  if b['id']==54583930:b['zh']='大学文化中心'
  if k=='xdu' and b['k']=='res' and b['i'] and b['z']>250 and not b['n'] and not b['s']:b.update(h=19.2,l=6)
  ps=components.get(str(b['id']),[])
  if ps:
   highest=max(ps,key=lambda part:part['h'])
   b.update(parts=ps,h=highest['h'],l=highest['l'],s=highest['s'])
  b['h']=round(b['h'],1)
  if any(b[i]!=v for i,v in old.items()):b['original']=old
 print(k,Counter(b['s'] for b in d['b'] if b['i']))
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
for k in ['xdu','seu','nus','ntu']:main(k)

