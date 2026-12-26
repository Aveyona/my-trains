// Šarišské Lúky: žltá poschodová stanica s hnedočervenou strechou, modrým pásom a nižšou halou s krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sluky = blok({
  nazov: 'Šarišské Lúky', p: [212672949, 490160071], os: [0.10920, -0.99402], podlazia: 2,
  obrys: [[29.0, 9.9], [9.1, 10.0], [9.0, 8.7], [-0.0, 8.7], [0.0, -0.0], [29.0, -0.0]],
st: { OM: 0xe9d290, SOK: 0x8a7a68, vs: 0.6, RAM: 0x6b4a3a, KR: 0x864238, LEM: 0x57302a, DR: 0x57342a, KM: 0xb5806a }, dl: 5,
  D: [[9, 29, 0.6, 10, 7, 'v', { r: 2.6, pe: 0.7, n: 2, w: 2.9, ow: [1.2, 1.5], k: [[14, 5], [24, 5]] }], [0, 9.1, 0, 8.7, 3.8, 'v', { r: 2.3, pe: 0.9, w: 2.9, ow: [1.6, 1.5] }]], T: [['N', 14, 4.05, 0.6, 3.4], ['Z', 4.4, 3.3, 0, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(20.5, 23, 0.1, 6.6, 0.5, 0.58, 0x7fa3c0); },
});
