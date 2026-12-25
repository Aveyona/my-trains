// Lučenec: žltá poschodová budova s červenou strechou, stupňovitým štítom nad vchodom a nízkymi prístavbami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lucenec = blok({
  nazov: 'Lučenec', p: [196672645, 483361008], os: [0.70616, 0.70805], podlazia: 2,
  skryte: [[201.2, 52.2], [213.1, 59.0]],
  obrys: [[80.0, 12.3], [78.7, 12.3], [66.8, 12.3], [66.8, 14.4], [55.7, 14.4], [55.7, 11.7], [50.2, 11.7], [45.7, 11.7], [45.7, 14.6], [39.3, 14.6], [32.2, 14.6], [32.2, 12.3], [0.0, 12.3], [0.0, 1.0], [32.3, 1.0], [32.4, 0.0], [39.2, 0.0], [45.4, 0.0], [45.4, 0.4], [78.8, 0.4], [80.1, 0.4], [80.1, 1.6], [96.7, 1.6], [96.7, 15.2], [80.0, 15.2]],
st: { OM: 0xe9c878, SOK: 0x9a5a44, vs: 1, RAM: 0xefe9da, KR: 0x9a4a3a, LEM: 0x6b3a2c }, dl: 3.4,
  D: [[0, 78.8, 1, 12.3, 7.2, 's', { r: 2.8, w: 3.1, k: [[12, 5], [66, 8]] }], [32.2, 45.7, 0, 14.6, 8.6, 'p'], [55.7, 66.8, 12.3, 14.4, 7, 'p'], [80, 96.7, 1.6, 15.2, 4.2, 's', { r: 2.6 }]],
  K: [[0, 80, -2.8, 1, 3.3, 'p', { c: 0x6a4a40, k: 4 }]], T: [['N', 39, 7.9, 0, 6], ['S', 39, 4.7, 14.6, 7]],
  e: (S, { F }) => { for (const [w, y] of [[10, 9.4], [6.6, 10.2], [3.4, 11]]) for (const z of [0.3, 14.3]) S.b.box(39, F + y, z, w, 0.85, 0.6, 0xe9c878).box(39, F + y + 0.46, z, w + 0.2, 0.1, 0.75, 0xefe9da); for (const x of [36.4, 38.2, 39.8, 41.6]) S.b.box(x, F + 1.9, 16.6, 0.6, 4, 0.6, 0xb5705a); S.plocha(35.6, 42.4, 14.6, 17, F + 3.9, { h: 0.35, c: 0xb5705a }); },
});
