// Alekšince: biela prízemná stanica so štítom ku koľaji, čiernym názvom a nižším krídlom s hnedými dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const aleksince = blok({
  nazov: 'Alekšince', p: [179427196, 483635684], os: [0.99805, 0.06247], podlazia: 1,
  obrys: [[14.1, 11.1], [-0.0, 11.1], [0.0, 0.0], [14.1, 0.0]],
st: { OM: 0xeae8e2, SOK: 0x8a7a72, vs: 0.5, RAM: 0x57302a, KR: 0x7e5a4a, LEM: 0x57302a, DR: 0x6b302a, KM: 0xa05a44 }, dl: 4,
  D: [[6, 14.1, 0, 11.1, 4.3, 'q', { r: 2.9, w: 2.6, ow: [1, 1.7], k: [[8, 6]] }], [0, 6.1, 0, 9, 3.3, 's', { r: 1.5, w: 2.8, ow: [1.1, 1.5], dv: 2 }]], T: [['N', 10.05, 4.2, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([10.05, F + 5.8, z + s * 0.02], [10.05, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
