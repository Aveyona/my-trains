// Kozárovce zastávka: krémová malá zastávka so sivou strechou medzi smrekmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kozarovcez = blok({
  nazov: 'Kozárovce zastávka', p: [185180143, 483125823], os: [-0.27460, 0.96156], podlazia: 1,
  obrys: [[0.0, 0.0], [8.4, 0.0], [8.5, 7.7], [0.0, 7.7]],
st: { OM: 0xe6dfc8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e7468, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 8.5, 0, 7.7, 3.7, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 4.2, 3.1, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
