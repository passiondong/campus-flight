"""Verify dismount, collision, wayfinding, stairs and room hand-offs.

Run from the project root after site_build.py. Each test parks at a different
offset from the end of a real route. Use --all-cars for all four tour cars.
The test accelerates the fixed-step simulation without rendering each frame.
Moving vehicles are excluded on foot, apart from a controlled obstruction.
"""
import argparse
from pathlib import Path

from test import launch, sync_playwright

PLAYER = Path(__file__).resolve().parent / "release" / "CampusFlight.html"
CASES = ("nus", "xdu", "seu", "ntu", "nwpu")

CHECK = r"""async (all) => {
 const J=Journey, A=CampusAccess, p=camera.position;
 const origin={x:J.car.x,z:J.car.z,h:J.car.h};
 const cars=[['sl63',2.7,0,0,1/30],['suv',3.25,-.055,-.21,1/24],
             ['sport',2.1,.04,.2,1/60],['sedan',2.45,.018,-.088,1/40]];
 const report=[];
 const press=()=>J.hotkey(new KeyboardEvent('keydown',{code:'KeyK'}));
 const finger=()=>$('nextTurn').click();
 for(const [type,distance,bias,shift,dt] of cars.slice(0,all?4:1)){
  J.abortRoute(true);if(type!==J.selected)await J.start(type,origin);
  if(type!==J.selected||!J.car)throw Error('Car failed to load '+type);
  RoadFleet.blocked=()=>false;
  for(const [key] of CampusRides[D.k]){
   const check=(test,note)=>{
    if(!test)throw Error([D.k,type,key,note,p.toArray().map(x=>x.toFixed(2))].join(' / '))
   };
   J.abortRoute(true);
   const car=J.car;
   car.setPose(origin.x,origin.z,origin.h);
   if(!J.driving)J.takeSeat(true);
   J.head=car.h;J.display.ready=false;J.startRide(key);J.auto=J.autoBrake=false;
   const r=J.route,d=r.length-distance,[x,z]=r.at(d);
   const [x0,z0]=r.at(d-.3),[x1,z1]=r.at(d+.3),h=Math.atan2(x1-x0,z0-z1)+bias;
   car.setPose(x+shift*Math.cos(h),z+shift*Math.sin(h),h);
   J.head=car.h;J.display.ready=false;J.updateDisplay(.1);J.camera(.016,true);J.updateRoute();
   J.display.body.updateWorldMatrix(true,true);
   await A.act();check(A.active,'missing exit');A.end();A.blend=0;
   const a=J.objective?.course;
   check(walking&&a?.approach&&a.steps.length>0,'no walking route');
   let high=0;
   function tick(input=0){
    const y=p.y;
    Venues.step(dt);pilotStep(dt,input,0,0,0);J.updateRoute();WalkUp.frame();
    high=Math.max(high,Math.abs(p.y-y))
   }
   const started=()=>WalkUp.label().includes('停步');
   if(!report.length){
    finger();check(started(),'no tap');tick();tick(1);
    check(!started(),'manual take-over');
    const q=p.clone();
    press();check(started(),'restart');
    RoadFleet.blocked=()=>true;
    for(let i=0;i<2.5/dt;i++)tick();
    check(!started()&&q.distanceTo(p)<.01,'blocked advance');
    RoadFleet.blocked=()=>false
   }
   const run=route=>{
    press();check(started(),'start assist');
    for(let i=0;i<135/dt&&started();i++)tick();
    check(!started(),'timeout');
    if(D.k==='seu'){
     const expected={arena:Venues.arena,library:Venues.library,pool:Venues.pool}[key];
     check(Venues.current===expected&&J.objective?.course!==route,'room hand-off')
    }else{
     check(Math.hypot(route.goal.x-p.x,route.goal.z-p.z)<.08,'missed goal');
     check(Math.abs(route.goal.y+1.78-p.y)<.42,'wrong floor')
    }
   };
   run(a);
   if(key==='e4'){
    const lift=Venues.engineering.lift;lift.board(7);
    check(lift.moving,'elevator out of reach');
    for(let i=0;i<15/dt&&lift.moving;i++)lift.step(dt);
    const b=J.objective?.course;
    check(!lift.moving&&b?.stage==='office','office route');
    run(b);
    const room=Venues.engineering;
    check(room.floor(Venues.local(room.site,p))===7,'expected level 7')
   }
   check(high<.44,'large step '+high);
   report.push([type,key,Math.round(a.length),Math.round(high*100)]);
   J.abortRoute(true);WalkUp.frame();
   check(!a.mesh.visible&&!WalkUp.label(),'stale markers')
  }
 }
 return {report,gl:renderer.getContext().getError()}
}"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all-cars", action="store_true")
    parser.add_argument("campuses", nargs="*", help=" ".join(CASES))
    options = parser.parse_args()
    total = 0
    with sync_playwright() as pl:
        browser = launch(pl, ["--enable-unsafe-swiftshader"])
        try:
            for campus in options.campuses or CASES:
                assert campus in CASES
                tab = browser.new_page(viewport={"width": 1080, "height": 680})
                failures = []
                tab.on("pageerror", lambda e: failures.append(str(e)))
                try:
                    tab.set_default_timeout(180000)
                    tab.goto(PLAYER.as_uri() + "?drive=sl63&q=auto#" + campus)
                    tab.wait_for_function("window.openTime && Journey.driving && !Journey.busy")
                    result = tab.evaluate(CHECK, options.all_cars)
                    rows = result["report"]
                    assert not failures and not result["gl"], (campus, failures)
                    assert len(rows) == (12 if options.all_cars else 3)
                    print(campus, len(rows), "arrivals, max step in cm", max(r[3] for r in rows), flush=True)
                    total += len(rows)
                finally:
                    tab.close()
        finally:
            browser.close()
    print(total, "arrivals verified")


if __name__ == "__main__":
    main()
