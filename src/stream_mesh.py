"""Lossless filters for the fitted CC0 vertex streams.

Keep the original 16-bit positions, UVs, indices, weights, normals, bind
transforms and morph data. Deduplicate identical attributes, take a delta
along one component of adjacent vertices, and group the two byte planes.
This runs at Pages build time only. No third-party tools required.
"""
from array import array
import base64, gzip, json, struct, sys, zlib
def compact(d):
    return json.dumps(d,separators=(',',':'),ensure_ascii=False).encode('utf8')
def prefix(d):
    data=compact(d);return struct.pack('<I',len(data))+data
def view16(data):
    a=array('H');a.frombytes(data)
    if sys.byteorder!='little':a.byteswap()
    return a
def planes(data,stride):
    src=view16(data);step=abs(stride)
    if stride<0:
        diff=[(v-src[i-step])&65535 if i>=step else v for i,v in enumerate(src)]
    else:diff=src
    # Preserve both bytes. The high byte is mostly zero/sign after subtracting.
    return bytes(n&255 for n in diff)+bytes(n>>8 for n in diff)
def filter_mesh(name,data):
    src=gzip.decompress(data)
    size=struct.unpack_from('<I',src,0)[0]+4
    meta=json.loads(src[4:size]);models=meta.get('models',meta)
    countFields=[]
    for key,pieces in models.items():
        if name=='uniform.bin':pieces=pieces['pieces']+pieces.get('coats',[])
        if name=='pace.bin':pieces=[pieces]
        for tag,n,c,offset in pieces:
            countFields.append((offset+size,n,c))
    raw=bytearray()
    rows=[]
    used={}
    refs={}
    for start,n,c in sorted(countFields):
        blocks=[(n*6,3),(n*3,1),(n*4,2)]
        if name!='profile.bin':blocks.extend([(n*4,1),(n*4,1)])
        blocks.append((c*2,3))
        cursor=start
        for kind,(length,stride) in enumerate(blocks):
            chunk=src[cursor:cursor+length]
            if chunk in used:
                rows.append([cursor,length,0,used[chunk]])
            else:
                choices=[(chunk,1,-1)]
                if stride>1:
                    choices.extend([(planes(chunk,d),d,-1) for d in (stride,-stride,-1)])
                ref=refs.get((kind,length))
                if ref is not None:
                    old=src[ref:ref+length]
                    residual=bytes((a-b)&255 for a,b in zip(chunk,old))
                    choices.append((residual,1,ref))
                    if stride>1:
                        diff=array('H',((a-b)&65535 for a,b in zip(view16(chunk),view16(old))))
                        if sys.byteorder!='little':diff.byteswap()
                        choices.append((planes(diff.tobytes(),stride),stride,ref))
                else:refs[(kind,length)]=cursor
                b,op,origin=min(choices,key=lambda x:len(zlib.compress(x[0],3)))
                rows.append([cursor,length,op,origin])
                used[chunk]=cursor;raw.extend(b)
            cursor+=length
    return prefix([len(src),size,rows])+src[:size]+raw

def encoded(name,base):
    raw=base64.b64decode(base)
    opt=gzip.compress(filter_mesh(name,raw),9,mtime=0)
    return base64.b64encode(opt).decode('ascii') if len(opt)<len(raw) else base

def reduce_js(name,src):
    if name=='pace-pack.js':
        left,right=src.split("='",1)
        data,end=right.split("'",1)
        return left+"='"+encoded('pace.bin',data)+"'"+end
    if name!='street-assets.js':return src
    data=json.loads(src[src.index('{'):src.rindex('}')+1])
    for k in ['profile.bin','uniform.bin']:
        if k in data:data[k]=encoded(k,data[k])
    return 'window.CFAssets='+json.dumps(data,separators=(',',':'),sort_keys=True)+';'

if __name__=='__main__':
    from pathlib import Path
    root=Path(__file__).resolve().parent/'web'
    src=(root/'street-assets.js').read_text('utf8');d=json.loads(src[src.index('{'):src.rindex('}')+1])
    d['pace.bin']=(root/'pace-pack.js').read_text('utf8').split("='",1)[-1].split("'")[0]
    for n in ['uniform.bin','profile.bin','pace.bin']:
        b=base64.b64decode(d[n]);z=filter_mesh(n,b)
        print(n,len(b),len(z),len(gzip.compress(z,9)))
