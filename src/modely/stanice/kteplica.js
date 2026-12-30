// Kunova Teplica: biela prízemná stanica s dvoma štítmi na krajoch a nízkym spojovacím krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kteplica = blok({
  nazov: 'Kunova Teplica', p: [203845975, 486081513], os: [0.03029, 0.99954], podlazia: 1,
  obrys: [[10.4, 0.8], [16.4, 0.8], [16.4, 0.0], [26.6, 0.0], [26.6, 12.8], [17.5, 12.8], [17.5, 10.1], [10.5, 10.1], [10.5, 12.8], [0.0, 12.8], [-0.0, 0.4], [10.4, 0.4]],
st: { OM: 0xe2e1de, SOK: 0x8a857e, vs: 0.6, RAM: 0x6b7a84, KR: 0x864e42, LEM: 0x4a332a, DR: 0x6b7a84, KM: 0x8a5a4c }, dl: 3.6,
  D: [[0, 10.4, 0.4, 12.8, 4.5, 'q', { r: 3.5, w: 2.8, ow: [1.1, 1.7] }], [16.4, 26.6, 0, 12.8, 4.4, 'q', { r: 3.7, w: 2.8, ow: [1.1, 1.7] }], [10.3, 16.5, 0.8, 10.1, 4.3, 's', { r: 3.5, w: 2.9, ow: [1.1, 1.6], k: [[13, 6]] }]], T: [['N', 5.2, 3.8, 0.4, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0.4, -1], [12.8, 1]]) S.b.rod([5.2, F + 5.7, z + s * 0.02], [5.2, F + 5.7, z + s * 0.1], 0.32, 0x4a3a32, 14); for (const [z, s] of [[0, -1], [12.8, 1]]) S.b.rod([21.5, F + 5.7, z + s * 0.02], [21.5, F + 5.7, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
