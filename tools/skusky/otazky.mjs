// Otázky testov v prehliadači: každý obrázok sa nakreslí, stratené odovzdanie sa zopakuje a rozrobený test prežije obnovenie stránky. Texty a odpovede kontroluje otazky.php.
// node tools/skusky/otazky.mjs [priečinok na obrázky]   (treba zostavenú hru, php a balík playwright)
import http from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/otazky', stav = `${kam}/stav.json`; await mkdir(kam, { recursive: true }); await rm(stav, { force: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const php = (b) => JSON.parse(spawnSync('php', [`${R}/tools/skusky/vycvik-rest.php`, stav], { input: JSON.stringify(b), encoding: 'utf8' }).stdout);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
let strat = 0, pocet = 0; // strat = koľko odpovedí na odovzdanie sa má cestou stratiť, server ich spracuje
const posl = (o, b, json) => { const r = php(b); if (b.akcia === 'odpovede') { pocet++; if (strat > 0) { strat--; return o.destroy(); } } if (r.chyba) { o.statusCode = 410; return json({ message: r.chyba }); } json(r.r); };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]), json = (x) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(x)); };
  if (u === '/api/vycvik') { let t = ''; for await (const c of q) t += c; return posl(o, JSON.parse(t), json); }
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
const g = await b.newPage(process.env.MOBIL ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.length < 3 && chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 });
const vy = g.locator('.mt-vyc:not(.mt-psy)'), v = (n, i) => vy.locator(`[data-v=${n}]${i ? `[data-i="${i}"]` : ''}`).first();
// každá otázka s obrázkom: model sa naozaj nakreslí a všetky sú na jednom hárku na kontrolu okom
const OT = JSON.parse(spawnSync('php', ['-r', `ob_start(); function mytn_server_ohlas() {} require '${R}/tools/skusky/server-zaklad.php'; $o = array(); foreach ( array( 'r', 'v', 's', 'p' ) as $z ) { foreach ( mytn_vycvik_ucivo( $z ) as $c ) { foreach ( $c['o'] as $q ) { if ( $q[1] ) { $o[] = $q; } } } } ob_end_clean(); echo json_encode( $o );`], { encoding: 'utf8' }).stdout);
await g.evaluate(() => { document.getElementById('mytn-nac').style.display = 'none'; document.querySelector('nav [data-vycvik]').click(); }); await v('znacky').waitFor();
ok('obrázky otázok sú známe', await g.evaluate(() => MYTN.vyc.d.obr.length), new Set(OT.map((q) => q[1])).size);
ok('žiadna otázka nemá prázdny obrázok', await g.evaluate(() => MYTN.vyc.h.tvary.prazdne(MYTN.vyc.d.obr)), []); ok('značka, ktorá v hre nie je, sa spozná', await g.evaluate(() => MYTN.vyc.h.tvary.prazdne(['zm', 'zv', 'nieco'])), ['zm', 'nieco']);
await g.setViewportSize({ width: 1500, height: 1000 }); await g.evaluate((OT) => { const V = MYTN.vyc, e = V.h.esc; V.pis(`<div id="harok" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;font-size:12px">${OT.map((q) => `<div><canvas class="vy-3d" data-tvar="${q[1]}" style="width:150px;height:130px"></canvas><b style="display:block">${e(q[0])}</b><span style="color:#175c2c">${e(q[2])}</span></div>`).join('')}</div>`); }, OT);
await g.waitForFunction(() => [...document.querySelectorAll('#harok canvas')].every((c) => c.width !== 300), null, { timeout: 90000 }); await g.waitForTimeout(500);
ok('každý obrázok je nakreslený', await g.evaluate(() => [...document.querySelectorAll('#harok canvas')].filter((c) => { const D = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < D.length; i += 4) n += D[i] > 20 ? 1 : 0; return n / (D.length / 4) < 0.02; }).map((c) => c.dataset.tvar)), []);
{ const P = await g.evaluate(() => { const h = document.getElementById('harok'); h.style.cssText += ';position:fixed;inset:0;z-index:99;background:#eee9d8;padding:10px;overflow:visible;height:max-content'; document.body.append(h); return h.scrollHeight; }); await g.setViewportSize({ width: 1500, height: P }); await g.screenshot({ path: `${kam}/obrazky.png` }); await g.evaluate(() => document.getElementById('harok').remove()); await g.setViewportSize({ width: 1366, height: 768 }); }
// stratená odpoveď servera a obnovenie stránky počas testu
const zacni = async () => { await g.evaluate(() => MYTN.vyc.prehlad()); await v('test', 'zakony').click(); await vy.locator('.vy-o').waitFor(); return g.evaluate(() => MYTN.vyc.t.otazky.length); }, vyber = async (n, od = 0) => { for (let i = od; i < n; i++) { await v('odp', '0').click(); if (i < n - 1) await v('vpred').click(); } };
let n = await zacni(); await vyber(n); strat = 2; pocet = 0; await v('odovzdaj').dblclick(); await vy.locator('.vy-pec').waitFor({ timeout: 20000 }); ok('dve stratené odpovede, výsledok aj tak príde', pocet, 3);
n = await zacni(); await v('odp', '1').click(); await v('vpred').click(); await v('odp', '2').click(); await g.reload(); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 }); await g.evaluate(() => { document.getElementById('mytn-nac').style.display = 'none'; document.querySelector('nav [data-vycvik]').click(); });
await v('pokracuj').waitFor(); await g.screenshot({ path: `${kam}/rozrobeny.png` }); await v('pokracuj').click(); ok('po obnovení stránky ostali odpovede', await g.evaluate(() => MYTN.vyc.t.o.slice(0, 3)), [1, 2, null]); await vyber(n, 1);
await g.evaluate(() => { MYTN.vyc.t.id = 'stary'; }); await v('odovzdaj').click(); await v('opust').waitFor(); await g.screenshot({ path: `${kam}/zavrety.png` }); ok('zavretý test má vysvetlenie a cestu späť', /už na serveri nie je/.test(await vy.innerText())); await v('opust').click(); await v('nechaj').click(); await v('znacky').waitFor(); ok('späť na výcviku', true);
// kým hráč píše preskúšanie, správca mu vráti preukaz: hra to povie sama aj pri odovzdaní
const x = async (vrat) => { let raz = 0; await g.route('**/*', async (r) => { const b = r.request().postData() || ''; if (!/"kurz":"x"/.test(b)) return r.fallback(); const a = JSON.parse(b).akcia; if (a === 'odpovede') { raz = 1; return r.fulfill({ status: 410, contentType: 'application/json', body: '{"message":"Preskúšanie už nepotrebuješ, tento test netreba odovzdať."}' }); } return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ kurz: 'x', presk: { treba: !(vrat() || raz), od: 0, do: 0 } }) }); });
  await g.evaluate(() => { const V = MYTN.vyc; V.kz = 'x'; V.d = { kurz: 'x', kap: [] }; V.t = { id: 'x1', k: 'pis', otazky: [{ q: 'Skúšobná otázka', m: ['a', 'b', 'c', 'd'] }], i: 0, o: [0], p: [], kon: Date.now() + 9e5 }; V.str = 'test'; V.otazka(); }); };
await x(() => false); await v('odovzdaj').click(); await vy.locator('text=Preukaz máš späť').waitFor(); await g.screenshot({ path: `${kam}/netreba.png` }); ok('pri odovzdaní hra povie, že preukaz je späť', true);
await g.unroute('**/*'); await g.clock.install(); await x(() => true); await g.clock.runFor(31000); await vy.locator('text=Preukaz máš späť').waitFor(); ok('hra to povie sama do pol minúty', true);
ok('bez chýb', chyby, []); console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
