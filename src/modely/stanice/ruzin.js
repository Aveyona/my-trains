// Ružín: biely poschodový dom so štítmi a svetlou plechovou strechou, nízke krídlo a tmavočervené dvere.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ruzin = blok({
  nazov: 'Ružín', p: [211092874, 488750721], os: [-0.81928, 0.57339], podlazia: 2,
  obrys: [[0.0, 4.6], [9.4, 4.6], [9.4, 0.0], [14.2, 0.1], [14.2, 1.6], [24.1, 1.6], [24.0, 11.9], [13.8, 11.9], [13.8, 10.5], [0.0, 10.5]],
st: { OM: 0xefece2, SOK: 0x8a867c, vs: 0.9, RAM: 0x7a332a, KR: 0xc9c0ae, LEM: 0x8a8274, DR: 0x8a332a, KM: 0x9a4a38 }, dl: 4.4,
  D: [[13.8, 24.1, 1.6, 11.9, 6.8, 's', { r: 3.6, w: 2.6, k: [[17, 6], [21, 8]] }], [0, 13.8, 3, 10.5, 4.6, 's', { r: 2.2, w: 2.7 }]],
  K: [[3, 14, 0.4, 3, 3.2, 'p', { c: 0xc9c0ae, st: 0x7a4a3a, dy: 0.7 }]], T: [['V', 6.8, 4.8, 24.1, 3.4], ['N', 19, 4.3, 1.6, 3.4]],
});
