// Zvolen osobná stanica: trojpodlažné krídlo s názvom na streche, vysoká kamenná hala s pásmi zvislých okien a vlnitou škrupinovou strechou, nízke krídla a prestrešené nástupište.
// Pôdorys je z OpenStreetMap, vzhľad od koľají aj od mesta podľa verejných fotografií. Rozdelenie okien je zjednodušené, znak železníc je vynechaný.
// Os x = juhozápad pozdĺž koľají, z = od koľají na severozápad k mestu (koľaj je na -12,8), počiatok je severovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.4, KA = 0xd6d1c4, SV = 0xe9e6dc, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: KA, SOK: 0x8f897d, vs: 0.8, RAM: 0x57504a, LEM: 0xc3bdae, DR: 0x4a4038, SK: 0x35434a }, textMat), { b, okno, dvere } = S, q2 = (p, q, r, s, c) => { b.quad(p, q, r, s, c); b.quad(s, r, q, p, c); };
  // trojpodlažné krídlo
  { const x1 = 59.7, z1 = 14.8, h = F + 12.4; S.stena(0, x1, 0, z1, h); S.plocha(0, x1, 0, z1, h, { pe: 0.5, h: 0.4 }); for (const y of [2.3, 6.1, 9.9]) { for (const [d, k] of [['N', 0], ['S', z1]]) S.rad(d, k, 1, 59, F + y, 1.35, 1.9, 19); for (const z of [3.4, 11.4]) okno('Z', 0, z, F + y, 1.35, 1.9); if (y > 3) { dvere('Z', 0, 7.4, 1.4, 2.4, { sklo: 1, y: F + y - 1.2 }); b.box(-0.6, F + y - 1.3, 7.4, 1.2, 0.16, 3, 0xb9b3a4); S.zabradlie([[-1.1, 6], [-1.1, 8.8]], { y: F + y - 1.2, c: 0x4a4a48, h: 1, n: 0.4 }); } } b.box(x1 / 2, F + 4.2, z1 / 2, x1 + 0.14, 0.18, z1 + 0.14, 0xb9b3a4);
    const T = 'ZVOLEN'; for (let i = 0; i < 6; i++) S.tab(T[i], 1.2, 1.5, 15.4 - i * 1.7, h + 1.5, 0.3, PI, { bg: '#eceae2', fg: '#2f5fa8' }); S.tab('OSOBNÁ STANICA', 7.6, 0.75, 1.4, h + 1.15, 0.3, PI, { bg: '#eceae2', fg: '#2f5fa8' }); b.box(6.8, h + 0.62, 0.4, 20, 0.12, 0.12, 0x6d7276); S.tab('ZVOLEN', 5, 1.2, -0.12, h - 0.75, 7.4, -PI / 2, { bg: '#eceae2', fg: '#2f5fa8' }); }
  // nízke krídla pri koľajach a vysoká hala
  S.stena(59.7, 115.8, 0, 18.8, F + 5.2); S.plocha(59.7, 115.8, 0, 18.8, F + 5.2); S.stena(115.8, 170.1, 5.7, 18.5, F + 5.2); S.plocha(115.8, 170.1, 5.7, 18.5, F + 5.2); S.stena(66, 78.8, 18.8, 30, F + 5); S.plocha(66, 78.8, 18.8, 30, F + 5);
  { const x0 = 78.8, x1 = 115.5, z0 = 18.8, zh = 45, ze = 53.6, h = F + 13.4, n = 7; S.stena(x0, x1, z0, zh, h); S.stena(x0, x1, zh, ze, F + 5); S.plocha(x0, x1, zh, ze, F + 5, { pe: 0.6, h: 0.45 }); b.box((x0 + x1) / 2, h + 0.15, (z0 + zh) / 2, x1 - x0 + 0.8, 0.5, zh - z0 + 0.8, SV);
    // škrupinové vlny naprieč halou
    { const w = (zh - z0) / n, K = 8; for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) { const P = (q) => [z0 + w * (i + q / K), h + 0.4 + Math.sin(PI * q / K) * 1.25], [a, y] = P(k), [c, v] = P(k + 1); q2([x0 - 0.4, y, a], [x1 + 0.4, y, a], [x1 + 0.4, v, c], [x0 - 0.4, v, c], 0xc9c5b8); for (const x of [x0 - 0.3, x1 + 0.3]) S.stit([[x, h + 0.38, a], [x, h + 0.38, c], [x, v, c], [x, y, a]], KA); } }
    for (let i = 0; i < 8; i++) { const x = x0 + 5.2 + i * 3.76; b.box(x, F + 9.3, zh + 0.03, 2.3, 7, 0.1, 0x3d4c53); for (const q of [-0.4, 0.4]) b.box(x + q, F + 9.3, zh + 0.1, 0.07, 7, 0.06, 0x6d7276); for (let y = 6.6; y < 12.6; y += 1) b.box(x, F + y, zh + 0.1, 2.3, 0.06, 0.06, 0x6d7276); } for (let i = 0; i <= 8; i++) b.box(x0 + 3.3 + i * 3.76, F + 9.3, zh + 0.3, 0.7, 7.6, 0.6, SV); for (const [d, x] of [[-1, x0], [1, x1]]) for (let i = 0; i < 7; i++) { const z = z0 + 2 + i * 3.7; b.box(x + d * 0.03, F + 9.3, z, 0.1, 7, 1.9, 0x3d4c53).box(x + d * 0.25, F + 9.3, z + 1.85, 0.5, 7.6, 0.6, SV); for (let y = 6.6; y < 12.6; y += 1) b.box(x + d * 0.1, F + y, z, 0.06, 0.06, 1.9, 0x6d7276); }
    for (let i = 0; i < 9; i++) { const x = x0 + 2.4 + i * 4; i > 2 && i < 6 ? dvere('S', ze, x, 2.6, 2.9, { sklo: 1 }) : okno('S', ze, x, F + 2.4, 2.4, 2.2, { n: 2 }); } S.krov(88, 106.4, ze - 0.2, ze + 3.4, F + 3.9, { l: SV, pod: 0xb9b3a4, st: 0xb9b3a4, Z: [ze + 2.9], k: 4.4, r: 0.22 }); S.tab('ZVOLEN OSOBNÁ STANICA', 13, 1, 97.2, F + 6, ze + 0.7, 0, { bg: '#d6d1c4', fg: '#2f5fa8' }); S.rad('S', 30, 67, 78, F + 2.4, 1.8, 1.9, 4); }
  for (let i = 0; i < 16; i++) { const x = 61.8 + i * 3.45; i % 5 === 2 ? dvere('N', 0, x, 2, 2.8, { sklo: 1 }) : okno('N', 0, x, F + 2.4, 1.8, 2); } S.rad('N', 5.7, 117, 169, F + 2.4, 1.8, 2, 14); S.rad('S', 18.5, 117, 169, F + 2.4, 1.8, 2, 14); for (const z of [9, 14]) okno('V', 170.1, z, F + 2.4, 1.6, 1.8);
  // prestrešené prvé nástupište
  S.krov(58, 170, -7, -0.05, F + 4.2, { l: 0x8f897d, c: 0x6b665d, pod: 0xa39d90, st: 0x5a5650, Z: [-5.4], k: 7, h: 0.5, r: 0.16 }); for (const [x, s] of [[58, -1], [170, 1]]) S.tab('ZVOLEN', 4, 0.95, x + s * 0.1, F + 3.65, -3.6, s * PI / 2, { bg: '#2549a0' }); for (let i = 0; i < 10; i++) S.lavicka(66 + i * 10.6, -0.9, { w: 2.2 }); for (const x of [72, 104, 140]) S.kos(x, -4.6); S.lavicka(20, -0.9, { w: 2.2 }); S.lavicka(40, -0.9, { w: 2.2 });
  S.dlazba(-1, 171, -10.4, 0.1, { c: 0x9b958a, k: 3 }); S.dlazba(79, 115.5, 53.6, 60, { c: 0x9b958a, k: 3 }); for (const x of [12, 34, 52]) S.nizka(x, F, -8.6, -1, 5); return S.von();
}
export const zvolen = {
  nazov: 'Zvolen osobná stanica', p: [191215272, 485703179], os: [-0.82368, 0.56705], podlazia: 3, zem: 0.28,
  casti: [[-1.2, 59.7, 0, 14.8], [59.7, 115.8, 0, 18.8], [115.8, 170.1, 5.7, 18.5], [78.8, 115.5, 18.8, 57], [66, 78.8, 18.8, 30]], obrys: [[0, 0], [115.8, 0], [170, 5.7], [170, 18.5], [115.4, 18.5], [115.4, 54.6], [78.8, 54.6], [78.8, 18.8], [59.7, 14.8], [0, 14.8]], plocha: [-3, 172, -10.6, 60], stred: [85, 12], dosah: 60,
  perony: { dlazba: 0x9b958a, hrana: 0xaaa294, bok: 0x736c60, pas: [0xe6c43a, 0x9b958a], krok: 1.2 }, dlazba: [-1, 171, -10.4, 0, F], postav,
};
