// Vysoká nad Kysucou: sivobiela prízemná stanica s tmavočervenou strechou, štítom ku koľaji a tehlovým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vysokank = blok({
  nazov: 'Vysoká nad Kysucou', p: [185489825, 493796150], os: [-0.97173, -0.23611], podlazia: 1,
  obrys: [[13.5, 13.0], [0.1, 13.7], [-0.0, -0.0], [11.1, 0.0], [11.1, 8.4], [13.5, 8.6]],
st: { OM: 0xd6d2c8, SOK: 0x5a3430, vs: 0.8, RAM: 0xf0efea, KR: 0x8c3436, LEM: 0x702c2c, DR: 0x57392e, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 11.1, 0, 13.4, 4.4, 'q', { r: 3.9, pe: 1, w: 3, k: [[5.5, 8]] }], [11, 13.5, 8.6, 13, 3, 'p', { w: 3, lem: 0xa03a3c }]], T: [['N', 5.55, 4.6, 0, 4.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
