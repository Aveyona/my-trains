// Stavebnica pre modely staníc: steny so soklom, okná, dvere, strechy, prístrešky, tabule, lavičky, lampy.
// Os x = pozdĺž koľaje, z = od koľaje k budove, y = 0 temeno koľajnice. Strany stien: N = ku koľaji (-z), S = od koľaje (+z), V = +x, Z = -x.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, obraz } from './spolocne.js';
import { doska } from './tepla.js';
import { lampaJZ } from '../../trolej.js';

const PI = Math.PI;
/** F = výška dlažby, OM = omietka, SOK = sokel, vs = výška sokla, RAM = rám okien a dverí, SK = sklo, OD = odkvap, KR = krytina, LEM = hrana strechy */
/** dvere naposledy postavenej budovy [strana, rovina, stred, šírka]; world.js si ich po postavení odloží k predlohe */
let VCHODY = []; export const vchody = () => VCHODY;
export function stavebnica({ F = 0.35, OM = 0xefeee8, SOK = 0x6d6a63, vs = 0.7, RAM = 0xe9e7df, SK = 0x2a3338, OD = 0x9aa1a2, KR = 0x6b4038, LEM = 0x4a3026, DR = 0x5a3a2a, k = null /* časť k už začatej stanici s inou výškou dlažby */ } = {}, textMat) {
  const { G, b, o, t, svetla, lampy } = k || { G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }, X = {};
  const na = X.na = (d, k, u, y, v, w, h, hr, c) => (d === 'N' ? b.box(u, y, k - v, w, h, hr, c) : d === 'S' ? b.box(u, y, k + v, w, h, hr, c) : b.box(d === 'Z' ? k - v : k + v, y, u, hr, h, w, c));
  /** kváder múru od dlažby po výšku y1 */
  X.stena = (x0, x1, z0, z1, y1, c = OM, m = o) => { b.box((x0 + x1) / 2, F + vs / 2 - 0.4, (z0 + z1) / 2, x1 - x0 + 0.08, vs + 0.8, z1 - z0 + 0.08, SOK); m.kvader(x0, x1, F + vs, y1, z0, z1, c); };
  /** okno: n = počet krídel, p = priečka hore, mreza, c = rám */
  X.okno = (d, k, u, y, w, h, { n = 2, p = 1, mreza = 0, c = RAM, sam = 0, par = 1 } = {}) => { if (sam) { na(d, k, u, y, 0.005, w + 0.5, h + 0.5, 0.05, sam); } na(d, k, u, y, 0.02, w + 0.12, h + 0.12, 0.07, c); na(d, k, u, y, 0.045, w, h, 0.05, SK); for (let i = 1; i < n; i++) na(d, k, u - w / 2 + w * i / n, y, 0.075, 0.07, h, 0.03, c); if (p) na(d, k, u, y + h * 0.18, 0.075, w, 0.06, 0.03, c); if (par) na(d, k, u, y - h / 2 - 0.1, 0.07, w + 0.22, 0.05, 0.18, OD); if (mreza) { const m = Math.round(w / 0.17); for (let i = 0; i <= m; i++) na(d, k, u - w / 2 + w * i / m, y, 0.12, 0.018, h, 0.018, mreza === 1 ? 0x2b2a29 : mreza); na(d, k, u, y, 0.12, w, 0.025, 0.018, mreza === 1 ? 0x2b2a29 : mreza); } };
  if (!k) VCHODY = []; X.dvere = (d, k, u, w = 1, h = 2.1, { c = DR, sklo = 0, y = F, r = RAM } = {}) => { if (y < F + 1.5) VCHODY.push([d, k, u, w]); na(d, k, u, y + h / 2 + 0.03, 0.02, w + 0.16, h + 0.08, 0.07, r); na(d, k, u, y + h / 2, 0.05, w, h, 0.05, c); const n = w > 1.3 ? 2 : 1; if (sklo) for (let i = 0; i < n; i++) na(d, k, u + (i - (n - 1) / 2) * w / n, y + h * 0.6, 0.08, w / n - 0.26, h * 0.6, 0.02, SK); if (n > 1) na(d, k, u, y + h / 2, 0.08, 0.04, h, 0.02, 0x241a15); na(d, k, u + w * 0.08, y + 1.02, 0.1, 0.05, 0.15, 0.05, 0xd5d8d8); };
  X.zvod = (x, z, y1, c = OD) => b.rod([x, F, z], [x, y1, z], 0.05, c, 8);
  const P = (os, a, y, c) => (os ? [c, y, a] : [a, y, c]);
  /** trojuholníkový alebo mnohouholníkový štít obojstranne */
  X.stit = (L, c) => { for (let i = 1; i < L.length - 1; i++) { b.tri(L[0], L[i], L[i + 1], c); b.tri(L[0], L[i + 1], L[i], c); } };
  /** sedlová strecha; os 0 = hrebeň v smere x. ye = výška steny, pe = presah odkvapu, pr = presah štítu, vh = vlastný hrebeň (poloha v priečnom smere) */
  X.sedlo = (os, a0, a1, c0, c1, ye, yr, { c = KR, l = LEM, pe = 0.6, pr = 0.5, st = OM, st0 = 1, st1 = 1, m = (c0 + c1) / 2, hr = 0.14 } = {}) => {
    for (const [q, s] of [[c0, -1], [c1, 1]]) { const k = (yr - ye) / Math.abs(m - q), e = q + s * pe, y = ye - k * pe; doska(b, [P(os, a0 - pr, y + 0.12, e), P(os, a1 + pr, y + 0.12, e), P(os, a1 + pr, yr + 0.12, m), P(os, a0 - pr, yr + 0.12, m)], hr, c, l); b.rod(P(os, a0 - pr, y + 0.02, e + s * 0.07), P(os, a1 + pr, y + 0.02, e + s * 0.07), 0.07, OD, 6); }
    b.rod(P(os, a0 - pr, yr + 0.14, m), P(os, a1 + pr, yr + 0.14, m), 0.09, c, 6); for (const [a, s] of [[a0, st0], [a1, st1]]) if (s) X.stit([P(os, a, ye - 0.05, c0), P(os, a, ye - 0.05, c1), P(os, a, yr - 0.02, m)], st);
  };
  /** valbová strecha; hv = dĺžka skosenia na koncoch a0 a a1 (0 = rovný štít) */
  X.valba = (a0, a1, c0, c1, ye, yr, { c = KR, l = LEM, pe = 0.6, h0 = null, h1 = null, os = 0 } = {}) => { const m = (c0 + c1) / 2, k = (yr - ye) / ((c1 - c0) / 2), y = ye - k * pe + 0.12, A = a0 - pe, B = a1 + pe, C = c0 - pe, D = c1 + pe, w = (D - C) / 2, H0 = h0 === null ? w : h0, H1 = h1 === null ? w : h1, R0 = P(os, A + H0, yr + 0.12, m), R1 = P(os, B - H1, yr + 0.12, m), q = [P(os, A, y, C), P(os, B, y, C), P(os, B, y, D), P(os, A, y, D)];
    doska(b, [q[0], q[1], R1, R0], 0.14, c, l); doska(b, [q[2], q[3], R0, R1], 0.14, c, l); doska(b, [q[3], q[0], R0], 0.14, c, l); doska(b, [q[1], q[2], R1], 0.14, c, l); for (const [i, r] of [[0, R0], [3, R0], [1, R1], [2, R1]]) b.rod(q[i], r, 0.07, c, 5); b.rod(R0, R1, 0.09, c, 6); for (let i = 0; i < 4; i++) { const a = q[i], e = q[(i + 1) % 4]; b.rod([a[0], a[1] - 0.09, a[2]], [e[0], e[1] - 0.09, e[2]], 0.07, OD, 6); } };
  /** plochá strecha s lemom */
  X.plocha = (x0, x1, z0, z1, y, { pe = 0.35, c = LEM, h = 0.3 } = {}) => b.box((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2, x1 - x0 + 2 * pe, h, z1 - z0 + 2 * pe, c).box((x0 + x1) / 2, y + h + 0.02, (z0 + z1) / 2, x1 - x0 + 2 * pe - 0.3, 0.04, z1 - z0 + 2 * pe - 0.3, 0x55524d);
  /** pultová strieška: vyšší okraj pri stene zs vo výške ys, nižší na zk vo výške yk */
  X.pult = (x0, x1, zs, ys, zk, yk, { c = KR, l = LEM, pod = 0x7a5238 } = {}) => { doska(b, [[x0, yk, zk], [x1, yk, zk], [x1, ys, zs], [x0, ys, zs]], 0.12, c, l); const q = [[x0, yk - 0.14, zk], [x1, yk - 0.14, zk], [x1, ys - 0.14, zs], [x0, ys - 0.14, zs]]; zk < zs ? b.quad(q[0], q[1], q[2], q[3], pod) : b.quad(q[3], q[2], q[1], q[0], pod); const s = Math.sign(zk - zs); b.rod([x0, yk - 0.08, zk + s * 0.07], [x1, yk - 0.08, zk + s * 0.07], 0.065, OD, 6); };
  /** drevený stĺp prístrešku so vzperami */
  X.stlp = (x, z, y1, { c = 0x5e4030, r = 0.09, vz = 0.6, s = [-1, 1] } = {}) => { b.box(x, (F + y1) / 2, z, r * 2, y1 - F, r * 2, c).box(x, F + 0.06, z, 0.3, 0.12, 0.3, 0xa39d90); for (const e of s) b.rod([x, y1 - vz, z], [x + e * vz, y1 - 0.04, z], 0.045, c, 4); };
  X.komin = (x, z, y0, y1, { c = 0x9b5a45, w = 0.6, d = 0.6 } = {}) => b.box(x, (y0 + y1) / 2, z, w, y1 - y0, d, c).box(x, y1 + 0.05, z, w + 0.16, 0.1, d + 0.16, 0x8f8a80);
  /** tabuľa s názvom; sm = otočenie (PI = ku koľaji, 0 = od koľaje, -PI/2 = k -x, PI/2 = k +x) */
  X.tab = (txt, w, h, x, y, z, sm = PI, { bg = '#27407f', fg = '#ffffff' } = {}) => { const s = Math.abs(Math.sin(sm)) > 0.5, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(txt, { bg, fg, w: 1024, h: Math.max(64, Math.round(1024 * h / w)) })); b.box(x, y, z, s ? 0.05 : w + 0.08, h + 0.08, s ? w + 0.08 : 0.05, 0xcfd3d3); m.position.set(x + Math.sin(sm) * 0.04, y, z + Math.cos(sm) * 0.04); m.rotation.y = sm; G.add(m); };
  X.obr = (w, h, px, sm, x, y, z, f) => G.add(obraz(w, h, px, sm, x, y, z, f));
  /** lavička pri stene; s = -1 sedí sa čelom ku koľaji */
  X.lavicka = (x, z, { w = 1.8, c = 0x6d4a34, s = -1 } = {}) => { for (const e of [-0.13, 0, 0.13]) b.box(x, F + 0.46, z + e, w, 0.045, 0.1, c); for (const e of [0.66, 0.82]) b.box(x, F + e, z - s * 0.24, w, 0.1, 0.04, c); for (const e of [-w * 0.4, w * 0.4]) b.box(x + e, F + 0.23, z, 0.07, 0.46, 0.42, 0x3a3d3e).box(x + e, F + 0.65, z - s * 0.25, 0.06, 0.5, 0.05, 0x3a3d3e); };
  X.kos = (x, z, c = 0x3e5a48) => b.rod([x, F, z], [x, F + 0.8, z], 0.2, c, 10);
  /** nástenné svietidlo */
  X.svetlo = (x, y, z, s = -1) => { b.box(x, y, z + s * 0.15, 0.3, 0.14, 0.34, 0xe4e3db); svetla.push([x, y - 0.08, z + s * 0.15, 0.26, 0.28]); lampy.push([x, y - 0.15, z + s * 0.25]); };
  /** vysoká lampa so stúpačkami (smer k = -1 ku koľaji) a nízka parková lampa */
  X.jz = (x, y, z, k = -1) => { const p = lampaJZ(b, x, y, z, k * PI / 2); svetla.push([...p, 0.36, 0.36]); lampy.push([p[0], p[1] - 0.05, p[2]]); };
  X.nizka = (x, y, z, k = -1, H = 5) => { b.box(x, y - 0.35, z, 0.4, 1, 0.4, 0xa39d90).rod([x, y, z], [x, y + H, z], 0.055, 0xa7acad, 8).rod([x, y + H, z], [x, y + H + 0.12, z + k * 0.55], 0.04, 0xa7acad, 6).box(x, y + H + 0.12, z + k * 0.8, 0.26, 0.12, 0.6, 0xc9ccca); svetla.push([x, y + H + 0.05, z + k * 0.8, 0.2, 0.5]); lampy.push([x, y + H, z + k * 0.85]); };
  X.disk = (x, y, z, H = 5.6) => { b.box(x, y - 0.35, z, 0.4, 1, 0.4, 0xa39d90).rod([x, y, z], [x, y + H, z], 0.05, 0x8d9498, 8).rod([x, y + H, z], [x, y + H + 0.1, z], 0.42, 0xd8dbd8, 16).rod([x, y + H - 0.12, z], [x, y + H, z], 0.3, 0xe9e6d6, 16); svetla.push([x, y + H - 0.14, z, 0.4, 0.4]); lampy.push([x, y + H - 0.2, z]); };
  /** dlažba od x0 po x1; siaha hlboko pod terén */
  X.dlazba = (x0, x1, z0, z1, { c = 0x948d84, k = 2.4, y = F } = {}) => { b.box((x0 + x1) / 2, y - 0.6, (z0 + z1) / 2, x1 - x0, 1.2, z1 - z0, c); if (k) for (let x = x0 + k; x < x1; x += k) b.box(x, y + 0.003, (z0 + z1) / 2, 0.03, 0.01, z1 - z0, 0x7a746b); };
  X.zabradlie = (L, { c = 0x4a5a50, h = 1, y = F, n = 1.8 } = {}) => { for (let i = 1; i < L.length; i++) { const [a, d] = L[i - 1], [x, z] = L[i], l = Math.hypot(x - a, z - d), m = Math.max(1, Math.round(l / n)); for (let k = 0; k <= m; k++) b.rod([a + (x - a) * k / m, y - 0.6, d + (z - d) * k / m], [a + (x - a) * k / m, y + h, d + (z - d) * k / m], 0.03, c, 5); for (const q of [h * 0.5, h]) b.rod([a, y + q, d], [x, y + q, z], 0.025, c, 5); } };
  /** ploché prestrešenie na stĺpoch: Z = polohy radov stĺpov, y = spodok strechy */
  X.krov = (x0, x1, z0, z1, y, { c = 0xb9b5ab, l = 0x8f8a80, pod = 0x9a958a, st = 0x5a5650, Z = [z0 + 0.5], k = 5, h = 0.35, r = 0.12, sv = 1 } = {}) => { const m = (x0 + x1) / 2, n = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; b.box(m, y + h / 2, n, w, h, d, l).box(m, y - 0.03, n, w - 0.2, 0.06, d - 0.2, pod).box(m, y + h + 0.02, n, w - 0.4, 0.04, d - 0.4, c); const q = Math.max(1, Math.round((w - 1) / k)); for (let i = 0; i <= q; i++) for (const z of Z) { const x = x0 + 0.5 + (w - 1) * i / q; b.box(x, (F + y) / 2 - 0.2, z, r * 2, y - F + 0.4, r * 2, st); } if (sv) for (let x = x0 + 5; x < x1; x += 10) X.svetlo(x, y - 0.03, n + 0.15); };
  /** rad rovnakých okien od a po c na stene d/k */
  X.rad = (d, k, a, c, y, w, h, n, o = {}) => { for (let i = 0; i < n; i++) X.okno(d, k, a + (c - a) * (i + 0.5) / n, y, w, h, o); };
  X.von = () => ({ G, b, o, t, svetla, lampy }); return Object.assign(X, { G, b, o, t, svetla, lampy, F });
}
