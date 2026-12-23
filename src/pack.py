from pathlib import Path
import re,zipfile,shutil,sys
root=Path('web')
release=Path('release')
release.mkdir(exist_ok=True)
def load(name):return (root/name).read_text(encoding='utf8')
def script(m):
 name=m.group(1)
 code=load(name).replace('</script','<\\/script')
 if name=='three.min.js':code='/* '+load('THREE-LICENSE.txt')+' */\n'+code
 return '<script>\n'+code+'\n</script>'
html=re.sub(r'<script src="([^"]+)"></script>',script,load('index.html'))
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+load(m.group(1))+'</style>',html)
assert '<script src=' not in html and 'rel="stylesheet"' not in html
(release/'CampusFlight.html').write_text(html,encoding='utf8')
print('Single file',len(html.encode('utf8')))
sources="""pack.py export.js build.py dem.py sat.py extract.py infer.py heights.py calibrate.py check.py README.md SOURCES.md
parts.py surround.py static.py lab.py test.py benchmark.py routes_test.py walking_test.py flyby_test.py mobile_test.py flyby_board.py
hive_fit.py globfiles.py globbounds.py openbuild.py compare.py height_fit.py refine.py landscape.py additions.py evidence.py residences.py
paths.py lanes.py seu_update.py engineering.py recent.py orthos.py ridge_update.py traffic_test.py sport_test.py touch_test.py
transit_test.py people_test.py graduate.py academy.py sport_update.py culture_update.py laboratories.py gate_update.py
usc_update.py yih_update.py ntuhalls.py art_update.py shelters.py roofs.py plan_test.py roof_test.py metadata.py dataset.py
registry.js registry.css glb_check.py reproduce.py report.py previews.py guide.py guide.css guide-template.html checks.py orbit_test.py entries_test.py season_test.py cinema.py cinema.js score.py
validate/check.cjs""".split()
testdata="""scenes models-loaded weather browser benchmark walk entries orbits adm-walk transit custom-routes flybys people sport traffic
xdu-validation seu-validation nus-validation ntu-validation""".split()
def include_sources():
 files=[p for p in root.iterdir() if p.is_file() and p.suffix in ['.html','.css','.js','.txt']]
 files+=[Path(p) for p in sources]+[Path('qa')/(n+'.json') for n in testdata]
 for k in ['xdu','seu','nus','ntu']:
  for pat in ['cal','parts','heights','forest','cogs','shades']:
   p=Path('raw')/(k+pat+'.json')
   if p.exists():files.append(p)
 return sorted(set(files))
def digest(file):
 import hashlib
 with file.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
if '--zip' in sys.argv:
 target=release/'CampusFlight-source.zip'
 with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for p in include_sources():
   if p.suffix=='.py':compile(p.read_text(encoding='utf8'),str(p),'exec')
   z.write(p,p.as_posix())
 with zipfile.ZipFile(target) as z:
  assert not z.testzip()
  print(len(z.infolist()),'source files verified')
if '--deliver' in sys.argv or '--manifest' in sys.argv:
 manifest=release/'SHA256SUMS.txt'
 records={p.relative_to(release).as_posix():digest(p) for p in sorted(release.rglob('*')) if p.is_file() and p!=manifest}
 manifest.write_text(''.join(h+'  '+k+'\n' for k,h in records.items()),encoding='utf8')
 records[manifest.name]=digest(manifest)
 if '--deliver' in sys.argv:
  out=Path.home()/'Desktop'/'云游校园'
  assert out.parent.resolve()==(Path.home()/'Desktop').resolve()
  out.mkdir(exist_ok=True)
  assert not out.is_symlink()
  for name,expected in records.items():
   dest=out/name
   if not dest.resolve().is_relative_to(out.resolve()):raise ValueError(dest)
   dest.parent.mkdir(exist_ok=True,parents=True)
   if dest.is_file() and digest(dest)==expected:continue
   shutil.copy2(release/name,dest)
   assert digest(dest)==expected,dest
  print('Verified',len(records),'delivered files at',out)

