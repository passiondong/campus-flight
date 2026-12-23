"""NUS University Sports Centre and pools. The architectural section is
scaled by the two pool widths and is used for approximate heights only.
"""
from check import *
from math import sin,cos
def update():
 d=read('nus')
 b=next(t for t in d['b'] if t['id']==730956214)
 b.setdefault('preSurvey',{k:b[k] for k in ('l','s','h')})
 b.update(h=22.36,tower=26.59,s=4,l=3,sourceUrl='https://news.nus.edu.sg/new-sporting-arena-on-campus/',
  referenceUrl='https://outstandingpropertyaward.com/winners/opal/2019/3709/',
  alias='USC University Sports Centre 大学体育中心 运动中心 游泳馆 游泳池 室内泳池 SRC Swimming Pool',
  method='NUS 3 storeys. Approximate elevation from the OPAL section, scaled relative to the widths of the pools. Indoor and main pools modelled as 50 m by 25 m. Locker wing and interior details indicative.')
 def place(x,z):return [round(b['x']+x*cos(.08)+z*sin(.08),3),round(b['z']+z*cos(.08)-x*sin(.08),3)]
 locations={'Main Pool':(55.58,-7.11,25,50),'Training Pool':(55.68,29.27,25.2,10.3),'USC Indoor Pool':(16.53,-3.46,25,50)}
 historic=d.setdefault('uscOriginalPools',{})
 for a in d['areas']:
  if a[0]!='pool':continue
  if not a[4] and a[5]==768 and abs(a[1][0][0][0])<1:a[4]='USC Indoor Pool'
  if a[4] not in locations:continue
  historic.setdefault(a[4],a[1])
  x,z,w,l=locations[a[4]]
  a[1]=[[place(x+i*w/2,z+j*l/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]]
  a[5]=round(w*l)
 d['b'][d['b'].index(next(t for t in d['b'] if t['id']==1173229006))].update(partOf=730956214,method='Element within the footprint of the USC, integrated into the poolside structure.')
 print('USC pools',list(historic))
 Path('web/nus.js').write_text('window.maps.nus='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
