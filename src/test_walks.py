"""Check the five-campus directory, walking collisions, stairs and seat actions."""
import argparse
import math
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from test import launch, sync_playwright

ROOT = Path(__file__).resolve().parent
POINTS = {
    'nwpu': 'nwpu hezun cast qizhen qzl sail nwlib nwdoor nwfoyer nwdesk nwstack nwstairs nwstudy westclass eastclass npufood yuntian aoxiang xingtian qixiang qinling airpark transport npuarts'.split(),
    'seu': 'seustone gate bookwall lakewalk bridge gatewalk parterre arena lantern wvsouth valley wvnotch wvcourt wvlab wvpark wvrib wvceni wvtown wvtwin wvplaza wva5 wva1 wvwing wvroof wvcross wvnwalk wvswalk wvsign wvnorth wvpool starshow pavilion starlane smartroom'.split(),
    'xdu': 'xstudent xmeals xzhuyuan xcounter xhaitang xdingxiang xxinyuan xportico xlecture xclass qiuzhen tower clock rotunda xbikes xinfo xtype xprint'.split(),
    'nus': 'ysthall yihstairs ystcourt ystglass yststairs ystcircle ystpiano yihroad e4 engdrive2 e40706 office ridgebus green erc lkfoyer riady oculus riadycafe flavours'.split(),
    'ntu': 'arccourt lwnentry arcgarden arcdeck ntrade nshops lwnhall lwnread lwnlevel garden heritage chcwell nanyanglake circlebend hivecourt gaia gaiaeast waterfall lakebench'.split(),
}


def spiral():
    """Start at the ground landing and climb two turns, then come back down."""
    angle = 2.31
    cx = -3.75 + 3.819 * math.cos(angle)
    cz = -4.7 + 3.819 * math.sin(angle)

    def point(step, radius=2.01):
        a = angle - math.tau * step / 32
        return [cx + radius * math.cos(a), cz + radius * math.sin(a)]

    start = point(0, 4.4)
    landing = point(0, 3.611)
    lap = [landing] + [point(i) for i in range(33)] + [landing, start]
    return [[*start, -.905]] + lap*2 + list(reversed(lap))*2


# Each building is identified by its source footprint id and yaw in radians.
# First point = x,z,arrival floor. All further coordinates are walking targets
# in the building's local frame. Optional strings check the interaction there.
PATHS = {
    'xdu': {
        'bamboo': (159349045, 0.468, {
            'tray': [[0,39,-0.018], [0,24.04], [0,-9.332], [1.91,-10.25,'menu'], [0,-9.239],
                [0,20.29], [0,25], [0,36.85]],
            'seat': [[0,31,0.12], [0.01,21.33], [0,16.21], [1.698,15.888], [1.712,15.62,'chair'],
                [0,16.2], [0,31.56]],
            'side': [[0,39,-0.018], [0,20.824], [8.923,20.85], [8.872,-8.131], [9.03,-9.52],
                [0,-9.51], [0,33.9]],
        }),
    },
    'nus': {
        'concert': (111973157, 0, {
            'pit': [[17,57.21,0.52], [17,50], [17,44.86], [17,39.2], [17,32.43], [8.446,32.4],
                [8.446,29.155,'chair'], [8.446,10.626], [7.572,10.534], [7.572,5.218], [14.502,5.22],
                [14.513,4.239,'bench'], [14.34,5.748], [26.492,5.74], [26.47,11.32], [25.714,11.32],
                [25.707,31.953], [17,32.03], [17,59.361]],
            'gallery': [[17,57.2,0.536], [17,36.12], [3.2,36.49], [3.2,16.24], [6.654,16.234],
                [6.679,27.54], [8.221,27.64], [8.219,32.582], [17,33.19], [8.114,32.81],
                [8.191,27.41], [6.441,27.461], [6.451,16.428], [3.132,16.428], [3.169,36.72],
                [17,36.62], [17,54.11]],
        }),
        'commons': (54583491, -0.437, {
            'commons': [[-11.35,-42,-9.3], [-11.35,-30.8], [-11.35,-9.228], [-11.35,5.184],
                [-11.35,10.31], [-11.35,2.134], [-11.35,-10.489], [-11.35,-23.4], [-11.35,-41.61]],
            'lower': [[28.081,-42.319,-13.54], [27.61,-30.61], [27.71,-19], [27.794,-3.18]],
            'plaza': [[-11.35,-20.5,-5], [-11.29,-6.384], [-11.35,-0.35], [-14.467,-0.385,'chair'],
                [-11.35,-0.35], [-11.35,5.11]],
            'table': [[-11.35,-13.38,-5], [-5.293,-13.116], [-4.648,-12.618,'chair']],
        }),
    },
    'ntu': {
        'arc': (83889958, 0, {
            'helix': spiral(),
            'under': [[2.697,-17.891,-1.849], [2.691,-10.922], [1.263,-9.211], [0.797,-4.328],
                [0.661,-0.47], [-1.711,2.633]],
            'seats': [[4.981,-2.366,-0.94], [3.271,-2.173], [2.841,-3.203,'chair']],
            'window': [[-12.493,-15.87,-1], [-13.48,-9.843], [-12.95,-5.204], [-10.86,-0.141],
                [-9.38,2.572]],
        }),
        'library': (49967705, 1.575, {
            'read': [[-44.78,2.2,4.68], [-74.638,2.22], [-77.079,0], [-83.728,0], [-91,0], [-99.08,0],
                [-101.82,-4.383], [-103.091,-4.22,'chair'], [-100.043,-4.212], [-100.044,1.736],
                [-89.216,1.741], [-82.5,0], [-77.616,0], [-73.7,-2.163], [-56,-2.169]],
            'top': [[-44.69,1.68,4.68], [-73.919,1.67], [-76.76,0], [-87.317,0], [-90.41,2.53],
                [-90.483,5.097], [-103.224,5.09], [-90.338,5.07], [-89.012,2.88], [-86.038,-0.035],
                [-77.935,0], [-74.596,-2.13], [-57.6,-2.136]],
            'green': [[-84.583,0,9.125], [-91.524,-3.887], [-92.569,-4.64,'chair'], [-92.71,-0.015]],
        }),
    },
}

START = """async name=>{
 const [,x,z]=WalkIn.points[D.k][name];
 if(!WalkIn.go(name)||!walking)throw Error(name+' failed to enter on foot');
 for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);
 const p=camera.position;
 return [Math.hypot(p.x-x,p.z-z),p.y,renderer.getContext().getError(),renderer.info.render.calls]
}"""

# Keep the shared starting direction useful. The player should be able to
# get through each entrance or up each flight by just holding Forward.
FORWARD = """name=>{
 key.clear();WalkIn.go(name);
 const p=camera.position,o=p.clone();
 let top=p.y,room='';
 key.add('KeyW');
 try{
  for(let i=0;i<560;i++){
   step(.025);Venues.step(.025);
   top=Math.max(top,p.y);
   if(Venues.current)room=Venues.current.title
  }
 }finally{key.clear()}
 return [p.distanceTo(o), top-o.y,room]
}"""

WALK = """([id,angle,routes])=>{
 const s=new Site(D.b.find(b=>b.id===id),0,null,null,null,angle);
 const output={};
 for(const [name,[origin,...path]] of Object.entries(routes)){
  const [x,z,h]=origin,y=s.base+h+1.8;
  const point=()=>Venues.local(s,camera.position);
  const distance=(x,z)=>Math.hypot(point().x-x,point().z-z);
  WalkIn.points[D.k].check=[name,...s.pt(x,z),...s.pt(...path[0]),y,y,true];
  key.clear();
  if(!WalkIn.go('check')||distance(x,z)>.12)throw Error(name+' start');
  const actions=[];
  let length=0,rise=0,top=point().y-1.78;
  for(const [a,b,tag] of path){
   const [tx,tz]=s.pt(a,b);
   const p=camera.position;
   key.add('KeyW');
   try{
    for(let frame=0;distance(a,b)>.08;frame++){
     if(frame>1200)throw Error(name+' blocked before '+a+','+b+' at '+JSON.stringify(point()));
     yaw=Math.atan2(tx-p.x,p.z-tz);
     const {x,y,z}=p;
     step(.025);Venues.step(.025);
     length+=Math.hypot(p.x-x,p.z-z);
     rise=Math.max(rise,Math.abs(p.y-y));
     top=Math.max(top,point().y-1.78)
    }
   }finally{key.clear()}
   if(tag){
    velocity.set(0,0,0);yaw=tag==='bench'?Math.PI/2:0;
    const action=Venues.action();
    if(!action)throw Error(name+' missing '+tag);
    actions.push(action.name);action.run();
    if(tag==='menu'){
     if(!action.name.includes('菜单')||Venues.seat)throw Error(name+' menu')
    }else{
     if(!Venues.seat)throw Error(name+' seat');
     Venues.stand();
     if(Venues.seat)throw Error(name+' stand')
    }
   }
  }
  output[name]={length,rise,top,actions}
 }
 delete WalkIn.points[D.k].check;
 return output
}"""


def directory(browser):
    page = browser.new_page(viewport={'width': 360, 'height': 796}, has_touch=True)
    page.goto((ROOT / 'portal' / 'walks.html').as_uri())
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for sky in ('summer', 'winter', 'snow', 'rain'):
        alt = sky != 'summer'
        if alt:
            for name, value in (('avatar', '1'), ('q', 'auto'), ('season', sky)):
                page.locator(f'select[name={name}]').select_option(value)
            page.locator('input[name=meter]').uncheck()
        for key, names in POINTS.items():
            page.locator(f'.choices a[href="#{key}"]').tap()
            page.wait_for_selector(f"#walks-{key}:visible")
            assert page.locator("main a:visible").count() == len(names)
        links = page.locator('main a').evaluate_all('a=>a.map(k=>k.href)')
        places = []
        for link in links:
            url = urlsplit(link)
            query = parse_qs(url.query)
            assert url.path.endswith('/CampusFlight.html'), link
            point = query.pop('walk')[0]
            places.append((url.fragment, point))
            assert query['light'] == ['night' if point == 'starshow' else 'day']
            settings = ('1', 'auto', sky, '0') if alt else ('0', '0', 'summer', '1')
            assert [query[k][0] for k in ('avatar','q','season','meter')] == list(settings), link
        assert sorted(places) == sorted((k, n) for k, names in POINTS.items() for n in names)
    page.close()


def check(browser, entry, campus):
    errors = []
    page = browser.new_page(viewport={'width': 1024, 'height': 604}, has_touch=campus == 'xdu')
    page.set_default_timeout(120000)
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto(entry.as_uri() + f'?walk={POINTS[campus][0]}&q=0&avatar=0#{campus}',
              wait_until='domcontentloaded')
    page.wait_for_function('()=>window.ready && window.openTime && walking')
    assert page.evaluate('D.k') == campus
    # Keep same-campus changes in the current game, including on touch.
    first = page.evaluate('window.openTime')
    if campus == 'xdu':
        page.get_by_title('搜索地标和建筑', exact=False).tap()
    else:
        page.keyboard.press('/')
    page.locator('#results nav[aria-label="五校漫步"] button').click()
    rows = page.locator('#results .found')
    assert rows.count() == len(POINTS[campus])
    assert set(page.evaluate('photoWalks[D.k]')) == set(POINTS[campus])
    page.locator('#results .kentBack').click()
    page.locator('#results nav[aria-label="五校漫步"] button').click()
    if campus == 'xdu':
        rows.last.tap()
    else:
        page.keyboard.press('ArrowUp')
        page.keyboard.press('Enter')
    page.wait_for_function('()=>!which && walking')
    assert page.evaluate('''()=> {
     const [,x,z]=WalkIn.points[D.k][photoWalks[D.k].at(-1)];
     return Math.hypot(camera.position.x-x,camera.position.z-z)<1
    }''')
    assert page.evaluate('window.openTime') == first
    assert page.evaluate('findPlaces("五校漫步").filter(e=>e.kind==="walk").length') == sum(map(len, POINTS.values()))
    print(campus, 'in-game walk menu OK', flush=True)
    for name in POINTS[campus]:
        offset, height, gl_error, calls = page.evaluate(START, name)
        assert offset < .3 and math.isfinite(height) and gl_error == 0 and calls, (name, offset, height, gl_error, calls, errors)
    print(campus, len(POINTS[campus]), 'starts', flush=True)
    forward = {
        'xdu': [('xzhuyuan', 19, .4, '竹园餐厅')],
        'nus': [('yststairs', 16, 5, 'YST'), ('yihstairs', 16, 5, '')],
        'ntu': [('lwnentry', 30, 4, 'Lee Wee Nam')],
    }
    for name, length, height, target in forward.get(campus, []):
        moved, gained, room = page.evaluate(FORWARD, name)
        assert moved > length and gained > height and target in room, (name, moved, gained, room)
        print('forward', name, round(moved, 1), 'm', flush=True)
    for room, spec in PATHS.get(campus, {}).items():
        for path, data in page.evaluate(WALK, spec).items():
            assert data['rise'] < .25 and data['length'] > 2, (path, data)
            if path == 'helix':
                assert data['top'] >= 12.85, data
            print(room, path, round(data['length'], 1), 'm', *data['actions'], flush=True)
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--source', action='store_true')
    opt = args.parse_args()
    entry = ROOT / ('web/index.html' if opt.source else 'release/CampusFlight.html')
    if not entry.exists():
        args.error('Run site_build.py first or pass --source')
    with sync_playwright() as playwright:
        browser = launch(playwright)
        try:
            directory(browser)
            for campus in POINTS:
                check(browser, entry, campus)
        finally:
            browser.close()
