"""Build portable, animated glTF 2.0 vehicles with the same local renderer as the game.

    python vehicles.py
    python vehicles.py --low -o release/vehicles-light
"""
from pathlib import Path
import argparse, json, struct
from test import launch, sync_playwright
base=Path(__file__).resolve().parent
web=base/'web'
from fleet_files import models
def write(out,low=False):
 out.mkdir(exist_ok=True,parents=True)
 with sync_playwright() as p:
  browser=launch(p)
  try:
   tab=browser.new_page(accept_downloads=True)
   tab.set_default_timeout(45000)
   tab.set_content('<!DOCTYPE html><meta charset=utf-8><title>Campus Flight · Studio</title>')
   tab.add_script_tag(path=str(web/'three.min.js'))
   tab.add_script_tag(content='const T=THREE;')
   for file in models+['vehicle-glb']:tab.add_script_tag(path=str(web/(file+'.js')))
   for kind in ('sl63','apache'):
    with tab.expect_download() as job:
     total=tab.evaluate('([kind,low])=>VehicleGLB.download(kind,0,low)',[kind,low])
    output=out/job.value.suggested_filename
    job.value.save_as(output)
    data=output.read_bytes()
    magic,version,length,n,fmt=struct.unpack_from('<4s4I',data)
    assert (magic,version,length,fmt)==(b'glTF',2,total,0x4E4F534A) and len(data)==total
    meta=json.loads(data[20:20+n].decode())
    assert 'uri' not in meta['buffers'][0] and all('bufferView' in i for i in meta['images'])
    clips=meta['animations']
    print(output.name,len(data),'bytes,',len(meta['meshes']),'meshes,',' / '.join(c['name'] for c in clips),flush=True)
  finally:browser.close()
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('-o','--out',type=Path,default=base/'release'/'vehicles')
 parser.add_argument('--low',action='store_true')
 opts=parser.parse_args()
 write(opts.out.resolve(),opts.low)
