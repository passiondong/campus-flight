import json
def check_sport():
 result={}
 for k in ['xdu','seu','nus','ntu']:
  load(k,True)
  values=page.evaluate("""()=>{
   let count={},collisions=0,cluttered=0;
   for(let m of playAreas){
    count[m.s]=(count[m.s]||0)+1;
    if(localHits(m.x,m.z).some(p=>p.bot<height(m.x,m.z)+2))collisions++;
    if(visibleTrees.some(([x,z])=>Math.abs((x-m.x)*m.c+(z-m.z)*m.t)<m.w/2&&Math.abs((z-m.z)*m.c-(x-m.x)*m.t)<m.d/2))cluttered++
   }
   return {count,collisions,cluttered,areas:playAreas}
  }""")
  result[k]=values
  print(k,values['count'],values['collisions'],values['cluttered'])
 with open('qa/sport.json','w') as f:json.dump(result,f)
 return result
if __name__=='__main__' and 'page' not in globals():
 import sys
 sys.path.insert(0,'libs')
 from shapely.geometry import Polygon
 for k,info in json.load(open('qa/sport.json')).items():
  polys=[]
  for a in info['areas']:
   X,Z,w,d,c,s=[a[z] for z in ('x','z','w','d','c','t')]
   p=Polygon([(X+(u*w*c-v*d*s)/2,Z+(u*w*s+v*d*c)/2) for u,v in ((-1,-1),(1,-1),(1,1),(-1,1))])
   for t,x in polys:
    if p.intersection(x).area>.18*min(x.area,p.area):print(k,t,a['s'],round(X),round(Z))
   polys.append((a['s'],p))
