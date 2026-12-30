// Rapovce: ružovkastá poschodová stanica s atikovým štítom a dvoma vysokými komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rapovce = blok({
  nazov: 'Rapovce', p: [196773517, 482760275], os: [0.10559, -0.99441], podlazia: 2,
  obrys: [[0.0, 11.2], [-0.0, 0.0], [8.8, -0.0], [8.8, 11.2]],
st: { OM: 0xdcb49c, SOK: 0x9a7a68, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xc89c84, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.8, 0, 11.2, 9.6, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.3, k: [[2.5, 7], [6, 7]] }], [2.4, 6.4, 0.02, 3, 8.6, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.3 }]], T: [['N', 4.4, 3.85, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
