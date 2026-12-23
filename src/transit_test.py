import json
transitJS="""()=>{
 const home=view(...school.home),it=school.poi,problems=[],times=[],outside=[],doorways=[];let total=0;
 function check(label,a,b,n=241){
  goto(a,0);
  let t0=performance.now(),plan=planTravel(b,1.6);
  times.push(performance.now()-t0);
  if(plan.cut){problems.push([label,'cut']);return}
  if(plan.exit+plan.entry>.2)doorways.push(label);
  let fails=[],last;
  for(let j=0;j<=n;j++){
   let {x,y,z}=plan.sample(j/n).p;
   y=Math.max(y,height(x,z)+1.85);
   let gap=y-solidHeight(x,z,y+.12),ceil=ceilingAt(x,z,y)-y;
   if(gap<.35||ceil<0){
    let data=[j,...[x,z,y,gap,ceil].map(q=>+q.toFixed(1))];
    if(fails.length<1)fails.push(data);last=data
   }
   if(Math.max(Math.abs(x),Math.abs(z))>D.r-59&&!outside.includes(label))outside.push(label);
   total++;
  }
  if(fails.length)problems.push([label,fails[0],last])
 }
 for(let i=0;i<it.length;i++){
  const a=cameraAtStop(it[i],1),b=cameraAtStop(it[(i+1)%it.length]),c=cameraAtStop(it[(i+it.length-1)%it.length]);
  check('forward-'+i,a,b);check('back-'+i,a,c);check('home-'+i,home,cameraAtStop(it[i]))
 }
 for(let route of flybys[D.k]){
  let sample=flightCurve(route);
  for(let i=0;i<=10;i++){
   let p=sample(i/10);
   check(route.name+'-'+i,p,home);
   check('return-'+route.name+'-'+i,home,p)
  }
 }
 goto(home,0);
 return {total,examples:times.length,maxMs:+Math.max(...times).toFixed(1),meanMs:+(times.reduce((a,b)=>a+b,0)/times.length).toFixed(2),doorways:doorways.length,outside,problems}
}"""
def check_transit(codes=('xdu','seu','nus','ntu')):
 data={}
 for k in codes:
  load(k,True)
  data[k]=page.evaluate(transitJS)
  print(k,str(data[k])[:560],flush=True)
 with open('qa/transit.json','w',encoding='utf8') as f:json.dump(data,f,indent=2,ensure_ascii=False)
 return data

