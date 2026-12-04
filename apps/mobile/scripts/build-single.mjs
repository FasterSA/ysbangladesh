// Bundles the Expo web export into ONE self-contained HTML file (fonts + icons inlined).
// Usage: npx expo export --platform web --output-dir dist-web && node scripts/build-single.mjs dist-web dist-single/index.html
import fs from "node:fs";
import path from "node:path";

const [, , inDir = "dist-web", outFile = "dist-single/index.html"] = process.argv;
const html = fs.readFileSync(path.join(inDir, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"]+)"[^>]*><\/script>/g)].map((m) => m[1]);
const mime = { ".ttf": "font/ttf", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon" };

let js = scripts.map((s) => fs.readFileSync(path.join(inDir, s), "utf8")).join("\n;\n");
let inlined = 0;
js = js.replace(/"(\/assets\/[^"]+\.(ttf|png|jpg))"/g, (whole, rel) => {
  const file = path.join(inDir, rel);
  if (!fs.existsSync(file)) return whole;
  inlined++;
  return `"data:${mime[path.extname(file)]};base64,${fs.readFileSync(file).toString("base64")}"`;
});
js = js.replace(/<\/script/gi, "<\\/script");

const icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2315803D'/%3E%3Cpath d='M16 25V15.5M16 15.5L9.5 9M16 15.5L22.5 9' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' fill='none'/%3E%3Ccircle cx='23.5' cy='8' r='2.6' fill='%23E0322F'/%3E%3C/svg%3E";
const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
<meta name="theme-color" content="#14532D" />
<title>YSB Mobile App</title>
<link rel="icon" href="${icon}" />
<style>
  html, body { height: 100%; margin: 0; }
  body { overflow: hidden; background: #F8FAFC; }
  #root { display: flex; height: 100%; flex: 1; }
  .ysb-note { display: none; }
  /* On wider screens, present the app inside a phone frame */
  @media (min-width: 640px) {
    body { background: #14532D radial-gradient(circle at 92% 10%, rgba(224,50,47,.85) 0 22px, transparent 23px); display: flex; align-items: center; justify-content: center; gap: 48px; }
    #root { flex: none; width: 390px; height: min(844px, calc(100vh - 48px)); border-radius: 44px; overflow: hidden; border: 10px solid #101828; box-shadow: 0 40px 80px -20px rgba(0,0,0,.55); background: #F8FAFC; }
    .ysb-note { display: block; max-width: 300px; color: rgba(255,255,255,.85); font: 15px/1.55 system-ui, sans-serif; }
    .ysb-note b { display: block; color: #fff; font-size: 22px; line-height: 1.2; margin-bottom: 10px; }
    .ysb-note small { display: block; margin-top: 14px; color: rgba(255,255,255,.6); font-size: 13px; }
  }
  @media (min-width: 640px) and (max-width: 900px) { .ysb-note { display: none; } }
</style>
</head>
<body>
<div class="ysb-note"><b>Youth Startup Bangladesh · Mobile</b>Expo React Native app running in the browser. Try the demo accounts, connect with founders, register for events and switch tabs at the bottom.<small>Prototype · all data is fictional · actions are saved only in this browser.</small></div>
<div id="root"></div>
<script>
/* file:// and sandboxed frames refuse URL changes; keep history state (so Back works) without changing the URL. */
(function () {
  ["pushState", "replaceState"].forEach(function (k) {
    var orig = history[k].bind(history);
    history[k] = function (state, title, url) {
      try { return orig(state, title, url); } catch (e) { try { return orig(state, title); } catch (_) {} }
    };
  });
})();
</script>
<script>${js}</script>
</body>
</html>
`;
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, out);
console.log(`Wrote ${outFile} (${(out.length / 1024 / 1024).toFixed(2)} MB, ${inlined} assets inlined)`);
