// Vrútky nákladná stanica: dlhá biela poschodová budova so sivou sedlovou strechou a kruhovým okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vrutkyn = blok({
  nazov: 'Vrútky nákladná stanica', p: [189463103, 491092054], os: [0.98682, 0.16180], podlazia: 2,
  obrys: [[0.0, 0.0], [0.0, 2.1], [-0.0, 9.3], [13.0, 9.3], [12.9, -0.0]],
st: { OM: 0xeae7de, SOK: 0xa8a49a, vs: 0.5, RAM: 0x57443c, KR: 0x8d9092, LEM: 0x57382e, DR: 0x57382e, KM: 0x9a5a48 }, dl: 0.5, dlx: [0, 104.8], lampy: 0,
  D: [[0, 104.8, 0.4, 9.3, 7, 's', { r: 2.8, pe: 0.3, w: 3.2, k: [[20, 5], [48, 5], [80, 5]] }]], T: [['N', 52, 3.75, 0.4, 8, 'VRÚTKY NÁKLADNÁ ST.']],
  e: (S, { F }) => { for (const x of [-0.04, 104.84]) S.b.rod([x, F + 8, 4.85], [x + (x < 0 ? -0.06 : 0.06), F + 8, 4.85], 0.45, 0x33383a, 14); },
});
