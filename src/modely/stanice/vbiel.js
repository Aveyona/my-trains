// Veľký Biel: stará prízemná zastávka v tvare L s červenohnedou strechou a štítom ku koľajam.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vbiel = blok({
  nazov: 'Veľký Biel', p: [173620198, 482061001], os: [-0.98005, 0.19876], podlazia: 1,
  obrys: [[-0.0, 0.0], [14.3, 0.0], [14.3, 6.9], [7.0, 6.9], [7.1, 12.1], [0.2, 12.1]],
st: { OM: 0xd9ceb0, SOK: 0x8a8272, RAM: 0x5a5a58, KR: 0xa0523e, LEM: 0x4a332a, DR: 0x5f6468, KM: 0xc9b9a0 }, dl: 2.4,
  D: [[7, 14.3, 0.5, 6.9, 3.6, 's', { r: 2, w: 3 }], [0, 7.1, 0, 12.1, 3.9, 'q', { r: 2.6, w: 2.4, k: [[5, 8]] }]], T: [['N', 3.55, 4.4, 0, 3.4]],
});
