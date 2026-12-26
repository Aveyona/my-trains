// Dolný Kubín zastávka: dlhá zelenkavá zastávka s plochou strechou a krytým nástupišťom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dolnykubinz = blok({
  nazov: 'Dolný Kubín zastávka', p: [192794567, 492119336], os: [-0.91373, 0.40632], podlazia: 1,
  obrys: [[0.2, 9.3], [0.0, 2.2], [13.8, 2.1], [13.8, 0.3], [33.4, 0.0], [33.7, 13.2], [14.9, 13.2], [14.6, 8.9]],
st: { OM: 0xb8d3b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57504a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 33.7, 1.7, 13.2, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[0.0, 33.7, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x57504a, k: 2.8, dy: 0.45 }]], T: [['N', 16.9, 2.95, -0.05, 4.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
