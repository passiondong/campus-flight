import sys,os,shutil
sys.path.insert(0,'libs')
from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
def shot(page,name):
 page.screenshot(path='qa/'+name+'.png',timeout=60000)
 im=Image.open('qa/'+name+'.png')
 im.thumbnail((1050,680))
 im.save('qa/'+name+'.jpg',quality=92)
def launch(p,opts=[]):
 chrome=os.environ.get('CAMPUS_CHROME') or shutil.which('google-chrome') or shutil.which('chrome')
 if not chrome:
  windows=Path(os.environ.get('PROGRAMFILES','C:/Program Files'))/'Google/Chrome/Application/chrome.exe'
  chrome=str(windows) if windows.is_file() else None
 return p.chromium.launch(executable_path=chrome,args=['--disable-background-timer-throttling',*opts],headless=True)
def run():
 with sync_playwright() as p:
  b=launch(p)
  page=b.new_page(viewport={'width':1440,'height':900})
  page.on('pageerror',lambda e: print('ERROR',e,e.stack,flush=True))
  page.on('console',lambda e: print(e.type,e.text[:600],flush=True))
  print(page.evaluate("""()=>{let g=document.createElement('canvas').getContext('webgl2');return g&&g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}"""),flush=True)
  for k in sys.argv[1:]:
   page.goto(Path('web/index.html').absolute().as_uri()+'#'+k)
   page.wait_for_function('window.ready===true && D.k===location.hash.slice(1)',timeout=90000)
   page.wait_for_timeout(1000)
   shot(page,k)
   print(k,page.evaluate('renderer.info.render'),flush=True)
  b.close()
if __name__=='__main__':run()

