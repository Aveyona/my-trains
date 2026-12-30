// Zvieratá, ohrady a ľudia pri domoch nesmú stáť na pozemkoch pre depá. Okolo každého pozemku postaví zver na úplne prázdnej lúke (najhorší prípad) a hľadá, čo naň zasahuje.
// node tools/skusky/mimo-pozemkov.mjs [iný pozemky.json]
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import path from 'node:path';
const R = path.join(import.meta.dirname, '../..'), F = path.resolve(process.argv[2] || R + '/assets/pozemky.json');
await build({ stdin: { contents: "export { Zverinec as Zver } from './src/zver.js'; export { naPozemku } from './src/mimo-pozemkov.js'; export { POZEMKY } from './src/depo-pravidla.js';", resolveDir: R }, bundle: true, format: 'esm', outfile: '/tmp/mimo-pozemkov.mjs', logLevel: 'error', plugins: [{ name: 'poz', setup: (b) => b.onLoad({ filter: /assets\/pozemky\.json$/ }, () => ({ contents: readFileSync(F, 'utf8'), loader: 'json' })) }] });
const nic = new Proxy(function () {}, { get: (o, k) => (k === Symbol.toPrimitive ? () => 0 : nic), apply: () => nic, set: () => true }); globalThis.document = { createElement: () => nic, createElementNS: () => nic }; // kreslenie obrázkov tu netreba
const { Zver, naPozemku, POZEMKY } = await import('/tmp/mimo-pozemkov.mjs'); let zle = 0, spolu = 0, bez = 0;
for (const rok of ['leto', 'zima', 'jar']) for (const p of POZEMKY) {
  const la = p.la / 1e7, raw = { lon: p.lo / 1e7, lat: la, kx: 111412.88 * Math.cos(la * Math.PI / 180), ky: 111200, h0: 0 }, net = { raw, X: (l) => (l / 1e7 - raw.lon) * raw.kx, Z: (l) => -(l / 1e7 - raw.lat) * raw.ky, near: (x, z, m) => Math.min(m, Math.abs(z - 45)), edges: [] };
  const land = { at: () => [400, 200, 0, 0, 0], vDome: () => false, ch: new Map(), y: () => 400, t: { h0: 0 } }, z = Object.create(Zver.prototype); z.h = { net, land, world: { platforms: [] }, rok: () => rok, pole: () => false, hod: () => 12, kravy: () => [] };
  const kus = 4; let G = []; for (let i = -kus; i <= kus; i++) for (let j = -kus; j <= kus; j++) { const I = Math.floor(raw.lon / LO()) + i, J = Math.floor(raw.lat / LA()) + j; const s = z.stvorec(I, J); if (s) G.push(...s); if (i === kus && j === kus) break; }
  G = G.filter((g) => Math.hypot(g.x, g.z) < 400); spolu += G.length;
  for (const g of G) { const r = Math.max(g.ohrada || 0, 0), dx = Math.max(0, Math.abs(g.x) - p.w / 2), dz = Math.max(0, Math.abs(g.z) - p.h / 2); if (Math.hypot(dx, dz) < r + 1) { zle++; console.log('NA POZEMKU', p.n, g.typ, Math.round(g.x), Math.round(g.z), r); } }
  if (naPozemku(net, 0, 0)) bez++;
}
function LO() { return +(readFileSync(R + '/src/zver.js', 'utf8').match(/DLON = ([\d.]+)/) || [])[1]; } function LA() { return +(readFileSync(R + '/src/zver.js', 'utf8').match(/DLAT = ([\d.]+)/) || [])[1]; }
console.log(`pozemkov ${POZEMKY.length}, skupín do 400 m spolu ${spolu}, na pozemku ${zle}`); console.log(!zle && spolu && bez === POZEMKY.length * 3 ? 'Všetko sedí' : 'CHYBA'); process.exit(zle || !spolu ? 1 : 0);
