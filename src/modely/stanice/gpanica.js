// Gemerská Panica: sivobéžová zastávka s polvalbovým štítom ku koľaji a nižším bočným krídlom pod škridlou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gpanica = blok({
  nazov: 'Gemerská Panica', p: [203599438, 484804855], os: [0.54900, -0.83582], podlazia: 1,
  obrys: [[5.6, 0.0], [5.6, 4.1], [17.0, 4.1], [17.0, 10.8], [0.0, 10.8], [0.0, 0.0]],
st: { OM: 0xcfc3a8, SOK: 0xa09680, vs: 0.5, RAM: 0x7a5a44, KR: 0x7a6a5c, LEM: 0x57382c, DR: 0x57382c, KM: 0x8a5444 }, dl: 5,
  D: [[0, 5.6, 0, 10.8, 4, 'q', { r: 2.7, w: 2.4, k: [[2.8, 7.5]] }], [5.6, 17, 4.1, 10.8, 3.7, 's', { r: 2.6, w: 2.8 }]], K: [[5.6, 9.4, 1.6, 4.2, 3, 'p', { c: 0x7a6a5c, st: 0x57382c, k: 3, dy: 0.6 }]], T: [['N', 2.8, 3.95, 0, 3.2, 'GEMERSKÁ PANICA', { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
