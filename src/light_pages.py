"""Build the static, on-demand edition suitable for GitHub Pages.

All dependencies come from this checkout. No token, cloud service, build
plugin, custom response headers or service worker is required. Asset URLs
are relative to the page, including at a /repository/ subpath.
"""
from pathlib import Path
import gzip, hashlib, json, base64, re, struct
try:
    from .stream_mesh import compact, filter_mesh
except ImportError:
    from stream_mesh import compact, filter_mesh
SRC=Path(__file__).resolve().parent
WEB=SRC/'web'
SCHOOLS=('seu','nus','xdu','ntu','nwpu')
MESH=('profile.bin','uniform.bin','pace.bin')
def source(name):return (WEB/name).read_text('utf8')
def data(name):
    s=source(name)
    return json.loads(s[s.index('{'):s.rindex('}')+1])
def save(path,buf):
    if isinstance(buf,str):buf=buf.encode('utf8')
    if not path.exists() or path.read_bytes()!=buf:path.write_bytes(buf)
def frame(db,keys):
    rows=[];out=bytearray()
    for key in sorted(keys):
        buf=db[key];rows.append((key,len(buf)));out.extend(buf)
    hdr=compact(rows)
    return struct.pack('<I',len(hdr))+hdr+out
def assets():
    db={k:base64.b64decode(v,validate=True) for k,v in data('street-assets.js').items()}
    for script in ['pace-pack.js','collection-pack.js','stage-pack.js','courtyard-song.js','arboretum.js']:
        source_text=source(script)
        entries=re.findall(r"CFAssets\['([^']+)'\]\s*=\s*'([^']+)';",source_text)
        if not entries or len(entries)!=source_text.count('CFAssets['):
            raise ValueError(f'Unrecognized asset declaration in {script}')
        for key,raw in entries:
            if key in db:raise ValueError('Duplicate asset '+key)
            db[key]=base64.b64decode(raw,validate=True)
    for key in MESH:db[key]=gzip.compress(filter_mesh(key,db[key]),9,mtime=0)
    return db
def lookup(d):
    # Keep building indices stable. Full polygons are hydrated in the same
    # objects on a campus change, so previously selected hits stay valid.
    stub={k:d[k] for k in ('k','r','mx','my','lon','lat','border')}
    keys=('i','id','x','z','n','alias','zh','hall','unit','manual')
    stub['b']=[{k:b[k] for k in keys if k in b} for b in d['b']]
    stub['roads']=[row for row in d['roads'] if len(row)>4 and row[4] and row[0] in ('walk','road')]
    stub['markers']=[m for m in d['markers'] if m[0]=='bus']
    return stub
def embedded_copy(html, dest):
    """Mirror the portal's offline download using only generated site files."""
    urls=sorted(set(re.findall(r'play/[a-z0-9-]+\.[a-f0-9]{16}\.(?:bin|webp)',html)))
    if not urls or html.count('/*LOCAL*/null')!=1:raise ValueError('missing embed point')
    blocks={}
    for url in urls:
        text=base64.b64encode((dest/url).read_bytes()).decode('ascii')
        if url.endswith('.webp'):html=html.replace(url,'data:image/webp;base64,'+text)
        else:blocks[url]=text
    return html.replace('/*LOCAL*/null',json.dumps(blocks,separators=(',',':')))
def build(dest,offline=None):
    dest=Path(dest);parts=dest/'play'
    parts.mkdir(exist_ok=True,parents=True)
    if offline:
        offline=Path(offline)
        if dest.resolve()==offline.resolve():raise ValueError('Choose a different directory for offline copies')
        offline.mkdir(exist_ok=True,parents=True)
    live=set()
    def asset(label,buf,ext='bin',compress=True):
        key=hashlib.sha256(buf).hexdigest()[:16]
        path=parts/(label+'.'+key+'.'+ext)
        live.add(path.name)
        save(path,gzip.compress(buf,9,mtime=0) if compress else buf)
        return 'play/'+path.name
    def js(name):
        return ('/* '+source('THREE-LICENSE.txt')+' */\n' if name=='three.min.js' else '')+source(name)
    media=assets()
    # The art guide and the renderer share the exact same original study.
    # Keep a single cacheable WebP, also used by both offline builders.
    study=asset('look-study',media.pop('look-study.webp'),'webp',False)
    core=set('sky.webp gold.webp road-light.bin bitumen.webp bitumen-normal.webp pavers.webp lawn.webp'.split())
    people=set('profile.bin uniform.bin pace.bin summer.bin speech.bin tailored.bin collection.bin looks.bin'.split())
    people.update(k for k in media if k.startswith(('cast-','casual-')))
    cars={k[:-4]:asset(k[:-4],media[k]) for k in ('family-sedan.glb','supercar.glb')}
    extra=set(media)-core-people-{k+'.glb' for k in cars}
    # Avoid one character download too large for a small browser memory
    # cache. Retouching a face also leaves the rig and textile packs valid.
    looks={'looks.bin'} | {k for k in people if k.endswith('-skin.webp')}
    clothes={'collection.bin','summer.bin'} | {k for k in people if k.startswith('casual-')}
    hair={k for k in people if k.startswith('cast-')}-looks
    roles={'people':people-looks-clothes-hair,'portrait':looks,'wardrobe':clothes,'hair':hair}
    assert set.union(*roles.values())==people and sum(map(len,roles.values()))==len(people)
    packs=[asset(label,frame(media,keys)) for label,keys in roles.items()]
    packs.append(asset('ground',frame(media,core)))
    campusPacks=packs+[asset('streets',frame(media,extra))]
    look={};maps={}
    for k in SCHOOLS:
        d=data(k+'.js');look[k]=lookup(d);maps[k]=asset(k,compact(d))
    index=asset('lookup',compact(look))
    photos={k:asset('cover-'+k,base64.b64decode(url.split(',')[1]),'webp',False) for k,url in data('arrival.js').items()}
    photos['nwpu']=asset('cover-nwpu',(WEB/'nwpu-cover.webp').read_bytes(),'webp',False)
    foothills={k:asset('relief-'+k,compact(v)) for k,v in data('hinterland.js').items()}
    manifest={'relief':foothills,'assets':campusPacks,'study':study,'maps':maps,'cars':cars,'index':index}
    campusBody=source('index.html')
    line=r'<script src="([^"]+)"></script>'
    ignore={k+'.js' for k in SCHOOLS}|{'hinterland.js','boarding.js','arrival.js','arboretum.js','pace-pack.js','collection-pack.js','stage-pack.js','courtyard-song.js','street-assets.js'}
    def order(s):return [n for n in re.findall(line,s) if n not in ignore]
    shared={'three.min.js'}
    common=asset('engine',compact({name:js(name) for name in sorted(shared)}))
    def compile(name,html,files):
        files['order']=order(html);files['common']=common
        code={n:js(n) for n in files['order'] if n not in shared}
        files['code']=asset('campus',compact(code))
        def swap(m):
            key=m.group(1)
            if key=='boarding.js':return '<script>'+source(key)+'</script>'
            if key=='arrival.js':return '<script>const arrivalPhotos='+compact(photos).decode()+';</script>'
            return ''
        html=re.sub(line,swap,html)
        html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+source(m.group(1))+'</style>',html)
        boot=source('stream-player.js').replace('/*FILES*/{}',compact(files).decode().replace('<','\\u003c')).replace('</script','<\\/script')
        html=html.replace('</body>',f'<noscript>浏览校园需要启用 JavaScript。</noscript><script>\n{boot}\n</script></body>')
        if '<script src=' in html or '/*FILES*/{}' in html:raise ValueError(name)
        save(dest/name,html)
        need=files['assets']+[common,files['code']]
        need.extend([index,study,photos['seu'],maps['seu'],foothills['nanjing']])
        print(name,'shell',len(html.encode()),'cold',len(html.encode())+sum((dest/k).stat().st_size for k in need))
    compile('CampusFlight.html',campusBody,manifest)
    if offline:
        name='CampusFlight.html'
        save(offline/name,embedded_copy((dest/name).read_text('utf8'),dest))
        print('standalone',name,(offline/name).stat().st_size)
    # Remove only the previous build's generated, unmodified files. User
    # additions and all unrelated files are outside this list.
    report=parts/'files.json'
    if report.is_file():
        old=json.loads(report.read_text('utf8'))
        for k,h in old.items():
            if k in live or not re.fullmatch(r'[a-z0-9-]+\.[a-f0-9]{16}\.(?:webp|bin)',k):continue
            p=parts/k
            if p.is_file() and not p.is_symlink() and hashlib.sha256(p.read_bytes()).hexdigest()==h:p.unlink()
    save(report,json.dumps({k:hashlib.sha256((parts/k).read_bytes()).hexdigest() for k in sorted(live)},sort_keys=True,indent=1))
    print('shared and scene data',len(live),sum((parts/k).stat().st_size for k in live))
    return manifest
if __name__=='__main__':
    import sys
    build(sys.argv[1] if len(sys.argv)>1 else SRC.parent/'docs',sys.argv[2] if len(sys.argv)>2 else SRC/'release')
