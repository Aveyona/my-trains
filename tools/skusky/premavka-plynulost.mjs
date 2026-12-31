// Plynulosť áut pri trati: bočné zrýchlenie v zákrutách, trhnutie do strany, prudké brzdenie a autá v sebe. Hodnoty sú na 1 000 meraní do 300 m od hráča.
// node tools/skusky/premavka-plynulost.mjs [minút 3] [stanica Ružomberok]   (treba zostavenú hru, asi minúta; KOREN = iná kópia hry na porovnanie)
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.KOREN || path.resolve(import.meta.dirname, '../..')), kam = '', TEL = !!process.env.TELEFON; if (kam) await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }), g = await b.newPage({ viewport: { width: 1100, height: 620 }, hasTouch: TEL, isMobile: TEL }), chyby = []; g.setDefaultTimeout(240000); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 700)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate', null, { timeout: 180000 });
const [, , MIN = '3', ST = 'Ružomberok'] = process.argv;
const r = await g.evaluate(async ([st, MIN]) => {
  const M = MYTN, { S, net } = M, cak = (ms) => new Promise((q) => setTimeout(q, ms)); window.requestAnimationFrame = () => 0; M.stop = true; const W = { d: +new Date('2026-12-30T14:00:00Z'), t: performance.now(), n: 0 }; Date.now = () => W.d; performance.now = () => W.t;
  const i = net.stations.findIndex((s) => s.name === st); if (i < 0) return { chyba: 'stanica sa nenašla' }; await M.goTo(i, true); S.run = true; S.havaria = null; M.setHour(15); const C = M.zrazkyV.h.cars, P = new Map(), o = { n: 0, bocne: 0, trhnutie: 0, brzdenie: 0, vSebe: 0, stoji: 0, aut: 0, maxBocne: 0, kmh: 0 };
  const krok = async (dt) => { W.d += dt * 1000; W.t += dt * 1000; S.v = 0; M.step(dt); if (++W.n % 20 === 0) await cak(2); }; for (let k = 0; k < 400; k++) await krok(0.1);
  const dt = 0.05; for (let k = 0; k < MIN * 60 / dt; k++) { await krok(dt); const L = C.cars.filter((c) => c.x !== undefined && c.a !== null && !c.zr && !c.stuck && Math.hypot(c.x - C.C[0][0], c.z - C.C[0][1]) < 300); o.aut = Math.max(o.aut, L.length);
    for (const c of L) { const q = P.get(c), n = { x: c.x, z: c.z, v: c.v, a: c.a, k }; P.set(c, n); if (!q || q.k !== k - 1) continue; const vx = (c.x - q.x) / dt, vz = (c.z - q.z) / dt, s = -Math.sin(c.a), e = -Math.cos(c.a), bok = Math.abs(-vx * e + vz * s), u = Math.abs(Math.atan2(Math.sin(c.a - q.a), Math.cos(c.a - q.a))) / dt * c.v; o.n++; o.kmh += c.v * 3.6; if (u > 4) o.bocne++; o.maxBocne = Math.max(o.maxBocne, u); if (bok > 1.5) o.trhnutie++; if ((q.v - c.v) / dt > 5) o.brzdenie++; if (c.v < 0.3) o.stoji++; }
    if (k % 10 === 0) for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) if (Math.hypot(L[a].x - L[b].x, L[a].z - L[b].z) < 1.7 && Math.abs(L[a].y - L[b].y) < 2) o.vSebe += 10; }
  for (const k of ['bocne', 'trhnutie', 'brzdenie', 'vSebe', 'stoji']) o[k] = +(o[k] / o.n * 1000).toFixed(2); o.kmh = Math.round(o.kmh / o.n); o.maxBocne = +o.maxBocne.toFixed(1); return o;
}, [ST, +MIN]);
console.log(ST, JSON.stringify(r)); console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length || r.chyba ? 1 : 0;
