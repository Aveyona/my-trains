// Košťany nad Turcom: krémová zastávka s plochou strechou, stupňovitým múrom, tehlovým soklom a otvoreným vchodom v nároží.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kostany = blok({
  nazov: 'Košťany nad Turcom', p: [189059723, 490285635], os: [0.17013, -0.98542], podlazia: 1,
  obrys: [[15.4, 5.2], [-0.0, 5.2], [0.0, -0.0], [15.4, 0.0]],
st: { OM: 0xe9e2c8, SOK: 0xb5744c, vs: 1, RAM: 0x57504a, LEM: 0xd9d0b4, DR: 0x57443a }, dl: 4.6,
  D: [[4, 15.4, 0, 5.2, 3.5, 'p', { w: 2.8, ow: [1.7, 1.3], dv: 0 }], [0, 4.1, 2.4, 5.2, 3.3, 'p', { w: 2.4 }]], T: [['Z', 1.6, 3.75, -0.1, 3, undefined, { bg: '#e9e2c8', fg: '#2f2c28' }], ['N', 10, 3.15, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.box(2, F + 3.55, 2.6, 4.2, 0.9, 5.2, 0xe9e2c8).box(2, F + 4.05, 2.6, 4.4, 0.1, 5.4, 0xb5a888); for (const x of [0.3]) S.b.box(x, F + 1.6, 0.3, 0.55, 3.2, 0.55, 0xe9e2c8).box(x, F + 0.5, 0.3, 0.62, 1, 0.62, 0xb5744c); },
});
