// Postava rušňovodiča na sedadle, viditeľná zvonku cez okná stanovišťa. POZ = oči na prvom stanovišti [x, y, z] podľa cab.seats a cab.eyeSit.
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { typ } from './moje.js';
import { HM } from './modely/vagony/materialy.js';

const POZ = { banik: [0, 1.62, 0.1], elektraren: [0.44, 2.06, -1.38], drezina: [0, 2.22, 1.22], 3202: [1.02, 3.09, 2.99], 4751: [1.2, 3.5, 2.14], u37: [0.7, 2.36, 2.3], t47: [0.52, 2.36, -4.92], 350: [0.62, 3.08, -6.42], 363: [0.62, 3.08, -6.64], 362: [0.62, 3.08, -6.64], 163: [0.62, 3.08, -6.64], 162: [0.62, 3.08, -6.64], 263: [0.62, 3.08, -6.64], 361: [0.62, 3.08, -6.64], 754: [0.62, 3.08, -6.26], 750: [0.62, 3.08, -6.26], 753: [0.62, 3.08, -6.26], 757: [0.62, 3.08, -6.26], 756: [0.62, 3.08, -6.26], 749: [0.76, 3.08, -6.34], 751: [0.76, 3.08, -6.34], 752: [0.76, 3.08, -6.34], 742: [0.86, 3.06, -3.33], 7426: [0.76, 3.31, -3.08], 730: [0.66, 3.48, -2.8], 731: [0.86, 3.51, -3.1], 710: [0.98, 3.26, -0.39], 735: [0.79, 3.64, -1.69], 736: [0.62, 3.64, -3.25], 770: [0.86, 3.26, -4.27], 771: [0.86, 3.26, -4.27], 781: [0.8, 3.08, -6.62], 720: [0.98, 3.06, -3.87], 721: [0.98, 3.06, -4.33], 381: [0, 3.03, -7.2], 383: [0.5, 3.1, -7.62], 193: [0.5, 3.1, -7.62], 1932: [0.5, 3.1, -7.62], 1933: [0.5, 3.1, -7.62], 1934: [0.5, 3.1, -7.62], 1935: [0.5, 3.1, -7.62], 110: [0.8, 3.06, 0.03], 210: [0.8, 3.06, 0.03], 230: [0.5, 3.08, -6.08], 240: [0.5, 3.08, -6.08], 181: [0.64, 3.02, -7.38], 183: [0.64, 3.02, -7.38], 130: [0.64, 3.02, -6.585], 140: [0.64, 3.02, -5.66], 131: [0.62, 3.08, -6.84], 811: [0.54, 2.5, -5.72], 813: [0.54, 2.5, -5.72], 8131: [0.5, 2.5, -5.76], 810: [0.66, 2.5, -5.76], 812: [0.52, 2.5, -5.74], 850: [0.8, 2.64, -10.48], 840: [0, 2.47, -7.62], 425: [0, 2.22, -6.49], 495: [0, 2.33, -7.23], 861: [0, 2.5, -9.84], 8611: [0, 2.5, -9.84], 460: [0.62, 2.7, -10.22], 671: [0, 2.68, -11.62], 660: [0, 2.5, -10.92], 661: [0, 2.5, -10.92], 561: [0, 2.7, -11.52], '69muv': [0.78, 2.36, -2.28], '69muvr': [0.78, 2.36, -2.28] };
const G = [];
export const PLET = [0xe0ae8a, 0xdca683, 0xe8b896, 0xf0c6a6], VLASY = [0x4a3020, 0x2a1c14, 0x9a9690, 0x6b4a2c];
export const OBLEK = [{ hore: 0x24406b, dole: 0x1d2536 }, { hore: 0xe2701c, dole: 0x2a3242 }, { hore: 0x5a6b78, dole: 0x23262b }, { hore: 0x7f9fc0, dole: 0x1c2233 }];
/** podoba k = 0–3 */
export function vodic(k = 0) {
  k %= OBLEK.length; if (!G[k]) { const L = new Ludia(77 + k * 13); L.sedi(0, -1.2, 0.02, 0, 'nic', { zena: k === 3, plet: PLET[k], vlasy: VLASY[k], topanky: 0x151515, plesaty: false, okuliare: k === 2, sluch: false, m: 1, ...OBLEK[k] }); G[k] = L.build(); }
  const m = new THREE.Mesh(G[k], HM); m.name = 'vodic'; return m;
}
/** posadí postavu do exteriéru cudzieho vlaku na predné stanovište */
export function posad(L, id, k) { const p = POZ[typ(id)]; if (!p) return; if (L.postava) { L.vodic = L.postava(k); L.vodicK = k % OBLEK.length; return; } const m = vodic(k); m.position.set(...p); L.body.add(m); L.vodic = m; L.vodicK = k % OBLEK.length; }
/** miesto očí rušňovodiča na prvom stanovišti alebo undefined */
export const miestoVodica = (id) => POZ[typ(id)];
/** za ovládanie si sadol iný rušňovodič (striedanie.js) */
export function vymenVodica(L, k) { if (!L.vodic || L.postava) return; L.vodic.geometry = vodic(k).geometry; L.vodicK = k % OBLEK.length; }
/** rušňovodič v kabíne, v ktorej sa hráč vezie ako hosť: sedí na stanovišti i, podobu má rovnakú ako zvonku */
export function posadDnu(cab, L, i) { const s = cab.seats && cab.seats[i]; if (cab.vodic) cab.scene.remove(cab.vodic); cab.vodic = null; if (!s || !L || L.postava) return; const m = L.vodic ? new THREE.Mesh(L.vodic.geometry, HM) : vodic(0); m.name = 'vodic'; m.position.set(s.x, cab.eyeSit, s.z); m.rotation.y = s.yaw || 0; cab.scene.add(m); cab.vodic = m; cab.vodicSek = i; }
