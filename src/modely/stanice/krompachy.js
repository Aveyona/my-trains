// Krompachy: vysoká hala s plochou strechou, pásom okien a prestrešením na celú dĺžku, na východe nízke krídla.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejnej fotografie. Strana od mesta je odhad podľa čela.
// Os x = východ pozdĺž koľají, z = od koľají na juh k mestu (prvá koľaj je na -10,8), počiatok je východný roh prestrešenia.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xb9b3a6, HN = 0x6a3a30, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8a857a, vs: 0.5, RAM: 0x7a3b32, OD: 0xc9c6bd, LEM: 0xa39e92, DR: 0x5a3028 }, textMat), { b, okno, dvere } = S, A = -37.8, B = -0.6, Z0 = 5.6, Z1 = 23.8, H = F + 9.2, T = nazov.toUpperCase();
  S.stena(A, B, Z0, Z1, H); S.plocha(A, B, Z0, Z1, H, { pe: 0.12, h: 0.22 }); S.komin(-4.5, 13, H, H + 1.3, { c: 0x9b5a45, w: 1.4, d: 1.1 });
  // pás okien na poschodí, písmená názvu, prízemie pod strechou
  for (let i = 0; i < 19; i++) { const x = B - 1.5 - i * 1.9; okno('N', Z0, x, F + 5.35, 1.2, 2.1, { n: 2, par: 0 }); okno('S', Z1, x, F + 5.35, 1.2, 2.1, { n: 2, par: 0 }); } b.box((A + B) / 2, F + 4.2, Z0 - 0.06, B - A, 0.12, 0.1, 0xd1ccc0).box((A + B) / 2, F + 6.5, Z0 - 0.06, B - A, 0.1, 0.1, 0xd1ccc0);
  { const n = T.length, w = 1; for (let i = 0; i < n; i++) S.tab(T[i], 0.86, 1.05, -22 - i * w, F + 7.75, Z0 - 0.1, PI, { bg: '#2f5f9e' }); } S.tab(T, 5, 0.9, B + 0.08, F + 6.6, 10.4, PI / 2, { bg: '#2b62b8' });
  for (let i = 0; i < 12; i++) { const x = B - 2 - i * 3.05, d = i === 3 || i === 4 || i === 8; for (const [s, k] of [['N', Z0], ['S', Z1]]) d ? dvere(s, k, x, 1.9, 2.6, { sklo: 1 }) : okno(s, k, x, F + 2, 1.9, 1.7, { n: 2 }); }
  for (const z of [9.6, 12, 14.4]) b.rod([B, F + 5.1, z], [B + 0.05, F + 5.1, z], 0.26, 0x35322d, 12); for (const x of [0, 0.45]) b.rod([B + 0.12, F + 3.6, 17 + x], [B + 0.12, H + 0.8, 17 + x], 0.025, 0x6d6a63, 4); for (let y = 4; y < 10; y += 0.4) b.rod([B + 0.12, F + y, 17], [B + 0.12, F + y, 17.45], 0.018, 0x6d6a63, 4);
  // ploché prestrešenie presahuje budovu na západ
  b.box(-35.1, F + 3.95, 2.9, 70.2, 0.24, 5.6, 0xd6d3ca).box(-35.1, F + 3.8, 2.9, 70, 0.08, 5.4, 0x8d877b).box(-35.1, F + 4.09, 2.9, 69.8, 0.05, 5.2, 0x5d5a54); for (let i = 0; i <= 14; i++) { const x = -0.8 - i * 4.9; b.box(x, F + 1.75, 0.9, 0.24, 4.1, 0.24, 0x7f7a70); if (x < A) b.box(x, F + 1.75, 5.2, 0.24, 4.1, 0.24, 0x7f7a70); }
  for (const x of [-6, -15, -24, -33, -45, -58]) { S.svetlo(x, F + 3.72, 3); S.lavicka(x + 2, 4.7, { w: 2.2 }); } S.kos(-10, 1.6, 0xb0aca2); S.kos(-28, 1.6, 0xb0aca2);
  // nízke krídla na východe
  S.stena(B, 29.1, 4.9, 16.7, F + 4); S.plocha(B, 29.1, 4.9, 16.7, F + 4, { c: 0x9b958a }); S.stena(29.1, 40.3, 2.9, 14.9, F + 3.4); S.plocha(29.1, 40.3, 2.9, 14.9, F + 3.4, { c: 0x9b958a }); for (let i = 0; i < 8; i++) { okno('N', 4.9, 2 + i * 3.5, F + 2.15, i % 3 ? 1.5 : 2.4, 1.7, { c: 0xe9e6dd }); okno('S', 16.7, 2 + i * 3.5, F + 2.15, 1.5, 1.7, { c: 0xe9e6dd }); } for (const x of [31.4, 34.6, 37.8]) okno('N', 2.9, x, F + 1.95, 1.8, 1.5, { c: 0xe9e6dd }); for (const z of [6, 11]) okno('V', 40.3, z, F + 1.95, 1.4, 1.4, { c: 0xe9e6dd });
  // kvetináče a lavičky pred krídlom, dlažba
  for (const x of [8, 11.4, 16, 19.4]) b.box(x, F + 0.05, 1.6, 2.4, 0.5, 0.8, 0xb7b2a6).box(x, F + 0.38, 1.6, 2.2, 0.28, 0.6, 0x5d8a3e); for (const x of [-1.6, 2.2]) S.lavicka(x + 1.8, -1.8, { c: 0x5b6b52, w: 2.2 });
  S.dlazba(-71, 1, -0.4, Z0, { c: 0x958f84 }); S.dlazba(-39, 1, Z1, Z1 + 2.6, { c: 0x958f84 }); S.jz(5, 0, -4.4, -1); S.jz(-46, 0, -4.4, -1); return S.von();
}
export const krompachy = {
  nazov: 'Krompachy', p: [208864072, 489214410], os: [0.98242, -0.18666], podlazia: 2, zem: 0.22,
  casti: [[-37.8, -0.6, 0.2, 23.8], [-70.2, -37.8, 0.2, 5.6], [-0.6, 29.1, 4.9, 16.7], [29.1, 40.3, 2.9, 14.9]], obrys: [[-37.8, 5.6], [-0.6, 5.6], [40.3, 2.9], [40.3, 14.9], [-0.6, 16.7], [-0.6, 23.8], [-37.8, 23.8]], plocha: [-72, 42, -3.6, 27], stred: [-15, 11], dosah: 60,
  perony: { dlazba: 0x9a958b, hrana: 0xa19a8d, bok: 0x6f695f, pas: [0xe9e7df, 0x8b8276], krok: 1.2 }, dlazba: [-71, 1, -0.4, 5.6, F], postav,
};
