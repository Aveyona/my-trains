// Plošinový vozeň s obrovskou tekvicou, len v misii Žofka má sestru. Bočnice a slama sú vymyslené, tekvica je zhruba taká veľká ako rekordné kusy odrody Atlantic Giant. Kotúľa ju src/hnojiva.js.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';
import { plosina } from './handlova.js';

const L = 13.4, DR = 0x9c7a45, D2 = 0x84643a, SL = 0xd8b95a, OR = 0xe07a1c, O2 = 0xc9651a, ST = 0x6f7a3a, R = 0.62, OS = 1.86; // polomer a výška stredu tekvice, rovnaké sú v src/hnojiva.js
function tekvica() {
  const b = new Builder(), n = (b.nk = new Builder()); plosina(b, L);
  for (const s of [-1, 1]) { for (const y of [1.36, 1.56]) b.box(s * 1.32, y, 0, 0.05, 0.16, 12.4, y > 1.5 ? D2 : DR); for (let i = -4; i <= 4; i++) b.box(s * 1.36, 1.44, i * 1.5, 0.05, 0.42, 0.1, D2); } // bočnice
  for (const e of [-1, 1]) { b.box(0, 1.46, e * 6.2, 2.66, 0.4, 0.05, DR); for (const x of [-0.85, 0, 0.85]) b.box(x, 1.47, e * 5.75, 0.8, 0.44, 0.6, SL); b.box(-0.4, 1.9, e * 5.8, 0.8, 0.4, 0.5, 0xcaa94c); } // čelá a balíky slamy, o ktoré sa tekvica zastaví
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; n.geo(new THREE.SphereGeometry(0.32, 14, 12).scale(1.5, 1, 1), i % 2 ? OR : O2, new THREE.Matrix4().makeTranslation(0, OS + Math.cos(a) * 0.3, Math.sin(a) * 0.3)); } // rebrá okolo vodorovnej osi, stopkou nabok, aby sa kotúľala
  n.rod([0.4, OS, 0], [0.72, OS + 0.06, 0.05], 0.06, ST, 8); return b;
}
export const TEKVICA_VOZEN = {
  TEK: { ...V('TEK', 'Plošinový vozeň s obrovskou tekvicou', 'obrovská tekvica', 14.58, 4.3, 15000, tekvica), odmena: true, lenKupa: true, tara: 14700, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Žofka má sestru.', podv: () => y25() },
};
