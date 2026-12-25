// Sedmerovec: biela prízemná stanica so štítom ku koľajam a modrosivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sedmerovec = blok({
  nazov: 'Sedmerovec', p: [181880740, 490090853], os: [-0.79076, 0.61212], podlazia: 1,
  obrys: [[14.3, -0.0], [14.3, 11.7], [0.0, 11.7], [0.0, 0.0]],
st: { OM: 0xe3dfd2, SOK: 0xb0aca0, vs: 0.7, RAM: 0x57604f, KR: 0x5f7080, LEM: 0x4a4038, KM: 0x9a4a3c, DR: 0x4f5a40 }, dl: 8.6,
  D: [[0, 14.3, 0, 11.7, 4.2, 'q', { r: 4, w: 3.4, k: [[10, 8]] }]], T: [['N', 7.15, 4.8, 0, 4.4]], e: (S, { F }) => { S.b.rod([7.15, F + 6.4, -0.02], [7.15, F + 6.4, -0.12], 0.45, 0x33383a, 14); },
});
