// Konská pri Rajci: biely domček s tmavými tehlovými nárožiami a orámovaním okien, hnedou strechou a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const konska = blok({
  nazov: 'Konská pri Rajci', p: [186699078, 491239941], os: [0.87104, -0.49121], podlazia: 1,
  obrys: [[8.7, 0.0], [8.7, 0.4], [13.9, 0.4], [13.9, 7.7], [8.6, 7.6], [8.6, 11.0], [0.0, 11.0], [-0.0, 0.0]],
st: { OM: 0xeceae5, SOK: 0x57352f, vs: 0.6, RAM: 0xd0ccc0, KR: 0x5a4038, LEM: 0x4a2c26, DR: 0x57352f, KM: 0x7c4034 }, dl: 4.4,
  D: [[0, 8.7, 0, 11, 4.6, 'q', { r: 3.3, pe: 0.9, w: 2.5, ow: [1, 1.9], on: { sam: 0x6b3a32 }, k: [[4.3, 6]] }], [8.6, 13.9, 0.4, 7.6, 2.9, 'q', { r: 0.9, w: 2.6, kr: 0x7a4034 }]], T: [['N', 4.35, 4.75, 0, 3.2, 'KONSKÁ']],
  e: (S, { F }) => { const C = 0x6b3a32; for (const [z, s] of [[0, -1], [11, 1]]) { for (const x of [0, 8.7]) for (let i = 0; i < 11; i++) { const w = i % 2 ? 0.95 : 0.6; S.b.box(x + (x < 1 ? w / 2 : -w / 2), F + 0.6 + i * 0.4, z + s * 0.03, w, 0.39, 0.1, C); } S.b.rod([4.35, F + 6.1, z + s * 0.02], [4.35, F + 6.1, z + s * 0.1], 0.55, C, 16).rod([4.35, F + 6.1, z + s * 0.1], [4.35, F + 6.1, z + s * 0.12], 0.34, 0x2c2a28, 16);
      for (let i = 0; i < 12; i++) { const t = i / 11, x = t * 8.7, y = 4.55 + 3.3 * (1 - Math.abs(2 * t - 1)) * 0.93; S.b.box(x < 0.3 ? 0.3 : x > 8.4 ? 8.4 : x, F + y - 0.35, z + s * 0.03, 0.6, 0.45, 0.1, C); } } },
});
