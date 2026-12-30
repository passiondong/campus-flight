"""Generate the atlas from the actual packaged WebGL meshes.
From src/, run python previews.py, then node portal/catalog.cjs (requires sharp).
Re-render part of the atlas with optional identifiers like nwpu or seu-f9.
"""
from pathlib import Path
import base64,time,json,sys
from test import launch,sync_playwright
camps=['nwpu','seu','xdu','ntu','nus']
# Normalised times for one representative frame per route.
samples={
 'xdu':[.049,.903,.164,.136,.79],
 'seu':[.234,.174,.10,.173,.48,.585,.16,.413,.194,.613,.842,.631,.621,.51,.051,.387,.337,.238,.051,.194,.333,.337,.84],
 'nus':[.17,.587,.669,.55,.48,.357,.048],
 'ntu':[.924,.57,.683,.587,.445,.46,.337,.686,.314],
 'nwpu':[.188,.91,.71]}
front={'xdu':(1,.15),'seu':(2,.21),'nus':(14,.28),'ntu':(1,.16),'nwpu':(1,.133)}
times={}
render="""([mode,n,t,w,lit])=>{
 stopTour();
 winter=w!=='summer';snowOverride=w==='snow';shower=false;lights=lit;
 if(window.catalogLight!==lit+w){weather();StreetFX.refresh();window.catalogLight=lit+w}
 let route=mode==='flight'?flybys[D.k][n-1]:null;
 const v=route?(route.sample||flightCurve(route))(t):cameraAtStop(school.poi[n-1],t);
 goto(v,0);step(0);visibility(true);prev.copy(camera.position);speed=0;trackSun(true);
 Venues.step(2);Journey.onFrame(.016);
 const plum=D.k==='seu'&&mode==='stop'&&school.poi[n-1][0]==='梅园篮球场';
 if(plum)destination={stop:school.poi[n-1]};
 CourtDay.draw(.016,true);Venues.step(.016);
 if(plum)destination=null;
 renderer.shadowMap.needsUpdate=true;reflectWater(performance.now(),true);drawScene();
 const gl=renderer.getContext().getError();if(gl)throw Error("WebGL "+gl);
 return renderer.domElement.toDataURL('image/png').split(',')[1]
}"""
def take_pictures(tab,keys=camps,choices=('stops','flights','covers','moments'),dest=None,files=None):
 root=Path(dest or 'release/preview');root.mkdir(parents=True,exist_ok=True)
 tab.context.set_offline(True)
 for k in keys:
  if files and not any(a==k or a.startswith(k+'-')for a in files):continue
  now=time.monotonic()
  tab.goto((Path(__file__).parent/'release/CampusFlight.html').absolute().as_uri()+'?q=2#'+k,timeout=120000)
  tab.wait_for_function("window.ready===true && D.k===location.hash.slice(1)",timeout=99000)
  tab.evaluate("document.body.classList.add('clean');window.ready=false")
  def setup(w,h,fov=58):
   tab.set_viewport_size(dict(width=w,height=h));tab.evaluate('f=>{resize();camera.fov=f;camera.updateProjectionMatrix()}',fov)
  def photo(code,i,t=.09,w='summer',light='day',mode='stop'):
   name=k+'-'+code
   if files and k not in files and name not in files:return
   blob=tab.evaluate(render,[mode,i,times.get(name,t),w,light])
   data=base64.b64decode(blob)
   if len(data)<3000:raise ValueError('Empty capture '+name)
   (root/(name+'.png')).write_bytes(data)
  if 'stops' in choices:
   setup(840,504)
   for i in range(tab.evaluate('school.poi.length')):photo('s'+str(i+1),i+1)
  if 'flights' in choices:
   setup(1110,666)
   assert len(samples[k])==tab.evaluate('flybys[D.k].length')
   for i,t in enumerate(samples[k]):photo('f'+str(i+1),i+1,t,mode='flight')
  if 'covers' in choices:
   setup(1728,1056,55)
   for w in ['summer','winter']:photo(w,*front[k],w)
  if 'moments' in choices:
   setup(1080,648,56)
   for w,l in [('summer','day'),('winter','day'),('snow','gold'),('summer','night')]:
    photo(('winter' if w=='snow' else w)+'-'+l,1,.157,w,l)
  print('Atlas',k,round(time.monotonic()-now,1),flush=True)
if __name__=='__main__':
 with sync_playwright() as p:
  browser=launch(p);errors=[]
  tab=browser.new_page(viewport={'width':1440,'height':900})
  tab.on('pageerror',lambda e:errors.append(str(e)[:300]))
  tab.on('console',lambda e:errors.append(e.text[:320]) if e.type=='error' else None)
  try:take_pictures(tab,files=sys.argv[1:])
  finally:browser.close()
  assert not errors,errors[:3]
