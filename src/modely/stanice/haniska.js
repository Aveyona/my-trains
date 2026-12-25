// Haniska pri Košiciach: žltá stanica: poschodová časť s pásmi okien, vstupná hala s červenými dverami a široká strieška.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const haniska = blok({
  nazov: 'Haniska pri Košiciach', p: [212484025, 486310701], os: [0.78483, -0.61972], podlazia: 2,
  skryte: [[-137.7, -99.3]],
  obrys: [[27.1, 14.0], [27.1, 14.7], [21.0, 14.7], [15.4, 14.7], [15.4, 13.9], [0.0, 13.9], [0.0, 1.0], [20.9, 1.0], [26.7, 1.0], [26.7, -0.0], [34.9, 0.0], [34.9, 1.2], [51.1, 1.2], [51.1, 14.0]],
st: { OM: 0xe6cf94, SOK: 0x8f5a4a, RAM: 0x6b3a30, LEM: 0x7a5a48, DR: 0x8a332a }, dl: 12,
  D: [[0, 27, 1, 14, 7.4, 'p', { ow: [2, 1.6], w: 3, lem: 0xd3bc84 }], [27, 51.1, 1.2, 14, 4.3, 'p', { ow: [2, 1.7], w: 3.2, pe: 0.7 }], [15.4, 21, 14, 14.7, 4, 'p', { w: 2 }]], K: [[14, 49, -1.4, 1.2, 3.8, 'k', { l: 0x7a5a48, c: 0x8a867c, pod: 0xc9b78a, st: 0x8a4a3c, zs: -0.8, k: 5.6, h: 0.45 }]], T: [['N', 31, 4.75, -1.0, 8, undefined, { bg: '#e6cf94', fg: '#3a322c' }], ['S', 38, 3.9, 14.4, 7]],
  e: (S, { F }) => { S.b.box(38, F + 1.7, 14.06, 13, 3, 0.1, 0x7a2f28); for (let i = 0; i < 8; i++) if (i !== 3 && i !== 4) S.okno('S', 14.1, 32.6 + i * 1.55, F + 1.9, 1.2, 2.2, { n: 1, p: 0, par: 0 }); S.dvere('S', 14.12, 38, 2.6, 2.6, { sklo: 1 }); },
});
