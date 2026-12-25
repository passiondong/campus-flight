"""Repeatable in-engine pedestrian tests, including return and overhead clearance."""
import json
def traverse(label,building,angle,x,start,end,dump=True):
 q=json.dumps([building,angle,x,start,end])
 r=page.evaluate("""([id,angle,x,start,end])=>{
 const B=D.b.find(b=>b.id===id),s=new Site(B,null,null,null,null,angle);
 const dir=Math.sign(end-start),f=s.pt(x,start),g=s.pt(x,end);
 goto(view(f[0],height(...f)+1.78,f[1],g[0],g[1],height(...g)+3),0);
 walkMode(true);
 let current=camera.position,m=0,blocked=0,startY=current.y,startPoint=current.clone();
 const step=new V(g[0]-f[0],0,g[1]-f[1]).normalize().multiplyScalar(.14);
 let before=0;
 function go(n){
  for(let i=0;i<n;i++){
   let y=current.y;
   if(collide(current,step))blocked++;
   m=Math.max(m,Math.abs(current.y-y));before++
  }
 }
 const n=Math.round(Math.abs(end-start)/.14);
 go(n);
 let final=current.clone();
 step.negate();go(n);
 let back=current.distanceTo(startPoint);
 camera.position.copy(final);
 return {miss:Math.hypot(g[0]-final.x,g[1]-final.z),back,rise:final.y-startY,maxStep:m,blocked,steps:before}
 }""",json.loads(q))
 print(label,{k:round(v,2) for k,v in r.items()})
 if dump:snap(label,"step(0)")
 return r
def walk_tests(dump=False):
 load('xdu',True)
 a=traverse('axisWalk',159349111,.481,2,-106,77,dump)
 # The original clearance probe runs down the centre of an active road.
 # Test its geometry with traffic paused. Separately walk the entire side path
 # in both directions with traffic collision and all street props enabled.
 previous=page.evaluate("()=>{let old=activity;activity=false;return old}")
 try:h=traverse('underpassWalk',159349111,.481-1.5707963268,31.4,-76,76,False)
 finally:page.evaluate("old=>activity=old",previous)
 assert page.evaluate('activity && StreetLife.active && RoadFleet.active')
 sidewalk=traverse('underpassSidewalk',159349111,.481-1.5707963268,28.24,-76,76,dump)
 assert max(r['miss'] for r in (sidewalk,h))<.09
 b=traverse('bowlWalk',1434552854,.48+__import__('math').atan2(-44,-86),0,78,47,dump)
 c=traverse('libraryWalk',158043094,.47,83,31,16.82,dump)
 # Once on the landing, the closed library doors should stop the walker.
 door=page.evaluate("""()=>{
  const start=camera.position.clone(),p=start.clone(),a=.47;
  for(let i=0;i<35;i++)collide(p,new V(.12*Math.sin(a),0,-.12*Math.cos(a)));
  return p.distanceTo(start)
 }""")
 assert 1<door<3.1,door
 print("Closed doors block at",round(door,2))
 load('seu',True)
 d=traverse('seuWalk',300030310,-.064,0,73,53,dump)
 load('ntu',True)
 e=traverse('pavilionWalk',1466470682,.87,4.86,23,-6,dump)
 f=traverse('southWalk',49967706,.792-1.5707963268,6,-145,37,dump)
 g=traverse('northWalk',49967705,1.575-1.5707963268,0,98,-63,dump)
 return [a,b,c,d,e,f,g,h,sidewalk]
