// Stanice bez osobnej dopravy (assets/bez-osobnej.json): vlaky z poriadku tam nestoja, Os hráča nimi prejde, nečakajú tam ľudia. NODE_PATH=$(npm root -g) node tools/skusky/bez-osobnej.mjs [obrázok.png] (treba zostavenú hru)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), js = async (f) => JSON.parse(await readFile(path.join(R, f))); let zle = 0; const ok = (n, v, i = '') => { if (!v) zle++; console.log((v ? 'OK  ' : 'ZLE ') + n + (i !== '' ? ' | ' + i : '')); };
const L = await js('assets/bez-osobnej.json'), G = await js('assets/grafikon.json'), I = await js('assets/siet/index.json'), B = new Set(L), M = I.st.map((s) => s[0]), F = /^(Pn|Sl|Mn|Lv)/;
ok('názvy zo zoznamu sú v sieti', L.every((n) => M.includes(n)), L.length + ' staníc');
const Z = new Set(); let nakl = 0; for (const t of G.tr) for (let k = 0; k < t[5].length; k += 3) { const n = M[t[5][k]]; if (!B.has(n)) continue; if (F.test(t[0])) nakl++; else Z.add(t[0] + ' ' + n); }
ok('žiadny vlak s cestujúcimi tam v poriadku nestojí', !Z.size, [...Z].slice(0, 5).join(', ')); ok('nákladné tam stáť môžu', nakl > 0, nakl + ' zastavení');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 640, height: 360 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf', null, { timeout: 120000 });
const r = await g.evaluate(async () => {
  const { net } = MYTN, i = (n) => net.stations.findIndex((s) => s.name === n), o = { kluce: Object.keys(MYTN).filter((k) => /misie|cest|ludia|onl|rozhl|poriad/i.test(k)) };
  const c = Object.values(MYTN).concat(Object.values(MYTN.world || {})).find((x) => x && typeof x === 'object' && typeof x.podlaVlaku === 'function'); o.maC = !!c; if (c) { const v = c.vlakDo; c.vlakDo = () => 1; o.pal = c.podlaVlaku(i('Výhybňa Paludza')); o.lm = c.podlaVlaku(i('Liptovský Mikuláš')); c.vlakDo = v; }
  return o;
}).catch((e) => { chyby.push(String(e)); return {}; });
console.log(r);
if (r.maC) { ok('v Paludzi nikto nečaká, ani keď ide osobný vlak', r.pal === 0); ok('v Liptovskom Mikuláši sa čaká', r.lm === 1); }
// poriadok osobného vlaku hráča; modul sa zostaví zvlášť, v hre nie je vystavený
const { build } = await import(path.join(R, 'node_modules/esbuild/lib/main.js')), out = await build({ entryPoints: [path.join(R, 'src/cestovny.js')], bundle: true, format: 'esm', write: false, platform: 'neutral', logLevel: 'error' }), C = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const st = I.st.map((s) => ({ name: s[0], halt: s[3] })), P = ['Liptovský Mikuláš', 'Výhybňa Paludza', 'Liptovská Teplá', 'Ružomberok'].map((n, k) => ({ k: M.indexOf(n) * 2, d: k * 9000 })), z = (druh, p = P) => C.poriadok(st, p, druh, 0, 1).body.map((q) => (q.zast ? 1 : 0)).join('');
ok('Os hráča Paludzou prejde, inde stojí', z('Os') === '1011', z('Os')); ok('začiatok jazdy v takej stanici ostáva', z('Os', P.slice(1)) === '111', z('Os', P.slice(1)));
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (zle || chyby.length) process.exitCode = 1;
