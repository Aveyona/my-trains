// Drienovec: biela prízemná stanica s fialovohnedou strechou, stredným štítom a dvoma krídlami.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const drienovec = blok({
  nazov: 'Drienovec', p: [209504686, 486067878], os: [-0.96249, -0.27131], podlazia: 1,
  obrys: [[0, 0], [22, 0], [22, 8], [0, 8]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4450, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 22, 0, 8, 3.8, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[7.3, 4.4], [14.7, 4.4]] }]],  Q: [[7.3, 14.7, 'N', 3.8, 2.1, 5, { n: 1, m: 3 }]], T: [['N', 11.0, 3.6, -0.75, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
