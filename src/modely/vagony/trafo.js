// Hlbinný vozeň s veľkým transformátorom, len v misii Hore, dolu. Náklad visí medzi dvoma polovicami vozňa a dá sa zdvihnúť aj spustiť (src/trafo.js posúva jeho sieť).
// Predlohou je typ Uaai, ktorý v roku 2018 viezol 232-tonový transformátor do Varína (vlaky.net). Skutočný vozeň má viac náprav a je dlhší, tvar a rozmery sú odhad.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';

const ZL = 0xd9a520, DK = 0x24282a, SE = 0x7d878a, OC = 0x9aa1a3, BO = 0x5f7277;
function hlbinny() {
  const b = new Builder(), n = (b.nk = new Builder()), M = (x, y, z) => new THREE.Matrix4().setPosition(x, y, z);
  for (const e of [-1, 1]) { // polovica vozňa: plošina nad podvozkom, rameno a čerpadlo
    b.box(0, 1.12, e * 9, 2.7, 0.32, 6.6, ZL).box(0, 0.95, e * 12.1, 2.7, 0.5, 0.3, DK); for (const s of [-1, 1]) { b.box(s * 1.2, 1.62, e * 6.9, 0.26, 0.9, 3.4, ZL).rod([s * 1.2, 2.0, e * 5.4], [s * 1.2, 3.3, e * 5.4], 0.13, SE, 12).rod([s * 1.2, 3.3, e * 5.4], [s * 1.2, 1.4, e * 9.4], 0.07, ZL, 8); b.box(s * 1.28, 1.0, e * 12.3, 0.1, 0.1, 0.1, 0xc4231d); }
    b.box(0, 1.62, e * 10.2, 1.5, 0.7, 1.3, 0x3f6f5a).box(0, 2.02, e * 10.2, 1.3, 0.1, 1.1, DK).rod([0.4, 1.7, e * 9.5], [1.1, 1.9, e * 7.5], 0.04, DK, 7).rod([-0.4, 1.7, e * 9.5], [-1.1, 1.9, e * 7.5], 0.04, DK, 7);
    for (let i = 0; i < 5; i++) b.box(-1.36 * e, 1.12, e * (6.4 + i * 1.2), 0.02, 0.3, 0.5, DK);
    for (const s of [-1, 1]) n.box(s * 0.98, 2.75, e * 4.55, 0.3, 0.55, 1.3, SE).box(s * 0.98, 0.95, e * 4.4, 0.3, 0.5, 0.9, SE); // závesy na nádobe
  }
  n.box(0, 1.95, 0, 2.5, 2.9, 7.8, BO).box(0, 3.46, 0, 2.62, 0.12, 7.95, SE).box(0, 0.47, 0, 2.62, 0.14, 7.95, SE); // nádoba s vekom a dnom
  for (let i = -5; i <= 5; i++) for (const s of [-1, 1]) n.box(s * 1.3, 1.95, i * 0.7, 0.12, 2.8, 0.1, SE); for (let i = -1; i <= 1; i++) n.geo(new THREE.CylinderGeometry(0.34, 0.38, 0.28, 16), OC, M(0, 3.66, i * 2.1)); // rebrá a zaslepené prírubové otvory
  for (const s of [-1, 1]) { n.box(s * 1.375, 2.2, 0, 0.02, 0.9, 1.3, 0xf2f0e6).box(s * 1.39, 2.2, 0, 0.02, 0.5, 0.12, DK); n.box(s * 1.39, 2.42, 0.16, 0.02, 0.1, 0.3, DK).box(s * 1.39, 2.42, -0.16, 0.02, 0.1, 0.3, DK); }
  return b;
}
export const TRAFO_VOZEN = {
  TRF: { ...V('TRF', 'Hlbinný vozeň s transformátorom', 'transformátor', 25.4, 18, 120000, hlbinny), odmena: true, lenKupa: true, tara: 60000, zisk: 'Kúpiť sa nedá. Vezieš ho v misiách Hore, dolu a Transformátor pre Lehotu.', podv: () => y25(), texty: [['Uaai 70 t', 0.13, 1.37, 8.6, '#1c1e20', 1.12]] },
};
