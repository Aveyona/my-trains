// Ladice: žltá prízemná stanica s tehlovočervenými pásmi, stanovou strechou a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ladice = blok({
  nazov: 'Ladice', p: [182665633, 483797695], os: [-0.35665, 0.93424], podlazia: 1,
  obrys: [[0.2, 2.2], [5.5, 2.3], [5.5, 0.0], [13.7, 0.0], [13.6, 10.6], [5.3, 10.6], [5.4, 8.2], [-0.0, 8.2]],
st: { OM: 0xe9c882, SOK: 0x8a5a48, vs: 0.7, RAM: 0x57342a, KR: 0x8a5242, LEM: 0x6b342c, DR: 0x6b342c, KM: 0x9a5444 }, dl: 4.4,
  D: [[5.4, 13.7, 0, 10.6, 4.3, 'v', { r: 2.6, pe: 0.8, w: 2.7, ow: [1.1, 1.6], k: [[8, 5], [11, 5]] }], [0, 5.5, 2.3, 8.2, 3.4, 's', { r: 1.4, w: 2.6, c: 0xa8604a, cs: 0xa8604a }]], T: [['N', 9.55, 3.5, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 10.6]) kv(5.4, 13.7, 3.9, 4.15, z, z + 0.06, 0x9a4438); },
});
