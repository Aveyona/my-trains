// Zoznam síl, ktoré si hráč môže kúpiť (data/sypky.json), a obrys Slovenska pre mapku v okne Sýpky (src/sypky-obrys.json). Použitie: node tools/sypky.mjs
// Silo je v ponuke, keď má v hre násypku (assets/nasypky.json) a v jeho stanici sa obilie naozaj nakladá (src/miesta-nakladky.js). Po zmene jedného z nich nástroj spustiť znova.
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('..', import.meta.url), J = (f) => JSON.parse(readFileSync(new URL(f, R), 'utf8')), { nakladaSa, vykladaSa } = await import('data:text/javascript;base64,' + readFileSync(new URL('src/miesta-nakladky.js', R)).toString('base64'));
const st = J('assets/siet/index.json').st.map((q) => q[0]), s = J('assets/nasypky.json').filter((m) => m.d === 'obilie' && nakladaSa(m.s).includes('obilie')).map((m) => ({ st: m.s, n: m.n, lo: +(m.p[0] / 1e7).toFixed(5), la: +(m.p[1] / 1e7).toFixed(5) }));
for (const q of s) if (!st.includes(q.st)) throw new Error('Stanica nie je v sieti: ' + q.st);
writeFileSync(new URL('data/sypky.json', R), JSON.stringify({ s, v: st.filter((n) => vykladaSa(n).includes('obilie')) }, null, 1) + '\n');
const h = J('assets/mapa-sr.json').h; let x = h[0], y = h[1], P = [[x, y]]; for (let i = 2; i < h.length; i += 2) { x += h[i]; y += h[i + 1]; P.push([x, y]); }
P = P.filter((_, i) => i % 5 === 0).map(([a, b]) => [+(a / 1e4).toFixed(3), +(b / 1e4).toFixed(3)]); writeFileSync(new URL('src/sypky-obrys.json', R), JSON.stringify(P) + '\n'); console.log(s.length, 'síl', s.map((q) => q.st).join(', '));
