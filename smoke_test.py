"""Serve only the published directory on loopback. Exercise the public paths in Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from itertools import product
from PIL import Image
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
        except (BrokenPipeError,ConnectionResetError,ConnectionAbortedError):
            # Rapid view changes cancel superseded media requests in Chrome.
            # The active preview and the decoded video are checked below.
            if not urllib.parse.urlsplit(self.path).path.endswith((".mp4",".webp",".jpg",".avif")):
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
                maps=json.loads((ROOT/"docs/data/index.json").read_text(encoding="utf8"))["maps"]
                for key,ink,line in product(('ning','ye','jay','maya','shen','lin','lan','kai','hong','ku','zhan','fei'),range(8),('daily','style','active','evening')):
                    path=ROOT/'docs/gallery/wardrobe'/f'{line}-{key}-{ink}.webp'
                    with Image.open(path) as img:
                        img.load()
                        assert img.size==(876,365),path
                print("All 1536 outfit previews decoded",flush=True)
                for key,car,season,light in product(maps,("sl63","sedan","sport","suv"),("summer","rain","winter"),("day","gold","night")):
                    path=ROOT/"docs/gallery/garage"/f"{key}-{car}-{season}-{light}.webp"
                    with Image.open(path) as img:
                        img.load()
                        assert img.width>=700 and img.height>=300,path
                for k,parts in maps.items():
                    tab.goto(origin+"index.html")
                    tab.locator("#choose-"+k).click()
                    for field,value in [("vehicle","sport"),("season","winter"),("light","gold"),("cameraMode","cockpit"),("quality","0")]:
                        tab.select_option("#"+field,value)
                    tab.wait_for_function("document.querySelector('#scene').complete && document.querySelector('#scene').naturalWidth > 0")
                    assert tab.locator("#scene").get_attribute("src").endswith(k+"-sport-winter-gold.webp")
                    tab.locator("#compare").click()
                    for mode in ("street","air","night"):
                        tab.locator("#"+mode+"Mode").click()
                        tab.wait_for_function("document.querySelectorAll('#split img').length===2&&[...document.querySelectorAll('#split img')].every(x=>x.naturalWidth>0)")
                        tab.locator("#divide").press("Home")
                        tab.locator("#divide").press("ArrowRight")
                        assert tab.evaluate("document.querySelector('#split').style.getPropertyValue('--seam')")== "1%"
                        url=urllib.parse.urlsplit(tab.locator("#startFar").get_attribute("href"))
                        params=urllib.parse.parse_qs(url.query)
                        assert url.fragment==k and params["season"]==["winter"]
                        if mode=="air":assert "stop" in params and "drive" not in params
                        if mode=="night":assert params["light"]==["night"]
                    tab.locator("#compClose").click()
                    for name in ["drive","fly","shoot","shuttle","meet"]:
                        target=urllib.parse.urlsplit(tab.locator("#"+name).get_attribute("href"))
                        params=urllib.parse.parse_qs(target.query)
                        assert target.fragment==("seu" if name=="shuttle" else k) and target.path=="CampusFlight.html"
                        assert params["season"]==["winter"] and params["light"]==["gold"] and params["q"]==["0"]
                        if name in ("shoot","drive"):assert params["drive"]==["sport"] and params["camera"]==["cockpit"]
                        if name=="meet":assert params["meet"]==["1"]
                        if name=="shuttle":assert params["ride"]==["shuttle"]
                        if name=="fly":assert "drive" not in params
                    tab.locator("#drive").click()
                    tab.wait_for_function("window.ready && Journey.driving && Journey.cam===1 && DriverCab.dash?.shell.visible")
                    assert tab.evaluate("[D.k,Journey.car.type,winter,lights,quality,renderer.getContext().getError()]")==[k,"sport",True,"gold",0,0]
                    tab.goto(origin+"atlas.html")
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
                    if k=="ntu":
                        for code in ("hive","hivecourt","gaia","gaiaeast","garden"):
                            assert tab.evaluate("k=>WalkIn.go(k)",code)
                            tab.wait_for_function("()=>window.ready&&walking&&!mapOpen")
                            tab.wait_for_timeout(180)
                            assert tab.evaluate("""k=>{
                              const [,x,z]=WalkIn.points.ntu[k],p=camera.position;
                              return Math.hypot(x-p.x,z-p.z)<.8&&Number.isFinite(p.y)&&!renderer.getContext().getError()
                            }""",code),code
                    print(k,"OK",flush=True)
                tab.goto(origin+"#wardrobe")
                tab.locator("#portraits [data-name=ye]").click()
                assert tab.locator('#portraits button').count()==12 and tab.locator('#rack button').count()==16
                tab.locator('#freshSet').click()
                tab.locator('#rack [data-look=tennis]').click()
                assert tab.locator('#rack button:visible').count()==8
                assert 'outfit=tennis' in tab.locator('#trip-song').get_attribute('href')
                tab.locator('#dailySet').click()
                tab.locator("#rack [data-look=denim]").click()
                tab.locator('#chips [aria-label="紫藤"]').click()
                tab.select_option("#studioChoice","run")
                tab.wait_for_function("Array.from(document.querySelectorAll('#rack button:not([hidden]) img')).every(im=>im.naturalWidth===876&&im.src.endsWith('ye-3.webp'))")
                for id_,goal in (('studioGo','studio=run'),('trip-e4Room','walk=office'),('trip-seuJiao','walk=jiao')):
                    link=tab.locator('#'+id_).get_attribute('href')
                    assert all(key in link for key in [goal,'player=ye','outfit=denim','tint=3']),link
                tab.locator("#trip-seuJiao").click()
                tab.wait_for_function("window.ready&&D.k==='seu'&&walking&&Wardrobe.ready")
                tab.keyboard.press("/")
                entry=tab.get_by_role("searchbox",name="搜索五个校区")
                entry.fill("E40706")
                tab.locator("#results .found").first.click()
                tab.wait_for_function("window.ready&&D.k==='nus'&&walking&&!!Venues.engineering")
                assert tab.evaluate("""()=>{
                    const r=Venues.engineering, pos=Venues.local(r.site,camera.position);
                    return r.floor(pos)===7&&r.office.contains(pos)&&renderer.getContext().getError()===0
                }""")
                tab.locator('#e4guide').click()
                tab.locator('button').filter(has_text='从 E4 庭院出发').first.click()
                # The hill-facing E4 courtyard enters at level 4. Check the
                # outside landing too, so another 4th-floor stop cannot pass.
                tab.wait_for_function("""()=>{
                    const r=Venues.engineering, p=Venues.local(r.site,camera.position)
                    return walking && r.floor(p)===4 && !r.contains(p) && Math.hypot(p.x+12,p.z-46)<0.8
                }""")
                tab.evaluate("async()=>await load('seu')")
                state=tab.evaluate("[window.ready,D.k,!!Venues.engineering,!!E4Visit.moving,renderer.getContext().getError()]")
                assert state==[True,'seu',False,False,0],(state,bad[:3])
                print("Wardrobe, E40706 search, seventh floor, courtyard and campus reset OK",flush=True)
                tab.goto(origin+"#seu")
                tab.select_option("#season","summer")
                tab.locator("#shuttle").click()
                tab.wait_for_function("window.ready && Lifts.active && Lifts.near && !!Journey.action")
                assert tab.evaluate("Journey.driving && Journey.car.type==='sedan' && D.k==='seu'")
                tab.goto(origin)
                tab.locator("#watch").click()
                tab.wait_for_function("document.querySelector('video').currentTime>0.25")
                clip=tab.evaluate("()=>{let v=document.querySelector('video');return [v.videoWidth,v.videoHeight,v.duration]}")
                assert clip[:2]==[1280,720] and abs(clip[2]-1706/30)<.08,clip
                print("Video",clip)
                tab.goto(origin+'expressions.html')
                for index in range(12):
                    tab.locator('nav button').nth(index).click()
                    assert tab.evaluate("""async()=>{
                        const panes=Array.from(document.querySelectorAll('.face'))
                        const pics=await Promise.all(panes.map(async el=>{
                            const img=new Image()
                            img.src=getComputedStyle(el).backgroundImage.slice(5,-2)
                            await img.decode()
                            return img.width===968&&img.height===792
                        }))
                        return pics.length===2&&pics.every(Boolean)
                    }""")
                assert 'player=fei' in tab.locator('#try').get_attribute('href')
                print('Expression sheets OK',flush=True)
                for k in ('seu','xdu','nus','ntu'):
                    tab.goto(origin+'district.html#'+k)
                    for i in range(5):
                        tab.locator('#stops button').nth(i).click()
                        tab.wait_for_function("!document.querySelector('#view').classList.contains('wait')")
                        assert tab.evaluate("['#oldPic','#newPic'].every(s=>document.querySelector(s).naturalWidth===976)")
                        tab.locator('#compare').press('Home')
                        tab.locator('#compare').press('ArrowRight')
                        assert tab.locator('#compare').input_value()=='1'
                        href=tab.locator('#walk').get_attribute('href')
                        assert href.endswith('#'+k)
                        if k=='ntu':
                            dest=urllib.parse.parse_qs(urllib.parse.urlsplit(href).query)['walk']
                            assert dest==[['hive'],['hivecourt'],['gaia'],['gaiaeast'],['garden']][i]
                print('Four schools, 20 scene pairs and their links OK')
                tab.goto(origin+"jiulong.html")
                assert tab.locator("a.place").count()==222
                assert tab.locator("a.film").count()==23
                assert tab.evaluate("""Array.from(document.querySelectorAll('a.place,a.film'))
                    .every(a=>!new URL(a.href).searchParams.has('q'))""")
                assert tab.locator("#all option").count()==75
                tab.wait_for_function("document.getElementById('revised').naturalWidth===1440")
                starts=tab.eval_on_selector_all("a.place","items=>items.map(a=>new URL(a.href).searchParams.get('walk'))")
                tab.goto(origin+"jiulong-map.html#valley")
                assert "walk=valley&" in tab.locator("#launch").get_attribute("href")
                assert "q=" not in tab.locator("#launch").get_attribute("href")
                assert sorted(starts)==sorted(tab.evaluate("sites.flatMap(s=>s.starts.map(p=>p.key))"))
                tab.goto(origin+"jiulong-sources.html#r-food")
                assert tab.locator("article").count()==566
                print("Jiulonghu guide, walking entry points, map and source index OK")
                tab.goto(origin+"museum.html")
                assert tab.locator(".collection a.stop").count()==7
                assert tab.locator(".pair a").count()==8
                stops=tab.eval_on_selector_all(".collection a.stop,.pair a","els=>els.map(a=>new URL(a.href).searchParams.get('walk'))")
                assert len(set(stops))==len(stops)
                for key in ("lkwhale","lkdrawer","lkheritage"):
                    tab.locator('.selector button[data-key="'+key+'"]').click()
                    tab.wait_for_function("document.querySelector('#preview').naturalWidth>500")
                    assert "walk="+key+"&" in tab.locator("#view").get_attribute("href")
                for key in ("lkdino","lkwhale","lkdrawer"):
                    tab.goto(origin+"kent.html#"+key)
                    tab.wait_for_function("k=>document.querySelector('#start').href.includes('walk='+k+'&')",arg=key)
                    assert tab.locator("#pair").get_attribute("href")=="museum.html"
                    assert "博物馆" in tab.locator("#pair").inner_text()
                print("Museum guide, seven observation stops, eight routes and Kent Ridge links OK")
                tab.goto(origin+"streets.html#ridgebus")
                tab.wait_for_selector("#stage:not(.loading)")
                for width in [320, 390, 820, 1440]:
                    tab.set_viewport_size({"width":width,"height":795})
                    tab.locator("#slider").focus()
                    tab.keyboard.press("Home")
                    assert tab.locator("#slider").input_value()=="0"
                    tab.locator('[data-pct="45"]').click()
                    assert tab.locator("#slider").input_value()=="45"
                    assert tab.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                tab.locator("#fps").check()
                scenes = {
                    'nwpu': 'qizhen nwpu transport',
                    'seu': 'starshow wvpool wvsign lakewalk',
                    'xdu': 'clock xprint tower qiuzhen houde',
                    'nus': 'riady flavours riadycafe ridgebus engdrive2',
                    'ntu': 'gaia nanyanglake arccourt nanave circlebend',
                }
                night = 'qizhen starshow wvpool wvsign tower riady nanyanglake arccourt'.split()
                for campus, names in scenes.items():
                    tab.locator(f'#regions [data-school="{campus}"]').click()
                    tab.wait_for_selector(f'#regions [data-school="{campus}"][aria-pressed="true"]')
                    places = tab.locator("#places button:visible")
                    assert places.count()==len(names.split())
                    for n,point in enumerate(names.split()):
                        places.nth(n).click()
                        tab.wait_for_function("""p=>document.getElementById('go').href.includes('walk='+p+'&') &&
                            !document.getElementById('stage').classList.contains('loading')""",arg=point)
                        url=urllib.parse.urlsplit(tab.locator("#go").get_attribute("href"))
                        params=urllib.parse.parse_qs(url.query)
                        light="night" if point in night else "gold" if point=="clock" else "day"
                        assert url.fragment==campus and params=={"walk":[point],"avatar":["0"],"q":["0"],"meter":["1"],"light":[light]},url
                        sizes=tab.evaluate("Array.from(document.images,i=>[i.naturalWidth,i.naturalHeight])")
                        assert sizes in ([[896,525]]*2,[[1320,764]]*2), (point,sizes)
                        assert tab.locator("#source a").count()>=1
                print("22 street comparisons, quality links and keyboard controls OK")
                for name in ("","streets.html","museum.html","jiulong.html","jiulong-map.html","jiulong-sources.html","district.html","atlas.html","manual.html","art.html","expressions.html","street.html","sources.html","verification.html","references.html","kent.html","portraits.html","walkthrough.html"):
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
