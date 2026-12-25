"""Optional real-time end-to-end journey. Allow about ten minutes on a desktop."""
from test import launch,sync_playwright
from pathlib import Path
import json
import argparse
def run(quality=1):
 if quality not in (0,1,2):raise ValueError('Unknown quality level')
 with sync_playwright() as p:
  browser=launch(p)
  try:
   page=browser.new_page(viewport={'width':1320,'height':763})
   page.context.set_offline(True)
   errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto(Path('release/CampusFlight.html').resolve().as_uri()+f'?drive=sedan&ride=shuttle&q={quality}#seu')
   page.wait_for_function('window.ready && Journey.driving && StreetLife.active && Lifts.near',timeout=115000)
   result=json.loads(page.evaluate(Path('shuttle_test.js').read_text('utf8')))
   print(result)
   assert not errors,errors
   assert result['ok'] and result['quality']==quality and sum(r['metres'] for r in result['legs'])>3000,result
   Path('qa').mkdir(exist_ok=True)
   filename=['shuttle-smooth','shuttle','shuttle-detail'][quality]
   Path('qa',filename+'.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
  finally:browser.close()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument('--quality',type=int,choices=[0,1,2],default=1,help='0 smooth / 1 standard / 2 detailed')
 run(parser.parse_args().quality)
