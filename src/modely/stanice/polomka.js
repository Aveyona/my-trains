// Polomka: tehlovožltý poschodový domček s plochou strechou a dlhým nízkym krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const polomka = blok({
  nazov: 'Polomka', p: [198545572, 488465826], os: [-0.98825, 0.15287], podlazia: 2,
  obrys: [[-0.0, 6.0], [0.3, -0.0], [24.5, 0.0], [24.5, 2.3], [24.5, 6.0]],
st: { OM: 0xd09a5c, SOK: 0x8a7258, vs: 0.5, RAM: 0xb04438, KR: 0x6b3430, LEM: 0x9a7048, DR: 0xe0dcd0, KM: 0x57504a }, dl: 8.4,
  D: [[-8.6, 0.5, -5, 6, 5.8, 'p', { n: 2, w: 2.9, ow: [1.7, 1.5], lh: 0.3, k: [[-6, 3]] }], [0.4, 24.5, 0, 6, 3.4, 's', { r: 1.6, w: 3, c: 0x8a4438 }]], T: [['N', -4, 4.05, -5, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', -2, 5, 0.5, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
