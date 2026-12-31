// Vozne z misií v Handlovej: pamätný uhoľný vozeň (len odmena za príbeh Posledný kahanec) a plošinový vozeň s banskou lokomotívou (len v misii).
// Pamätný vozeň je bežný vysokostenný Eas v čiernom nátere, taký v skutočnosti nie je. Banská lokomotíva je zjednodušená podľa bežných malých motorových lokomotív do podzemia, rozmery sú odhad.
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { vysoky, EASS } from './vysokostenne.js';
import { Builder } from '../../build.js';

const DK = 0x24282a, PO = 0x33383b, RM = 0x4d5a4a, RT = 0x39443a, ZL = 0xd9a520, CE = 0x2a2c2e, DR = [0xb7a78a, 0xa89878, 0xc2b395, 0x9d8d70];
/** plošina na dvoch podvozkoch, dlhá l, podlaha 1,24 m */
export function plosina(b, l) {
  const c = l / 2; for (const s of [-1, 1]) b.box(s * 1.32, 1.02, 0, 0.14, 0.36, l, RM).box(s * 1.41, 1.2, 0, 0.05, 0.05, l, RT); b.box(0, 0.98, 0, 0.44, 0.34, l, RT); for (let z = -c + 0.8; z < c; z += 1.3) b.box(0, 1.08, z, 2.6, 0.16, 0.12, RT);
  const n = Math.round(l / 0.23); for (let i = 0; i < n; i++) b.box(0, 1.215, -c + (i + 0.5) * l / n, 2.76, 0.05, l / n - 0.012, DR[(i * 7 + (i >> 2)) % 4]); b.rod([-0.6, 0.74, -0.6], [-0.6, 0.74, 0.5], 0.18, PO, 16).box(0.5, 0.76, 0, 0.34, 0.3, 0.42, PO);
  for (const e of [-1, 1]) { const z = e * c; b.box(0, 1.075, z, 2.8, 0.31, 0.1, RM); for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, z + e * 0.54], 0.1, DK, 14).box(s * 0.875, 1.06, z + e * 0.59, 0.46, 0.34, 0.06, 0x3b4043).box(s * 1.3, 1.36, e * (c - 0.1), 0.1, 0.34, 0.1, RT); b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, z + e * 0.66], 0.045, DK, 8).rod([0, 1.02, z + e * 0.6], [0, 0.6, z + e * 0.58], 0.033, DK, 8); }
}
/** malá banská lokomotíva na krátkej koľaji s klinmi a štyrmi reťazami */
function banska() {
  const b = new Builder(), L = 13.4, y = 1.24; plosina(b, L); const nk = b.nk = new Builder(), Y = (h) => y + h;
  for (const s of [-1, 1]) nk.box(s * 0.3, Y(0.13), 0, 0.05, 0.1, 5.6, 0x5a4a3e); for (let z = -2.5; z <= 2.5; z += 0.62) nk.box(0, Y(0.04), z, 1.5, 0.08, 0.2, 0x6b5136); // koľajnice a podvaly
  for (const z of [-0.75, 0.75]) for (const s of [-1, 1]) nk.rod([s * 0.26, Y(0.42), z], [s * 0.34, Y(0.42), z], 0.24, CE, 20).rod([s * 0.35, Y(0.42), z], [s * 0.42, Y(0.42), z], 0.09, 0x6f7477, 12);
  nk.box(0, Y(0.52), 0, 0.9, 0.34, 4.2, CE); for (const s of [-1, 1]) nk.box(s * 0.48, Y(0.5), 0, 0.05, 0.42, 4.2, 0x3a3f42).box(s * 0.515, Y(0.5), 0, 0.02, 0.06, 4.0, ZL); // rám
  nk.box(0, Y(1.02), -0.7, 0.92, 0.7, 2.6, ZL).box(0, Y(1.39), -0.7, 0.8, 0.06, 2.5, 0xb98a18); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) nk.box(s * 0.467, Y(1.05), -1.6 + i * 0.26, 0.012, 0.4, 0.12, 0x3a3424); // kapota s mriežkou
  nk.box(0, Y(0.95), -2.02, 0.7, 0.5, 0.04, CE); for (const z of [-2.06]) nk.rod([0, Y(1.3), z + 0.02], [0, Y(1.3), z - 0.1], 0.11, 0xd8d2b8, 18).rod([0, Y(1.3), z], [0, Y(1.3), z - 0.06], 0.13, CE, 18);
  nk.box(0, Y(0.78), 1.35, 0.96, 0.24, 1.4, ZL); for (const s of [-1, 1]) nk.box(s * 0.47, Y(1.0), 1.9, 0.04, 0.5, 0.3, ZL); nk.box(0, Y(1.15), 2.04, 0.96, 0.9, 0.05, ZL).box(0, Y(1.0), 1.55, 0.5, 0.08, 0.42, 0x3b2a20).box(0, Y(1.24), 0.66, 0.8, 0.34, 0.12, 0x2c3033); // stanovište
  for (const [x, z] of [[-0.44, 0.66], [0.44, 0.66], [-0.44, 2.02], [0.44, 2.02]]) nk.box(x, Y(1.52), z, 0.05, 1.1, 0.05, CE); nk.box(0, Y(2.09), 1.34, 1.06, 0.05, 1.6, ZL).box(0, Y(2.125), 1.34, 1.0, 0.02, 1.5, 0xb98a18); // strieška
  for (const e of [-1, 1]) nk.box(0, Y(0.5), e * 2.16, 0.5, 0.3, 0.12, 0x8f2a20).rod([0, Y(0.5), e * 2.2], [0, Y(0.5), e * 2.36], 0.09, CE, 12);
  for (const s of [-1, 1]) for (const e of [-1, 1]) { const A = [s * 0.44, Y(0.62), e * 1.95], B = [s * 1.28, Y(0.02), e * 3.3], n = 15; for (let i = 0; i < n; i++) { const p = (t) => A.map((a, k) => a + (B[k] - a) * t), P = p(i / n), Q = p((i + 0.8) / n), d = i % 2 ? 0.02 : 0; nk.rod([P[0] + d, P[1], P[2]], [Q[0] - d, Q[1], Q[2]], 0.02, 0x8d9394, 5); } nk.box(B[0], B[1] + 0.02, B[2], 0.12, 0.05, 0.12, DK); nk.box(s * 0.3, Y(0.24), e * 1.14, 0.16, 0.14, 0.2, 0xc9a06a); }
  for (const s of [-1, 1]) for (const z of [-4.6, 4.6]) nk.box(s * 0.7, Y(0.3), z, 0.9, 0.6, 1.1, 0x9c7a45).box(s * 0.7, Y(0.61), z, 0.94, 0.03, 1.14, 0x7d5f35); // debny s náradím
  return b;
}
const len = { odmena: true, lenKupa: true };
export const HANDLOVA = {
  UHP: { ...V('UHP', 'Pamätný uhoľný vozeň z Handlovej', 'Eas', 14.04, 4.5, 79700, () => vysoky({ ...EASS, st: EASS.st.filter((z) => z), col: 0x26282b, tm: 0x141517, vn: 0x4a4744, seed: 1909 })), ...len, tara: 22700, zisk: 'Kúpiť sa nedá. Dostaneš ho za všetkých šesť misií z Handlovej.', podv: () => y25(), texty: [['HANDLOVÁ', 0.42, 2.32, 0, '#f0c65a', 1.424], ['1909 – 2021', 0.26, 1.92, 0, '#f0c65a', 1.424], ['Posledný kahanec', 0.17, 1.62, 0, '#f2f4f4', 1.424], ['14,04 m   72 m³', 0.085, 2.62, -4.7, '#f2f4f4', 1.42]] },
  BLO: { ...V('BLO', 'Plošinový vozeň s banskou lokomotívou', 'banská lokomotíva', 14.58, 4.3, 26000, banska), ...len, tara: 20000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Lokomotíva spod zeme.', podv: () => y25(), texty: [['Handlová, banské múzeum', 0.13, 1.02, 0, '#f2f4f4', 1.395]] },
};
