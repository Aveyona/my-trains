// Ľubochňa: kúpeľná stanica s hrazdenou halou, štítovým rizalitom s vyrezávaným lemom a drevenou vežičkou.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Zadná strana je zjednodušená.
// Os x = juh pozdĺž koľají, z = od koľají na západ (prvá koľaj je na -3,8), počiatok je severovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xe0bf74, HN = 0x57372a, KR = 0x7a4d3e, BI = 0xece6d6, CR = 0x7d2f2a, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9b8a70, vs: 0.6, RAM: HN, KR, LEM: HN, DR: CR, OD: 0x5a4034 }, textMat), { b, okno, dvere } = S, W = 32.7, D = 11.3, A = 12.1, B = 20.6, Z0 = 2.7, Z1 = 9, E = F + 4.1, R = F + 7.8, T = nazov.toUpperCase();
  S.stena(0, W, Z0, Z1, E); S.sedlo(0, 0, W, Z0, Z1, E, R - 0.6, { pe: 1, pr: 0.8 });
  // hrazdená hala vpravo pri pohľade od koľají
  { const k = 2.62, t = (x0, y0, x1, y1, r = 0.07) => b.rod([x0, F + y0, k], [x1, F + y1, k], r, BI, 4); b.box(6, F + 2.1, 2.64, 11.8, 3.9, 0.1, CR); const P = [0.2, 2.2, 4.1, 6, 7.9, 9.8, 11.8]; for (const x of P) b.box(x, F + 2.1, k, 0.16, 4, 0.12, BI); for (const y of [0.2, 1.25, 3.1, 4]) b.box(6, F + y, k, 11.7, 0.14, 0.12, BI); for (let i = 1; i < P.length; i++) { const a = P[i - 1], c = P[i]; t(a, 3.1, c, 4); t(a, 4, c, 3.1); if (i === 2 || i === 5) { dvere('N', 2.56, (a + c) / 2, 1.4, 2.7, { sklo: 1, c: CR, r: BI }); continue; } t(a, 0.2, c, 1.25); okno('N', 2.56, (a + c) / 2, F + 2.15, 1.4, 1.6, { n: 3, c: BI, par: 0 }); } }
  // rizalit so štítom, vyrezávaný lem, veľké okno
  { const m = (A + B) / 2, y = F + 4.3; S.stena(A, B, 0, D, y); S.sedlo(1, 0, D, A, B, y, F + 8.3, { pe: 1, pr: 1 }); okno('N', 0, m, F + 2.2, 2.9, 2.2, { n: 4, c: HN }); for (const s of [-1, 1]) { b.rod([m + s * 4.4, y - 0.7, -0.9], [m, F + 8.1, -0.9], 0.1, HN, 5); b.rod([m + s * 3, y + 0.5, -0.86], [m, y + 1.2, -0.86], 0.08, HN, 4); for (let i = 0; i < 5; i++) { const u = 0.7 + i * 0.7; b.rod([m + s * u, y + 0.6, -0.84], [m + s * (u - 0.45), y + 0.6 + (3.2 - u) * 0.75, -0.84], 0.05, BI, 4); } } b.box(m, y + 0.5, -0.88, 6.2, 0.16, 0.12, HN); b.box(m, y + 1.6, -0.02, 1, 0.9, 0.06, 0x3a2f28); okno('S', D, m, F + 2.2, 2, 1.9, { n: 3 }); S.tab(T, 3.4, 0.65, m, F + 3.95, -0.1, PI, { bg: '#ece6d6', fg: '#4a332a' });
    // vežička
    const z = 5.8, h = F + 8; b.box(m, h + 0.5, z, 2, 1.8, 2, HN).box(m, h + 1.45, z, 2.3, 0.14, 2.3, BI); for (const a of [-0.9, 0.9]) for (const c of [-0.9, 0.9]) b.box(m + a, h + 2.1, z + c, 0.14, 1.3, 0.14, BI); b.box(m, h + 2.1, z, 1.2, 1.2, 1.2, 0x6b4636); const v = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]; for (let i = 0; i < 4; i++) { const p = v[i], q = v[(i + 1) % 4]; S.stit([[m + p[0], h + 2.7, z + p[1]], [m + q[0], h + 2.7, z + q[1]], [m, h + 5.2, z]], KR); } b.rod([m, h + 5, z], [m, h + 5.9, z], 0.05, HN, 5); }
  for (const x of [23, 26.4, 30]) okno('N', Z0, x, F + 2, 1.1, 1.5); for (const z of [5.8]) { okno('V', W, z, F + 2, 1.1, 1.5); okno('Z', 0, z, F + 2, 1.1, 1.5); } for (const x of [2.4, 6, 9.6, 23, 26.4, 30]) x === 6 ? dvere('S', Z1, x, 1.5, 2.5, { sklo: 1 }) : okno('S', Z1, x, F + 2, 1.1, 1.6); S.komin(25, 5, R - 1, R + 1, { c: 0x8f4f3c }); for (const x of [3.2, 10.6]) S.lavicka(x, 1.9, { w: 2, c: 0xc9a03a }); b.box(21.5, F + 0.9, 2.2, 1.4, 1.8, 0.6, 0x8d9498);
  S.dlazba(-0.8, W + 0.6, -1.4, Z0, { c: 0x9b917f }); S.jz(37, 0, -0.6, -1); S.jz(-5, 0, -0.6, -1); return S.von();
}
export const lubochna = {
  nazov: 'Ľubochňa', p: [191719927, 491271696], os: [-0.02143, 0.99977], podlazia: 1, zem: 0.25,
  casti: [[0, 32.7, 2.5, 9.3], [12, 20.6, 0, 11.3]], obrys: [[0, 2.5], [12, 2.5], [12, 0], [20.5, 0], [20.5, 2.7], [32.7, 2.7], [32.7, 9.4], [20.7, 11.3], [12.2, 11.3], [0, 8.7]], plocha: [-2, 34.5, -1.5, 13], stred: [16, 6], dosah: 60,
  perony: { dlazba: 0x968c7b, hrana: 0xa89e8a, bok: 0x6b6458, pas: [0xe6e0cf, 0x8a806f], krok: 1.2 }, dlazba: [-0.8, 33.3, -1.4, 2.7, F], postav,
};
