"""Test hand-drawn camera paths with arbitrary waypoint and altitude choices.
Load after lab.py. All motion checks run inside the actual WebGL page.
"""
flightValidation="""()=>{
 const list=school.poi, totals=[];
 for(let j=0;j<6;j++){
  sketch.pts=[];
  let indices=[j,j+1,j+3,j+5,j+7].map(i=>i%list.length);
  for(let i of indices)sketch.pts.push(list[i].slice(1,3));
  if(j===5)sketch.pts=[[0,0],[170,40],[1,0],[0,12],[0,40]];
  sketch.level=j%3;
  updateSketch(false);
  let start=performance.now(),trip=plannedFlight();
  if(!trip)throw Error('no plan '+j+' '+sketch.length);
  let elapsed=performance.now()-start;
  let minGap=1e9,worst=0,prev=trip.sample(0),maxAngle=0;
  const n=Math.max(100,Math.ceil(sketch.length/.73));
  for(let i=1;i<=n;i++){
   const v=trip.sample(i/n),{x,y,z}=v.p;
   if(![x,y,z,v.yaw,v.pitch].every(Number.isFinite))throw Error('unexpected camera');
   const gap=y-solidHeight(x,z);
   minGap=Math.min(minGap,gap);
   worst=Math.max(worst,v.p.distanceTo(prev.p));
   maxAngle=Math.max(maxAngle,Math.abs(v.yaw-prev.yaw));
   prev=v
  }
  totals.push({n,clearance:+minGap.toFixed(3),level:sketch.level,seconds:trip.seconds,
   distance:Math.round(sketch.length),ms:Math.round(elapsed),maxStep:+worst.toFixed(3),turn:+maxAngle.toFixed(3)})
 }
 routeMapInit();return totals
}"""
def check_planning(path='web/index.html'):
 summary={}
 for k in ['xdu','seu','nus','ntu']:
  load(k,True,path)
  r=page.evaluate(flightValidation)
  print(k,sum(i['n'] for i in r),min(i['clearance'] for i in r),max(i['ms'] for i in r),flush=True)
  summary[k]=r
 Path('qa/custom-routes.json').write_text(json.dumps(summary,indent=2),encoding='utf8')
 return summary
