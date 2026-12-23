"""Rebuild GitHub Pages from src/web and the exported data in docs."""
import csv
import json
from html import escape
from pathlib import Path
import shutil
import subprocess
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
    subprocess.run([sys.executable, "pack.py"], cwd=SRC, check=True)
    shutil.copyfile(SRC/"release/CampusFlight.html", DOCS/"CampusFlight.html")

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
         '<a href="CampusFlight.html" download><svg><use href="#box"/></svg>下载离线网页</a>'),
        ("get('modelType').textContent='GLB · '+record.size+' MB';get('model').href='models/'+k+'.glb';",""),
        ('<a href="CampusFlight-source.zip" download>下载源码</a>', '<a href="data/stops.geojson" download>地标 GeoJSON</a>　<a href="https://github.com/passiondong/campus-flight/releases/latest">完整离线包与 GLB 模型</a>　<a href="https://github.com/passiondong/campus-flight">GitHub 源码</a>'),
        ("preview、models 和 data","preview 和 data"),
        ("README.md","manual.html"), ("SOURCES.md","sources.html"),
        ("/*THEME*/",read(SRC/"guide.css")+"\n"+read(SRC/"registry.css")),
        ("/*REGISTRY*/",read(SRC/"registry.js").replace("/*BLOCKS*/", compact(entries))),
        ("/*META*/",compact(meta)),
    ]:
        if old not in template:
            raise ValueError("Check guide-template.html for a changed field: "+old[:50])
        template = template.replace(old, new)
    save(DOCS/"index.html", template)

def articles():
    import markdown
    pages = {"README.md":("manual.html","游览手册"),"SOURCES.md":("sources.html","资料来源"),
             "验证报告.md":("verification.html","验证报告"),"data/建筑参考资料.md":("references.html","建筑参考")}
    nav = '<a href="index.html">← 云游校园</a>' + "".join(f'<a href="{url}">{title}</a>' for url,title in pages.values())
    for filename,(target,title) in pages.items():
        text = read(DOCS/filename).replace("](../SOURCES.md)","](SOURCES.md)")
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
th{color:white;background:#204d52}code{background:#e5efec;padding:1px 4px}
</style><nav>"""+nav+"</nav><main>"+body+"</main></html>\n")

if __name__ == "__main__":
    player()
    if "--player-only" not in sys.argv:
        guide()
        articles()
    print("Built", DOCS)
