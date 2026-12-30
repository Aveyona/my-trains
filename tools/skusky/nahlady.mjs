// Zoznam v depe s malými obrázkami: obchod (rušne, vozne) a vlastné vozidlá, na počítači aj na telefóne. node tools/skusky/nahlady.mjs /tmp/obr   (treba zostavenú hru a balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/nahlady';
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, cennik: JSON.parse(await readFile(path.join(R, 'data/cennik.json'), 'utf8')), hrac: null, cenyUprav: Object.fromEntries([...(await readFile(path.join(R, 'includes/garaz.php'), 'utf8')).match(/MYTN_CENY_UPRAV\s*= array\(([\s\S]*?)\n\);/)[1].matchAll(/'(\w+)'\s*=> (?:array\( (\d+), (\d+) \)|(\d+))/g)].map((m) => [m[1], m[4] ? +m[4] : [+m[2], +m[3]]])) };
const pyt = []; const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (/nahlady/.test(u)) pyt.push(u);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
for (const [n, viewport] of [['pc', { width: 1280, height: 800 }], ['mobil', { width: 390, height: 800 }]]) {
  const g = await b.newPage({ viewport }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400))); await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 }); console.log(n, 'pred otvorením depa stiahnuté hárky:', pyt.length);
  await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); d.karta = 'obchod'; d.obch = 'r'; d.obsah(); }); await g.waitForTimeout(600); await g.screenshot({ path: `${kam}-${n}-r.jpg` });
  await g.evaluate(() => { const d = MYTN.depo; d.obch = 'v'; d.obsah(); }); await g.waitForTimeout(600); await g.screenshot({ path: `${kam}-${n}-v.jpg` });
  await g.evaluate(() => { const d = MYTN.depo, v = (kod, typ, rusen) => ({ kod, typ, rusen, cena: 9000, casti: [], op: [], d: {} }); d.h.cfg.hrac = { id: 1, meno: 'x', profil: { peniaze: 0 } }; d.h.cfg.hrac.garaz = { vozidla: [v('742q1', '742', 1), v('BDSQ1', 'BDS', 0)], pozicane: [v('710', '710', 1)], supravy: [], ceny: d.h.cfg.cenyUprav, vykup: 0.7 }; d.karta = 'moje'; try { d.obsah(); } catch (e) { console.log(e); } }); await g.waitForTimeout(400); await g.screenshot({ path: `${kam}-${n}-m.jpg` });
  console.log(n, 'stiahnuté:', pyt.join(' '), 'bez obrázka:', await g.evaluate(() => document.querySelectorAll('.dp-ob:not([style])').length)); pyt.length = 0; await g.close();
}
console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
