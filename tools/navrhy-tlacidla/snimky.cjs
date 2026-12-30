// node snimky.cjs <priečinok na obrázky>; pred tým mapa.mjs a cisti.py (medzivýsledky v /tmp/tl)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), von = process.argv[2];
const P = fs.readFileSync(path.join(__dirname, '../../src/dotyk.js'), 'utf8').match(/const P = (\{[\s\S]*?\n\});/)[1];
fs.writeFileSync('/tmp/tl/navrh.html', fs.readFileSync(path.join(__dirname, 'navrh.html'), 'utf8').replace('IKONY', P)); fs.mkdirSync(von, { recursive: true });
(async () => { const b = await chromium.launch(); for (const k of [1, 2, 3, 4]) { const p = await b.newPage({ viewport: { width: 1960, height: 1000 }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => console.log(k, e.message)); await p.goto('file:///tmp/tl/navrh.html#' + k); await p.waitForTimeout(600); await p.screenshot({ path: `${von}/navrh-${k}.jpg`, quality: 86, type: 'jpeg', fullPage: true }); await p.close(); } await b.close(); })();
