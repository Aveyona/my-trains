// Letiská Poprad–Tatry (LZTT) a Košice (LZKZ): terminály, riadiace veže, hangáre, hasiči, múzeum letectva a ostatné budovy areálov.
// Pôdorysy, výšky, tvary a farby striech vyrába tools/letisko-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap do udaje-letisko-areal.js.
// Oblúkový terminál v Košiciach, obe veže a osvetľovacie stožiare sú v modeli ručne z tých istých meraní.
// Odhad: farby a okná stien, brány a vráta, drieky veží, hala z roku 2020 a novšia v Poprade (budova 20 laser ešte nemal). Dráhy, rolovačky a plochy kreslí src/letisko-prvky.js z assets/letiska.json.
import { OKOLIA } from './letisko-okolia.js';
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { O } from './udaje-letisko-areal.js';

const SKLO = 0x35505c, SKLO2 = 0x4f7282, OK = 0x2b363d, RAM = 0xc9cecf, SI = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, MOD = 0x2f5fa8, CER = 0xb5312c, FV = 0x24364f;
const STENY = [0xd8d3c4, 0xcfd0ca, 0xd6cbb4, 0xc4c9c8];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });

/** stena od bodu A k bodu B (vonku je vpravo od diváka stojaceho vnútri): vráti funkciu na obdĺžnik (od, do v metroch pozdĺž steny, výšky, farba, odstup) */
const stena = (b, A, B) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), x = (B[0] - A[0]) / L, z = (B[1] - A[1]) / L, f = (s, e, y0, y1, c, d = 0.06) => { if (e - s < 0.05 || y1 - y0 < 0.05) return; const p = (t, y) => [A[0] + x * t - z * d, y, A[1] + z * t + x * d]; b.quad(p(s, y0), p(e, y0), p(e, y1), p(s, y1), c); }; f.L = L; f.n = [-z, x]; f.m = (t, d) => [A[0] + x * t - z * d, A[1] + z * t + x * d]; return f; };
/** vodorovná plocha mnohouholníka */
const plocha = (b, P, y, c) => { for (const q of THREE.ShapeUtils.triangulateShape(P.map(([x, z]) => new THREE.Vector2(x, z)), [])) { let [i, j, k] = q.map((n) => P[n]); if ((j[0] - i[0]) * (k[1] - i[1]) - (j[1] - i[1]) * (k[0] - i[0]) > 0) [j, k] = [k, j]; b.tri([i[0], y, i[1]], [j[0], y, j[1]], [k[0], y, k[1]], c); } };

/** svetové strany, na ktoré stena pozerá: n = vonkajšia normála v osiach skupiny, ua = natočenie skupiny */
const strana = (n, ua) => { const e = n[0] * Math.cos(ua) - n[1] * Math.sin(ua), j = n[0] * Math.sin(ua) + n[1] * Math.cos(ua); return Math.abs(e) > Math.abs(j) ? (e > 0 ? 'V' : 'Z') : j > 0 ? 'J' : 'S'; };

/** fasáda podľa štýlu: g = zem, od = odkiaľ je stenu vidno, h = horná hrana */
function fasada(q, f, styl, g, od, h, brany, i) {
  const { b, svetla } = q, L = f.L, v = h - od, lampa = (t, y) => { const m = f.m(t, 0.35); svetla.push([m[0], y, m[1], 0.7, 0.7]); };
  if (v < 1.6 || L < 2.2) return;
  if (styl === 5) { // kabína riadiacej veže: sklo dookola nad plnou stenou
    f(0.25, L - 0.25, h - 3.4, h - 0.7, SKLO2, 0.08); for (let t = 0.25; t < L - 0.1; t += (L - 0.5) / Math.max(2, Math.round(L / 2.2)) - 0.001) f(t - 0.07, t + 0.07, h - 3.4, h - 0.7, RAM, 0.12); f(0, L, h - 3.75, h - 3.4, SI, 0.14); return;
  }
  if (styl === 2) { // terminál: presklený pás s priečkami a svetlým lemom
    const y0 = Math.max(od, g) + 0.35, y1 = h - 0.95; f(0, L, h - 0.55, h - 0.1, RAM, 0.08); if (L < 3.5) return; f(0.35, L - 0.35, y0, y1, SKLO, 0.06); const n = Math.max(1, Math.round((L - 0.7) / 2)); for (let k = 0; k <= n; k++) { const t = 0.35 + (L - 0.7) * k / n; f(t - 0.06, t + 0.06, y0, y1, RAM, 0.11); } f(0.35, L - 0.35, y0 + 2.25, y0 + 2.4, RAM, 0.1);
    if (L > 14) for (let t = 7; t < L - 5; t += 18) { f(t - 1.6, t + 1.6, g, g + 2.3, SKLO2, 0.13); f(t - 1.75, t + 1.75, g + 2.3, g + 2.55, SI, 0.15); lampa(t, g + 2.9); } return;
  }
  const br = brany.length;
  if (styl === 3) { // hangár: veľké posuvné vráta, na ostatných stenách pás okien a zvislé rebrá plechu
    for (let t = 1.5; t < L; t += 3) f(t - 0.05, t + 0.05, g, h - 0.15, SI, 0.05);
    if (br) { const w = L * 0.84, s = (L - w) / 2, y = g + Math.min(v * 0.8, 8.5), n = Math.max(2, Math.round(w / 6)); f(s, s + w, g, y, 0x93a0a5, 0.14); for (let k = 0; k <= n; k++) f(s + w * k / n - 0.08, s + w * k / n + 0.08, g, y, TM, 0.18); for (let k = 0; k < n; k++) f(s + w * (k + 0.2) / n, s + w * (k + 0.8) / n, y - 1.9, y - 0.9, OK, 0.18); f(s - 0.4, s + w + 0.4, y, y + 0.35, TM, 0.2); lampa(L / 2, y + 0.9); } else f(1, L - 1, h - 2, h - 1, OK, 0.08);
    return;
  }
  if (styl === 4) { // garáže a dielne
    if (br) { const n = Math.max(1, Math.floor(L / 5.2)), k = L / n, y = g + Math.min(4.2, v - 1); for (let s = 0; s < n; s++) { f(s * k + 0.6, (s + 1) * k - 0.6, g, y, i % 2 ? 0xa9b2b6 : 0x9aa5aa, 0.1); f(s * k + 0.9, (s + 1) * k - 0.9, g + 1.5, g + 2.2, OK, 0.13); } lampa(L / 2, y + 0.7); if (v > 6) f(0.6, L - 0.6, h - 1.9, h - 0.8, OK); } else if (L > 5) { f(0.8, L - 0.8, h - 2, h - 0.9, OK); if (v > 6) f(0.8, L - 0.8, g + 1.1, g + 2.4, OK); } return;
  }
  if (styl === 1) { // poschodia s oknami
    const p = Math.max(1, Math.round((h - g) / 3.5)), vp = (h - g - 0.5) / p, n = Math.max(1, Math.round(L / 3.1)), k = L / n; for (let e = 0; e < p; e++) { const y = g + e * vp + 1; if (y < od + 0.5) continue; for (let s = 0; s < n; s++) { f(s * k + k / 2 - 1.02, s * k + k / 2 + 1.02, y - 0.06, y + 1.56, RAM, 0.05); f(s * k + k / 2 - 0.93, s * k + k / 2 - 0.04, y + 0.03, y + 1.47, OK, 0.09); f(s * k + k / 2 + 0.04, s * k + k / 2 + 0.93, y + 0.03, y + 1.47, OK, 0.09); } }
    if (i === 0 && od <= g && L > 7) { f(L / 2 - 0.9, L / 2 + 0.9, g, g + 2.3, SKLO2, 0.14); lampa(L / 2, g + 2.7); } return;
  }
  if (L > 5 && v > 2.4) { const n = Math.max(1, Math.floor(L / 6)), k = L / n; for (let s = 0; s < n; s++) { const t = (s + 0.5) * k; if (s === 0 && i % 2 === 0 && od <= g) { f(t - 0.5, t + 0.5, g, g + 2.05, 0x6b6f70, 0.1); continue; } f(t - 0.75, t + 0.75, g + 1.15, g + 2.15, OK, 0.08); } }
}

/** jedna časť budovy z udajov */
function dom(q, K, i, ua) {
  const { b } = q, P = []; for (let n = 0; n < K[0].length; n += 2) P.push([K[0][n] / 10, K[0][n + 1] / 10]);
  const [, t, h_, r_, g_, f, styl, c, br, od_] = K, h = h_ / 10, r = r_ / 10, g = g_ / 10, od = g + od_ / 10, strecha = parseInt(f, 16), st = c ? parseInt(c, 16) : STENY[i % 4], n = P.length, dno = od_ ? od - 0.4 : g - 3; if (styl === 6) return vezicka(b, q, P, g, h, strecha); const W = P.map((A, k) => stena(b, A, P[(k + 1) % n]));
  W.forEach((w, k) => { const A = P[k], B = P[(k + 1) % n], a = t === 3 && (k === 2 || k === 3) ? r : h, e = t === 3 && (k === 1 || k === 2) ? r : h; b.quad([A[0], dno, A[1]], [B[0], dno, B[1]], [B[0], e, B[1]], [A[0], a, A[1]], st); if (t !== 2) fasada(q, w, styl, g, od, Math.min(a, e), [...br].filter((s) => s === strana(w.n, ua)), k); });
  if (t === 2) { // prejazdný úkryt lietadla: oblúková strecha v smere P0–P1, na oboch koncoch vráta v betónovej stene predĺženej do strán (laser)
    const N = 10, M = (A, B, k) => { const a = Math.PI * k / N, u = (1 - Math.cos(a)) / 2; return [A[0] + (B[0] - A[0]) * u, h + (r - h) * Math.sin(a), A[1] + (B[1] - A[1]) * u]; };
    for (let k = 0; k < N; k++) b.quad(M(P[0], P[3], k), M(P[1], P[2], k), M(P[1], P[2], k + 1), M(P[0], P[3], k + 1), strecha);
    for (const k of [1, 3]) { const A = P[k], B = P[(k + 1) % 4], w = stena(b, A, B), L = w.L, y = r + 0.25, vr = L * 0.37, m = w.m(L / 2, 0.1), ry = -Math.atan2(B[1] - A[1], B[0] - A[0]);
      b.box(m[0], (g - 1 + y) / 2, m[1], L + 20, y - g + 1, 0.7, BET, ry); w(L / 2 - vr, L / 2 + vr, g, g + 5.6, 0x7d8a80, 0.5); for (let c = 0; c <= 4; c++) { const x = L / 2 - vr + vr * c / 2; w(x - 0.08, x + 0.08, g, g + 5.6, TM, 0.54); } w(L / 2 - vr - 0.3, L / 2 + vr + 0.3, g + 5.6, g + 5.95, TM, 0.56);
      for (const x of [-9, -4.5, L + 4.5, L + 9]) { const z = w.m(x, 1.2); b.box(z[0], g + 2, z[1], 0.5, 5, 2, BET, ry); } }
    return;
  }
  if (t === 1 || t === 3 || t === 7) {
    const V = (k, y, p = 0.35) => { const m = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2], d = [P[k][0] - m[0], P[k][1] - m[1]], l = Math.hypot(...d); return [P[k][0] + d[0] / l * p, y, P[k][1] + d[1] / l * p]; };
    if (t === 3) { const Q = [V(0, h), V(1, h), V(2, r), V(3, r)].map((v) => [v[0], v[1] + 0.12, v[2]]); b.quad(...Q, strecha); b.quad(...Q.map((v) => [v[0], v[1] - 0.16, v[2]]).reverse(), SI); for (let k = 0; k < 4; k++) { const A = Q[k], B = Q[(k + 1) % 4]; b.quad([A[0], A[1] - 0.16, A[2]], [B[0], B[1] - 0.16, B[2]], B, A, SI); } return; }
    if (t === 7) { const s = [(P[0][0] + P[2][0]) / 2, r, (P[0][1] + P[2][1]) / 2]; const rad = 5; for (let k = 0; k < 4; k++) { const A = V(k, h), B = V((k + 1) % 4, h); let a = A, e = B; for (let j = 1; j <= rad; j++) { const u = j / rad, y = h + (r - h) * u ** 1.7, M = (X) => [X[0] + (s[0] - X[0]) * u, y, X[2] + (s[2] - X[2]) * u], a1 = M(A), e1 = M(B); if (j < rad) b.quad(a, e, e1, a1, strecha); else b.tri(a, e, s, strecha); a = a1; e = e1; } } return; } // plachta vypnutá na stred
    const H0 = [(P[0][0] + P[3][0]) / 2, r, (P[0][1] + P[3][1]) / 2], H1 = [(P[1][0] + P[2][0]) / 2, r, (P[1][1] + P[2][1]) / 2], L = Math.hypot(H1[0] - H0[0], H1[2] - H0[2]), ux = (H1[0] - H0[0]) / L * 0.3, uz = (H1[2] - H0[2]) / L * 0.3, R0 = [H0[0] - ux, r + 0.1, H0[2] - uz], R1 = [H1[0] + ux, r + 0.1, H1[2] + uz];
    b.tri([P[1][0], h, P[1][1]], [P[2][0], h, P[2][1]], H1, st); b.tri([P[3][0], h, P[3][1]], [P[0][0], h, P[0][1]], H0, st); const E = [0, 1, 2, 3].map((k) => { const v = V(k, h); return [v[0], h - 0.02, v[2]]; });
    b.quad(E[0], E[1], R1, R0, strecha); b.quad(E[2], E[3], R0, R1, strecha); for (const [A, B, C] of [[E[1], E[2], R1], [E[3], E[0], R0]]) for (const [a, e] of [[A, C], [B, C]]) b.rod(a, e, 0.09, SI, 4); return;
  }
  plocha(b, P, h - 0.02, strecha); if (Math.max(...W.map((w) => w.L)) > 5) P.forEach((A, k) => { const B = P[(k + 1) % n], L = W[k].L; if (L > 0.6) b.box((A[0] + B[0]) / 2, h + 0.12, (A[1] + B[1]) / 2, L + 0.1, 0.36, 0.28, SI, -Math.atan2(B[1] - A[1], B[0] - A[0])); });
}

/** riadiaca veža s pôdorysom z mapy: užší driek, rozšírená podnož a presklená kabína */
function vezicka(b, q, P, g, h, strecha) {
  const n = P.length, m = [0, 1].map((i) => P.reduce((a, p) => a + p[i], 0) / n), K = (k) => P.map((p) => [m[0] + (p[0] - m[0]) * k, m[1] + (p[1] - m[1]) * k]), v = h - g, kab = Math.min(3.2, v * 0.3), y2 = h - 0.7, y1 = y2 - kab, y0 = Math.max(g + 2, y1 - Math.min(4, v * 0.15)), ST = 0xd9d5c9;
  const pl = (A, B, a, e, c) => A.forEach((p, i) => { const i2 = (i + 1) % n, r = A[i2], s = B[i2], t = B[i]; b.quad([p[0], a, p[1]], [r[0], a, r[1]], [s[0], e, s[1]], [t[0], e, t[1]], c); }), D = K(v > 14 ? 0.72 : 0.92), R = K(0.97), T = K(0.86), F = K(1);
  pl(D, D, g - 3, y0, ST); pl(D, R, y0, y1 - 1, ST); pl(R, R, y1 - 1, y1, 0xe6e3d9); plocha(b, R, y1, SI); pl(T, R, y1, y2, SKLO2); pl(F, F, y2, h, 0xe6e3d9); plocha(b, F, h, strecha); for (const [A, B, y] of [[F, 0, y2]]) { const d = THREE.ShapeUtils.triangulateShape(A.map(([x, z]) => new THREE.Vector2(x, z)), []); for (let [i, j, k] of d) { const u = [A[i], A[j], A[k]]; if ((u[1][0] - u[0][0]) * (u[2][1] - u[0][1]) - (u[1][1] - u[0][1]) * (u[2][0] - u[0][0]) < 0) u.reverse(); b.tri(...u.map((p) => [p[0], y, p[1]]), SI); } }
  R.forEach((p, i) => { b.rod([T[i][0], y1, T[i][1]], [p[0], y2, p[1]], 0.09, RAM, 4); const r = R[(i + 1) % n], L = Math.hypot(r[0] - p[0], r[1] - p[1]), s = T[(i + 1) % n]; for (let k = 1; k < Math.round(L / 2.4); k++) { const t = k / Math.round(L / 2.4); b.rod([T[i][0] + (s[0] - T[i][0]) * t, y1, T[i][1] + (s[1] - T[i][1]) * t], [p[0] + (r[0] - p[0]) * t, y2, p[1] + (r[1] - p[1]) * t], 0.06, RAM, 4); } });
  D.forEach((p, i) => { const f = stena(b, p, D[(i + 1) % n]); if (f.L < 2.5) return; for (let y = g + 2; y < y0 - 2; y += 3.4) f(f.L / 2 - 0.5, f.L / 2 + 0.5, y, y + 1.4, OK, 0.08); }); b.rod([m[0], h, m[1]], [m[0], h + 3.5, m[1]], 0.07, TM, 4); q.svetla.push([m[0], h + 3.5, m[1], 0.3, 0.3]);
}

/** osvetľovací stožiar odbavovacej plochy */
const stoziar = ({ b, lampy }, [x, z], g, h) => { b.rod([x, g - 1, z], [x, g + h - 1, z], 0.22, SI, 8); b.box(x, g + h - 1.1, z, 3, 0.18, 3, TM); for (const a of [-1.2, -0.4, 0.4, 1.2]) for (const s of [-1, 1]) { b.box(x + a, g + h - 0.7, z + s * 1.35, 0.55, 0.5, 0.25, 0xe9edea); b.box(x + s * 1.35, g + h - 0.7, z + a, 0.25, 0.5, 0.55, 0xe9edea); } };
const valec = (b, x, z, y0, y1, r0, r1, c, n = 20) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, false), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));

/** riadiaca veža Košice: driek, rozšírená podnož, presklená kabína a anténová plošina (laser: kabína s priemerom 13 m, strecha 28 m, najvyšší bod 30,9 m) */
function veza({ b, svetla }, [x, z], g) {
  valec(b, x, z, g - 3, g + 20, 3.5, 3.1, 0xdcd8cd, 24); for (let y = g + 3; y < g + 18; y += 3.6) for (const a of [0.4, 2.5, 4.6]) b.box(x + Math.cos(a) * 3.3, y, z + Math.sin(a) * 3.3, 0.35, 1.3, 0.9, OK, -a);
  valec(b, x, z, g + 20, g + 23, 3.2, 6.1, 0xcfcabd, 24); valec(b, x, z, g + 23, g + 24.1, 6.5, 6.5, 0xe6e3d9, 24); valec(b, x, z, g + 24.1, g + 27.2, 5.3, 6.1, SKLO2, 16); valec(b, x, z, g + 27.2, g + 28.1, 6.6, 6.6, 0xe6e3d9, 24); valec(b, x, z, g + 28.1, g + 28.9, 3.6, 3.6, SI, 16);
  for (let k = 0; k < 16; k++) { const a = (k + 0.5) / 16 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); b.rod([x + c * 5.3, g + 24.1, z + s * 5.3], [x + c * 6.1, g + 27.2, z + s * 6.1], 0.08, RAM, 4); b.rod([x + c * 6.4, g + 24, z + s * 6.4], [x + c * 6.4, g + 25, z + s * 6.4], 0.04, SI, 4); const e = (k + 1.5) / 16 * Math.PI * 2; b.rod([x + c * 6.4, g + 25, z + s * 6.4], [x + Math.cos(e) * 6.4, g + 25, z + Math.sin(e) * 6.4], 0.04, SI, 4); }
  for (const [u, v, h] of [[2.6, 0, 30.9], [-1.8, 2.2, 30.2], [0, -3, 30]]) b.rod([x + u, g + 28.5, z + v], [x + u, g + h, z + v], 0.06, TM, 4); svetla.push([x, g + 30.9, z, 0.3, 0.3]);
}

const KX = { lztt: Math.cos(49.0685 * Math.PI / 180) * 111320, lzkz: Math.cos(48.6725 * Math.PI / 180) * 111320 };
const RUCNE = {
  'Letisko Poprad, terminál': (q, T, D) => { for (const [e, j, h] of [[172.7, -107.3, 24.4], [102.8, -60.3, 25.9], [49.8, -26.4, 26]]) stoziar(q, T(e, j), 0.1, h); const [x, z] = T(93, -18); q.b.rod([x, 16, z], [x, 22.2, z], 0.1, CER, 5); napis(q, D, T, [89.4, -7.9], [99.6, -13.9], 11.2, 1.7, 'LETISKO POPRAD – TATRY'); },
  'Letisko Poprad, hangáre a riadiaca veža': (q, T) => { stoziar(q, T(-11.9, -18.6), 0.1, 25.4); const [x, z] = T(-47, 78); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, e = a + Math.PI / 4, A = [x + Math.cos(a) * 5.6, z + Math.sin(a) * 5.6], B = [x + Math.cos(e) * 5.6, z + Math.sin(e) * 5.6]; q.b.tri([B[0], 3.1, B[1]], [A[0], 3.1, A[1]], [x, 6, z], 0xe4e6e2); q.b.rod([A[0], -0.5, A[1]], [A[0], 3.1, A[1]], 0.08, 0x6d5a45, 5); } const [u, v] = T(24, 7); q.b.rod([u, 21, v], [u, 24.5, v], 0.06, TM, 4); q.b.rod([u + 2, 21, v + 1], [u + 2, 23.4, v + 1], 0.05, CER, 4); },
  'Letisko Košice, riadenie letovej prevádzky': (q, T) => { veza(q, T(-264.2, -135.2), 0.1); stoziar(q, T(-256, -109.7), 0, 20.8); },
};
/** nápis nad vchodom medzi dvoma bodmi (v smere zľava doprava pri pohľade zvonku) */
function napis(q, D, T, A, B, y, h, text) {
  if (!D) return; const a = T(...A), c = T(...B), w = Math.hypot(c[0] - a[0], c[1] - a[1]), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), D([text], { w: Math.round(128 * w / h), h: 128, bg: '#1f3f78', fg: '#ffffff' })); const d = [-(c[1] - a[1]) / w, (c[0] - a[0]) / w]; m.position.set((a[0] + c[0]) / 2 + d[0] * 0.25, y, (a[1] + c[1]) / 2 + d[1] * 0.25); m.rotation.y = Math.atan2(d[0], d[1]); q.G.add(m);
}

const AREALY = O.map((D) => {
  const ca = Math.cos(D.a), sa = Math.sin(D.a), T = (e, j) => { const x = e - D.c[0], z = j - D.c[1]; return [x * ca + z * sa, -x * sa + z * ca]; }, M = (a) => a.map((v) => v / 10), C = D.C.map(M), x0 = Math.min(...C.map((c) => c[0])), x1 = Math.max(...C.map((c) => c[1])), z0 = Math.min(...C.map((c) => c[2])), z1 = Math.max(...C.map((c) => c[3]));
  return { nazov: D.n, druh: 'letisko', p: D.p, os: [ca, sa], podlazia: 1, nm: D.nm, zem: 0, dosah: 400, dominanta: 4500, stred: [0, 0], obrys: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], casti: C, skryte: D.S.map(M), postav(n, textMat) { const q = novy(); D.K.forEach((k, i) => dom(q, k, i, D.a)); if (RUCNE[D.n]) RUCNE[D.n](q, T, textMat); return q; } };
});

// ---- Košice, Terminál 1: oblúk so stredom na strane parkoviska. Polomery a výšky strechy sú odčítané z lasera po 1 m, uhly z pôdorysu.
const LA = 48.6725, LO = 21.2415, SE = -393.94, SJ = -108.27, R0 = 92.48, G27 = 230.8, RAD = Math.PI / 180, STR = [-302, -46];
const ob = (r, a) => [SE + (R0 + r) * Math.cos(a * RAD) - STR[0], SJ + (R0 + r) * Math.sin(a * RAD) - STR[1]];
/** pás strechy: profil [[r, výška], …] ťahaný po oblúku od uhla a0 po a1 */
const pas = (b, prof, a0, a1, n, c) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, e = a0 + (a1 - a0) * (i + 1) / n; for (let k = 1; k < prof.length; k++) { const [r, y] = prof[k - 1], [s, w] = prof[k], A = ob(r, a), B = ob(s, a), C = ob(s, e), D = ob(r, e); b.quad([A[0], y, A[1]], [D[0], y, D[1]], [C[0], w, C[1]], [B[0], w, B[1]], c); } } };
/** zvislá oblúková stena; von = 1 pozerá od stredu (na plochu), -1 k parkovisku */
const obst = (b, r, a0, a1, n, y0, y1, c, von) => { for (let i = 0; i < n; i++) { let A = ob(r, a0 + (a1 - a0) * i / n), B = ob(r, a0 + (a1 - a0) * (i + 1) / n); if (von > 0) [A, B] = [B, A]; b.quad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], c); } };
/** čelo terminálu pri uhle a: stena pod profilom */
const celo = (b, prof, a, y0, c, s) => { for (let k = 1; k < prof.length; k++) { let p = prof[k - 1], q = prof[k]; if (s > 0) [p, q] = [q, p]; const A = ob(p[0], a), B = ob(q[0], a); b.quad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], q[1], B[1]], [A[0], p[1], A[1]], c); } };
const NIZ = [[4, 4.6], [6, 4.5], [8, 4.5], [10, 4.8], [12, 5.2]], PRESKL = [[12, 5.25], [14, 5.8], [16.2, 6.7]], KLEN = [[16.2, 6.7], [18, 7.45], [20, 8.25], [22, 8.95], [24, 9.35], [27, 9.5], [29, 9.4], [31, 9]], LET = [[32.4, 6.45], [35, 6.1], [37, 5.7], [39, 5], [41, 4.1], [42, 3.6]];
function terminal(nazov, textMat) {
  const q = novy(), { b, svetla } = q, PL = 0xb7a894, SV = 0xe2e3df, ST = 0xd5d8d6, a0 = 14.2, a1 = 57.3, m0 = 9.4, m1 = 59.3, l0 = 9.6, l1 = 56.5;
  // markíza nad chodníkom na tenkých stĺpoch, lamely na hrane
  pas(b, [[1.2, 5.25], [4.1, 4.75]], a0, a1, 24, PL); pas(b, [[4.1, 4.6], [1.2, 5.1]].reverse(), a0, a1, 24, PL); obst(b, 1.2, a0, a1, 24, 4.75, 5.35, SV, -1); obst(b, 1.35, a0, a1, 24, 4.75, 5.35, SV, 1);
  for (let a = a0 + 1; a < a1; a += 3.4) { const [x, z] = ob(1.9, a), [u, v] = ob(4.4, a); b.rod([x, -1, z], [x, 5, z], 0.13, RAM, 8); b.rod([x, 3.4, z], [u, 4.6, v], 0.07, RAM, 5); }
  pas(b, NIZ, a0, a1, 24, PL); pas(b, PRESKL, a0, a1, 24, 0x6f97a3); pas(b, KLEN, m0, m1, 28, PL); obst(b, 31, m0, m1, 28, 6.4, 9, SV, 1); pas(b, [[31, 6.5], [32.4, 6.45]], l0, m1 - 1, 28, SV); pas(b, LET, l0, l1, 28, 0xc4c6c2);
  for (const k of [0, 1, 2]) { const r = 12 + k * 2.1, y = [5.3, 5.9, 6.72][k]; for (let i = 0; i < 24; i++) { const A = ob(r, a0 + (a1 - a0) * i / 24), B = ob(r, a0 + (a1 - a0) * (i + 1) / 24); b.rod([A[0], y, A[1]], [B[0], y, B[1]], 0.07, RAM, 4); } } for (let a = a0; a <= a1; a += 1.8) { const A = ob(12, a), B = ob(16.2, a); b.rod([A[0], 5.3, A[1]], [B[0], 6.76, B[1]], 0.06, RAM, 4); }
  // solárne panely na južnej polovici klenby a na strane plochy (podľa leteckej snímky)
  const nad = (P, d) => P.map(([r, y]) => [r, y + d]); for (const P of [[[18.3, 7.6], [20, 8.25], [22, 8.95]], [[22.4, 9.05], [24, 9.35], [25.3, 9.42]], [[25.7, 9.44], [27, 9.5], [29, 9.4]]]) for (let a = 41.5; a < 57.6; a += 2.7) pas(b, nad(P, 0.1), a, a + 2.5, 1, FV); for (const P of [[[34.2, 6.2], [35, 6.1], [36.6, 5.78]], [[37, 5.7], [38.6, 5.16]]]) for (let a = 15; a < 54; a += 2.6) pas(b, nad(P, 0.1), a, a + 2.35, 1, FV);
  // steny: k parkovisku sklo pod markízou, k ploche sklo s priečkami, medzi nimi čelá
  obst(b, 4.1, a0, a1, 24, -3, 4.7, ST, -1); obst(b, 4.04, a0, a1, 24, 0.15, 4.35, SKLO, -1); obst(b, 42, l0, l1, 28, -3, 3.65, ST, 1); obst(b, 42.06, l0, l1, 28, 0.5, 3.1, SKLO, 1);
  for (let a = a0; a <= a1; a += 1.2) { const [x, z] = ob(3.98, a); b.rod([x, 0, z], [x, 4.45, z], 0.05, RAM, 4); } for (let a = l0; a <= l1; a += 0.9) { const [x, z] = ob(42.1, a); b.rod([x, 0.4, z], [x, 3.2, z], 0.05, RAM, 4); } for (const y of [2.5]) obst(b, 3.97, a0, a1, 24, y, y + 0.14, RAM, -1);
  const cel = [...PRESKL, ...KLEN.slice(1)]; celo(b, [[12, 5.2], ...cel.slice(1)], m0, -3, ST, 1); celo(b, [[12, 5.2], ...cel.slice(1)], m1, -3, ST, -1); celo(b, NIZ, a0, -3, ST, 1); celo(b, NIZ, a1, -3, ST, -1); celo(b, LET, l0, -3, ST, 1); celo(b, LET, l1, -3, ST, -1); pas(b, PRESKL, m0, a0, 3, PL); pas(b, PRESKL, a1, m1, 1, PL); obst(b, 12, m0, a0, 3, -3, 5.25, ST, -1); obst(b, 12, a1, m1, 1, -3, 5.25, ST, -1); obst(b, 32.4, l1, m1 - 1, 1, -3, 6.45, ST, 1); obst(b, 31, m1 - 1, m1, 1, -3, 9, ST, 1);
  for (const a of [m0, m1]) { const A = ob(18, a), B = ob(30, a); for (let i = 0; i < 6; i++) { const u = [A[0] + (B[0] - A[0]) * i / 6, A[1] + (B[1] - A[1]) * i / 6], v = [A[0] + (B[0] - A[0]) * (i + 0.86) / 6, A[1] + (B[1] - A[1]) * (i + 0.86) / 6]; for (const y of [1, 4.8]) stena(b, ...(a === m0 ? [v, u] : [u, v]))(0, Math.hypot(u[0] - v[0], u[1] - v[1]), y, y + 2.2, SKLO, 0.08); } }
  // stredný blok nad vstupnou halou so strechou sklonenou do stredu
  const P = [ob(16.4, 28), ob(33.4, 27.6), ob(33.4, 40), ob(16.4, 40.6)], Y = [10.2, 13.4, 13.1, 9.9], S = [[16.4, 34.3, 9.8], [33.4, 33.8, 12.3]].map(([r, a, y]) => { const [x, z] = ob(r, a); return [x, y, z]; }), V = (k, d = 0) => [P[k][0], Y[k] + d, P[k][1]];
  b.quad(V(0), S[0], S[1], V(1), PL); b.quad(S[0], V(3), V(2), S[1], PL); for (const [i, j] of [[1, 0], [3, 2]]) b.quad([P[i][0], 4, P[i][1]], [P[j][0], 4, P[j][1]], V(j), V(i), SV); b.quad([P[0][0], 4, P[0][1]], [P[3][0], 4, P[3][1]], V(3), V(0), SKLO2); b.quad([P[2][0], 4, P[2][1]], [P[1][0], 4, P[1][1]], V(1), V(2), SKLO2); for (const [i, j] of [[0, 3], [2, 1]]) { for (let k = 0; k <= 8; k++) { const x = P[i][0] + (P[j][0] - P[i][0]) * k / 8, z = P[i][1] + (P[j][1] - P[i][1]) * k / 8, y = Math.min(...Y.filter((_, n) => n === i || n === j)) - 0.1; b.rod([x, 5, z], [x, y, z], 0.07, RAM, 4); } } for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) b.rod(V(i, 0.05), V(j, 0.05), 0.14, SV, 5);
  // šesť výstupov na plochu
  for (const a of [22.7, 29.7, 36.1, 41, 45.6, 50.6]) { const [x, z] = ob(43.8, a), ry = -a * RAD; b.box(x, 0.4, z, 4.2, 6.4, 4.3, ST, ry); b.box(x, 3.65, z, 4.5, 0.2, 4.6, SI, ry); const [u, v] = ob(45.95, a); b.box(u, 1.25, v, 0.12, 2.3, 2, SKLO2, ry); svetla.push([u, 2.8, v, 0.6, 0.6]); }
  for (const a of [19, 30, 41, 52]) { const [x, z] = ob(3.7, a); b.box(x, 1.3, z, 0.5, 2.5, 3.2, SKLO2, -a * RAD); b.box(x, 2.65, z, 0.7, 0.2, 3.5, MOD, -a * RAD); const [u, v] = ob(3, a); svetla.push([u, 4.5, v, 1.6, 1.6]); }
  stoziar(q, [-292 - STR[0], -2.2 - STR[1]], 0, 24.1);
  if (textMat) { const a = 34.3, [x, z] = ob(1.05, a), m = new THREE.Mesh(new THREE.PlaneGeometry(15, 1.5), textMat(['LETISKO KOŠICE'], { w: 1280, h: 128, bg: '#1f3f78', fg: '#ffffff' })); m.position.set(x, 6.1, z); m.rotation.y = Math.atan2(-Math.cos(a * RAD), -Math.sin(a * RAD)); q.G.add(m); b.rod([...ob(1.2, a - 4)].flatMap((v, i) => i ? [5.3, v] : [v]), [...ob(1.2, a + 4)].flatMap((v, i) => i ? [5.3, v] : [v]), 0.06, SI, 4); }
  return q;
}
const DIEL = []; for (let a = 9.5; a < 59; a += 3.1) { const r = a < 14 ? [12, 32] : a > 55 ? [4, 32] : [4, 42], X = [ob(r[0], a), ob(r[1], a), ob(r[0], a + 3.1), ob(r[1], a + 3.1)]; for (let k = 0; k < 4; k++) { const t = [k / 4, (k + 1) / 4], Q = [0, 2].flatMap((n) => t.map((u) => [X[n][0] + (X[n + 1][0] - X[n][0]) * u, X[n][1] + (X[n + 1][1] - X[n][1]) * u])), x = Q.map((p) => p[0]).sort((c, d) => c - d), z = Q.map((p) => p[1]).sort((c, d) => c - d); DIEL.push([(x[0] + x[1]) / 2, (x[2] + x[3]) / 2, (z[0] + z[1]) / 2, (z[2] + z[3]) / 2]); } }
const TERMINAL = { nazov: 'Letisko Košice, terminál', druh: 'letisko', p: [Math.round((LO + STR[0] / KX.lzkz) * 1e7), Math.round((LA - STR[1] / 111250) * 1e7)], os: [1, 0], podlazia: 2, nm: G27, zem: 0, dosah: 400, dominanta: 5000, stred: [0, 0], obrys: [[-42, -42], [42, -42], [42, 46], [-42, 46]], casti: DIEL, skryte: [[2, 0], [8, -8], [-4, 10]], postav: terminal };

// ---- Bratislava, terminál A: veľká strecha s presahom nad chodníkom, pod ňou presklená hala. Profil strechy naprieč je odčítaný z lasera po 4,3 m, svetlíky z leteckej snímky.
const BL = { p: [171995181, 481694935], os: [0.6939, -0.7201], nm: 132.3 }, BP = [18.9, 18.2, 17.8, 17.7, 17.9, 18.5, 19.2, 20, 20.6, 20.9, 21, 20.7, 20.2, 19.8, 19.2, 18.7, 17.9, 17.1, 16.1], BX = (i) => -43 + 86 * i / 18;
function terminalBA(nazov, textMat) {
  const q = novy(), { b, svetla } = q, L2 = 85.5, n = 18, PL = 0xd9dcdb, SV = 0xe9eae7, x0 = -76, x1 = 79, z0 = -31, z1 = 41.5; // x pozdĺž budovy na severovýchod, z od parkoviska k ploche
  const yy = (z) => { const t = Math.max(0, Math.min(17.999, (z + 43) / 86 * 18)), i = Math.floor(t); return BP[i] + (BP[i + 1] - BP[i]) * (t - i); };
  for (let i = 0; i < n; i++) { const a = BX(i), c = BX(i + 1); b.quad([-L2, BP[i + 1], c], [L2, BP[i + 1], c], [L2, BP[i], a], [-L2, BP[i], a], PL); b.quad([-L2, BP[i] - 0.9, a], [L2, BP[i] - 0.9, a], [L2, BP[i + 1] - 0.9, c], [-L2, BP[i + 1] - 0.9, c], SV); for (const s of [-1, 1]) { const Q = [[s * L2, BP[i] - 0.9, a], [s * L2, BP[i + 1] - 0.9, c], [s * L2, BP[i + 1], c], [s * L2, BP[i], a]]; if (s > 0) Q.reverse(); b.quad(...Q, SV); } }
  b.quad([L2, BP[0] - 0.9, -43], [-L2, BP[0] - 0.9, -43], [-L2, BP[0], -43], [L2, BP[0], -43], SV); b.quad([-L2, BP[18] - 0.9, 43], [L2, BP[18] - 0.9, 43], [L2, BP[18], 43], [-L2, BP[18], 43], SV);
  for (const u of [-71, -52.5, -34, -15.5, 3, 21.5, 40, 58.5, 77]) for (let i = 6; i < 16; i++) { const a = BX(i), c = BX(i + 1); b.quad([u - 1, BP[i + 1] + 0.12, c], [u + 1, BP[i + 1] + 0.12, c], [u + 1, BP[i] + 0.12, a], [u - 1, BP[i] + 0.12, a], 0x5f8088); } // pásové svetlíky
  for (const u of [-44, 41]) for (let k = 0; k < 4; k++) b.box(u + k * 2.4, yy(-9) + 0.9, -8, 1.5, 1.8, 9, 0x9aa5a8);
  const S = [[x0, z0], [x0, z1], [x1, z1], [x1, z0]], W = [[S[0], S[3]], [S[3], S[2]], [S[2], S[1]], [S[1], S[0]]].map(([a, c]) => [c, a]); // steny sledujú spodok strechy
  for (const [A, B] of W) { const f = stena(b, A, B), cely = Math.abs(A[1] - B[1]) < 0.1, N = cely ? 1 : 12; for (let k = 0; k < N; k++) { const p = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], a = p(k / N), c = p((k + 1) / N), ya = yy(a[1]) - 0.85, yc = yy(c[1]) - 0.85; b.quad([a[0], -3, a[1]], [c[0], -3, c[1]], [c[0], yc, c[1]], [a[0], ya, a[1]], 0xd3d7d6); }
    const h = Math.min(yy(A[1]), yy(B[1])) - 1.6, m = Math.round(f.L / 3); f(0.4, f.L - 0.4, 0.2, h, SKLO, 0.07); for (let k = 0; k <= m; k++) { const t = 0.4 + (f.L - 0.8) * k / m; f(t - 0.08, t + 0.08, 0.2, h, RAM, 0.14); } for (const y of [4.6, 9.2, 13.6]) f(0.4, f.L - 0.4, y, y + 0.35, RAM, 0.13); }
  for (let u = -78; u <= 78.1; u += 13) { const y = yy(-38.5) - 0.9; b.rod([u, -1, -36], [u, y - 5, -36], 0.38, RAM, 12); for (const s of [-1, 1]) b.rod([u, y - 5, -36], [u + s * 4, y, -40], 0.2, RAM, 6); b.rod([u, y - 5, -36], [u, yy(-32) - 0.9, -32], 0.2, RAM, 6); } // stĺpy pod presahom
  for (const u of [-48, -16, 16, 48]) { b.box(u, 1.5, z0 - 1, 7, 3, 2.2, SKLO2); b.box(u, 3.1, z0 - 1.6, 8, 0.25, 4, SI); svetla.push([u, 2.95, z0 - 2.6, 3, 1]); } for (let u = -70; u <= 70; u += 20) svetla.push([u, 17, -36.5, 0.9, 0.9]);
  if (textMat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(46, 2.6), textMat(['LETISKO BRATISLAVA'], { w: 1920, h: 108, bg: '#e9eae7', fg: '#1f3f78', frame: false })); m.position.set(0, 15.1, z0 - 0.3); m.rotation.y = Math.PI; q.G.add(m); }
  return q;
}
const TERMINAL_BA = { nazov: 'Letisko Bratislava, terminál A', druh: 'letisko', ...BL, podlazia: 3, zem: 0, dosah: 400, dominanta: 7000, stred: [0, 0], obrys: [[-86, -43], [86, -43], [86, 43], [-86, 43]], casti: [[-76, 79, -31, 41.5]], skryte: [[-35, 5], [45, 5]], postav: terminalBA };

export const LETISKO_AREAL = [...AREALY, TERMINAL, TERMINAL_BA];
for (const m of LETISKO_AREAL) if (OKOLIA[m.nazov]) m.okolie = () => OKOLIA[m.nazov]; // parkoviská a zvodidlá pri letiskách
