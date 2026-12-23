import json
def traffic_test(campuses=('xdu','seu','nus','ntu')):
 reports={}
 for k in campuses:
  load(k,True)
  rep=page.evaluate("""()=>{
   let faults=[],samples=0,routes=streetData[D.k].drives;
   for(let [id,[L,major,ps]] of routes.entries()){
    const {point,total}=loopSampler(ps);
    let last=-100;
    const large=major>.63&&L>881;
    for(let d=0;d<total;d+=1.06){
     let [x,z]=point(d),[a,b]=point(d+.42),angle=Math.atan2(b-z,a-x);
     for(let off of [0,-.82,.82]){
      const X=x-Math.sin(angle)*off,Z=z+Math.cos(angle)*off;
      let y=height(X,Z),top=solidHeight(X,Z,y+(large?2.89:1.32));
      samples++;
      if(top<y+.54||d-last<15)continue;
      const found=nearby(X,Z).filter(o=>inside(X,Z,o.p)).map(o=>o.id);
      faults.push([id,Math.round(d),+X.toFixed(1),+Z.toFixed(1),+(top-y).toFixed(1),found]);
      last=d
     }
    }
   }
   return {samples,vehicles:traffic.length,count:routes.length,shuttles:traffic.filter(t=>t.shuttle).length,faults}
  }""")
  print(k,rep['samples'],rep['vehicles'],rep['shuttles'],len(rep['faults']),rep['faults'][:8],flush=True)
  reports[k]=rep
 Path('qa/traffic.json').write_text(json.dumps(reports,indent=1),encoding='utf8')
 return reports
