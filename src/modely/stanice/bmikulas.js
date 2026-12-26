// Borský Mikuláš: žltá prízemná stanica s hnedým soklom, štítmi do dvoch strán a krytým zádverím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bmikulas = blok({
  nazov: 'Borský Mikuláš', p: [171917506, 486422678], os: [0.93030, -0.36679], podlazia: 1,
  obrys: [[-0.0, -0.0], [14.2, -0.0], [14.2, 12.1], [0.0, 12.1]],
st: { OM: 0xe6cc80, SOK: 0x57382f, vs: 0.7, RAM: 0x57342a, KR: 0x7a6a5e, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 8.6, 0, 12.1, 4.2, 'q', { r: 2.8, w: 2.7, ow: [1, 1.7], on: { sam: 0xeae0c0 } }], [8.5, 14.2, 0.4, 11.7, 4.1, 's', { r: 2.7, w: 2.6, ow: [1, 1.7], on: { sam: 0xeae0c0 }, k: [[11, 6]] }]], K: [[-6, 0, 2, 8, 3, 'p', { c: 0x57443c, st: 0x4a302a, k: 2.8, dy: 0.5 }]], T: [['N', 4.3, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
