"""Rebuild docs/data from the actual rendered scenes, including runtime additions.

Run with Python 3.10+, playwright, Chromium and shapely >= 2 installed.
Use CAMPUS_CHROME to choose an existing Chromium browser.
"""
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
from metadata import meta_script
from dataset import export_data, titles
from shapely.geometry import shape


def refresh(destination):
    base = Path(__file__).resolve().parent
    os.chdir(base)
    data = {}
    failures = []
    with sync_playwright() as pw:
        launch = {"args": ["--enable-unsafe-swiftshader"]}
        if os.environ.get("CAMPUS_CHROME"):
            launch["executable_path"] = os.environ["CAMPUS_CHROME"]
        browser = pw.chromium.launch(**launch)
        try:
            for k in titles:
                page = browser.new_page(viewport={"width": 1216, "height": 704})
                page.context.set_offline(True)
                page.on("pageerror", lambda err: failures.append(str(err)[:180]))
                page.goto((base / "web/index.html").as_uri() + "?q=0#" + k,
                          wait_until="domcontentloaded", timeout=150000)
                page.wait_for_function("key=>window.ready && D.k===key && !loading",
                                       arg=k, timeout=180000)
                scene = page.evaluate(meta_script)
                assert not page.evaluate("renderer.getContext().getError()")
                assert not failures, failures
                assert scene["counts"]["stops"] == len(scene["campus"]["poi"])
                print(k, scene["counts"]["inCampus"], scene["counts"]["stops"], flush=True)
                data[k] = scene
                page.close()
        finally:
            browser.close()

    with TemporaryDirectory() as tmp:
        export_data(data, Path(tmp))
        for k in titles:
            fc = json.loads((Path(tmp) / (k + ".geojson")).read_text("utf8"))
            expected = [i for i,b in enumerate(data[k]["footprints"]) if b["inside"]]
            assert len(fc["features"]) == len(expected)
            for i, f in zip(expected, fc["features"]):
                b = data[k]["footprints"][i]
                assert f["id"] == f"{k}-{i:04d}"
                assert f["properties"]["model_id"] == b["id"]
                assert shape(f["geometry"]).is_valid
        destination.mkdir(parents=True, exist_ok=True)
        for file in Path(tmp).iterdir():
            (destination / file.name).write_bytes(file.read_bytes())


if __name__ == "__main__":
    refresh(Path(__file__).resolve().parents[1] / "docs/data")
