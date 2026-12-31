// Obchádzajú sa ľudia navzájom? 1. pokus na voľnej ploche: oproti sebe, dobiehanie, cez stojaceho, cez hráča, cez dav, popri koľaji. 2. skutočná stanica: koľko sekúnd sú dvaja ľudia v sebe bez vyhýbania a s ním, či nikto nevybočil do koľají, a koľko to stojí času.
// NODE_PATH=$(npm root -g) CHROME=/opt/pw-browsers/chromium node tools/skusky/obchadzanie.mjs ["Púchov"]   POKUS=1 = len prvá časť (bez prehliadača)
import path from 'node:path';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Vyhybanie, somTu } from '../../src/vyhybanie.js';
let zle = 0; const over = (n, ok, d = '') => { console.log(ok ? 'ok  ' : 'ZLE ', n, d); if (!ok) zle++; };
{
  const pokus = (L, { kolaj, H, telo, s = 12 } = {}) => { // každý ide rovno svojou cestou; vráti najmenšiu vzdialenosť, najväčšie vybočenie a najmenšiu vzdialenosť od koľaje
    const V = new Vyhybanie({ net: { near: (x, z, r) => (kolaj === undefined ? r : Math.min(r, Math.abs(z - kolaj))) }, land: () => null, naPerone: () => null }), P = L.map(([x, z, vx = 0, vz = 0], i) => ({ x, z, y: 0, a: 0, h: i * 7 + 1, vx, vz, px: x, pz: z })); let m = 9, v = 0, k = 9, konc = 0;
    for (let t = 0; t < s; t += 1 / 30) { V.spat(P); for (const q of P) { q.x += q.vx / 30; q.z += q.vz / 30; q.px += q.vx / 30; q.pz += q.vz / 30; } if (telo) somTu(...telo); V.krok([P], { x: 0, z: 0 }, 60, H || null, 1 / 30); P.forEach((q, i) => { v = Math.max(v, Math.hypot(q.x - q.px, q.z - q.pz)); if (kolaj !== undefined) k = Math.min(k, Math.abs(q.z - kolaj)); for (const n of P.slice(i + 1)) m = Math.min(m, Math.hypot(n.x - q.x, n.z - q.z)); const T = H || (telo && { x: telo[0], z: telo[2] }); if (T) m = Math.min(m, Math.hypot(T.x - q.x, T.z - q.z)); }); }
    V.spat(P); for (const q of P) konc = Math.max(konc, Math.hypot(q.x - q.px, q.z - q.pz)); return { m: +m.toFixed(2), v: +v.toFixed(2), k: +k.toFixed(2), konc: +konc.toFixed(4) };
  };
  const T = (n, L, o, min) => { const r = pokus(L, o); over(n, r.m >= min && r.v <= 0.71 && r.konc < 1e-6 && (o?.kolaj === undefined || r.k >= (o.min || 2.2)), JSON.stringify(r)); };
  T('dvaja oproti sebe', [[-6, 0, 1.2], [6, 0, -1.2]], {}, 0.5); T('rýchlejší dobehne pomalšieho', [[-5, 0, 1.6], [-2, 0, 0.9]], {}, 0.45); T('cez stojaceho', [[-6, 0, 1.2], [0, 0.05]], {}, 0.5); T('krížom', [[-5, 0, 1.2], [0, -5, 0, 1.2]], {}, 0.4);
  T('cez hráča', [[-6, 0, 1.2]], { H: { x: 0, y: 0, z: 0 } }, 0.5); T('cez pomocníka', [[-6, 0.1, 1.2]], { telo: [0, 0, 0] }, 0.5); T('dvaja stoja na jednom mieste', [[0, 0], [0.1, 0]], { s: 3 }, 0); T('popri koľaji neuhne do nej', [[-6, 0, 1.2], [6, 0, -1.2]], { kolaj: 2.4, min: 2.3 }, 0.4);
  T('cez päť stojacich', [[-7, 0, 1.2], [-2, 0.2], [0, -0.3], [1.5, 0.3], [3, 0], [4.5, -0.2]], { s: 14 }, 0.3);
}
if (process.env.POKUS) { console.log(zle ? 'ZLE' : 'v poriadku'); process.exit(zle ? 1 : 0); }
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), ST = process.argv.slice(2); if (!ST.length) ST.push('Púchov');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', garaz: { vozidla: [], supravy: [], ceny: null }, profil: { uroven: 1, xp: 0, peniaze: 100000, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><html lang=sk><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [], g = await b.newPage({ viewport: { width: 960, height: 540 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000 });
for (const m of ST) {
  await g.evaluate((m) => { const i = MYTN.net.stations.findIndex((q) => q.name === m); MYTN.S.ready = false; MYTN.sel.st = i; MYTN.goTo(i, true); }, m); await g.waitForFunction('MYTN.S.ready', null, { timeout: 90000 });
  const v = await g.evaluate(async (N) => {
    const M = MYTN, C = M.cestujuci, V = C.vyh, cak = (t) => new Promise((r) => setTimeout(r, t)), krok = V.krok.bind(V); if (!M.S.run) M.go(); window.requestAnimationFrame = () => 0; const o = {}; await cak(8000); let ms = 0, kr = 0;
    for (let i = 0; i < 400; i++) { M.S.hour = 11; M.sky.hour = 11; M.step(0.1); if (i % 20 === 0) await cak(20); } { /* pozorovateľ stojí tam, kde je najviac ľudí */ const D = C.L.filter((q) => q.x !== undefined).map((q) => [q, C.L.filter((n) => Math.hypot(n.x - q.x, n.z - q.z) < 30).length]).sort((x, y) => y[1] - x[1])[0]; if (D) { const q = D[0]; C.oko = { x: q.x, z: q.z }; } }
    // prekrytie sa ráta naraz z tej istej chvíle: s vybočením (kde ľudí vidno) a bez neho (kde by boli)
    const r = { sekundy: N, ludi: 0, bez: 0, s: 0, kolaj: 0, naj: 0 }, chod = (q) => Math.hypot(q.sx1 || 0, q.sz1 || 0) > 0.3; let bol = new Set();
    V.krok = (...a) => { const t = performance.now(); krok(...a); ms += performance.now() - t; kr++; };
    for (let t = 0; t < N; t += 0.05) { M.S.hour = 11; M.sky.hour = 11; C.update(M.center, C.T, 0.05, 11); if (Math.round(t * 20) % 40 === 0) await cak(1); const L = C.L.concat(C.chodci.L).filter((q) => q.cx !== undefined && !q.skry && !['dnu', 'vystup', 'rad'].includes(q.stav)); r.ludi = Math.max(r.ludi, L.length);
      for (let i = 0; i < L.length; i++) { const q = L[i]; r.naj = Math.max(r.naj, Math.hypot(q.ux || 0, q.uz || 0)); if (q.ux || q.uz) { const a = M.net.near(q.cx, q.cz, 4), k = M.net.near(q.x, q.z, 4); if (q.p && !q.pm && C.naPerone(q.p, q.cx, q.cz, 0) ? !C.naPerone(q.p, q.x, q.z, -0.25) : k < 2.2 && k < a - 0.12) r.kolaj++; } for (let j = i + 1; j < L.length; j++) { const n = L[j]; if (!chod(q) && !chod(n)) continue; if (Math.abs(q.y - n.y) > 1) continue; if (Math.hypot(q.cx - n.cx, q.cz - n.cz) < 0.35) r.bez += 0.05; if (Math.hypot(q.x - n.x, q.z - n.z) < 0.35) { r.s += 0.05; const w = (e) => `${e.stav || 'chodec'}/${e.typ || 0}/${e.sk || ''}${e.p ? ' š' + C.os(e.p).W.toFixed(1) : ''} ${chod(e) ? 'ide' : 'stojí'} vyb ${Math.hypot(e.ux || 0, e.uz || 0) > 0.1 ? 1 : 0}`, k = [w(q), w(n)].sort().join(' + '); (r.kto ||= {})[k] = +((r.kto[k] || 0) + 0.05).toFixed(2); } } } }
    r.vStanici = [C.L.length, C.chodci.L.length, Math.round(Math.min(999, ...C.L.map((q) => Math.hypot(q.x - (C.oko || M.center).x, q.z - (C.oko || M.center).z))))]; if (r.kto) r.kto = Object.fromEntries(Object.entries(r.kto).sort((x, y) => y[1] - x[1]).slice(0, 6)); r.ms = +(ms / kr).toFixed(3); r.bez = +r.bez.toFixed(1); r.s = +r.s.toFixed(1); r.naj = +r.naj.toFixed(2); return r;
  }, +(process.env.S || 240));
  over(m, v.ludi > 5 && v.s <= v.bez * 0.35 + 0.5 && v.kolaj === 0 && v.naj <= 0.71, JSON.stringify(v));
}
over('bez chýb v hre', !chyby.length, chyby.slice(0, 2).join(' | ')); console.log(zle ? 'ZLE' : 'v poriadku'); await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
