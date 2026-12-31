// Cenník depa (data/cennik.json): názov a cena každého rušňa a vozňa podľa údajov modelu. Spúšťa sa pri npm run build, nový model sa doplní sám.
import { build } from 'esbuild';
import { writeFileSync, readFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const nic = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : nic), apply: () => nic, set: () => true, construct: () => nic });
globalThis.document = { createElement: () => nic, createElementNS: () => nic, fonts: null }; globalThis.window ??= globalThis; globalThis.matchMedia ??= () => ({ matches: false });
const f = join(mkdtempSync(join(tmpdir(), 'cennik-')), 'm.mjs');
await build({ stdin: { contents: "export { RUSNE } from './src/modely/rusne/index.js'; export { VAGONY } from './src/modely/vagony/index.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' });
const { RUSNE, VAGONY } = await import(pathToFileURL(f)), sto = (n) => Math.round(n / 100) * 100;
const DRAHSIE = 3; // násobok cien vozidiel, jedným číslom sa zdraží alebo zlacní celý obchod
/** o = vozí cestujúcich, podľa toho server pustí sprievodcu (includes/sprievodca.php) */
/** jednotky sú z viacerých vozidiel, preto sú drahšie */
const r = Object.fromEntries(RUSNE.map((m) => { const s = m.spec, kW = (s.motor || s.power) / 1000; return [m.id, { n: m.nazov, c: m.cena || sto(DRAHSIE * (3000 + kW * 4 + s.vmax * 15 + (s.osob ? 1500 : 0) + ((s.diely || 1) - 1) * 2500)), ...(s.osob ? { o: 1 } : {}) }]; }));
const PEVNE = { B: 2400, BC: 2500, BDS: 2300, A: 3200, AP: 3300, WR: 3900, LE: 3400, WL: 4300, AB: 2800, BEE: 3600, BDT: 3500, BDE: 3400, BPZ: 4300, BDZ: 4400, APZ: 5000, APE: 4300, ARP: 4700, BMP: 3800, AMP: 4600, DS: 2000, BT: 2100, BDM: 2600, PV: 4200, PR: 5200, BMZ: 4000, BDG: 4200, WRM: 4800, BDP: 4000, BDO: 3900, BPE: 3700, BME: 3600, BDH: 4000, WLM: 5200, WLP: 6800, BGT: 3000 };
const v = Object.fromEntries(Object.entries(VAGONY).map(([k, m]) => [k, { n: m.nazov, c: sto(DRAHSIE * (PEVNE[k] || 400 + (m.roz ? m.roz.len : 14) * 55 + (m.servis ? 500 : 0))), ...(m.nakl ? {} : { o: 1 }) }]));
writeFileSync('data/cennik.json', JSON.stringify({ r, v }, null, 1) + '\n'); console.log('cenník:', Object.keys(r).length, 'rušňov,', Object.keys(v).length, 'vozňov');
// malé obrázky do zoznamu v depe: nové vozidlo ho musí mať tiež
const N = existsSync('data/nahlady.json') ? JSON.parse(readFileSync('data/nahlady.json', 'utf8')) : { r: [], v: [] }, bez = [...Object.keys(r).filter((k) => !N.r.includes(k)), ...Object.keys(v).filter((k) => !N.v.includes(k))]; if (bez.length) console.warn('POZOR, v zozname depa chýba obrázok:', bez.join(', '), '(spusti node tools/nahlady.mjs a zostav znova)');
