// Medzibrodie nad Oravou: biela stanica s plochou strechou: poschodový blok a nízka hala s veľkým modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const medzibrodie = blok({
  nazov: 'Medzibrodie nad Oravou', p: [193460155, 492339163], os: [-0.49110, -0.87110], podlazia: 2,
  obrys: [[0.1, 12.1], [-0.0, 0.0], [21.7, 0.0], [21.7, 2.1], [32.4, 2.1], [32.6, 12.1]],
st: { OM: 0xecebe6, SOK: 0xa8a49a, vs: 0.4, RAM: 0x57443a, LEM: 0x8a5a48, DR: 0x7a302c, KM: 0xc9c4ba }, dl: 4.6,
  D: [[21.7, 32.5, 2.1, 12.1, 7, 'p', { n: 2, w: 2.7, ow: [1.2, 1.5], lh: 0.3, k: [[24, 8]] }], [0, 21.8, 0, 12.1, 4.2, 'p', { w: 3.4, ow: [2.2, 1.6], dv: 3, lh: 0.4 }]], T: [['N', 16.5, 3.65, 0, 7.5, 'MEDZIBRODIE NAD ORAVOU', { h: 0.8 }], ['V', 7, 5.3, 32.5, 6, 'MEDZIBRODIE NAD ORAVOU', { h: 0.7 }]],
});
