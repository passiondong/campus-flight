"""Compare signs and contact shadows on both Kent Ridge drawing paths."""
import argparse
from pathlib import Path

from test import launch, sync_playwright

ROOT = Path(__file__).resolve().parent

# Capture in the same browser and viewport. Font rasterization varies between
# operating systems. Read one atlas at a time and release expanded runs promptly.
SHEETS = """async () => {
 const entries = {};
 async function add(name, map) {
  const {width, height} = map.image;
  let bytes = map.image.data;
  if (!bytes) bytes = map.image.getContext('2d').getImageData(0, 0, width, height).data;
  if (!bytes.length || (name.includes('/sign') && bytes.every(n => n === bytes[0]))) {
   throw Error('Empty sheet ' + name);
  }
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  entries[name] = [width, height, Array.from(hash).join('.')];
  map.onUpdate?.();
 }
 for (const [index, room] of Venues.rooms.entries()) {
  const key = index + ' ' + room.title;
  for (const [i, map] of (room.ao || []).entries()) await add(key + '/floor' + i, map);
  const signs = [];
  room.root.traverse(o => {
   if (o.name.endsWith(' · gallery signs') && o.material?.map) signs.push(o.material.map);
  });
  for (const [i, map] of signs.entries()) await add(key + '/sign' + i, map);
 }
 return entries;
}"""


def sample(browser, path, disable):
    page = browser.new_page(viewport={'width': 1250, 'height': 755})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(135000)
    page.add_init_script(script="""(() => {
      window.printJobs = {sent: 0, returned: 0};
      if (!window.Worker || !window.OffscreenCanvas) return;
      const hooked = new WeakSet(), post = Worker.prototype.postMessage;
      Worker.prototype.postMessage = function (data, ...rest) {
        if (Array.isArray(data) && data.length === 4 && Array.isArray(data[1])) {
          if (!hooked.has(this)) {
            hooked.add(this);
            this.addEventListener('message', e => { if (e.data?.[1]) printJobs.returned++; });
          }
          printJobs.sent++;
        }
        return post.call(this, data, ...rest);
      };
    })()""")
    if disable:
        page.add_init_script(script="window.Worker = undefined")
    try:
        page.goto(path.resolve().as_uri() + '?walk=ysthall&avatar=0&q=0#nus',
                  wait_until='domcontentloaded')
        page.wait_for_function('()=>window.ready && window.openTime && walking')
        page.wait_for_timeout(900)
        entries = page.evaluate(SHEETS)
        assert page.evaluate('D.k==="nus" && renderer.getContext().getError()===0')
        assert not errors, errors
        assert any('Engineering 4' in k and '/sign' in k for k in entries)
        stats = page.evaluate('window.printJobs')
        if disable:
            assert stats['sent'] == 0
        return entries, stats
    finally:
        page.close()


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--source', action='store_true')
    args.add_argument('--webkit', action='store_true')
    opt = args.parse_args()
    path = ROOT / ('web/index.html' if opt.source else 'release/CampusFlight.html')
    with sync_playwright() as pw:
        browser = pw.webkit.launch(headless=True) if opt.webkit else launch(pw)
        try:
            normal, jobs = sample(browser, path, False)
            if jobs['sent']:
                local, _ = sample(browser, path, True)
                assert jobs['returned'] > 0, jobs
                differences = [k for k in normal.keys() | local.keys() if normal.get(k) != local.get(k)]
                assert not differences, differences
                print(f"Pixel checks passed with {jobs['returned']} worker replies.")
            else:
                print('Local rendering only. No worker jobs to compare.')
        finally:
            browser.close()
    signs = sum('/sign' in k for k in normal)
    floors = len(normal) - signs
    assert signs >= 97 and floors >= 186
    print(f'{signs} sign sheets, {floors} floor textures checked.')


if __name__ == '__main__':
    main()
