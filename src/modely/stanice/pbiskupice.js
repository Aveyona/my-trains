// Podunajské Biskupice: béžová poschodová stanica s hnedou strechou a veľkým štítom s okrúhlym okienkom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pbiskupice = blok({
  nazov: 'Podunajské Biskupice', p: [172205823, 481314289], os: [0.28814, 0.95759], podlazia: 2,
  obrys: [[-0.0, 11.3], [0.2, 5.0], [6.4, 5.2], [6.5, 0.2], [26.4, 0.0], [26.6, 11.3]],
st: { OM: 0xe2cfa4, SOK: 0x9a8a72, vs: 0.6, RAM: 0x6b4a36, KR: 0x57453c, LEM: 0x4a332a, DR: 0x57342a, KM: 0x8a5444 }, dl: 3.2,
  D: [[15.4, 26.5, 0, 11.3, 7.2, 'q', { r: 3.4, n: 2, w: 3, k: [[24, 7]] }], [6.4, 15.6, 0.7, 11.2, 8.2, 's', { r: 3.2, n: 2, w: 3 }], [0, 6.5, 5.1, 11.3, 3.4, 'p', { w: 2.8 }]], T: [['N', 21, 4.05, 0, 6.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.3, 1]]) S.b.rod([21, F + 8.8, z + s * 0.02], [21, F + 8.8, z + s * 0.1], 0.42, 0x4a3a32, 16); },
});
