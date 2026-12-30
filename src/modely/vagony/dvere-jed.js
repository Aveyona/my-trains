// Vonkajšie dvere jednotiek, motorových vozňov a poschodových vozňov. Model nakreslí bok aj dvere ako doteraz, tu sa z hotovej siete vyreže otvor
// a krídla sa oddelia, aby sa dali otvárať (dvere-von.js). D = { typ, X = polovica šírky, F = podlaha pri dverách, y: [spodok, vrch krídla], hw = polovica otvoru,
// z: [stredy], ok: [od stredu, po, spodok, vrch okna], prah = od akého odstupu od steny je to už krídlo, tl: [z od stredu, vzdialenosť tlačidla od steny, 1 = na kryte kolmom na stenu, výška nad podlahou] }
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { LM } from './materialy.js';
import { SKLOM, tlacidlo, gombik } from './dvere-von.js';

const RUB = 0x141516, KOV = 0x8f9695, SK = 0x1e2c32, SIV = 0xc9ccc8, ZEL = new THREE.Color(0x2fa65c);
/** posun krídla: jednokrídlové ide k stredu vozňa, dvojkrídlové od seba */
const posun = (D, z, q) => (D.typ === 'posuv' ? -(Math.sign(z) || 1) * (2 * D.hw - 0.04) : q * (D.hw - 0.05));
/** odreže z mnohouholníka P časť, kde súradnica k je na strane sg od hodnoty h; vráti [dnu, von] */
function rez(P, k, h, sg) { const A = [], B = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], a = (p[k] - h) * sg, c = (q[k] - h) * sg; if (a >= 0) A.push(p); if (a <= 0) B.push(p); if ((a > 0 && c < 0) || (a < 0 && c > 0)) { const t = a / (a - c), m = p.map((v, j) => v + (q[j] - v) * t); A.push(m); B.push(m); } } return [A.length > 2 ? A : null, B.length > 2 ? B : null]; }
/** prejde sieť B; dnu(P, s, i, z) dostane kusy v otvoroch dverí. x0 = od akého |x| patria k stene, y0, y1 = výška otvoru; zelene = zmaže kreslené zelené tlačidlá */
function vyrez(B, D, x0, y0, y1, dnu, zelene) {
  const { p, n, c } = B, op = [], on = [], oc = [], von = (P) => { for (let i = 2; i < P.length; i++) for (const q of [P[0], P[i - 1], P[i]]) { op.push(q[0], q[1], q[2]); on.push(q[3], q[4], q[5]); oc.push(q[6], q[7], q[8]); } };
  for (let i = 0; i < p.length; i += 9) {
    const s = p[i] < 0 ? -1 : 1; let j = -1; if (zelene && p[i] * s > D.X - 0.25 && Math.abs(c[i] - ZEL.r) + Math.abs(c[i + 1] - ZEL.g) + Math.abs(c[i + 2] - ZEL.b) < 0.01 && D.z.some((z) => Math.abs(p[i + 2] - z) < D.hw + 0.3)) continue; if (p[i] * s > x0 && p[i + 3] * s > x0 && p[i + 6] * s > x0) { const a = Math.min(p[i + 2], p[i + 5], p[i + 8]), e = Math.max(p[i + 2], p[i + 5], p[i + 8]); j = D.z.findIndex((z) => e > z - D.hw - 0.4 && a < z + D.hw + 0.4); }
    if (j < 0) { for (let k = i; k < i + 9; k++) { op.push(p[k]); on.push(n[k]); oc.push(c[k]); } continue; }
    let P = [0, 3, 6].map((k) => [p[i + k], p[i + k + 1], p[i + k + 2], n[i + k], n[i + k + 1], n[i + k + 2], c[i + k], c[i + k + 1], c[i + k + 2]]); const z = D.z[j]; for (const [k, h, sg] of [[2, z - D.hw, 1], [2, z + D.hw, -1], [1, y0, 1], [1, y1, -1]]) { const [A, C] = rez(P, k, h, sg); if (C) von(C); P = A; if (!P) break; } if (P && dnu) dnu(P, s, j, z);
  }
  B.p = op; B.n = on; B.c = oc;
}
const okna = (D, q) => { const [a, c, y0, y1] = D.ok; return D.typ === 'posuv' ? [a, c, y0, y1] : q > 0 ? [a, c, y0, y1] : [-c, -a, y0, y1]; }, siroke = (D, q) => (D.typ === 'posuv' ? [-D.hw, D.hw] : q > 0 ? [0.006, D.hw] : [-D.hw, -0.006]);
/** plocha s dierou pre okno v rovine x, n = kam sa pozerá */
function tabula(b, x, n, z, [a, c], [y0, y1], O, col, okno) { const pl = (z0, z1, p, q, f) => { if (z1 - z0 < 1e-3 || q - p < 1e-3) return; const A = [x, p, z0], B = [x, p, z1], C = [x, q, z1], E = [x, q, z0]; if (n > 0) b.quad(A, E, C, B, f); else b.quad(A, B, C, E, f); }; pl(z + a, z + c, y0, O[2], col); pl(z + a, z + c, O[3], y1, col); pl(z + a, z + O[0], O[2], O[3], col); pl(z + O[1], z + c, O[2], O[3], col); if (okno) pl(z + O[0], z + O[1], O[2], O[3], okno); }
/** vonkajšok: vyreže otvory, krídla dá na koniec siete b; sk = sklá okien */
export function vonDvere(b, sk, D) {
  const [y0, y1] = D.y, prah = D.prah ?? 0.0065, K = new Map(), kr = D.typ === 'posuv' ? [0] : [-1, 1], kus = (s, i, q) => { const k = s + ',' + i + ',' + q; if (!K.has(k)) K.set(k, []); return K.get(k); }; // krídla podľa strany, dverí a polovice
  vyrez(b, D, D.X - 0.07, y0 - 0.03, y1 + 0.03, (P, s, i, z) => { if (P.some((v) => v[0] * s < (D.sir ? D.sir(v[1]) : D.X) + prah)) return; if (D.typ === 'posuv') return void kus(s, i, 0).push(P); const [A, C] = rez(P, 2, z, 1); if (A) kus(s, i, 1).push(A); if (C) kus(s, i, -1).push(C); }, 1); vyrez(sk, D, D.X - 0.1, y0, y1);
  b.dvr = []; b.dvv = []; const N = () => b.p.length / 3; for (const s of [-1, 1]) D.z.forEach((z, i) => {
    const j = b.dvv.length + 1, xs = s * (D.X - 0.0275); for (const q of [-1, 1]) b.box(xs, (y0 + y1) / 2, z + q * (D.hw + 0.006), 0.06, y1 - y0, 0.018, KOV); b.box(xs, y1 + 0.03, z, 0.06, 0.026, 2 * D.hw, KOV).box(s * (D.X - 0.035), (y0 + D.F) / 2 - 0.002, z, 0.05, Math.max(0.03, D.F - y0 - 0.004), 2 * D.hw, 0x4d5254); const v = { s, z };
    for (const q of kr) { const n = N(); for (const P of kus(s, i, q)) for (let k = 2; k < P.length; k++) for (const w of [P[0], P[k - 1], P[k]]) { b.p.push(w[0], w[1], w[2]); b.n.push(w[3], w[4], w[5]); b.c.push(w[6], w[7], w[8]); }
      const O = okna(D, q), S = siroke(D, q); const u = D.sir ? 0.035 : 0; tabula(b, s * (D.X - 0.012 - u), -s, z, S, [y0, y1], O, SIV, SK); if (O[1] - O[0] > 0.3 || D.typ !== 'zalam') tabula(b, s * (D.X + 0.002 - u), s, z, S, [y0, y1], O, SK, SK); for (const g of S) b.box(s * (D.X - 0.0005), (y0 + y1) / 2, z + g * 0.992, 0.015, y1 - y0, 0.01, RUB); b.dvr.push([n, N(), j, ...pohyb(D, z, q)]); }
    v.tv = tlacidlo(b, j, D, s, z); b.dvv.push(v); }); b.dvd = { ...D, jed: 1 }; return b;
}
/** druh pohybu krídla pre dvere-von.js: [druh, záves alebo posun, smer] */
function pohyb(D, z, q) { if (D.typ !== 'zalam') return [2, posun(D, z, q), 0]; const e = Math.sign(z) || 1; return [q === -e ? 0 : 1, z - e * 0.405, e]; }
/** vnútorná stena alebo sklá pri pohľade zvnútra: vyreže otvory */
export function vnutDvere(B, D) { vyrez(B, D, D.X - 0.17, D.F + 0.025, D.y[1], null, 1); return B; }
/** krídla a tlačidlá pre pohľad zvnútra, v poradí strán a dverí ako vonDvere; ot = −1, keď je vozeň otočený */
export function kridlaJed(I, D, mat, ot = 1) {
  const L = [], [, y1] = D.y, y0 = D.F + 0.005, X = D.X - 0.022; let i = 0; for (const s0 of [-1, 1]) for (const z0 of D.z) { const s = s0 * ot, z = z0 * ot, b = new Builder(); for (const q of [-1, 1]) b.box(s * (D.X - 0.05), (y0 + y1) / 2, z + q * (D.hw + 0.012), 0.05, y1 - y0, 0.045, KOV); b.box(s * (D.X - 0.05), y1 + 0.012, z, 0.05, 0.045, 2 * D.hw + 0.05, KOV); I.add(new THREE.Mesh(b.build(), mat)); let prve = null;
    const kr = D.typ === 'posuv' ? [0] : D.typ === 'zalam' ? [-(Math.sign(z) || 1), Math.sign(z) || 1] : [-1, 1]; for (const q of kr) { const O = okna(D, q), S = siroke(D, q), B = new Builder(), g = new THREE.Group(), [k, h, d] = pohyb(D, z, q), z00 = D.typ === 'zalam' ? (k ? h + d * 0.405 : h) : z, r = z - z00; for (const [x, n, f] of [[-0.012, -1, SIV], [0.012, 1, SIV]]) tabula(B, x, n, r, S, [y0, y1], O, f, 0); for (const e of S) B.box(0, (y0 + y1) / 2, r + e * 0.992, 0.03, y1 - y0, 0.012, RUB); for (const y of [O[2], O[3]]) B.box(0, y, r + (O[0] + O[1]) / 2, 0.036, 0.024, O[1] - O[0] + 0.024, RUB); for (const e of [O[0], O[1]]) B.box(0, (O[2] + O[3]) / 2, r + e, 0.036, O[3] - O[2], 0.024, RUB);
      const w = new THREE.Mesh(new THREE.PlaneGeometry(O[1] - O[0], O[3] - O[2]), SKLOM); w.position.set(0, (O[2] + O[3]) / 2, r + (O[0] + O[1]) / 2); w.rotation.y = Math.PI / 2; w.renderOrder = 6; g.add(new THREE.Mesh(B.build(), mat), w); const K = { k, h: k === 2 ? z : h, m: k === 2 ? h : 0, d, x: X };
      if (k === 1) { g.position.z = d * 0.405; prve.add(g); } else { g.position.set(s * X, 0, K.h); I.add(g); prve = g; } L.push({ i, s, g, q: K }); }
    i++; }
  i = 0; for (const s of [-1, 1]) for (const z of D.z) L.push(svetlo(I, D, s * ot, z * ot, i++, ot, z)); return L;
}
/** miesto tlačidla vo vozni */
export const tlDnu = (D, s, z, z0 = z) => { const [dz, dx, na, y = 0.98] = D.tl || [D.hw + 0.13, 0.03]; if (na) return [s * (D.X - 0.05 - dx), D.F + y, z - (Math.sign(z) || 1) * dz]; return [s * (D.X - 0.05 - dx), D.F + y, z + (z === z0 ? 1 : -1) * dz]; };
const svetlo = (I, D, s, z, i, ot, z0) => { const p = tlDnu(D, s, z, ot < 0 ? z0 : z); if (!D.tl || !D.tl[2]) return gombik(I, p, s, i); const e = (Math.sign(z) || 1) * Math.sign(D.tl[0]), b = new Builder(); b.box(s * (D.X - 0.14), p[1], p[2] - e * 0.02, 0.18, 0.17, 0.035, KOV); I.add(new THREE.Mesh(b.build(), LM)); return gombik(I, p, s, i, e); };
