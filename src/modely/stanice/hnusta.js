// Hnúšťa: dlhá béžová prízemná stanica so sivou strechou, vedľa nej poschodový dom s tehlovočerveným poschodím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hnusta = blok({
  nazov: 'Hnúšťa', p: [199577835, 485769629], os: [0.32012, 0.94738], podlazia: 2,
  obrys: [[19.5, 0.0], [19.6, 11.4], [13.6, 11.5], [13.7, 12.9], [6.5, 12.9], [6.5, 11.5], [-0.0, 11.5], [0.2, 0.0]],
st: { OM: 0xdcc094, SOK: 0x9a8a70, vs: 0.5, RAM: 0x6b4a3a, KR: 0x6b625c, LEM: 0x57443a, DR: 0x57342a, KM: 0xa86a54 }, dl: 3.4, dlx: [-44, 21.6],
  D: [[-42, -14.8, 0.2, 7.8, 4.1, 's', { r: 2.4, pr: 0.7, w: 3.2, ow: [1.1, 1.5], k: [[-34, 4], [-24, 4]] }], [0, 19.6, 0, 11.5, 7.2, 's', { r: 3, n: 2, w: 2.9, ow: [1.1, 1.7], c: 0xb0564c, cs: 0xb0564c, kr: 0x7a4440, dolu: [3.6, 0xdcc094], k: [[4, 6], [10, 6], [16, 6]] }]], T: [['V', 4, 3.95, -14.8, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', -28, 3.4, 0.2, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
