// Zvolenská Slatina: žltá prízemná stanica s červenohnedou valbovou strechou a krytým stĺporadím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zslatina = blok({
  nazov: 'Zvolenská Slatina', p: [192609439, 485590897], os: [-0.88570, 0.46427], podlazia: 1,
  skryte: [[34.1, 165.3]],
  obrys: [[11.8, 0.2], [11.8, 1.8], [29.8, 2.0], [29.8, 10.3], [0.0, 10.3], [0.1, -0.0]],
st: { OM: 0xecc968, SOK: 0x8a7a5c, vs: 0.8, RAM: 0x57443a, KR: 0xa04c38, LEM: 0x5a3228, DR: 0x5a5a58, KM: 0xe0c078 }, dl: 10.6,
  D: [[0, 29.8, 2, 10.3, 4.9, 'v', { r: 2.7, w: 2.9, k: [[22, 7]] }], [0, 11.8, 0.1, 2.1, 3.9, 'p', { w: 2.8 }]], K: [[11.8, 29.8, 0, 2.1, 3.4, 'k', { l: 0xa04c38, c: 0xa04c38, pod: 0xd9c89a, st: 0xecc968, zs: 0.4, k: 3.4, rs: 0.18, h: 0.3 }]], T: [['Z', 5.4, 3.65, 0, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 6, 3.6, -0.3, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
