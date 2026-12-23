"""Re-export or test a snapshot, without rebuilding its upstream GIS inputs."""
import sys,subprocess,json
from pathlib import Path
for d in ('qa','release','release/models','release/data'):
 Path(d).mkdir(exist_ok=True,parents=True)
def stage(script):subprocess.run([sys.executable,script],check=True)
def use(name):
 p=Path(name);exec(compile(p.read_text(encoding='utf8'),str(p),'exec'),globals())
if __name__=='__main__':
 if not set(sys.argv)&{'--export','--test'}:sys.exit('Run with --export and/or --test.')
 stage('pack.py')
 use('lab.py')
 try:
  page.context.set_offline(True)
  keys=('xdu','seu','nus','ntu')
  dist='release/CampusFlight.html'
  page.set_viewport_size({'width':1440,'height':900})
  if '--export' in sys.argv:
   from metadata import collect
   from previews import take_pictures
   snapshot=collect(page,load,dist)
   stage('dataset.py')
   use('static.py')
   load('xdu',True)
   for k in keys:export_model(k)
   take_pictures(page)
   page.set_viewport_size({'width':1440,'height':900})
   stage('guide.py')
  if '--test' in sys.argv:
   for f in ['flyby_test','orbit_test','entries_test','transit_test','walking_test','roof_test','plan_test','traffic_test','people_test','sport_test','routes_test','mobile_test','touch_test','benchmark']:
    use(f+'.py')
   fs=test_flybys()
   assert not any(v['collisions'] or v['treehits'] for arr in fs.values() for v in arr)
   rings=test_orbits(dist)
   assert not any(r['failures'] or r['edge'] or r['open'] for r in rings.values())
   check_entries()
   ts=check_transit()
   assert not any(r['problems'] for r in ts.values())
   w=walk_tests(True)
   Path('qa/walk.json').write_text(json.dumps(w,indent=1),encoding='utf8')
   assert not any(r['blocked'] for r in w)
   load('ntu',True)
   check_roof()
   ps=check_planning(dist)
   assert min(v['clearance'] for arr in ps.values() for v in arr)>0
   traffic_test();people_test();check_sport()
   stage('sport_test.py')
   test_routes()
   m=phone(url=dist,k='seu')
   try:touches(m);phones(m)
   finally:m.close()
   bench(dist,frames=105)
   assert not errors,errors
 finally:end()
 if '--test' in sys.argv:
  from checks import run_checks
  run_checks(film=Path('release/CampusFlight.mp4').is_file())

