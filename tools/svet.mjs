// Celá sieť v skutočnom svete hry (src/world.js) bez kreslenia, pre skúšky v node: import { W, net, idx, js, kde, volneMiesto } from './svet.mjs'. Načítanie trvá asi 5 s.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { build } from 'esbuild';
import path from 'node:path';
const R = path.resolve(import.meta.dirname, '..'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
globalThis.fetch = async (u) => { const f = String(u).split('?')[0].replace(/^\//, ''); try { const t = readFileSync(path.join(R, f), 'utf8'); return { ok: true, json: async () => JSON.parse(t) }; } catch (e) { return { ok: false, json: async () => null }; } };
const nic = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : nic), apply: () => nic, construct: () => nic, set: () => true }); // plátna a obrázky sa tu nekreslia
for (const k of ['document', 'window', 'location', 'localStorage', 'matchMedia', 'Image', 'addEventListener']) if (!(k in globalThis)) globalThis[k] = nic;
globalThis.MYTN_CONFIG = { korytnica: { zap: 1, ma: 1 } }; // skontroluje sa aj zamknutá Korytnička
const kod = `export { World, vnutri } from './src/world.js'; export { Net } from './src/net.js'; export { volneMiesto } from './src/znacky.js'; export { doplnOdhad } from './src/navestidla-odhad.js'; export { nacitajZastavenia } from './src/zastavenie.js';`;
const v = await build({ stdin: { contents: kod, resolveDir: R, loader: 'js' }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
const { World, vnutri, Net, volneMiesto, doplnOdhad, nacitajZastavenia } = await (async () => { const d = mkdtempSync(path.join(tmpdir(), 'dvojice-')), f = path.join(d, 'svet.mjs'); writeFileSync(f, v.outputFiles[0].contents); try { return await import(f); } finally { rmSync(d, { recursive: true }); } })();
const idx = js('assets/siet/index.json'), net = new Net(idx, 'assets/siet/', ''); net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {};
const Z = await nacitajZastavenia('assets/siet/'), W = Object.create(World.prototype); Object.assign(W, { net, loaded: new Map(), lamps: [], obr: new Map() }); W.zahod = () => {}; W.reset(); W.predlohy = () => {}; W.svetlaBudovy = () => {};
const ODH = js('assets/navestidla-odhad.json'), D = idx.c.map(([nm]) => doplnOdhad(js(`assets/siet/${nm}.json`), ODH)), H = D.map((d) => net.add(d)); D.forEach((d, i) => { d.pl = d.pl.filter((p) => net.stations[p.s]); /* zamknuté stanice vynechá aj hra */ W.add(H[i] || d.e.map((_, k) => net.edges[d.g + k]), d); });
const kde = (x, z) => { const a = net.X(194000000), k = (net.X(194100000) - a) / 1e5, b = net.Z(487000000), l = (net.Z(487100000) - b) / 1e5; return ((487000000 + (z - b) / l) / 1e7).toFixed(6) + ',' + ((194000000 + (x - a) / k) / 1e7).toFixed(6); };
export { W, net, idx, D, js, kde, volneMiesto, vnutri };
