// Jesenské zastávka: ošúchaná ružovookrová zastávka pri priecestí s hnedou vlnitou strechou a schodíkmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jesenskez = blok({
  nazov: 'Jesenské zastávka', p: [200770899, 483051313], os: [-0.01045, -0.99995], podlazia: 1,
  obrys: [[9.5, 5.3], [0.0, 6.0], [0.1, 1.2], [10.8, 1.2], [10.7, 0.1], [16.7, -0.0], [16.6, 4.9]],
st: { OM: 0xd6b698, SOK: 0xa89a88, vs: 0.5, RAM: 0x7a6250, KR: 0x57463c, LEM: 0x3f332c, DR: 0x57342a, KM: 0x5f5a54 }, dl: 3.4,
  D: [[10.7, 16.7, 0, 5, 3.9, 'q', { r: 1.8, bez: 'V', w: 2.6, k: [[13.7, 3.4]] }], [0, 10.7, 1.2, 6, 3.6, 's', { r: 1.7, w: 2.9 }]], T: [['N', 13.7, 3.45, 0, 2.6, 'JESENSKÉ ZASTÁVKA', { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); S.dvere('V', 16.7, 3.2, 1, 2.1, {}); kv(16.7, 18, -0.3, 0.12, 2.5, 4.1, 0x9a948a); for (const i of [0, 1, 2]) kv(16.7, 18, -0.3, 0 - i * 0.1, 2.5 - (i + 1) * 0.35, 2.5 - i * 0.35, 0xa39d92); kv(16.7, 16.75, 3.1, 3.7, 0.3, 4.7, 0xd9a860); },
});
