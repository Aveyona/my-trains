// Zastaví hráč pred červenou a pohne sa, keď sa uvoľní? Vlak ide sám rovno zo stanice, medzi vlakmi z poriadku; vypíše návesti, státia a prejdené Stoj (presiel má byť 0).
// CHROME=… node tools/skusky/stoj.mjs "Ružomberok" 08:58:00 [minúty v hre]   (skončí najneskôr do 60 s jazdy)
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [, , ST = 'Ružomberok', CAS = '08:58:00', MIN = '3'] = process.argv;
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', napatie: '/assets/napatie.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 900, height: 620 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500))); g.on('console', (m) => m.text().startsWith('> ') && console.log(m.text()));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
await g.evaluate((f) => { window.FOTO = f; }, process.env.FOTO === '1'); const vys = await g.evaluate(async ([ST, CAS, MIN]) => {
  const M = MYTN, { S, ai, net, vlak: V, navest, world } = M, G = M.graf, si = net.stations.findIndex((s) => s.name === ST); window.requestAnimationFrame = () => 0; M.stop = true; document.hasFocus = () => false;
  let cas = Date.parse('2026-12-29T' + CAS + '+01:00'), pn = performance.now(); const cas0 = performance.now.bind(performance); let ms = 0, msM = 0; Date.now = () => cas; performance.now = () => pn; ai.zrazka = () => {}; ai.nehoda = () => {}; await M.goTo(si, true); await net.load(M.center.x, M.center.z, 13000, () => 0); G.zmena = true; ai.reset(); ai.pos = ai.tV = ai.tN = 0; ai.max = 8; S.run = false; M.info();
  S.run = true; S.v = 0; let v = 0, km = 0, voz = [], R = [], pn0 = null, stoji = 0, presiel = 0, minD = 1e9;
  const zac = cas0(); let i = 0; for (; i < MIN * 600 && cas0() - zac < 60000; i++) { cas += 100; pn += 100; const n = navest.najblizsie, p = ai.pred;
    if (pn0 && pn0.stav === 'stoj' && pn0.d < 8 && v > 0.1 && (!n || n.n !== pn0.n)) { presiel++; R.push('PRESIEL ' + pn0.n.ref); }
    pn0 = n ? { stav: n.stav, d: n.d, n: n.n || {} } : null; let c = 80 / 3.6; if (n && n.stav === 'stoj' && n.d < v * v / 1.2 + 40) c = 0; if (p && p.d < v * v / 1.2 + 40) c = 0; v += Math.max(-0.08, Math.min(0.1, c - v)); if (v < 0.03 && !c) { v = 0; if (stoji++ === 0) R.push('stojí ' + (n ? (n.n && n.n.ref) + ' ' + n.stav + ' ' + Math.round(n.d) + ' m' : '') + (p ? ' za ' + p.cislo + ' ' + Math.round(p.d) + ' m' : '')); } else if (v) { if (stoji) R.push('pohol sa po ' + Math.round(stoji / 10) + ' s'); stoji = 0; }
    S.v = v; if (v) V.move(v * 0.1, () => {}); km += v * 0.1; if (v || i < 2) { M.online.h.locs(); M.pose(); } if (i % 5 === 0) M.info(); ai.update(0.1, G, new Set(), []); navest.update(pn, M.I.path, (ai.prek || []).concat(ai.O || []), false, 0, M.cam.position);
    if (n && i % 100 === 0) { const t = (n.n && n.n.ref) + ':' + n.stav; if (R[R.length - 1] !== t) R.push(t); } if (i % 600 === 0) net.load(M.center.x, M.center.z, 9000, () => 0).catch(() => {}); if (i % 50 === 0) await new Promise((r) => setTimeout(r)); }
  return { kroky: i, m: Math.round(km), presiel, R, O: [] };
}, [ST, CAS, +MIN]).catch((e) => { chyby.push(String(e.stack || e).slice(0, 900)); return null; });
const V = (process.env.VYSTUP || '/tmp/skusky') + '/'; await mkdir(V, { recursive: true }); if (vys) { for (const [n, d] of vys.O) await writeFile(V + 'hra-' + n + '.jpg', Buffer.from(d.split(',')[1], 'base64')); delete vys.O; console.log(JSON.stringify(vys)); }
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (!vys || chyby.length) process.exitCode = 1;
