// Komárno: marhuľová budova: vysoká hala s oknami nad prístreškom, po stranách nízke krídla a poschodové konce s červenými strechami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const komarno = blok({
  nazov: 'Komárno', p: [181249836, 477688750], os: [0.93844, -0.34544], podlazia: 2,
  skryte: [[-84.6, -77.6], [137.1, 76.8], [115.1, 83.4], [178.9, 63.0], [211.1, 83.9], [198.6, 55.7], [3.2, -1.3]],
  obrys: [[96.2, 20.1], [96.4, 9.5], [79.1, 9.4], [79.1, 20.2], [69.5, 20.2], [69.5, 19.0], [52.5, 19.0], [52.5, 20.2], [33.9, 20.3], [24.6, 20.3], [24.7, 19.0], [9.7, 18.8], [9.8, 20.0], [0.1, 20.1], [0.0, 1.7], [39.9, 1.7], [96.4, 1.7], [96.4, 0.0], [108.4, 0.0], [108.2, 20.2]],
st: { OM: 0xe0b48f, SOK: 0x7d5a48, RAM: 0x6b5a50, KR: 0xa8503c, LEM: 0x6b4038 }, dl: 6.2,
  D: [[0, 9.8, 1.7, 20, 7.4, 'v', { r: 3 }], [9.8, 24.6, 1.7, 14, 4.2, 's', { r: 3 }], [24.6, 52.5, 1.7, 20.3, 10.2, 'p', { sk: 'S', w: 4.4, lem: 0xc9a080 }], [52.5, 96.4, 1.7, 14, 4.2, 's', { r: 3 }], [69.5, 79.1, 14, 20.2, 4.2, 'q', { r: 2 }], [96.4, 108.4, 0, 20.2, 7.4, 'v', { r: 3.2 }]],
  K: [[0.2, 96.2, -4, 1.7, 3.3, 'p', { c: 0x8f4a3c, st: 0x6b5a50, k: 5 }]], T: [['N', 38.5, 6.4, 1.7, 5], ['V', 10, 5.2, 108.4, 4], ['N', 80, 3.2, -4, 4]],
});
