// Vozeň s hotovou výhybkou: v misiách výhybkárne v Novom Meste nad Váhom a v nákladných vlakoch s výhybkami. Diel výhybky leží šikmo na podperách a cez jeden okraj prečnieva. Rozmery sú odhad, typ vozňa je v hre vymyslený.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';

const DK = 0x24282a, PO = 0x33383b, RM = 0x2f4a63, RT = 0x263c50, DR = [0x8d7f68, 0x82745e, 0x968870], KOL = 0x7a4a34, HL = 0xa39a92, BET = 0xa9a69c, ZL = 0xd8a32a;
const L = 18.6, UH = 0.5;
function vyhybkovy() {
  const b = new Builder(), c = L / 2; for (const s of [-1, 1]) b.box(s * 1.32, 0.98, 0, 0.14, 0.42, L, RM).box(s * 1.41, 1.2, 0, 0.05, 0.05, L, RT); b.box(0, 0.96, 0, 0.5, 0.38, L, RT); for (let z = -c + 0.8; z < c; z += 1.3) b.box(0, 1.08, z, 2.6, 0.16, 0.12, RT);
  const n = Math.round(L / 0.23); for (let i = 0; i < n; i++) b.box(0, 1.215, -c + (i + 0.5) * L / n, 2.9, 0.05, L / n - 0.012, DR[(i * 7 + (i >> 2)) % 3]); b.rod([-0.6, 0.74, -0.6], [-0.6, 0.74, 0.5], 0.18, PO, 16);
  for (const e of [-1, 1]) { const z = e * c; b.box(0, 1.055, z, 2.8, 0.33, 0.1, RM); for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, z + e * 0.54], 0.1, DK, 14).box(s * 0.875, 1.06, z + e * 0.59, 0.46, 0.34, 0.06, 0x3b4043); b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, z + e * 0.66], 0.045, DK, 8).rod([0, 1.02, z + e * 0.6], [0, 0.6, z + e * 0.58], 0.033, DK, 8); }
  // šikmé podpery
  const C = Math.cos(UH), S = Math.sin(UH), P = (u, h) => [0.25 + u * C - h * S, 2.2 + u * S + h * C]; for (const z of [-7.2, -3.6, 0, 3.6, 7.2]) { const [x1, y1] = P(1.25, -0.1), [x0, y0] = P(-1.4, -0.1); b.rod([x0, y0, z], [x1, y1, z], 0.07, ZL, 8).rod([x1, 1.24, z], [x1, y1, z], 0.07, ZL, 8).rod([x0 + 0.1, 1.24, z], [x0 + 0.1, y0, z], 0.07, ZL, 8).rod([x0 + 0.2, 1.26, z], [x1, y1 - 0.1, z], 0.045, ZL, 8); }
  // výhybka: betónové podvaly, ktoré sa k jednému koncu predlžujú, priama a odbočná koľaj, srdcovka, výmena a stavacia tyč
  const N = (b.nk = new Builder()); N.casti = undefined; const kus = (u, h, z, w, v, d, col, ry = 0) => { const [x, y] = P(u, h), m = new THREE.Matrix4().makeRotationZ(UH); m.multiply(new THREE.Matrix4().makeRotationY(ry)); m.setPosition(x, y, z); N.geo(new THREE.BoxGeometry(w, v, d), col, m); };
  for (let i = 0; i < 29; i++) { const z = -8.4 + i * 0.6, w = 2.6 + Math.max(0, i - 8) * 0.062; kus(-1.3 + w / 2, 0.1, z, w, 0.2, 0.26, BET); }
  const kolaj = (u0, u1, z0, z1) => { const dl = Math.hypot(u1 - u0, z1 - z0), ry = Math.atan2(u1 - u0, z1 - z0), u = (u0 + u1) / 2, z = (z0 + z1) / 2; kus(u, 0.215, z, 0.14, 0.03, dl, KOL, ry); kus(u, 0.28, z, 0.03, 0.11, dl, KOL, ry); kus(u, 0.345, z, 0.07, 0.04, dl, HL, ry); };
  for (const o of [0, 1.435]) { kolaj(-0.72 + o, -0.72 + o, -8.6, 8.6); let p = 0; for (let i = 0; i < 6; i++) { const z0 = -6 + i * 2.4, z1 = Math.min(8.6, z0 + 2.45), q = 0.0056 * (z1 + 6) ** 2; if (z0 < 8.6) kolaj(-0.66 + o + p, -0.66 + o + q, z0, z1); p = q; } } kus(0.72, 0.3, 5.2, 0.24, 0.12, 1.5, HL); kus(0, 0.26, -5.9, 1.9, 0.05, 0.05, DK);
  for (const z of [-5.4, -1.8, 1.8, 5.4]) { const [x1, y1] = P(1.5, 0.42), [x0, y0] = P(-1.3, 0.3); N.rod([x0, y0, z], [x1, y1, z], 0.018, 0x8d9394, 6).rod([x1, y1, z], [1.42, 1.2, z], 0.018, 0x8d9394, 6).rod([x0, y0, z], [-1.42, 1.2, z], 0.018, 0x8d9394, 6); }
  { const [x, y] = P(2.55, 0.1); for (const z of [-8.3, 8.4]) N.box(x - (z < 0 ? 1.1 : 0), y - (z < 0 ? 0.6 : 0), z, 0.05, 0.35, 0.35, 0xc62a22); } // červené terče na okraji
  return b;
}
export const VYHYBKOVY = { VHB: { ...V('VHB', 'Plošinový vozeň s hotovou výhybkou', 'výhybky', 19.9, 7.45, 58000, vyhybkovy), odmena: true, lenKupa: true, tara: 26000, zisk: 'Kúpiť sa nedá. Vozí hotové výhybky z Nového Mesta nad Váhom.', podv: () => y25(), texty: [['Náklad: 32 t', 0.13, 1.0, 0, '#f2f4f4', 1.395]] } };
