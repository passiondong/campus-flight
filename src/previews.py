"""Create offline catalogue art directly from the released WebGL scenes.
Run with python previews.py. The player and all resources are file URLs.
"""
from pathlib import Path
import base64,time,json
from test import launch,sync_playwright
from playwright.sync_api import Page
camps=['xdu','seu','nus','ntu']
# t is normalised time within a flight or orbit. Flight entries follow the GUI.
samples={
 'xdu':[.049,.903,.164,.136,.79],
 'seu':[.234,.174,.10,.173,.242,.585,.16],
 'nus':[.17,.587,.669,.55,.153,.357,.048],
 'ntu':[.924,.57,.683,.587,.86,.46,.556,.686]}
# Location in carousel, phase, lighting
front={
 'xdu':(1,.15,'day'),'seu':(2,.21,'day'),'nus':(14,.28,'day'),'ntu':(1,.16,'day')}
render="""([mode,n,t,rain,lit,fov])=>{
 stopTour();
 if(lights!==lit || winter!==rain){winter=rain;lights=lit;weather()}
 camera.fov=fov;camera.updateProjectionMatrix();
 let v=mode==='stop'?cameraAtStop(school.poi[n-1],t):mode==='home'?view(...school.home):flightCurve(flybys[D.k][n-1])(t);
 goto(v,0);step(0);visibility(true);prev.copy(camera.position);speed=0;trackSun();
 Journey.onFrame(.016);CourtDay.draw(.016,true);Venues.step(.016);
 renderer.shadowMap.needsUpdate=true;reflectWater(performance.now(),true);drawScene();
 return renderer.domElement.toDataURL('image/jpeg',.928)
}"""
def save_image(tab,path,mode,n,t,rain=False,lit='day',fov=58):
 blob=tab.evaluate(render,[mode,n,t,rain,lit,fov])
 path.write_bytes(base64.b64decode(blob.split(',')[1]))
def take_pictures(tab,keys=camps,choices=('stops','flights','covers')):
 root=Path('release/preview');root.mkdir(parents=True,exist_ok=True)
 tab.context.set_offline(True)
 for k in keys:
  tab.goto(Path('release/CampusFlight.html').absolute().as_uri()+'?q=2#'+k,timeout=120000)
  tab.wait_for_function("window.ready===true && D.k===location.hash.slice(1)",timeout=80000)
  tab.evaluate("document.body.classList.add('clean')")
  def setup(w,h):
   tab.set_viewport_size(dict(width=w,height=h));tab.evaluate('resize()')
  if 'stops' in choices:
   setup(720,432)
   for i in range(tab.evaluate("school.poi.length")):
    save_image(tab,root/(k+'-s'+str(i+1)+'.jpg'),'stop',i+1,.09)
  if 'flights' in choices:
   setup(1100,660)
   assert len(samples[k])==tab.evaluate('flybys[D.k].length')
   for i,t in enumerate(samples[k]):
    save_image(tab,root/(k+'-f'+str(i+1)+'.jpg'),'flight',i+1,t)
  if 'covers' in choices:
   setup(1728,1056)
   i,t,light=front[k]
   for j in range(2):
    tab.evaluate('season=>{winter=season;weather()}',bool(j))
    tab.wait_for_timeout(350)
    save_image(tab,root/(k+('-winter' if j else '-summer')+'.jpg'),'stop',i,t,bool(j),'day' if j else light,55)
  print('Catalogue photos',k,flush=True)
if __name__=='__main__':
 with sync_playwright() as p:
  browser=launch(p)
  tab=browser.new_page(viewport={'width':1440,'height':900})
  tab.on('pageerror',lambda e: print('ERROR',e,e.stack,flush=True))
  take_pictures(tab)
  browser.close()

