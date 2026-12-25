// Ľudovítov: malý krémový domček s hnedou valbovou strechou a arkádou s tehlovými oblúkmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ludovitov = blok({
  nazov: 'Ľudovítov', p: [181139705, 480350327], os: [-0.65601, -0.75475], podlazia: 1,
  obrys: [[11.8, -0.0], [0.0, 0.0], [-0.0, 6.2], [11.7, 6.2], [11.8, 0.7]],
st: { OM: 0xe6dcc4, SOK: 0x8f8776, RAM: 0x57392e, KR: 0x7a5646, LEM: 0x4f362c, DR: 0x57302a, KM: 0xb5a894 }, dl: 1.5,
  D: [[0, 11.8, 0, 6.2, 3.7, 'v', { r: 2.8, bez: 'N', k: [[7, 3.6]] }]], T: [['Z', 3.1, 2.8, 0, 2.6]],
  e: (S, { F }) => { S.okno('N', 0, 9.8, F + 2, 1.2, 1.5); for (let i = 0; i < 4; i++) { const x = 1.6 + i * 1.95; S.b.box(x, F + 1.25, -0.02, 1.35, 2.5, 0.12, 0x2f2620); let p = null; for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8, q = [x + Math.cos(a) * 0.72, F + 1.95 + Math.sin(a) * 0.72, -0.1]; if (p) S.b.rod(p, q, 0.11, 0x8f4638, 5); p = q; } for (const s of [-0.72, 0.72]) S.b.box(x + s, F + 1, -0.1, 0.2, 2, 0.16, 0x8f4638); } },
});
