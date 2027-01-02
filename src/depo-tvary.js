// Tvary vlastného depa hráča: jedna spoločná sieť na celé depo, tabuľa s názvom, pletivo a miesta lámp. Súradnice sú na pozemku (x pozdĺž trate, z k trati), výšky skutočné.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';
import { DRUHY, os, vHaleDepa, TOC_X, TOC_R, prijazd } from './depo-pravidla.js';
import { postav as postavTocnu } from './modely/stavby/tocne.js';
import { TVARY, vlajkaTvar } from './pozemok-tvary.js';
import { poVetre } from './dym.js';
import { plagat } from './billboard.js';

const PLECH = 0x9aa5a8, PLECH2 = 0x8a9598, STRECHA = 0x5a3a34, BET = 0xaaa79d, VRATA = 0x2f5d8a, OKNO = 0x35464f, OMIETKA = 0xd9d2bf, KOV = 0x4c5358, HRDZA = 0x6b5446, STRK = 0x837d73;
/** sedlová strecha s presahom p pozdĺž osi x */
const sedlo = (b, l, w, y, v, p, col) => { const X = l / 2 + p, W = w / 2 + p, d = v * p / (w / 2), t = 0.16; for (const s of [1, -1]) { const A = [[-X, y - d, s * W], [X, y - d, s * W], [X, y + v, 0], [-X, y + v, 0]], H = A.map(([x, a, z]) => [x, a + t, z]), q = (B, ...r) => (s > 0 ? b.quad(...r.map((i) => B[i]), col) : b.quad(...r.map((i) => B[i]).reverse(), col)); q(H, 0, 1, 2, 3); q(A, 3, 2, 1, 0); q([A[0], A[1], H[1], H[0]], 0, 1, 2, 3); for (const e of [0, 1]) { const o = e ? [A[1], A[2], H[2], H[1]] : [A[3], A[0], H[0], H[3]]; q(o, 0, 1, 2, 3); } } };
const stity = (b, l, w, y, v, col) => { for (const s of [1, -1]) { const x = s * l / 2, P = [[x, y, w / 2 * s], [x, y, -w / 2 * s], [x, y + v, 0]]; b.tri(...P, col); } };
/** plechová stena s rebrami na dlhých stranách */
const rebra = (b, l, w, h, y0, n) => { for (const s of [1, -1]) for (let i = 0; i <= n; i++) b.box(-l / 2 + i * l / n, y0 + h / 2, s * (w / 2 + 0.03), 0.14, h, 0.08, PLECH2); };
const TVAR = {
  hala(b) {
    const { l, w } = DRUHY.hala, h = 6.4; b.box(0, -0.7, 0, l + 0.3, 1.6, w + 0.3, BET).box(0, 0.1 + h / 2, 0, l, h, w, PLECH); rebra(b, l, w, h, 0.1, 13); sedlo(b, l, w, h + 0.1, 1.7, 0.4, STRECHA); stity(b, l, w, h + 0.1, 1.7, PLECH);
    for (const s of [1, -1]) { b.box(0, 4.7, s * (w / 2 + 0.05), l - 3, 1.1, 0.08, OKNO); for (let i = -5; i <= 5; i++) b.box(i * 2.1, 4.7, s * (w / 2 + 0.1), 0.08, 1.1, 0.05, 0xd5d8d6); b.box(s * (l / 2 + 0.05), 2.75, 0, 0.1, 5.3, 5.2, 0xc9ccc8).box(s * (l / 2 + 0.1), 2.7, 1.25, 0.1, 5, 2.35, VRATA).box(s * (l / 2 + 0.1), 2.7, -1.25, 0.1, 5, 2.35, VRATA); for (const z of [1.25, -1.25]) b.box(s * (l / 2 + 0.16), 3.9, z, 0.04, 0.8, 1.5, OKNO); b.box(s * (l / 2 + 0.3), 5.75, 0, 0.5, 0.12, 5.6, KOV); }
    b.box(-6, 1.15, w / 2 + 0.08, 1, 2.1, 0.08, VRATA).box(6, h + 1.9, 0, 0.8, 1.2, 0.8, KOV).box(-6, h + 1.9, 0, 0.8, 1.2, 0.8, KOV);
  },
  /** hala na prípojke: 0 je temeno koľajnice, dnu sa dá vojsť od -x, koľajnice sú zapustené v podlahe */
  halaO(b) {
    const { l, w } = DRUHY.hala, X = l / 2, W = w / 2, h = 6.6; b.box(0, -0.83, 0, l + 0.3, 1.6, w + 0.3, BET); for (const s of [1, -1]) b.box(0, h / 2, s * (W - 0.12), l, h, 0.24, PLECH); rebra(b, l, w, h, 0, 13); sedlo(b, l, w, h, 1.7, 0.4, STRECHA); stity(b, l, w, h, 1.7, PLECH); stity(b, l - 0.1, w, h, 1.7, PLECH2);
    for (const x of [-X + 0.12, X - 0.12]) for (const s of [1, -1]) b.box(x, h / 2, s * (W + 2.3) / 2, 0.24, h, W - 2.3, PLECH); b.box(-X + 0.12, 6.1, 0, 0.24, 1, 4.6, PLECH).box(X - 0.12, h / 2, 0, 0.24, h, 4.6, PLECH).box(-X - 0.3, 5.85, 0, 0.5, 0.12, 5.6, KOV);
    for (const s of [1, -1]) { b.box(0, 4.7, s * (W + 0.05), l - 3, 1.1, 0.08, OKNO).box(0, 4.7, s * (W - 0.27), l - 3, 1.1, 0.06, OKNO); for (let i = -5; i <= 5; i++) b.box(i * 2.1, 4.7, s * (W + 0.1), 0.08, 1.1, 0.05, 0xd5d8d6); b.box(-X - 0.1, 2.75, s * 3.5, 0.1, 5.4, 2.35, VRATA).box(-X - 0.16, 3.9, s * 3.5, 0.04, 0.8, 1.5, OKNO).box(X + 0.1, 2.7, s * 1.25, 0.1, 5, 2.35, VRATA); } // vráta od trate sú odsunuté nabok
    for (let i = 0; i < 4; i++) b.box(-9 + i * 6, 6.35, 0, 0.18, 0.18, w - 0.4, KOV).box(-9 + i * 6, 6.2, 0, 1.4, 0.1, 0.3, 0xf4f1e2); b.box(7, 0.5, W - 0.9, 3, 1, 0.8, 0x6b7f93).box(-4, 1, -W + 0.6, 1.6, 2, 0.5, 0x8a5a3a); b.box(-6, 1.15, W + 0.08, 1, 2.1, 0.08, VRATA).box(6, h + 1.8, 0, 0.8, 1.2, 0.8, KOV).box(-6, h + 1.8, 0, 0.8, 1.2, 0.8, KOV);
  },
  sklad(b) {
    const { l, w } = DRUHY.sklad, h = 4.6, c = 0x7f8f7c; b.box(0, -0.6, 0, l + 0.2, 1.6, w + 0.2, BET).box(0, 0.2 + h / 2, 0, l, h, w, c); for (const s of [1, -1]) for (let i = 0; i <= 14; i++) b.box(-l / 2 + i, 0.2 + h / 2, s * (w / 2 + 0.03), 0.12, h, 0.07, 0x73826f); sedlo(b, l, w, h + 0.2, 1, 0.3, 0x5f666a); stity(b, l, w, h + 0.2, 1, c);
    b.box(-2.6, 1.95, w / 2 + 0.09, 3.6, 3.5, 0.08, 0xc8b04a); for (let y = 0.5; y < 3.6; y += 0.45) b.box(-2.6, y, w / 2 + 0.14, 3.5, 0.05, 0.03, 0x9c8836); b.box(-2.6, -0.05, w / 2 + 0.9, 4.2, 0.5, 1.7, BET).box(3.6, 1.25, w / 2 + 0.09, 1, 2.1, 0.08, KOV).box(3.6, 3.4, w / 2 + 0.08, 2.4, 0.8, 0.06, OKNO); for (const [x, z] of [[5.6, 0.7], [5.6, 1.9]]) for (let k = 0; k < 3; k++) b.box(x, 0.15 + k * 0.4, w / 2 + z, 1.1, 0.34, 0.8, [0x9a7748, 0x6b7f93, 0x8a5a3a][k]);
  },
  kanc(b) {
    const { l, w } = DRUHY.kanc, h = 6.3; b.box(0, -0.6, 0, l + 0.16, 1.7, w + 0.16, 0x8b8579).box(0, 0.2 + h / 2, 0, l, h, w, OMIETKA).box(0, h + 0.35, 0, l + 0.5, 0.35, w + 0.5, 0x6b6f70).box(0, 3.35, 0, l + 0.06, 0.18, w + 0.06, 0xb9ab8c);
    for (const s of [1, -1]) for (const y of [1.95, 4.95]) for (const x of [-4.4, -1.6, 1.6, 4.4]) { if (s > 0 && y < 3 && x === 1.6) continue; b.box(x, y, s * (w / 2 + 0.02), 1.7, 1.5, 0.08, 0xf1efe8).box(x, y, s * (w / 2 + 0.05), 1.5, 1.3, 0.06, OKNO).box(x, y, s * (w / 2 + 0.07), 0.06, 1.3, 0.06, 0xf1efe8); }
    for (const s of [1, -1]) for (const y of [1.95, 4.95]) b.box(s * (l / 2 + 0.02), y, 0, 0.08, 1.5, 1.7, 0xf1efe8).box(s * (l / 2 + 0.05), y, 0, 0.06, 1.3, 1.5, OKNO);
    b.box(1.6, 1.3, w / 2 + 0.06, 1.2, 2.2, 0.08, 0x5a3b28).box(1.6, 2.75, w / 2 + 0.7, 2.2, 0.12, 1.5, KOV).box(1.6, 0, w / 2 + 0.6, 1.8, 0.35, 1.3, BET).box(-3.5, h + 0.9, -1, 0.7, 0.9, 0.7, 0x9a5a48);
  },
  /** železobetónový bunker: hrubé steny so skosenými rohmi, strecha s presahom, strieľne k trati, pancierové dvere vzadu, po bokoch zemný násyp s trávou */
  bunker(b) {
    const { l, w } = DRUHY.bunker, B1 = 0x8f8d84, B2 = 0x7f7d75, B3 = 0x6f6d66, TMA = 0x16181a, ZEM = 0x5c6b3a, ZEM2 = 0x6a5b42, h = 3.1, X = 4.6, Z = 3.6, S = 1.4;
    const osem = (x, z, s) => [[-x + s, z], [x - s, z], [x, z - s], [x, -z + s], [x - s, -z], [-x + s, -z], [-x, -z + s], [-x, z - s]], hranol = (P, y0, y1, col, vrch) => { P.forEach((p, i) => { const q = P[(i + 1) % 8]; b.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], i % 2 ? B2 : col); }); for (let i = 1; i < 7; i++) { b.tri([P[0][0], y1, P[0][1]], [P[i][0], y1, P[i][1]], [P[i + 1][0], y1, P[i + 1][1]], vrch); b.tri([P[0][0], y0, P[0][1]], [P[i + 1][0], y0, P[i + 1][1]], [P[i][0], y0, P[i][1]], B3); } };
    hranol(osem(X, Z, S), -1.4, h, B1, B1); hranol(osem(X + 0.35, Z + 0.35, S), h, h + 0.95, 0x99978d, 0x86847a); for (const y of [0.75, 1.5, 2.25]) for (const s of [1, -1]) b.box(0, y, s * (Z + 0.005), 2 * (X - S), 0.035, 0.02, B2); // stopy po debnení
    for (const x of [-1.75, 1.75]) b.box(x, 1.75, Z + 0.03, 2.3, 0.95, 0.12, B2).box(x, 1.75, Z + 0.07, 1.9, 0.62, 0.1, B3).box(x, 1.75, Z + 0.1, 1.35, 0.26, 0.08, TMA); // strieľne k trati
    for (const s of [1, -1]) b.box(s * (X - S / 2 + 0.03), 1.9, Z - S / 2 + 0.03, 1.25, 0.7, 0.12, B2, s * Math.PI / 4).box(s * (X - S / 2 + 0.08), 1.9, Z - S / 2 + 0.08, 0.85, 0.24, 0.1, TMA, s * Math.PI / 4);
    b.box(1.2, 1.15, -Z - 0.03, 1.7, 2.5, 0.14, B2).box(1.2, 1.05, -Z - 0.1, 1.15, 2.05, 0.1, 0x4d5a4a); for (const y of [0.45, 1.65]) b.box(0.72, y, -Z - 0.17, 0.3, 0.12, 0.06, KOV); b.rod([1.62, 1.05, -Z - 0.17], [1.62, 1.35, -Z - 0.17], 0.03, KOV).box(1.2, -0.1, -Z - 0.7, 1.9, 0.36, 1.3, BET).box(-1.6, 2, -Z - 0.04, 0.7, 0.35, 0.1, TMA);
    for (const s of [1, -1]) b.box(1.2 + s * 1.25, 0.75, -Z - 0.85, 0.35, 1.9, 1.7, B1); // krídla pri vchode
    b.rod([-2.4, h + 0.9, -1], [-2.4, h + 1.5, -1], 0.16, KOV, 10).rod([-2.4, h + 1.45, -1], [-2.4, h + 1.55, -1], 0.27, KOV, 10).rod([1.8, h + 0.95, 0.2], [1.8, h + 1.3, 0.2], 0.62, 0x5a6158, 14).rod([1.8, h + 1.3, 0.2], [1.8, h + 1.42, 0.2], 0.5, 0x4d544b, 14);
    for (const s of [1, -1]) { // násyp po bokoch končí pod strieľňami
      const v = [[s * X, 2.3, -1.6], [s * X, 2.3, 1.6], [s * (l / 2), -0.25, w / 2 - 2.2], [s * (l / 2), -0.25, -w / 2 + 1], [s * X, -0.25, Z - S], [s * X, -0.25, S - Z]], t = (A, C, D, col) => (s > 0 ? b.tri(v[A], v[C], v[D], col) : b.tri(v[A], v[D], v[C], col)); t(1, 2, 3, ZEM); t(1, 3, 0, ZEM); t(1, 4, 2, ZEM2); t(0, 3, 5, ZEM2);
    }
  },
  lampa(b) { b.box(0, 0, 0, 0.5, 0.6, 0.5, BET).rod([0, 0.2, 0], [0, 7.6, 0], 0.08, 0x7d8486, 8).rod([0, 7.6, 0], [0, 7.8, 1.5], 0.045, 0x7d8486).box(0, 7.76, 1.6, 0.28, 0.1, 0.7, KOV); },
  tabula(b) { for (const x of [-2, 2]) b.box(x, 1, 0, 0.16, 3.4, 0.16, KOV); b.box(0, 2.35, 0, 5, 1.9, 0.12, 0x0d2f6c); },
};
Object.assign(TVAR, TVARY);
const T = new Map(), sablona = (k) => { let b = T.get(k); if (!b) { b = new Builder(); TVAR[k](b); T.set(k, b); } return b; };
/** pridá šablónu do spoločnej siete: stred x, y, z a otočenie a v rovine pozemku */
const vloz = (b, t, x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), { p, n } = t; for (let i = 0; i < p.length; i += 3) { b.p.push(x + p[i] * c - p[i + 2] * s, y + p[i + 1], z + p[i] * s + p[i + 2] * c); b.n.push(n[i] * c - n[i + 2] * s, n[i + 1], n[i] * s + n[i + 2] * c); b.c.push(t.c[i], t.c[i + 1], t.c[i + 2]); } };
let pletM = null; const pletivo = () => { if (pletM) return pletM; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = '#a9b0ae'; g.lineWidth = 5; for (const [a, d, e, f] of [[0, 0, 64, 64], [64, 0, 0, 64]]) { g.beginPath(); g.moveTo(a, d); g.lineTo(e, f); g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (pletM = new THREE.MeshLambertMaterial({ map: t, transparent: true, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false })); };

/** plot okolo pozemku s bránou na strane podľa otočenia: 0 od trate, 90 a 270 na koncoch, 180 k trati */
function oplot(b, m, r, zem, G, pr) {
  const X = m.w / 2 - 0.3, Z = m.h / 2 - 0.3, S = [[[-X, -Z], [X, -Z]], [[X, -Z], [X, Z]], [[X, Z], [-X, Z]], [[-X, Z], [-X, -Z]]], p = [], u = [], ix = [], OS = os(m), brana = Math.round(r / 90) % 4;
  S.forEach(([A, B], k) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.round(L / 3), at = (d) => { const f = d / L, x = A[0] + (B[0] - A[0]) * f, z = A[1] + (B[1] - A[1]) * f; return [x, zem(x, z), z]; }, V = k === brana ? [L / 2 - 4, L / 2 + 4] : null, K = !pr ? null : m.sm > 0 && k === 3 ? [Z - OS - 2.6, Z - OS + 2.6] : m.sm < 0 && k === 1 ? [Z + OS - 2.6, Z + OS + 2.6] : null /* otvor pre koľaj z trate */, D = []; for (let i = 0; i <= n; i++) { const d = i * L / n; if ([V, K].every((q) => !q || d <= q[0] || d >= q[1])) D.push(d); } if (V) D.push(...V.filter((d) => !K || d <= K[0] || d >= K[1])); if (K) D.push(...K.filter((d) => !V || d <= V[0] || d >= V[1])); D.sort((a, c) => a - c);
    for (const d of D) { const q = at(d), v = V && V.includes(d); b.rod([q[0], q[1] - 0.4, q[2]], [q[0], q[1] + (v ? 2.4 : 2), q[2]], v ? 0.09 : 0.04, KOV, 6); }
    for (let i = 1; i < D.length; i++) { const st = (D[i - 1] + D[i]) / 2; if ([V, K].some((q) => q && st > q[0] && st < q[1])) continue; const a = at(D[i - 1]), c = at(D[i]); for (const h of [0.12, 1.95]) b.rod([a[0], a[1] + h, a[2]], [c[0], c[1] + h, c[2]], 0.02, KOV, 4); const j = p.length / 3; p.push(a[0], a[1] + 0.05, a[2], c[0], c[1] + 0.05, c[2], c[0], c[1] + 1.95, c[2], a[0], a[1] + 1.95, a[2]); const w = (D[i] - D[i - 1]) / 0.32; u.push(0, 0, w, 0, w, 6, 0, 6); ix.push(j, j + 1, j + 2, j, j + 2, j + 3); }
    if (V) { /* otvorené krídla smerujú dovnútra */ const e = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], w = [-e[1], e[0]]; for (const d of V) { const a = at(d), x = a[0] + w[0] * 3.9, z = a[2] + w[1] * 3.9; for (const h of [0.2, 1.1, 2]) b.rod([a[0], a[1] + h, a[2]], [x, a[1] + h, z], 0.035, VRATA, 5); for (let i = 1; i <= 6; i++) { const f = i / 6; b.rod([a[0] + w[0] * 3.9 * f, a[1] + 0.2, a[2] + w[1] * 3.9 * f], [a[0] + w[0] * 3.9 * f, a[1] + 2, a[2] + w[1] * 3.9 * f], 0.025, VRATA, 5); } } }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const q = new THREE.Mesh(g, pletivo()); q.renderOrder = 2; G.add(q);
}
/** spevnená plocha kopíruje terén */
function plocha(b, o, w2) {
  const { l, w } = DRUHY.plocha, N = 5, M = 3, P = []; for (let i = 0; i <= N; i++) { P.push([]); for (let j = 0; j <= M; j++) P[i].push(w2(o, -l / 2 + i * l / N, -w / 2 + j * w / M, 0.14)); }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) b.quad(P[i][j], P[i][j + 1], P[i + 1][j + 1], P[i + 1][j], (i + j) % 2 ? BET : 0xa39f95); const dol = (q) => [q[0], q[1] - 0.7, q[2]], bok = (A, B) => b.quad(dol(A), dol(B), B, A, 0x918d84);
  for (let i = 0; i < N; i++) { bok(P[i][M], P[i + 1][M]); bok(P[i + 1][0], P[i][0]); } for (let j = 0; j < M; j++) { bok(P[N][j + 1], P[N][j]); bok(P[0][j], P[0][j + 1]); }
}
/** kus asfaltovej cesty kopíruje terén, susedné kusy sa spoja */
function cesta(b, o, w2) {
  const { l, w } = DRUHY.cesta, N = 4, q = (x, z, h) => w2(o, x, z, h); for (let i = 0; i < N; i++) { const a = -l / 2 + i * l / N, c = a + l / N; b.quad(q(a, -w / 2, 0.12), q(a, w / 2, 0.12), q(c, w / 2, 0.12), q(c, -w / 2, 0.12), 0x57585a); for (const s of [-1, 1]) { const z = s * w / 2, e = s * (w / 2 + 0.5); if (s > 0) b.quad(q(a, z, 0.12), q(a, e, -0.25), q(c, e, -0.25), q(c, z, 0.12), 0x837d73); else b.quad(q(c, z, 0.12), q(c, e, -0.25), q(a, e, -0.25), q(a, z, 0.12), 0x837d73); } }
}
/** body prístupovej cesty po troch metroch: začína päť metrov vnútri pozemku */
export function bodyPrijazdu(m) { const p = prijazd(m); if (!p) return []; const [A, B] = p.P, k = Math.round(p.r / 90) % 4, D = [[0, 5], [-5, 0], [0, -5], [5, 0]][k], C = [A[0] + D[0], A[1] + D[1]], O = [C, A], L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.ceil(L / 3)); for (let i = 1; i <= n; i++) O.push([A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n]); return O; }
function pristup(b, m, zem) {
  const O = bodyPrijazdu(m), R = O.map((q, i) => { const a = O[Math.max(0, i - 1)], c = O[Math.min(O.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / l, nz = (c[0] - a[0]) / l, V = (w, h) => { const x = q[0] + nx * w, z = q[1] + nz * w; return [x, zem(x, z) + h, z]; }; return [V(-2.9, -0.25), V(-2.4, 0.12), V(0, 0.15), V(2.4, 0.12), V(2.9, -0.25)]; });
  for (let i = 1; i < R.length; i++) for (let j = 0; j < 4; j++) b.quad(R[i - 1][j], R[i - 1][j + 1], R[i][j + 1], R[i][j], j === 1 || j === 2 ? 0x57585a : 0x837d73);
}
/** koľaj na vystavenie: rovná, prípadne v miernom sklone; vráti { y0, y1 } = výška temena koľajníc na koncoch */
function kolaj(b, o, w2, L = DRUHY.kolaj.l) {
  const H = []; for (let i = 0; i <= 10; i++) H.push(Math.max(...[-1.6, 0, 1.6].map((z) => w2(o, -L / 2 + i * L / 10, z, 0)[1]))); let y0 = H[0], y1 = H[10]; const nad = Math.max(0, ...H.map((h, i) => h - (y0 + (y1 - y0) * i / 10))) + 0.2; y0 += nad; y1 += nad;
  const a = o.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), y = (x) => y0 + (y1 - y0) * (x / L + 0.5), q = (x, h, z) => [o.x + x * c - z * s, y(x) + h, o.z + x * s + z * c], t = new Builder(), X = L / 2;
  const kus = (x0, x1, z0, z1, h0, h1, sir, col) => { const A = [q(x0, h1, z0), q(x0, h1, z1), q(x1, h1, z1), q(x1, h1, z0)], D = [q(x0, h0, z0 - sir), q(x0, h0, z1 + sir), q(x1, h0, z1 + sir), q(x1, h0, z0 - sir)]; t.quad(...A, col); t.quad(D[1], D[2], A[2], A[1], col); t.quad(D[3], D[0], A[0], A[3], col); t.quad(D[0], D[1], A[1], A[0], col); t.quad(D[2], D[3], A[3], A[2], col); };
  kus(-X, X, -1.35, 1.35, -1.1, 0, 0.3, STRK); for (let x = -X + 0.5; x < X; x += 0.62) kus(x - 0.12, x + 0.12, -1.25, 1.25, -0.02, 0.07, 0, 0x5d5148); for (const z of [-0.752, 0.752]) kus(-X, X, z - 0.036, z + 0.036, 0.06, 0.22, 0.03, HRDZA);
  if (L === DRUHY.kolaj.l) for (const e of [-1, 1]) for (const z of [-0.752, 0.752]) kus(e * (X - 0.5) - 0.15, e * (X - 0.5) + 0.15, z - 0.12, z + 0.12, 0, 1.15, 0, 0xb3261e); if (L === DRUHY.kolaj.l) for (const e of [-1, 1]) kus(e * (X - 0.5) - 0.2, e * (X - 0.5) + 0.2, -1.2, 1.2, 0.85, 1.2, 0, 0xd8d4c8);
  for (const k of ['p', 'n', 'c']) for (const v of t[k]) b[k].push(v); return { y0: y0 + 0.22, y1: y1 + 0.22 };
}
const text = (G, s, w, h, x, y, z, a, von, bg = '#0d2f6c') => { const g = new THREE.PlaneGeometry(w, h), mt = textMat(s, { bg, frame: false, h: Math.max(64, Math.round(1024 * h / w)) }); for (const e of [0, Math.PI]) { const q = new THREE.Mesh(g, mt), f = -a + e; q.rotation.y = f; q.position.set(x + Math.sin(f) * von, y, z + Math.cos(f) * von); G.add(q); } };

/**
 * D = { o: objekty, n: názov, m: majiteľ, k: metre prípojky vnútri pozemku alebo 0, ky: výška jej koľajnice, plan: 1 = náhľad, v ktorom sa prípojka dokreslí }, m = pozemok, zem(x, z) = výška terénu na mieste pozemku, mat = materiál s farbami vrcholov.
 * Vráti { G, lampy: [[x, y, z]], kolaje: [{ x, z, a, y0, y1, v }] }.
 */
export function postavDepo(D, m, zem, mat) {
  const G = new THREE.Group(), b = new Builder(), lampy = [], kolaje = [], stoja = [], w2 = (o, x, z, h) => { const a = o.r * Math.PI / 180, X = o.x + x * Math.cos(a) - z * Math.sin(a), Z = o.z + x * Math.sin(a) + z * Math.cos(a); return [X, zem(X, Z) + h, Z]; };
  let most = null; const dnu = D.k > 0 && vHaleDepa(D.o, m); // prípojka vedie až do haly
  for (const o of D.o) {
    const d = DRUHY[o.t], a = o.r * Math.PI / 180; if (!d) continue;
    if (o.t === 'tocna') { if (!D.toc && !D.plan) continue; /* pribudla počas jazdy ku koľaji, ktorá už stojí: ukáže sa po novom načítaní */ const u = m.sm > 0 ? Math.PI : 0, q = postavTocnu({ T: D.toc || { r: TOC_R, u, K: [{ u }, { u: u + Math.PI }] } }), y = D.toc ? D.ky : Math.max(...[[0, 0], [-11, 0], [11, 0], [0, 11], [0, -11]].map(([i, j]) => zem(o.x + i, o.z + j))) + 0.45; vloz(b, q.b, o.x, y, o.z, 0); most = q.G.children[0]; most.position.set(o.x, y, o.z); G.add(most); } else if (o.t === 'plot') oplot(b, m, o.r, zem, G, D.k > 0); else if (o.t === 'hala' && dnu) vloz(b, sablona('halaO'), o.x, D.ky, o.z, m.sm > 0 ? 0 : Math.PI); else if (o.t === 'plocha') plocha(b, o, w2); else if (o.t === 'prijazd') pristup(b, m, zem); else if (o.t === 'cesta') cesta(b, o, w2); else if (o.t === 'kolaj') kolaje.push({ x: o.x, z: o.z, a, ...kolaj(b, o, w2), v: o.v || [] });
    else {
      const y = Math.max(...[[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].map(([i, j]) => w2(o, i * d.l / 2, j * d.w / 2, 0)[1])) + (D.o.some((q) => q.t === 'plocha') && o.t !== 'lampa' && o.t !== 'tabula' ? 0.12 : 0); vloz(b, sablona(o.t), o.x, y, o.z, a); for (const [fx, fy, l] of sablona(o.t).vlajky || []) { const q = new Builder(); vlajkaTvar(q, l); const v = poVetre(new THREE.Mesh(q.build(), mat), -a); v.position.set(o.x + fx * Math.cos(a), y + fy, o.z + fx * Math.sin(a)); G.add(v); }
      if (d.auto) stoja.push({ x: o.x, y: y + 0.16, z: o.z, a, b: o.b || '' }); if (d.txt) { const v = o.t === 'billvelky', q = plagat(o.b, v ? 9.4 : 6, v ? 3.8 : 3), n = v ? 0.36 : 0.09; q.position.set(o.x - Math.sin(a) * n, y + (v ? 9.4 : 4.3), o.z + Math.cos(a) * n); q.rotation.y = -a; G.add(q); }
      if (o.t === 'lampa') { const q = w2(o, 0, 1.6, 0); lampy.push([q[0], y + 7.7, q[2]]); } if (o.t === 'tabula') { text(G, D.n || 'Depo', 4.7, 0.95, o.x, y + 2.7, o.z, a, 0.08); text(G, D.m || '', 4.7, 0.5, o.x, y + 1.8, o.z, a, 0.08); }
    }
  }
  if (D.m) { // tabuľa Súkromný pozemok v rohu pri trati a na opačnom konci vzadu
    for (const [x, z, a] of [[-m.w / 2 + 2.2, m.h / 2 - 1.2, 0], [m.w / 2 - 2.2, 1.2 - m.h / 2, Math.PI]]) { const y = zem(x, z); vloz(b, sablona('sukromny'), x, y, z, a); text(G, 'SÚKROMNÝ POZEMOK', 1.94, 0.5, x, y + 2, z, a, 0.035, '#7a1f1f'); text(G, D.m, 1.94, 0.5, x, y + 1.5, z, a, 0.035, '#7a1f1f'); }
  }
  if (D.k && D.plan) for (const [A, B] of D.o.some((o) => o.t === 'tocna') ? [[0, TOC_X - TOC_R], [TOC_X + TOC_R, D.k]] : [[0, D.k]]) if (B > A) kolaj(b, { x: (m.sm > 0 ? -1 : 1) * (m.w / 2 - (A + B) / 2), z: os(m), r: 0 }, w2, B - A);
  if (!b.empty) { const q = new THREE.Mesh(b.build(), mat); q.castShadow = q.receiveShadow = true; G.add(q); } return { G, lampy, kolaje, most, stoja };
}
/** uvoľní pamäť karty; spoločné materiály ostanú */
export function zrusDepo(G) { G.traverse((o) => { if (!o.isMesh && !o.isPoints) return; if (!o.userData.cudzie) { o.geometry.dispose(); if (o.material.map && o.material !== pletM && o.material.isMeshStandardMaterial) { o.material.map.dispose(); o.material.dispose(); } } }); }
