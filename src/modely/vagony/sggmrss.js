// Sggmrss 90´: šesťnápravový kĺbový vozeň na kontajnery slovenskej výroby. Dva články stoja v strede na spoločnom podvozku.
// Rozmery sú odmerané z verejného výkresu výrobcu: 29,59 m cez nárazníky, čapy 2 × 12,025 m, ložná plocha 1,155 m, 18 sklopných tŕňov na článok.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { kontajner } from './sgnss.js';
import { naprava } from './spolocne.js';

const DK = 0x24282a, KRE = 0xe2ded0, KR2 = 0xc9c5b6, OC = 0x8d9394, ZT = 0xe2b51c, PO = 0x33383b, CEL = 14.175, CAP = 12.025, H = 1.15;
/** spodná hrana pozdĺžnika [z, y]: nad podvozkami nízky, medzi nimi hlboký */
const SP = [[CEL, 0.9], [10.5, 0.9], [9.95, 0.8], [8.75, 0.42], [8.35, 0.33], [3.65, 0.33], [3.2, 0.42], [1.95, 0.8], [1.4, 0.9], [0.12, 0.9]];
const TRNE = [13.74, 13.25, 12.82, 7.89, 7.61, 6.95, 3.89, 1.76, 1.27];

/** jeden článok od kĺbu (z = 0) po čelo (z = e · 14,175) */
function clanok(b, e) {
  const plat = (x, von, c) => { for (let i = 1; i < SP.length; i++) { const [z0, y0] = SP[i - 1], [z1, y1] = SP[i], A = [[x, y0, e * z0], [x, y1, e * z1], [x, H, e * z1], [x, H, e * z0]]; b.quad(...(e * von > 0 ? A : A.reverse()), c); } };
  for (const s of [-1, 1]) { plat(s * 1.2, s, KRE); plat(s * 1.17, -s, KR2); // stojina
    for (let i = 1; i < SP.length; i++) { const [z0, y0] = SP[i - 1], [z1, y1] = SP[i], a = Math.atan2(y0 - y1, z0 - z1), l = Math.hypot(z0 - z1, y0 - y1) + 0.02; b.box(s * 1.09, (y0 + y1) / 2, e * (z0 + z1) / 2, 0.26, 0.022, l, KR2, 0, -e * a); } b.box(s * 1.08, H, e * (CEL + 0.12) / 2, 0.28, 0.022, CEL - 0.12, KRE); // pásnice
    for (const z of [8.05, 7.45, 6.8, 3.95]) b.box(s * 1.206, 0.74, e * z, 0.014, 0.8, 0.05, KR2);
    for (const z of TRNE) { b.box(s * 1.17, H + 0.012, e * z, 0.24, 0.022, 0.26, ZT).box(s * 1.13, H + 0.035, e * z, 0.1, 0.04, 0.12, ZT); } b.box(s * 1.212, 1.02, e * 13.6, 0.012, 0.16, 0.5, 0x1a1c1d); for (let i = 0; i < 4; i++) b.box(s * 1.219, 1.02, e * (13.42 + i * 0.12), 0.006, 0.16, 0.05, ZT); }
  // priečniky, vystuženia a rúry
  for (const [z, w, y0] of [[CEL - 0.04, 0.12, 0.72], [CAP, 0.5, 0.86], [8.8, 0.16, 0.6], [7.6, 0.14, 0.5], [6.0, 0.14, 0.5], [4.4, 0.14, 0.5], [3.2, 0.16, 0.6], [0.5, 0.55, 0.9]]) b.box(0, (y0 + H) / 2, e * z, 2.36, H - y0 - 0.02, w, KRE);
  for (const s of [-1, 1]) { for (const [a, c] of [[[1.0, 11.0], [0.3, 9.9]], [[0.3, 9.9], [0.95, 8.85]], [[1.0, 1.6], [0.35, 2.3]], [[0.35, 2.3], [0.95, 3.15]]]) { const dx = s * (c[0] - a[0]), dz = e * (c[1] - a[1]); b.box(s * (a[0] + c[0]) / 2, 1.05, e * (a[1] + c[1]) / 2, 0.2, 0.16, Math.hypot(dx, dz) + 0.1, KRE, Math.atan2(dx, dz)); } b.box(s * 0.36, 1.06, e * 13.1, 0.16, 0.14, 2.1, KRE).box(s * 0.33, 1.04, e * 1.4, 0.16, 0.14, 1.7, KRE).box(s * 0.3, 0.9, e * 6.0, 0.08, 0.12, 5.6, KR2); }
  b.box(0, 1.05, e * 10.7, 0.34, 0.2, 2.2, KRE).rod([0, 0.98, e * 9.6], [0, 0.98, e * 1.2], 0.035, OC, 8).rod([0.16, 0.92, e * 9.6], [0.16, 0.92, e * 2.4], 0.02, DK, 6);
  b.rod([-0.62, 0.74, e * 5.6], [-0.62, 0.74, e * 4.8], 0.17, PO, 18).box(0.5, 0.72, e * 6.7, 0.34, 0.3, 0.42, PO).rod([0.5, 0.72, e * 5.9], [0.5, 0.72, e * 6.4], 0.11, 0x55595b, 14); // vzduchojem, rozvádzač, brzdový valec
  // čelo: nárazníky, hák, hadica, stupačka a držadlo pre posunovača
  for (const s of [-1, 1]) b.rod([s * 0.875, 1.025, e * CEL], [s * 0.875, 1.025, e * 14.7], 0.1, DK, 14).box(s * 0.875, 1.025, e * 14.76, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.025, e * (CEL + 0.03), 0.34, 0.32, 0.06, DK);
  b.box(0, 1.005, e * (CEL + 0.02), 0.34, 0.3, 0.06, PO).rod([0, 1.0, e * CEL], [0, 0.96, e * 14.84], 0.045, DK, 8).rod([0, 1.0, e * 14.79], [0, 0.6, e * 14.76], 0.033, DK, 8).rod([0.4, 0.98, e * CEL], [0.38, 0.6, e * 14.62], 0.026, DK, 6);
  { const x = -e * 1.16, z = e * (CEL + 0.13), T = [[0.45], [2.15], [2.2, 0.16], [2.15, 0.22], [1.6, 0.22], [1.55, 0.16], [1.55, 0]].map(([y, d = 0]) => [x + e * d, y, z]); for (let i = 1; i < T.length; i++) b.rod(T[i - 1], T[i], 0.018, ZT, 7); b.box(x + e * 0.12, 0.45, z, 0.42, 0.03, 0.3, DK).box(x + e * 0.12, 1.0, z - e * 0.07, 0.12, 0.06, 0.12, PO); }
  { const x = e * 1.24, z = e * 8.73, T = (i) => [x, 0.84 + Math.sin(i / 18 * 6.2832) * 0.2, z + Math.cos(i / 18 * 6.2832) * 0.2]; for (let i = 0; i < 18; i++) b.rod(T(i), T(i + 1), 0.016, DK, 6); b.rod(T(0), T(9), 0.012, DK, 6).rod(T(4), T(13), 0.012, DK, 6); b.box(e * 1.206, 0.86, e * 9.25, 0.014, 0.26, 0.34, 0x4a4e50); } // ručná brzda a schránka na sprievodný list
  b.rod([0, 0.86, e * 0.02], [0, H - 0.02, e * 0.02], 0.26, PO, 20); // kĺb
}
function sggmrss() {
  const b = new Builder(), nk = b.nk = new Builder(), F = [0x2f7a4a, 0x1f5f9a, 0xb3301f, 0xd98a1e]; nk.casti = []; clanok(b, 1); b.deli = b.p.length / 3; clanok(b, -1);
  ZK.forEach((z, i) => { kontajner(nk, z, F[i], undefined, i % 2 ? 1 : -1); nk.casti.push(nk.p.length / 3); }); nk.deli = nk.casti[1]; return b;
}
/** stredy štyroch dvadsaťstopových kontajnerov */
export const ZK = [10.81, 4.68, -4.68, -10.81];

let PG = null; const PM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.25 });
/** podvozok Y25 (dz = o koľko je posunutý pozdĺž vozňa): rázvor 1,8 m, rám s prehnutými bočnicami a vinutými pružinami */
export function y25(dz = 0) {
  if (!PG) { const f = new Builder(), C = 0x3a3e40; for (const s of [-1, 1]) { f.box(s * 1.0, 0.66, 0, 0.14, 0.24, 1.0, C); for (const e of [-1, 1]) { f.box(s * 1.0, 0.76, e * 0.86, 0.14, 0.16, 0.86, C).box(s * 1.0, 0.68, e * 0.45, 0.14, 0.3, 0.12, C).box(s * 1.02, 0.46, e * 0.9, 0.2, 0.26, 0.28, 0x2d3234).rod([s * 1.12, 0.46, e * 0.9], [s * 1.16, 0.46, e * 0.9], 0.1, 0x8a8f91, 12).box(s * 1.0, 0.6, e * 1.3, 0.16, 0.2, 0.08, C); for (const k of [-0.24, 0.24]) for (let i = 0; i < 4; i++) f.rod([s * 1.02, 0.42 + i * 0.065, e * 0.9 + k], [s * 1.02, 0.46 + i * 0.065, e * 0.9 + k], 0.075, i % 2 ? 0x6d7274 : 0x55595b, 10); } } f.box(0, 0.7, 0, 2.0, 0.22, 0.42, C); for (const e of [-1, 1]) { f.box(0, 0.72, e * 1.3, 2.0, 0.12, 0.09, C); for (const s of [-0.75, 0.75]) f.box(s, 0.5, e * 1.41, 0.12, 0.34, 0.05, 0x55595b); } PG = f.build(); }
  const B = new THREE.Group(), m = new THREE.Mesh(PG, PM), w = []; m.castShadow = true; m.position.z = dz; B.add(m); for (const z of [-0.9, 0.9]) { const q = naprava(); q.position.z = z + dz; w.push(...q.userData.wheels); B.add(q); } B.userData.wheels = w; return B;
}
export const SGM = { ...V('SGM', 'Kĺbový vozeň na kontajnery', 'Sggmrss', 29.59, CAP, 110000, sggmrss), stred: 1, podv: () => y25(), texty: [-1, 1].flatMap((e) => [['Sggmrss 90´', 0.17, 0.86, e * 5.9, '#23282b', 1.208], ['29,59 m   29,5 t', 0.09, 0.66, e * 5.9, '#23282b', 1.208]]) };
