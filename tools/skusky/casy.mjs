// Poriadok a časy úloh podľa najvyššej rýchlosti rušňa: hra a server musia mať rovnaké čísla.
// node tools/skusky/casy.mjs   (treba balík playwright a zostavenú hru; trvá asi 15 sekúnd)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { poriadok, priemer, casyTrate } from '../../src/cestovny.js';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'); let zle = 0;
const over = (n, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) zle++; console.log(ok ? 'OK ' : 'ZLE', n, ok ? '' : `má byť ${JSON.stringify(a)}, je ${JSON.stringify(b)}`); };
const min = (druh, vmax, rz) => { const S = Array.from({ length: 11 }, (_, i) => ({ name: 'S' + i, rz })), p = S.map((s, i) => ({ k: i * 2, d: i * 4000 })), b = poriadok(S, p, druh, 0, 1, vmax).body; return Math.round(b[10].pr / 6000) / 10; };
for (const d of ['Os', 'R', 'Pn', 'Lv', 'Sl']) over(d + ': 100, 120 a 160 km/h bez zmeny', [min(d), min(d), min(d)], [100, 120, 160].map((v) => min(d, v)));
over('osobný 80 a 90 km/h bez zmeny', [min('Os'), min('Os')], [min('Os', 80), min('Os', 90)]);
over('úzke koľaje sa nemenia', [min('Os', 0, 760), min('Os', 0, 1000)], [Math.round((min('Os', 40, 760) / 1.1) * 10) / 10, min('Os', 80, 1000)]);
// Hurban, osobný vlak, 40 km a zastávky po 4 km: jazda 50 km/h, rozjazd a brzdenie 0,25 a 0,4 m/s2, státie podľa poriadku
const v = 50 / 3.6, jazda = (10 * (4000 / v + v / 0.5 + v / 0.8) + 9 * 42) / 60; console.log(`Hurban 40 km: poriadok predtým ${min('Os')} min, teraz ${min('Os', 50)} min, jazda najviac 50 km/h asi ${jazda.toFixed(1)} min`); over('Hurban prejde načas', true, jazda <= min('Os', 50) && jazda > min('Os'));
{ const P = Array.from({ length: 4 }, (_, i) => ({ k: i * 2, d: i * 4000 })), N = P.map((_, i) => ({ name: 'S' + i })), cas = (d) => Math.round(poriadok(N, P, d, 0, 1).body[3].pr / 60000), pred = [cas('Os'), cas('Pn')]; casyTrate({ tr: [[0, 0, 0, 0, 0, [0, 0, 0, 1, 20, 22, 2, 42, 44, 3, 64, 64]]] }); over('pomalá trať: osobný podľa grafikonu, nákladný bez zmeny', [31, pred[1]], [cas('Os'), cas('Pn')]); over('bez grafikonu', 13, pred[0]); casyTrate({ tr: [] }); }
over('priemer', [60, 32.5, 16.25, 80, 67.5], [priemer(60, 80), priemer(60, 50), priemer(60, 25), priemer(80, 100), priemer(80, 90)]);
// zoznam pomalých rušňov na serveri proti modelom hry
const php = Object.fromEntries([...(await readFile(path.join(R, 'includes/misie.php'), 'utf8')).split('const MYTN_POMALE')[1].split(');')[0].matchAll(/'(\w+)' => (\d+)/g)].map((m) => [m[1], +m[2]]));
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end('<!doctype html><meta charset=utf-8><div id=mytn-app></div><script>window.MYTN_CONFIG={version:"t",test:1,track:"/assets/siet/",trackVer:"",okolia:{},supravy:null,modely:{}}</script><script src=/assets/trains.js></script>'); } const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', u.endsWith('.js') ? 'text/javascript' : 'application/json'); o.end(x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch(), g = await b.newPage(), chyby = []; g.on('pageerror', (e) => chyby.push(String(e).slice(0, 300))); await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.RUSNE&&MYTN.udal', null, { timeout: 60000 });
const js = await g.evaluate(() => Object.fromEntries(Object.values(MYTN.RUSNE).filter((r) => r.spec.vmax < 100).map((r) => [r.id, r.spec.vmax]))), tr = (o) => Object.entries(o).sort((a, c) => (a[0] < c[0] ? -1 : 1)); over('server pozná rovnaké pomalé rušne ako hra', tr(js), tr(php));
const u = await g.evaluate(() => { const U = MYTN.udal, P = MYTN.spec(), v = P.vmax; return [160, 80, 50, 25].map((x) => { P.vmax = x; const r = +(U.ms() * 3.6).toFixed(1); P.vmax = v; return r; }); }); over('úlohy na čas: priemer v km/h pre 160, 80, 50 a 25', true, u[0] >= 61.2 && u[1] === 60 && u[2] === 32.5 && u[3] === 16.3); console.log(u.join(', '));
console.log(chyby.length || zle ? `CHYBY ${zle} ${chyby.join(' | ')}` : 'všetko sedí'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
