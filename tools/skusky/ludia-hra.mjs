// Ľudia v hre na každom stupni kvality: obrázok, počet kreslení a trojuholníkov celého záberu a samotných ľudí, chyby shaderov. Treba zostavenú hru a balík playwright.
// node tools/skusky/ludia-hra.mjs /tmp/obr "Kraľovany"   HRA=cesta = iná kópia hry na porovnanie
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.HRA || path.join(import.meta.dirname, '../..')), [kam = '/tmp/ludia-hra', m = 'Kraľovany'] = process.argv.slice(2); await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', garaz: { vozidla: [], supravy: [], ceny: null }, profil: { uroven: 1, xp: 0, peniaze: 100000, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><html lang=sk><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const px = process.env.HTTPS_PROXY, b = await chromium.launch({ proxy: px ? { server: px, bypass: '127.0.0.1' } : undefined, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
const g = await b.newPage({ viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 });

await g.evaluate(() => { const c = console.error; window.SH = []; console.error = (...a) => { window.SH.push(a.map(String).join(' ').slice(0, 600)); c(...a); }; });
await g.evaluate((m) => { const i = MYTN.net.stations.findIndex((q) => q.name === m); MYTN.S.ready = false; MYTN.sel.st = i; MYTN.goTo(i, true); }, m); await g.waitForFunction('MYTN.S.ready', null, { timeout: 90000, polling: 200 }); await g.evaluate(() => MYTN.go()); await g.waitForFunction('MYTN.S.run', null, { timeout: 30000 }); await g.keyboard.press('Escape');
await g.evaluate(() => { MYTN.S.hour = 11; for (let i = 0; i < 40; i++) MYTN.step(0.1); }); await g.waitForTimeout(8000);
for (const k of ['low', 'mid', 'full', 'ultra']) {
  const v = await g.evaluate(async (k) => {
    const M = MYTN, C = M.cestujuci, r = M.renderer, c = M.cam, s = M.net.stations[M.sel.st]; { const b = document.querySelector(`[data-m="q"] [data-v="${k}"]`); b.click(); } M.S.hour = 11; for (let i = 0; i < 3; i++) M.step(0.05); await new Promise((q) => setTimeout(q, 2500));
    const p = M.world.platforms.filter((q) => q.st === M.sel.st).sort((a, b) => b.rows.length - a.rows.length)[0], L = C.os(p).L, L0 = C.L; C.L = []; for (let i = 0; i < 24; i++) { const q = C.novy(p, L / 2 - 8 + (i % 12) * 1.1, i < 12 ? -0.4 : 0.5, 'stoji', 7919 * (i + 3)); q.a = Math.PI / 2 + (i % 5 - 2) * 0.35; q.w = 0; }
    const a = C.miesto(p, L / 2 - 13, 0, {}), z = C.miesto(p, L / 2, 0, {}); C.L.forEach((q) => { q.a = Math.atan2(-(a.x - q.x), -(a.z - q.z)) + (q.a - Math.PI / 2); }); c.position.set(a.x, a.y + 1.75, a.z); c.lookAt(z.x, z.y + 1.2, z.z); c.updateMatrixWorld(); C.oko = c.position; C.kresli(c.position); r.info.autoReset = false; for (let i = 0; i < 3; i++) { r.info.reset(); r.render(M.scene, c); }
    const mer = () => { r.info.reset(); r.shadowMap.needsUpdate = true; r.render(M.scene, c); return [r.info.render.calls, r.info.render.triangles]; }, A = mer(); C.S.forEach((q) => { q.o.visible = false; }); const B = mer(); C.S.forEach((q) => { q.o.visible = q.n > 0; }); mer();
    const o = { spolu: A, lenLudia: [A[0] - B[0], A[1] - B[1]], zblizka: C.S[0].n, dalej: C.S[1].n, u: r.domElement.toDataURL('image/jpeg', 0.92) }; r.info.autoReset = true; C.L = L0; return o; }, k).catch((e) => ({ chyba: String(e).slice(0, 400) }));
  if (v.u) { await (await import('node:fs/promises')).writeFile(`${kam}/${k}.jpg`, Buffer.from(v.u.split(',')[1], 'base64')); delete v.u; } console.log(k, JSON.stringify(v)); }
const sh = await g.evaluate('[...new Set(SH)]'); console.log(sh.length ? 'KARTA ' + sh.join('\n') : 'shadery bez chýb', chyby.length ? 'CHYBY ' + chyby.join(' ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = sh.length || chyby.length ? 1 : 0;
