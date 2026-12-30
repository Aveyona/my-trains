// Muránska Dlhá Lúka: oranžová prízemná zastávka s hnedou polvalbovou strechou a okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mdluka = blok({
  nazov: 'Muránska Dlhá Lúka', p: [200827347, 487188680], os: [0.28297, 0.95913], podlazia: 1,
  obrys: [[8.2, 0.0], [8.2, 1.6], [15.6, 1.6], [15.7, 7.6], [8.4, 7.7], [8.3, 8.9], [0.0, 8.9], [0.0, 0.0]],
st: { OM: 0xd99a6c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4c44, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.3, 0, 8.9, 5.8, 'v', { r: 1.9, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }], [8.2, 15.7, 1.6, 7.6, 3.5, 's', { r: 1.9, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 4.15, 3.65, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
