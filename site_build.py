"""Rebuild GitHub Pages from src/web and the exported data in docs."""
import base64
import csv
import gzip
import json
from html import escape
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
SRC, DOCS = ROOT / "src", ROOT / "docs"

def read(p):
    return p.read_text(encoding="utf-8")

def save(p, text):
    p.write_text(text, encoding="utf-8", newline="\n")

def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")

def player():
    from src.light_pages import build
    build(DOCS, SRC/"release")

def garage():
    from src.fleet_files import models
    page=SRC/'portal'
    html=read(page/'garage.html')
    # Keep the stage a single portable document. Compress the exact sources
    # together, including Three.js, with stable input order and timestamp.
    names=['three.min',*models,'vehicle-stage','studio-probe','vehicle-glb']
    scripts=[read(SRC/'web'/(name+'.js')) for name in names]
    scripts.insert(1,'const T=THREE;')
    scripts.append(read(page/'garage.js'))
    packed=gzip.compress(json.dumps(scripts,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
    html=(html.replace('__CSS__',read(page/'garage.css'))
          .replace('__PROGRAMS__',base64.b64encode(packed).decode('ascii')))
    save(DOCS/'garage.html',html)

def guide():
    meta = json.loads(read(DOCS/"data/index.json"))["maps"]
    with (DOCS/"data/buildings.csv").open(encoding="utf-8-sig", newline="") as f:
        entries = [[r["campus"],r["scene_id"],r["name"],r["name_alt"],float(r["height_m"]),
                    int(r["levels_model"]),r["height_source"],r["model_type"],r["keywords"],
                    r["state"],int(r["footprint_m2"]),r["roof_rgb"],r["model_id"]]
                   for r in csv.DictReader(f)]
    if len(entries) != sum(item["counts"]["inCampus"] for item in meta.values()):
        raise ValueError("The building table and the exported index are out of sync.")
    template = read(SRC/"guide-template.html")
    for old, new in [
        ('<a id="model" download><svg><use href="#box"/></svg>模型 <code id="modelType"></code></a>',
         '<a href="index.html#files"><svg><use href="#box"/></svg>保存离线游戏</a>'),
        ("get('modelType').textContent='GLB · '+record.size+' MB';get('model').href='models/'+k+'.glb';",""),
        ('<a href="CampusFlight-source.zip" download>下载源码</a>', '<a href="data/stops.geojson" download>地标 GeoJSON</a>'),
        ("preview、models 和 data","preview 和 data"),
        ("README.md","manual.html"), ("SOURCES.md","sources.html"),
        ("/*THEME*/",read(SRC/"guide.css")+"\n"+read(SRC/"registry.css")),
        ("/*REGISTRY*/",read(SRC/"registry.js").replace("/*BLOCKS*/", compact(entries))),
        ("/*META*/",compact(meta)),
    ]:
        if old not in template:
            raise ValueError("Check guide-template.html for a changed field: "+old[:50])
        template = template.replace(old, new)
    template = template.replace('<div class="logo">','<a class="logo" href="index.html" aria-label="返回云游校园首页">').replace('</small></div><nav>','</small></a><nav>')
    template = template.replace('<main>','''<main><a href="index.html" class="road"><span><b>‹　回到出发页</b>　 选择车型、季节和地面活动</span><b>试试九龙湖顺风车 →</b></a>''')
    template = template.replace('</style>', '''
.logo{text-decoration:none;color:inherit;display:flex;gap:10px;align-items:center}.logo strong{font-size:22px}
.road{padding:14px 21px;background:#163d36;border-radius:15px;color:#e7fcf0;display:flex;flex-wrap:wrap;justify-content:space-between;text-decoration:none;gap:9px;font-size:14px;margin:0 0 18px}
.road b{color:#a3f6cd}.road:hover{background:#215548}
@media(max-width:780px){.logo small{display:none}.logo strong{font-size:17px}.road{font-size:13px;padding:12px 16px}}
</style>''')
    save(DOCS/"atlas.html", template)

def portal():
    directory = SRC/"portal"
    html = read(directory/"home.html")
    maps = json.loads(read(directory/"drive-lines.json"))
    for school, data in maps.items():
        for stop in data["journeys"]:
            picture = DOCS / "gallery" / "drives" / f"{school}-{stop}.webp"
            if not picture.is_file():
                raise FileNotFoundError(picture)
    rides = read(SRC/"web/scenic-drives.js")
    route_code = read(directory/"drives.js").replace("/*DRIVE_MAPS*/",compact(maps))
    page = read(directory/"drives.html").replace("/*DRIVE_STYLE*/",read(directory/"drives.css"))
    save(DOCS/"drives.html",page.replace("/*DRIVE_CODE*/",rides+"\n"+route_code))
    from src.kent_directory import build as kent_directory
    kent_directory(DOCS)
    for feature in ('expressions.html','district.html','portraits.html','walkthrough.html',
                    'jiulong.html','jiulong-map.html','jiulong-sources.html','museum.html','streets.html','walks.html'):
        save(DOCS/feature,read(directory/feature))
    html = html.replace("/*PORTAL_STYLE*/",read(directory/"home.css")+"\n"+read(directory/"extra.css"))
    html = html.replace("<!--JOURNEYS-->",read(directory/"extra.html"))
    size = (SRC/"release"/"CampusFlight.html").stat().st_size / 1_000_000
    html = html.replace("<!--OFFLINE_SIZE-->",f"{size:.1f}")
    stats = json.loads(read(DOCS/"data/index.json"))
    maps = list(stats["maps"].values())
    html = html.replace("<!--COUNTS-->",f"{stats['records']:,} 条建筑记录　·　{sum(len(s['campus']['poi']) for s in maps)} 处地标　·　{sum(len(s['flights']) for s in maps)} 条航线")
    html = html.replace("<!--STOP_COUNT-->",str(sum(len(s['campus']['poi']) for s in maps)))
    script = read(directory/"home.js").replace("/*EXTRA*/",rides+"\n"+read(directory/"extra.js"))
    html = html.replace("/*PORTAL_JS*/",script)
    save(DOCS/"index.html",html.replace("<!--PRIVATE_RESOURCES-->",""))
    return html

def articles():
    import markdown
    pages = {"README.md":("manual.html","玩法手册"),"SOURCES.md":("sources.html","地理来源"),
             "art-direction.md":("art.html","人物设计"),
             "STREET-ASSETS.md":("street.html","街景素材"),
             "验证报告.md":("verification.html","验证报告"),"data/建筑参考资料.md":("references.html","建筑参考")}
    nav = '<a href="index.html">← 云游校园</a><a href="atlas.html">五校地图</a>' + "".join(f'<a href="{url}">{title}</a>' for url,title in pages.values())
    for filename,(target,title) in pages.items():
        text = read(DOCS/filename).replace("](../SOURCES.md)","](SOURCES.md)")
        if filename.startswith("data/"):
            text = text.replace("](buildings.csv)","](data/buildings.csv)")
        for before,(after,_) in pages.items():
            text = text.replace("]("+before+")","]("+after+")")
        body = markdown.markdown(text, extensions=["tables","sane_lists"])
        save(DOCS/target, """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>"""+escape(title)+""" · 云游校园</title><style>
*{box-sizing:border-box}body{max-width:1000px;margin:auto;padding:18px 5% 60px;color:#1a3439;
font:16px/1.85 system-ui,"Microsoft YaHei",sans-serif;background:#f8faf9;overflow-wrap:anywhere}
nav{display:flex;gap:16px;flex-wrap:wrap;padding:8px 0 14px;border-bottom:1px solid #bbd5d1}
h1,h2{line-height:1.38;margin-top:1.45em}h1{font-size:clamp(26px,4vw,40px)}h2{font-size:24px}
a{color:#066969;text-underline-offset:4px}nav a{font-weight:600}li+li{margin-top:.55em}
table{border-collapse:collapse;display:block;overflow:auto;font-size:.93rem;text-align:left}
td,th{min-width:88px;border-bottom:1px solid #d2e1de;padding:9px}tr:nth-child(odd){background:#fff}
main img{display:block;width:100%;max-width:100%;height:auto;border-radius:14px}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.6;background:#e5efec;border-radius:12px;padding:20px}
th{color:white;background:#204d52}code{background:#e5efec;padding:1px 4px}
</style><nav>"""+nav+"</nav><main>"+body+"</main></html>\n")

if __name__ == "__main__":
    player()
    if "--player-only" not in sys.argv:
        garage()
        portal()
        guide()
        articles()
    print("Built", DOCS)
