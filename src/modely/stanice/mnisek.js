// Mníšek nad Hnilcom: sivobiela poschodová stanica s hnedočervenými pásmi, valbovou strechou a nízkym krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mnisek = blok({
  nazov: 'Mníšek nad Hnilcom', p: [208150185, 488114810], os: [0.86612, -0.49984], podlazia: 2,
  obrys: [[3.2, 14.0], [-0.0, 14.1], [0.1, 1.9], [7.1, 2.0], [7.1, 0.0], [10.1, 0.0], [10.0, 2.1], [17.2, 2.1], [17.2, 11.2], [12.1, 11.1], [12.1, 13.4], [3.3, 13.4]],
st: { OM: 0xdad6cc, SOK: 0x8a857c, vs: 0.7, RAM: 0x8a3a38, KR: 0x5f4f48, LEM: 0x57302a, DR: 0x7a302e, KM: 0x9a4a3a }, dl: 3.6,
  D: [[0, 10.1, 2, 13.8, 8.3, 'v', { r: 3.5, pe: 0.7, n: 2, w: 2.9, ow: [1.2, 1.7], k: [[5, 7]] }], [10, 17.2, 2.1, 11.2, 4.5, 's', { r: 2.3, w: 2.8 }], [7.1, 10.1, 0, 2.1, 3, 'p', { w: 2.6 }]], T: [['N', 3.6, 4.05, 2, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 8, 5.6, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const C = 0x8a3a38; for (const [y0, y1] of [[3.4, 3.58], [4.5, 4.68], [6.7, 6.95]]) { kv(0, 10.1, y0, y1, 1.94, 2, C); kv(0, 10.1, y0, y1, 13.8, 13.86, C); kv(-0.06, 0, y0, y1, 2, 13.8, C); } },
});
