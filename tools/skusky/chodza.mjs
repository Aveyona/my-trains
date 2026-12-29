// Dá sa prejsť celým vozidlom? Vyplní pôdorys podľa can(x, z) od prvého postoja a vypíše, kam sa dá dostať. Netreba prehliadač ani zostavenú hru.
// node tools/skusky/chodza.mjs 850 "-10.5,-8,-5,-3.4,0,9.6,10.5"   (čísla = miesta z, na ktoré sa má dať dôjsť)
import { build } from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const nic = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : nic), apply: () => nic, set: () => true, construct: () => nic });
globalThis.document = { createElement: () => nic, createElementNS: () => nic, fonts: null }; globalThis.window ??= globalThis; globalThis.matchMedia ??= () => ({ matches: false });
const [id, ciele = ''] = process.argv.slice(2), f = join(mkdtempSync(join(tmpdir(), 'chodza-')), 'm.mjs');
await build({ stdin: { contents: "export { RUSNE } from './src/modely/rusne/index.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' });
const m = (await import(pathToFileURL(f))).RUSNE.find((q) => q.id === id), c = m.interier(), K = 0.05, kl = (i, j) => i + ',' + j, s = c.standAt[0], Q = [[Math.round(s.x / K), Math.round(s.z / K)]], V = new Set([kl(...Q[0])]);
while (Q.length) { const [i, j] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = [i + a, j + b]; if (!V.has(kl(...q)) && c.can(q[0] * K, q[1] * K)) { V.add(kl(...q)); Q.push(q); } } }
const zz = [...V].map((q) => +q.split(',')[1] * K); console.log(`${id}: od z ${Math.min(...zz).toFixed(2)} po ${Math.max(...zz).toFixed(2)}, začiatok ${c.can(s.x, s.z) ? 'je' : 'NIE JE'} na podlahe`); let zle = 0;
for (const z of ciele.split(',').filter(Boolean).map(Number)) { const x = [...V].map((q) => q.split(',').map((v) => v * K)).filter((q) => Math.abs(q[1] - z) < K * 0.6).map((q) => q[0]); console.log(`z ${z}: ${x.length ? `x ${Math.min(...x).toFixed(2)} až ${Math.max(...x).toFixed(2)}` : 'NEDÁ SA'}`); if (!x.length) zle = 1; } process.exit(zle);
