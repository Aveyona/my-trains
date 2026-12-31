// Spoločný základ skúšok Mapy: napodobený server, hra v čase CAS s hráčmi, výpravcami a meškaniami. Používa mapa-hracov.mjs a mapa-mobil.mjs.
import http from 'node:http';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), V = process.env.VYSTUP || '/tmp/skusky'; mkdirSync(V, { recursive: true });
const CFG = { version: 't', pocasie: '/api/pocasie', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 6000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const POC = []; const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/api/pocasie') { const p = new URL(q.url, 'http://x').searchParams, x = +p.get('x'), v = +p.get('v'); POC.push(q.url); o.setHeader('Content-Type', 'application/json'); return o.end(JSON.stringify({ t: 6 - v / 100 - (x - 17) * 0.4, kod: x > 20.5 ? 73 : x > 19 ? 3 : x > 18.4 ? 45 : 1, zr: 0, obl: x > 18.4 ? 95 : x > 17.8 ? 60 : 20, vie: 24, smer: 200, vid: 20000, sn: 0, h: v })); } if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
export async function mapa(okno, CAS = '18:30:00') {
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage(okno), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).replace(/(\(intermediate value\))+/g, '…').slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
await g.evaluate(async (CAS) => {
  const t0 = Date.parse('2026-12-30T' + CAS + '+01:00'), p0 = performance.now(); Date.now = () => t0 + performance.now() - p0; window.requestAnimationFrame = () => 0; MYTN.stop = true; const O = MYTN.online, G = O.graf, naj = (n) => O.st.findIndex((s) => s.name === n);
  O.h.spojenie = () => ({ prihl: 1, posli: () => true, posledne: { ver: '1.10.0' } }); O.h.riadZam = () => ''; O.sync = async () => 0; O.posli = () => 0; G.trate = MYTN.ai.trate; G.zmena = true; G.dnes();
  G.dnes().forEach((T, i) => { if (i % 9 === 0) T.S = T.Z.map((z) => ({ st: z.st, pr: z.pr + (i % 23 + 3) * 6e4, od: z.od + (i % 23 + 3) * 6e4, cak: '' })); });
  const V = G.dnes().filter((T) => { const p = G.poloha(T); return p && !p.stoji && T.Z.length > 9 && p.i > 3 && p.i < T.Z.length - 3; }), dl = V.find((T) => T.S && T.typ === 'R') || V[0], hr = V.find((T) => T.typ === 'Os'), ph = G.poloha(hr); window.dl = dl.id; window.hr = hr.id;
  const u = (t, x, y) => ({ t: Date.now() - 6e5, typ: 'vozne', text: t, x, y }); O.h.historia = () => [u('Vozne v stanici Bratislava-Vajnory niekto odtiahol.', 17.2, 48.2), u('Vozne v stanici Bratislava-Vajnory niekto odtiahol.', 17.2, 48.2), u('Vlak Pn 44660 mešká 15 min, zdržal ho výpravca.', 18, 48.6), u('Trať pri stanici Kysak je znova voľná.', 21.2, 48.85), u('Pri Trnave pracuje čata na trati.', 17.6, 48.37)];
  O.hraci = [{ id: 7, meno: 'Peter', ur: 3, rezim: 'online', d: { x: 19.61, y: 49.08, a: 1.5, v: 20, vlak: 'R 607', mes: 3, stoji: -1, st: naj('Ružomberok'), ciel: naj('Košice'), voz: ['B', 'B'], rus: '350' } }, { id: 8, meno: 'Jana', ur: 5, rezim: 'online', d: { x: ph.x, y: ph.y, a: ph.a, v: 22, vlak: hr.cislo, mes: 0, stoji: -1, st: hr.Z[ph.i].st, gi: ph.i, vs: 0, gvd: hr.id, ciel: hr.Z[hr.Z.length - 1].st, voz: ['B'], rus: '350' } }]; O.vek = () => 1;
  O.dispecer = { id: 5, meno: 'Milan' }; O.vyp = [{ id: 5, meno: 'Milan', st: -1 }, { id: 6, meno: 'Zuzka', st: naj('Zvolen osobná stanica') }]; O.map.hidden = false; O.prepni(false); await Promise.all([O.mapaP, new Promise((r) => { if (O.rel.complete) r(); else O.rel.addEventListener('load', r); })]); O.kresli(); O.zoznam(true);
}, CAS);
  return { b, g, chyby, srv, V, POC };
}
