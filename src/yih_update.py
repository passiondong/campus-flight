"""Cross-check Yusof Ishak House with NUS's published redesign.
Dimensions in the detailed exterior are illustrative, with local levels
following the slope from the north forecourt to the upper campus.
"""
from check import *
def update():
 d=read('nus')
 b=next(t for t in d['b'] if t['id']==54583491)
 b.setdefault('preSurvey',{k:b[k] for k in ('l','s','h')})
 b.update(zh='尤索夫伊沙楼',s=4,l=4,h=12.3,sourceUrl='https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/',
   referenceUrl='https://cde.nus.edu.sg/arch/cdig/cdig-yusof-ishak-house/',
   alias='YIH NUSSU Student Commons 学生活动中心 学生之家 尤索夫伊沙屋',sourceLabel='坡地四层空间 · 屋顶相对场地估算',
   method='Four levels including the open roof terrace. Roof offset is relative to upper terrain, with the lower wing and the vaulted forecourt cut into a steep slope. Vault locations and facade details estimated from photographs.')
 # These ways pass inside YIH. Let the building provide their roof.
 from math import cos,sin
 def local(x,z,*_):
  u=x+76; v=z+51.2
  return (u*cos(.437)-v*sin(.437),u*sin(.437)+v*cos(.437))
 replaced=d.setdefault('yihWalks',{})
 for j,row in enumerate(d['roads']):
  if row[0]!='walk' or row[3]!=2 or str(j) in replaced:continue
  a,v=local(*row[2][0]);x,z=local(*row[2][-1])
  if -70<x<34 and -27<z<0 and -10<a<50 and -20<v<0:
   replaced[str(j)]=row.copy()
   row[3]=0
  elif abs(x+7.8)<.4 and abs(z+25.5)<.4 and v<-55:
   replaced[str(j)]=row.copy()
   p,q=row[2][-2:]
   row[2]=row[2][:-1]+[[round(a*.44+b*.56,2) for a,b in zip(p,q)]]
 def occludes(t):
  x,z=local(*t)
  return -21<x<-2 and -55<z<-25
 d.setdefault('yihForecourt',[t for t in d['trees'] if occludes(t)])
 d['trees']=[t for t in d['trees'] if not occludes(t)]
 # Excavate the remaining bank below the atrium. Preserve the uncut 10 cm units.
 before=d.setdefault('yihTerraceCut',{})
 dx=d['r']*2/(d['g']-1)
 for i,h in enumerate(d['ht']):
  x,z=local((i%d['g'])*dx-d['r'],(i//d['g'])*dx-d['r'])
  if -35.7<x<6.5 and -35.6<z<3.6 and h>201:
   before.setdefault(str(i),h)
   d['ht'][i]=201
 print('cut',len(before))
 print('YIH roof / stairs',list(replaced.keys()),len(d['yihForecourt']))
 Path('web/nus.js').write_text('window.maps.nus='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
