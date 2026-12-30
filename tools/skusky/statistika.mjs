// Štatistika: obrázky stránky správcu, záložky na Karte rušňovodiča a trojice najlepších v hlavnom menu, s vymyslenými hráčmi.
// node tools/skusky/statistika.mjs /tmp/obr [priečinok so štýlmi administrácie WordPressu]   (treba php, balík playwright a zostavenú hru; HRA=0 len stránka správcu)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/statistika', wp = process.argv[3]; await mkdir(kam, { recursive: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const php = (...a) => execFileSync('php', [`${R}/tools/skusky/statistika.php`, ...a], { encoding: 'utf8', maxBuffer: 1e8 });
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const css = wp ? (await Promise.all(['common', 'forms', 'list-tables', 'buttons'].map((n) => readFile(`${wp}/${n}.css`, 'utf8')))).join('\n') : 'table{width:100%}', POL = ['Prehľad', 'Map editor', 'Plán vývoja', 'Štatistika', 'Rušňovodiči', 'Misie', 'Modely a súpravy', 'Vozidlá hráčov'];
for (const [n, o, w] of [['admin', '30', 1360], ['admin-90', '90', 1360], ['admin-mobil', '30', 400]]) {
  const m = w < 700, g = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 }), html = php('strana', o); ok(n + ': bez chýb PHP', !/(Warning|Notice|Fatal error|Deprecated|SQL):/.test(html));
  await g.setContent(`<!doctype html><html lang="sk"><style>${css}
body{position:relative;height:auto;background:#f0f0f1;margin:0;font:13px/1.4 -apple-system,"Segoe UI",Roboto,sans-serif}#wpcontent{margin:0 0 0 ${m ? 0 : 160}px;padding:10px ${m ? 10 : 20}px 30px ${m ? 10 : 20}px;height:auto}.lm{position:absolute;left:0;top:0;bottom:0;width:160px;background:#2c3338;color:#f0f0f1}.lm b{display:block;background:#2271b1;padding:9px 12px;font-size:14px;margin-bottom:6px}.lm span{display:block;padding:5px 12px}.lm .akt{font-weight:600;color:#fff}</style><body class="wp-core-ui wp-admin">${m ? '' : `<div class="lm"><b>My Trains</b>${POL.map((p) => `<span${p === 'Štatistika' ? ' class="akt"' : ''}>${p}</span>`).join('')}</div>`}<div id="wpcontent">${html}</div></body></html>`);
  if (m) ok(n + ': zmestí sa na šírku', await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); else { await g.locator('.st-s').nth(5).hover(); ok(n + ': bublina nad stĺpcom', await g.locator('.st-t').isVisible()); await g.mouse.move(2, 2); } await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); await g.close();
}
if (process.env.HRA !== '0') {
  const D = JSON.parse(php('karta')); const zlyNaj = structuredClone(D.naj); zlyNaj.naj[1].meno = 'Zuzka <b>V</b>';
  const cfg = (hrac) => ({ version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, naj: hrac ? D.naj : zlyNaj, ...(hrac ? { hrac: { id: 1, meno: 'Rýchly Jožo', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: D.karta.profil } } : {}) });
  const srv = http.createServer(async (q, o) => {
    const u = decodeURIComponent(q.url.split('?')[0]), json = (x) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(x)); }; if (u === '/api/karta') return json(D.karta); if (u === '/api/sync') return json({ od: 1, hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] });
    if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(cfg(!q.url.includes('host')))}</script><script src=/assets/trains.js></script>`); }
    const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
    try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
  }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
  await Promise.all([['pc', { width: 1280, height: 800 }, ''], ['mobil', { width: 390, height: 844 }, ''], ['host', { width: 1280, height: 800 }, '?host']].map(async ([n, vp, q]) => {
    const g = await b.newPage({ viewport: vp, deviceScaleFactor: 2 }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300))); await g.goto(`http://127.0.0.1:${srv.address().port}/${q}`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
    if (n === 'mobil') await g.locator('[data-str=hrat]').first().click(); await g.locator('.naj').waitFor(); ok(n + ': dve trojice a meno bez HTML', [await g.locator('.naj li').count(), await g.locator('.naj li b').count()], [6, 0]); ok(n + ': tlačidlo Jazdiť vidno', await g.locator('[data-m=go]').isVisible()); await g.screenshot({ path: `${kam}/menu-${n}.png` });
    if (n !== 'host') { if (n === 'mobil') await g.locator('section.on .spat').click(); await g.locator('[data-m=karta]').click(); await g.locator('[data-tab=sta]').click(); await g.locator('.kp').waitFor(); ok(n + ': 12 týždňov', await g.locator('.kp>div').count(), 12); await g.locator('.mt-card:has(.kp)').screenshot({ path: `${kam}/karta-${n}.png` });
      await g.locator('[data-tab=kar]').click(); const K = g.locator('.mt-card:has(.k4)'), T = await K.innerText(); ok(n + ': kariéra má konto, misie, výcviky, vlaky, depo a podiel', ['1 103 155 €', 'Osobný vlak', 'Výpravca', 'preukaz od', '1 z ', 'Gorila', 'Depo <b>U Joža</b>', 'Hala pre rušeň, Koľaj na vystavenie 2×', 'Trnava', '2 %'].filter((x) => !T.replace(/\s/g, ' ').includes(x)), []); ok(n + ': cudzí rušeň tam nie je', T.includes('754'), false); ok(n + ': kariéra sa zmestí na šírku', await K.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)); await K.evaluate((x) => { x.style.maxHeight = 'none'; }); await g.setViewportSize({ width: vp.width, height: 1900 }); await K.evaluate((x) => { for (const q of x.querySelectorAll('dt')) q.textContent = q.textContent.replace(/<.?b>/g, ''); }); await g.screenshot({ path: `${kam}/kariera-${n}.png` }); }
    ok(n + ': bez chýb v hre', chyby, []); await g.close();
  })); srv.close();
}
console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); process.exitCode = zle ? 1 : 0;
