"""Load the exported GLB through a separate, unmodified glTF 2.0 reader.
For this optional check run npm install --no-save three@0.160.1 in the project directory.
Only the three reader files and the five models are served, on loopback for the duration of the test.
"""
from test import *
import json,threading,urllib.parse
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
root=Path('node_modules/three');fallback=Path('qa/gltf')
files={
 '/three.module.js':root/'build/three.module.js',
 '/loaders/GLTFLoader.js':root/'examples/jsm/loaders/GLTFLoader.js',
 '/utils/BufferGeometryUtils.js':root/'examples/jsm/utils/BufferGeometryUtils.js'}
for path,file in files.items():
 if not file.exists():files[path]=fallback/file.name
 assert files[path].is_file(),files[path]
maps=json.loads(Path('../docs/data/index.json').read_text(encoding='utf8'))['maps']
for k in maps:files['/'+k+'.glb']=Path('release/models')/(k+'.glb')
doc="""<!doctype html><meta charset='utf-8'><link rel='icon' href='data:,'><body style='margin:0'><script type='importmap'>{"imports":{"three":"/three.module.js"}}</script>
<script type='module'>
import * as T from 'three';
import {GLTFLoader} from './loaders/GLTFLoader.js';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(innerWidth,innerHeight);document.body.append(renderer.domElement);
let scene=new T.Scene(),cam=new T.PerspectiveCamera(51,innerWidth/innerHeight,.35,5600);
scene.background=new T.Color(0xbde0fb);
scene.add(new T.HemisphereLight(0xfffcf4,0xb6c3cb,1.94));
const sun=new T.DirectionalLight(0xffebdb,2.02);sun.position.set(-600,970,650);scene.add(sun);
const reader=new GLTFLoader();
window.verify=async k=>{
 const gltf=await reader.loadAsync('/'+k+'.glb');
 scene.add(gltf.scene);
 let total=0,ids=[],count=0,bad=0,shared=0;
 gltf.scene.traverse(o=>{
  if(o.userData.sceneId&&o.userData.insideOrIntersecting){ids.push(o.userData.sceneId);if(o.userData.geometryScope==='shared')shared++;else if(!o.isMesh&&!o.children.length)bad++}
  if(!o.isMesh)return;
  let g=o.geometry,a=g.getAttribute('position');
  total+=(g.index?g.index.count:a.count)/3;count++;
  for(const field of Object.values(g.attributes))if(!field.array.every(Number.isFinite))bad++
 });
 return {count,total,ids,bad,shared}
};
window.shot=v=>{
 let [x,y,z,tx,tz,ty]=v;cam.position.set(x,y,z);
 cam.lookAt(tx,ty||0,tz);renderer.render(scene,cam);return renderer.getContext().getError()
};
window.ready=true;
</script>""".encode('utf8')
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  self.path=urllib.parse.urlsplit(self.path).path
  if self.path=='/':
   self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.end_headers();self.wfile.write(doc);return
  if self.path not in files:return self.send_error(404)
  return super().do_GET()
 def do_HEAD(self):return self.send_error(405)
 def translate_path(self,path):return str(files[path].absolute())
 def guess_type(self,path):return 'text/javascript' if str(path).endswith('.js') else 'model/gltf-binary'
 def log_message(self,*args):pass
def validate():
 http=ThreadingHTTPServer(('127.0.0.1',0),Handler)
 threading.Thread(target=http.serve_forever,daemon=True).start()
 report={}
 try:
  with sync_playwright() as p:
   browser=launch(p,['--enable-unsafe-swiftshader'])
   try:
    for k,meta in maps.items():
     if len(sys.argv)>1 and k not in sys.argv[1:]:continue
     pg=browser.new_page(viewport={'width':1280,'height':768})
     pg.on('pageerror',lambda e:print(e,e.stack))
     pg.on('console',lambda e: print(e.text[:170],flush=True) if e.type=='error' else None)
     pg.goto('http://127.0.0.1:'+str(http.server_address[1])+'/')
     pg.wait_for_function('window.ready',timeout=90000)
     m=pg.evaluate('k=>verify(k)',k)
     ids=m.pop('ids');assert len(set(ids))==len(ids);ids=set(ids)
     records=json.loads(Path('../docs/data/'+k+'.geojson').read_text(encoding='utf8'))['features']
     names={f['id'] for f in records}
     m['number_of_ids']=len(ids);m['unmatched']=sorted(ids^names)
     h=meta['campus']['home'][:]
     m['render_error']=pg.evaluate('h=>shot(h)',h)
     pg.screenshot(timeout=120000,path='qa/model-'+k+'.jpg',type='jpeg',quality=92)
     report[k]=m
     print(k,m,flush=True)
     assert not m['bad'] and not m['render_error'] and not m['unmatched'] and m['total']>100000
     pg.close()
   finally:browser.close()
 finally:
  http.shutdown();http.server_close()
 Path('qa/models-loaded.json').write_text(json.dumps(report,indent=1),encoding='utf8')
if __name__=='__main__':validate()
