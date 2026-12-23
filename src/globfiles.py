"""Optional upstream footprint extracts from Che et al., 3D-GloBFP v3 (2020).
   These regional files are used for height diagnostics before calibration."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import requests,zipfile
def obtain(task):
 grid,link,size=task
 path=Path('raw')/(str(grid)+'.zip')
 if not path.exists() or path.stat().st_size!=size:
  with requests.get('https://ndownloader.figshare.com/files/'+str(link),timeout=(18,95),stream=True) as r:
   print(grid,r.status_code,r.headers.get('content-length'),flush=True);r.raise_for_status()
   tmp=path.with_suffix('.part')
   with tmp.open('wb') as f:
    for data in r.iter_content(524288):f.write(data)
   assert tmp.stat().st_size==size
   tmp.replace(path)
 with zipfile.ZipFile(path) as z:print(grid,[(m.filename,m.file_size) for m in z.infolist()][:8],flush=True)
if __name__=='__main__':
 Path('raw').mkdir(exist_ok=True)
 with ThreadPoolExecutor(2) as pool:
  tasks=[(2058,59222480,142905955),(2184,54098804,140048915),(2336,54107453,196269511)]
  for future in [pool.submit(obtain,t) for t in tasks]:
   try:future.result()
   except Exception as ex:print(type(ex).__name__,flush=True)

