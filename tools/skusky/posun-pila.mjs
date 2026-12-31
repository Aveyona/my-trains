// Ranný posun na píle v Liptovskom Hrádku (src/posun-misie.js): rušeň ide podľa pokynov hry, pripojí a odstaví vozne, na konci musí prísť odmena.
// node tools/skusky/posun-pila.mjs [priečinok na obrázky]   (treba zostavenú hru a playwright, asi dve minúty)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || ''; if (kam) mkdirSync(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/x', profil: { uroven: 5, xp: 3000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  if (u.startsWith('/api/')) { o.setHeader('Content-Type', 'application/json'); return o.end('{}'); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
const zac = await g.evaluate(async () => { window.requestAnimationFrame = () => 0; const M = MYTN, O = M.online; O.sync = async () => {}; window.volania = []; O.api = async (q) => { volania.push(q); return q.akcia === 'posunzac' ? { id: 7, peniaze: 2500, xp: 250 } : q.akcia === 'posunhotovo' ? { peniaze: 2500, xp: 250, noveOdznaky: [], profil: { uroven: 5 } } : {}; }; await O.vstup(O.h.karta()); await O.posunMisia('hpil3'); for (let i = 0; i < 100 && !M.posunU.u; i++) await new Promise((r) => setTimeout(r, 100)); if (M.start && M.start.preskoc) M.start.preskoc(); const h = document.querySelector('.mt-help'); if (h) h.hidden = true; return { u: !!M.posunU.u, toast: (document.querySelector('.mt-toast') || {}).innerText, rus: O.h.rusen() }; });
console.log(JSON.stringify(zac)); const T0 = Date.now(); let v = {}, posl = '';
while (zac.u && Date.now() - T0 < 280000) {
  v = await g.evaluate(() => { const M = MYTN, U = M.posunU, S = M.S; for (let n = 0; n < 200; n++) {
    const u = U.u; if (!u || u.hotovo) break; const t = (document.querySelector('.mt-pos .teraz') || {}).innerText || '', k = u.kroky[u.i];
    if (/^Pripoj vozne/.test(t)) { S.v = 0; M.spr.prepni(); } else if (/^Odpoj vozne/.test(t) && M.vlak.voz.length) { S.v = 0; M.spr.odpoj(M.vlak.voz.length - k.n); }
    let c = 0; const r = U.r; if (r && !/^(Stoj|Odpoj|Pripoj|Zastav)/.test(t)) { const voz = k.vezmi !== undefined && !r.obrat, D = r.d; c = r.sg * (voz ? (D > 25 ? Math.min(6, D / 6) : 1.1) : Math.min(6, Math.max(0.4, D / 4))); if (!voz && D < 0.3) c = 0; }
    S.rev = c < 0 ? -1 : c > 0 ? 1 : S.rev; S.v = c; S.brake = 0; S.emerg = false; M.step(0.05); if (n % 16 === 15) U.t = 0; }
    const u = U.u, w = document.querySelector('.mt-pos'); return { i: u && u.i, hot: u && u.hotovo, cas: u && Math.round(u.cas || u.t), narazy: u && u.narazy, r: U.r && [U.r.sg, Math.round(U.r.d), Math.round(U.r.spolu), U.r.obrat, U.r.sw.length], e: M.vlak.P.map((p) => p.e), t: w && w.innerText.replace(/\n+/g, ' | ') }; });
  const z = v.i + (v.t || '').replace(/\d+/g, '#'); if (z !== posl) { posl = z; console.log(v.i, v.cas + ' s', process.env.UKAZ ? JSON.stringify([v.r, v.e]) : '', v.t); } if (kam && !globalThis['s' + v.i]) { globalThis['s' + v.i] = 1; await g.evaluate(() => { const n = document.getElementById('mytn-nac'); if (n) n.style.display = 'none'; MYTN.draw(); }); await g.screenshot({ path: `${kam}/posun-${v.i}.png` }); }
  if (v.hot || v.i === undefined) break; await g.waitForTimeout(5);
}
await g.waitForFunction(() => /Odmena/.test(document.querySelector('.mt-pos').innerText), null, { timeout: 8000 }).catch(() => 0); const kon = await g.evaluate(() => ({ t: document.querySelector('.mt-pos').innerText, volania }));
const ok = !!v.hot && !chyby.length && /Stihol/.test(kon.t) && /2\s?500/.test(kon.t) && kon.volania.some((q) => q.akcia === 'posunzac' && q.misia === 'hpil3'); console.log(kon.t.replace(/\n+/g, ' | ')); console.log(ok ? 'v poriadku' : 'ZLE ' + chyby.join('\n')); await b.close(); srv.close(); process.exitCode = ok ? 0 : 1;
