// Vrútky nákladná stanica: dlhá biela poschodová budova so sivou sedlovou strechou a kruhovým okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky a nízka plechová časť na konci sú z laserového skenovania a ortofotomozaiky (© ÚGKK SR, GKÚ, NLC, CC BY 4.0), rozdelenie okien a zadné strany sú odhad.
import { blok } from './bloky.js';

export const vrutkyn = blok({
  nazov: 'Vrútky nákladná stanica', p: [189463103, 491092054], os: [0.98682, 0.16180], podlazia: 2,
  obrys: [[0.0, 0.0], [0.0, 2.1], [-0.0, 9.3], [13.0, 9.3], [12.9, -0.0]],
st: { OM: 0xeae7de, SOK: 0xa8a49a, vs: 0.5, RAM: 0x57443c, KR: 0xa3a49c, LEM: 0x57382e, DR: 0x57382e, KM: 0x9a5a48 }, dl: 0.5, dlx: [0, 104.8], lampy: 0,
  D: [[0, 74.3, 0.2, 10.2, 7, 's', { r: 2.8, pe: 0.4, w: 3.2, k: [[12, 5], [32, 5], [56, 5]] }], [74.3, 104.8, 0.4, 10, 2.9, 'p', { pe: 0, lh: 0.1, w: 3.4, n: 1, ow: [1.4, 1.3] }]], T: [['N', 37, 3.75, 0.2, 8, 'VRÚTKY NÁKLADNÁ ST.'], ['S', 37, 3.75, 10.2, 8, 'VRÚTKY NÁKLADNÁ ST.']],
  e: (S, { F }) => { for (const [x, k] of [[-0.04, -1], [74.34, 1]]) S.b.rod([x, F + 8, 5.2], [x + k * 0.06, F + 8, 5.2], 0.45, 0x33383a, 14); S.pult(74.1, 105.2, -0.2, F + 3.6, 10.6, F + 3.1, { c: 0x94694f, l: 0x6e4a38 }); }, // hrdzavý plech nízkej časti
});
