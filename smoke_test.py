"""Serve only the published directory on loopback. Exercise the public paths in Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import threading
import sys
import json
import urllib.parse

ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"src"))
from test import launch,sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def copyfile(self,source,outputfile):
        try:
            super().copyfile(source,outputfile)
        except (BrokenPipeError,ConnectionResetError):
            # The browser cancels the remaining video stream on navigation.
            if not self.path.endswith(".mp4"):
                raise

def run():
    bad=[]
    serve=partial(Handler,directory=str(ROOT/"docs"))
    http=ThreadingHTTPServer(("127.0.0.1",0),serve)
    threading.Thread(target=http.serve_forever,daemon=True).start()
    origin=f"http://127.0.0.1:{http.server_port}/"
    try:
        with sync_playwright() as p:
            b=launch(p)
            try:
                tab=b.new_page(viewport={"width":1300,"height":820})
                tab.set_default_timeout(60000)
                tab.on("pageerror",lambda e:bad.append(str(e)))
                tab.on("response",lambda r:bad.append((r.status,r.url)) if r.status>=400 else None)
                tab.on("request",lambda r:bad.append(r.url) if r.url.startswith("http") and not r.url.startswith(origin) else None)
                for k,parts in json.loads((ROOT/"docs/data/index.json").read_text(encoding="utf8"))["maps"].items():
                    tab.goto(origin+"index.html")
                    tab.locator("#choose-"+k).click()
                    tab.locator("#winter").click()
                    assert tab.locator("#free").get_attribute("href").endswith("winter#"+k)
                    assert tab.locator("#tiles a").count()==len(parts["flights"])
                    tab.locator("#stops").click()
                    assert tab.locator("#tiles a").count()==len(parts["campus"]["poi"])
                    assert tab.locator("#map").get_attribute("href")=="data/"+k+".geojson"
                    tab.locator("#free").click()
                    tab.wait_for_function("window.ready === true && D.k === location.hash.slice(1)")
                    tab.keyboard.press("m")
                    tab.locator("#layer").click()
                    tab.wait_for_function("mapOpen && satelliteMap && orbital && orbital.naturalWidth > 0")
                    assert tab.evaluate("D.k")==k and tab.evaluate("renderer.getContext().getError()")==0
                    print(k,"OK",flush=True)
                tab.goto(origin)
                tab.locator("#watch").click()
                tab.wait_for_function("document.querySelector('video').currentTime>0.25")
                print("Video",tab.evaluate("()=>{let v=document.querySelector('video');return [v.videoWidth,v.videoHeight,v.duration]}"))
                for name in ("","manual.html","sources.html","verification.html","references.html"):
                    tab.goto(origin+name)
                    urls=tab.evaluate("""()=>Array.from(document.querySelectorAll('a[href],img[src],video[src]'),x=>x.href||x.src)""")
                    for url in urls:
                        if url.startswith(origin):
                            path=urllib.parse.unquote(urllib.parse.urlsplit(url).path).lstrip("/")
                            assert (ROOT/"docs"/path).exists(),(name,url)
                    for width in [375,1366]:
                        tab.set_viewport_size({"width":width,"height":800})
                        assert tab.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(name,width)
                assert not bad,bad
                print("Public guide, articles and media OK")
            finally:
                b.close()
    finally:
        http.shutdown()
        http.server_close()

if __name__=="__main__":
    run()
