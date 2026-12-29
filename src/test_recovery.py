"""Exercise WebGL loss during loading and play in the offline game.

Requires Chromium with WebGL 2 and WEBGL_lose_context. Run site_build.py first.
All hooks exist only in a new Playwright page, never in the distributed player.
"""
from pathlib import Path

from test import launch, sync_playwright


PLAYER = Path(__file__).resolve().parent / 'release' / 'CampusFlight.html'

# Exercise the interval between constructing a campus and loading its people.
# If the driver has already lost this context, let its own recovery run.
DURING_LOAD = """() => {
 const check=setInterval(()=>{
  try{
   if(!WarmView?.surfaces||typeof contextLost==='undefined')return;
   const gl=renderer.getContext();
   clearInterval(check);
   if(contextLost||gl.isContextLost())return;
   const ext=gl.getExtension('WEBGL_lose_context');
   if(!ext)throw Error('WEBGL_lose_context unavailable');
   const prepare=WarmView.surfaces;
   WarmView.surfaces=function(){
    WarmView.surfaces=prepare;
    const value=prepare.call(this);
    ext.restoreContext();
    return value;
   };
   ext.loseContext();
  }catch(e){if(!(e instanceof ReferenceError))throw e}
 },20);
}"""

MONITOR = """()=>{
 window.gpuEvents=[];
 for(const k of ['webglcontextlost','webglcontextrestored'])
  document.addEventListener(k,e=>{
   if(e.target.id==='view')gpuEvents.push(k);
  },true)
}"""

HEALTH = """() => [D.k,renderer.getContext().getError(),renderer.info.render.calls,
 renderer.info.render.triangles,!!window.ready,!contextLost,$('loading').hidden]"""


def check_view(tab, school):
    k, error, calls, triangles, *state = tab.evaluate(HEALTH)
    assert k == school and error == 0 and calls > 0 and triangles > 1000 and all(state), (
        k, error, calls, triangles, state
    )


def restart(tab):
    tab.evaluate("""()=>{window.testLoss=renderer.getContext().getExtension('WEBGL_lose_context');
        if(!testLoss)throw Error('WEBGL_lose_context unavailable');
        testLoss.loseContext()}""")
    tab.wait_for_function("()=>contextLost&&!$('loading').hidden")
    tab.wait_for_timeout(300)
    tab.evaluate("()=>testLoss.restoreContext()")
    tab.wait_for_function("()=>!contextLost&&$('loading').hidden&&WarmView.seenScreen")
    tab.wait_for_timeout(400)


def museum(tab):
    starts = tab.evaluate("Object.keys(WalkIn.points.nus).filter(k=>k.startsWith('lk'))")
    assert len(starts) >= 21
    for _ in range(3):
        for key in starts:
            result = tab.evaluate("""key=>{
             if(!WalkIn.go(key))return false;
             const p=camera.position,[,x,z,,,,y]=WalkIn.points.nus[key];
             const mesh=Venues.engineering?.cde?.mesh;
             if(mesh){
              window.arrows??=mesh.material;
              if(mesh.material!==window.arrows)return false;
             }
             return validLanding(p.x,p.z,p.y)&&Math.hypot(p.x-x,p.z-z)<.11&&
              Math.abs(p.y-y)<.31&&renderer.getContext().getError()===0;
            }""", key)
            assert result, key
    assert tab.evaluate("!!window.arrows")
    assert tab.evaluate("WalkIn.go('ysthall')")
    tab.wait_for_timeout(750)
    check_view(tab, 'nus')
    print('NUS', 3 * len(starts), 'museum starts and YST OK', flush=True)


def reverse(tab):
    tab.wait_for_function('()=>Journey.driving&&!!DriverCab.dash')
    if tab.evaluate('SurfaceStream.ready'):
        variants = tab.evaluate("renderer.properties.get(waterMesh.material).programs?.size||0")
        assert variants >= 2, ('lake colour spaces', variants)
    tab.keyboard.down('s')
    try:
        tab.wait_for_function('()=>DriverCab.dash?.parking?.on', timeout=12_000)
        assert tab.evaluate("DriverCab.dash.parking.target.width===352")
        tab.wait_for_timeout(250)
        check_view(tab, 'ntu')
    finally:
        tab.keyboard.up('s')
    print('NTU reversing view after recovery OK', flush=True)


def run():
    if not PLAYER.is_file():
        raise FileNotFoundError('First run python site_build.py')
    with sync_playwright() as pl:
        browser = launch(pl, ['--enable-unsafe-swiftshader'])
        try:
            for school, query in [('nus', 'walk=lkwalk&avatar=0'), ('ntu', 'drive=sl63'),
                                  ('xdu', 'walk=xmeals&avatar=0')]:
                errors = []
                tab = browser.new_page(viewport={'width': 1176, 'height': 740})
                tab.set_default_timeout(180_000)
                tab.context.set_offline(True)
                tab.on('pageerror', lambda ex: errors.append(str(ex)))
                tab.add_init_script('(' + MONITOR + ')()')
                if school == 'nus':
                    tab.add_init_script('(' + DURING_LOAD + ')()')
                tab.goto(PLAYER.as_uri() + '?' + query + '&q=0#' + school)
                tab.wait_for_function('()=>window.ready&&window.openTime&&!contextLost&&WarmView.seenScreen')
                if school != 'nus':
                    restart(tab)
                events = tab.evaluate('gpuEvents')
                assert events[-2:] == ['webglcontextlost', 'webglcontextrestored'], events
                check_view(tab, school)
                if school == 'nus':
                    museum(tab)
                elif school == 'ntu':
                    reverse(tab)
                else:
                    assert tab.evaluate("WalkIn.go('xstudent')")
                    tab.wait_for_timeout(700)
                    check_view(tab, 'xdu')
                    print('Xidian dining hall to lakeside after recovery OK', flush=True)
                assert not errors, errors
                tab.close()
        finally:
            browser.close()


if __name__ == '__main__':
    run()
