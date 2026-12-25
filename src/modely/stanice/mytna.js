// Mýtna: broskyňová prízemná stanica s tmavou strechou, valbovým štítom a nízkou prístavbou s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mytna = blok({
  nazov: 'Mýtna', p: [195476172, 484657172], os: [0.93688, 0.34966], podlazia: 1,
  obrys: [[0.0, 0.0], [9.6, 0.0], [9.6, 1.7], [18.3, 1.7], [18.3, 9.7], [9.6, 9.7], [9.6, 12.1], [-0.0, 12.1]],
st: { OM: 0xe0b890, SOK: 0x9a8a78, vs: 0.8, RAM: 0xe9e2d4, KR: 0x57473c, LEM: 0x4a3228, DR: 0x5a332a, KM: 0x57493f }, dl: 5.8,
  D: [[0, 9.6, 0, 12.1, 4.1, 'q', { r: 4, w: 2.8, k: [[6, 7]] }], [9.6, 18.3, 1.7, 9.7, 3.7, 'p', { w: 2.8 }]], T: [['N', 4.8, 4.6, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5.7, 3.05, 18.3, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
