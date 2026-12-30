// Koniec vlaku v jazde: červené svieti len na poslednom vozni, aj po zmene smeru, odpojení, pripojení a pri cudzom vlaku; nočné snímky zblízka, z diaľky a v daždi.
// node tools/skusky/koniec-vlaku.mjs [začiatok názvu obrázkov] [rušeň]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču; DPR=2 ostrejšie obrázky; FOTO=0 len skúšky, FOTO=osobny,dazd len tieto obrázky)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [kam = '/tmp/koniec', id = '163'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: +(process.env.DPR || 1) }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
await g.evaluate((id) => { const M = MYTN; M.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.evaluate(() => document.querySelector('[data-m=go]').click());
let zle = 0; const ok = (n, v, c) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'dobre ' : 'CHYBA ', n, JSON.stringify(v)); };
await g.evaluate(async () => {
  const M = MYTN, S = M.S; M.start.preskoc(); S.light = 1; S.brake = 10; S.v = 0; M.setHour(1);
  window.SVIETI = (V) => V.voz.map((v) => (v.konc && v.konc.parent ? 1 : 0) + (v.zad && v.zad.visible ? 1 : 0) + (v.lampy && v.lampy.red && v.lampy.red.visible ? 1 : 0)).join('');
  window.POSTAV = async (ids) => { M.vlak.set(ids, M.spec()); M.vlak.ids = null; const t = performance.now(); while (performance.now() - t < 20000) { M.step(0.05); await new Promise((r) => setTimeout(r, 10)); if (performance.now() - t > 3000 && !M.land.miss) break; } M.draw(); };
  await POSTAV(['BMP', 'EAS', 'ZAE', 'FAL']);
});
if (!process.env.FOTO || process.env.FOTO === '0') {
const sv = () => g.evaluate(() => { MYTN.step(0.01); MYTN.draw(); return SVIETI(MYTN.vlak); });
ok('vlak so 4 vozňami', await sv(), '0001');
await g.evaluate(() => { MYTN.vlak.obeh(); }); ok('po obehnutí rušňa', await sv(), '0001'); ok('posledný je teraz osobný', await g.evaluate(() => MYTN.vlak.voz[3].t.m.id), 'BMP');
const odp = await g.evaluate(() => { const M = MYTN; M.S.v = 0; M.spr.odpoj(2); return [...M.spr.M.values()].map(SVIETI); }); ok('odpojené vozne', odp, ['01']); ok('pri rušni ostali dva', await sv(), '01');
await g.evaluate(() => { const M = MYTN, o = [...M.spr.M.values()][0]; M.spr.pridaj({ o, m: 0, k: 'c' }); }); ok('po pripojení', await sv(), '0001');
ok('cudzí vlak', await g.evaluate(() => { const M = MYTN, V = new M.Vlak(M.scene, M.net); V.spolu = true; V.set(['SGS', 'BMP', 'ZAS'], M.spec()); const r = SVIETI(V); V.set([], M.spec()); return r; }), '001');
const cerv = () => g.evaluate(() => { const M = MYTN; M.step(0.01); M.draw(); return M.loco.lamps.map((l) => (l.red.visible && !(l.red.isMesh && l.red.geometry.drawRange.count === 0) ? 1 : 0)).join(''); });
ok('rušeň s vozňami červené nemá', await cerv(), '00');
await g.evaluate(() => { MYTN.vlak.set([], MYTN.spec()); MYTN.vlak.ids = null; }); ok('sám rušeň má červené vzadu', await cerv(), '01'); await g.evaluate(() => { MYTN.S.flip = -1; }); ok('po zmene smeru na druhom konci', await cerv(), '10'); await g.evaluate(() => { MYTN.S.flip = 1; });
} /* skúšky */
const F = process.env.FOTO; if (F !== '0') for (const [n, v, op, oy, dist, dazd] of [['osobny', ['BMP', 'BMP'], 0.1, 0.5, 11], ['nakladny', ['EAS', 'EAS'], 0.1, 0.5, 11], ['cisterna', ['ZAE', 'ZAE'], 0.1, 0.5, 11], ['zdialky', ['EAS', 'EAS'], 0.015, 0.012, 300], ['dazd', ['BMP', 'BMP'], 0.04, 0.05, 60, 1]]) {
  if (F && !F.split(',').includes(n)) continue;
  const i = await g.evaluate(async ([v, op, oy, dist, dazd]) => { const M = MYTN, T = M.stierace.T; await POSTAV(v); if (dazd && M.pocasie.a) M.pocasie.a.dazd = 1; M.S.view = 1; const r = M.renderer.render, V = M.vlak.voz.at(-1), P = new T.Vector3(), Q = new T.Vector3(); M.renderer.render = function (s, c) { if (s === M.scene && c === M.cam) { V.G.updateWorldMatrix(true, false); P.set(Math.sin(oy) * dist, 1.6 + Math.sin(op) * dist, V.z.len / 2 + Math.cos(oy) * dist).applyMatrix4(V.G.matrixWorld); Q.set(0, 1.7, V.z.len / 2 - 1).applyMatrix4(V.G.matrixWorld); c.position.copy(P); c.lookAt(Q); c.updateMatrixWorld(); } return r.call(this, s, c); };
    let nic = 0; const t = performance.now(); for (let i = 0; performance.now() - t < 60000; i++) { M.step(0.001); M.draw(); await new Promise((r) => setTimeout(r, 60)); nic = M.renderer.poslCaka ? 0 : nic + 1; if (nic > 7) break; } M.draw(); const d = document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.93).split(',')[1]; M.renderer.render = r; return d; }, [v, op, oy, dist, dazd]);
  await writeFile(`${kam}-${n}.jpg`, Buffer.from(i, 'base64'));
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
