// Hontianske Tesáre: žltkastá poschodová stanica so štítom ku koľaji, medzi vysokými smrekmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const htesare = blok({
  nazov: 'Hontianske Tesáre', p: [189328799, 482084164], os: [-0.59572, 0.80319], podlazia: 2,
  obrys: [[0.0, 12.8], [-0.0, 0.0], [10.9, 0.0], [10.9, 12.8]],
st: { OM: 0xe2cf9c, SOK: 0x9a7a62, vs: 0.6, RAM: 0xeae2cc, KR: 0x7e5a4a, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.8,
  D: [[0, 10.9, 0, 12.8, 7, 'q', { r: 3.3, n: 2, w: 2.5, ow: [1, 1.8], k: [[8, 8]] }]], T: [['N', 5.45, 4.1, -0.03, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 12.8]) kv(0, 10.9, 3.35, 3.5, z, z + 0.06, 0xb58a5c);   for (const z of [-0.06, 12.8]) kv(0, 10.9, 4.65, 4.8, z, z + 0.06, 0xb58a5c); for (const [z, s] of [[0, -1], [12.8, 1]]) S.b.rod([5.45, F + 8.4, z + s * 0.02], [5.45, F + 8.4, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
