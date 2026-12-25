// Sereď: staršia žltá budova s hnedou sedlovou strechou a vikiermi, vedľa nej moderný blok so sivým obkladom na poschodí.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sered = blok({
  nazov: 'Sereď', p: [177272627, 482900865], os: [-0.12310, -0.99239], podlazia: 2,
  obrys: [[-0.0, 11.6], [0.1, -0.0], [42.4, 0.0], [42.4, 1.5], [72.7, 1.5], [72.8, 14.6], [30.2, 14.6], [30.0, 11.5]],
st: { OM: 0xdcc07e, SOK: 0x8a5a48, vs: 1, RAM: 0xe9e2d0, KR: 0x5f4a40, LEM: 0x4a3a34 }, dl: 2.2,
  D: [[0, 42.4, 0, 11.6, 7.2, 's', { r: 3, k: [[12, 6], [30, 6]] }], [42.4, 72.7, 1.5, 14.6, 4.3, 's', { r: 3 }], [-31.2, 0, 0.2, 13, 8, 'p', { c: 0xc9c7bf, dolu: [3.8, 0xdcb868], pas: 1, w: 2.6, bez: 'Z', lem: 0xb5b3ab }]],
  K: [[-30, 42, -1.9, 0.1, 3.6, 'k', { l: 0x6b5a4e, st: 0x5a4a40, k: 4.6, zs: -1.5 }]], T: [['Z', 6.6, 6.6, -31.2, 6, undefined, { bg: '#c9c7bf', fg: '#3a3632' }], ['N', -15, 4.5, 0.2, 5]],
});
