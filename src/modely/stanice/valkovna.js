// Vaľkovňa: krémový domček s oranžovou škridlou, dreveným štítom a dvierkami na povalu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const valkovna = blok({
  nazov: 'Vaľkovňa', p: [200670534, 488339475], os: [-0.84535, -0.53422], podlazia: 1,
  obrys: [[-0.0, 0.0], [13.6, 0.0], [13.6, 6.2], [0.3, 6.2]],
st: { OM: 0xe0d9c6, SOK: 0xb0a894, vs: 0.4, RAM: 0x7a5a46, KR: 0xa8583c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a6a58 }, dl: 4,
  D: [[0, 13.6, 0, 6.2, 4.2, 's', { r: 2.3, pr: 0.7, w: 3, ow: [1, 1.4], bez: 'Z', k: [[5, 3.6], [8.5, 3.6]] }]], T: [['N', 4.5, 3.05, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 2.2, 3.3, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(-0.05, 0, 3.3, 5, 3.4, 4.4, 0x57342a); },
});
