// Plošinový vozeň s veľkým plynovým motorom, len v misii Motor pre mesto. Motor je zjednodušený podľa bežných dvadsaťvalcových motorov do V, rozmery a hmotnosť sú odhad, bez značky výrobcu.
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { plosina } from './handlova.js';
import { Builder } from '../../build.js';

const ZE = 0x4f6f63, ZT = 0x3c564d, SI = 0xa9b0b1, TM = 0x2b2f31, DR = 0x9c7a45, ZL = 0xd9a520;
function sMotorom() {
  const b = new Builder(); plosina(b, 13.4); const n = b.nk = new Builder(), Y = (h) => 1.24 + h; n.casti = undefined;
  for (const z of [-3.6, -1.2, 1.2, 3.6]) n.box(0, Y(0.12), z, 2.5, 0.24, 0.34, DR); n.box(0, Y(0.42), 0, 1.9, 0.36, 8.6, TM); // drevené podklady a rám
  n.box(0, Y(1.0), 0, 1.5, 0.84, 8.0, ZE).box(0, Y(1.52), 0, 1.7, 0.24, 8.0, ZT); for (const s of [-1, 1]) for (let i = 0; i < 10; i++) n.box(s * 0.76, Y(0.95), -3.6 + i * 0.8, 0.05, 0.46, 0.56, ZT).rod([s * 0.785, Y(0.95), -3.6 + i * 0.8], [s * 0.82, Y(0.95), -3.6 + i * 0.8], 0.07, SI, 8); // blok s krytmi
  for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const z = -3.6 + i * 0.8; n.rod([s * 0.34, Y(1.6), z], [s * 0.86, Y(2.36), z], 0.27, i % 2 ? ZE : 0x587a6d, 12).rod([s * 0.86, Y(2.36), z], [s * 0.93, Y(2.46), z], 0.2, SI, 12).rod([s * 0.5, Y(2.3), z], [s * 0.2, Y(2.36), z], 0.08, SI, 8); } // valce do V
  n.rod([-0.16, Y(2.4), -3.9], [-0.16, Y(2.4), 3.9], 0.17, SI, 14).rod([0.2, Y(2.36), -3.9], [0.2, Y(2.36), 3.9], 0.13, 0x8d9596, 14); // výfukové a sacie potrubie
  for (const s of [-1, 1]) n.rod([s * 0.5, Y(2.2), 4.25], [s * 0.5, Y(2.2), 4.75], 0.36, SI, 18).rod([s * 0.5, Y(2.2), 4.75], [s * 0.5, Y(2.2), 4.95], 0.22, TM, 16); n.box(0, Y(1.5), 4.35, 1.5, 0.9, 0.7, ZT); // turbodúchadlá
  n.rod([0, Y(1.0), -4.05], [0, Y(1.0), -4.35], 0.78, TM, 26).rod([0, Y(1.0), -4.35], [0, Y(1.0), -4.6], 0.26, SI, 16); // zotrvačník
  for (const s of [-1, 1]) for (const z of [-3.2, 3.2]) { const A = [s * 0.92, Y(0.62), z], B = [s * 1.34, Y(0.03), z + Math.sign(z) * 1.3]; n.rod(A, B, 0.028, 0x8d9394, 6).box(B[0], B[1], B[2], 0.12, 0.07, 0.14, ZL); } for (const z of [-2, 2]) for (const s of [-1, 1]) n.box(s * 0.98, Y(1.7), z, 0.02, 0.3, 0.3, ZL); // reťaze a výstražné štítky
  return b;
}
export const TEPLAREN_VOZNE = {
  PMO: { ...V('PMO', 'Plošinový vozeň s plynovým motorom', 'plynový motor', 14.58, 4.3, 84000, sMotorom), odmena: true, lenKupa: true, tara: 24000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Motor pre mesto.', podv: () => y25(), texty: [['Náklad: 60 t', 0.13, 1.0, 0, '#f2f4f4', 1.395]] },
};
