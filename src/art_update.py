"""ADM. Official description, original ring and reconstructed reflecting pool."""
from check import *
def update():
 d=read('ntu')
 b=next(v for v in d['b'] if v['id']==49968559)
 b.setdefault('preSurvey',{n:b[n] for n in ('l','s','h')})
 b.update(l=5,h=18.4,s=4,alias='SADM ADM School of Art Design and Media 艺术设计与媒体学院 绿色屋顶 草坡 花园',
  sourceUrl='https://www.ntu.edu.sg/life-at-ntu/museum/campus-art-trail',
  referenceUrl='https://www.ntu.edu.sg/news/detail/art-blooms-on-iconic-sloping-grass-roof-at-ntu-singapore',
  sourceLabel='建筑形态与层数据校方资料，高度估算',
  method='NTU describes five storeys and two sloping green roofs. Paired spline edges use the mapped plan. Roof gradients, pond, entrance and internal court interpreted from images.')
 p=[(-17.4,4),(-12.2,-2.3),(-7.4,-6.8),(-3.8,-5.5),(-9.8,.9),(-12.4,5.5),(-12.7,9.6),(-9.7,13.8),(-3.6,16.2),(2.8,16.51),(8.7,15.3),(16.7,12.3),(24.4,7.8),(26.1,9.72),(20.8,13.11),(13.3,16.8),(6.9,18.69),(.1,19.2),(-9.4,18.2),(-15,16.4),(-18.2,13.5),(-18.86,8.4)]
 title='ADM reflecting pool'
 v=[[round(b['x']+x,3),round(b['z']+z,3)] for x,z in p]
 area=abs(sum(x*z1-u*z for (x,z),(u,z1) in zip(p,p[1:]+p[:1]))*.5)
 d['areas']=[a for a in d['areas'] if a[4]!=title]+[['water',[v],'',None,title,int(area)]]
 Path('web/ntu.js').write_text('window.maps.ntu='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':update()
