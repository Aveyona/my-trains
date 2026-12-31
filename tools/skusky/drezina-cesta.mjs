// Dá sa nočná misia vo Vrútkach prejsť sám a bez jediného zazretia? Hľadá cestu krokom od začiatku ku kľúču a od kľúča k drezine medzi skutočnými trasami strážnikov.
// node tools/skusky/drezina-cesta.mjs [pokusov]   (bez prehliadača, asi minúta; steny budov sú obdĺžniky namerané v hre, overuje ich drezina-hra.mjs)
import { Straznici, OBT_HLIADKY } from '../../src/straznici.js';
import { PlanPosun, POSUNOVAC } from '../../src/drezina-plan.js';
import { ZAC, KLUCE, TRASY, KRYTY, SMER } from '../../src/drezina-miesta.js';
export const STENY = [[-25.5, 0, 0.3, 11.2], [0, 10, 0.3, 5.8], [1, 128.3, -5.2, 0.5], [10, 129.3, 0, 12.2], [31, 43.6, 12, 15.3], [45.5, 61, 12, 15.9], [62.8, 71.4, 12, 16.8], [71.6, 96.2, 12, 17.2], [97.4, 107.5, 12, 16.6], [133.8, 179.7, 12.3, 22.7], [149, 153.6, 22, 24.2], [168, 171.5, 22, 24.2], [-83.5, -64, 23, 36], [197.4, 215, 13, 22]];
const X0 = -125, X1 = 205, Z0 = -26, Z1 = 40, NX = X1 - X0 + 1, NZ = Z1 - Z0 + 1, KROK = 0.6, CHOD = 1.75, MAX = 420, N = +process.argv[2] || 4; // chôdza hráča m/s
const kryt = (x, z, r) => KRYTY.some(([a, b, l, w]) => Math.abs(x - a) < l / 2 + r && Math.abs(z - b) < w / 2 + r), stena = (x, z, r) => STENY.some(([a, b, c, d]) => x > a - r && x < b + r && z > c - r && z < d + r), zakr = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 0.6); for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; if (kryt(x, z, 0) || stena(x, z, 0.02)) return true; } return false; };
const volne = new Uint8Array(NX * NZ), KDE = (x, z) => (Math.round(z) - Z0) * NX + Math.round(x) - X0; for (let k = 0; k < NX * NZ; k++) { const x = X0 + k % NX, z = Z0 + (k / NX | 0); volne[k] = stena(x, z, 0.35) || kryt(x, z, 0.3) ? 0 : 1; }
const ZAKR = new Map(), zak = (sx, sz, x, z) => { const k = `${Math.round(sx)},${Math.round(sz)},${x},${z}`; let v = ZAKR.get(k); if (v === undefined) ZAKR.set(k, (v = zakr(sx, sz, x, z))); return v; };
/** kam všade sa dá dostať bez toho, aby hráča niekto videl alebo počul; vráti čas príchodu do cieľa, alebo null */
export function cesta(S, od, kam, max = MAX) {
  let M = new Uint8Array(NX * NZ); M[KDE(...od)] = 1; const c = KDE(...kam), sus = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], O = S.k, PL = new PlanPosun(41.7), t0 = S.posun ??= Math.random() * PL.per;
  for (let t = 0; t < max; t += KROK) {
    for (let i = 0; i < 4; i++) S.krok(KROK / 4, []); const D = new Uint8Array(NX * NZ); for (let k = 0; k < M.length; k++) if (M[k]) for (const [a, b] of sus) { const x = k % NX + a, z = (k / NX | 0) + b; if (x < 0 || z < 0 || x >= NX || z >= NZ) continue; const n = z * NX + x; if (volne[n]) D[n] = 1; }
    const c0 = PL.clovek(t0 + t), LUD = [...S.L.map((s) => [s, O]), [{ x: c0.x, z: c0.z, a: Math.atan2(-c0.dir[0], -c0.dir[1]) }, { ...POSUNOVAC, chod: 0 }]]; /* aj posunovač s lampášom */
    for (const [s, O] of LUD) { const R = Math.ceil(O.vidi); for (let z = Math.max(Z0, Math.round(s.z) - R); z <= Math.min(Z1, s.z + R); z++) for (let x = Math.max(X0, Math.round(s.x) - R); x <= Math.min(X1, s.x + R); x++) { const n = KDE(x, z); if (!D[n]) continue; const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz); if (d < O.chod + 0.6) { D[n] = 0; continue; } if (d > O.vidi) continue; let u = Math.atan2(-dx, -dz) - s.a; while (u > Math.PI) u -= 6.283185; while (u < -Math.PI) u += 6.283185; if (Math.abs(u) < O.uhol + 0.05 && !zak(s.x, s.z, x, z)) D[n] = 0; } }
    M = D; if (M[c]) return Math.round(t); if (!M.includes(1)) return null;
  } return null;
}
export const straznici = (ob) => { const S = new Straznici({ obt: OBT_HLIADKY[ob], trasy: TRASY.map((R) => R.map(([x, z, t, s]) => ({ x, z, t, a: Math.atan2(-SMER[s][0], -SMER[s][1]) }))), zakryte: zakr, volne: (x, z) => !kryt(x, z, 0.35) && !stena(x, z, 0.35) }); S.rozchod(); return S; };
if (process.argv[1].endsWith('drezina-cesta.mjs')) {
  let zle = 0; for (const k of KLUCE) { if (!volne[KDE(...k.p)] || kryt(...k.p, 0.3)) { zle++; console.log('  ZLE miesto pri kľúči nie je voľné:', k.p); } } if (!volne[KDE(...ZAC)]) { zle++; console.log('  ZLE začiatok'); }
  for (const ob of Object.keys(OBT_HLIADKY)) { let n = 0, d = 0; const T = [], Z = []; for (const k of KLUCE) for (let i = 0; i < N; i++) { n++; const S = straznici(ob), a = cesta(S, ZAC, k.p), b = a === null ? null : cesta(S, k.p, [151, -8]); if (b === null) Z.push([k.p.join(), a]); else { d++; T.push(a + b); } } T.sort((a, b) => a - b); const p = d / n, ok = p >= (ob === 'narocna' ? 0.6 : 0.9); if (!ok) zle++; console.log(ok ? '  ok ' : '  ZLE', ob, `bez zazretia ${d} z ${n}, najkratšie ${T[0]} s, stredne ${T[T.length >> 1]} s`, Z.slice(0, 6).join(' | ')); }
  console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
}
