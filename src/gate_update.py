"""The Jiulonghu South Gate has a name wall between two pillars.
The OSM centreline is retained in the data for provenance. The model
separates the last driveway into two plausible lanes around the wall.
"""
from check import *
from math import cos,sin
def update():
 d=read('seu')
 offset=-.062
 def place(x,z):return [round(-99.1+x*cos(offset)-z*sin(offset),2),round(659.9+z*cos(offset)+x*sin(offset),2)]
 if 'originalGateDrive' not in d:
  d['originalGateDrive']=next(r for r in d['roads'] if r[0]=='road' and r[2][0]==[-100.3,642] and r[2][-1]==[-94.8,736.6])
 centre=d['originalGateDrive']
 d['roads']=[r for r in d['roads'] if r!=centre and r[5]!='gate_model']
 start,end=centre[2]
 for side in [-1,1]:
  points=[start]+[place(side*x,z) for x,z in [(8.76,-16),(13.79,-12.7),(15.12,-8.25),(15.12,12.33),(14.01,19.44),(5.84,40.76),(2.93,53.41)]]+[end]
  d['roads'].append(['road',5.85,points,0,centre[4],'gate_model'])
  d['roads'].append(['walk',2.9,[place(18.97*side,24.44),place(19.07*side,-14.86),place(15.48*side,-32.32)],0,'','gate_model'])
 for b in d['b']:
  if b['id'] in [300020032,300020037]:
   b.update(n='九龙湖校区南门 · '+('西门柱' if b['id']==300020032 else '东门柱'),alias='正门 南大门 南门 国旗广场 South Gate',
    h=12.26,l=1,s=0,sourceLabel='门柱高度估算 · 入口按照片还原',sourceUrl='https://news.seu.edu.cn/2010/1221/c5541a50152/page.htm',
    referenceUrl='https://i.ifeng.com/c/89kEQSOlZ2I',method='Roof and tower heights inferred from entrance photos. Wall centered between the two pillars. Driveways adjusted to pass around wall.')
  if b['id']==300020042:
   b['alias']='行政楼 行政办公楼 校办 Administration 行政大楼'
   b['planNote']='Four storeys estimated. Upper link over the mapped drive, other facade and roof details approximate.'
 Path('web/seu.js').write_text('window.maps.seu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
