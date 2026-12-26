// Hliník nad Hronom: sivobiela prízemná stanica s červenou strechou, štítom s modrým názvom a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hlinik = blok({
  nazov: 'Hliník nad Hronom', p: [187709076, 485395173], os: [0.90350, -0.42859], podlazia: 1,
  obrys: [[10.2, 1.1], [18.7, 1.1], [18.7, 3.0], [21.6, 2.9], [21.7, 12.3], [-0.0, 12.3], [0.1, 1.1], [0.6, 1.2], [0.7, 0.0], [3.8, 0.0], [3.8, 1.2], [5.3, 1.1], [5.3, 2.6], [10.2, 2.6]],
st: { OM: 0xcfccc4, SOK: 0x7a756c, vs: 0.6, RAM: 0x57443a, KR: 0xa04a38, LEM: 0x57342a, DR: 0x57302a, KM: 0x8a5a4c }, dl: 3,
  D: [[0, 21.7, 1.1, 12.3, 4.1, 'v', { r: 3.2, pe: 0.7, w: 3, ow: [1.7, 1.6], k: [[8, 7]] }]], Q: [[12, 20.6, 'N', 4.2, 3.6, 7, { n: 1, m: 2 }]], K: [[4.4, 11.6, -0.8, 1.2, 3.2, 'p', { c: 0xa04a38, st: 0x57443a, k: 3.4, dy: 0.5 }]], T: [['N', 16.3, 4.25, 0.3, 3.6, 'HLINÍK NAD HRONOM']],
});
