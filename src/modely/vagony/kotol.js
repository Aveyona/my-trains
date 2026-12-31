// Plošinový vozeň so starým medeným kotlom z liehovaru, len v misii Medený kotol. Kotol je vymyslený podľa bežných medených destilačných kotlov, rúra trčí do strany cez okraj vozňa.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';
import { plosina } from './handlova.js';

const L = 13.4, ME = 0xb8703a, M2 = 0x9a5a2c, M3 = 0xd08a4e, OC = 0x8d9394, DK = 0x24282a;
function kotol() {
  const b = new Builder(), n = (b.nk = new Builder()), y = 1.24, T = (P, c) => n.geo(new THREE.LatheGeometry(P.map(([r, h]) => new THREE.Vector2(r, h)), 28), c, new THREE.Matrix4().setPosition(0, y, 0)); plosina(b, L); for (const s of [-1, 1]) for (const e of [-1, 1]) b.box(s * 1.05, 1.3, e * 1.35, 0.3, 0.12, 0.3, 0xa8834f);
  T([[1.05, 0.1], [1.3, 0.35], [1.36, 0.8], [1.3, 1.25], [1.08, 1.55]], ME); T([[1.08, 1.55], [0.85, 1.72], [0.5, 1.86], [0.42, 2.0], [0.5, 2.22], [0.42, 2.48], [0.2, 2.6], [0, 2.62]], M3); n.rod([0, y, 0], [0, y + 0.12, 0], 1.12, DK, 24); // kotol, klobúk
  for (const h of [0.36, 0.8, 1.24, 1.55]) n.rod([0, y + h - 0.02, 0], [0, y + h + 0.03, 0], h > 1.5 ? 1.12 : h === 0.8 ? 1.385 : 1.325, M2, 28); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; n.box(Math.sin(a) * 1.1, y + 1.58, Math.cos(a) * 1.1, 0.05, 0.05, 0.05, M3); } // obruče a nity
  const R = [[0.3, 2.3], [0.9, 2.42], [1.5, 2.36], [1.95, 2.05], [2.02, 1.6]]; for (let i = 1; i < R.length; i++) n.rod([R[i - 1][0], y + R[i - 1][1], 0], [R[i][0], y + R[i][1], 0], 0.15 - i * 0.012, ME, 12); n.box(2.02, y + 1.42, 0, 0.36, 0.42, 0.03, 0xc4231d); // rúra trčí 60 cm cez okraj, na konci červená tabuľka
  n.box(0, y + 1.0, 1.36, 0.6, 0.5, 0.06, M2).box(0, y + 1.0, 1.4, 0.5, 0.4, 0.04, M3).rod([0.2, y + 1.0, 1.42], [0.2, y + 1.0, 1.5], 0.03, OC, 8).rod([0, y + 0.3, -1.3], [0, y + 0.3, -1.6], 0.06, OC, 10); // dvierka a výpusť
  for (const s of [-1, 1]) for (const e of [-1, 1]) b.rod([s * 0.95, y + 1.3, e * 0.75], [s * 1.28, y + 0.02, e * 3], 0.025, OC, 6); for (const s of [-1, 1]) b.box(s * 0.8, y + 0.35, 4.6, 0.9, 0.7, 1.1, 0x9c7a45).box(s * 0.8, y + 0.3, -4.7, 0.8, 0.6, 1, 0x8f6d3c); // reťaze a debny
  return b;
}
export const KOTOL_VOZEN = {
  KOT: { ...V('KOT', 'Plošinový vozeň s medeným kotlom', 'medený kotol', 14.58, 4.3, 24000, kotol), odmena: true, lenKupa: true, tara: 20000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Medený kotol.', podv: () => y25(), texty: [['Liehovar Zlatovce', 0.13, 1.02, 0, '#f2f4f4', 1.395]] },
};
