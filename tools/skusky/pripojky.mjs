// Prípojky vlastných diep bez kreslenia: každá sa pripojí na sieť, nemá zlom ani prudký sklon, nekrižuje inú koľaj, nemení cudzie výhybky a rušeň po nej prejde z trate do haly a späť.
// node tools/skusky/pripojky.mjs   Bez chýb skončí s kódom 0.
import { readFile, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), cit = async (f) => JSON.parse(await readFile(path.join(R, 'assets', f), 'utf8'));
const o = await build({ stdin: { contents: "export { Net } from './src/net.js'; export { hladaj, naTrat } from './src/vyjazd-cesta.js'; export * from './src/pripojky.js'; export * from './src/depo-pravidla.js';", resolveDir: R }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
globalThis.fetch = async (u) => { try { const t = await readFile(path.join(R, u.split('?')[0]), 'utf8'); return { ok: true, json: async () => JSON.parse(t) }; } catch { return { ok: false, status: 404 }; } };
const F = path.join(os.tmpdir(), `pripojky-${process.pid}.mjs`); await writeFile(F, o.outputFiles[0].contents); const { Net, hladaj, naTrat, PRI, PRIPOJKY, nastavPripojky, pridajPripojky, POZEMKY, OS, DRUHY, kolajDnu, vHaleDepa, volne } = await import('file://' + F); await rm(F);
let zle = 0; const over = (n, ok, x = '') => { if (!ok) { zle++; console.log('ZLE', n, x); } }; const IDX = await cit('siet/index.json');
POZEMKY.forEach((p, j) => over(p.id, p.star || (p.od && p.sm && p.cena > 1000000), 'chýba prípojka alebo cena')); over('kódy', new Set(POZEMKY.map((p) => p.id)).size === POZEMKY.length, 'nie sú jedinečné');
over('poradie', POZEMKY.slice(0, 25).map((p) => p.id).join() === 'TT1,TT2,TT3,TT4,LM1,LM2,LM3,LM4,HE1,HE2,HE3,HE4,LM5,RK1,RK2,VR1,VR2,VR3,TT5,ZV1,KE1,KE2,LE1,NZ1,TR1', 'z poradia je číslo hrany, nesmie sa zmeniť');
for (const p of POZEMKY) {
  if (!p.od) continue; const O = [], h = volne('hala', O, p); O.push(h); const dnu = kolajDnu(O, p); over(p.id, vHaleDepa(O, p), 'nová hala nestojí na prípojke');
  const net = new Net(IDX, 'assets/siet/', ''), st = net.stations.find((s) => s.name === p.m); over(p.id, st, 'neznáma stanica ' + p.m); nastavPripojky({}); net.setOrigin(st); await net.load(net.X(p.lo), net.Z(p.la), 4500, () => {}); const pred = new Map([...net.links].map(([k, v]) => [k, v.join()]));
  nastavPripojky({ [p.id]: dnu }); const N = pridajPripojky(net), i = PRI + POZEMKY.indexOf(p), E = net.edges[i]; if (N.length !== 1 || !E) { over(p.id, false, 'nepripojila sa'); continue; }
  over(p.id, !pridajPripojky(net).length, 'pridala sa dvakrát'); for (const [k, v] of pred) over(p.id, k === i * 2 || net.links.get(k).join().startsWith(v) && (p.od.includes(k) || net.links.get(k).join() === v), 'zmenila cudziu výhybku ' + k);
  // zlom, polomer a sklon
  let sk = 0, zl = 0, kr = 0; for (let s = 2.5; s <= E.len; s += 2.5) sk = Math.max(sk, Math.abs(net.y(i, s) - net.y(i, s - 2.5)) / 2.5 * 1000); for (let k = 1; k < E.n - 1; k++) { const a = Math.atan2(E.z[k] - E.z[k - 1], E.x[k] - E.x[k - 1]), b = Math.atan2(E.z[k + 1] - E.z[k], E.x[k + 1] - E.x[k]); zl = Math.max(zl, Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) * 57.3); }
  for (const c of p.od) { const k = c >> 1, s = c & 1 ? net.edges[k].len : 0, A = net.at(k, s, {}), B = net.at(i, 0, {}), sm = c & 1 ? 1 : -1, u = Math.acos(Math.min(1, (A.tx * B.tx + A.tz * B.tz) * sm)) * 57.3; over(p.id, Math.hypot(A.x - B.x, A.z - B.z) < 0.05 && Math.abs(net.y(k, s) - net.y(i, 0)) < 0.02, 'nenadväzuje'); zl = Math.max(zl, u); }
  over(p.id, sk < 42, 'sklon ' + sk.toFixed(1)); over(p.id, zl < 3, 'zlom ' + zl.toFixed(1) + '°');
  // vo vzdialenosti od 45 m za výhybkou nie je iná koľaj bližšie než 3,8 m
  let m = 99; for (let s = 65 + (p.t || 0); s <= E.len; s += 3) { const q = net.at(i, s); m = Math.min(m, net.near(q.x, q.z, 20, i)); } over(p.id, m > 3.8, 'pri inej koľaji ' + m.toFixed(1) + ' m');
  // koniec leží v hale
  const a = p.u * Math.PI / 180, q = net.at(i, E.len), X = q.x - net.X(p.lo), Z = q.z - net.Z(p.la), x = X * Math.cos(a) + Z * Math.sin(a), z = -X * Math.sin(a) + Z * Math.cos(a); over(p.id, Math.abs(z - OS) < 0.35 && Math.abs(x - h.x) < DRUHY.hala.l / 2 - 2, `koniec mimo haly ${x.toFixed(1)} ${z.toFixed(1)}, hala ${h.x}`);
  const zak = (e) => net.edges[e].rz !== 1435, T = hladaj(net, [{ e: i, s: E.len - 6, d: -1, sg: 1 }], 17, naTrat(net, zak), { zakaz: zak }); over(p.id, T, 'z depa sa nedá dostať na trať');
  // rušeň: bez prestavenia ide po starom, po prestavení do haly a späť
  for (const c of p.od) { const d = c & 1 ? 1 : -1, zac = () => ({ e: c >> 1, s: c & 1 ? net.edges[c >> 1].len - 1 : 1, d }); net.state.clear(); const l0 = zac(); net.move(l0, 5); over(p.id, l0.e !== i || net.links.get(c).length === 1, 'vlak do depa zašiel sám'); net.state.set(c, net.links.get(c).indexOf(i * 2)); const l = zac(), ho = net.move(l, 5000); over(p.id, l.e === i && Math.abs(l.s - E.len) < 0.01 && Math.abs(ho - E.len - 1) < 0.1, 'neprišiel do haly'); net.move(l, -(E.len + 1)); over(p.id, l.e === c >> 1, 'nevyšiel z haly'); }
  console.log(p.id, p.n, `${E.len.toFixed(0)} m, sklon ${sk.toFixed(0)} ‰, zlom ${zl.toFixed(1)}°, iná koľaj ${m > 20 ? '' : m.toFixed(1) + ' m'}, na trať ${T ? T.U.map((u) => (u.sg > 0 ? '→' : '←') + Math.round(u.m)).join(' ') : '?'}`);
}
console.log(zle ? 'chyby: ' + zle : 'všetko v poriadku'); process.exitCode = zle ? 1 : 0;
