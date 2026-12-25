// Podrečany: sivá prízemná stanica s červenohnedou sedlovou strechou a stredným štítom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podrecany = blok({
  nazov: 'Podrečany', p: [195994806, 484055354], os: [0.29097, 0.95673], podlazia: 1,
  obrys: [[0.0, 3.1], [17.7, 3.1], [17.7, 0.0], [23.0, 0.0], [23.0, 1.3], [29.2, 1.3], [29.2, 10.4], [-0.0, 10.4]],
st: { OM: 0xc9bfae, SOK: 0x8a5a4c, vs: 0.8, RAM: 0x57443a, KR: 0x8a4c3c, LEM: 0x4a2c24 }, dl: 8,
  D: [[0, 29.2, 2.4, 10.4, 4, 's', { r: 3, w: 2.9, k: [[8, 6], [26, 7]] }]], Q: [[17.7, 23, 'N', 4, 2, 4, { n: 1, m: 2 }]], T: [['V', 6.4, 4.5, 29.2, 3.6]],
});
