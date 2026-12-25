// Hronec: biely domček so štítom ku koľaji, olivovohnedou sedlovou strechou a názvom nad dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hronec = blok({
  nazov: 'Hronec', p: [195752234, 488005444], os: [-0.95289, -0.30330], podlazia: 1,
  obrys: [[9.5, 12.0], [0.0, 12.0], [-0.0, 0.0], [9.5, 0.0], [9.5, 6.6]],
st: { OM: 0xeae9e4, SOK: 0xb5b2a8, vs: 0.4, RAM: 0x57605a, KR: 0x6b5c44, LEM: 0x57432f, DR: 0x57504a, KM: 0x8a4a3c }, dl: 3.6,
  D: [[0, 9.5, 0, 12, 3.8, 'q', { r: 4.2, pe: 0.9, w: 2.9, k: [[5.8, 5], [5.8, 8]] }]], T: [['N', 4.75, 4.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.rod([4.75, F + 6.1, -0.03], [4.75, F + 6.1, -0.09], 0.36, 0x33383a, 14); },
});
