// Tlačidlo Vzad v prehliadači: podstránky menu, karta, mapa, depo, jazda a otázka na ukončenie hry.
// node tools/skusky/vzad.mjs /tmp/obr   (treba php, balík playwright a zostavenú hru)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/vzad'; await mkdir(kam, { recursive: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const D = JSON.parse(execFileSync('php', [`${R}/tools/skusky/statistika.php`, 'karta'], { encoding: 'utf8', maxBuffer: 1e8 })), T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const cfg = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, naj: D.naj, hrac: { id: 1, meno: 'Rýchly Jožo', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: D.karta.profil } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]), json = (x) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(x)); }; if (u === '/api/karta') return json(D.karta); if (u === '/api/sync') return json({ od: 1, hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] });
  if (u === '/pred' || u === '/') { o.setHeader('Content-Type', T['.html']); return o.end(u === '/pred' ? '<title>pred</title><a href="/">hra</a>' : `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(cfg)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r)); const A = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all([['pc', { width: 1280, height: 800 }], ['mobil', { width: 390, height: 844 }]].map(async ([n, vp]) => {
  const c = await b.newContext({ viewport: vp, deviceScaleFactor: 2 }), g = await c.newPage(), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300)));
  const hra = async () => { await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 }); await g.waitForTimeout(1500); await g.evaluate(() => { window.requestAnimationFrame = () => 0; }); };
  const vzad = async () => { await g.evaluate(() => history.back()); await g.waitForTimeout(350); }, str = () => g.locator('.mt-hm').getAttribute('data-str'), ot = async () => ((await g.locator('.mt-vz').isVisible()) ? g.locator('.mt-vz h2').textContent() : '');
  const pod = async (k, s = '.mt-hm nav ') => { await g.locator(`${s}[data-str=${k}]`).first().click(); };
  await g.goto(A + '/pred'); await g.click('a'); await hra();
  await pod('nast'); await vzad(); ok(n + ': z nastavení do menu', [await str(), await ot()], ['', '']);
  await pod('ovl'); await vzad(); ok(n + ': z ovládania do menu', [await str(), await ot()], ['', '']);
  await pod('karta'); await g.locator('.mt-karta .mt-card').first().waitFor(); await g.waitForTimeout(500); await vzad(); ok(n + ': z karty do menu', [await str(), await g.locator('.mt-karta:visible').count(), await ot()], ['', 0, '']);
  await pod('mapa'); await g.waitForTimeout(500); await vzad(); ok(n + ': z mapy do menu', [await g.locator('.mt-mapa').isVisible(), await g.locator('.mt-hm').isVisible(), await ot()], [false, true, '']);
  if (n === 'pc') { await pod('depo'); await g.locator('.mt-depo').waitFor({ timeout: 40000 }); await g.waitForFunction('!MYTN.nac.on', null, { timeout: 60000, polling: 200 }); /* počas načítania je Vzad zámerne bez účinku */ await vzad(); ok(n + ': z depa do menu', [await g.locator('.mt-depo').isVisible(), await g.locator('.mt-hm').isVisible(), await ot()], [false, true, '']); }
  await pod('hrat'); await g.locator('[data-m=zmen]').click(); await vzad(); ok(n + ': z výberu vlaku do Hrať', await str(), 'hrat'); if (n === 'mobil') { await vzad(); ok(n + ': z Hrať do menu', [await str(), await ot()], ['', '']); } else await pod('nast').then(vzad);
  await g.locator('.mt-hm h1').click(); await vzad(); ok(n + ': v menu otázka', await ot(), 'Ukončiť hru?'); await g.screenshot({ path: `${kam}/koniec-${n}.png` });
  await g.keyboard.press('Escape'); ok(n + ': Esc otázku zavrie', await ot(), ''); await vzad(); await vzad(); ok(n + ': druhé Vzad otázku zavrie a stránka ostane', [await ot(), new URL(g.url()).pathname], ['', '/']);
  for (let i = 0; i < 9; i++) await vzad(); ok(n + ': veľa Vzad za sebou hru neopustí', new URL(g.url()).pathname, '/'); if (await ot()) await g.keyboard.press('Escape');
  await pod('hrat'); await g.locator('[data-m=rezim] button').first().click(); await g.locator('[data-m=go]').click(); await g.waitForFunction('MYTN.S.run', null, { timeout: 60000 }); await g.waitForTimeout(500);
  if (await g.locator('.mt-help').isVisible()) { await vzad(); ok(n + ': návod sa najprv zavrie', [await g.locator('.mt-help').isVisible(), await ot()], [false, '']); }
  await vzad(); ok(n + ': v jazde otázka na menu', await ot(), 'Prejsť do hlavného menu?'); await g.screenshot({ path: `${kam}/jazda-${n}.png` }); await g.locator('.mt-vz [data-v=zostan]').click(); ok(n + ': ostal v jazde', [await g.evaluate('MYTN.S.run'), await g.locator('.mt-hm').isVisible()], [true, false]);
  await vzad(); await g.locator('.mt-vz [data-v=menu]').click(); ok(n + ': v menu, jazda trvá', [await g.evaluate('MYTN.S.run'), await g.locator('.mt-hm').isVisible(), await g.locator('[data-m=back]').isVisible()], [true, true, true]);
  await vzad(); ok(n + ': otázka spomína jazdu', [await ot(), /rozbehnutú jazdu/.test(await g.locator('.mt-vz p').textContent())], ['Ukončiť hru?', true]);
  await g.locator('.mt-vz [data-v=koniec]').click(); await g.waitForURL('**/pred', { timeout: 15000 }).catch(() => 0); ok(n + ': ukončenie vráti na predošlú stránku', new URL(g.url()).pathname, '/pred'); ok(n + ': bez chýb v hre', chyby, []); await g.close();
  if (n === 'pc') { const h = await c.newPage(); await h.evaluate((u) => { location.replace(u); }, A + '/').catch(() => 0); await h.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 }); await h.waitForTimeout(1500); await h.evaluate(() => { window.requestAnimationFrame = () => 0; history.replaceState(null, ''); }); await h.locator('.mt-hm h1').click(); await h.evaluate(() => history.back()); await h.waitForTimeout(400); await h.locator('.mt-vz [data-v=koniec]').click().catch(() => 0); await h.waitForTimeout(1500); ok('bez predošlej stránky: rozlúčka alebo zavretá karta', h.isClosed() || new URL(h.url()).pathname.endsWith('/koniec.html')); if (!h.isClosed()) await h.screenshot({ path: `${kam}/rozlucka.png` }); }
  await c.close();
}));
srv.close(); console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); process.exitCode = zle ? 1 : 0;
