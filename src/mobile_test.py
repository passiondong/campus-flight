from pathlib import Path
def phone(w=390,h=844,name="mobile",url='web/index.html',k='seu'):
 m=b.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True,device_scale_factor=2)
 m.context.set_offline(True)
 m.on('pageerror',lambda e:errors.append(str(e)))
 m.on('console',log)
 m.goto(Path(url).absolute().as_uri()+'#'+k)
 m.wait_for_function("window.ready===true",timeout=50000)
 m.wait_for_timeout(500)
 shot(m,name)
 return m
def phones(m):
 for w,h in [(320,640),(390,844),(844,390),(1180,820)]:
  m.set_viewport_size(dict(width=w,height=h))
  m.wait_for_timeout(220)
  shot(m,'mobile'+str(w))
  m.locator('#poi').tap(timeout=5000)
  shot(m,'msearch'+str(w))
  m.locator('#panel header button').tap(timeout=5000)
  m.locator('#settings').tap(timeout=5000)
  shot(m,'msettings'+str(w))
  m.locator('#panel header button').tap(timeout=5000)
  m.locator('#mobileMap').tap(timeout=5000)
  shot(m,'mmap'+str(w))
  m.locator('#expand').tap(timeout=5000)
  print('tested',w,h,flush=True)

