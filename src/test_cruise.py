"""Regression checks against the bundled simulator.

By default, drive the fifteen published tours with four vehicle/surface pairs.
--all-stops includes the other street destinations, with other traffic removed.
--traffic additionally runs the featured tours with five different launch gaps.
--touch adds a real browser tap/turn/exit/reboard check in each campus.
No real map routing or live travel estimates are tested.
"""
import argparse
from pathlib import Path

from test import launch, sync_playwright

PLAYER = Path(__file__).resolve().parent / "release" / "CampusFlight.html"
STARTS = {"seu": "arena", "xdu": "east", "nwpu": "library", "nus": "e4", "ntu": "falls"}
SIZES = [(568, 320), (320, 568), (768, 1024), (390, 844), (854, 390)]

# Preserve the seeded traffic distribution before the asynchronous first frame.
FIRST = r"""() => {
 Object.defineProperty(window,'RoadFleet',{configurable:true,set(fleet){
  Object.defineProperty(window,'RoadFleet',{configurable:true,writable:true,value:fleet});
  const tick=fleet.before;
  fleet.before=function(dt){
   if(dt>0&&traffic.length&&traffic[0].l){
    window.seedCars=traffic.map(({d,v})=>({d,v}));
    this.before=tick
   }
   return tick.call(this,dt)
  }
 }})
}"""

# A synchronous run on an isolated game page. Approximate pitch at the axles
# rather than positioning four visible wheels. Only designated crossing actors
# participate. The actual game handles rendering, bystanders and vehicle exits
# in the live tests, which use a separate page.
DRIVE = r"""({all,mixed}) => {
 const roads=Journey.roads, staticHit=roads.obstacle.bind(roads);
 const stops=[...Journey.hints(),...school.poi];
 const featured=CampusRides[D.k].map(([key,label,full])=>{
  const hit=stops.find(p=>p[0]===(full||label));
  if(!hit)throw Error('Missing destination: '+key);
  return hit
 });
 if(featured.length!==3||!window.seedCars)throw Error('Route setup failed');
 const counts={stops:0,traffic:0}, problems=[];
 const capture=traffic.map(t=>({...t,...seedCars[t.id],
  waited:0,priorityUntil:0,yieldUntil:0,dwell:0,braking:false,
  hidden:false,bias:0,back:0,line:0,role:null}));
 const crossings=Crossings.lanes.map(l=>({...l,person:{...l.person}}));
 const trafficSpeed=RoadFleet.cruise;
 StreetLife.people=Crossings.lanes.map(l=>l.person);
 function reset(car,offset){
  for(const [i,t] of traffic.entries())Object.assign(t,capture[i]);
  for(const [i,l] of Crossings.lanes.entries()){
   const p=l.person;
   Object.assign(l,crossings[i]);Object.assign(p,l.person);l.person=p
  }
  Journey.auto=true;Journey.car=car;RoadFleet.clock=0;
  drive(0);RoadFleet.spawnArea(car);drive(.001);
  for(let j=0;j<offset;j++){Crossings.step(.05);drive(.05)}
 }
 const hit=(x,z,h,body)=>staticHit(x,z,h,body)||StreetLife.contact(x,z,h,body);
 function run(car,fps,wet,[name,x,z],offset){
  const live=offset>=0, spec=Motor.profiles[car], slot=Journey.baseSlot(spec);
  const b=new Motor.Car(car,slot.x,slot.z,slot.h);
  const task={display:{pitch:0},roads,contact:staticHit,driving:true,car:b,get pos(){return this.car},
   routeTime:0,updateRoute(){this.turn=this.routeGuide()},
   assist:Journey.assist,cruisePlan:Journey.cruisePlan,routeGuide:Journey.routeGuide};
  Journey.navigate.call(task,name,x,z,true);
  Journey.toggleAuto.call(task,true);
  if(!task.route?.edges.length||!task.auto)return 'no departure';
  if(live)reset(b,offset);
  const dt=1/fps, end=task.route.length/(live?2.3:2.6)+(live?50:12);
  let min=Infinity,last=0,clock=0;
  for(let sec=0;sec<end;sec+=dt){
   if(clock<=0){
    clock=.06;task.turn=task.routeGuide();
    if(task.turn.left<3.35)return null;
    if(task.turn.left<min-.32){min=task.turn.left;last=sec}
    if(sec-last>(live?24:4.1))return 'no progress'
   }
   clock-=dt;
   const raw={steer:0,throttle:0};
   task.assist(raw,dt);
   if(!task.auto)return 'pilot disconnected';
   const c=roads.near(b.x,b.z),rough=c?clamp((c.d-c.e.r+.2)/1.64,0,1):1;
   const elevation=d=>{
    const X=b.x+Math.sin(b.h)*d,Z=b.z-Math.cos(b.h)*d;
    return SeaDrive.level(X,Z,b.h)??height(X,Z)
   };
   const pitch=Math.atan2(elevation(spec.front)-elevation(-spec.rear),spec.front+spec.rear);
   task.display.pitch=task.assistGrade=pitch;
   b.advance(dt,raw,{wet,rough,pitch},live?hit:staticHit);
   if(b.stopReason||!Number.isFinite(b.x+b.z+b.h+b.v))return b.stopReason||'invalid pose';
   if(live){Crossings.step(dt);drive(dt)}
  }
  return 'timeout'
 }
 try{
  for(const [model,hz,wet] of [['sl63',30,0],['suv',30,.59],['sport',60,.88],['sedan',24,0]]){
   for(const offset of (mixed?[-1,0,8,32,122,342]:[-1])){
    RoadFleet.cruise=offset<0?((b,p,t,desired)=>desired):trafficSpeed;
    for(const site of (all&&offset<0?stops:featured)){
     const why=run(model,hz,wet,site,offset);
     if(why)problems.push([model,site[0],offset,why]);
     counts[offset<0?'stops':'traffic']++
    }
   }
  }
  return {counts,problems,gl:renderer.getContext().getError()}
 }finally{RoadFleet.cruise=trafficSpeed;Journey.auto=false}
}"""


def touch_test(browser, campus, errors):
    x, y = SIZES[list(STARTS).index(campus)]
    page = browser.new_page(viewport={"width": x, "height": y}, has_touch=True)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(16000)
    camera = "cockpit" if campus in ("seu", "xdu") else "chase"
    try:
        page.goto(f"{PLAYER.as_uri()}?drive=sl63&cruise={STARTS[campus]}&q=auto&camera={camera}#{campus}",
                  timeout=150000)
        page.wait_for_function("window.openTime&&Journey.auto&&Journey.car.v>2.35", timeout=150000)
        first = page.evaluate("Journey.cam")
        assert first == int(camera == "cockpit")
        page.locator("#cruise").tap()
        page.wait_for_function("!Journey.auto")
        page.locator("#cruise").tap()
        page.wait_for_function("Journey.auto")
        page.locator(".mode-cam").tap()
        page.wait_for_function("value=>Journey.cam!==value", arg=first)
        page.locator("#parkNow").tap()
        page.wait_for_function("!Journey.auto&&Math.abs(Journey.car.v)<.12")
        page.wait_for_function("document.querySelector('#parkNow').lastChild.textContent==='下车'")
        page.locator("#parkNow").tap()
        page.wait_for_function("walking&&!Journey.driving&&!CampusAccess.active&&!CampusAccess.blend")
        page.locator(".board-near").tap()
        page.wait_for_function("Journey.driving&&!CampusAccess.active&&!CampusAccess.blend")
        page.locator("#cruise").tap()
        page.wait_for_function("Journey.auto&&Journey.car.v>1.24")
        page.set_viewport_size({"width": y, "height": x})
        page.wait_for_function("!!Journey.objective&&Journey.auto&&innerWidth!==innerHeight")
        page.locator("#cruise").tap()
        page.wait_for_function("!Journey.auto")
        assert not page.evaluate("renderer.getContext().getError()")
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("campus", nargs="*", help="space-separated campus keys, default all five")
    parser.add_argument("--all-stops", action="store_true")
    parser.add_argument("--traffic", action="store_true")
    parser.add_argument("--touch", action="store_true")
    args = parser.parse_args()
    if not PLAYER.is_file():
        parser.error("Build the player first with python site_build.py --player-only")
    if any(c not in STARTS for c in args.campus):
        parser.error("Use any of " + ", ".join(STARTS))
    with sync_playwright() as pl:
        browser = launch(pl, ["--enable-unsafe-swiftshader"])
        try:
            for campus in args.campus or STARTS:
                errors = []
                page = browser.new_page(viewport={"width": 970, "height": 542})
                page.add_init_script(f"({FIRST})()")
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.set_default_timeout(150000)
                try:
                    page.goto(f"{PLAYER.as_uri()}?drive=sl63&q=auto#{campus}")
                    page.wait_for_function("window.openTime&&Journey.driving&&!!window.seedCars")
                    result = page.evaluate(DRIVE, dict(all=args.all_stops, mixed=args.traffic))
                    assert not result["gl"], result
                    assert not result["problems"], result["problems"][:10]
                    totals = result["counts"]
                    assert totals["stops"] >= 12
                    assert totals["traffic"] == (60 if args.traffic else 0)
                finally:
                    page.close()
                if args.touch:
                    touch_test(browser, campus, errors)
                assert not errors, errors[:3]
                print(campus, totals, "touch OK" if args.touch else "OK", flush=True)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
