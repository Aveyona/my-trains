// Rovnaké značky tesne pri sebe na všetkých tratiach: node tools/kontrola-dvojic.mjs [výstup.json]
// Načíta celú sieť do skutočného sveta hry (src/world.js bez kreslenia) a každú značku umiestni skutočným pravidlom (volneMiesto v src/znacky.js).
// Chyba = dve značky toho istého druhu, hodnoty a smeru do 14 m od seba v tom istom páse popri koľaji (naprieč do 2,2 m). Dvojice po stranách dvoch koľají a pre opačné smery sú v poriadku.
// Pri chybe skončí kódom 1. Domy z mapy a stožiare tu nie sú, tie overuje tools/kontrola.py v prehliadači.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { build } from 'esbuild';
import path from 'node:path';
const R = path.resolve(import.meta.dirname, '..'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
globalThis.fetch = async (u) => { const f = String(u).split('?')[0].replace(/^\//, ''); try { const t = readFileSync(path.join(R, f), 'utf8'); return { ok: true, json: async () => JSON.parse(t) }; } catch (e) { return { ok: false, json: async () => null }; } };
const nic = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : nic), apply: () => nic, construct: () => nic, set: () => true }); // plátna a obrázky sa tu nekreslia
for (const k of ['document', 'window', 'location', 'localStorage', 'matchMedia', 'Image', 'addEventListener']) if (!(k in globalThis)) globalThis[k] = nic;
globalThis.MYTN_CONFIG = { korytnica: { zap: 1, ma: 1 } }; // skontroluje sa aj zamknutá Korytnička
const kod = `export { World } from './src/world.js'; export { Net } from './src/net.js'; export { volneMiesto } from './src/znacky.js'; export { doplnOdhad } from './src/navestidla-odhad.js'; export { nacitajZastavenia } from './src/zastavenie.js';`;
const v = await build({ stdin: { contents: kod, resolveDir: R, loader: 'js' }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
const { World, Net, volneMiesto, doplnOdhad, nacitajZastavenia } = await (async () => { const d = mkdtempSync(path.join(tmpdir(), 'dvojice-')), f = path.join(d, 'svet.mjs'); writeFileSync(f, v.outputFiles[0].contents); try { return await import(f); } finally { rmSync(d, { recursive: true }); } })();
const idx = js('assets/siet/index.json'), net = new Net(idx, 'assets/siet/', ''); net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {};
const Z = await nacitajZastavenia('assets/siet/'), W = Object.create(World.prototype); Object.assign(W, { net, loaded: new Map(), lamps: [], obr: new Map() }); W.zahod = () => {}; W.reset(); W.predlohy = () => {}; W.svetlaBudovy = () => {};
const ODH = js('assets/navestidla-odhad.json'), D = idx.c.map(([nm]) => doplnOdhad(js(`assets/siet/${nm}.json`), ODH)), H = D.map((d) => net.add(d)); D.forEach((d, i) => { d.pl = d.pl.filter((p) => net.stations[p.s]); /* zamknuté stanice vynechá aj hra */ W.add(H[i] || d.e.map((_, k) => net.edges[d.g + k]), d); });
const kde = (x, z) => { const a = net.X(194000000), k = (net.X(194100000) - a) / 1e5, b = net.Z(487000000), l = (net.Z(487100000) - b) / 1e5; return ((487000000 + (z - b) / l) / 1e7).toFixed(6) + ',' + ((194000000 + (x - a) / k) / 1e7).toFixed(6); };
const G = new Map(), V = [], P = {}, bez = {}, spolu = {}; for (const c of W.pieces.values()) for (const z of c.zn) { if (z.t === 'a') continue; P[z.t] = (P[z.t] || 0) + 1; const [m, , , jedna] = volneMiesto(W, z, z.t === 's' ? 2.75 : 2.45); if (!m) { const o = jedna ? spolu : bez; o[z.t] = (o[z.t] || 0) + 1; continue; } V.push({ ...z, X: m[0], Z: m[1] }); }
for (const q of V) { const k = Math.floor(q.X / 14) + ',' + Math.floor(q.Z / 14); if (!G.has(k)) G.set(k, []); G.get(k).push(q); }
const zle = {}, vedla = {}; let n = 0; for (const q of V) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const r of G.get(Math.floor(q.X / 14) + a + ',' + (Math.floor(q.Z / 14) + b)) || []) {
  if (r === q || r.t !== q.t || r.v !== q.v || r.fx * q.fx + r.fz * q.fz < 0.7 || (q.X - r.X || q.Z - r.Z) < 0) continue; const x = q.X - r.X, z = q.Z - r.Z; if (Math.hypot(x, z) > 14) continue; const np = Math.abs(x * q.fz - z * q.fx);
  if (np < 2.2) { n++; (zle[q.t] || (zle[q.t] = [])).push([kde(q.X, q.Z), q.v, +Math.hypot(x, z).toFixed(1), +np.toFixed(1)]); } else vedla[q.t] = (vedla[q.t] || 0) + 1; }
console.log('značiek v údajoch', P, '\nbez miesta', bez, '\nspoločná s vedľajšou koľajou', spolu, '\nkaždá koľaj svoju (v poriadku)', vedla); console.log('ROVNAKÉ PRI SEBE', n); for (const [t, l] of Object.entries(zle)) console.log(' ', t, l.length, l.slice(0, 6).map((q) => q.join(' ')).join(' | '));
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(zle)); process.exit(n ? 1 : 0);
