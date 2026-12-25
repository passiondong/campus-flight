"""Stationary pedestrian conflict trials on mapped paths. Run after pack.py."""
from test import launch,sync_playwright
from pathlib import Path
import json
trial="""()=>{
 const samples=[];
 const initial=camera.position.clone();
 const normal=StreetLife.people;
 const group=trails.slice().sort((a,b)=>Math.hypot(a.x-initial.x,a.z-initial.z)-Math.hypot(b.x-initial.x,b.z-initial.z));
 const eye=camera.position;
 StreetLife.people=[];walking=true;
 for(const trail of group){
  const path=trail.route,loc=path.total*.253;
  const [x,z]=path.point(loc),[x1,z1]=path.point(loc-4),[x2,z2]=path.point(loc+4);
  if(Math.hypot(x2-x1,z2-z1)<7.96)continue;
  eye.set(x,height(x,z)+1.78,z);
  if(!validLanding(x,z,eye.y))continue;
  for(const bike of [false,true]){
   const actor={offset:loc-4,bike,pace:bike?3.95:1.362};
   let wait=0,nearest=30,delta=0,wrong=0;
   for(let i=0;i<480;i++){
    const dt=1/45,d=actor.offset+i*dt*actor.pace;
    const [u,v]=path.point(d),[a,b]=path.point(d-.38),[e,f]=path.point(d+.38);
    const L=Math.max(.01,Math.hypot(e-a,f-b));
    actor.h=Math.atan2(e-a,b-f);
    const prev=actor.biasWalk||0;
    PedestrianSpace.move(actor,u,height(u,v)+.043,v,(e-a)/L,(f-b)/L,dt);
    if(actor.wait)wait++;
    if(i<197)nearest=Math.min(nearest,Math.hypot(eye.x-actor.x,eye.z-actor.z));
    delta=Math.max(delta,Math.abs(prev-actor.biasWalk));
    if(solidHeight(actor.x,actor.z,actor.y+1.7)>actor.y+.47||pedestrianY(actor.x,actor.z,true,actor.y+1.7)===null)wrong++;
    if(i===196)eye.set(x+13,eye.y,z+11);
    if(d>=loc+3.11)break
   }
   samples.push({bike,nearest:+nearest.toFixed(3),wait,maxSideStep:+delta.toFixed(4),wrong,x,z});
   eye.set(x,height(x,z)+1.78,z)
  }
  if(samples.length===32)break
 }
 StreetLife.people=normal;walking=false;eye.copy(initial);
 return samples
}"""
def run():
 out={};errors=[]
 with sync_playwright() as pw:
  browser=launch(pw)
  try:
   for key in ('seu','xdu','nus','ntu'):
    t=browser.new_page(viewport={'width':1200,'height':730});t.context.set_offline(True)
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.goto(Path('release/CampusFlight.html').resolve().as_uri()+'?q=0#'+key)
    t.wait_for_function('window.ready && Journey.ready && StreetLife.active',timeout=100000)
    samples=out[key]=t.evaluate(trial)
    print(key,len(samples),'min clearance',min(r['nearest'] for r in samples),'invalid',sum(r['wrong'] for r in samples),'step',max(r['maxSideStep'] for r in samples),'brief waits',sum(r['wait']>0 for r in samples),flush=True)
    t.close()
  finally:browser.close()
 Path('qa/encounters.json').write_text(json.dumps(out,indent=1),encoding='utf8')
 assert not errors,errors
 assert all(len(rows)==32 and min(r['nearest'] for r in rows)>.53 and not any(r['wrong'] for r in rows) for rows in out.values())
if __name__=='__main__':run()
