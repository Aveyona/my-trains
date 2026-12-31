// Lietadlá na oblohe. Skutočné dopravné: polohy zo servera (includes/lietadla.php), všetci hráči ich kreslia s rovnakým oneskorením z tých istých
// snímok, preto ich v tej istej chvíli vidia na tom istom mieste. Malé športové: vypočítané zo spoločného času servera, vzlietajú a pristávajú
// na skutočných letiskách a heliportoch a nič sa o nich neposiela. Rovnako trojica vírnikov, ktorá krúži ponad celé Slovensko. V noci svietia polohové svetlá a blikajú majáky a záblesky.
import * as THREE from 'three';
import { nah, cislo, zRetazca } from './plan-aut.js';
import { POC } from './rocne.js';
import { LETISKA, HELIPORTY, BODY, VRCHY } from './lietadla-udaje.js';
import { LAK, tvar, farbySpol, druhTypu, rotor, napis, menovka, napisCessny } from './lietadla-modely.js';
import { polohaChmelko, polohaMilan } from './letisko-lety.js';

/** presný text zdroja skutočných polôh, musí byť všade, kde sa ukazujú */
export const ZDROJ = 'FlyItalyADSB, CC BY-SA 4.0, upravené';
export const ONESK = 100; // s: o toľko je obloha pozadu, aby každý hráč už mal snímku pred aj po kreslenej chvíli
const PYTAJ = 30, SLOT = 2700, RADY = 2, KROKOV = 96, STUPA = 0.085, KLESA = 0.06, STOPA = 9, MAXS = 40; // PYTAJ s; SLOT s na jeden let malého; RADY letov na letisko; STUPA a KLESA = najväčší sklon letu
const OSH = -1.856; /* smer státia pri hangári */ const RD = Math.PI / 180, med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const KM = 111.2e3, km = (a, b) => Math.hypot((a[0] - b[0]) * KM, (a[1] - b[1]) * KM * 0.661); // m, stačí na dĺžku trasy malého lietadla

// ---- malé lietadlá podľa plánu
let VR = null;
/** výška, nad ktorou v okolí nič nie je, m n. m. */
export function vrch(la, lo) {
  if (!VR) { const s = atob(VRCHY.d); VR = Uint8Array.from(s, (c) => c.charCodeAt(0)); }
  const { nx, ny } = VRCHY, x = med((lo - VRCHY.lo) / VRCHY.dlo, 0, nx - 1.001), y = med((la - VRCHY.la) / VRCHY.dla, 0, ny - 1.001), i = x | 0, j = y | 0, u = x - i, w = y - j, q = (a, b) => VR[b * nx + a] * 11;
  return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w;
}
/** výška slnka nad Slovenskom v stupňoch, čas v sekundách UTC */
export function slnko(t) { const d = (t / 86400) % 365.2422, dek = -23.44 * Math.cos((d + 10) / 365.2422 * 2 * Math.PI) * RD, H = ((t % 86400) / 3600 + 19.5 / 15 - 12) * 15 * RD, L = 48.7 * RD; return Math.asin(Math.sin(L) * Math.sin(dek) + Math.cos(L) * Math.cos(dek) * Math.cos(H)) / RD; }
/** uzavretá hladká krivka cez body */
function krivka(B) { const n = B.length, P = []; for (let q = 0; q <= KROKOV; q++) { const w = q / KROKOV * n, a = Math.min(n - 1, w | 0), f = w - a; P.push(hladko([-1, 0, 1, 2].map((o) => B[(a + o + n) % n]), f)); } return P; }
const hladko = (G, f) => [0, 1].map((x) => 0.5 * (2 * G[1][x] + (G[2][x] - G[0][x]) * f + (2 * G[0][x] - 5 * G[1][x] + 4 * G[2][x] - G[3][x]) * f * f + (3 * G[1][x] - G[0][x] - 3 * G[2][x] + G[3][x]) * f * f * f));
/** let číslo r z letiska i v okne k, alebo null; u každého hráča rovnaký */
export function letMaly(i, r, k) {
  const A = LETISKA[i], h = cislo(i, r, k, 4711), t0 = k * SLOT - nah(i, r, 11) * SLOT, E = slnko(t0 + 900), den = E > 1 ? 1 : 0;
  if (nah(h, 1) > (den ? (A[3] ? 0.9 : 0.5) : A[3] ? 0.3 : 0.05)) return null;
  const u = nah(h, 2), druh = den && E > 18 && u < 0.18 ? 'k' : u < 0.5 ? 'h' : u < 0.8 ? 'd' : 'u', v = { k: 27, h: 52, d: 58, u: 42 }[druh]; // m/s
  const blizko = (P, a, b, n) => { const Z = BODY.filter((q) => { const d = km(q, P); return d > a && d < b; }); return Z.length ? Z[Math.min(Z.length - 1, nah(h, n) * Z.length | 0)] : null; };
  const m = { k: 0.42, h: 1, d: 1, u: 0.75 }[druh], p1 = blizko(A, 6000 * m, 42000 * m, 3); if (!p1) return null; const p2 = blizko(p1, 6000 * m, 30000 * m, 4), odb = (P, n) => [P[0] + (nah(h, n) - 0.5) * 0.03, P[1] + (nah(h, n + 1) - 0.5) * 0.045];
  let B = [A, odb(p1, 5)]; if (p2 && km(A, p1) + km(p1, p2) + km(p2, A) < v * (SLOT - 500)) B.push(odb(p2, 7)); else { const s = nah(h, 9) < 0.5 ? 1 : -1; B.push([(A[0] + p1[0]) / 2 + s * (p1[1] - A[1]) * 0.2, (A[1] + p1[1]) / 2 - s * (p1[0] - A[0]) * 0.45]); } // späť inou stranou
  const P = krivka(B);
  const D = [0]; for (let q = 1; q <= KROKOV; q++) D.push(D[q - 1] + km(P[q], P[q - 1])); const dl = D[KROKOV], cas = dl / v; if (cas > SLOT - 120) return null;
  // nad najvyšším miestom okolia, stúpanie sa začne včas a k letisku sa klesá postupne
  const nad = 260 + nah(h, 10) * 420, Y = P.map((q) => vrch(q[0], q[1]) + nad); for (let q = 1; q <= KROKOV; q++) Y[q] = Math.max(Y[q], Y[q - 1] - KLESA * (D[q] - D[q - 1])); for (let q = KROKOV - 1; q >= 0; q--) Y[q] = Math.max(Y[q], Y[q + 1] - STUPA * (D[q + 1] - D[q]));
  for (let q = 0; q <= KROKOV; q++) Y[q] = Math.min(Y[q], A[2] + 3 + STUPA * D[q], A[2] + 3 + KLESA * (dl - D[q]));
  for (let q = 1; q < KROKOV; q++) { const o = Math.min(D[q], dl - D[q]); if (Y[q] < vrch(P[q][0], P[q][1]) - (o < 9000 ? 420 - o * 0.045 : 0)) return null; } // hrebeň hneď pri letisku by nepreletel, taký let sa nekoná
  return { id: 'm' + i + '-' + r + '-' + k, h, druh, v, od: t0 + nah(h, 12) * (SLOT - 60 - cas), cas, P, D, Y, dl, f: nah(h, 13) * 6 | 0 };
}
const STOJ = 100, ZVISLE = 12, VZLET = 25; // s vrtuľník stojí na heliporte pred letom a po ňom, s a m zvislého stúpania
/** let vrtuľníka z heliportu i: okruh nad okolím alebo cesta k inému heliportu a späť */
export function letVrt(i, r, k) {
  const A = HELIPORTY[i], h = cislo(i, r, k, 9203), t0 = k * SLOT - nah(i, r, 23) * SLOT, den = slnko(t0 + 900) > 0, vyh = A[3] === 2; if (nah(h, 1) > (vyh ? (den ? 0.95 : 0.25) : den ? 0.45 : 0.12) || (r && !vyh)) return null;
  const v = vyh ? 46 : 58, s0 = nah(h, 2) < 0.5 ? 1 : -1, blizko = (Z, a, b, n) => { const Q = Z.filter((q) => { const d = km(q, A); return d > a && d < b; }); return Q.length ? Q[nah(h, n) * Q.length | 0] : null; };
  const c = (!vyh && nah(h, 3) < 0.5 && blizko(HELIPORTY, 8000, 45000, 4)) || blizko(BODY, 4000, vyh ? 17000 : 36000, 5); if (!c) return null; const B = [A, [c[0] + (nah(h, 6) - 0.5) * 0.02, c[1] + (nah(h, 7) - 0.5) * 0.03], [(A[0] + c[0]) / 2 + s0 * (c[1] - A[1]) * 0.18, (A[1] + c[1]) / 2 - s0 * (c[0] - A[0]) * 0.4]];
  const P = krivka(B), D = [0]; for (let q = 1; q <= KROKOV; q++) D.push(D[q - 1] + km(P[q], P[q - 1])); const dl = D[KROKOV], let_ = dl / v + 30, cas = let_ + 2 * (STOJ + ZVISLE); if (cas > SLOT - 60) return null;
  const nad = 90 + nah(h, 10) * 160, Y = P.map((q) => vrch(q[0], q[1]) + nad), kl = 0.14; for (let q = 1; q <= KROKOV; q++) Y[q] = Math.max(Y[q], Y[q - 1] - kl * (D[q] - D[q - 1])); for (let q = KROKOV - 1; q >= 0; q--) Y[q] = Math.max(Y[q], Y[q + 1] - kl * (D[q + 1] - D[q])); for (let q = 0; q <= KROKOV; q++) Y[q] = Math.min(Y[q], A[2] + VZLET + 0.16 * Math.min(D[q], dl - D[q]));
  return { id: 'v' + i + '-' + r + '-' + k, h, druh: vyh || nah(h, 8) < 0.25 ? '1' : '2', vrt: 1, v, od: t0 + nah(h, 12) * (SLOT - 30 - cas), cas, P, D, Y, dl, f: nah(h, 13) * 6 | 0, z: A[2] };
}
/** poloha vrtuľníka; štvrtá hodnota = výška nad zemou pri heliporte, inak undefined */
function polohaVrt(L, t) {
  const x = t - L.od, T = L.cas; if (x < 0 || x > T) return null; const a = STOJ + ZVISLE, e = Math.min(x, T - x), z = L.P[0]; if (e <= a) { const y = VZLET * hl(STOJ, a, e); return [z[0], z[1], L.z + y, y]; }
  const c = x - a, C = T - 2 * a, s = c < 30 ? L.v * c * c / 60 : c > C - 30 ? L.dl - L.v * (C - c) ** 2 / 60 : L.v * (c - 15), q = bodTrasy(L, s), d = Math.min(s, L.dl - s); if (d < 700) q[3] = q[2] - L.z; return q;
}

const VG = 42, POLOM = 650; let TV = null; // m/s, polomer krúženia
/** trasa vírnikov na jeden deň: z mesta do mesta, nad každým niekoľko okruhov */
export function trasaVirnikov(den) {
  if (TV && TV.den === den) return TV; const ciel = [], ma = new Set(); let c = nah(den, 771) * BODY.length | 0, dl = 0; const P = [], D = [0], stred = []; let uh = nah(den, 772) * 6.283;
  const pridaj = (la, lo) => { const q = [la, lo]; if (P.length) { const d = km(q, P[P.length - 1]); if (d < 40) return; dl += d; D.push(dl); } P.push(q); };
  for (let i = 0; dl < VG * 86400 + 3000; i++) {
    const S = BODY[c], kx = POLOM / KM, ky = kx / 0.661, zm = nah(den, i, 1) < 0.5 ? 1 : -1, n = 2 + (nah(den, i, 2) * 3 | 0); ma.add(c); if (ma.size > 70) ma.delete(ma.values().next().value); ciel.push([c, dl / VG]);
    const Z = []; BODY.forEach((q, j) => { const d = km(q, S); if (j !== c && d > 12000 && d < 40000) Z.push(j); }); const N = Z.filter((j) => !ma.has(j)), V = N.length ? N : Z, d = V[nah(den, i, 3) * V.length | 0], E = BODY[d];
    const od = Math.atan2(E[1] - S[1], (E[0] - S[0]) / 0.661) - zm * Math.PI / 2, sp = zm * (((od - uh) * zm % 6.2832 + 6.2832) % 6.2832 + n * 6.2832), kr = Math.ceil(Math.abs(sp) * POLOM / 130); // krúži, kým nemieri na ďalšie mesto
    for (let q = 0; q <= kr; q++) { const a = uh + sp * q / kr; pridaj(S[0] + Math.cos(a) * kx, S[1] + Math.sin(a) * ky); }
    const a0 = uh + sp, za = nah(den, i + 1, 1) < 0.5 ? 1 : -1, sm = Math.atan2(E[1] - S[1], (E[0] - S[0]) / 0.661), a1 = sm - za * Math.PI / 2, A = [S[0] + Math.cos(a0) * kx, S[1] + Math.sin(a0) * ky], B = [E[0] + Math.cos(a1) * kx, E[1] + Math.sin(a1) * ky], kk = Math.ceil(km(A, B) / 400);
    for (let q = 1; q < kk; q++) { const f = q / kk, w = Math.sin(f * Math.PI) ** 2 * (nah(den, i, 5) - 0.5) * 0.12; pridaj(A[0] + (B[0] - A[0]) * f + (B[1] - A[1]) * w, A[1] + (B[1] - A[1]) * f - (B[0] - A[0]) * w * 2); } uh = a1; c = d;
  } void stred;
  const Y = P.map((q) => vrch(q[0], q[1]) + 130); for (let q = 1; q < Y.length; q++) Y[q] = Math.max(Y[q], Y[q - 1] - 0.05 * (D[q] - D[q - 1])); for (let q = Y.length - 2; q >= 0; q--) Y[q] = Math.max(Y[q], Y[q + 1] - 0.05 * (D[q + 1] - D[q])); return (TV = { den, P, D, Y, dl, ciel });
}
/** vírnik n = 0 vedúci, 1 a 2 letia za ním po bokoch */
export function polohaVirnika(n, t) {
  const den = Math.floor(t / 86400), L = trasaVirnikov(den), s = 200 + (t - den * 86400) * VG - (n ? 48 : 0), a = bodTrasy(L, s); if (!n) { a[2] += Math.sin(t * 0.21) * 3; return a; }
  const b = bodTrasy(L, s + 12), k = (n === 1 ? 1 : -1) * (34 + Math.sin(t * 0.17 + n) * 4), dx = (b[1] - a[1]) * 0.661, dy = b[0] - a[0], l = Math.hypot(dx, dy) || 1; return [a[0] + dx / l * k / KM, a[1] - dy / l * k / KM / 0.661, a[2] + 5 * n + Math.sin(t * 0.26 + n * 2) * 3];
}
/** letisko Lisková: Cessna Chmelko a občas vírnik, src/letisko-lety.js; smer = kam stojí otočené, kým sa nepohne */
const vidno = (t) => slnko(t) > 2, LISKOVA = [{ id: 'lch', h: 5011, druh: 'h', f: 1, lz: (t) => polohaChmelko(t, vidno), nap: 'Chmelko' }, { id: 'lmi', h: 5023, druh: 'g', f: 0, lz: (t) => polohaMilan(t, vidno) }], LIS = 16; // LIS = poradie v LETISKA, náhodné lety odtiaľ už nelietajú
const VIRNIKY = [0, 1, 2].map((n) => ({ id: 'g' + n, h: 1000 + n * 331, druh: 'g', g: n, f: n }));

/** poloha malého lietadla v čase t: [šírka, dĺžka, výška] alebo null; medzi bodmi hladko */
export function polohaMaleho(L, t) {
  if (L.lz) return L.lz(t); if (L.g !== undefined) return polohaVirnika(L.g, t); if (L.vrt) return polohaVrt(L, t); const s = (t - L.od) * L.v; return s < 0 || s > L.dl ? null : bodTrasy(L, s);
}
/** bod trasy vo vzdialenosti s od začiatku */
function bodTrasy(L, s) {
  const { D, P, Y } = L, K = P.length - 1; let a = 0, b = K; while (b - a > 1) { const c = (a + b) >> 1; if (D[c] <= s) a = c; else b = c; }
  const f = med((s - D[a]) / (D[b] - D[a] || 1), 0, 1), z = (i) => med(i, 0, K), kub = (X) => { const p0 = X(z(a - 1)), p1 = X(a), p2 = X(b), p3 = X(z(b + 1)); return p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))); };
  return [kub((i) => P[i][0]), kub((i) => P[i][1]), Math.max(Math.min(L.Y[0], Y[a], Y[b]), kub((i) => Y[i]))];
}

// ---- skutočné lietadlá zo snímok servera
export class Snimky {
  constructor() { this.M = new Map(); this.t = 0; }
  /** S = [[čas, [[id, let, typ, šírka, dĺžka, výška m, km/h, smer, stúpanie m/s, vek polohy s, registrácia], …]], …] */
  pridaj(S) {
    for (const [t, ac] of S) { if (t <= this.t) continue; this.t = t; for (const a of ac) {
      let o = this.M.get(a[0]); if (!o) { const d = druhTypu(a[2], a[5], a[6]); this.M.set(a[0], o = { id: a[0], let: a[1], typ: a[2], reg: a[10], d, h: zRetazca(a[0]) >>> 0, p: [] }); } if (a[1]) o.let = a[1];
      const T = t - (a[9] || 0), l = o.p[o.p.length - 1]; if (l && T - l.t < 4) continue; /* tá istá poloha druhý raz */ const w = (a[6] || 0) / 3.6; o.p.push({ t: T, la: a[3], lo: a[4], y: a[5], s: w * Math.cos(a[7] * RD) / KM, j: w * Math.sin(a[7] * RD) / (KM * Math.cos(a[3] * RD)), v: a[8] || 0, km: a[6], sm: a[7] });
    } }
    for (const [k, o] of this.M) { while (o.p.length > 12) o.p.shift(); if (o.p[o.p.length - 1].t < this.t - 420) this.M.delete(k); }
  }
  /** poloha v čase t; medzi snímkami hladká krivka podľa smeru a rýchlosti, mimo nich najviac dve minúty rovno */
  poloha(o, t) {
    const p = o.p, n = p.length, a = p[0], z = p[n - 1], rov = (q) => { const d = t - q.t; return [q.la + q.s * d, q.lo + q.j * d, Math.max(0, q.y + q.v * med(d, -60, 60))]; };
    if (t <= a.t) return a.t - t > 240 ? null : rov(a); if (t >= z.t) return t - z.t > 120 ? null : rov(z);
    let i = n - 2; while (i > 0 && p[i].t > t) i--; const A = p[i], B = p[i + 1], h = B.t - A.t; if (h > 200) return t - A.t < 60 ? rov(A) : B.t - t < 60 ? rov(B) : null;
    const f = (t - A.t) / h, f2 = f * f, f3 = f2 * f, k = (x, u, y, w) => (2 * f3 - 3 * f2 + 1) * x + (f3 - 2 * f2 + f) * h * u + (3 * f2 - 2 * f3) * y + (f3 - f2) * h * w; return [k(A.la, A.s, B.la, B.s), k(A.lo, A.j, B.lo, B.j), Math.max(0, k(A.y, A.v, B.y, B.v))];
  }
}

const RED = [1, 0.12, 0.07], ZEL = [0.1, 1, 0.3], BIE = [1, 0.97, 0.9], VRTULA = new THREE.MeshBasicMaterial({ color: 0x2a2d30, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }), KRUH = new THREE.CircleGeometry(1, 24); KRUH.userData.hned = 1;
const _v = new THREE.Vector3(), _w = new THREE.Vector3();
export class Lietadla {
  /** h = { scene, net, land, sky, cas() = spoločný čas servera v s, url } */
  constructor(h) {
    this.h = h; this.sn = new Snimky(); this.V = new Map(); this.L = new Map(); this.tV = 0; this.tP = 0; this.chyb = 0;
    const g = this.gS = new THREE.BufferGeometry(), N = this.nS = 30 * 9; this.aP = new THREE.BufferAttribute(new Float32Array(N * 3), 3); this.aC = new THREE.BufferAttribute(new Float32Array(N * 4), 4); this.aR = new THREE.BufferAttribute(new Float32Array(N), 1); for (const [k, a] of [['position', this.aP], ['farba', this.aC], ['polomer', this.aR]]) g.setAttribute(k, a.setUsage(THREE.DynamicDrawUsage)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); g.userData.hned = 1; g.setDrawRange(0, 0);
    this.S = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { vys: { value: 1000 } },
      vertexShader: 'attribute vec4 farba; attribute float polomer; uniform float vys; varying vec4 f; void main(){ f = farba; vec4 m = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * m; float p = projectionMatrix[1][1] * vys * 0.5; gl_PointSize = clamp(max(polomer * p / max(-m.z, 1.0), vys * 0.0062 * (0.6 + 0.8 * farba.a)), 2.0, 90.0); }',
      fragmentShader: 'varying vec4 f; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0, k = max(0.0, 1.0 - r); gl_FragColor = vec4(f.rgb * (k * k * 1.2 + smoothstep(0.45, 0.15, r)), f.a);\n#include <colorspace_fragment>\n}' })); this.S.frustumCulled = false; this.S.renderOrder = 3; h.scene.add(this.S);
    // stopy za lietadlami vo veľkej výške: jedny pásy pre všetky, na mobile nie sú
    const gt = this.gT = new THREE.BufferGeometry(), M = this.nT = 24, ix = []; this.tP3 = new THREE.BufferAttribute(new Float32Array(M * STOPA * 9), 3); this.tA = new THREE.BufferAttribute(new Float32Array(M * STOPA * 3), 1); for (let m = 0; m < M; m++) for (let i = 0; i + 1 < STOPA; i++) for (let s = 0; s < 2; s++) { const q = (m * STOPA + i) * 3 + s; ix.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } gt.setAttribute('position', this.tP3.setUsage(THREE.DynamicDrawUsage)); gt.setAttribute('sila', this.tA.setUsage(THREE.DynamicDrawUsage)); gt.setIndex(ix); gt.boundingSphere = g.boundingSphere; gt.userData.hned = 1; gt.setDrawRange(0, 0);
    this.T = new THREE.Mesh(gt, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { farba: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'attribute float sila; varying float s; void main(){ s = sila; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 farba; varying float s; void main(){ gl_FragColor = vec4(farba, s);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.T.frustumCulled = false; this.T.renderOrder = -900; h.scene.add(this.T);
  }
  async stiahni() {
    if (this.bezi || !this.h.url) return; this.bezi = 1; this.tS = Date.now();
    try { const r = await fetch(this.h.url + (this.h.url.includes('?') ? '&' : '?') + 'od=' + (this.sn.t || 0)); if (!r.ok) throw 0; const d = await r.json(); if (Array.isArray(d.s)) this.sn.pridaj(d.s); this.chyb = 0; } catch (e) { this.chyb = Math.min(4, this.chyb + 1); /* server je preťažený: pýtať sa redšie */ }
    this.bezi = 0;
  }
  /** Skutočné lietadlá pre mapu, bez 3D scény aj bez krok(dt): poloha je tá istá ako na oblohe (spoločný čas mínus ONESK), čo zdroj nemá, je null.
   *  [{ id, let, reg, typ, lat, lon, vyska m n. m., rychlost km/h, kurz °, stupa m/s, vrtulnik, z, kam, cas = kedy prišla poloha v ms, zem }]; údaje si pri volaní samo obnovuje, po výpadku zdroja do 4 minút nevráti nič */
  skutocne() {
    if (Date.now() - (this.tS || 0) > PYTAJ * 1000 * 2 ** this.chyb) this.stiahni(); const t = this.h.cas(), tr = t - ONESK, L = []; if (!this.cerstve()) return L;
    for (const o of this.sn.M.values()) { const q = this.sn.poloha(o, tr); if (!q) continue; let a = o.p[0]; for (const p of o.p) if (Math.abs(p.t - tr) < Math.abs(a.t - tr)) a = p; L.push({ id: o.id, let: o.let || null, reg: o.reg || null, typ: o.typ || null, lat: q[0], lon: q[1], vyska: Math.round(q[2]), vrtulnik: /^v/.test(o.d || ''), rychlost: a.km, kurz: a.sm, stupa: a.v, z: null, kam: null, cas: Math.round(a.t * 1000), zem: false }); }
    return L;
  }
  cerstve() { return !!this.sn.t && this.h.cas() - this.sn.t < 240; }
  /** ide zdroj skutočných lietadiel? a text, ktorý musí byť pri nich uvedený */
  stav() { return { ok: this.cerstve(), zdroj: ZDROJ }; }
  /** miesto v scéne */
  kde(q, o) { const { raw } = this.h.net; return o.set((q[1] - raw.lon) * raw.kx, q[2] - POC.uAlt.value, -(q[0] - raw.lat) * raw.ky); }
  /** ktoré lietadlá sú nablízku; raz za sekundu */
  vyber(cam, t) {
    const mob = POC.uLesk.value < 0.5, R = mob ? 14000 : 45000, Rm = mob ? 6000 : 14000, tr = t - ONESK, Z = [], c = cam.position, ma = new Set();
    for (const o of this.sn.M.values()) { if (!o.d || o.d === 'mk') continue; const q = this.sn.poloha(o, tr); if (!q || q[2] < 20) continue; this.kde(q, _v); const d = Math.hypot(_v.x - c.x, _v.z - c.z); if (d < R) Z.push([d, 'r' + o.id, o.d, o, 0]); }
    { // okná letov: každé letisko má RADY radov, let trvá najviac jedno okno
      const { raw } = this.h.net, la = raw.lat - c.z / raw.ky, lo = raw.lon + c.x / raw.kx; for (let i = 0; i < LETISKA.length; i++) { if (i === LIS || km(LETISKA[i], [la, lo]) > 95000) continue; for (let r = 0; r < RADY; r++) { const k = Math.floor((t + nah(i, r, 11) * SLOT) / SLOT), id = i + ',' + r; let L = this.L.get(id); if (!L || L.k !== k) this.L.set(id, L = { k, l: letMaly(i, r, k) }); if (!L.l) continue; const q = polohaMaleho(L.l, t); if (!q) continue; this.kde(q, _v); const d = Math.hypot(_v.x - c.x, _v.z - c.z); if (d < Rm) Z.push([d, L.l.id, 'm' + L.l.druh, L.l, 1]); } }
      for (let i = 0; i < HELIPORTY.length; i++) { if (km(HELIPORTY[i], [la, lo]) > 70000) continue; for (let r = 0; r < (HELIPORTY[i][3] === 2 ? 3 : 1); r++) { const k = Math.floor((t + nah(i, r, 23) * SLOT) / SLOT), id = 'v' + i + ',' + r; let L = this.L.get(id); if (!L || L.k !== k) this.L.set(id, L = { k, l: letVrt(i, r, k) }); if (!L.l) continue; const q = polohaMaleho(L.l, t); if (!q) continue; this.kde(q, _v); const d = Math.hypot(_v.x - c.x, _v.z - c.z); if (d < Rm) Z.push([d, L.l.id, 'v' + L.l.druh, L.l, 1]); } }
      for (const o of VIRNIKY) { this.kde(polohaVirnika(o.g, t), _v); const d = Math.hypot(_v.x - c.x, _v.z - c.z); if (d < Rm) Z.push([d, o.id, 'mg', o, 1]); }
      if (km(LETISKA[LIS], [la, lo]) < Rm + 9000) for (const o of LISKOVA) { const q = o.lz(t); if (!q) continue; this.kde(q, _v); const d = Math.hypot(_v.x - c.x, _v.z - c.z); if (d < Rm) Z.push([d, o.id, 'm' + o.druh, o, 1]); }
    }
    Z.sort((a, b) => a[0] - b[0]); let nr = 0, nm = 0, nv = 0; for (const [, id, d, o, maly] of Z) { if (o.g !== undefined || o.lz ? 0 : o.vrt ? ++nv > (mob ? 1 : 5) : maly ? ++nm > (mob ? 2 : 8) : ++nr > (mob ? 3 : 20)) continue; ma.add(id); if (this.V.has(id)) continue; this.pripoj(id, d, o, maly); }
    for (const [id, q] of this.V) if (!ma.has(id)) { this.h.scene.remove(q.G); if (q.me) this.h.scene.remove(q.me); this.V.delete(id); }
  }
  let_(i, r, k) { return letMaly(i, r, k); }
  vrt_(i, r, k) { return letVrt(i, r, k); }
  /** nové lietadlo v scéne: d = druh modelu, o = let */
  pripoj(id, d, o, maly) { const tv = tvar(d, d.length === 2 ? (maly ? o.f : o.h % 6) : farbySpol(o.let, o.h)), G = new THREE.Mesh(tv.g, LAK); G.rotation.order = 'YXZ'; G.castShadow = false; for (const [x, y, z, r] of tv.vrt) { const m = new THREE.Mesh(KRUH, VRTULA); m.position.set(x, y, z); m.scale.setScalar(r); G.add(m); } let ro = null, za = null, me = null; if (tv.rot) { ro = rotor(tv.rot); G.add(ro); } if (tv.zad) { za = rotor([tv.zad[0], tv.zad[1], tv.zad[2], tv.zad[3], 2]); za.rotation.order = 'ZXY'; za.rotation.z = Math.PI / 2; G.add(za); } if (o.nap) { G.add(napisCessny()); me = menovka(o.nap); this.h.scene.add(me); } if (d === 'mg' && maly) { G.add(napis()); if (!o.g) { me = menovka(); this.h.scene.add(me); } } this.h.scene.add(G); this.V.set(id, { o, G, ro, za, me, ot: tv.rot ? tv.rot[5] : 0, heli: d[0] === 'v', sp: o.lz && d === 'mh' ? 1.44 : tv.spodok, sv: tv.sv, maly, h: o.h >>> 0, vel: !d.startsWith('m'), dl: tv.dl }); }
  bod(q, t) { return q.maly ? polohaMaleho(q.o, t) : this.sn.poloha(q.o, t); }
  svetlo(x, y, z, f, a, r) { const n = this.n; if (n >= this.nS || a < 0.01) return; this.aP.setXYZ(n, x, y, z); this.aC.setXYZW(n, f[0], f[1], f[2], Math.min(1, a)); this.aR.setX(n, r); this.n++; }
  krok(dt, cam, vys) {
    const { sky, land, scene } = this.h; if (!this.h.net.raw) return; const t = this.h.cas(); if (!document.hidden && (this.tP -= dt) <= 0) { this.tP = 1; if (Date.now() - (this.tS || 0) > PYTAJ * 1000 * 2 ** this.chyb) this.stiahni(); } if ((this.tV -= dt) <= 0) { this.tV = 1; this.vyber(cam, t); }
    const mob = POC.uLesk.value < 0.5, c = cam.position, noc = sky.night || 0, vis = sky.vis || 40000, zak = 1 - hl(0.5, 0.82, sky.sivo || 0), tr = t - ONESK; this.n = 0; let nt = 0; this.S.material.uniforms.vys.value = vys || 1000;
    for (const q of this.V.values()) {
      const T = q.maly ? t : tr, a = this.bod(q, T), b = this.bod(q, T + 0.5) || this.bod(q, T - 0.5), G = q.G; if (!a || !b) { G.visible = false; continue; } const vp = this.bod(q, T + 0.5) ? 1 : -1;
      this.kde(a, G.position); this.kde(b, _w).sub(G.position).multiplyScalar(vp); const p = G.position, l = Math.hypot(_w.x, _w.z), d = p.distanceTo(c); if (q.ot && l <= 0.5) { /* visí alebo stojí */ q.yaw = q.yaw ?? (q.h % 628) / 100; const m = 1 - Math.min(1, dt * 1.2); G.rotation.set(G.rotation.x * m, q.yaw, G.rotation.z * m); q.nk = 0; } else if (l <= 0.01 && q.o.lz && q.yaw === undefined) { for (let k = 2; k < 400; k += 4) { const e = this.bod(q, T - k); if (!e) break; this.kde(e, _v); if (Math.hypot(_v.x - p.x, _v.z - p.z) > 0.6) { q.yaw = Math.atan2(_v.x - p.x, _v.z - p.z); break; } } G.rotation.set(0, q.yaw ?? OSH, 0); } else if (l > 0.01) { const y = Math.atan2(-_w.x, -_w.z); if (q.yaw !== undefined && dt > 0) { const z = Math.atan2(Math.sin(y - q.yaw), Math.cos(y - q.yaw)) / Math.max(dt, 0.001), nk = med(Math.atan(z * l * 2 / 9.81), -0.6, 0.6); q.nk = (q.nk || 0) + (nk - (q.nk || 0)) * Math.min(1, dt * 1.2); } q.yaw = y; G.rotation.set(Math.atan2(_w.y, l) + (q.heli ? -0.09 * Math.min(1, l / 25) : q.vel ? 0.035 : 0.01), y, q.nk || 0); }
      if (d < 5000) { const z = land.y(p.x, p.z, null); const sp = q.sp || 1.6; if (z !== null && a[3] !== undefined) { const k = hl(60, 700, a[3] * 6); p.y = (z + sp + a[3]) * (1 - k) + p.y * k; } /* pri heliporte podľa terénu hry */ if (z !== null && p.y < z + sp) p.y = z + sp; } // údaj o výške má odchýlku, do zeme sa nezaborí
      const mrak = a[2] > 2600 ? zak : 1, hm = Math.exp(-((1.73 * d / vis) ** 2)) * mrak; G.visible = mrak > 0.35; for (const m of G.children) m.visible = d < (m === q.ro ? 3500 : 1600); if (q.ro && d < 3500) { const u = q.o.lz && l <= 0.01 ? 0.6 : (t % 1000) * q.ot; q.ro.rotation.y = u; if (q.za) q.za.rotation.y = u * 1.7; } if (q.me) { q.me.visible = d < (q.o.lz ? 1200 : 3500) && d > (q.o.lz ? 25 : 0) && G.visible; q.me.position.copy(p); q.me.position.y += 4 + d * 0.022; q.me.scale.set(d * 0.13, d * 0.0244, 1); } if (hm < 0.02) continue;
      G.updateMatrixWorld(); const s = q.sv, f = (q.h % 997) / 997, sv = (x, y, z, F, A, r) => { _v.set(x, y, z).applyMatrix4(G.matrixWorld); this.svetlo(_v.x, _v.y, _v.z, F, A * hm, r); }, [kx, ky, kz] = s.kon, fz = (t / 1.25 + f) % 1, zab = fz < 0.05 || (fz > 0.11 && fz < 0.16) ? 1 : 0, maj = (t / 1.05 + f * 3) % 1 < 0.12 ? 1 : 0, w = q.vel ? 1 : 0.5;
      const n = Math.max(noc, 0.06), z = noc > 0.15 ? noc : 0; if (z) { sv(-kx, ky, kz, RED, z * 0.9, w * 0.8); sv(kx, ky, kz, ZEL, z * 0.9, w * 0.8); sv(...s.chv, BIE, z * 0.5, w * 0.7); }
      if (zab) { sv(-kx, ky, kz, BIE, 0.35 + n, w * 2.6); sv(kx, ky, kz, BIE, 0.35 + n, w * 2.6); } if (maj) { sv(...s.vrch, RED, 0.2 + n, w * 2); if (q.vel) sv(...s.dol, RED, 0.2 + n, w * 2); }
      const vid = q.vel ? a[2] < 3200 : noc > 0.3; if (vid) { _v.set(0, 0, -1).applyQuaternion(G.quaternion); const k = (_v.x * (c.x - p.x) + _v.y * (c.y - p.y) + _v.z * (c.z - p.z)) / Math.max(1, d); if (k > 0.3) sv(0, s.pred[1], s.pred[2], BIE, (k - 0.3) * 1.4 * (0.45 + 0.55 * n), w * 5 * k); }
      if (!mob && q.vel && a[2] > 7600 && nt < this.nT && nah(q.h, 5) < 0.8) { // stopa: poloha lietadla v predošlých sekundách, preto ju tiež majú všetci rovnakú
        const dlz = 35 + nah(q.h, 6) * 110, den = 1 - 0.93 * noc; for (let i = 0; i < STOPA; i++) {
          const k = i / (STOPA - 1), Q = this.bod(q, tr - 0.25 - k * k * dlz) || a, j = (nt * STOPA + i) * 3; this.kde(Q, _v); const W = 7 + 55 * k, D = _v.distanceTo(c), ux = -_w.z / (l || 1), uz = _w.x / (l || 1), A = 0.62 * (i ? 1 - k : 0.25) ** 0.8 * den * zak * Math.exp(-((1.73 * D / vis) ** 2));
          for (let e = -1; e < 2; e++) { this.tP3.setXYZ(j + e + 1, _v.x + ux * W * e, _v.y, _v.z + uz * W * e); this.tA.setX(j + e + 1, e ? 0 : A); }
        } nt++;
      }
    }
    this.S.visible = this.n > 0; this.gS.setDrawRange(0, this.n); if (this.n) this.aP.needsUpdate = this.aC.needsUpdate = this.aR.needsUpdate = true;
    this.T.visible = nt > 0; this.gT.setDrawRange(0, nt * (STOPA - 1) * 12); if (nt) { this.tP3.needsUpdate = this.tA.needsUpdate = true; this.T.material.uniforms.farba.value.copy(sky.sun.color).lerp(scene.fog.color, 0.35).multiplyScalar(1.05); }
  }
}
