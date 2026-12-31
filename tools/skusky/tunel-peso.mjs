// Chôdza pešo celým tunelom popri koľaji: postava sa neprepadne, nevyskočí na kopec, nezasekne sa a po ceste je dosť tma.
// HRA=/tmp/nova node tools/skusky/tunel-peso.mjs [stanica Ráztočno] [bok v metroch 2.0]   (treba zostavenú hru, asi dve minúty; VYSTUP = obrázky)
import http from 'node:http';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(process.env.HRA || path.resolve(import.meta.dirname, '../..')), V = process.env.VYSTUP || '/tmp/tunel-peso', [, , st = 'Ráztočno', BOK = '2.0'] = process.argv; mkdirSync(V, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/f', profil: { uroven: 9, xp: 6000, peniaze: 100, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  if (u.startsWith('/api/')) { o.setHeader('Content-Type', 'application/json'); return o.end('{"od":1,"vez":[],"hraci":[],"spravy":[],"zasahy":[],"havarie":[],"ok":true}'); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const d = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.wasm': 'application/wasm' }[path.extname(f)] || 'application/octet-stream'); o.end(d); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 900, height: 500 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 180000 });
const T = await g.evaluate(async (st) => { window.requestAnimationFrame = () => 0; const M = MYTN; document.querySelector('.mt-menu').hidden = true; const i = M.net.stations.findIndex((s) => s.name === st); await M.goTo(i, true); await M.cestStart(i, 0); for (let k = 0; k < 10; k++) M.step(0.05); const p = M.peso; let n = null;
  for (const E of M.net.list) for (const t of E.tu) { const L = t[1] - t[0]; if (L < 150) continue; for (const [s, d] of [[t[0], 1], [t[1], -1]]) { const q = M.net.at(E.i, s, {}), l = Math.hypot(q.x - p.x, q.z - p.z); if (!n || l < n.l) n = { l, e: E.i, s, d, L }; } } window.TU = n; return n; }, st); console.log(st, JSON.stringify(T));
const v = T && await g.evaluate(async ([T, BOK]) => {
  const M = MYTN, { net, peso: p, S } = M, bod = (r) => { let P = null; for (const q of CE) if (r >= q.d0 && r <= q.d0 + q.len) { P = q; break; } P = P || CE[CE.length - 1]; const s = P.from + P.sign * (r - P.d0), a = net.at(P.e, s, {}); return { x: a.x, z: a.z, y: net.y(P.e, s), e: P.e, s }; }, E = net.edges[T.e];
  const pred = Math.min(60, (T.d > 0 ? T.s : E.len - T.s) - 1); const CE = net.ahead({ e: T.e, s: T.s - T.d * pred, d: T.d }, 1, T.L + pred + 400), smer = (r) => { const a = bod(r), c = bod(r + 3), l = Math.hypot(c.x - a.x, c.z - a.z) || 1; return { a, x: (c.x - a.x) / l, z: (c.z - a.z) / l }; };
  window.smer = smer; const z = smer(0); p.x = z.a.x - z.z * BOK; p.z = z.a.z + z.x * BOK; p.y = z.a.y + 0.2; for (let i = 0; i < 40; i++) { M.step(0.05); if (i % 5 === 0) await new Promise((r) => setTimeout(r, 60)); } p.y = z.a.y + 0.2;
  let r = 0, naj = 0, stoji = 0, zas = [], vy = [1e9, -1e9], sk = 0, y0 = p.y, dnu = 0, vD = []; const kon = pred + T.L + 40; window.STAV = () => ({ r, x: p.x, y: p.y, z: p.z });
  const t0 = Date.now(); window.foto = []; for (let i = 0; i < 40000 && r < kon; i++) {
    const c = smer(r + 4), cx = c.a.x - c.z * BOK, cz = c.a.z + c.x * BOK, dx = cx - p.x, dz = cz - p.z, l = Math.hypot(dx, dz) || 1; M.look.yaw = Math.atan2(-dx, -dz); const px = p.x, pz = p.z; p.krok(0.05, 1, 0, true, 0); if (i === 5) { const u = (p.x - px) * dx + (p.z - pz) * dz; window.UHOL = u; }
    if (i % 8 === 0) { S.v = 0; M.step(0.05); await new Promise((q) => setTimeout(q, 1)); } while (r < kon) { const a = smer(r + 0.5); if ((p.x - a.a.x) * a.x + (p.z - a.a.z) * a.z < 0) break; r += 0.5; }
    const h = p.y - smer(r).a.y; vy = [Math.min(vy[0], h), Math.max(vy[1], h)]; sk = Math.max(sk, Math.abs(p.y - y0)); y0 = p.y; if (r > naj) { naj = r; stoji = 0; } else if (++stoji > 200) { zas.push({ r: Math.round(r - pred), h: +h.toFixed(2), bok: +net.near(p.x, p.z, 9).toFixed(2) }); r += 6; const q = smer(r); p.x = q.a.x - q.z * BOK; p.z = q.a.z + q.x * BOK; p.y = q.a.y + 0.2; naj = r; stoji = 0; if (zas.length > 6) break; }
    if (Date.now() - t0 > 240000) { zas.push('čas'); break; } if (r > pred + T.L / 2 && !dnu) { dnu = 1; for (let k = 0; k < 20; k++) { M.step(0.03); M.draw(); await new Promise((q) => setTimeout(q, 60)); } window.STRED = 1; }
  }
  return { prejdene: Math.round(r - pred), dlzka: Math.round(T.L), vyska: vy.map((q) => +q.toFixed(2)), skokY: +sk.toFixed(2), zasekol: zas, sem: window.UHOL };
}, [T, +BOK]);
const ok = v && v.prejdene >= v.dlzka && !v.zasekol.length && v.vyska[0] > -1 && v.vyska[1] < 1.5; console.log(ok ? 'ok  ' : 'ZLE ', JSON.stringify(v)); console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 2).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = ok && !chyby.length ? 0 : 1;
