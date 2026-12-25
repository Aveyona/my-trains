// Kláštor pod Znievom: žltá prízemná stanica s červenou strechou, vysokým bočným štítom a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const klastorpz = blok({
  nazov: 'Kláštor pod Znievom', p: [188526135, 489565345], os: [-0.41784, 0.90852], podlazia: 1,
  obrys: [[0.7, 6.4], [-0.0, 6.2], [0.1, 0.5], [10.8, 0.7], [10.8, 0.0], [25.4, 0.0], [25.4, 9.6], [10.9, 9.9], [10.9, 12.1], [0.9, 12.4]],
st: { OM: 0xeacb60, SOK: 0xa89a80, vs: 0.6, RAM: 0x6b4a38, KR: 0xb04a38, LEM: 0x6b3a2c, DR: 0x6b4630, KM: 0x9a5444 }, dl: 5.4,
  D: [[0, 10.9, 0.6, 12.2, 4, 's', { r: 4, w: 2.8, k: [[5, 7]] }], [10.9, 25.4, 2.2, 9.7, 3.7, 'v', { r: 2.8, h0: 0.1, w: 2.8, k: [[17, 6]] }]], K: [[10.9, 25.4, 0, 2.3, 3.1, 'p', { c: 0xb04a38, st: 0x6b4630, k: 2.8, dy: 0.6 }]], T: [['Z', 6.4, 4.4, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 18, 2.95, -0.1, 5.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
