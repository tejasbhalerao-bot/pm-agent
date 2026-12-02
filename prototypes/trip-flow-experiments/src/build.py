import sys, json
from pathlib import Path
d = Path(__file__).parent
logo = (d/"logo-data-uri.txt").read_text().strip()
globe = "data:image/png;base64," + (d/"globe.b64").read_text().strip()
core = (d/"core.js").read_text().replace("__LOGO__", logo).replace("__GLOBE__", globe).replace("__BIKE__", json.dumps((d/"bike.svg.txt").read_text())).replace("__FLAG__", json.dumps((d/"flag.svg.txt").read_text()))
cases = (d/"cases.js").read_text()
css = (d/"tm.css").read_text() + "\n" + (d/"base_proto.css").read_text() + "\n" + (d/"trip.css").read_text() + "\n" + (d/"card.css").read_text() + "\n" + (d/"splash.css").read_text() + "\n" + (d/"home.css").read_text() + "\n" + (d/"gallery.css").read_text() + "\n" + (d/"sheet.css").read_text() + "\n" + (d/"scan.css").read_text() + "\n" + (d/"compact.css").read_text() + "\n" + (d/"refcard.css").read_text()
icons = (d/"tm-icons.js").read_text()
html = f"""<meta charset="utf-8">
<title>Trip Flow Experiments</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
{css}
</style>
<div class="tm proto has-dock" id="app">
  <div class="stage">
    <main class="frame-wrap">
      <div class="frame" id="frame" aria-label="Rider app, phone frame">
        <div id="screen"></div>
      </div>
    </main>
  </div>
  <aside class="dock" id="dock" aria-label="Cases to try"></aside>
  <button type="button" class="tm-btn tm-btn--primary tm-btn--sm dock__open" id="dockOpen" data-d="open" hidden><span class="tm-icon tm-icon--16" data-icon="list-details"></span>Cases to try</button>
  <div class="sr-only" role="status" aria-live="polite" id="live"></div>
</div>
<script>
{icons}
</script>
<script>
(function () {{
'use strict';
{core}
{cases}
}})();
</script>
"""
out = Path(sys.argv[1]); out.write_text(html)
print("wrote", out, len(html)//1024, "KB")
