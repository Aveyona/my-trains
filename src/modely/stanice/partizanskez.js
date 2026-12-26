// Partizánske zastávka: broskyňová prízemná stanica s kamennými nárožiami, tmavou strechou a dvoma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const partizanskez = blok({
  nazov: 'Partizánske zastávka', p: [183938282, 486273386], os: [-0.90256, -0.43057], podlazia: 1,
  skryte: [[-56.8, 30.4], [-46.3, 28.3], [83.9, -34.6], [-242.6, -99.5], [55.8, 11.9]],
  obrys: [[6.6, 12.4], [6.6, 0.0], [0.0, 0.0], [-0.0, 12.4]],
st: { OM: 0xe4bf92, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x4f4a48, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 6.6, 0, 12.4, 4.1, 'q', { r: 2.2, w: 2.8, ow: [1, 1.6], k: [[3.3, 4], [3.3, 9]] }]], T: [['N', 3.3, 3.85, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 3.9999999999999996, -1], [0.25, 12.4, 3.9999999999999996, 1], [6.35, 0, 3.9999999999999996, -1], [6.35, 12.4, 3.9999999999999996, 1]], 0xb58a68, 0.5); },
});
