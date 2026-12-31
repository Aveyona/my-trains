// Dva vozne len do misií: dvanásť kameninových nádob (Každý hrniec má pokrievku) a diel tatranskej električky na plošinovom vozni (Električka v kroví).
// Nádobový vozeň 12 × 1000 l je podľa vlaky.net (galéria 3797), električka zjednodušene podľa článkovej jednotky radu 89.0 z Tatier (railpage.net). Presné rozmery nádob sú odhad.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';
import { plosina } from './handlova.js';

const L = 13.4, Y = 1.24, KA = 0x8a5a3c, K2 = 0x6f452c, K3 = 0xa9764f, OC = 0x8d9394, DK = 0x24282a, DR = 0x9c7a45;
const ZN = [0xf0ead8, 0x2d6fb0, 0xc4231d, 0xe0a21c, 0x3f7f46, 0x8e4a9a, 0xf0ead8, 0x2d6fb0, 0xc4231d, 0xe0a21c, 0x3f7f46, 0x8e4a9a];
/** dvanásť kameninových nádob s pokrievkami v drevenom ráme, na boku má každá farebnú značku */
function nadoby() {
  const b = new Builder(), n = (b.nk = new Builder()); plosina(b, L);
  const T = (P, c, x, z) => n.geo(new THREE.LatheGeometry(P.map(([r, h]) => new THREE.Vector2(r, h)), 22), c, new THREE.Matrix4().setPosition(x, Y, z));
  for (let i = 0; i < 12; i++) {
    const x = i % 2 ? 0.66 : -0.66, z = ((i >> 1) - 2.5) * 2.08, s = Math.sign(x); T([[0, 0.02], [0.42, 0.02], [0.5, 0.14], [0.56, 0.5], [0.56, 1.0], [0.48, 1.22], [0.36, 1.32], [0.38, 1.4]], i % 3 ? KA : K3, x, z); T([[0.44, 1.38], [0.44, 1.44], [0.3, 1.5], [0.1, 1.53], [0.1, 1.6], [0.13, 1.66], [0, 1.68]], K2, x, z);
    n.box(x + s * 0.565, Y + 0.8, z, 0.02, 0.26, 0.26, 0xf4f1e6).box(x + s * 0.578, Y + 0.8, z, 0.012, 0.15, 0.15, ZN[i]); for (const e of [-1, 1]) n.box(x, Y + 0.12, z + e * 0.62, 1.2, 0.22, 0.09, DR);
  }
  for (const s of [-1, 1]) { b.box(s * 1.29, Y + 0.45, 0, 0.05, 0.12, L - 0.5, DR); for (let i = 0; i <= 6; i++) b.box(s * 1.33, Y + 0.3, (i - 3) * 2.08, 0.07, 0.62, 0.1, 0x3a3f42); } b.box(0, Y + 0.45, 6.4, 2.6, 0.12, 0.05, DR).box(0, Y + 0.45, -6.4, 2.6, 0.12, 0.05, DR);
  return b;
}
/** diel starej tatranskej električky: krémový vrch, červený spodok, okná, zložený zberač a popruhy cez strechu */
function elektricka() {
  const b = new Builder(), n = (b.nk = new Builder()), CE = 0xa8322b, KR = 0xeee4c8, SK = 0x26323a, W = 1.18, H = 11.6, y = (h) => Y + h; plosina(b, L); for (const z of [-3.6, 3.6]) for (const e of [-1, 1]) b.box(0, y(0.12), z + e * 0.7, 2.4, 0.24, 0.24, DR);
  for (const z of [-3.6, 3.6]) { n.box(0, y(0.52), z, 1.5, 0.24, 1.9, DK); for (const e of [-1, 1]) for (const s of [-1, 1]) n.rod([s * 0.5, y(0.56), z + e * 0.62], [s * 0.62, y(0.56), z + e * 0.62], 0.32, 0x4a4d4f, 20); }
  n.box(0, y(1.12), 0, 2 * W, 0.86, H, CE).box(0, y(1.58), 0, 2 * W + 0.02, 0.06, H + 0.02, KR).box(0, y(2.0), 0, 2 * W - 0.02, 0.8, H - 0.02, KR).box(0, y(2.5), 0, 2 * W, 0.2, H, KR).box(0, y(2.66), 0, 2 * W - 0.16, 0.14, H - 0.1, 0x9a9d9c).box(0, y(2.77), 0, 2 * W - 0.7, 0.1, H - 0.5, 0x8a8d8c);
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const z = -H / 2 + 0.95 + i * 1.385; if (i === 1 || i === 6) n.box(s * (W + 0.006), y(1.52), z, 0.03, 1.62, 0.92, CE).box(s * (W + 0.02), y(1.95), z, 0.02, 0.62, 0.7, SK).box(s * (W + 0.03), y(1.4), z + 0.36, 0.03, 0.3, 0.03, OC); else n.box(s * (W + 0.002), y(2.0), z, 0.02, 0.68, 1.12, SK).box(s * (W + 0.012), y(2.0), z, 0.014, 0.68, 0.035, KR); }
  for (const e of [-1, 1]) n.box(0, y(2.0), e * (H / 2 + 0.005), 1.0, 0.68, 0.02, SK).box(-0.82, y(2.0), e * (H / 2 + 0.005), 0.5, 0.68, 0.02, SK).box(0.82, y(2.0), e * (H / 2 + 0.005), 0.5, 0.68, 0.02, SK).rod([0, y(1.2), e * H / 2], [0, y(1.2), e * (H / 2 + 0.05)], 0.14, 0xf1edd8, 18).box(0, y(0.75), e * (H / 2 + 0.1), 0.5, 0.12, 0.2, DK);
  for (const s of [-1, 1]) n.rod([s * 0.5, y(2.86), 2.2], [s * 0.42, y(2.96), 4.1], 0.022, OC, 6); n.rod([-0.75, y(2.97), 4.1], [0.75, y(2.97), 4.1], 0.03, 0xb8703a, 8).rod([-0.5, y(2.86), 2.2], [0.5, y(2.86), 2.2], 0.03, OC, 6);
  for (const z of [-4.9, -1.3, 1.3, 4.9]) { for (const s of [-1, 1]) b.rod([s * 1.21, y(2.62), z], [s * 1.34, y(0.03), z], 0.018, 0xe0a21c, 5); b.rod([-1.21, y(2.74), z], [1.21, y(2.74), z], 0.018, 0xe0a21c, 5); } // popruhy
  return b;
}
const VOZ = (id, n, co, v, m, f, t, txt) => ({ ...V(id, n, co, 14.58, v, m, f), odmena: true, lenKupa: true, tara: 14000, zisk: `Kúpiť sa nedá. Vezieš ho v misii ${t}.`, podv: () => y25(), texty: [[txt, 0.13, 1.02, 0, '#f2f4f4', 1.395]] });
export const DYNAMITKA_VOZNE = {
  NAD: VOZ('NAD', 'Vozeň s kameninovými nádobami', 'kameninové nádoby', 3, 21000, nadoby, 'Každý hrniec má pokrievku', '12 × 1000 l'),
  ELV: VOZ('ELV', 'Plošinový vozeň s dielom električky', 'historická električka', 4.25, 27000, elektricka, 'Električka v kroví', 'Pozor, historické vozidlo'),
};
