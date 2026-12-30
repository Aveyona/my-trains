// Bratislava-Nové Mesto: biela hala s veľkými presklenými stenami k mestu a dlhá nízka červenohnedá budova pri koľajach.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const banm = blok({
  nazov: 'Bratislava-Nové Mesto', p: [171454479, 481721923], os: [0.82508, 0.56501], podlazia: 2,
  skryte: [[214.5, 19.0], [194.8, -3.3], [181.8, -22.3], [90.9, -39.9]],
  obrys: [[163.5, 14.8], [144.1, 15.6], [115.5, 15.3], [115.6, 28.6], [107.2, 28.5], [107.5, 34.8], [107.2, 40.6], [85.5, 41.2], [85.0, 36.5], [84.1, 28.8], [77.0, 28.5], [76.9, 15.5], [59.5, 15.9], [59.0, 7.2], [-0.0, 7.5], [0.2, 3.8], [73.3, 2.5], [73.1, 0.0], [163.4, 0.0], [163.5, 6.3]],
st: { OM: 0xa8503f, SOK: 0x8d8f90, RAM: 0xd9dcda, LEM: 0xe3e1da, DR: 0x4a5a64 }, dl: 2.2,
  D: [[73.2, 163.4, 0.2, 15.4, 4.6, 'p', { ow: [2, 1.9], w: 3.4 }], [0, 73.2, 3, 7.4, 8.4, 'p', { ow: [1.8, 1.7], w: 3.4 }], [77, 115.6, 15.4, 28.6, 7.4, 'p', { ow: [1.8, 1.7] }], [85.2, 107.3, 28.6, 40.8, 11, 'p', { c: 0xecebe5, sk: 'SZV', w: 2.4 }]],
  T: [['S', 96, 10.4, 40.8, 9]],
});
