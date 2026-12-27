// Kostoly, kaplnky a synagógy do 2,5 km od tratí podľa skutočnosti (assets/kostoly.json, vytvára tools/kostoly.py).
// Pôdorys je z OpenStreetMap, výšky lodí a silueta veží z leteckého laserového skenovania, farby striech z leteckých snímok, sloh a farby stien podľa údajov o kostole a fotografií.
// Súradnice modelu: x = os lode, z = naprieč, y = 0 na teréne; celý model sa natočí o uhol osi.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Plochy, nasviet } from './plochy.js';
import { MEADOW, rng, hash2 } from './nature.js';
import { zasnez } from './rocne.js';
import { textura } from './modely/stanice/spolocne.js';
import { ZVONY } from './zvony.js';

/** zvýšiť pri zmene údajov */ const VER = 2;
const SKLO = 0x1e2a33, RAM = 0xf3efe6, KAMEN = 0xb9b2a4, DVERE = 0x4a2f1f, ZLATA = 0xc9a24a, TMAVA = 0x2a2624, B8 = Math.SQRT2 - 1;
const STENY = [0xf1ece0, 0xf6f4ee, 0xeedfb4, 0xe9d6a6, 0xe6c98f, 0xdcc7a4, 0xe3dccd, 0xc9bfae, 0xb09c84, 0xa8604a, 0x6b4a32, 0xdfe4e2, 0xe8c9b0];
const STRECHY = [0x9a4a35, 0xb0563c, 0x7c3f30, 0x5d3a2c, 0x54504c, 0x3f4144, 0x6e7072, 0x9b9c9a, 0xc4c5c2, 0x7fa593, 0x5f8d7c, 0x4d6a5c, 0x8a3040, 0x4f6472, 0x7d6a55, 0xa2927c];
let MAT = null, VSETKO = null;
function materialy() {
  if (MAT) return MAT;
  const st = textura(512, 512, (g, w) => { const r = rng(137); g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * w, s = 24 + r() * 80, c = r() < 0.5 ? '255,255,250' : '120,106,88'; for (const [a, b] of [[0, 0], [w, 0], [-w, 0], [0, w], [0, -w]]) { const q = g.createRadialGradient(x + a, y + b, 1, x + a, y + b, s); q.addColorStop(0, `rgba(${c},.05)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x + a - s, y + b - s, 2 * s, 2 * s); } } });
  const si = textura(256, 256, (g, w) => { const r = rng(141); g.fillStyle = '#8b8b8b'; g.fillRect(0, 0, w, w); for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const v = 198 + r() * 57 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i * 16 + (j % 2 ? 8 : 0), j * 16 + 1, 15, 14); } });
  const m = (map, k, sv, ro) => { const q = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: ro }); zasnez(q, 'kostol-' + k, 0.92, MEADOW); return sv ? nasviet(q, sv) : q; };
  return (MAT = { stena: m(st, 'stena', 0.42, 0.94), stenaTma: m(st, 'stena-tma', 0, 0.94), strecha: m(si, 'strecha', 0.07, 0.8) });
}
const vn = (P, x, z) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
/** časť obrysu P v polrovine a·x + b·z ≤ c */
const orez = (P, a, b, c) => { const o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = a * p[0] + b * p[1] - c, v = a * q[0] + b * q[1] - c; if (u <= 0) o.push(p); if ((u < 0 && v > 0) || (u > 0 && v < 0)) { const t = u / (u - v); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };

/** model kostola; q = záznam z údajov, vráti skupinu (y = 0 na teréne) a miesta veží so zvonmi */
export function postavKostol(q) {
  const [lo, la, , uhol, sl, fs, fr, fh, casti, veze] = q, h0 = hash2(lo & 0xffff, la & 0xffff), sloh = sl & 7, kriz = sl >> 3, S = new Plochy(9), R = new Plochy(3.2), b = new Builder(), drevo = sloh === 4;
  const stena = drevo ? 0x6b4a32 : fs ? (fs > 255 ? fs - 256 : STENY[(fs - 1) % STENY.length]) : STENY[[0, 1, 2, 3, 0, 5, 6, 1, 4, 0, 2, 12, 0, 3, 1, 6][h0 & 15]], strecha = fr ? fr - 1 : STRECHY[[0, 1, 2, 0, 3, 4, 6, 0][h0 >> 4 & 7]], helma = fh ? fh - 1 : fr && (h0 >> 8) % 3 ? strecha : STRECHY[[4, 9, 5, 10, 6, 2, 11, 4][h0 >> 8 & 7]], RA = drevo ? 0x8a6a4a : new THREE.Color(stena).getHSL({}).l > 0.86 ? 0xd8cfbd : RAM;
  const D = (v) => v / 10, C = casti.map(([e, k, m, hl, ...p]) => { const P = []; for (let i = 0; i < p.length; i += 2) P.push([D(p[i]), D(p[i + 1])]); const H = P.map((a, i) => { const c = P[(i + 1) % P.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return { a, c, l, n: [(c[1] - a[1]) / l, -(c[0] - a[0]) / l], stit: m >> i & 1 }; }); const o = { P, H, e: D(e), k: k / 100, hl }; o.y = (x, z) => { let d = 1e9; for (const s of H) if (!s.stit) d = Math.min(d, Math.max(-1, (s.a[0] - x) * s.n[0] + (s.a[1] - z) * s.n[1])); return o.e + o.k * (d > 1e8 ? 0 : d); }; return o; });
  const T = veze.map(([x, z, w, za, top, t, lu, pf]) => ({ x: D(x), z: D(z), w: D(w), za: D(za), top: D(top), t, lu: lu && lu.map(D), pf: pf.map(D) }));
  const vMure = (x, y, z, ja) => C.some((c) => c !== ja && vn(c.P, x, z) && c.y(x, z) > y) || T.some((t) => t !== ja && t.w > 2.6 && Math.abs(t.x - x) < t.w / 2 && Math.abs(t.z - z) < t.w / 2);
  /** otvor v stene so stredom x, z, spodkom y a normálou n; druh 0 rovný, 1 polkruhový, 2 lomený oblúk, 3 kruh */
  const otvor = (x, y, z, n, w, h, d, col, ram, od = 0.05) => {
    const t = [-n[1], n[0]], tvar = (r, o) => { const B = [], W = w / 2 + r; if (d === 3) for (let i = 0; i < 16; i++) B.push([Math.cos(i * Math.PI / 8) * W, W + Math.sin(i * Math.PI / 8) * W - r]); else { B.push([-W, -r], [W, -r]); const y1 = d ? h - w / 2 * (d === 2 ? 1.5 : 1) : h + r; if (!d) B.push([W, y1], [-W, y1]); else if (d === 1) for (let i = 0; i <= 8; i++) B.push([Math.cos(i * Math.PI / 8) * W, y1 + Math.sin(i * Math.PI / 8) * W]); else for (const [u, v] of [[1, 0], [0.9, 0.62], [0.55, 1.2], [0, 1.68], [-0.55, 1.2], [-0.9, 0.62], [-1, 0]]) B.push([u * W, y1 + v * W]); } return B.map(([u, v]) => [x + t[0] * u + n[0] * o, y + v, z + t[1] * u + n[1] * o]); };
    const plocha = (B, c) => { for (let i = 1; i < B.length - 1; i++) S.tri(B[0], B[i], B[i + 1], [n[0], 0, n[1]], c); }; if (ram) plocha(tvar(ram, od), RA); plocha(tvar(0, od + 0.04), col);
  };
  const hodiny = (x, y, z, n, r) => { const k = (rr, o, c) => { const t = [-n[1], n[0]], B = []; for (let i = 0; i < 20; i++) B.push([x + t[0] * Math.cos(i * Math.PI / 10) * rr + n[0] * o, y + Math.sin(i * Math.PI / 10) * rr, z + t[1] * Math.cos(i * Math.PI / 10) * rr + n[1] * o]); for (let i = 1; i < 19; i++) S.tri(B[0], B[i], B[i + 1], [n[0], 0, n[1]], c); }; k(r, 0.06, 0x3a352e); k(r * 0.88, 0.09, 0xf4f1e6); const t = [-n[1], n[0]]; for (const [a, l] of [[0.9, 0.52], [2.3, 0.74]]) b.rod([x + n[0] * 0.12, y, z + n[1] * 0.12], [x + n[0] * 0.12 + t[0] * Math.cos(a) * r * l, y + Math.sin(a) * r * l, z + n[1] * 0.12 + t[1] * Math.cos(a) * r * l], 0.045, 0x1c1a18, 4); };
  const krizik = (x, y, z, v, naprieč) => { if (kriz === 2) { b.rod([x, y, z], [x, y + v * 0.8, z], 0.05, ZLATA, 5); return; } const g = kriz ? ZLATA : h0 & 512 ? ZLATA : 0x3a3a3a, r = Math.max(0.045, v * 0.032), u = v * 0.27, A = (s) => (naprieč ? [x, 0, z + s] : [x + s, 0, z]), pr = (yy, d, sk = 0) => { const p = A(-d), c = A(d); b.rod([p[0], yy + sk, p[2]], [c[0], yy - sk, c[2]], r, g, 4); }; b.rod([x, y, z], [x, y + v, z], r, g, 5); if (kriz === 3) { b.box(x, y + v, z, 0.5, 0.35, 0.06, g, naprieč ? Math.PI / 2 : 0); return; } pr(y + v * 0.68, u); if (kriz === 1) { pr(y + v * 0.86, u * 0.55); pr(y + v * 0.36, u * 0.6, v * 0.06); } };
  for (const c of C) for (const s of c.H) s.spoj = s.stit && vMure((s.a[0] + s.c[0]) / 2 + s.n[0] * 0.5, c.e - 0.6, (s.a[1] + s.c[1]) / 2 + s.n[1] * 0.5, c); // štít, na ktorý nadväzuje ďalšia časť
  const dolu = -4.5;
  // lode, kňazisko a prístavby: steny až po strechu, strecha má sklon od každej vonkajšej hrany dovnútra
  for (const c of C) {
    for (const s of c.H) {
      const N = [s.n[0], 0, s.n[1]], m = s.stit ? Math.max(2, Math.ceil(s.l / 1.2)) & ~1 || 2 : 1, F = (t) => [s.a[0] + (s.c[0] - s.a[0]) * t, s.a[1] + (s.c[1] - s.a[1]) * t], V = (p) => Math.max(c.e, c.y(p[0] - s.n[0] * 0.01, p[1] - s.n[1] * 0.01));
      for (let i = 0; i < m; i++) { const p = F(i / m), r = F((i + 1) / m); S.quad([p[0], dolu, p[1]], [r[0], dolu, r[1]], [r[0], s.stit ? V(r) : c.e, r[1]], [p[0], s.stit ? V(p) : c.e, p[1]], N, stena); }
      const st = F(0.5); if (!s.stit && s.l > 1 && !vMure(st[0] + s.n[0] * 0.4, c.e - 0.4, st[1] + s.n[1] * 0.4, c)) { const an = Math.atan2(-(s.c[1] - s.a[1]), s.c[0] - s.a[0]); b.box(st[0] + s.n[0] * 0.12, c.e - 0.18, st[1] + s.n[1] * 0.12, s.l + 0.24, 0.36, 0.3, drevo ? 0x4d3626 : RA, an); if (!drevo) b.box(st[0] + s.n[0] * 0.05, -1.75, st[1] + s.n[1] * 0.05, s.l + 0.16, 4.9, 0.14, KAMEN, an); }
      // okná: vysoké v lodi, malé v prístavbách
      const vel = c.hl && c.e > 3.8, w = vel ? Math.min(1.7, Math.max(0.75, c.e * 0.13)) : 0.7, h = vel ? Math.min(6.5, c.e * (sloh === 1 ? 0.52 : sloh === 2 ? 0.3 : 0.42)) : 0.95, y = vel ? c.e * 0.36 : 1.3, kr = vel ? Math.max(3.2, w * 3) : 3, n = s.stit ? 0 : Math.floor((s.l - 1) / kr) || (s.l > w + 1.2 ? 1 : 0); if (c.e < 2.4) continue;
      for (let i = 0; i < n; i++) { const p = F((i + 0.5) / n), X = p[0] + s.n[0] * 0.5, Z = p[1] + s.n[1] * 0.5, dr = sloh === 3 || sloh === 4 ? 0 : sloh === 1 ? 2 : 1; if (vMure(X, y + h * 0.7, Z, c)) continue; const y0 = vMure(X, y, Z, c) ? y + h * 0.45 : y, hh = y0 > y ? h * 0.55 : h; otvor(p[0], y0, p[1], s.n, w, hh, dr, SKLO, 0.16); if (vel) { b.box(p[0] + s.n[0] * 0.12, y0 + hh * 0.46, p[1] + s.n[1] * 0.12, w, 0.07, 0.05, 0x5b5750, Math.atan2(-(s.c[1] - s.a[1]), s.c[0] - s.a[0])); b.box(p[0] + s.n[0] * 0.12, y0 + hh * 0.4, p[1] + s.n[1] * 0.12, 0.07, hh * 0.8, 0.05, 0x5b5750, Math.atan2(-(s.c[1] - s.a[1]), s.c[0] - s.a[0])); } }
      if (s.stit && c.hl && s.l > 4 && !vMure(st[0] + s.n[0] * 0.5, c.e * 0.8, st[1] + s.n[1] * 0.5, c)) otvor(st[0], c.e * 0.86, st[1], s.n, Math.min(2, s.l * 0.14), 0, 3, SKLO, 0.18);
    }
    if (!c.k) { R.kryt(c.P, () => c.e + 0.05, [0, 1, 0], strecha); continue; }
    const o = 0.38, Z = c.H.filter((s) => !s.stit), kde = (s) => s.a[0] * s.n[0] + s.a[1] * s.n[1]; let O = c.P.map((p, i) => { const A = c.H[(i + c.H.length - 1) % c.H.length], B = c.H[i], oa = A.spoj ? 0.02 : A.stit ? 0.12 : o, ob = B.spoj ? 0.02 : B.stit ? 0.12 : o, det = A.n[0] * B.n[1] - A.n[1] * B.n[0]; if (Math.abs(det) < 0.15) return [p[0] + A.n[0] * oa, p[1] + A.n[1] * oa]; const u = kde(A) + oa, v = kde(B) + ob; return [(u * B.n[1] - v * A.n[1]) / det, (A.n[0] * v - B.n[0] * u) / det]; });
    const y = (x, z) => { let d = 1e9; for (const s of Z) d = Math.min(d, kde(s) - x * s.n[0] - z * s.n[1]); return c.e + c.k * d + 0.06; };
    for (const s of Z) { let P = O; for (const t of Z) if (t !== s) { P = orez(P, t.n[0] - s.n[0], t.n[1] - s.n[1], kde(t) - kde(s)); if (P.length < 3) break; } if (P.length > 2) { const Y = (x, z) => c.e + 0.06 + c.k * (kde(s) - x * s.n[0] - z * s.n[1]); R.kryt(P, Y, [s.n[0], 1, s.n[1]], strecha); } }
    O.forEach((p, i) => { const r = O[(i + 1) % O.length], s = c.H[i], m = s.stit ? 2 : 1; if (!s.spoj && (c.hl || !s.stit)) for (let k = 0; k < m; k++) { const f = (t) => [p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t], a = f(k / m), d = f((k + 1) / m), ya = y(...a), yd = y(...d); if (vMure((a[0] + d[0]) / 2 + s.n[0] * 0.1, (ya + yd) / 2 - 0.2, (a[1] + d[1]) / 2 + s.n[1] * 0.1, c) || (s.stit && vMure((a[0] + d[0]) / 2 - s.n[0] * 0.3, (ya + yd) / 2 - 0.2, (a[1] + d[1]) / 2 - s.n[1] * 0.3, c))) continue; for (const e of [1, -1]) S.quad([a[0], ya - 0.24, a[1]], [d[0], yd - 0.24, d[1]], [d[0], yd, d[1]], [a[0], ya, a[1]], [s.n[0] * e, 0, s.n[1] * e], s.stit ? RA : 0x5b4a3e); } });
  }
  const L = C.filter((c) => c.hl), X0 = Math.min(...L.flatMap((c) => c.P.map((p) => p[0])), 1e9), X1 = Math.max(...L.flatMap((c) => c.P.map((p) => p[0])), -1e9), hr = Math.max(0, ...L.map((c) => { const m = c.P.reduce((a, p) => [a[0] + p[0] / c.P.length, a[1] + p[1] / c.P.length], [0, 0]); return c.y(...m); })), hv = T.filter((t) => t.w > 2.6).sort((a, c) => c.top - a.top)[0], celo = hv && X1 > X0 ? (hv.x < (X0 + X1) / 2 ? -1 : 1) : Math.cos(uhol / 10 * Math.PI / 180) > 0 ? -1 : 1;
  /** vchod v čele: na veži, ak stojí pred loďou, inak v stene lode */
  { const d = [celo, 0], vp = hv && !vMure(hv.x + celo * (hv.w / 2 + 0.6), 1.5, hv.z, hv) && Math.abs(hv.x - (X0 + X1) / 2) > (X1 - X0) * 0.25, mz = (() => { const c = L.length && L.reduce((a, p) => (Math.max(...p.P.map((r) => r[0] * celo)) > Math.max(...a.P.map((r) => r[0] * celo)) ? p : a)); if (!c) return 0; const m = Math.max(...c.P.map((r) => r[0] * celo)), z = c.P.filter((r) => r[0] * celo > m - 0.6).map((r) => r[1]); return (Math.min(...z) + Math.max(...z)) / 2; })(), px = vp ? hv.x + celo * hv.w / 2 : celo > 0 ? X1 : X0, pz = vp ? hv.z : mz; if (px < 1e8 && px > -1e8) { const w = Math.min(2, vp ? hv.w * 0.42 : 1.9), h = Math.min(3.6, w * 1.75); otvor(px, 0.1, pz, d, w, h, sloh === 1 ? 2 : sloh > 2 ? 0 : 1, DVERE, 0.26); b.box(px + celo * 0.7, -0.3, pz, 1.6, 0.8, w + 1.8, KAMEN); } }
  // veže
  for (const t of T) {
    const W = t.w / 2, x = t.x, z = t.z, mala = t.w < 2.6, dn = mala ? Math.min(t.za - 1.2, Math.max(hr - 1.6, 1)) : dolu, SM = [[1, 0], [0, 1], [-1, 0], [0, -1]], ste = mala && t.za - dn < 4.5 ? (h0 & 1024 && !drevo ? helma : drevo ? 0x5b4130 : stena) : stena;
    for (const n of SM) { const p = [-n[1], n[0]]; S.quad([x + n[0] * W - p[0] * W, dn, z + n[1] * W - p[1] * W], [x + n[0] * W + p[0] * W, dn, z + n[1] * W + p[1] * W], [x + n[0] * W + p[0] * W, t.za, z + n[1] * W + p[1] * W], [x + n[0] * W - p[0] * W, t.za, z + n[1] * W - p[1] * W], [n[0], 0, n[1]], ste);
      if (!mala && !drevo) for (const e of [-1, 1]) b.box(x + n[0] * W + p[0] * e * (W - 0.28), (t.za + 0.3) / 2, z + n[1] * W + p[1] * e * (W - 0.28), n[0] ? 0.14 : 0.56, t.za - 0.3, n[0] ? 0.56 : 0.14, RA); }
    const rim = (y, o, v) => b.box(x, y, z, t.w + o, v, t.w + o, drevo ? 0x4d3626 : RA); rim(t.za - 0.12, mala ? 0.3 : 0.8, mala ? 0.18 : 0.34); if (!mala) { rim(t.za - 0.42, 0.4, 0.26); if (!drevo) b.box(x, -1.7, z, t.w + 0.2, 5, t.w + 0.2, KAMEN); }
    const dr = sloh === 1 ? 2 : sloh > 2 ? 0 : 1, w = Math.max(0.35, t.w * (mala ? 0.42 : 0.24)), h = mala ? Math.min(1.2, (t.za - dn) * 0.5) : Math.min(w * 2.3, (t.za - Math.min(hr, t.za - 3)) * 0.6), yo = t.za - h - (mala ? 0.35 : 1), vol = t.za - hr;
    for (const n of SM) { const X = x + n[0] * W, Z = z + n[1] * W; if (vMure(X + n[0] * 0.4, yo + h * 0.5, Z + n[1] * 0.4, t)) continue; otvor(X, yo, Z, n, w, h, dr, TMAVA, mala ? 0 : 0.16); if (!mala) for (let k = 1; k < 5; k++) b.box(X + n[0] * 0.12, yo + h * 0.17 * k, Z + n[1] * 0.12, n[0] ? 0.05 : w * 0.94, 0.08, n[0] ? w * 0.94 : 0.05, 0x5e4b3b);
      const r = Math.min(1.15, t.w * 0.17), hy = yo - r - 0.7; if (!mala && t.w > 3.4 && vol > 5 && (h0 >> 11) % 4 && kriz !== 2 && !vMure(X + n[0] * 0.4, hy - r, Z + n[1] * 0.4, t)) hodiny(X, hy, Z, n, r); const y2 = Math.min(hr * 0.62, t.za * 0.45); if (!mala && t.za > 11 && !vMure(X + n[0] * 0.4, y2, Z + n[1] * 0.4, t)) otvor(X, y2, Z, n, w * 0.62, w * 1.3, dr, SKLO, 0.12); }
    if (!mala && t.za > 14 && vol > 4) rim(Math.max(hr * 0.9, yo - (vol > 7 ? 3.4 : 1.1)), 0.32, 0.24);
    // helma: prstence podľa nameranej siluety, pri barokových lucerna a malá cibuľa; g = obrys 4 alebo 8 strán
    const kruh = (r, y, osem) => (osem ? [[1, B8], [B8, 1], [-B8, 1], [-1, B8], [-1, -B8], [-B8, -1], [B8, -1], [1, -B8]] : [[1, 1], [1, 1], [-1, 1], [-1, 1], [-1, -1], [-1, -1], [1, -1], [1, -1]]).map(([u, v]) => [x + u * r, y, z + v * r]);
    const plast = (Q, P, col) => { for (let i = 0; i + 1 < Q.length; i++) for (let k = 0; k < 8; k++) { const j = (k + 1) % 8, A = Q[i], B = Q[i + 1], n = [A[k][0] + A[j][0] - 2 * x, 0, A[k][2] + A[j][2] - 2 * z], l = Math.hypot(n[0], n[2]) || 1, ra = Math.hypot(A[k][0] - x, A[k][2] - z), rb = Math.hypot(B[k][0] - x, B[k][2] - z), dy = B[k][1] - A[k][1] || 1e-3; P.quad(A[k], A[j], B[j], B[k], [n[0] / l, (ra - rb) / Math.abs(dy) * Math.sign(dy) * 0.9, n[2] / l], col); } };
    const pred = mala ? 0.18 : 0.42, ohyb = [kruh(W + pred, t.za + 0.02, false)], hh = t.top - t.za; let vrch = t.top;
    if (t.t === 0 || t.t === 3) { plast([ohyb[0], kruh(0.05, t.top, false)], R, helma); }
    else if (t.t === 4) { const y1 = t.za + W * 0.55; plast([ohyb[0], kruh(Math.min(W * 0.92, W * (1 - (y1 - t.za) / hh) + 0.25), y1, true), kruh(0.06, t.top, true)], R, helma); }
    else {
      const Q = [ohyb[0]]; let pr = W + pred, ly = t.za; const kon = t.lu ? t.lu[0] : t.top - Math.min(1.6, hh * 0.18); for (let i = 0; i < t.pf.length; i += 2) { const y = t.pf[i], r = Math.min(pr, t.pf[i + 1] / 2 + 0.05); if (y > kon - 0.4 || y < ly + 0.35) continue; Q.push(kruh(Math.max(0.12, r), y, y > t.za + hh * 0.08)); pr = r; ly = y; }
      if (Q.length < 2 && kon - t.za > 1.4) { const r1 = t.lu ? t.lu[2] / 2 + 0.15 : 0.5; for (const [f, g] of [[0.25, 0.8], [0.55, 0.62], [0.8, 0.22]]) Q.push(kruh(r1 + (W - r1) * g, t.za + (kon - t.za) * f, true)); }
      if (t.lu) { const [y0, y1, wl] = t.lu, r = Math.max(0.5, Math.min(pr, wl / 2 - 0.12)); Q.push(kruh(r + 0.14, y0, true)); plast(Q, R, helma); const y9 = Math.max(y1, y0 + 1.2), ls = drevo ? 0x6b4a32 : (h0 >> 13) % 3 ? RA : helma; plast([kruh(r, y0 - 0.1, true), kruh(r, y9, true)], S, ls); for (const n of SM) otvor(x + n[0] * r, y0 + (y9 - y0) * 0.16, z + n[1] * r, n, Math.min(0.9, r * 0.72), (y9 - y0) * 0.72, 1, TMAVA, 0);
        const zv = Math.max(1.4, t.top - y9), cv = Math.min(zv * 0.62, r * 2.1); plast([kruh(r + 0.26, y9 - 0.05, true), kruh(r + 0.2, y9 + cv * 0.1, true), kruh(r * 0.62, y9 + cv * 0.24, true), kruh(r * 0.92, y9 + cv * 0.46, true), kruh(r * 0.8, y9 + cv * 0.66, true), kruh(r * 0.3, y9 + cv * 0.88, true), kruh(0.12, y9 + cv * 1.05, true), kruh(0.06, y9 + zv, true)], R, helma); vrch = y9 + zv; }
      else { Q.push(kruh(0.14, kon, true), kruh(0.05, t.top, true)); plast(Q, R, helma); }
    }
    const kh = Math.min(2.6, Math.max(0.9, t.w * 0.34)); b.geo(new THREE.SphereGeometry(kh * 0.13, 8, 6), ZLATA, new THREE.Matrix4().setPosition(x, vrch + kh * 0.05, z)); krizik(x, vrch, z, kh, Math.abs(celo) === 1);
  }
  if (!T.length && L.length && kriz !== 2) { const c = L.reduce((a, p) => (Math.max(...p.P.map((r) => r[0] * celo)) > Math.max(...a.P.map((r) => r[0] * celo)) ? p : a)), m = Math.max(...c.P.map((r) => r[0] * celo)) * celo - celo * 0.5, z = c.P.reduce((a, p) => a + p[1] / c.P.length, 0); krizik(m, c.y(m, z) - 0.1, z, 1.7, true); }
  // drobnosti idú do steny, aby mal kostol len dve siete
  const g = S.build(), d = b.build(), n = d.attributes.position.count, sp = (k, s) => { const A = g.attributes[k].array, B = d.attributes[k] ? d.attributes[k].array : new Float32Array(n * s).fill(0.013), o = new Float32Array(A.length + B.length); o.set(A); o.set(B, A.length); return new THREE.Float32BufferAttribute(o, s); }, gs = new THREE.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) gs.setAttribute(k, sp(k, s)); g.dispose(); d.dispose();
  const M = materialy(), G = new THREE.Group(), sv = T.some((t) => t.top > 15); for (const [e, m] of [[gs, sv ? M.stena : M.stenaTma], [R.build(), M.strecha]]) { if (!e.attributes.position.count) continue; const o = new THREE.Mesh(e, m); o.castShadow = o.receiveShadow = true; G.add(o); }
  G.rotation.y = -uhol / 10 * Math.PI / 180; G.userData.veze = T.filter((t) => t.za > 6).slice(0, 1).map((t) => [t.x, t.z]); return G;
}

export class Kostoly {
  constructor(scene, world) { this.G = new THREE.Group(); this.G.name = 'kostoly'; this.world = world; this.L = []; this.cas = 9; scene.add(this.G); }
  /** nový začiatok súradníc; base = priečinok assets/ */
  zaciatok(raw, base) {
    this.uprac(); this.L = []; this.ok = false; const T = this.raw = raw;
    (VSETKO || (VSETKO = fetch(base + 'kostoly.json?v=' + VER).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((d) => d.v))).then((V) => { if (this.raw !== T) return; this.L = V.map((q) => {
      const x = (q[0] / 1e6 - raw.lon) * raw.kx, z = (raw.lat - q[1] / 1e6) * raw.ky, a = q[3] / 10 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), O = q[8].map((p) => { const o = []; for (let i = 4; i < p.length; i += 2) o.push([x + (p[i] * c - p[i + 1] * s) / 10, z + (p[i] * s + p[i + 1] * c) / 10]); return o; }), r = Math.max(...O.flat().map((p) => Math.hypot(p[0] - x, p[1] - z))), v = Math.max(9, ...q[9].map((t) => t[4] / 10)); return { q, x, z, y: q[2] / 10 - raw.h0, O, r, R: Math.max(700, Math.min(4200, v * 105)), S: O.reduce((a, P) => a + Math.abs(P.reduce((v, p, i) => { const c = P[(i + 1) % P.length]; return v + p[0] * c[1] - c[0] * p[1]; }, 0)) / 2, 0), hl: Math.max(3, ...q[8].map((p) => p[0] / 10 + 2)), ax: x, az: z, g: null };
    }).filter((k) => !this.world.oblasti.some((o) => vn(o, k.x, k.z))); this.ok = true; }).catch(() => { VSETKO = null; if (this.raw === T) this.ok = true; });
  }
  /** kostol, ktorý stojí na mieste domu z mapy, alebo null */
  naDome(x, z) { for (const k of this.L) if (Math.abs(k.x - x) < k.r + 1 && Math.abs(k.z - z) < k.r + 1 && (Math.hypot(k.x - x, k.z - z) < 2.5 || k.O.some((o) => vn(o, x, z)))) { const d = Math.hypot(k.x - x, k.z - z); if (k.dm === undefined || d <= k.dm) { k.dm = d; k.ax = x; k.az = z; } const a = this.world.land.at(k.x, k.z); k.yy = a ? a[0] : k.y; return k; } return null; }
  zrus(k) { if (!k.g) return; this.G.remove(k.g); k.g.traverse((o) => o.geometry && o.geometry.dispose()); k.g = null; }
  uprac() { for (const k of this.L) this.zrus(k); }
  update(cam, land, dt) {
    if ((this.cas += dt) < 0.25 || !this.L.length) return; this.cas = 0; const pl = land.full ? 1 : 0.55; let naj = null, m = 1e9;
    for (const k of this.L) { const d = Math.hypot(k.x - cam.x, k.z - cam.z); if (d > k.R * pl * (k.g ? 1.06 : 1)) { if (k.g) this.zrus(k); continue; } if (land.up && land.up.skr('dom', k.ax, k.az)) { this.zrus(k); continue; } if (!k.g) { if (d < m) { m = d; naj = k; } continue; } const a = land.at(k.x, k.z), y = a ? a[0] : k.y; if (Math.abs(k.g.position.y - y) > 0.02) k.g.position.y = y; }
    if (!naj || this.world.oblasti.some((o) => vn(o, naj.x, naj.z))) { if (naj) naj.R = 0; return; } // miesto, kde už stojí vlastný model
    const k = naj, a = land.at(k.x, k.z), g = k.g = postavKostol(k.q); g.position.set(k.x, a ? a[0] : k.y, k.z); g.updateMatrixWorld(); this.G.add(g); const c = Math.cos(-g.rotation.y), s = Math.sin(-g.rotation.y); for (const [x, z] of g.userData.veze) { const X = k.x + x * c - z * s, Z = k.z + x * s + z * c; ZVONY.set(Math.round(X / 8) + ':' + Math.round(Z / 8), [X, Z]); }
  }
}
