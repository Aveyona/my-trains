// Trenčianske Jastrabie: ružovobiela prízemná stanica s bielymi nárožiami, okrúhlym okienkom a tyrkysovým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tjastrabie = blok({
  nazov: 'Trenčianske Jastrabie', p: [181189507, 488008765], os: [0.83011, 0.55760], podlazia: 1,
  skryte: [[-71.6, -92.5], [-64.9, -93.9], [-78.1, -90.7]],
  obrys: [[0.0, 0.0], [11.1, 0.0], [11.1, 11.8], [-0.0, 11.8]],
st: { OM: 0xe4d2c4, SOK: 0x57504c, vs: 0.6, RAM: 0x57443a, KR: 0x4a4442, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.6, lampy: 0,
  D: [[0, 11.1, 0, 11.8, 4.3, 'q', { r: 3.7, w: 2.8, ow: [1, 1.6], k: [[7, 7]] }]], T: [['N', 5.55, 4.1, 0, 3.4, undefined, { bg: '#2f6a78', fg: '#ffffff' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.2, -1], [0.25, 11.8, 4.2, 1], [10.85, 0, 4.2, -1], [10.85, 11.8, 4.2, 1]], 0xeeece6, 0.5); for (const [z, s] of [[0, -1], [11.8, 1]]) S.b.rod([5.55, F + 6.2, z + s * 0.02], [5.55, F + 6.2, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
