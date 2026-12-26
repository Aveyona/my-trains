// Blhovce: dlhá prízemná stanica so sivou brizolitovou omietkou, okrovým pásom a tehlovočervenou valbovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const blhovce = blok({
  nazov: 'Blhovce', p: [199549120, 482772696], os: [0.25547, 0.96682], podlazia: 1,
  obrys: [[0.0, 8.6], [0.0, 0.0], [24.1, -0.0], [24.1, 8.6]],
st: { OM: 0xb5aea2, SOK: 0x8f887c, vs: 0.4, RAM: 0xe0c08a, KR: 0x99563f, LEM: 0x6b2f2a, DR: 0x57342a, KM: 0xe0dcd2 }, dl: 3.4,
  D: [[0, 24.1, 0, 8.6, 4.5, 'v', { r: 3, pe: 0.7, w: 2.9, ow: [1.3, 1.5], dv: 4, h1: 0.4, k: [[11, 3.5]] }]], T: [['N', 12, 3.4, 0, 4], ['S', 7, 3.35, 8.6, 3]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.03, 8.6]) kv(0, 24.1, 4.1, 4.4, z, z + 0.03, 0xd6a860); },
});
