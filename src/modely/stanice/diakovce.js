// Diakovce: biela prízemná stanica so zeleným lemom strechy, štítom ku koľajam a okrúhlym oknom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const diakovce = blok({
  nazov: 'Diakovce', p: [178517314, 481273827], os: [0.27705, 0.96086], podlazia: 1,
  obrys: [[0.2, 11.2], [-0.0, -0.0], [8.6, 0.0], [8.5, 11.2]],
st: { OM: 0xe9e7df, SOK: 0xb5b0a4, vs: 0.7, RAM: 0x5a6a5a, KR: 0x57504a, LEM: 0x2f5548, DR: 0x4a5a50, KM: 0x9a5444 }, dl: 9,
  D: [[0, 8.6, 0, 11.2, 4.1, 'q', { r: 3.2, w: 2.6, k: [[6, 8]] }]], T: [['N', 4.3, 4.6, 0, 3]], e: (S, { F }) => { S.b.rod([4.3, F + 5.8, -0.02], [4.3, F + 5.8, -0.12], 0.4, 0x33383a, 14); },
});
