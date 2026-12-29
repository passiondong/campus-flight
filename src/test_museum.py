"""Check the generated offline museum in a fresh Chromium context.

Run python site_build.py, then python src/test_museum.py. The tests use
the game's landing selector and collision controller in both directions.
No fixture depends on the developer's file layout or external network.
"""
from pathlib import Path
from test import launch, sync_playwright


PLAYER = Path(__file__).resolve().parent / "release" / "CampusFlight.html"
STAMPS = ["lkdino", "lkcast", "lkbloom", "lkwhale", "lkreef", "lkturtle", "lkdrawer"]
TRAVERSE = """key => {
  if (!WalkIn.go(key)) throw Error('Unknown route ' + key);
  const course = Journey.objective.course;
  const path = course.path;
  const pos = camera.position.clone();
  let steps = 0, high = 0, error = 0;
  for (let j = 1; j < path.length; j++) {
    const a = path[j-1], b = path[j];
    const span = Math.hypot(b.x-a.x,b.z-a.z);
    const count = Math.ceil(span/.064);
    for (let k = 1; k <= count; k++) {
      const x = lerp(a.x,b.x,k/count), z = lerp(a.z,b.z,k/count);
      const old = pos.y;
      camera.position.copy(pos);
      Venues.step(Math.min(.05,span/count/3.6));
      if (pedestrianY(x,z,true,old) === null ||
          collide(pos,new V(x-pos.x,0,z-pos.z)) ||
          Math.hypot(pos.x-x,pos.z-z) > .001)
        throw Error(key+' blocked at step '+steps);
      high = Math.max(high,Math.abs(pos.y-old));
      error = Math.max(error,Math.abs(pos.y-1.78-lerp(a.y,b.y,k/count)));
      steps++;
    }
  }
  camera.position.copy(pos);
  return {steps, high, error};
}"""


def run():
    errors = []
    if not PLAYER.is_file():
        raise FileNotFoundError("Run python site_build.py from the repository root first.")
    with sync_playwright() as pl:
        browser = launch(pl, ["--enable-unsafe-swiftshader"])
        try:
            tab = browser.new_page(viewport={"width": 1100, "height": 760}, has_touch=True)
            tab.context.set_offline(True)
            tab.set_default_timeout(180_000)
            tab.on("pageerror", lambda exc: errors.append(str(exc)))
            tab.goto(PLAYER.as_uri() + "?walk=lkwalk&avatar=0&q=0#nus")
            tab.wait_for_function("()=>window.ready && walking && StreetLife.active")
            tab.set_default_timeout(20_000)
            script = tab.evaluate
            starts = script("Object.keys(WalkIn.points.nus).filter(k=>k.startsWith('lk'))")
            routes = script("Object.keys(MuseumWalk.guide)")
            assert len(starts) >= 21 and len(routes) >= 8
            for key in starts:
                valid = script("""key => {
                  if (!WalkIn.go(key)) return false;
                  const p = camera.position, [title,x,z,,,,eye] = WalkIn.points.nus[key];
                  return validLanding(p.x,p.z,p.y) && Math.hypot(p.x-x,p.z-z)<.11 &&
                    Math.abs(p.y-eye)<.31 && !renderer.getContext().getError()
                }""", key)
                assert valid, key
            total = 0
            for key in routes:
                stats = script(TRAVERSE, key)
                total += stats["steps"]
                assert stats["high"] < .35 and stats["error"] < .26, (key, stats)
            print(len(starts), "starts,", len(routes), "routes,", total, "steps")
            tab.set_viewport_size({"width": 393, "height": 852})
            for count, key in enumerate(STAMPS, 1):
                script("k=>WalkIn.go(k)", key)
                tab.locator("#talkKey").tap()
                tab.locator(".lkPlate").wait_for()
                assert tab.locator(".lkStamps .seen").count() == count, key
                if key == "lkdrawer":
                    tab.wait_for_function("HistoryGallery.live().archive.amount > .9")
                    assert tab.locator(".lkDownload").get_attribute("href").startswith("data:image/png;")
                tab.locator("#panel header button").tap()
            script("WalkIn.go('lkheritage')")
            for n in [1, 2, 3, 4, 0]:
                tab.keyboard.press("x")
                tab.locator(".lkNotes button.row").nth(n).tap()
                assert script("HistoryGallery.live().lkMood") == n
            assert script("renderer.getContext().getError()") == 0
            assert not errors, errors
            print("Seven stamps, drawer, PNG postcard and light selector OK")
        finally:
            browser.close()


if __name__ == "__main__":
    run()
