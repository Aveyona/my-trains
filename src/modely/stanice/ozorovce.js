// Horné Ozorovce: žltá prízemná stanica s bielymi nárožiami a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ozorovce = blok({
  nazov: 'Horné Ozorovce', p: [182332018, 487369782], os: [-0.77820, -0.62802], podlazia: 1,
  obrys: [[0.0, 11.0], [0.1, 0.0], [8.6, 0.0], [8.7, 11.0]],
st: { OM: 0xe6d08c, SOK: 0x8a7a6a, vs: 0.5, RAM: 0x57382c, KR: 0x57504a, LEM: 0x57302a, DR: 0x4a302a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 8.6, 0, 11, 4.4, 'q', { r: 3, w: 2.6, ow: [1.1, 1.8], k: [[6.5, 6]] }]], T: [['N', 4.3, 4.1, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.300000000000001, -1], [0.25, 11, 4.300000000000001, 1], [8.35, 0, 4.300000000000001, -1], [8.35, 11, 4.300000000000001, 1]], 0xeeeae0, 0.5); for (const [z, s] of [[0, -1], [11, 1]]) S.b.rod([4.3, F + 5.9, z + s * 0.02], [4.3, F + 5.9, z + s * 0.1], 0.32, 0xe6e2d6, 14); },
});
