// Vrútky: dlhá historická budova. Od západu nízke krídlo, vyšší priečny trakt so štítom, nízke krídlo, poschodová hlavná časť s výbežkom a dvomi štítmi k mestu, nízke krídlo.
// Rozloženie, výšky striech, prestrešenie prvého nástupišťa a dlhá strecha ostrovného nástupišťa sú zmerané z laserového skenovania a ortofotomozaiky (© ÚGKK SR, GKÚ, NLC, CC BY 4.0),
// vzhľad stien podľa verejných fotografií. Rozdelenie okien je zjednodušené, reklamy sú vynechané. ODHAD: stĺpy ostrovnej strechy, vnútorné členenie a miesto skúšobnej komisie.
// Os x = juhovýchod pozdĺž koľají, z = od koľají na juhozápad k mestu (prvá koľaj je na -9,9), počiatok je severný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.45, OM = 0xe3cda2, TE = 0x7d4338, KR = 0x6b4538, PI = Math.PI;
/** strecha ostrovného nástupišťa: od, do, kraj ku druhej koľaji, stred, kraj k ďalším koľajam */
const OST = [-101.5, 127, -20.6, -24.1, -27.6];
/** dvere skúšobnej komisie rušňovodičov: [strana, stena, stred, polovica šírky] */
export const KOMISIA = ['S', 15.3, 37.3, 0.85];
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: TE, vs: 0.9, RAM: 0x5f3f34, KR, LEM: 0x4d2f28, DR: 0x5a3328 }, textMat), { b, okno, dvere, na } = S, T = nazov.toUpperCase(), M = { bg: '#2f66b4' }, SVET = 0xb9c1bb;
  const ram = (d, k, x, y, w, h) => { na(d, k, x, y + h / 2 + 0.2, 0.05, w + 0.44, 0.16, 0.12, TE); okno(d, k, x, y, w, h, { c: 0x5f3f34 }); };
  /** tehlové pásy a nárožia; H = výška steny */
  const pas = (x0, x1, k, s, H) => { for (const [y, h] of H > 9 ? [[5.75, 0.22], [H - 0.25, 0.3]] : [[H - 0.25, 0.28]]) b.box((x0 + x1) / 2, y, k + s * 0.06, x1 - x0, h, 0.12, TE); for (const x of [x0 + 0.3, x1 - 0.3]) for (let y = 1.45; y < H - 0.5; y += 0.7) b.box(x, y, k + s * 0.05, 0.6, 0.34, 0.12, TE); };
  const oko = (x, y, k, s) => b.rod([x, y, k + s * 0.02], [x, y, k + s * 0.1], 0.6, TE, 20).rod([x, y, k + s * 0.08], [x, y, k + s * 0.14], 0.42, 0x2a2623, 20);
  // nízke krídla
  for (const [x0, x1] of [[9.8, 31], [43.6, 62.8], [107.5, 129.3]]) { S.stena(x0, x1, 0, 12, 6); S.sedlo(0, x0, x1, 0, 12, 6, 7.65, { pe: 0.4, pr: x0 < 10 || x1 > 129 ? 0.3 : 0, st0: x0 < 10, st1: x1 > 129 }); for (const [k, s] of [[0, -1], [12, 1]]) b.box((x0 + x1) / 2, 5.75, k + s * 0.06, x1 - x0, 0.26, 0.12, TE);
    const n = Math.round((x1 - x0) / 2.9); for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; for (const [d, k] of [['N', 0], ['S', 12]]) { if (d === 'S' && x > 45 && x < 62) continue; i % 5 === 3 ? dvere(d, k, x, 1.5, 2.9, { sklo: 1 }) : ram(d, k, x, F + 2.5, 1.2, 2.3); } } } for (const z of [3.4, 8.4]) { ram('V', 129.3, z, F + 2.5, 1.2, 2.2); ram('Z', 9.8, z + 1.4, F + 2.5, 1.2, 2); }
  S.stena(0, 9.8, 0.3, 5.5, 4.4); S.plocha(0, 9.8, 0.3, 5.5, 4.4, { c: TE, h: 0.25, pe: 0.2 }); for (const x of [2.5, 6.8]) okno('N', 0.3, x, F + 2.1, 1.2, 1.5);
  // priečny trakt so štítmi na obe strany, od mesta je v ňom skúšobná komisia
  S.stena(31, 43.6, -0.4, 15.3, 8.1); S.sedlo(1, -0.4, 15.3, 31, 43.6, 8.1, 11.5, { pe: 0.5, pr: 0.5 }); for (const [k, s, d] of [[-0.4, -1, 'N'], [15.3, 1, 'S']]) { pas(31, 43.6, k, s, 8.1); oko(37.3, 9.7, k, s); for (const x of [33.6, 37.3, 41]) ram(d, k, x, F + 6.1, 1.15, 1.7); for (const x of [33.6, 41]) ram(d, k, x, F + 2.3, 1.2, 2.2); } dvere('N', -0.4, 37.3, 1.5, 2.9, { sklo: 1 });
  dvere('S', KOMISIA[1], KOMISIA[2], KOMISIA[3] * 2, 2.7, { sklo: 1 }); S.tab('SKÚŠOBNÁ KOMISIA RUŠŇOVODIČOV', 5.2, 0.62, 37.3, F + 4.25, 15.44, 0, M); b.box(37.3, F + 3.3, 15.9, 2.8, 0.1, 1.2, 0x57504a); S.svetlo(35.1, F + 3.4, 15.34, 1); S.svetlo(39.5, F + 3.4, 15.34, 1);
  // hlavná poschodová časť
  const A = 62.8, B = 107.5, E = 10.9, Z1 = 12.6; S.stena(A, B, 0, Z1, E); S.sedlo(0, A, B, 0, Z1, E, 14.8, { pe: 0.7, pr: 0.4 }); pas(A, B, 0, -1, E); pas(A, B, Z1, 1, E);
  S.stena(79, 89.6, -0.6, 3, E + 0.2); S.sedlo(1, -0.6, 5.5, 79, 89.6, E + 0.2, 14.1, { pe: 0.3, pr: 0.5, st1: 0 }); oko(84.3, 12.4, -0.6, -1); // štít ku koľajam
  S.stena(79.5, 88.3, Z1, 15.4, 10.6); S.sedlo(0, 79.5, 88.3, 1, 15.4, 10.6, 15.5, { pe: 0.4, pr: 0, st0: 0, st1: 0, m: 7.5 }); // výbežok k mestu medzi dvomi štítmi
  for (const x0 of [71.6, 88.3]) { const x1 = x0 + 7.9, m = x0 + 3.95; S.stena(x0, x1, Z1, 17.2, 10.2); S.sedlo(1, 8, 17.2, x0, x1, 10.2, 12.75, { pe: 0.4, pr: 0.5, st0: 0 }); pas(x0, x1, 17.2, 1, 10.2); oko(m, 11.2, 17.2, 1); for (const x of [m - 1.9, m + 1.9]) { ram('S', 17.2, x, F + 7.2, 1.15, 2.1); ram('S', 17.2, x, F + 2.4, 1.2, 2.2); } ram(x0 < 80 ? 'Z' : 'V', x0 < 80 ? x0 : x1, 15, F + 7.2, 1.1, 2); }
  for (let i = 0; i < 17; i++) { const x = A + 1.35 + i * 2.62; for (const [d, k] of [['N', x > 79 && x < 89.6 ? -0.6 : 0], ['S', x > 79.5 && x < 88.3 ? 15.4 : Z1]]) { if (d === 'S' && k === Z1 && x > 71 && x < 96.9) continue; ram(d, k, x, F + 7.2, 1.1, 2.1); if (d === 'S' && (k !== Z1 || x < 72 || x > 96)) continue; i % 4 === 2 ? dvere(d, k, x, 1.5, 2.9, { sklo: 1 }) : ram(d, k, x, F + 2.3, 1.15, 2.2); } }
  for (const x of [81.2, 86.6]) ram('S', 15.4, x, F + 2.4, 1.2, 2.2); dvere('S', 15.4, 83.9, 2.4, 2.9, { sklo: 1 }); S.krov(80.6, 87.2, 15.4, 18, F + 3.5, { l: 0x57504a, c: 0x6b665d, pod: 0xa39c8d, st: 0x5a524b, Z: [17.5], k: 5.4, h: 0.3 }); S.tab(T, 3.8, 0.9, 83.9, F + 5.3, 15.5, 0, M); // hlavný vchod
  for (const [x, z, y] of [[36.4, 3, 11.4], [66.5, 2.2, 13.4], [80.5, 5.6, 15.6], [103.4, 2.2, 13.4], [97.5, 7, 15.4]]) S.komin(x, z, y - 2, y + 0.5, { c: 0x9b5a48, w: 0.8, d: 0.8 }); S.tab(T, 3.6, 0.8, 84.3, 6.35, -0.75, PI, M);
  // nízke prístavby k mestu
  S.stena(45.5, 61, 12, 15.9, 2.9); S.pult(45.2, 61.3, 12.05, 4, 16.3, 2.95, { c: 0x5a3b32, l: 0x4d2f28 }); for (const x of [48, 58.4]) ram('S', 15.9, x, F + 1.35, 1.2, 1.1); dvere('S', 15.9, 53.2, 1.4, 2.1, { sklo: 1 });
  S.stena(62.8, 71.4, Z1, 16.8, 5); S.plocha(62.8, 71.4, Z1, 16.8, 5, { c: TE, h: 0.3, pe: 0.2 }); for (const x of [64.6, 69.6]) ram('S', 16.8, x, F + 2.4, 1.6, 2); dvere('S', 16.8, 67.1, 2, 2.8, { sklo: 1 }); S.stena(97.4, B, Z1, 16.6, 2.7); S.plocha(97.4, B, Z1, 16.6, 2.7, { c: TE, h: 0.2, pe: 0.2 });
  // svetlá plechová strecha prvého nástupišťa na liatinových stĺpoch, voda steká k žľabu v strede
  S.pult(0, 129, -0.1, 5.45, -4.9, 5.08, { c: SVET, l: 0x8d9590, pod: 0xd8b8e0 }); S.pult(0, 129, -7.9, 5.3, -4.9, 5.08, { c: SVET, l: 0x8d9590, pod: 0xd8b8e0 }); b.box(64.5, 4.86, -4.9, 127.6, 0.26, 0.18, 0x5a4a3a); for (let i = 0; i <= 28; i++) { const x = 1.5 + i * 4.5; b.rod([x, F, -4.9], [x, 4.8, -4.9], 0.1, 0x4a4038, 8).rod([x, F, -4.9], [x, F + 0.5, -4.9], 0.17, 0x4a4038, 8); for (const s of [-1, 1]) b.rod([x, 4, -4.9], [x + s * 0.8, 4.75, -4.9], 0.05, 0x4a4038, 4).rod([x, 4, -4.9], [x, 4.98, -4.9 + s * 1.6], 0.05, 0x4a4038, 4); }
  S.tab(T, 3, 0.75, -0.1, 4.2, -3, -PI / 2, M); S.tab(T, 3, 0.75, 129.1, 4.2, -3, PI / 2, M); for (let i = 0; i < 12; i++) { const x = 6 + i * 10.6; S.svetlo(x, 4.75, -2.6); if (i % 2) S.lavicka(x + 2, -0.9, { w: 2.2 }); } for (const x of [26, 56, 96]) S.kos(x, -4.2);
  // dlhá strecha ostrovného nástupišťa
  { const [x0, x1, za, zs, zb] = OST, P = 0.5, H = 0x5c3d34, V = { c: 0x744b42, l: 0x5f3f37, pod: 0xd8b0e0 }; S.pult(x0, x1, za, 4.85, zs, 4.55, V); S.pult(x0, x1, zb, 4.85, zs, 4.55, V); b.box((x0 + x1) / 2, 4.32, zs, x1 - x0 - 0.6, 0.24, 0.2, H);
    const n = 25; for (let i = 0; i <= n; i++) { const x = x0 + 1.5 + i * (x1 - x0 - 3) / n; b.rod([x, P - 0.2, zs], [x, 4.3, zs], 0.11, H, 8).box(x, P + 0.15, zs, 0.42, 0.4, 0.42, 0x8f897e); for (const s of [-1, 1]) b.rod([x, 3.7, zs], [x, 4.5, zs + s * 2.4], 0.055, H, 4); if (i % 4 === 2) S.svetlo(x + 3, 4.3, zs); if (i % 5 === 1) for (const s of [0, PI]) S.tab(T, 3, 0.62, x + 4.4, 3.65, zs + (s ? -0.06 : 0.06), s, M);
      if (i % 3 === 1) for (const s of [-1, 1]) { b.box(x + 2.6, P + 0.45, zs + s * 0.4, 2, 0.06, 0.42, 0x6d4a34); for (const e of [-0.8, 0.8]) b.box(x + 2.6 + e, P + 0.21, zs + s * 0.4, 0.07, 0.42, 0.36, 0x3a3d3e); } if (i % 6 === 3) b.rod([x + 1, P, zs], [x + 1, P + 0.8, zs], 0.2, 0x3e5a48, 10); } }
  S.dlazba(-1, 129.5, -7.4, 0.3, { c: 0x9b9182, k: 3 }); S.dlazba(9.8, 108.4, 11.9, 18.2, { c: 0x9b9182, k: 3 }); for (const [x, z] of [[-25, -3], [140, -3]]) S.jz(x, 0, z, -1); return S.von();
}
export const vrutky = {
  nazov: 'Vrútky', p: [189234281, 491152748], os: [0.86152, 0.50772], podlazia: 2, zem: 0.28,
  casti: [[9.8, 129.3, 0, 12.6], [0, 9.8, 0.3, 5.5], [31, 43.6, -0.4, 15.3], [45.5, 61, 12, 15.9], [62.8, 71.4, 12.6, 16.8], [71.6, 96.2, 12.6, 17.2], [97.4, 107.5, 12.6, 16.6], [0, 129, -5.4, 0]], obrys: [[0, 0.3], [129.3, 0.3], [129.3, 12], [107.5, 12], [107.5, 16.6], [96.2, 17.2], [71.6, 17.2], [45.5, 16], [30.9, 15.3], [30.9, 12], [9.8, 12], [9.8, 5.5], [0, 5.5]], plocha: [-2, 131, -7.4, 19], stred: [62, 6], dosah: 60,
  perony: { dlazba: 0x9d9384, hrana: 0xa8a092, bok: 0x736c60, pas: [0xe6e2d6, 0x5f594f], krok: 1.2 }, dlazba: [-1, 129, -7.4, 0.3, F], postav,
};
