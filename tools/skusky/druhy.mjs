// Vidí vodič pomocníka, ktorý nastúpil do jeho vlaku? Kto sa vezie, nie je v zozname vlakov, a bez neho sa vodičovi neotvoria úlohy pre dvoch.
// Celá cesta na skutočnom kóde: pomocník nastúpi (src/nastup-mapa.js), jeho hra ohlási, kde je (src/kamarat.js), odpoveď skladá mytn_sync (druhy.php) a vodič ju číta (src/spolocne.js).
// node tools/skusky/druhy.mjs   (bez prehliadača, pár sekúnd)
import { build } from 'esbuild'; import { execFileSync } from 'node:child_process'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const R = path.resolve(import.meta.dirname, '../..'), von = `/tmp/druhy-skuska-${process.pid}.mjs`; await build({ stdin: { contents: "export { Spolocne, ROLE } from './spolocne.js'; export { Kamarat } from './kamarat.js'; export { NastupMapa } from './nastup-mapa.js';", resolveDir: path.join(R, 'src') }, bundle: true, format: 'esm', platform: 'node', outfile: von, logLevel: 'error' });
const { Spolocne, ROLE, Kamarat, NastupMapa } = await import(pathToFileURL(von)); const nic = () => new Proxy(function () {}, { get: (t, k) => (k === 'then' || k === Symbol.toPrimitive ? undefined : nic()), apply: () => undefined });
/** čo pošle hra pomocníka po nástupe do vlaku hráča 1 */
const ohlasi = async (rola, ukaz) => {
  const S = { run: 1, sleduj: 0, vezie: null, flip: 1 }, on = { ukaz, h: { spol: { d: { s: 1, vediem: 0, rola } } }, pozriZ: async () => { S.sleduj = 1; }, sync: async () => {} }, kam = Object.assign(Object.create(Kamarat.prototype), { chce: 0, h: { S, online: () => on, spoluhr: { moj: () => 'h' + S.sleduj, miesto: () => ['h1', 1, 0.7, 2.5, 2.4, 1, 0], poloha: () => null } } }); on.h.kam = () => kam;
  const n = new NastupMapa(new Proxy({ S, online: () => on, cfg: { profil: { vycvik: { spr: 1 } } }, vlak: { osob: 1, voz: [], V: {} }, spec: () => ({ rucna: 1 }), sprH: { zacni() {}, koniec: async () => {} } }, { get: (t, k) => (k in t ? t[k] : nic()) })); await n.nastup('h1', rola); if (S.sleduj !== 1) throw new Error('nenastúpil: ' + rola); return kam.stav();
};
const VEZ = {}; for (const r of Object.keys(ROLE)) if (!['vypravca', 'posunovac', 'banik'].includes(r)) VEZ[r] = [await ohlasi(r, 1), await ohlasi(r, 0)];
const odp = JSON.parse(execFileSync('php', [path.join(import.meta.dirname, 'druhy.php'), JSON.stringify(VEZ)], { maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'inherit'] }));
const vidi = (o) => { const s = Object.create(Spolocne.prototype); s.d = o.spol; s.h = { on: () => ({ hraci: o.hraci }) }; const q = s.druhy(); return q ? [q.id, typeof q.d.v, typeof q.d.stoji].join() : null; };
const TU = ['2,number,number', '1,number,number'], MA = { caka: TU, vezie: TU, skryty: TU, inde: [null, TU[1]], prec: [null, null] }; let zle = 0;
for (const [rola, o] of Object.entries(odp)) for (const [k, [v, p]] of Object.entries(MA)) {
  const V = vidi(o[k].vodic), P = k === 'prec' ? null : vidi(o[k].pomocnik), ok = V === v && P === p; if (!ok) zle++; console.log(ok ? 'ok  ' : 'ZLE ', rola, k, ok ? '' : JSON.stringify({ vodic: V, pomocnik: P, vez: VEZ[rola] }));
}
if (!Object.keys(odp).length) zle++; console.log(zle ? `CHYBY: ${zle}` : 'bez chýb'); process.exit(zle ? 1 : 0);
