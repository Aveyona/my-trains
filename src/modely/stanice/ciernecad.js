// Čierne pri Čadci: biela budova s hnedočervenými pásmi a nárožiami: vyššie krídlo so štítom a nižšia poschodová časť.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ciernecad = blok({
  nazov: 'Čierne pri Čadci', p: [188197775, 494951320], os: [0.65719, -0.75372], podlazia: 2,
  obrys: [[13.8, 1.7], [13.8, 5.3], [13.8, 12.7], [6.3, 12.7], [6.4, 12.4], [-0.0, 12.4], [0.2, 0.3], [6.2, 0.3], [6.2, -0.0], [7.5, 0.1], [13.8, 0.6]],
st: { OM: 0xe9e9e6, SOK: 0xa8684c, vs: 0.6, RAM: 0xeeece4, KR: 0x4a423e, LEM: 0x3c302c, DR: 0x57443a, KM: 0xa0483a }, dl: 5.4,
  D: [[0, 6.4, 0.3, 12.4, 8.5, 's', { r: 3.2, w: 2.7, n: 2, k: [[5.2, 7]] }], [6.3, 13.8, 0, 12.7, 10.1, 'q', { r: 2.6, w: 3, n: 2, ow: [1.4, 1.7] }]], T: [['N', 10, 4.3, -0.05, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const C = 0xb0684a; for (const [x0, x1, z0, z1, h] of [[0, 6.3, 0.3, 12.4, 7], [6.3, 13.8, 0, 12.7, 8.6]]) for (const z of [z0 - 0.04, z1 + 0.04]) { kv(x0, x1, 3.6, 3.95, z - 0.05, z + 0.05, C); kv(x0, x1, h - 0.5, h - 0.05, z - 0.05, z + 0.05, C); kv(x0, x0 + 0.55, 0, h, z - 0.04, z + 0.04, C); kv(x1 - 0.55, x1, 0, h, z - 0.04, z + 0.04, C); } for (const z of [0.05, 12.65]) S.okno(z < 1 ? 'N' : 'S', z < 1 ? 0 : 12.7, 10.05, F + 9.1, 1.6, 1.2, { n: 2 }); },
});
