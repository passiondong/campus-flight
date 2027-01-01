"""Export the in-game SL 63 routes and a small local basemap for the drive picker.

Run after rebuilding the player, from the repository root.
    python src/export_drives.py --check
    python src/export_drives.py --write
No external tiles or API keys. OSM-derived map data is under ODbL 1.0.
"""
import argparse
import json
from pathlib import Path

from test import launch, sync_playwright

SRC = Path(__file__).resolve().parent
STOPS = ("seu", "xdu", "nwpu", "nus", "ntu")
OUTPUT = SRC / "portal/drive-lines.json"

CAPTURE = r"""() => {
 const journeys={}, roads=[], blocks=[], ponds=[];
 const car=Journey.car, start={x:car.x,z:car.z,h:car.h};
 for(const [id,label] of CampusRides[D.k]){
  Journey.abortRoute(true);
  car.setPose(start.x,start.z,start.h);
  Journey.startRide(id);
  const r=Journey.route,to=Journey.objective;
  if(!Journey.auto||!r?.edges.length||!to)throw Error('Bad departure '+D.k+'/'+id);
  if(!Number.isFinite(r.length)||r.length<30)throw Error('Empty route '+id);
  const points=r.edges.map(e=>[e.x,e.z]);
  points.push([r.dest.x,r.dest.z]);
  const foot=[points.at(-1),...WalkUp.preview(id).map(([x,z])=>[x,z])];
  const walkMetres=foot.slice(1).reduce((m,[x,z],i)=>m+Math.hypot(x-foot[i][0],z-foot[i][1]),0);
  journeys[id]={metres:Math.round(r.length),points,foot,walkMetres:Math.round(walkMetres),goal:foot.at(-1)};
 }
 Journey.abortRoute(true);
 const all=Object.values(journeys).flatMap(r=>r.points.concat(r.foot));
 const xx=all.map(p=>p[0]),zz=all.map(p=>p[1]);
 const a=Math.min(...xx)-215,b=Math.min(...zz)-215,c=Math.max(...xx)+215,d=Math.max(...zz)+215;
 function near(line){
  return line.some(([x,z])=>x>=a&&x<=c&&z>=b&&z<=d)
 }
 for(const [type,w,ps] of D.roads)if(type==='road'&&w>=3&&near(ps))roads.push(ps);
 for(const {p} of D.b)if(p?.[0]&&near(p[0]))blocks.push(p[0]);
 for(const [kind,p] of D.areas)if((kind==='water'||kind==='pool')&&p[0]&&near(p[0]))ponds.push(p[0]);
 return {journeys,roads,blocks,ponds,gl:renderer.getContext().getError()}
}"""


def simplify(points, tol):
    """Douglas–Peucker in horizontal world metres."""
    if len(points) < 3:
        return points
    x, z = points[0]
    dx, dz = points[-1][0]-x, points[-1][1]-z
    length2 = max(1e-9, dx*dx+dz*dz)
    best, split = tol*tol, 0
    for i, (px, pz) in enumerate(points[1:-1], 1):
        u, v = px-x, pz-z
        t = max(0, min(1, (u*dx+v*dz)/length2))
        dist2 = (u-dx*t)**2 + (v-dz*t)**2
        if dist2 > best:
            best, split = dist2, i
    if not split:
        return [points[0], points[-1]]
    return simplify(points[:split+1], tol)[:-1] + simplify(points[split:], tol)


def pack(points, tolerance, closed=False):
    line = simplify(points, tolerance)
    if closed and line[0] == line[-1]:
        line = line[:-1]
    flat = []
    for x, z in line:
        pair = [round(x), round(z)]
        if pair != flat[-2:]:
            flat.extend(pair)
    return flat


def capture(browser, base, campus):
    tab = browser.new_page(viewport={"width": 1060, "height": 610})
    failures = []
    tab.on("pageerror", lambda e: failures.append(str(e)))
    try:
        tab.set_default_timeout(180000)
        tab.goto(base + "?drive=sl63&q=0#" + campus)
        tab.wait_for_function("window.openTime && Journey.driving && !Journey.busy")
        result = tab.evaluate(CAPTURE)
        assert not failures and not result.pop("gl"), (campus, failures[:2])
    finally:
        tab.close()
    for route in result["journeys"].values():
        route["points"] = pack(route["points"], .64)
        route["foot"] = pack(route["foot"], .28)
        route["goal"] = list(map(round, route["goal"]))
    for layer in ("roads", "blocks", "ponds"):
        lines = []
        for points in result[layer]:
            closed = layer != "roads"
            if len(points) < 2 + int(closed):
                continue
            flat = pack(points, 2.25 if closed else 1.3, closed)
            if len(flat) >= (6 if closed else 4):
                lines.append(flat)
        result[layer] = lines
    return result


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    mode = ap.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    ap.add_argument("--file", type=Path, default=SRC/"release/CampusFlight.html")
    args = ap.parse_args()
    items = {}
    with sync_playwright() as pl:
        b = launch(pl, ["--enable-unsafe-swiftshader"])
        try:
            for k in STOPS:
                items[k] = capture(b, args.file.resolve().as_uri(), k)
                print(k, {i: r["metres"] for i, r in items[k]["journeys"].items()}, flush=True)
        finally:
            b.close()
    text = json.dumps(items, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.write:
        OUTPUT.write_text(text, encoding="utf-8", newline="\n")
    elif json.loads(OUTPUT.read_text(encoding="utf-8")) != items:
        raise SystemExit("Drive previews changed. Rebuild with --write, then run site_build.py.")
    print(f"{len(text)} bytes, {sum(len(c['journeys']) for c in items.values())} departures")


if __name__ == "__main__":
    main()
