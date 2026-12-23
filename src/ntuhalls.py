"""Official residence names; local grading of two rain gardens.
Coordinates of the buildings and pools are the mapped geometries. Amenity
layouts and the heights of the pilotis are interpretations of the photos.
"""
import sys
sys.path.insert(0,'libs')
from check import *
from shapely.geometry import Polygon,Point
from statistics import median
def update():
 d=read('ntu')
 levels=d.setdefault('crescentGrading',{})
 for i,v in levels.items():d['ht'][int(i)]=v
 unit=2*d['r']/(d['g']-1)
 for a in d['areas']:
  if a[0]!='water' or a[5] not in (1747,1490) or a[1][0][0][0]<500:continue
  p=Polygon(a[1][0])
  mask={}
  for j in range(d['g']):
   z=unit*j-d['r']
   if 230<z<368:
    for i in range(d['g']):
     x=unit*i-d['r']
     if not 519<x<712:continue
     dist=p.distance(Point(x,z))
     if dist<18:mask[j*d['g']+i]=dist
  target=round(median(d['ht'][i] for i,dist in mask.items() if dist<1))
  for i,dist in mask.items():
   levels.setdefault(str(i),d['ht'][i])
   t=max(0,min(1,(dist-10.1)/7.9))
   d['ht'][i]=round(t*d['ht'][i]+(1-t)*target)
  print('pond',a[5],target/10)
 sites='https://www.ntu.edu.sg/life-at-ntu/accommodation/undergraduate-housing/detail/'
 regions={17:'Crescent Hall',18:'Pioneer Hall',19:'Binjai Hall',20:'Tanjong Hall',21:'Banyan Hall'}
 for b in d['b']:
  if (500300128<=b['id']<=500300135 or b['id'] in (508384946,508384947,508384948,508384949,508384951,508384952,1500148758)):
   code=b['n'].split()[-1];j=int(code[:2]);hall=regions[j]
   b.update(alias=hall+' '+code+' '+('Crespion' if j<19 else 'North Hill 北山')+' 学生宿舍',
    zh=hall+' · '+code,sourceUrl=sites+hall.lower().replace(' ','-'),
    referenceUrl=('https://www.ntu.edu.sg/life-at-ntu/museum/campus-art-trail' if j<19 else 'https://www.ntu.edu.sg/life-at-ntu/leisure-and-dining/general-directory'),
    hall=hall,unit=code)
   if j>=19 and b['l']>2:
    b['method']='Mapped levels by block. P&T describes the complex as six 13-storey towers. Individual podium and roof levels approximate.'
   if j<19:b['method']='Mapped levels. Pilotis and louvres interpreted from NTU photos. Estimated clearance and water levels.'
  if b['id'] in [535632984,535632986,592155556]:
   b.update(hall=b['n'],alias='Nanyang Crescent Halls 南洋弯 学生宿舍 '+('Hall 7' if b['id']==535632984 else ''),sourceUrl='https://www.ntu.edu.sg/life-at-ntu/student-life/campus-life-and-wellbeing/residential-education/re-programmes/nanyang-crescent-halls',referenceUrl='https://www.ntu.edu.sg/life-at-ntu/accommodation/graduate-housing/detail/tamarind-hall')
  if b['id']==518497755:
   b.update(zh='北山食堂',alias='North Hill food court 食堂 餐厅',sourceUrl='https://www.ntu.edu.sg/life-at-ntu/leisure-and-dining/general-directory')
 Path('web/ntu.js').write_text('window.maps.ntu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
