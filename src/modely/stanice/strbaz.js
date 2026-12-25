// Štrba zastávka: historický domček s vysokou valbovou strechou, trojuholníkovými vikiermi a krytým rohom na drevených stĺpoch nad kamenným múrikom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Nápisy sprejerov sú vynechané, zadná strana je zjednodušená.
// Os x = severozápad pozdĺž koľají, z = od koľají na severovýchod (prvá koľaj je na -5,8), počiatok je roh pôdorysu.
import * as THREE from 'three';
import { stavebnica } from './stavebnica.js';

const F = 0.75, OM = 0xe9e6dc, KR = 0x6d5347, HN = 0x4a3128, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0xb3aa9a, vs: 0.3, RAM: 0x5a4033, KR, LEM: 0x4a372d, DR: 0x4d362b }, textMat), { b, o, okno, dvere } = S, A = 3.4, B = 19, D = 11.5, XP = 11.6, ZP = 2.8, E = F + 3.7, R = F + 8.8, T = 'ŠTRBA zastávka';
  S.stena(A, XP, 0, D, E); S.stena(XP, B, ZP, D, E); o.kvader(XP, B, F + 3.1, E, 0, ZP, OM); S.stena(0.2, A, 11, 15.4, F + 2.7); S.stena(A, 8.7, D, 16.4, F + 2.8); S.plocha(0.2, 8.7, 11.4, 16.4, F + 2.8, { c: 0x6d5a4c, h: 0.16 }); S.valba(A, B, 0, D, E, R, { pe: 0.8 });
  // vikiere
  { const k = (R - E) / (D / 2), vik = (x, z, dx, dz) => { const w = 0.95, y = E + 1.4 * k + 0.1, p = (u, v, q) => [x + (dx ? dx * v : u), q, z + (dz ? dz * v : u)]; S.stit([p(-w, 0, y), p(w, 0, y), p(0, 0, y + 1.15)], 0x2a2422); for (const s of [-1, 1]) { const f = [p(s * (w + 0.2), 0.15, y - 0.1), p(0, 0.15, y + 1.3), p(0, -1.6, y + 1.3)]; S.stit(f, KR); b.rod(f[0], f[1], 0.05, HN, 4); } }; for (const x of [8.6, 13.8]) { vik(x, 1.4, 0, -1); vik(x, D - 1.4, 0, 1); } vik(B - 1.4, D / 2, 1, 0); vik(A + 1.4, D / 2, -1, 0); } S.komin(9, 6.4, R - 1.8, R + 0.9, { c: 0xb9b0a0, w: 0.8 });
  for (const x of [XP + 0.3, 14.2, 16.6, B - 0.25]) S.stlp(x, 0.3, F + 3.1, { c: HN, r: 0.11, vz: 0.5 }); b.box(B - 0.25, F + 1.6, ZP - 0.4, 0.22, 3.2, 0.22, HN); b.box((XP + B) / 2, F + 3.06, 1.4, B - XP, 0.08, 2.7, 0x6b4c38);
  okno('N', ZP, 17.6, F + 1.75, 1, 1.6); dvere('N', ZP, 15.6, 1.1, 2.2); dvere('N', ZP, 13.2, 1.1, 2.2, { sklo: 1 }); okno('N', 0, 9.6, F + 1.75, 0.95, 1.6); okno('N', 0, 6.4, F + 1.75, 0.95, 1.6, { mreza: 1 }); for (const z of [8, 9.6]) okno('V', B, z, F + 1.7, 0.7, 1.7, { n: 1 }); for (const z of [3, 7]) okno('Z', A, z, F + 1.75, 1, 1.5); for (const x of [11, 14, 17]) okno('S', D, x, F + 1.75, 1, 1.5);
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.55), textMat(T, { bg: '#d9d0ba', fg: '#4a3f35', w: 1024, h: 188 })); m.position.set(B + 0.05, F + 2.75, 5.4); m.rotation.y = PI / 2; S.G.add(m); } S.tab(T, 2.2, 0.42, 8, F + 3.05, -0.08, PI, { bg: '#d9d0ba', fg: '#4a3f35' });
  // terasa s kamenným múrikom a zábradlím, domček vedľa
  S.dlazba(XP - 5, B + 1.6, -1.7, ZP, { c: 0x9b8f7f }); for (let i = 0; i < 28; i++) b.box(7 + i * 0.49, F - 0.3 - (i % 2) * 0.36, -1.74, 0.46, 0.34, 0.12, [0x8a7a66, 0x9b8c78, 0x7d6f5e][i % 3]); S.zabradlie([[6.8, -1.6], [B + 1.5, -1.6], [B + 1.5, 4]], { c: 0x6b3f33 }); S.lavicka(12.2, 2.2, { w: 1.8 }); S.stena(-3.3, -0.9, -0.4, 2, F + 1.9, 0xd8d0bd); S.plocha(-3.3, -0.9, -0.4, 2, F + 1.9, { c: 0x7a6a5a, h: 0.12, pe: 0.2 });
  S.disk(23, 0, -1, 5); S.disk(-7, 0, -1.4, 5); return S.von();
}
export const strbaz = {
  nazov: 'Štrba zastávka', p: [200832269, 490623197], os: [-0.80137, -0.59816], podlazia: 1, zem: 0.3,
  casti: [[3.4, 19, 0, 11.5], [0, 8.7, 11, 16.4], [-3.4, -0.8, -0.4, 2]], obrys: [[3.4, 0], [19, 0], [19, 11.5], [8.7, 16.5], [0, 15.5], [3.4, 11]], plocha: [-0.5, 21, -1.9, 17], stred: [11, 6], dosah: 60,
  perony: { dlazba: 0x948d81, hrana: 0xa09888, bok: 0x6b6458, pas: [0xb0a898, 0xb0a898], krok: 1.2 }, dlazba: [6.6, 20.6, -1.7, 2.8, F], postav,
};
