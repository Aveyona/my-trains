// Kopčany: malá biela funkcionalistická zastávka s atikou, výklenkami a tehlovým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kopcany = blok({
  nazov: 'Kopčany', p: [171212012, 487716940], os: [-0.35079, 0.93645], podlazia: 1,
  obrys: [[0.0, 4.6], [9.4, 4.6], [9.4, -0.0], [-0.0, -0.0]],
st: { OM: 0xeceae4, SOK: 0xa85a48, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9.4, 0, 4.6, 3.7, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 5.9, 3.3, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
