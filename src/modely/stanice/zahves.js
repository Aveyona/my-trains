// Záhorská Ves: okrová poschodová konečná stanica s hnedou strechou, štítom ku koľaji a ozdobným pásom medzi podlažiami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zahves = blok({
  nazov: 'Záhorská Ves', p: [168447218, 483775588], os: [-0.92961, -0.36855], podlazia: 2,
  obrys: [[-0.0, 0.0], [10.5, 0.0], [10.2, 12.1], [0.0, 12.1]],
st: { OM: 0xe0b86a, SOK: 0xa89478, vs: 0.6, RAM: 0x57382c, KR: 0x7c4c3a, LEM: 0x57302a, DR: 0x57302a, KM: 0xc9c0b0 }, dl: 4.4,
  D: [[0, 10.4, 0, 12.1, 7.2, 'q', { r: 2.9, n: 2, w: 3, ow: [1.1, 1.6], on: { sam: 0xc08a48 }, k: [[4, 6], [6.5, 9]] }]], T: [['N', 5.2, 4.1, -0.03, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const C = 0xb8823f; for (const z of [-0.06, 12.1]) { kv(0, 10.4, 3.4, 3.58, z, z + 0.06, C); kv(0, 10.4, 4.55, 4.7, z, z + 0.06, C); } for (const x of [-0.06, 10.4]) { kv(x, x + 0.06, 3.4, 3.58, 0, 12.1, C); kv(x, x + 0.06, 4.55, 4.7, 0, 12.1, C); } },
});
