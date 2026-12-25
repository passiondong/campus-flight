"""Add reconstructions from independent references after the map and landscape pass.
No OSM identifier or survey-grade precision is asserted for the added footprints.
"""
from check import *
from collections import Counter
REFERENCE='https://www.gooood.cn/natatorium-of-southeast-university-by-zhou-qi-studio-architects-and-engineers-associates-of-southeast-university.htm'
def local_shape(key,name,kind,x,z,outline,theta,levels,h,url,method,s=0):
 def project(u,v):return [round(x+u*cos(theta)-v*sin(theta),2),round(z+u*sin(theta)+v*cos(theta),2)]
 p=[project(*point) for point in outline]
 area=round(abs(sum(a*d-b*c for (a,b),(c,d) in zip(p,p[1:]+p[:1])))*.5)
 return dict(id=key,n=name,zh='',h=h,l=levels,s=s,k=kind,p=[p],x=x,z=z,a=area,i=1,roof='',manual=True,method=method,sourceUrl=url,azimuth=theta)
def pool(d):
 # Published aerial, view 03. Control points are the 6 Taoyuan dormitory blocks,
 # auditorium and the centre of the main gym. Fit a 2D similarity (metres per pixel).
 import numpy as np
 refs=[(630136422,389,96),(630136423,390,164),(630136424,390,224),(630136426,523,97),
       (630136427,523,164),(630136428,523,224),(630686644,260,612),(300020030,73,271)]
 rows=[];xy=[]
 for bid,u,v in refs:
  b=next(b for b in d['b'] if b['id']==bid)
  rows.extend([[u,-v,1,0],[v,u,0,1]]);xy.extend([b['x'],b['z']])
 c,s,x,z=np.linalg.lstsq(rows,xy,rcond=None)[0]
 error=(np.dot(rows,[c,s,x,z])-xy).reshape(-1,2)
 u,v=474,324
 X=round(x+u*c-v*s,1);Z=round(z+u*s+v*c,1)
 print('Natatorium similarity',round(hypot(c,s),4),'m/px',X,Z,'RMS residual',round(np.mean((error**2).sum(axis=1))**.5,2),'m')
 plan=[(-43,-19.8),(43,-19.8),(43,19.8),(-43,19.8)]
 p=local_shape('seu-natatorium','九龙湖游泳馆','gym',X,Z,plan,round(atan2(s,c),5),2,11.05,REFERENCE,'Campus aerial fit, seven intersecting vaults and a public two-level plan')
 p['referenceNotes']='The university reports a 25 x 50 m pool and 11.05 m design height. The public floor plan places the two-level entrance wing to the west. The fit-out and game entrances are approximate.'
 p['designSource']='https://www.seu.edu.cn/2019/0430/c17406a271243/page.htm'
 p['completionSource']='https://jbjsc.seu.edu.cn/2023/0412/c44715a445582/page.htm'
 return p
def update(k):
 d=read(k)
 d['b']=[b for b in d['b'] if not b.get('manual')]
 if k=='seu':
  b=pool(d);d['b'].append(b)
  a=b['azimuth'];x=b['x'];z=b['z']
  p=[[round(x+u*cos(a)-v*sin(a),2),round(z+u*sin(a)+v*cos(a),2)] for u,v in [(-12.7,-12.5),(37.3,-12.5),(37.3,12.5),(-12.7,12.5)]]
  d['areas']=[row for row in d['areas'] if row[4]!='Jiulonghu indoor lanes']
  d['areas'].append(['pool',[p],'swimming',p,'Jiulonghu indoor lanes',1250])
 print(k,Counter(b['s'] for b in d['b'] if b['i']))
 Path('web/'+k+'.js').write_text('window.maps.'+k+'='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
if __name__=='__main__':
 for k in ['seu']:update(k)
