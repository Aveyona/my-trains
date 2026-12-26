// Tlmače: žltá stanica s plochou strechou: poschodový blok, nízka časť s krytým nástupišťom a modré tabule.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tlmace = blok({
  nazov: 'Tlmače', p: [185409054, 482900171], os: [0.40711, 0.91338], podlazia: 2,
  obrys: [[0.0, 14.2], [0.0, 1.6], [8.6, 1.6], [8.6, 0.0], [29.4, 0.0], [29.4, 11.3], [9.5, 11.3], [9.5, 14.2]],
st: { OM: 0xe6ca62, SOK: 0x8a7a50, vs: 0.6, RAM: 0x57443a, LEM: 0xd9bd58, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 14.5, 1.6, 14.2, 7, 'p', { n: 2, w: 2.9, ow: [1, 1.4], lh: 0.35, k: [[9, 8]] }], [14.4, 29.4, 3, 11.3, 3.8, 'p', { w: 3, ow: [1.4, 1.4], dv: 3 }]], K: [[14.4, 31, 0, 3.1, 3.4, 'k', { l: 0x57504a, c: 0x7a766c, pod: 0xa89c80, st: 0x57504a, zs: 0.6, k: 4.4, h: 0.45 }]], T: [['N', 7, 4.05, 1.6, 2.6], ['Z', 8, 5.2, 0, 2.6]],
});
