// Odchod zo stanice, keď po tej istej koľaji prichádza vlak z poriadku: hráč stojí v Šíde a oproti ide Pn 47650. Odchod sa smie povoliť, až keď je cesta voľná, a vlak sa hráčovi musí vyhnúť.
// CHROME=… node tools/skusky/odchod.mjs   (treba zostavenú hru a balík playwright; čas v hre beží umelo, 1 krok = 0,1 s, asi 2 minúty)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), LEN = process.argv[2] || '';
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 640, height: 360 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500))); g.on('console', (m) => m.text().startsWith('> ') && console.log(m.text()));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
const VL = JSON.parse(await readFile(path.join(import.meta.dirname, 'vlaky-skusok.json'))); // dva vlaky so stálym poriadkom, aby skúška nezávisela od zmien grafikonu
const zle = await g.evaluate(async ([LEN, VL]) => {
  const M = MYTN, { S, ai, net, vlak: V, navest } = M, G = M.graf, Z = [], ok = (n, v, i = '') => { console.log('> ' + (v ? 'OK  ' : 'ZLE ') + n + (i ? ' | ' + i : '')); if (!v) Z.push(n); }; window.requestAnimationFrame = () => 0; M.stop = true; Object.assign(G.d.g, VL.g); for (const [c, q] of Object.entries(VL.vlaky)) { const i = G.d.tr.findIndex((t) => t[0] === c), X = ai.trate; G.d.tr[i] = [...G.d.tr[i].slice(0, 5), q.z]; X.t[i] = q.u.map((u) => { X.r.push([]); return X.u.push(u) - 1; }); } G.V = null; ai.reset();
  const sk = net.stations.findIndex((s) => s.name === 'Šíd'); await M.goTo(sk, false); const c = M.center; await net.load(c.x, c.z, 16000, (o, d) => M.world.add ? M.world.add(o, d) : 0).catch(() => {}); for (let i = 0; i < 40 && !net.edges[31960]; i++) await new Promise((r) => setTimeout(r, 200));
  // umelý čas
  let cas = Date.now(), pn = performance.now(); Date.now = () => cas; performance.now = () => pn; let hav = null; const zr = ai.zrazka; ai.zrazka = (o, q) => { hav = { o, ...q }; }; let havAi = null; ai.nehoda = (h, q) => { havAi = q; }; const hod = (t) => { cas = Date.parse('2026-12-30T' + t + '+01:00'); G.zmena = true; G.zdr.clear(); G.odis.clear(); G.tRV = null; ai.reset(); ai.pos = 0; ai.tV = 0; ai.tN = 0; hav = havAi = null; };
  const poloz = (CS, x, voz = []) => { let i = 0; while (x > net.edges[CS[i][0]].len) x -= net.edges[CS[i++][0]].len; const [e, s] = CS[i], E = net.edges[e], P = CS.slice(Math.max(0, i - 3), i + 1); V.set(voz, M.spec()); V.zPolohy({ P, e, s: s > 0 ? x : E.len - x, d: s }); for (let k = 1; k < CS.length; k++) { const a = CS[k - 1], q = CS[k]; for (const [K, w] of [[a[0] * 2 + (a[1] > 0 ? 1 : 0), q], [q[0] * 2 + (q[1] > 0 ? 0 : 1), [a[0], -a[1]]]]) { const j = (net.links.get(K) || []).findIndex((n) => n >> 1 === w[0]); if (j >= 0) net.state.set(K, j); } } S.flip = 1; S.rev = 1; S.v = 0; S.havaria = null; S.run = true; M.online.h.locs(); M.pose(); M.info(); };
  const krok = (v, dt = 0.1, cudzi = []) => { cas += dt * 1000; pn += dt * 1000; S.v = v; if (v) V.move(v * dt, () => {}); M.online.h.locs(); M.pose(); M.info(); ai.update(dt, G, new Set(), cudzi); navest.update(pn, M.I.path, ai.str.prek.concat(ai.O || []), false, 0, M.cam.position); };
  const jazda = async (kmh, max, kon) => { let v = 0, stoj = 0, min = 1e9, preco = ''; for (let i = 0; i < max * 10; i++) { const n = navest.najblizsie, p = ai.pred; let c = kmh / 3.6; if (n && n.stav === 'stoj' && n.d < v * v / 1.2 + 40) c = 0; if (p && p.d < v * v / 1.2 + 40) c = 0; v += Math.max(-0.08, Math.min(0.05, c - v)); if (v < 0.03 && !c) v = 0; if (!v && i > 50) { stoj += 0.1; preco = n && n.stav === 'stoj' && n.d < 100 ? 'Stoj' + (n.pre ? ' pre ' + n.pre : '') : p ? 'pred ním ' + p.cislo + (p.oproti ? ' oproti' : '') : '?'; } if (p && p.oproti) min = Math.min(min, p.d); krok(v); if (hav || (kon && kon())) break; if (i % 300 === 0) await new Promise((r) => setTimeout(r)); } return { stoj: Math.round(stoj), min: Math.round(min), preco }; };
  const T = G.dnes(Date.parse('2026-12-30T18:28:00+01:00')).filter((t) => t.cislo === 'Pn 47650').pop(), u = ai.trate.u[ai.trate.t[T.id % 10000][0]], H = []; for (let k = 2; k < u.length; k += 2) H.push([u[k] >> 1, u[k] & 1 ? -1 : 1]); const hrac = H.slice().reverse().map(([e, s]) => [e, -s]);
  let naj = 1e9, x0 = 0, y = 0; const s0 = net.stations[sk]; for (const [e, s] of hrac) { const E = net.edges[e]; for (let q = 0; q < E.len; q += 10) { const p = net.at(e, s > 0 ? q : E.len - q), d = Math.hypot(p.x - s0.x, p.z - s0.z); if (d < naj) { naj = d; x0 = y + q; } } y += E.len; }
  const O = M.online; O.rezim = 'online';
  // hráč čaká od 30. sekundy na povolenie ako v hre (kolajisko.js obsadene), potom ide 50 km/h a pred Stoj zastaví
  const beh = async (n, t, CS, x, { vid = true, cez = 1500, max = 900, cakaj = 0 } = {}) => {
    hod(t); poloz(CS, x); const p = {}; let v = 0, od = -1, pred = 1e9, naV = 1e9, cesta = 0, bol = 0, stoj = 0;
    for (let i = 0; i < max * 10 && !hav && cesta < cez; i++) {
      const g = ai.V.get(T.id), q = ai.pred, m = navest.najblizsie; if (g && g.ok && q && q.cislo === T.cislo) { bol = 1; pred = Math.min(pred, q.d); if (od < 0 && q.v < 0.05) stoj = Math.max(stoj, q.d); }
      if (od < 0 && i > 300 && i % 3 === 0 && !O.kol.obsadene(p)) { od = i / 10; naV = q ? q.d : 1e9; }
      let c = od < 0 ? 0 : 14; if (m && m.stav === 'stoj' && m.d < v * v / 1.2 + 40) c = 0; v = Math.max(0, v + Math.max(-0.08, Math.min(0.05, c - v))); if (!c && v < 0.03) v = 0; cesta += v * 0.1; krok(v); if (i % 300 === 0) await new Promise((r) => setTimeout(r));
    }
    ok(n, !hav && od >= cakaj && cesta >= cez && !!bol === vid && naV > 1000, `odchod povolený po ${od} s, vlak oproti pri povolení ${naV > 1e8 ? 'žiadny' : Math.round(naV) + ' m'}, najbližšie ${pred > 1e8 ? '-' : Math.round(pred) + ' m'}, stál ${Math.round(stoj)} m pred hráčom, hráč prešiel ${Math.round(cesta)} m${hav ? ', ZRÁŽKA ' + hav.typ : ''}`); return { od, stoj, pred };
  };
  const a = await beh('vlak prichádza oproti', '18:28:00', hrac, x0, { cakaj: 60 }); ok('vlak počkal pred vchodovým návestidlom', a.stoj > 500, Math.round(a.stoj) + ' m');
  await beh('vlak je už na koľaji pred hráčom', '18:29:18', hrac, x0, { cakaj: 31 });
  await beh('voľná trať', '03:00:00', hrac, x0, { vid: false });
  { // zrážka po povolenom odchode: hráč nemá na vine nič, bez povolenia áno
    const o = { id: T.id, T, cislo: T.cislo, v: 0, M: new Map() }, skus = (x) => { hod('03:00:00'); poloz(hrac, x0); let z = null; const h0 = O.havaria; O.havaria = (q) => { z = q; }; S.online = true; O.cp = { cislo: 'X', body: [{}], i: 1, ...x }; S.v = 6; S.ev = { cervena: 0, vystraha: performance.now() - 25000, brzdil: false, nadrych: 0 }; zr(o, { typ: 'oproti', naraza: 'ja', vr: 6 }); O.havaria = h0; S.online = false; O.cp = null; S.havaria = null; return z && z.ja; };
    const s = skus({ odch: cas }), b = skus({ odch: 0 }); ok('po povolenom odchode sa neráta neskorá brzda', s && s.vystraha === 0 && b && b.vystraha === 25, JSON.stringify([s && s.vystraha, b && b.vystraha])); }
  return Z;
}, [LEN, VL]).catch((e) => { chyby.push(String(e.stack || e).slice(0, 900)); return []; });
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (zle.length || chyby.length) process.exitCode = 1;
