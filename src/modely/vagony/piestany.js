// Plošinový vozeň so železnou sochou z misie Dvadsaťdva ton ticha (data/misie-piestany.json). Podoba sochy je vymyslená: tri zvarené železné bloky, spolu asi 6 m.
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { plosina } from './krompachy.js';

const ZE = [0x6b4433, 0x7a4d38, 0x5c3b2e], HR = 0x8a5a40, DR = 0x9a7a50, OC = 0x3a3f42;
/** socha leží pozdĺž vozňa, y0 = výška, na ktorej leží; používa ju aj src/piestany.js, keď visí na žeriave */
export function socha(n, y0) {
  n.box(0, y0 + 0.42, -1.75, 0.92, 0.84, 2.5, ZE[0], 0.06).box(0.08, y0 + 0.47, 0.55, 0.8, 0.94, 2.3, ZE[1], -0.05).box(-0.04, y0 + 0.36, 2.35, 0.98, 0.72, 1.5, ZE[2], 0.1);
  for (const [x, z, h, w] of [[0.1, -2.5, 0.92, 0.5], [-0.15, -1.1, 0.95, 0.42], [0.2, 0.3, 1.04, 0.36], [-0.05, 1.2, 1.02, 0.44], [0.05, 2.5, 0.8, 0.5]]) n.box(x, y0 + h / 2 + 0.02, z, w, h, 0.34, HR, 0.12);
}
function soSochou() {
  const b = new Builder(); plosina(b, 13.4); const n = (b.nk = new Builder()); n.casti = undefined; socha(n, 1.42);
  for (const z of [-2.4, 0, 2.4]) n.box(0, 1.33, z, 2.3, 0.18, 0.24, DR); for (const s of [-1, 1]) for (const z of [-3.6, 3.6]) n.rod([s * 0.4, 2.2, z * 0.6], [s * 1.34, 1.26, z], 0.022, OC, 6);
  return b;
}
export const PIESTANY = {
  SOH: { ...V('SOH', 'Plošinový vozeň so železnou sochou', 'železná socha', 14.58, 4.3, 48000, soSochou), odmena: true, lenKupa: true, tara: 26000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Dvadsaťdva ton ticha.', podv: () => y25(), texty: [['Náklad: 22 t', 0.13, 1.0, 0, '#f2f4f4', 1.395]] },
};
