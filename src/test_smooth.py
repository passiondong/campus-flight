"""Measure delivered animation frames on the current machine, using a local build."""
import argparse
import json
import math
from pathlib import Path
import re
from urllib.parse import urlencode

from test import launch, sync_playwright

ROOT = Path(__file__).resolve().parent
ROUTES = {
    'seu': ('seu', {'drive': 'sl63'}),
    'nus': ('nus', {'walk': 'engsign', 'avatar': 1}),
    'ntu': ('ntu', {'walk': 'hivecourt', 'avatar': 1}),
    'xdu': ('xdu', {'walk': 'tower', 'avatar': 1}),
    'juyuan': ('seu', {'walk': 'juyuan', 'avatar': 1}),
    'lake': ('seu', {'walk': 'lakewalk', 'avatar': 0}),
    'qiuzhen': ('xdu', {'walk': 'qiuzhen', 'avatar': 0}),
    'houde': ('xdu', {'walk': 'houde', 'avatar': 0}),
    'nanyang': ('ntu', {'walk': 'nanave', 'avatar': 0}),
    'circle': ('ntu', {'walk': 'circlebend', 'avatar': 0}),
    'eng': ('nus', {'walk': 'engdrive2', 'avatar': 0}),
    'clb': ('nus', {'walk': 'ridgebus', 'avatar': 0}),
}
BASIC = ('seu', 'nus', 'ntu', 'xdu', 'clb')
STREET = ('lake', 'houde', 'qiuzhen', 'clb', 'eng', 'nanyang', 'circle')

# Keep measurement independent of the optional on-screen counter. Count rAF
# callbacks even on slow frames. No trace or driver information leaves this PC.
RUN = """async ({ms,warm})=>{
 const tick=()=>new Promise(requestAnimationFrame), now=()=>performance.now();
 const drive=Journey.driving, gl=renderer.getContext();
 const name=gl.getExtension('WEBGL_debug_renderer_info'),dt=[],widths=[];
 const since=now();
 if(warm)key.add('KeyW');
 try{while(now()-since<warm)await tick()}finally{key.clear()}
 const p=camera.position.clone(),start=now();
 let prev=start, triangles=0, calls=0, frames=0;
 try{
  key.add('KeyW');
  while(prev-start<ms||frames<5){
   const f=(prev-start)/ms;
   if(!drive&&f>.49)key.add('ShiftLeft');
   if(!drive&&f>.5)key.add('ArrowLeft');
   if(drive&&f>.81){key.delete('KeyW');key.add('KeyS')}
   await tick();
   const t=now();
   dt.push(t-prev);prev=t;
   frames++;calls+=renderer.info.render.calls;triangles+=renderer.info.render.triangles;
   widths.push(renderer.domElement.width)
  }
 }finally{key.clear()}
 dt.sort((a,b)=>a-b);
 const round=n=>Math.round(n*100)/100;
 return {campus:D.k,drive,quality,choice:FramePace.choice,screen:[innerWidth,innerHeight,devicePixelRatio],
  renderer:name?gl.getParameter(name.UNMASKED_RENDERER_WEBGL):'unavailable',
  initialMs:window.openTime,frames,seconds:round((prev-start)/1000),fps:round(frames*1000/(prev-start)),
  medianMs:round(dt[Math.floor((dt.length-1)*.5)]),p95Ms:round(dt[Math.floor((dt.length-1)*.95)]),
  p99Ms:round(dt[Math.floor((dt.length-1)*.99)]),maximumMs:round(dt.at(-1)),over100Ms:dt.filter(n=>n>100).length,width:[Math.min(...widths),Math.max(...widths)],
  displacementMetres:round(camera.position.distanceTo(p)),triangles:Math.round(triangles/frames),
  calls:Math.round(calls/frames),glError:gl.getError()}
}"""

def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--quality', default='auto', choices=['auto','0','1','2'])
    args.add_argument('--scale', type=float, default=1, choices=[1,1.25,1.5,2])
    args.add_argument('--seconds', type=float, default=7, help='Sampling window in seconds (3–60)')
    args.add_argument('--size', default='1440x900', help='Browser viewport in CSS pixels')
    args.add_argument('--browser', choices=['chromium','webkit'], default='chromium')
    args.add_argument('--street', action='store_true', help='Default to the seven street comparisons')
    args.add_argument('--settle', action='store_true',
                      help='Allow buildings and actors to settle before sampling, as in the published street checks')
    args.add_argument('--source', action='store_true', help='Load src/web instead of the packaged game')
    args.add_argument('routes', nargs='*', help='Route codes from '+', '.join(ROUTES))
    opt = args.parse_args()
    dims = re.fullmatch(r'([0-9]{3,4})x([0-9]{3,4})', opt.size.lower())
    if not dims or not all(300 <= int(d) <= 4096 for d in dims.groups()):
        args.error('Use dimensions between 300 and 4096, e.g. 1440x900')
    width, height = map(int,dims.groups())
    if not 3 <= opt.seconds <= 60:
        args.error('Use a sampling window between 3 and 60 seconds')
    routes = opt.routes or (STREET if opt.street else BASIC)
    for route in routes:
        if route not in ROUTES:
            args.error('Unknown route '+route)
    entry = ROOT / ('web/index.html' if opt.source else 'release/CampusFlight.html')
    if not entry.exists():
        args.error('Run site_build.py first, or use --source')
    with sync_playwright() as pl:
        browser = launch(pl) if opt.browser=='chromium' else pl.webkit.launch(headless=True)
        try:
            for route in routes:
                campus, options = ROUTES[route]
                url = entry.as_uri()+'?'+urlencode({**options, 'q':opt.quality,'meter':1})+'#'+campus
                ctx = browser.new_context(viewport={'width':width,'height':height},device_scale_factor=opt.scale)
                page = ctx.new_page()
                page.set_default_timeout(180000)
                errors = []
                page.on('pageerror',lambda err:errors.append(str(err)))
                page.goto(url, wait_until='domcontentloaded')
                page.wait_for_function('()=>window.ready && window.openTime && (walking || Journey.driving)')
                warm = 0
                if opt.settle:
                    if 'drive' in options:
                        warm = 900
                    else:
                        page.wait_for_timeout(1000 + opt.seconds*1000)
                        warm = 400
                else:
                    page.wait_for_timeout(1250)
                data = page.evaluate(RUN, {'ms':opt.seconds*1000, 'warm':warm})
                assert not errors and data['campus']==campus and data['glError']==0, (errors, data)
                assert data['screen']==[width,height,opt.scale], data['screen']
                assert data['drive']==('drive' in options) and math.isfinite(data['fps']) and data['fps']>0
                assert data['choice']==(3 if opt.quality=='auto' else int(opt.quality))
                print(json.dumps({'route':route,'browser':opt.browser,'settled':opt.settle,**data},ensure_ascii=False),flush=True)
                ctx.close()
        finally:
            browser.close()

if __name__=='__main__':
    main()
