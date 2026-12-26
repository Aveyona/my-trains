// Nižný Kelčov: malá krémová zastávka s hrdzavou strechou, modrým názvom nad oknom a dvojicou dverí.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kelcov = blok({
  nazov: 'Nižný Kelčov', p: [185071532, 493770021], os: [-0.84383, 0.53661], podlazia: 1,
  obrys: [[-0.0, 0.0], [12.3, -0.0], [12.2, 9.4], [0.2, 9.4]],
st: { OM: 0xe6dcc8, SOK: 0x57483f, vs: 0.4, RAM: 0x57443a, KR: 0x9a5240, LEM: 0x6b3a30, DR: 0x7a5a34, KM: 0x9a948a }, dl: 2.2,
  D: [[0, 12.3, 0, 9.4, 4.4, 's', { r: 3.2, w: 3.8, dv: 0, bez: 'N', k: [[4.5, 4.7], [9, 4.7]] }]], T: [['N', 6.15, 3.3, 0, 4.2]],
  e: (S, { F }) => { S.okno('N', 0, 6.15, F + 1.9, 1.3, 1.5, { n: 2 }); S.dvere('N', 0, 9.4, 1.1, 2.3, { c: 0x4a6a54 }); S.dvere('N', 0, 2.9, 1.1, 2.3, {}); },
});
