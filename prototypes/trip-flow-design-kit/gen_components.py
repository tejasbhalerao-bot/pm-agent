#!/usr/bin/env python3
"""Generate dist/components/*.json (one per building block, doctor-app kit format) from the live prototype.

Usage: python3 gen_components.py <ds_bundle_dir>
Needs Google Chrome (headless). Run build.py once first (it writes trip-flow-design-kit.html), then this, then build.py again.
"""
import html, json, re, subprocess, sys
from pathlib import Path

here = Path(__file__).parent
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
page = (here / "trip-flow-design-kit.html").read_text()
gen = (here / "gen_components.js").read_text()
harness = page[: page.rindex("</body></html>")] + """
<script>""" + gen + """
window.addEventListener('load', function () { setTimeout(async function () {
  var out = document.createElement('pre'); out.id = 'out';
  try { out.textContent = JSON.stringify(await genAll()); } catch (e) { out.textContent = JSON.stringify({ error: String(e && e.stack || e) }); }
  document.body.appendChild(out);
}, 1500); });
</script>
</body></html>"""
tmp = Path("/private/tmp/claude-502") / "gen-harness.html"
tmp.parent.mkdir(parents=True, exist_ok=True)
tmp.write_text(harness)
r = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=240000",
                    "--dump-dom", "file://" + str(tmp)], capture_output=True, text=True, timeout=600)
m = re.search(r'<pre id="out">(.*?)</pre>', r.stdout, re.S)
if not m:
    sys.exit("no result from Chrome")
data = json.loads(html.unescape(m.group(1)))
if "error" in data:
    sys.exit(data["error"])
out = here / "dist" / "components"
out.mkdir(parents=True, exist_ok=True)
for f in out.glob("*.json"):
    f.unlink()
for name, obj in data["components"].items():
    (out / (name + ".json")).write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")
print("wrote", len(data["components"]), "components; missing variants:", data["missing"])
