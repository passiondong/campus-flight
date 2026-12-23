def touches(m):
 m.set_viewport_size(dict(width=390,height=844))
 m.wait_for_timeout(230)
 cd=m.context.new_cdp_session(m)
 def touch(t,*pts):
  cd.send('Input.dispatchTouchEvent',{'type':'touch'+t,'touchPoints':[dict(id=i,x=x,y=y,radiusX=3,radiusY=3) for i,(x,y) in enumerate(pts)]})
 def center(id):
  v=m.locator(id).bounding_box()
  return (round(v['x']+v['width']/2),round(v['y']+v['height']/2))
 def shift(a,b):
  for t in range(11):
   k=t/10
   touch('Move',*[(p*(1-k)+u*k,q*(1-k)+v*k) for (p,q),(u,v) in zip(a,b)])
   m.wait_for_timeout(24)
 state="({p:camera.position.toArray(),k:Array.from(key),j:joy,a:yaw,b:pitch,f:document.activeElement.tagName})"
 x,y=center('#pad')
 m.locator('#poi').tap()
 assert m.evaluate("document.activeElement.tagName!=='INPUT'")
 m.locator('#panel header button').tap()
 touch('Start',(x,y),center('[data-key=KeyE]'))
 shift([(x,y),center('[data-key=KeyE]')],[(x,y-37),center('[data-key=KeyE]')])
 print('flying',m.evaluate(state))
 m.wait_for_timeout(200)
 touch('End')
 m.wait_for_timeout(120)
 s=m.evaluate(state)
 print('release',s)
 assert s['k']==[] and abs(s['j']['x'])+.1*abs(s['j']['y'])<.01
 touch('Start',(x,y),(218,368))
 shift([(x,y),(218,368)],[(x-26,y),(311,431)])
 touch('End')
 m.wait_for_timeout(120)
 r=m.evaluate(state)
 print('look',r)
 assert r['a']-s['a']>.3 and r['b']<s['b']-.2
 m.locator('#mobileMap').tap()
 touch('Start',(155,421),(235,421))
 shift([(155,421),(235,421)],[(70,421),(320,421)])
 touch('End')
 m.wait_for_timeout(120)
 shot(m,'pinch')
 m.locator('#expand').tap()
 m.locator('#settings').tap()
 touch('Start',(218,659))
 shift([(218,659)],[(215,242)])
 touch('End')
 m.wait_for_timeout(550)
 print('scroll',m.evaluate("panel.scrollTop"))
 assert m.evaluate("panel.scrollTop>0")
 m.locator('#panel header button').tap(timeout=2200)
 cd.detach()
 print('passed')

