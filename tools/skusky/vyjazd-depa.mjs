// Výjazd z depa pre všetky haly naraz, bez kreslenia: rušeň sa zmestí do haly, nájde sa koľaj pre vozne a cesta k nim, a potom po nej rušeň aj naozaj prejde.
// node tools/skusky/vyjazd-depa.mjs [dĺžka rušňa] [počet vozňov] [časť názvu stanice]   Bez chýb skončí s kódom 0.
import { readFile, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), cit = async (f) => JSON.parse(await readFile(path.join(R, 'assets', f), 'utf8'));
const o = await build({ stdin: { contents: "import './src/modely/stavby/index.js'; export * from './src/vyjazd-cesta.js'; export { Net } from './src/net.js'; export { Napatie } from './src/napatie.js'; export { DEPA_STAVBY } from './src/modely/stavby/depa.js';", resolveDir: R }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error', loader: { '.glsl': 'text' } });
globalThis.fetch = async (u) => { try { const t = await readFile(path.join(R, u.split('?')[0]), 'utf8'); return { ok: true, json: async () => JSON.parse(t) }; } catch { return { ok: false, status: 404 }; } };
const nic = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : nic), apply: () => nic, construct: () => nic, set: () => true }); for (const k of ['document', 'window', 'Image']) globalThis[k] = nic; // moduly stavieb si pri načítaní kreslia textúry
const F = path.join(os.tmpdir(), `vyjazd-${process.pid}.mjs`); await writeFile(F, o.outputFiles[0].contents); const { Net, Napatie, DEPA_STAVBY, naplanuj, zaznamVoznov, BEZ_VYJAZDU } = await import('file://' + F); await rm(F);
const L = +process.argv[2] || 17, N = process.argv[3] === undefined ? 6 : +process.argv[3], kde = process.argv[4] || '', net = new Net(await cit('siet/index.json'), 'assets/siet/', ''); net.nap = new Napatie(await cit('napatie.json'));
const ide = new Set(); for (const u of (await cit('trate.json')).u) for (let k = 2; u && k < u.length; k += 2) ide.add(u[k] >> 1);
const H = { hlavna: (e) => ide.has(e), obsad: new Set((await cit('odstavene.json')).s.map((q) => q[0])), haly: new Set(DEPA_STAVBY.flatMap((m) => m.hrany)), nap: null, rz: +(process.env.RZ || 1435) }; let zle = 0, posl = '';
for (const m of DEPA_STAVBY) {
  if (m.druh !== 'depo' || !m.stanica.includes(kde)) continue; if (posl !== m.stanica) { posl = m.stanica; net.setOrigin(net.stations.find((s) => s.name === posl)); await net.load(0, 0, 4500, () => {}); } net.state.clear();
  const t0 = performance.now(), b = L * 0.31, q = naplanuj(net, m, { L, b, n: m.lr ? 0 : N, D: (n) => n * 24.5 }, H), ms = Math.round(performance.now() - t0), i = DEPA_STAVBY.indexOf(m), bez = BEZ_VYJAZDU.has(m.p.join()); if (bez) { if (q) { zle++; console.log('ZLE', i, m.stanica, 'dá sa vyjsť, vymaž ju z BEZ_VYJAZDU'); } continue; } if (q && q.toc) for (const [k, u] of Object.entries(q.toc)) net.natocMost(net.toc.get(+k), u, true); if (!q) { zle++; console.log('ZLE', i, m.stanica, m.p.join(), 'nič sa nenašlo', ms + ' ms'); continue; }
  // jazda po návode: výhybky sa stavajú pred každým úsekom, rušeň ide predkom alebo zadkom presne toľko, koľko návod hovorí
  const l = { e: q.e, s: q.s, d: q.d }, z = { e: q.e, s: q.s, d: q.d }; net.move(z, -2 * b); let ok = '', prvy = 1; const kon = (sg) => (sg > 0 ? l : z);
  for (const u of q.t.U) { for (const [k, j] of u.sw) net.state.set(k, j); const c = kon(u.sg), ho = { ...c, d: c.d }, m1 = net.move(c, u.sg * u.m); if (Math.abs(Math.abs(m1) - u.m) > 0.6 + (prvy ? 0 : 2 * b)) ok = `úsek ${u.m.toFixed(0)} m, prešiel ${m1.toFixed(0)} z ${ho.e}`; const d = kon(-u.sg); Object.assign(d, c); net.move(d, -u.sg * 2 * b); prvy = 0; }
  const c = kon(q.t.U[q.t.U.length - 1].sg); if (q.voz) { const w = zaznamVoznov(net, q.voz, []); if (!q.voz.R.some((x) => x[0] === c.e)) ok = ok || `skončil na ${c.e}, nie pri vozňoch ${q.voz.R[0][0]}`; if (!net.edges[w.e]) ok = 'vozne mimo siete'; }
  if (ok) zle++; console.log(ok ? 'ZLE' : 'ok ', i, m.stanica, q.n < N && !m.lr ? `vozňov len ${q.n}` : '', q.voz ? 'vozne: ' + net.stations[q.voz.st].name + ' ' + q.voz.R.map((x) => x[0]).join('+') : 'trať', q.t.U.map((u) => (u.sg > 0 ? '→' : '←') + Math.round(u.m)).join(' '), ms + ' ms', ok);
}
console.log(zle ? 'chyby: ' + zle : 'všetko v poriadku'); process.exitCode = zle ? 1 : 0;
