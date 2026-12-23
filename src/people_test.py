"""Check each simulated walk lane every 0.35 m against the loaded collision data."""
import json
def people_test(codes=('xdu','seu','nus','ntu')):
 reports={}
 for k in codes:
  load(k,True)
  report=page.evaluate("""()=>{
   let samples=0,hits=[],wood=0,road=0,wall=0,dry=0,cycles=0;
   for(let [i,t] of trails.entries()){
    let {point,total}=t.route,last=-3;
    for(let d=0;d<total;d+=.35){
     const [x,z]=point(d),y=height(x,z),grid=surfaceCells.get(cellAt(x,z));samples++;
     let water=grid?.water.some(poly=>inside(x,z,poly)),tree=grid?.wood.some(([u,v])=>(x-u)**2+(z-v)**2<.24);
     const motor=motorRoad(x,z,null,.13),block=solidHeight(x,z,y+1.83)>y+.29;
     if(tree)wood++;if(motor)road++;if(block)wall++;if(water)dry++;
     if((motor||block||tree||water)&&d-last>1.6){
      hits.push([i,+d.toFixed(1),+x.toFixed(1),+z.toFixed(1),motor,block,!!tree,!!water]);
      last=d
     }
    }
   }
   return {samples,wood,road,wall,dry,people:residents.length,bikes:residents.filter(t=>t.bike).length,routes:trails.length,hits}
  }""")
  print(k,{key:v for key,v in report.items() if key!='hits'},report['hits'][:4],flush=True)
  reports[k]=report
 Path('qa/people.json').write_text(json.dumps(reports,indent=1),encoding='utf8')
 return reports
