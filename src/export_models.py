"""Export the local summer scenery. Run from src after building the site."""
from test import launch, sync_playwright
from pathlib import Path
import json, sys, hashlib

def write_model(browser, k):
 page=browser.new_page(viewport={'width':980, 'height':620},accept_downloads=True)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.set_default_timeout(360000)
 try:
  page.add_init_script(path='export_tags.js')
  page.goto(Path('release/CampusFlight.html').resolve().as_uri()+'?q=0#'+k,wait_until='domcontentloaded')
  page.wait_for_function("window.ready===true && D.k===location.hash.slice(1)",timeout=160000)
  page.evaluate("""async()=>{
   window.ready=false;
   stopTour();winter=false;lights='day';weather();reset(false);step(0);
   await document.fonts.ready;
   renderer.render(scene,camera);
   if(!window.offlineOwners)throw Error('Export tagger missing')
  }""")
  with page.expect_download(timeout=360000) as pending:
   result=page.evaluate(Path('export.js').read_text(encoding='utf8'))
  if errors:raise RuntimeError(errors[:4])
  tmp=pending.value
  target=Path('release/models')/(k+'.glb')
  tmp.save_as(target);tmp.delete()
  if result['bytes']!=target.stat().st_size:raise RuntimeError('Truncated model')
  with target.open('rb') as f:
   h=hashlib.sha256()
   for block in iter(lambda:f.read(1<<21),b''):h.update(block)
  result['sha256']=h.hexdigest()
  print(k,result,flush=True)
  return result
 finally:page.close()

def run(keys):
 maps=json.loads(Path('../docs/data/index.json').read_text(encoding='utf8'))['maps']
 if set(keys)-set(maps):raise ValueError('Unknown map')
 out=Path('release/models')
 out.mkdir(exist_ok=True,parents=True)
 with sync_playwright() as pl:
  b=launch(pl,['--enable-unsafe-swiftshader','--disable-renderer-backgrounding'])
  try:report={k:write_model(b,k) for k in (keys or maps)}
  finally:b.close()
 for k,v in report.items():(out/(k+'.json')).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
if __name__=='__main__':run(sys.argv[1:])
