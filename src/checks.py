"""Offline end-to-end checks for packaged guide and player. Uses a blank, isolated browser profile."""
from test import *
from PIL import Image
import json,time,io
from pathlib import Path
def run_checks(root=Path('release'),film=True):
 report={};errors=[];requests=[]
 root=Path(root).absolute()
 guide=(root/'使用说明.html').as_uri()
 app=(root/'CampusFlight.html').as_uri()
 def attach(tab):
  tab.on('pageerror',lambda e:errors.append(str(e)))
  tab.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http:','https:')) else None)
  tab.set_default_timeout(90000)
  tab.context.set_offline(True)
  return tab
 def passed(name,value=True):report[name]=value;print(name,value,flush=True)
 with sync_playwright() as p:
  browser=launch(p)
  try:
   g=attach(browser.new_page(viewport=dict(width=1440,height=900)))
   g.goto(guide)
   assert g.evaluate("scrollY")==0
   g.locator('#intro').click()
   g.locator('#guide[open]').wait_for()
   g.keyboard.press('Escape')
   missing=g.evaluate("""()=>{
    const results=[];
    for(const key of keys){
     document.getElementById('choose-'+key).click();
     for(const w of ['summer','winter']){
      get(w).click();
      for(const name of ['flights','stops']){
       get(name).click();
       const entries=[...document.querySelectorAll('#tiles a')];
       for(const [j,r] of entries.entries()){
        const url=new URL(r.href),n=Number(url.searchParams.get(name==='flights'?'flight':'stop'));
        if(url.hash!=='#'+key||n!==j+1||url.searchParams.get('season')!==w)results.push(r.href)
       }
      }
     }
    }
    return results
   }""")
   assert not missing,missing
   passed('guide_link_states',214)
   for name in ['xdu','seu','nus','ntu']:
    g.locator('#choose-'+name).click()
    states=g.locator('#moments a').evaluate_all("items=>items.map(i=>{let u=new URL(i.href);return [u.hash,u.searchParams.get('season'),u.searchParams.get('light'),u.searchParams.get('stop')]})")
    assert states==[['#'+name,w,l,'1'] for w,l in [('summer','day'),('winter','day'),('snow','gold'),('summer','night')]]
   passed('lighting_links',16)
   for w,h in [(320,640),(390,844),(844,390),(1180,820),(1440,900)]:
    g.set_viewport_size(dict(width=w,height=h))
    g.wait_for_timeout(110)
    assert g.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),w
   passed('guide_sizes',5)
   g.locator('#register').click()
   g.locator('#region').select_option('')
   assert g.locator('#indexes a').count()==1115
   g.locator('#recordKind').select_option('planned')
   assert g.locator('#indexes a').count()==3
   g.locator('#recordKind').select_option('')
   g.locator('#recordInput').fill('seu-0000')
   assert g.locator('#indexes a').count()==1
   assert 'building=seu-0000#seu' in g.locator('#indexes a').first.get_attribute('href')
   g.keyboard.press('Escape')
   if g.locator('#registry').is_visible():g.locator('#registry .row button').click()
   passed('registry',1115)
   if film:
    g.locator('#watch').click()
    g.wait_for_function("document.querySelector('video').currentTime>0.12")
    meta=g.evaluate("""()=>{const v=document.querySelector('video');return [v.videoWidth,v.videoHeight,v.duration]}""")
    assert meta[:2]==[1920,1080] and min(abs(meta[2]-1706/30),abs(meta[2]-80))<.09,meta
    g.evaluate("document.querySelector('video').currentTime=45")
    g.wait_for_function("document.querySelector('video').currentTime>45.12")
    g.keyboard.press('Escape')
    passed('film',meta)
   g.locator('#choose-seu').click()
   g.locator('#flights').click()
   g.locator('#winter').click()
   g.locator('#tiles a').nth(5).click()
   g.wait_for_function("window.ready&&D.k==='seu'&&winter&&travel?.route")
   g.keyboard.press('k')
   assert g.evaluate('travel.paused')
   g.locator('#flightRate').click()
   assert g.locator('#flightRate').inner_text()!='1×'
   g.locator('#seek').evaluate("el=>{el.value=670;el.dispatchEvent(new Event('input'))}")
   assert abs(g.evaluate('travel.t')-.67)<.01
   g.locator('#stopFlight').click()
   assert g.evaluate('travel===null')
   passed('deep_link_and_playback')
   g.go_back();g.wait_for_function("document.getElementById('choose-seu')?.getAttribute('aria-pressed')==='true'")
   g.locator('#choose-ntu').click()
   g.locator('#stops').click()
   g.locator('#tiles a').nth(11).click()
   g.wait_for_function("window.ready&&D.k==='ntu'&&winter&&tropic&&destination?.title")
   passed('landmark',g.evaluate('destination.title'))
   g.keyboard.press('o')
   g.wait_for_function('travel?.route?.ring')
   g.keyboard.press('k')
   assert g.evaluate('travel.paused')
   g.keyboard.press('Escape')
   passed('orbit')
   g.close()
   pg=attach(browser.new_page(viewport=dict(width=1366,height=820)))
   ev=pg.evaluate;press=pg.keyboard.press
   pg.goto(app+'#xdu');pg.wait_for_function("window.ready===true")
   assert ev("!fieldSound.volume&&!fieldSound.graph")
   start=ev('camera.position.toArray()')
   pg.keyboard.down('w');pg.wait_for_timeout(370);pg.keyboard.up('w')
   assert ev('camera.position.toArray()')!=start
   press('g');pg.wait_for_function("walking")
   press('g');pg.wait_for_function("!walking")
   press('r')
   passed('manual_camera')
   press('m')
   pg.locator('#metric1').click()
   assert ev('mapOpen&&metric===1')
   pg.locator('#metric2').click();pg.locator('#layer').click()
   assert ev('metric===2&&satelliteMap')
   assert ev('Object.values(maps).every((m,i)=>m.b.every((b,j)=>buildingRecord(buildingCode(b,m.k)).b===b))')
   pg.locator('#metric2').click();press('Escape')
   assert ev("findPlaces('梧桐大道').find(v=>v.k==='xdu'&&v.kind==='road')!=null")
   assert ev("findPlaces('ntu Nanyang Avenue').some(v=>v.kind==='road'&&v.k==='ntu')")
   passed('height_map_and_street_index')
   press('f');box=pg.locator('input[type=search]');box.fill('南大 The Hive')
   box.evaluate("e=>e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,isComposing:true}))")
   assert ev("which==='search' && D.k==='xdu'")
   box.fill('NTU The Hive')
   assert pg.locator('#results button').count()>=1
   press('ArrowDown')
   assert pg.locator('#results .pick').count()==1
   press('Enter')
   pg.wait_for_function("window.ready&&D.k==='ntu'&&destination?.title")
   passed('cross_campus_search',ev("destination.title"))
   for term,expect in [('way/159349111','xdu'),('1.298,103.7755','nus'),('东大 李文正图书馆','seu'),('国大 COM3','nus'),('西电钟塔','xdu')]:
    assert pg.evaluate('q=>findPlaces(q)[0]?.k',term)==expect,term
   passed('name_id_coordinate_queries',5)
   press('Escape');press('b');assert ev('favorites.length')==1
   with pg.expect_download() as saving:
    press('p')
   with Image.open(saving.value.path()) as png:
    assert png.format=='PNG'
    png.load()
    passed('photo_px',list(png.size))
   saving.value.delete()
   pg.locator('#winter').click()
   assert ev('winter&&tropic')
   pg.locator('#settings').click()
   pg.locator('#panel .options').nth(0).locator('button').nth(2).click()
   pg.locator('#panel .options').nth(1).locator('button').nth(1).click()
   assert ev("lights==='night'&&snowOverride&&winter")
   press('Escape');press('m');pg.locator('#planButton').click()
   rect=pg.locator('#map').bounding_box()
   for x,y in [(.29,.37),(.51,.55),(.7,.6)]:
    pg.mouse.click(rect['x']+x*rect['width'],rect['y']+y*rect['height'])
   assert ev("sketch.pts.length")==3
   pg.locator('#planUndo').click();assert ev("sketch.pts.length")==2
   pg.locator('#planLevel').click();pg.locator('#takeOff').click()
   pg.wait_for_function("travel?.route?.custom")
   passed('interactive_plan',ev('travel.route.name'))
   press('Escape')
   pg.reload();pg.wait_for_function("window.ready")
   assert ev("D.k==='ntu'&&favorites.length===1&&sketch.pts.length===2")
   passed('local_restore')
   result=ev("""()=>{
    const state={mapping:'standard',axes:[.81,-.65,.04,-.8],buttons:Array.from({length:17},(_,i)=>({value:[5,7].includes(i)?1:0}))};
    const input=readPad(state);handlePad(input);
    const ok=stick.turn===0&&stick.turbo&&stick.tilt>0&&stick.lift===1&&stick.z>0&&stick.x>0;
    const prev=winter;
    // RT is already held. LT and RT together switch season just once.
    state.buttons[6].value=1;handlePad(readPad(state));handlePad(readPad(state));handlePad(null);
    return ok&&winter!==prev&&!stick.turbo&&stick.lift===0
   }""")
   assert result;passed('synthetic_gamepad')
   y="""()=>{const data=readPad({mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},(_,i)=>({value:i===3?1:0}))});handlePad(data);handlePad(data);handlePad(null)}"""
   ev(y);pg.wait_for_function("Journey.driving && !Journey.busy")
   ev(y);pg.wait_for_function("!Journey.driving && walking")
   passed('gamepad_board_and_exit')
   sound=ev("""async()=>{
    const c=new OfflineAudioContext(2,48000,48000),a=campusAudio(c);
    a.setVolume(.4);
    a.update({speed:26,height:5,walk:false,phase:1,snow:false,rain:true,night:false,tropic:true,sheltered:false,urban:.32,water:.8});
    const wav=await c.startRendering();
    const ch=wav.getChannelData(0);
    let energy=0,peak=0;
    for(let x of ch){energy+=x*x;peak=Math.max(peak,Math.abs(x))}
    return {rms:Math.sqrt(energy/ch.length),peak}
   }""")
   assert 0<sound['rms']<.5 and 0<sound['peak']<1
   passed('offline_audio',sound)
   passed('external_requests',len(requests));passed('errors',errors)
   assert not requests and not errors,(requests,errors)
   pg.close()
  finally:browser.close()
 Path('qa/browser.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
 return report
if __name__=='__main__':run_checks(Path(sys.argv[1]) if sys.argv[1:] else Path('release'))
