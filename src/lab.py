from test import *
import time,json
p=sync_playwright().start()
b=launch(p)
page=b.new_page(viewport=dict(width=1280,height=800))
errors=[]
def log(e):
 if e.type=='error':errors.append(e.text);print(e.text[:1000],flush=True)
 if e.type=='log':print(e.text[:400],flush=True)
page.on('console',log)
page.on('pageerror',lambda e:(errors.append(str(e)),print('ERROR',e,e.stack,flush=True)))
def load(k='xdu',reload=False,path='web/index.html'):
 t=time.time()
 if reload:page.goto('about:blank')
 page.goto(Path(path).absolute().as_uri()+'#'+k,timeout=100000)
 page.wait_for_function("window.ready&&D.k==='"+k+"' || document.getElementById('loading').innerText.startsWith('加载异常')",timeout=60000)
 print(k,'load',round(time.time()-t,2),flush=True)
def snap(n,code=''):
 page.evaluate('()=>{'+code+';step(0);visibility(true);prev.copy(camera.position);speed=0;display();renderer.render(scene,camera)}')
 page.wait_for_timeout(260)
 shot(page,n)
 print(n,page.evaluate('[D.k,renderer.info.render.triangles,renderer.info.render.calls,renderer.info.memory.textures]'),flush=True)
def cases(path):
 for k,items in json.loads(Path(path).read_text(encoding='utf8')).items():
  load(k)
  for n,code in items.items():snap(n,code)
def end():
 b.close();p.stop()
print('Browser ready',flush=True)
load('xdu')

