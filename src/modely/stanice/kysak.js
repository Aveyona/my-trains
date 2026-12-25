// Kysak: dlhá poschodová budova s valbovou strechou z pálenej krytiny, tabuľou na odkvape a krytým nástupišťom na tmavých stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa fotografií z Wikimedia Commons a verejných snímok. Zadná strana je zjednodušená.
// Os x = sever pozdĺž koľají, z = od koľají na východ (prvá koľaj je na -8,4), počiatok je juhozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xecebe5, KR = 0xb8694a, TM = 0x3a2e2a, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8f8a80, vs: 0.6, RAM: 0x4b4a48, KR, LEM: 0x5a3b30, DR: 0x4a3830 }, textMat), { b, okno, dvere, na } = S, A = 7.8, B = 46.1, H = 9.4, E = F + 7.9, R = F + 11.7, T = nazov.toUpperCase(), M = { bg: '#3f78bd' };
  S.stena(A, B, 0, H, E); S.valba(A, B, 0, H, E, R, { pe: 0.75, h0: 6.4, h1: 6.4 });
  for (const x of [10, 12, 14.2, 16.2, 19.4, 22.6, 25, 27, 29, 31.4, 34.6, 37.8, 40, 42, 44.2]) { okno('N', 0, x, F + 6, 0.95, 1.5, { c: 0x3f4448 }); okno('S', H, x, F + 6, 0.95, 1.5, { c: 0x3f4448 }); } for (const z of [3, 6.4]) { okno('V', B, z, F + 6, 0.95, 1.5, { c: 0x3f4448 }); okno('Z', A, z, F + 6, 0.95, 1.5, { c: 0x3f4448 }); }
  // tabuľa na odkvape, komíny, strešné okná
  b.box(27, E + 0.65, -0.5, 4.2, 1.1, 1.2, 0xe4e2da).box(27, E + 1.26, -0.4, 5, 0.12, 2, KR); S.tab(T, 2.4, 0.75, 27, E + 0.65, -1.16, PI, M); S.tab(T, 2.8, 0.9, A - 0.08, F + 7, 4.7, -PI / 2, M); S.tab(T, 2.8, 0.9, B + 0.08, F + 7, 4.7, PI / 2, M); for (const [x, z, w] of [[21.6, 3.6, 0.8], [30.4, 5.6, 1], [15, 5.8, 1]]) S.komin(x, z, R - 1.6, R + 1, { c: 0xdcd8ce, w }); for (const x of [18, 36]) b.box(x, E + 2, 2, 0.8, 0.5, 0.9, 0xb9c6cc); for (const x of [18, 33.2]) S.zvod(x, -0.08, E);
  // prestrešenie: modrosivý lem, trojuholníkové konzoly, tmavé prízemie
  S.pult(-0.3, 46.8, 0, F + 4.5, -4.2, F + 3.9, { c: 0x5d6a78, l: 0x4a5866, pod: TM }); b.box(23.2, F + 3.85, -3.6, 47, 0.3, 0.18, TM); for (let i = 0; i <= 12; i++) { const x = 0.2 + i * 3.84; b.box(x, F + 1.9, -3.4, 0.26, 3.9, 0.26, TM).box(x, F + 0.1, -3.4, 0.5, 0.24, 0.5, 0x9b968b); for (const s of [-1, 1]) S.stit([[x, F + 2.7, -3.4], [x + s * 1.1, F + 3.8, -3.4], [x, F + 3.8, -3.4]], TM); }
  na('N', 0, (A + B) / 2, F + 2.1, 0.01, B - A - 0.2, 3.9, 0.04, 0x57504a); for (let i = 0; i < 14; i++) { const x = A + 1.6 + i * 2.7, d = i === 2 || i === 6 || i === 7 || i === 11; d ? dvere('N', -0.04, x, 1.7, 2.6, { sklo: 1 }) : okno('N', -0.04, x, F + 2, 1.5, 1.6); i % 5 === 2 ? dvere('S', H, x, 1.5, 2.4, { sklo: 1 }) : okno('S', H, x, F + 2, 1.3, 1.5); }
  for (const x of [2.2, 6]) for (let k = 0; k < 15; k++) b.box(x - 1.7 + k * 0.25, F + 1.4, -3.3, 0.08, 2.6, 0.03, 0x4b3f3a);
  S.zabradlie([[12, -3.4], [23, -3.4]], { c: TM, h: 1 }); S.zabradlie([[30.8, -3.4], [42, -3.4]], { c: TM, h: 1 }); for (const x of [12, 16, 20, 33, 37.4, 41]) { b.box(x, F + 0.1, -4.7, 0.5, 0.5, 0.5, 0xa8a396).rod([x, F + 0.35, -4.7], [x, F + 0.62, -4.7], 0.66, 0xb7b2a5, 14).rod([x, F + 0.6, -4.7], [x, F + 0.8, -4.7], 0.5, 0x5f8a42, 10); }
  for (const x of [5, 13, 21, 29, 37, 45]) S.svetlo(x, F + 3.7, -1.8); for (const x of [14, 24.6, 34, 43]) S.lavicka(x, -0.7, { w: 2 }); S.kos(18, -2.8); S.kos(39, -2.8);
  // nízka časť na juhu
  S.stena(0, A, 0, H, F + 4.4); S.plocha(0, A, 0, H, F + 4.4, { c: 0xb9b5ab, h: 0.3 }); for (const z of [2.4, 6]) okno('Z', 0, z, F + 2.1, 1.1, 1.3); okno('S', H, 3.8, F + 2.1, 1.4, 1.3); S.dlazba(-1.5, 48, -5.6, 0.2, { c: 0x9a8f84 }); S.dlazba(6, 47, H, H + 2, { c: 0x9a8f84 }); return S.von();
}
export const kysak = {
  nazov: 'Kysak', p: [212244923, 488527081], os: [-0.0871, -0.9962], podlazia: 2, zem: 0.25,
  casti: [[-0.3, 46.8, -4, 9.4]], obrys: [[0, 0], [46.1, 0], [46.1, 9.4], [0, 9.4]], plocha: [-3, 49, -5.6, 12], stred: [25, 4], dosah: 60,
  perony: { dlazba: 0xa98f80, hrana: 0xaaa294, bok: 0x7a7368, pas: [0xe6c43a, 0x5a544c], krok: 1.2 }, dlazba: [-1.5, 48, -5.6, 0, F], postav,
};
