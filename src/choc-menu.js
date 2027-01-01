// Pozadie hlavného menu My Planes: kamera krúži okolo Predného Choča a z čistiny jeden po druhom štartujú striedavo rogalisti a padákoví piloti.
// Padák štartuje krížovo: pilot stojí tvárou k plachte, naplní ju, zdvihne nad hlavu, korekciami ju vyrovná, otočí sa a rozbehne (hotový model src/padak-model.js, T.pk). Beží len v menu, kým sa nelieta.
// Zapne ho hra poľom pohladMenu: 'choc' (docs/engine.md). Stojacich rogalistov, trénera a stužku na čistine stavia src/choc.js, tu sú len štarty a kamera.
import { ZavesModel } from './zaves-model.js';
import { PadakHrac, FARBY_PADAK } from './padak-model.js';
import { ROZBEH, STRED } from './choc-udaje.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** stanica, pri ktorej sa načíta krajina */
export const STANICA = 'Lisková zastávka';
/** sekúnd medzi štartmi; sekúnd na jeden obeh kamery; od stredu čistiny v m; koľko m nad zemou býva les */
export const KAZDYCH = 24, OBEH = 168; const R = 115, LES = 19, N = 72, KONIEC = 160, DT = 0.25;

/** dráha jedného letu po štvrťsekundách [x východ, z juh, výška nad miestom štartu, uhol, náklon, rýchlosť]: rozbeh dolu svahom, potom po bodoch B popri svahu a nad dolinu */
function draha(B, stup) {
  const P = []; let x = 0, z = 0, h = 0, a = Math.PI, v = 0, r = 0, i = 0, odl = 0;
  for (let t = 0; t <= KONIEC + 1; t += DT) {
    P.push([x, z, h, a, r, v]); if (!odl) { v = Math.min(6.4, v + 2.3 * DT); z += v * DT; h -= v * DT * 0.49; if (v >= 6.4) odl = t; continue; }
    const s = t - odl; v += (11 - v) * DT * 0.5; let u = 0; if (s > 5) { const q = B[Math.min(i, B.length - 1)], dx = q[0] - x, dz = q[1] - z; if (Math.hypot(dx, dz) < 45 && i < B.length - 1) i++; u = uhol(Math.atan2(-dx, -dz) - a); if (Math.abs(u) > 1.7) { /* otáča sa cez juh, od svahu */ const cj = Math.sign(uhol(Math.PI - a)) || 1; if (Math.cos(a) > -0.9) u = cj * 1.7; } }
    r += (med(-u * 1.2, -0.5, 0.5) - r) * DT * 1.4; a -= 9.81 * Math.tan(r) / Math.max(6, v) * DT; x -= Math.sin(a) * v * DT; z -= Math.cos(a) * v * DT; h += (s < 6 ? 0.1 : i < B.length - 1 ? stup : -0.9) * DT;
  }
  P.odl = odl; return P;
}
let D = null; const drahy = () => (D ||= [draha([[170, 130], [-60, 170], [120, 1900]], 0.75), draha([[-190, 120], [-260, 190], [-500, 1900]], 0.5), draha([[40, 190], [230, 150], [0, 210], [700, 1900]], 1.0)]);

/** krížový štart padáka pred rozbehom: sekúnd pred rozbehom a stav plachty T.pk v čase s (naplnenie, zdvihnutie, výchylka nabok, ktorú pilot dorovná) */
const PRED = 10, hl = (a, b, x) => { const t = med((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const plachta = (s, strana) => { const n = 0.02 + 0.98 * hl(2.6, 6.2, s), k = strana * (0.3 * hl(3.2, 4.6, s) * (1 - hl(4.8, 6.4, s)) - 0.14 * hl(5.6, 6.6, s) * (1 - hl(6.8, 8, s))); return { n, f: hl(1, 2.4, s), k, tah: s > 1 && n < 0.97 ? 1 : 0, sklon: 0.45, kriz: 1 }; };

export class ChocMenu {
  /** h = { scene, net, land, aktivny() = je otvorené menu a nelieta sa, otaca() = kamera sa smie hýbať } */
  constructor(h) { this.h = h; this.t = 0; this.u = 0.35; this.M = []; this.p = null; this.tP = 0; }
  /** stred záberu: [x, z] v súradniciach krajiny */
  stred() { const { net } = this.h; return [net.X(STRED[0] * 1e7), net.Z(STRED[1] * 1e7)]; }
  /** výška kamery po obvode: dosť vysoko, aby les nezakrýval čistinu; raz za čas sa prepočíta, lebo krajina sa dokresľuje */
  profil(x, z, y) {
    const { land } = this.h, H = []; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); let m = y + 22; for (let d = 45; d <= R + 30; d += 15) { const g = land.y(x + s * d, z + c * d, y - 30) + LES; m = Math.max(m, d <= R ? y + 4 + (g - y - 4) * R / d : g, d >= R - 20 ? g + 6 : -1e9); } H.push(m); }
    const S = H.map((_, i) => { let m = -1e9; for (let j = -4; j <= 4; j++) m = Math.max(m, H[(i + j + N) % N]); return m; }); return S.map((_, i) => { let q = 0, w = 0; for (let j = -6; j <= 6; j++) { const k = 7 - Math.abs(j); q += S[(i + j + N) % N] * k; w += k; } return q / w; });
  }
  kamera(cam, dt) {
    const { land, otaca } = this.h, [x, z] = this.stred(), y = land.y(x, z, 0); if (otaca()) this.u = (this.u + dt * Math.PI * 2 / OBEH) % (Math.PI * 2);
    if ((this.tP -= dt) <= 0 || !this.p) { const q = this.profil(x, z, y); this.ciel = q; this.p ||= q.slice(); this.tP = 2; } const k = 1 - Math.exp(-dt * 0.8); for (let i = 0; i < N; i++) this.p[i] += (this.ciel[i] - this.p[i]) * k;
    const f = this.u / (Math.PI * 2) * N, i = Math.floor(f) % N, H = this.p[i] + (this.p[(i + 1) % N] - this.p[i]) * (f - Math.floor(f)); cam.position.set(x + Math.sin(this.u) * R, H, z + Math.cos(this.u) * R); cam.lookAt(x, y + 13, z + 14);
  }
  /** t = spoločný čas v sekundách */
  krok(t, dt) {
    const { h } = this; if (!h.aktivny()) { if (this.M.length) this.uprac(); return; } const { land, net, scene } = h, X = net.X(ROZBEH[0] * 1e7), Z = net.Z(ROZBEH[1] * 1e7), g0 = land.at(X, Z); if (!g0) return;
    const n = Math.ceil(KONIEC / KAZDYCH), L = drahy(), k0 = Math.floor(t / KAZDYCH); for (let j = 0; j < n; j++) {
      const c = k0 - j, ci = ((c % n) + n) % n, pad = ci % 2 === 1 /* každý druhý štart je padák */, s = t - c * KAZDYCH - (pad ? PRED : 0), M = (this.M[ci] ||= pad ? new PadakHrac(scene, FARBY_PADAK[ci % FARBY_PADAK.length]) : new ZavesModel(scene, 1 + ci)), P = L[((c % 3) + 3) % 3]; if (s > KONIEC) { M.skry(); continue; }
      if (s < 0) { M.G.scale.setScalar(1); M.daj({ x: X, y: g0[0], z: Z, a: Math.PI, r: 0, p: 0, v: 0, let: false, pk: plachta(s + PRED, ci % 4 === 1 ? 1 : -1) }, dt, g0[0]); continue; } // padák: plachta sa dvíha, pilot stojí tvárou k nej
      const q = s / DT, i = Math.min(P.length - 2, Math.floor(q)), f = q - i, A = P[i], B = P[i + 1], m = (w) => A[w] + (B[w] - A[w]) * f, x = X + m(0), z = Z + m(1), m1 = land.at(x, z), g = m1 ? m1[0] : null, leti = s > P.odl, o = s - P.odl; let y = leti || g === null ? g0[0] + m(2) : g; if (leti && g !== null) y = Math.max(y, g + Math.min(30, o * 1.1));
      M.daj({ x, y, z, a: A[3] + uhol(B[3] - A[3]) * f, r: leti ? m(4) : 0, p: 0, v: m(5), let: leti, pk: pad ? { n: 1, f: 1, k: 0, tah: 0, sklon: 0.45 } : undefined }, dt, g); M.G.scale.setScalar(med((KONIEC - s) / 6, 0.01, 1)); // v diaľke nad dolinou zmizne
    }
  }
  uprac() { for (const m of this.M) if (m) m.uprac(); this.M = []; this.p = null; }
}
