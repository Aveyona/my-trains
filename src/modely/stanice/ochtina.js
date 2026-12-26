// Ochtiná: bielomodrastá prízemná stanica so štítom ku koľaji a bočnou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ochtina = blok({
  nazov: 'Ochtiná', p: [203302539, 486857082], os: [0.73964, 0.67301], podlazia: 1,
  obrys: [[8.9, -0.0], [8.8, 1.9], [13.9, 2.2], [13.1, 12.3], [0.0, 11.4], [0.3, -0.0]],
st: { OM: 0xdde1e2, SOK: 0x8a9094, vs: 0.6, RAM: 0x3f4a50, KR: 0x6b6460, LEM: 0x4a3a34, DR: 0x3a4248, KM: 0x9a5a4c }, dl: 3.4,
  D: [[0, 8.9, 0, 11.4, 4.3, 'q', { r: 2.9, w: 2.8, ow: [1.1, 1.8], dv: 2 }], [8.8, 13.6, 2, 11.9, 4.1, 's', { r: 2.6, w: 2.4, ow: [1.1, 1.6], k: [[11, 6]] }]], T: [['N', 4.45, 4.1, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.4, 1]]) S.b.rod([4.45, F + 5.8, z + s * 0.02], [4.45, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
