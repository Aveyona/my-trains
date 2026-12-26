// Jelšavská Teplica: biela prízemná stanica s hnedočervenou strechou, oblúkovým podlubím a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jteplica = blok({
  nazov: 'Jelšavská Teplica', p: [202736323, 485998445], os: [-0.96760, -0.25250], podlazia: 1,
  obrys: [[0.0, 0.0], [12.8, -0.0], [12.8, 11.1], [0.0, 11.1]],
st: { OM: 0xe4e2da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x844e40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12.8, 0, 11.1, 4, 'v', { r: 3.4, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[5, 5], [8, 6]] }]], T: [['N', 9.5, 3.3, 0, 3.2]],
  e: (S, { F }) => { for (const u of [1.6, 4]) { S.b.rod([u, F + 1.9, -0.03], [u, F + 1.9, -0.1], 0.95, 0x3a332e, 18).box(u, F + 0.95, -0.065, 1.9, 1.9, 0.06, 0x3a332e); } },
});
