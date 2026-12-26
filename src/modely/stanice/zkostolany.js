// Zemianske Kostoľany: žltozelená nízka stanica s dlhým tmavým prístreškom a vyššími blokmi po stranách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zkostolany = blok({
  nazov: 'Zemianske Kostoľany', p: [185194426, 486842736], os: [0.32362, -0.94619], podlazia: 1,
  obrys: [[31.0, 0.0], [31.1, 12.2], [16.0, 12.2], [16.1, 14.2], [-0.0, 14.2], [0.1, 0.0]],
st: { OM: 0xd6d3a2, SOK: 0x8f8a70, vs: 0.5, RAM: 0x57504a, LEM: 0x57443c, DR: 0x57382c }, dl: 3.6,
  D: [[12, 31.3, 0.2, 12.2, 4, 'p', { sk: 'N', w: 2.8, lh: 0.4 }], [0, 12.1, 0.2, 14.2, 7, 'p', { n: 2, w: 3, lh: 0.4, lem: 0xc6c394 }], [31.3, 42, 0.1, 18.9, 5.6, 'p', { n: 1, w: 3.4, ow: [1.8, 1.6], lem: 0xc6c394 }]], K: [[0, 31.3, -3, 0.3, 3.5, 'k', { l: 0x4a3a34, c: 0x6b655c, pod: 0x9a8a78, st: 0x57443c, zs: -2.5, k: 4.4, h: 0.5 }]], T: [['N', 20, 3.95, -3, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
