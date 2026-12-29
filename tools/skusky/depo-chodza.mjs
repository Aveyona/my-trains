// Chodia ľudia v depe len po podlahe? Pustí bežný deň v depe a čatu pri každom druhu opravy a stráži jamy, stroje a vozidlo.
// node tools/skusky/depo-chodza.mjs 350,661,69muv /tmp/obr   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču); nakreslí aj plán haly s trasami
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids, kam = '/tmp/depo'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo, a = performance.now(); d.postav(); console.log('hala', Math.round(performance.now() - a), 'ms'); d.otvor(); });
let zle = 0; for (const id of ids.split(',')) {
  const r = await g.evaluate((id) => {
    const d = MYTN.depo, P = d.podl, o = { id, jama: 0, prekazka: 0, vozidlo: 0, bezCesty: 0, najdlhsiaTrasa: 0 }, S = []; d.vystav({ r: 1, id }); d.zivot.reset(); const tr = P.trasa.bind(P); P.trasa = (...a) => { const t = performance.now(), r = tr(...a); if (!r.length) o.bezCesty++; o.najdlhsiaTrasa = Math.max(o.najdlhsiaTrasa, Math.round(performance.now() - t)); return r; };
    const chod = (n, L, kto) => { for (let i = 0; i < n; i++) { L.krok(0.05); for (const q of L.C) { const c = q.c; if (!c.g.visible || q.zv) continue; if (P.vJame(c.x, c.z)) o.jama++; const M = P.vozidla()[0]; if (M && P.auto(c.x, c.z, -0.02)) o.vozidlo++; if (!P.volne(c.x, c.z) && !P.vJame(c.x, c.z)) { o.prekazka++; o.kde = [kto, +c.x.toFixed(2), +c.z.toFixed(2)]; } if (i % 4 === 0) S.push([c.x, c.z, kto === 'den' ? 0 : 1]); } } };
    d.zivot.menu(); chod(5000, d.zivot, 'den'); const G = d.L.body, m = d.h.model(); for (let co = 0; co <= 11; co++) { const casti = co > 10 ? [0, 1, 2, 3, 4, 5] : [co]; if (co === 9) continue; d.mech.zacni(G, { L: m.spec.len, sir: d.stoja()[0][1], casti, celo: -1, bok: 1, y: 0, von: 5 }); chod(400, d.mech, 'praca' + co); d.mech.odidi(); chod(300, d.mech, 'odchod' + co); } P.trasa = tr;
    const C = document.createElement('canvas'), k = 12; C.width = 34 * k; C.height = 70 * k; const g = C.getContext('2d'); g.fillStyle = '#ddd'; g.fillRect(0, 0, C.width, C.height); for (let x = -17; x < 17; x += 0.2) for (let z = -26; z < 44; z += 0.2) { g.fillStyle = P.vJame(x, z) ? '#a33' : P.auto(x, z, 0) ? '#58a' : P.volne(x, z) ? '#eee' : '#999'; g.fillRect((x + 17) * k, (z + 26) * k, 3, 3); } for (const [x, z, t] of S) { g.fillStyle = t ? '#0a0' : '#e0a'; g.fillRect((x + 17) * k, (z + 26) * k, 2, 2); } o.obr = C.toDataURL('image/png').split(',')[1]; return o;
  }, id);
  await writeFile(`${kam}-${id}.png`, Buffer.from(r.obr, 'base64')); delete r.obr; if (r.jama || r.vozidlo || r.bezCesty) zle++; console.log(JSON.stringify(r));
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length || zle ? 1 : 0;
