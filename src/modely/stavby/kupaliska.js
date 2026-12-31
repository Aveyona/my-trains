// Kúpaliská a aquaparky pri tratiach: AquaCity Poprad, Podhájska, Vadaš, Tatralandia, Veľký Meder, Senec, Dunajská Streda, Turčianske Teplice, Rajecké Teplice, Dolný Kubín a Nové Zámky. Bešeňová má vlastný súbor kupalisko.js.
// Tvary sú v kupaliska.json, vyrába ho tools/kupaliska-model.py: obrysy © prispievatelia OpenStreetMap, výšky z lasera a farby z leteckých snímok (ÚGKK SR). Os x = východ, z = juh, y = 0 terén areálu.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, textura } from '../stanice/spolocne.js';
import { MEADOW, rng } from '../../nature.js';
import { zasnez } from '../../rocne.js';
import { mat as zaklad, Plocha, kladny, zaobli, GUL } from './kupalisko.js';
import DATA from './kupaliska.json';

const BI = 0xf3f1ea, KOV = 0x9aa3a8, STENY = [0xf1ece0, 0xe9e4d6, 0xf4f2ec, 0xe6dcc6, 0xdfe3e2, 0xefe2c4], PLASTE = [0x2f8fd0, 0xe8c13a, 0xd8452a, 0xf2f0ea, 0x3f9a62];
let MM = null;
const mat = () => {
  if (MM) return MM; const Z = zaklad(), m = (map, o = {}) => new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.9, ...o });
  // svetlá omietka s pásom okien, dlaždica 4 × 3,3 m, a plechová strecha so spojmi po 0,6 m
  const okna = textura(256, 212, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(70,60,50,.16)'; g.fillRect(0, h - 4, w, 4); g.fillStyle = '#d9d8d2'; g.fillRect(30, 44, 196, 112); for (const x of [36, 100, 164]) { const q = g.createLinearGradient(0, 50, 0, 150); q.addColorStop(0, '#8fb0c0'); q.addColorStop(0.5, '#3c5562'); q.addColorStop(1, '#2a3c46'); g.fillStyle = q; g.fillRect(x, 50, 56, 100); } g.fillStyle = 'rgba(60,55,50,.35)'; g.fillRect(28, 156, 200, 4); });
  const plech = textura(128, 128, (g, w, h) => { g.fillStyle = '#f4f4f2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(i * 32, 0, 3, h); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(i * 32 + 3, 0, 2, h); } });
  MM = { okna: m(okna), plech: m(plech, { roughness: 0.6 }), sklo: Z.sklo, krytina: Z.krytina, drevo: Z.drevo, voda: Z.voda, rura: Z.rura, lat: Z.lat }; zasnez(MM.plech, 'kup-plech', 0.92, MEADOW); return MM;
};
const LEH = (() => { let g = null; return () => { if (!g) { const b = new Builder(); b.box(0, 0.3, 0.25, 0.62, 0.05, 1.3, 0xffffff).box(0, 0.5, -0.62, 0.62, 0.05, 0.62, 0xffffff, 0, 0.72); for (const x of [-0.27, 0.27]) b.box(x, 0.14, 0.2, 0.05, 0.28, 1.1, 0xe8e6de); g = b.build(); } return g; }; })();
const SLN = (() => { let g = null; return () => { if (!g) { const b = new Builder(); b.rod([0, 0, 0], [0, 2.5, 0], 0.04, KOV, 5); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, d = (i + 1) / 8 * 6.2832; b.tri([Math.cos(a) * 1.7, 2.15, Math.sin(a) * 1.7], [0, 2.7, 0], [Math.cos(d) * 1.7, 2.15, Math.sin(d) * 1.7], 0xffffff); } g = b.build(); } return g; }; })();
const troj = (O) => THREE.ShapeUtils.triangulateShape(O.map((p) => new THREE.Vector2(...p)), []).map(([i, j, k]) => ((O[j][0] - O[i][0]) * (O[k][1] - O[i][1]) - (O[k][0] - O[i][0]) * (O[j][1] - O[i][1]) > 0 ? [i, k, j] : [i, j, k]));
const stred = (P) => [P.reduce((a, p) => a + p[0], 0) / P.length, P.reduce((a, p) => a + p[1], 0) / P.length];
const vnutri = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
/** skupiny za sebou idúcich čísel */
const po = (L, n) => { const o = []; for (let i = 0; i < L.length; i += n) o.push(L.slice(i, i + n)); return o; };

const postav = (D) => () => {
  const M = mat(), G = new THREE.Group(), b = new Builder(), o = new Mur(1.6), t = new Mur(0.62), L = new Builder(), RU = new Builder(), svetla = [], r = rng(D.b.length * 31 + D.v.length), P = {}; for (const k of ['okna', 'plech', 'sklo', 'krytina', 'drevo', 'voda']) P[k] = new Plocha();
  const yy = (x, z) => { const q = D.y.find((q) => x >= q[0] && x <= q[1] && z >= q[2] && z <= q[3]); return q ? q[4] : 0; };
  // ---------------------------------------------------------------- budovy: každá časť má zmeranú výšku
  const steny = (O, y0, h, m, c, sir, vys) => { const Q = kladny(O); Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.05) return; const n = l < sir * 0.6 ? 0.1 : Math.max(1, Math.round(l / sir)), v = Math.max(1, Math.round(h / vys)); P[m].quad([p[0], y0, p[1]], [p[0], y0 + h, p[1]], [q[0], y0 + h, q[1]], [q[0], y0, q[1]], [n, 0], [n, v], [0, v], [0, 0], c); }); };
  const rovna = (O, y, m, c, d) => { for (const [i, j, k] of troj(O)) P[m].tri([O[i][0], y, O[i][1]], [O[j][0], y, O[j][1]], [O[k][0], y, O[k][1]], [O[i][0] / d, O[i][1] / d], [O[j][0] / d, O[j][1] / d], [O[k][0] / d, O[k][1] / d], c); };
  const atika = (O, y, c) => { const Q = kladny(O); Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.8) b.rod([p[0], y + 0.12, p[1]], [q[0], y + 0.12, q[1]], 0.17, c, 4); }); };
  /** valbová strecha: stred, šírka, hĺbka, uhol, výška hrebeňa nad odkvapom */
  const valba = ([cx, cz, w, d, uh, H], y, c) => {
    const a = (uh + (d > w ? 90 : 0)) * Math.PI / 180, A = Math.max(w, d) / 2 + 0.5, B = Math.min(w, d) / 2 + 0.5, ca = Math.cos(a), sa = Math.sin(a), W = (u, v, h) => [cx + u * ca - v * sa, y + h, cz + u * sa + v * ca], R = Math.max(0, A - B * 0.9), sv = Math.hypot(B, H) / 3, S = [W(-A, -B, 0), W(A, -B, 0), W(A, B, 0), W(-A, B, 0)], E = [W(-R, 0, H), W(R, 0, H)], u = (x) => (x + A) / 3;
    P.krytina.quad(S[3], S[2], E[1], E[0], [0, 0], [u(A), 0], [u(R), sv], [u(-R), sv], c); P.krytina.quad(S[1], S[0], E[0], E[1], [0, 0], [u(A), 0], [u(R), sv], [u(-R), sv], c); P.krytina.tri(S[2], S[1], E[1], [0, 0], [2 * B / 3, 0], [B / 3, sv], c); P.krytina.tri(S[0], S[3], E[0], [0, 0], [2 * B / 3, 0], [B / 3, sv], c); b.quad(S[0], S[1], S[2], S[3], 0x8d8478);
  };
  D.b.forEach((q, i) => {
    const s = stred(q.p), y = yy(...s), st = STENY[i % STENY.length], maly = q.p.length < 7 && q.h < 3.4 && !q.f, m = q.f ? 'sklo' : maly ? 'drevo' : 'okna', c = q.f ? 0xffffff : maly ? 0xa9835c : st; let n = 0;
    steny(q.p, y - 0.6, q.h + 0.6, m, c, q.f ? 4 : maly ? 2.6 : 4, q.f ? 4 : maly ? 2.6 : 3.3);
    if (q.s) { rovna(q.p, y + q.h, 'plech', q.c, 2.4); valba(q.s, y + q.h, q.c); return; }
    rovna(q.p, y + q.h, q.f ? 'sklo' : 'plech', q.f ? 0xd4e8f0 : q.c, q.f ? 6 : 2.4); if (!maly) atika(q.p, y + q.h, 0xd5d3cb);
    for (const [O, h, f] of q.n || []) { n++; steny(O, y + q.h - 0.4, h - q.h + 0.4, m, st, q.f ? 4 : 4, q.f ? 4 : 3.3); rovna(O, y + h + n * 0.012, q.f ? 'sklo' : 'plech', q.f ? 0xd4e8f0 : f, q.f ? 6 : 2.4); atika(O, y + h, 0xd5d3cb); }
    if (q.h > 3.4 && q.p.length > 4) svetla.push([s[0], y + 0.4, s[1], 0.3, 0.3]);
  });
  // biele stany nad halami: štyri plachty do vrcholu
  for (const [O, h] of D.s) { const s = stred(O), y = yy(...s), Q = kladny(O), N = 6; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], B = (e, a) => { const x = p[0] + (q[0] - p[0]) * a, z = p[1] + (q[1] - p[1]) * a; return [x + (s[0] - x) * e, y + 4 + (h - 4) * e ** 1.35, z + (s[1] - z) * e]; }; for (let k = 0; k < N; k++) L.quad(B(k / N, 1), B(k / N, 0), B((k + 1) / N, 0), B((k + 1) / N, 1), 0xe9edeb); b.rod([p[0], y, p[1]], [p[0], y + 4, p[1]], 0.13, KOV, 6); }); steny(Q.map((p) => [s[0] + (p[0] - s[0]) * 0.95, s[1] + (p[1] - s[1]) * 0.95]), y, 3.9, 'sklo', 0xffffff, 4, 4); }

  // ---------------------------------------------------------------- bazény: hladina, biely okraj, obklad, plavci
  for (const [O0, c] of D.v) {
    const O = kladny(O0.length > 7 ? zaobli(O0) : O0), n = O.length, y = yy(...stred(O)), no = O.map((p, i) => { const a = O[(i + n - 1) % n], d = O[(i + 1) % n], l = Math.hypot(d[0] - a[0], d[1] - a[1]) || 1; return [(d[1] - a[1]) / l, -(d[0] - a[0]) / l]; }), V = (i, e, h) => { i %= n; return [O[i][0] + no[i][0] * e, y + h, O[i][1] + no[i][1] * e]; }; rovna(O, y + 0.16, 'voda', c, 7);
    for (let i = 0; i < n; i++) { b.quad(V(i + 1, 0, 0.26), V(i + 1, 0.55, 0.26), V(i, 0.55, 0.26), V(i, 0, 0.26), 0xe6e2d8); b.quad(V(i + 1, 0.55, 0.26), V(i + 1, 0.6, -0.4), V(i, 0.6, -0.4), V(i, 0.55, 0.26), 0xc9c2b4); b.quad(V(i, 0, 0.1), V(i, 0, 0.26), V(i + 1, 0, 0.26), V(i + 1, 0, 0.1), 0x2f7fae); b.quad(V(i + 1, 0, 0.1), V(i + 1, 0, 0.26), V(i, 0, 0.26), V(i, 0, 0.1), 0x2f7fae); }
    const X = O.map((p) => p[0]), Z = O.map((p) => p[1]), x0 = Math.min(...X), z0 = Math.min(...Z), w = Math.max(...X) - x0, d = Math.max(...Z) - z0; for (let k = 0, m = 0; k < 60 && m < Math.min(14, w * d / 45); k++) { const x = x0 + r() * w, z = z0 + r() * d; if (![[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].every(([a, e]) => vnutri(O, x + a, z + e))) continue; m++; const f = [0xe0ac88, 0xd49a74, 0xecc0a0, 0xc08a66][r() * 4 | 0], v = [0x2a1c14, 0x6b4a2c, 0xb08a50, 0x16120f][r() * 4 | 0]; b.box(x, y + 0.19, z, 0.42, 0.16, 0.24, f, r() * 6.28); b.geo(GUL, f, new THREE.Matrix4().makeScale(0.11, 0.14, 0.12).setPosition(x, y + 0.42, z)); b.geo(GUL, v, new THREE.Matrix4().makeScale(0.12, 0.1, 0.13).setPosition(x, y + 0.49, z)); }
  }

  // ---------------------------------------------------------------- tobogany
  for (const [B, c, c2, R] of D.r) { // uzavretá rúra, farebné diely, stĺpy
    const kr = new THREE.CatmullRomCurve3(B.map(([x, y, z]) => new THREE.Vector3(x, y + yy(x, z), z)), false, 'centripetal'), dl = kr.getLength(), n = Math.round(dl / 1.1), q = new THREE.TubeGeometry(kr, n, R, 8, false).toNonIndexed(), A = q.attributes, C = A.position.count, a = new THREE.Color(c), d = new THREE.Color(c2); for (let i = 0; i < C; i++) { RU.p.push(A.position.getX(i), A.position.getY(i), A.position.getZ(i)); RU.n.push(A.normal.getX(i), A.normal.getY(i), A.normal.getZ(i)); const k = Math.floor(i / (C / n)) % 6 < 3 ? a : d; RU.c.push(k.r, k.g, k.b); }
    for (let s = 3; s < dl; s += 6) { const v = kr.getPointAt(s / dl), y = yy(v.x, v.z); if (v.y - y > 1.8 && !D.v.some((q) => vnutri(q[0], v.x, v.z))) b.rod([v.x, y, v.z], [v.x, v.y - R, v.z], 0.12, KOV, 6); }
  }
  for (const [B, w, F] of D.z) { // široký žľab: dráhy vedľa seba, bočnice a podpery
    const K = B.map(([x, y, z]) => [x, y + yy(x, z), z]), n = K.length, S = K.map((p, i) => { const a = K[Math.max(0, i - 1)], d = K[Math.min(n - 1, i + 1)], l = Math.hypot(d[0] - a[0], d[2] - a[2]) || 1; return [-(d[2] - a[2]) / l, (d[0] - a[0]) / l]; }), W = (i, e, h) => [K[i][0] + S[i][0] * e, K[i][1] + h, K[i][2] + S[i][1] * e];
    for (let i = 0; i < n - 1; i++) { F.forEach((c, j) => { const a = -w / 2 + w * j / F.length, d = -w / 2 + w * (j + 1) / F.length; L.quad(W(i, a, 0), W(i, d, 0), W(i + 1, d, 0), W(i + 1, a, 0), c); }); for (let j = 0; j <= F.length; j++) { const e = -w / 2 + w * j / F.length, h = j % F.length ? 0.2 : 0.5; L.quad(W(i, e, -0.1), W(i + 1, e, -0.1), W(i + 1, e, h), W(i, e, h), j % F.length ? BI : F[0]); } if (i % 2 === 0 && B[i][1] > 1.4) for (const e of [-w * 0.42, w * 0.42]) { const p = W(i, e, -0.1); b.rod([p[0], yy(p[0], p[2]), p[2]], p, 0.11, KOV, 6); } }
  }
  for (const [x, z, R, c, h] of D.m) { const y = yy(x, z) + Math.max(1.5, h - 3); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, d = (i + 1) / 24 * 6.2832, q = (e, f, k) => [x + Math.cos(e) * R * f, y + k, z + Math.sin(e) * R * f], f = i % 4 < 2 ? c : BI; L.quad(q(a, 1, 2.2), q(d, 1, 2.2), q(d, 0.86, 0.7), q(a, 0.86, 0.7), f); L.quad(q(a, 0.86, 0.7), q(d, 0.86, 0.7), q(d, 0.12, 0), q(a, 0.12, 0), f); if (i % 4 === 0) b.rod([q(a, 1, 0)[0], yy(x, z), q(a, 1, 0)[2]], q(a, 1, 2.1), 0.12, KOV, 6); } } // misa
  for (const [x, z, w, d, uh, h] of D.w) { // štartovacia veža: plošiny, stĺpy, schodisko a zábradlie
    const a = uh * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), y = yy(x, z), W = (u, v, k) => [x + u * ca - v * sa, y + k, z + u * sa + v * ca], n = Math.max(1, Math.round(h / 3)); for (let i = 1; i <= n; i++) { const k = h * i / n, f = i === n; b.box(x, y + k - 0.1, z, w, 0.18, d, f ? 0xb9b4a8 : 0x8f959a, -a); if (!f) { const s = i % 2 ? 1 : -1, l = Math.min(w, 6) / 2 - 0.4; L.quad(W(-l * s, -0.6, k), W(-l * s, 0.6, k), W(l * s, 0.6, k + h / n - 0.1), W(l * s, -0.6, k + h / n - 0.1), 0x9aa0a4); } }
    const m = Math.max(1, Math.round(w / 5)); for (let i = 0; i <= m; i++) for (const v of [-d / 2 + 0.15, d / 2 - 0.15]) { const u = -w / 2 + 0.15 + (w - 0.3) * i / m; b.rod(W(u, v, 0), W(u, v, h + 1.1), 0.13, KOV, 6); if (i) b.rod(W(u, v, h + 1.05), W(u - (w - 0.3) / m, v, h + 1.05), 0.05, KOV, 4).rod(W(u, v, 0.3), W(u - (w - 0.3) / m, v, Math.min(h, 5)), 0.05, KOV, 4); } b.rod(W(-w / 2 + 0.15, -d / 2, h + 1.05), W(-w / 2 + 0.15, d / 2, h + 1.05), 0.05, KOV, 4).rod(W(w / 2 - 0.15, -d / 2, h + 1.05), W(w / 2 - 0.15, d / 2, h + 1.05), 0.05, KOV, 4);
    if (w < 13) { b.rod(W(0, 0, h), W(0, 0, h + 3.4), 0.08, KOV, 6); for (let i = 0; i < 4; i++) { const R = [[-1, -1], [1, -1], [1, 1], [-1, 1]], p = R[i], q = R[(i + 1) % 4]; L.tri(W(p[0] * w * 0.5, p[1] * d * 0.5, h + 2.5), W(0, 0, h + 3.7), W(q[0] * w * 0.5, q[1] * d * 0.5, h + 2.5), PLASTE[D.b.length % 5]); } }
  }

  // ---------------------------------------------------------------- ležadlá, slnečníky, lampy
  const m4 = new THREE.Matrix4(), kv = new THREE.Quaternion(), HORE = new THREE.Vector3(0, 1, 0), J = new THREE.Vector3(1, 1, 1), F = new THREE.Color(), rad = (g, Q, uh, far) => { if (!Q.length) return; const im = new THREE.InstancedMesh(g, M.lat, Q.length); Q.forEach((q, i) => { im.setMatrixAt(i, m4.compose(new THREE.Vector3(q[0], yy(q[0], q[1]), q[1]), kv.setFromAxisAngle(HORE, uh(q)), J)); im.setColorAt(i, F.set(far(i))); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); G.add(im); };
  rad(LEH(), po(D.l, 3), (q) => -q[2], () => (r() < 0.12 ? PLASTE[r() * 3 | 0] : 0xf4f3ee)); const SL = po(D.sl, 2); rad(SLN(), SL, () => 0.3, (i) => PLASTE[(D.v.length + (i >> 3)) % 5]);
  SL.forEach(([x, z], i) => { if (i % 3) return; x += 0.9; const y = yy(x, z); b.rod([x, y, z], [x, y + 4.4, z], 0.055, 0x3c4246, 6); b.geo(GUL, 0xeeeae0, new THREE.Matrix4().makeScale(0.24, 0.24, 0.24).setPosition(x, y + 4.55, z)); svetla.push([x, y + 4.55, z, 0.42, 0.42]); });

  for (const k of Object.keys(P)) if (P[k].p.length) { const s = P[k].siet(M[k]); if (k === 'voda') s.castShadow = false; G.add(s); } for (const [B, m] of [[L, M.lat], [RU, M.rura]]) if (!B.empty) { const s = new THREE.Mesh(B.build(), m); s.castShadow = s.receiveShadow = true; G.add(s); }
  if (b.empty) b.box(0, -3, 0, 0.1, 0.1, 0.1, KOV); o.kvader(0, 0.01, 0, 0.01, -3, -2.99); t.kvader(0, 0.01, 0, 0.01, -3, -2.99); return { G, b, o, t, svetla };
};

const uzavri = (P) => [...P, P[0]];
export const KUPALISKA_STAVBY = Object.values(DATA).map((D) => {
  const P0 = [Math.round(D.lo * 1e7), Math.round(D.la * 1e7)], u = D.la * Math.PI / 180, kx = 111412.88 * Math.cos(u) - 93.5 * Math.cos(3 * u) /* ako src/net.js */, geo = ([x, z]) => [Math.round(P0[0] + x / kx * 1e7), Math.round(P0[1] - z / 111200 * 1e7)], G = (l) => l.map((P) => uzavri(P).map(geo));
  return {
    nazov: D.n, druh: 'kúpalisko', p: P0, os: [1, 0], podlazia: 2, nm: D.nm, oblast: D.o, casti: [], stred: stred(D.o), obrys: D.o, plochy: D.y,
    okolie: () => ({ travniky: G([D.o]), piesok: G(D.q), dlazba: G(D.d), parkoviska: D.p.map((P) => ({ povrch: 'asfalt', auta: 26, p: uzavri(P).map(geo) })), ploty: [], vysadba: po(D.t, 4).map(([x, z, t, s]) => ({ p: geo([x, z]), t, s })) }),
    postav: postav(D),
  };
});
