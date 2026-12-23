import json
validate_path="""()=>flybys[D.k].map(route=>{
 let sample=flightCurve(route),hit=[],wood=[],best=999;
 let trees=visibleTrees.filter(([x,z])=>{let b=D.b.find(b=>b.id===route.id);return Math.hypot(x-b.x,z-b.z)<400});
 for(let j=0;j<=960;j++){
  let p=sample(j/960).p,{x,y,z}=p,margin=999;
  for(let [a,v] of [[0,0],[-.62,0],[.62,0],[0,.62],[0,-.62]]){
   margin=Math.min(margin,y-solidHeight(x+a,z+v,y+.49),ceilingAt(x+a,z+v,y)-y)
  }
  best=Math.min(best,margin);
  if(margin<.91)hit.push([j,Math.round(margin*10)/10]);
  for(let [u,v,q,deck] of trees)if((x-u)**2+(z-v)**2<(q*.038+.23)**2){
   let h=deck??height(u,v),top=h+(tropic?.128:.11)*q;
   if(y>h&&y<top&&((x-u)**2+(z-v)**2<.34||y>h+(top-h)*.28)){wood.push([j,u,v]);break}
  }
 }
 return {name:route.name,margin:+best.toFixed(2),collisions:hit.length,treehits:wood.length,walls:[hit[0],hit.at(-1)],trees:[wood[0],wood.at(-1)]}
})"""
def test_flybys(codes=('xdu','seu','nus','ntu')):
 report={}
 for k in codes:
  load(k,True)
  r=page.evaluate(validate_path)
  for a in r:print(k,a)
  report[k]=r
 with open("qa/flybys.json","w",encoding="utf8") as f:json.dump(report,f,ensure_ascii=False,indent=2)
 return report
