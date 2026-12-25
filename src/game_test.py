"""Offline checks for the street game in the packed release. Run after pack.py."""
from pathlib import Path
import json
from test import launch,sync_playwright

def verify(t):
    dist=Path('release/CampusFlight.html').resolve().as_uri()
    result={}
    t.set_default_timeout(90000)
    t.context.set_offline(True)
    wait=t.wait_for_function
    key=t.keyboard.press
    read=t.evaluate
    errors=[]
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.on('request',lambda r:errors.append('external request') if r.url.startswith(('http:','https:')) else None)
    def start(query,ready):
        print(query,flush=True)
        t.goto(dist+'?q=1&'+query)
        wait('window.ready&&Journey.ready&&StreetLife.active&&('+ready+')')
        assert read('renderer.getContext().getError()')==0
        assert not errors,errors
    def press_until(button,condition):
        key(button)
        wait(condition)
    def compare(name,check):
        assert read(check),name
        result[name]=True

    start('drive=sedan&dest=arena&camera=cockpit#seu','Journey.driving&&Journey.cam===1&&DriverCab.dash?.shell.visible')
    t.evaluate("settings()")
    for name,mode in [('平稳',0),('弯道前瞻',2),('自然',1)]:
        t.get_by_text(name,exact=True).click()
        assert read('Journey.lookMode')==mode
    key('Escape')
    t.evaluate("""()=>{
      const r=window.trial={crossed:false,stopped:0,clearance:100,alert:false};
      const check=()=>{
        const a=Crossings.lanes[0],p=a.person,b=Journey.car;
        if(!b)return;
        const q=StreetLife.carBounds(b,p.x,p.z,b.h);
        const x=Math.max(0,Math.abs(q.lat)-b.spec.w),z=Math.max(0,Math.abs(q.fwd)-b.spec.end);
        r.clearance=Math.min(r.clearance,Math.hypot(x,z));
        if(Crossings.alert){
          r.alert=true;if(Math.abs(b.v)<.16)++r.stopped
        }
        r.crossed=a.passes>0;
        if(!r.crossed)requestAnimationFrame(check)
      };check()
    }""")
    press_until('k','Journey.auto && Journey.car.v>1')
    wait('!Journey.auto&&Math.abs(Journey.car.v)<.16&&Journey.turn?.left<8',timeout=130000)
    result['crossing']=r=read('trial')
    assert r['crossed'] and r['alert'] and r['clearance']>1.1,r
    press_until('v','walking && !Journey.driving')
    compare('dismount','!!Journey.car&&!!Journey.objective')

    start('drive=sedan&ride=shuttle#seu','Lifts.active&&Lifts.near&&Journey.action?.name?.startsWith("接上")')
    press_until('x',"which==='talk'&&SocialView.active")
    press_until('1',"Lifts.onBoard&&Companion.state==='ride'&&Journey.door<.07")
    compare('passenger',"Journey.objective.lift==='ride'&&Journey.route.length>139")
    press_until('k','Journey.auto&&Journey.car.v>1')
    t.keyboard.down('w')
    wait('!Journey.auto')
    t.keyboard.up('w')
    compare('takeover','Journey.driving&&Lifts.onBoard')

    start('meet=1&avatar=1#seu','walking&&StreetLife.closest()?.id==="lin"')
    for step in ('new','accepted','done'):
        # Exercise all saved quest stages without overwriting the user's profile.
        if step!='new':t.evaluate("s=>{LibraryGame.card.task=s}",step)
        press_until('x',"which==='talk'&&StreetLife.hold?.id==='lin'")
        assert '合张照' in t.locator('.chatChoice').nth(4).inner_text()
        press_until('5','CampusLens.active&&PairPhoto.live')
        if step=='new':
            for expected in (2,0,1):
                key('f')
                wait('CampusLens.aperture==='+str(expected)+' && (focusBand.value.z>0)==='+('true' if expected else 'false'))
            compare('focus','!screenInfo.failed&&renderer.getContext().getError()===0')
        key('c')
        press_until('x','CampusLens.developed')
        compare('portrait-'+step,"!!PairPhoto.read('seu') && document.querySelector('#lensStage canvas').width===1920")
        press_until('x','!CampusLens.active&&walking&&!PairPhoto.live')
    t.evaluate("()=>{StreetLife.talk(StreetLife.extras.find(p=>p.id==='xu'))}")
    wait("which==='talk'&&StreetLife.hold?.id==='xu'")
    press_until('1',"Journey.objective?.poolGoal==='lane'&&!which")
    t.evaluate("()=>{StreetLife.talk(StreetLife.extras.find(p=>p.id==='xu'))}")
    compare('ask-again',"panel.querySelector('.chatLine').textContent.includes('路找到了吗')")
    key('Escape')

    start('drive=sedan&season=rain&camera=cockpit&light=night#seu','Journey.cam===1&&DriverCab.dash?.glass.root.visible&&shower&&rainAmount.value')
    key('u')
    compare('rain',"Journey.wantLamps&&lights==='night'&&DriverCab.dash.glass.mode===1")
    start('visit=lane&avatar=1#seu','walking&&Venues.current===Venues.pool&&!!Journey.action')
    press_until('x','Aquatics.active')
    t.keyboard.down('w')
    wait('Aquatics.dist>1.75')
    t.keyboard.up('w')
    press_until('x','walking&&!Aquatics.active')
    compare('swim','Venues.current===Venues.pool')
    start('visit=hoops&avatar=1#seu','Hoops.active&&Hoops.state==="ready"&&!!Hoops.ball')
    t.keyboard.down('Space')
    t.evaluate('Hoops.since=performance.now()-Hoops.ideal*Hoops.duration*1000;Hoops.up()')
    t.keyboard.up('Space')
    wait('Hoops.made===1')
    compare('throw','Venues.arena.fixed===2996&&Venues.arena.mobile===1480')
    start('visit=lunch&avatar=1#seu','walking&&Venues.current===Venues.canteen&&!!Journey.action')
    press_until('x',"which==='talk'&&StreetLife.hold?.vendor")
    press_until('1','Mealtime.busy&&!!MealProps.tray&&!!Journey.objective?.course')
    compare('order','Mealtime.orderId===0')
    start('ride=bike&avatar=1#seu','Riding.active&&walking&&!!Avatar.rig?.cycle')
    t.keyboard.down('w')
    wait('Riding.metres>6.3')
    t.keyboard.up('w')
    compare('ride','Riding.active && Riding.metres>6 && renderer.getContext().getError()===0')
    assert not errors,errors
    return result

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=launch(pw)
        try:
            report=verify(browser.new_page(viewport={'width':1230,'height':740}))
        finally:
            browser.close()
    out=Path('qa/game.json')
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print(report)
