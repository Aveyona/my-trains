// Vozeň s vyslobodzovacím tankom, len v misii Deväť vozňov. Tank je zjednodušený podľa vyslobodzovacieho VT-72: bez veže a kanóna, vpredu radlica, na boku žeriav. Rozmery sú odhad, bez označenia armády.
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';

const DK = 0x24282a, PO = 0x33383b, RM = 0x5a3a30, RT = 0x452c25, ZE = 0x4b5636, ZT = 0x3a442b, CE = 0x222422, OC = 0x74797a, DR = [0x8d7f68, 0x82745e, 0x968870];
export function plosina(b, l) {
  const c = l / 2; for (const s of [-1, 1]) b.box(s * 1.32, 0.98, 0, 0.14, 0.42, l, RM).box(s * 1.41, 1.2, 0, 0.05, 0.05, l, RT); b.box(0, 0.96, 0, 0.5, 0.38, l, RT); for (let z = -c + 0.8; z < c; z += 1.3) b.box(0, 1.08, z, 2.6, 0.16, 0.12, RT);
  const n = Math.round(l / 0.23); for (let i = 0; i < n; i++) b.box(0, 1.215, -c + (i + 0.5) * l / n, 2.9, 0.05, l / n - 0.012, DR[(i * 7 + (i >> 2)) % 3]); b.rod([-0.6, 0.74, -0.6], [-0.6, 0.74, 0.5], 0.18, PO, 16);
  for (const e of [-1, 1]) { const z = e * c; b.box(0, 1.055, z, 2.8, 0.33, 0.1, RM); for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, z + e * 0.54], 0.1, DK, 14).box(s * 0.875, 1.06, z + e * 0.59, 0.46, 0.34, 0.06, 0x3b4043); b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, z + e * 0.66], 0.045, DK, 8).rod([0, 1.02, z + e * 0.6], [0, 0.6, z + e * 0.58], 0.033, DK, 8); }
}
function sTankom() {
  const b = new Builder(), Y = (h) => 1.24 + h; plosina(b, 13.4); const n = b.nk = new Builder(); n.casti = undefined;
  for (const s of [-1, 1]) { // pásy, kolesá a blatníky
    const x = s * 1.36; for (let i = 0; i < 6; i++) { const z = -2.35 + i * 0.94; n.rod([x - 0.22, Y(0.45), z], [x + 0.22, Y(0.45), z], 0.36, CE, 18).rod([x + s * 0.22, Y(0.45), z], [x + s * 0.25, Y(0.45), z], 0.15, ZT, 12); } for (const z of [-3.1, 3.1]) n.rod([x - 0.2, Y(0.72), z], [x + 0.2, Y(0.72), z], 0.32, CE, 16);
    n.box(x, Y(0.05), 0, 0.56, 0.1, 5.0, CE).box(x, Y(1.05), 0, 0.56, 0.08, 6.2, CE); for (const e of [-1, 1]) { n.rod([x, Y(0.05), e * 2.5], [x, Y(0.42), e * 3.36], 0.06, CE, 6); n.box(x, Y(0.74), e * 3.4, 0.56, 0.5, 0.08, CE); } for (let i = 0; i < 27; i++) n.box(x, Y(0.02), -2.5 + i * 0.19, 0.6, 0.05, 0.06, 0x3a3d3b);
    n.box(s * 1.4, Y(1.2), 0.1, 0.72, 0.16, 6.6, ZE).box(s * 1.42, Y(1.45), -1.2, 0.6, 0.34, 2.6, ZT); // debny s náradím
  }
  n.box(0, Y(0.75), 0, 2.1, 0.7, 6.5, ZT).box(0, Y(1.3), -0.4, 2.2, 0.45, 5.6, ZE).box(0.25, Y(1.75), 0.75, 1.7, 0.55, 2.5, ZE).box(0.25, Y(2.05), 0.75, 1.5, 0.08, 2.3, ZT); n.rod([0.6, Y(2.05), 0.9], [0.6, Y(2.2), 0.9], 0.3, ZE, 18).rod([-0.1, Y(2.05), 1.3], [-0.1, Y(2.16), 1.3], 0.26, ZE, 18);
  n.rod([-0.75, Y(1.5), 1.5], [-0.75, Y(2.15), 1.5], 0.24, ZT, 16).box(-0.75, Y(2.2), -0.6, 0.26, 0.3, 4.4, ZE).rod([-0.75, Y(2.2), -2.75], [-0.75, Y(1.75), -2.75], 0.03, OC, 6).box(-0.75, Y(1.68), -2.75, 0.16, 0.18, 0.1, 0xd8a32a); // žeriav
  n.box(0, Y(0.62), 3.62, 3.3, 0.8, 0.1, ZT).box(0, Y(0.24), 3.7, 3.3, 0.1, 0.12, OC); for (const s of [-1, 1]) n.rod([s * 0.8, Y(0.6), 3.55], [s * 0.7, Y(0.8), 3.0], 0.07, OC, 8); // radlica
  n.box(0, Y(1.58), -2.4, 1.9, 0.12, 1.2, ZT); for (let i = 0; i < 6; i++) n.box(0, Y(1.66), -2.85 + i * 0.18, 1.6, 0.04, 0.06, CE); n.rod([-0.9, Y(1.42), -3.35], [0.9, Y(1.42), -3.35], 0.16, ZT, 14); // motor a trám na vyslobodzovanie
  for (const s of [-1, 1]) { n.rod([s * 0.95, Y(1.25), 3.2], [s * 0.95, Y(1.25), 3.28], 0.09, 0xe6e2cc, 12); for (const e of [-1, 1]) n.rod([s * 1.0, Y(0.62), e * 3.35], [s * 1.36, Y(0.02), e * 4.9], 0.022, 0x8d9394, 6).box(s * 1.36, Y(0.03), e * 4.9, 0.12, 0.06, 0.12, DK); }
  return b;
}
function sKolajnicami() {
  const b = new Builder(); plosina(b, 18.6); for (const s of [-1, 1]) for (const z of [-8, -4, 0, 4, 8]) b.box(s * 1.4, 1.72, z, 0.09, 1.0, 0.14, PO); const n = b.nk = new Builder(); n.casti = undefined;
  for (let v = 0; v < 3; v++) { for (const z of [-6.6, -2.2, 2.2, 6.6]) n.box(0, 1.265 + v * 0.23, z, 2.5, 0.05, 0.12, 0x8a6a44); for (let i = 0; i < 9; i++) { const x = -1.04 + i * 0.26, y = 1.31 + v * 0.23; n.box(x, y, 0, 0.14, 0.03, 17.6, 0x6e3f28).box(x, y + 0.08, 0, 0.03, 0.12, 17.6, 0x6e3f28).box(x, y + 0.155, 0, 0.07, 0.04, 17.6, 0x9a8f86); } } // koľajnice v troch vrstvách na drevených prekladoch
  return b;
}
export const KROMPACHY = {
  RKO: { ...V('RKO', 'Plošinový vozeň s koľajnicami', 'koľajnice', 19.9, 7.45, 66000, sKolajnicami), odmena: true, lenKupa: true, tara: 25000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Deväť vozňov.', podv: () => y25(), texty: [['Náklad: 41 t', 0.13, 1.0, 0, '#f2f4f4', 1.395]] },
  VTT: { ...V('VTT', 'Plošinový vozeň s vyslobodzovacím tankom', 'vyslobodzovací tank', 14.58, 4.3, 71000, sTankom), odmena: true, lenKupa: true, tara: 26000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Deväť vozňov.', podv: () => y25(), texty: [['Náklad: 45 t', 0.13, 1.0, 0, '#f2f4f4', 1.395]] },
};
