from math import *
import requests,io,concurrent.futures
from PIL import Image
from pathlib import Path
import numpy as np
Z=14
def merc(x,y):
 return (x+180)/360*2**Z,(1-asinh(tan(radians(y)))/pi)/2*2**Z
def tile(xy):
 x,y=xy
 path=Path('raw/%d-%d.png'%xy)
 if not path.exists():
  r=requests.get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',timeout=60)
  r.raise_for_status()
  path.write_bytes(r.content)
 v=np.asarray(Image.open(path)).astype(float)
 return v[:,:,0]*256+v[:,:,1]+v[:,:,2]/256-32768
centers=dict(xdu=(108.829,34.125),seu=(118.81558,31.88915),ntu=(103.683,1.3485),nus=(103.7755,1.298))
if __name__=='__main__':
 for k,(lon,lat) in centers.items():
  x,y=merc(lon,lat)
  xx,yy=floor(x-1),floor(y-1)
  with concurrent.futures.ThreadPoolExecutor(4) as ex:
   tiles=list(ex.map(tile,[(xx+i,yy+j) for j in range(3) for i in range(3)]))
  a=np.block([tiles[0:3],tiles[3:6],tiles[6:9]])
  print(k,np.percentile(a,[0,25,50,75,100]),flush=True)
  np.savez('raw/'+k+'.npz',a=a,x=(x-xx)*256-.5,y=(y-yy)*256-.5,m=40075016.686*cos(radians(lat))/2**(Z+8))

