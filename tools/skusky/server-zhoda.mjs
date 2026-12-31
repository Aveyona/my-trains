// Stojí a ide vlak na serveri premávky presne tam, kde v hre? Berie hotový zostavený program servera (nie zdroj) a hru z src/ai.js.
// node tools/skusky/server-zhoda.mjs [program servera] [priečinok s grafikon.json, trate.json, zastavenia.json]
// Bez programu ho najprv zostav: server/premavka/zostav.sh. So starším programom ukáže, o koľko sa líši.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), [prog = path.join(R, 'server/premavka/zostavene/premavka.mjs'), dat = path.join(R, 'assets')] = process.argv.slice(2), J = (n) => JSON.parse(fs.readFileSync(path.join(dat, n), 'utf8')), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'zhoda-'));
let zle = 0; const ok = (a, s) => { console.log((a ? 'OK  ' : 'ZLE ') + s); if (!a) zle++; };
// triedy priamo z hotového programu: úsek od prvého súboru hry po živé polohy
const txt = fs.readFileSync(prog, 'utf8'), od = txt.indexOf('// src/moje.js'), po = txt.indexOf('// server/premavka/zive.mjs'); if (od < 0 || po < od) throw new Error('program má iné zloženie'); console.log('program', (/VER = "([\d.]+)"/.exec(txt) || [])[1]);
const { Grafikon, VlakyNaTrati } = new Function(txt.slice(od, po) + '\nreturn { Grafikon, VlakyNaTrati };')();
fs.writeFileSync(path.join(TMP, 'v.mjs'), `import ${JSON.stringify(path.join(R, 'src/world.js'))}; /* poradie načítania ako v hre */ export { AiVlaky } from ${JSON.stringify(path.join(R, 'src/ai.js'))}; export { StojAi } from ${JSON.stringify(path.join(R, 'src/stoj-ai.js'))};`);
const nic = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : k === 'length' ? 0 : nic), set: () => true, apply: () => nic, construct: () => nic }); globalThis.window ||= { MYTN_CONFIG: {}, addEventListener() {} }; globalThis.document ||= { createElement: () => nic, addEventListener() {} }; for (const k of ['matchMedia', 'localStorage', 'location', 'Image', 'Audio', 'AudioContext', 'Path2D', 'OffscreenCanvas', 'Worker', 'screen', 'indexedDB', 'MutationObserver', 'ResizeObserver', 'HTMLElement', 'addEventListener', 'requestAnimationFrame']) globalThis[k] ??= nic; // hra sa len načíta, nič nekreslí
await build({ entryPoints: [path.join(TMP, 'v.mjs')], bundle: true, platform: 'node', format: 'esm', outfile: path.join(TMP, 'hra.mjs'), logLevel: 'error', nodePaths: [path.join(R, 'node_modules')], loader: { '.png': 'dataurl', '.jpg': 'dataurl' } });
const { AiVlaky, StojAi } = await import(pathToFileURL(path.join(TMP, 'hra.mjs'))); fs.rmSync(TMP, { recursive: true });
const X = J('trate.json'), Q = J('zastavenia.json'), G = new Grafikon(J('grafikon.json')), t0 = Date.parse('2026-12-31T07:00:00+01:00'); let now = t0; Date.now = () => now; G.trate = X; G.dnes(now); G.zmena = true; G.krok(now); const V = new VlakyNaTrati(G, X, Q), HS = new StojAi(Q, X);
// 1. každé zastavenie každého vlaku: posun, ktorý počíta server, a posun, ktorý počíta hra
let n = 0, r1 = 0, r5 = 0, naj = 0, kto = '', sum = 0; for (const T of G.V) for (let i = 0; i < T.Z.length; i++) { const L = /^(Pn|Sl)/.test(T.cislo) ? 200 : 110, d = Math.abs(V.sto.vStanici(T, i, L) - HS.vStanici(T, i, L)); n++; sum += d; if (d > 0.1) r1++; if (d > 5) r5++; if (d > naj) { naj = d; kto = `${T.cislo}, zastávka ${i + 1}`; } }
ok(naj < 0.1, `miesto státia: ${n} zastavení, iných ${r1}, o viac ako 5 m ${r5}, najviac ${naj.toFixed(1)} m${kto ? ' (' + kto + ')' : ''}, priemer ${(sum / n).toFixed(2)} m`);
// 2. čelo vlaku na trati v čase: hra (AiVlaky.sled) a server (cely) nad tými istými dĺžkami koľají
const E = []; for (const u of X.u) if (u) for (let k = 2; k < u.length; k += 2) E[u[k] >> 1] = { len: u[k + 1] }; const hra = { trate: X, h: { net: { edges: E, zu: (e, v) => v / 1e5 * E[e].len } }, stojT: () => HS };
let m = 0, vz = 0, zl = 0, inde = 0; for (let k = 0; k < 24; k++) { now = t0 + k * 30 * 60000 + k * 7000; G.krok(now); for (const T of G.V) { const p = G.poloha(T, now); if (!p || !T.S) continue; const c = V.cely(T, now); if (!c || !c.K.length) continue; const pol = /^(Pn|Sl)/.test(T.cislo) ? 100 : 55, s = AiVlaky.prototype.sled.call(hra, T, p, pol * 2); if (!s) continue; const z = s.K.findIndex((q, i) => q[0] === c.K[0][0] && q[1] === c.K[0][1] && c.K.slice(0, 3).every((w, j) => !s.K[i + j] || s.K[i + j][0] === w[0])); if (z < 0) { inde++; continue; } const d = Math.abs(s.x - s.K.slice(0, z).reduce((a, q) => a + q[2], 0) - (c.x - pol)); m++; if (d > 5) zl++; vz = Math.max(vz, d); } }
ok(m > 1000 && vz < 3 /* dĺžky v sledoch sú na celé metre */, `poloha počas jazdy a státia: ${m} porovnaní, o viac ako 5 m ${zl}, najviac ${vz.toFixed(2)} m, neporovnaných ${inde}`);
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exitCode = zle ? 1 : 0;
