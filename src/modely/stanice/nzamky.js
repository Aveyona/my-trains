// Nové Zámky: vysoká hala s presklenou stenou k mestu a žltozeleným lemom, vedľa nej nízke krídlo; prestrešenie pri koľajach.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nzamky = blok({
  nazov: 'Nové Zámky', p: [181729855, 479953655], os: [0.75411, 0.65675], podlazia: 2,
  skryte: [[111.4, -4.9]],
  obrys: [[62.6, 6.8], [52.8, 6.8], [52.8, 12.9], [19.3, 12.8], [19.3, 7.7], [12.9, 7.7], [12.8, 34.8], [0.0, 34.8], [0.1, 0.5], [12.9, 0.5], [12.9, -0.0], [62.6, -0.0]],
st: { OM: 0xd9d6c8, SOK: 0x8f897d, RAM: 0xc9ccc8, LEM: 0xb9b06a, DR: 0x4a5054 }, dl: 10,
  D: [[62.6, 93.1, 0, 26.4, 8.2, 'p', { n: 3, sk: 'S', w: 2.5, lh: 1.3, lem: 0xb5b06a, pe: 0.7, ow: [1.8, 1.7] }], [12.9, 62.6, 0, 6.8, 7.6, 'p', { ow: [2, 1.9] }], [19.3, 52.8, 6.8, 12.9, 4.4, 'p', { ow: [2, 1.9] }], [0, 12.9, 0.5, 34.8, 7.6, 'p', { ow: [1.8, 1.7] }]],
  K: [[62.7, 94, -3, 0, 4.4, 'k', { l: 0x8f938f, st: 0x8f938f, zs: -2.2, k: 6 }]], T: [['S', 77.8, 8.8, 27.1, 9, 'NOVÉ ZÁMKY', { bg: '#b5b06a', fg: '#f5f3e8' }], ['N', 77.8, 7.6, 0, 7]],
  e: (S, { F }) => { S.krov(70, 86, 26.4, 31, F + 3.8, { l: 0xb5604a, st: 0x8f938f, Z: [30.4], k: 5 }); },
});
