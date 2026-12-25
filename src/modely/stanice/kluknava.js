// Kluknava: opustená prízemná stanica ružovohnedej farby so sivohnedou strechou a priečnym štítom, ďalej od koľají.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kluknava = blok({
  nazov: 'Kluknava', p: [209468308, 489134432], os: [0.86402, -0.50345], podlazia: 1,
  obrys: [[10.9, 2.4], [11.0, 0.0], [19.4, -0.0], [19.4, 2.4], [32.5, 2.4], [32.6, 10.5], [19.5, 10.5], [19.5, 12.9], [11.1, 12.8], [11.1, 10.5], [0.1, 10.5], [0.0, 2.4]],
st: { OM: 0xc9a08a, SOK: 0x8a7a6a, RAM: 0x6b5244, KR: 0x7a6a5e, LEM: 0x57483e }, dl: 1.6,
  D: [[0, 32.5, 2.4, 10.5, 3.9, 's', { r: 2.6, w: 2.9, k: [[7, 6], [25, 6]] }]], Q: [[11, 19.4, 'N', 4.2, 2.6, 5, { n: 1, m: 3 }], [11, 19.4, 'S', 4.2, 2.6, 5, { n: 1, m: 3 }]],
});
