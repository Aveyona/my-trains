// Tvrdošovce: biela prízemná stanica s modrými nárožiami, hnedou sedlovou strechou a nízkym plotom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tvrdosovce = blok({
  nazov: 'Tvrdošovce', p: [180409096, 480926636], os: [-0.64730, -0.76223], podlazia: 1,
  obrys: [[29.8, 12.2], [0.0, 12.2], [0.2, -0.0], [29.9, 0.3]],
st: { OM: 0xeef0f2, SOK: 0x7a9ac0, vs: 0.8, RAM: 0xf5f5f0, KR: 0x6b4c42, LEM: 0x4a332b, DR: 0x5a7aa0, KM: 0xc9b9a4 }, dl: 11,
  D: [[0, 29.8, 0.3, 12.2, 4.1, 's', { r: 3.8, w: 2.8, k: [[6, 6], [14, 7], [24, 6]] }]], T: [['Z', 6.2, 4.7, 0, 4.4], ['V', 6.2, 4.7, 29.8, 4.4]],
  e: (S, { F }) => { for (const x of [0, 29.8]) for (const z of [0.3, 12.2]) for (let y = 1; y < 3.9; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0x7a9ac0); S.zabradlie([[-1, -4], [12, -4]], { c: 0xe3e6e8 }); S.zabradlie([[17, -4], [30.6, -4]], { c: 0xe3e6e8 }); },
});
