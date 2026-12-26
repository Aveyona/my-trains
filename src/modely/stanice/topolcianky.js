// Topoľčianky: sivofialová stanica s vysokým stredným štítom, hnedou strechou a nízkymi krídlami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const topolcianky = blok({
  nazov: 'Topoľčianky', p: [184068553, 484121084], os: [-0.57002, 0.82163], podlazia: 2,
  obrys: [[-0.0, 0.0], [18.8, 0.0], [18.8, 7.4], [14.7, 7.6], [15.0, 15.7], [5.5, 16.2], [5.0, 10.0], [0.2, 10.3]],
st: { OM: 0xc9c3cc, SOK: 0x6b655f, vs: 0.8, RAM: 0xb5b0b5, KR: 0x8a5a3e, LEM: 0x57382c, DR: 0x4a3a34, KM: 0x8a5a4c }, dl: 3,
  D: [[0, 18.8, 0.4, 8, 4, 's', { r: 3.4, w: 3.1, ow: [1.2, 1.7] }], [5.2, 14.3, 0, 15.8, 6.8, 'q', { r: 2.8, n: 2, w: 2.9, ow: [1.1, 1.6] }]], T: [['N', 9.75, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [15.8, 1]]) S.b.rod([9.75, F + 8, z + s * 0.02], [9.75, F + 8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
