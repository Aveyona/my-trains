// Trolejové vedenie: drôty, stožiare, brány nad viacerými koľajami, kotvenie na konci drôtu, lampy a osvetľovacie veže pri koľajach.
// Podklady: vedenie typu J a S (elzel.cz), stožiare D, T a BP, lampy typ JŽ (stupňovitý rúrkový stožiar so stúpačkami a oblúkovým výložníkom), priehradový stožiar, osvetľovací stožiar s košom.
import * as THREE from 'three';
import { Stavbar as Builder, TYCE } from './build.js';
import { hash2 } from './nature.js';
import { odBudovy, vnutri } from './world.js';
import { sustava } from './uzke.js';

const UP = new THREE.Vector3(0, 1, 0), OC = 0x8c9296, OC2 = 0x7d8488, IZ = 0x6b2f22, BET = 0x9a9790, SP = 54, YT = 5.52, YN = 6.95, HR = 0x7a5a46, HR2 = 0x8b7461;

/** priehradový driek: štyri nárožia a krížové výplne */
function mreza(b, x, z, y0, y1, s0, s1, c, dl = 0.62, r = 0.022) {
  if (TYCE.hrube) dl *= 1.5; const N = Math.max(2, Math.round((y1 - y0) / dl)), P = (i, a, q) => { const s = s0 + (s1 - s0) * i / N; return [x + a * s, y0 + (y1 - y0) * i / N, z + q * s]; }; for (const [a, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.rod(P(0, a, q), P(N, a, q), r, c, 4);
  for (let i = 0; i < N; i++) for (const [a, q, e, f] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) i % 2 ? b.rod(P(i, a, q), P(i + 1, e, f), r * 0.5, c, 3) : b.rod(P(i, e, f), P(i + 1, a, q), r * 0.5, c, 3);
}
const patka = (b, w = 0.8) => b.box(0, -1.75, 0, w, 3.4, w, BET).box(0, -0.03, 0, w + 0.06, 0.05, w + 0.06, 0xb0aca2);
const pruhy = (b, r) => { for (let i = 0; i < 6; i++) b.box(0, 0.15 + i * 0.28, 0, r, 0.28, r, i % 2 ? 0x1b1c1d : 0xe2bd1f); };
/** izolátor od A smerom k B: 3 kV krátky hnedý, 25 kV dlhší sivý, oba s tanierikmi */
export const izolator = (b, A, B, sys = 1) => { const d = B.map((v, i) => v - A[i]), L = Math.hypot(...d), n = d.map((v) => v / L), P = (t) => A.map((v, i) => v + n[i] * t), [D, N, r, R, c] = sys === 1 ? [0.36, 3, 0.04, 0.078, IZ] : [0.66, 5, 0.034, 0.085, 0x8b8782]; b.rod(A, P(D), r, sys === 1 ? 0x5a2519 : 0x6f6a66, 6); for (let i = 0; i < N; i++) { const t = 0.07 + i * (D - 0.14) / (N - 0.6); b.rod(P(t), P(t + 0.035), R, c, 8); } return b; };
/** otočná konzola k troleji podľa zostavy J: ťahadlo k nosnému lanu, šikmá rúrka, prídržná rúrka a prehnutý bočný držiak; koľaj je v smere -x */
const vyloznik = (b, x = 0, sys = 1) => {
  const N = [-3.1, YN, 0], D = [x - 0.12, 5.72, 0], q = (t) => D.map((v, i) => v + (N[i] - v) * t);
  b.rod([x - 0.1, 7.22, 0], [-3.02, YN + 0.1, 0], 0.013, OC, 5).rod(D, q(1.02), 0.03, OC, 7).rod(q(0.24), [-3.75, 5.98, 0], 0.021, OC, 6).rod([-3.62, 5.99, 0], q(0.985), 0.006, OC2, 3); // ťahadlo, šikmá a prídržná rúrka, záves jej konca
  b.rod([-2.05, 5.97, 0], [-2.05, 5.82, 0], 0.014, OC, 4).rod([-2.05, 5.83, 0], [-2.75, 5.73, 0], 0.012, OC, 4).rod([-2.75, 5.73, 0], [-3.12, YT + 0.02, 0], 0.012, OC, 4).box(-3.13, YT + 0.02, 0, 0.05, 0.05, 0.07, 0x8a6a4a).box(-3.1, YN, 0, 0.07, 0.09, 0.1, OC2); // bočný držiak a svorky
  for (const y of [7.22, 5.72]) b.box(x - 0.08, y, 0, 0.1, 0.13, 0.2, OC2); izolator(b, [x - 0.14, 7.21, 0], [x - 1.4, 7.16, 0], sys); izolator(b, q(0.02), q(0.4), sys); return b;
};
/** číslo stožiara a výstraha na stožiari, uzemňovací vodič ku koľajnici */
const stitky = (b, w) => b.box(-w - 0.008, 1.75, 0, 0.012, 0.2, 0.15, 0xf1f1ec).box(-w - 0.016, 1.75, 0, 0.006, 0.1, 0.09, 0x1b1c1d).box(-w - 0.008, 2.05, 0, 0.012, 0.17, 0.12, 0xe2bd1f).box(-w - 0.016, 2.05, 0, 0.006, 0.11, 0.025, 0xc4261d);
/** stožiar na širej trati: 3 kV dva zvarené profily U so spojkami (typ D), 25 kV odstupňovaná rúra (typ T); most = konzola na boku mosta */
export function stoziarTrate(sys = 1, most = false) {
  const b = new Builder(), H = 7.75; if (sys === 1) { const s0 = 0.17, s1 = 0.1; for (const e of [-1, 1]) for (const x of [-0.062, 0.062]) b.rod([x, -0.6, e * s0], [x, H, e * s1], 0.03, OC2, 4); for (const e of [-1, 1]) b.quad([-0.07 * e, -0.6, e * s0], [0.07 * e, -0.6, e * s0], [0.07 * e, H, e * s1], [-0.07 * e, H, e * s1], OC); for (let i = 0; i < 10; i++) { const y = 0.25 + i * 0.8, s = s0 + (s1 - s0) * (y + 0.6) / (H + 0.6); for (const x of [-0.075, 0.075]) b.box(x, y, 0, 0.012, 0.2, s * 2, OC2); } b.box(0, H, 0, 0.2, 0.03, 0.26, OC2); stitky(b, 0.082); }
  else { b.rod([0, -0.6, 0], [0, 3.1, 0], 0.122, OC, 12).rod([0, 3.1, 0], [0, 3.22, 0], 0.112, OC2, 12).rod([0, 3.2, 0], [0, 5.9, 0], 0.1, OC, 10).rod([0, 5.9, 0], [0, 6.0, 0], 0.09, OC2, 10).rod([0, 5.98, 0], [0, H, 0], 0.08, OC, 10).rod([0, H, 0], [0, H + 0.04, 0], 0.09, OC2, 10); stitky(b, 0.122); }
  if (most) { for (const y of [-0.2, -0.52]) b.box(-0.35, y, 0, 0.62, 0.09, 0.3, 0x6f777b); b.box(-0.635, -0.36, 0, 0.04, 0.5, 0.42, 0x6f777b); for (const z of [-0.13, 0.13]) b.rod([-0.62, -0.24, z], [-0.1, -0.5, z], 0.022, 0x6f777b, 4); } // na moste bez betónovej pätky
  else b.box(0, -0.55, 0, 0.72, 0.6, 0.72, BET).box(0, -0.22, 0, 0.5, 0.08, 0.5, 0xb0aca2).rod([-0.1, -0.16, 0.05], [-2.42, -0.2, 0.05], 0.011, 0x2a2826, 3);
  return vyloznik(b, 0, sys).build();
}
const zdiel = (g) => { g.userData.spol = 1; return g; };

/** modely, ktoré sa kreslia opakovane; [názov, tvar] */
const TVARY = {
  mreza(sys = 1) { const b = new Builder(); patka(b, 0.86); stitky(b, 0.27); mreza(b, 0, 0, -0.05, 8.1, 0.27, 0.15, OC2); b.box(0, 8.12, 0, 0.4, 0.05, 0.4, OC); vyloznik(b, 0, sys); return b; },
  mreza2() { return TVARY.mreza(2); },
  kotva() { const b = new Builder(); patka(b, 1.1); mreza(b, 0, 0, -0.05, 7.6, 0.36, 0.2, OC2); b.box(0, 7.62, 0, 0.5, 0.06, 0.5, OC); // kladka a stĺpec závaží
    b.rod([-0.36, 6.7, 0.5], [0.36, 6.7, 0.5], 0.03, OC).rod([0, 6.7, 0.42], [0, 6.7, 0.58], 0.26, 0x55595b, 14).rod([0, 6.7, 0.5], [0, 3.1, 0.5], 0.014, 0x2a2826, 4); for (let i = 0; i < 9; i++) b.rod([0, 1.5 + i * 0.18, 0.5], [0, 1.65 + i * 0.18, 0.5], 0.17, i % 2 ? 0x8f8b84 : 0x9c988f, 10); return b; },
  lampa() { const b = new Builder(), H = 9.2, u = 219 / 2000, v = 159 / 2000, w = 114 / 2000; b.box(0, -1.6, 0, 0.6, 3.2, 0.6, BET); /* hlboká pätka: na násype je terén pod lampou nižšie */ // stupne rúr podľa výkresu: 219, 159 a 114 mm, stúpačky po 35 cm
    b.rod([0, -0.4, 0], [0, 3.4, 0], u, HR2, 10).rod([0, 3.4, 0], [0, 6.8, 0], v, HR, 10).rod([0, 6.8, 0], [0, H, 0], w, HR2, 8).box(-u, 1.15, 0, 0.03, 0.45, 0.13, 0x55504a);
    if (!TYCE.hrube) for (let i = 0; i < 17; i++) { const y = 3.55 + i * 0.35; b.rod([0, y, -0.25], [0, y, 0.25], 0.011, 0x4b3a30, 3); for (const s of [-1, 1]) b.rod([0, y, s * 0.25], [0, y + 0.05, s * 0.255], 0.011, 0x4b3a30, 3); }
    let p = [0, H, 0]; for (let i = 1; i <= 8; i++) { const a = Math.PI / 2 * i / 8, q = [-0.95 * (1 - Math.cos(a)), H + 0.95 * Math.sin(a), 0]; b.rod(p, q, 0.032, HR2, 6); p = q; } b.rod(p, [-1.2, H + 0.95, 0], 0.032, HR2, 6);
    const zv = (y0, y1, r0, r1, c) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, TYCE.hrube ? 7 : 14), c, new THREE.Matrix4().setPosition(-1.2, (y0 + y1) / 2, 0)); zv(H + 0.72, H + 1, 0.09, 0.075, 0x4a4b49); zv(H + 0.6, H + 0.72, 0.15, 0.1, 0x55625c); zv(H + 0.36, H + 0.6, 0.27, 0.14, 0x5d6b64); zv(H + 0.33, H + 0.36, 0.29, 0.29, 0x46504b); zv(H + 0.27, H + 0.33, 0.19, 0.2, 0xe9e6d6); return b; },
  veza() { const b = new Builder(), H = 15; b.box(0, -0.6, 0, 1.5, 1.2, 1.5, BET); let y = -0.05; for (const [y1, r0, r1] of [[8, 0.3, 0.24], [H + 1.1, 0.24, 0.15]]) { b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y, 14), 0x9aa1a4, new THREE.Matrix4().setPosition(0, (y + y1) / 2, 0)); y = y1; } b.box(0, 0.05, 0, 0.8, 0.06, 0.8, 0x7d8488);
    for (const s of [-0.2, 0.2]) b.rod([0.55, 1.5, s], [0.55, H, s], 0.022, OC, 4); for (let i = 0; i < 40; i++) b.rod([0.55, 1.7 + i * 0.33, -0.2], [0.55, 1.7 + i * 0.33, 0.2], 0.014, OC, 3); for (let i = 0; i < 7; i++) b.rod([0.2, 2 + i * 2, 0], [0.55, 2 + i * 2, 0], 0.02, OC, 4);
    b.geo(new THREE.CylinderGeometry(0.9, 0.9, 0.06, 18), 0x6d7478, new THREE.Matrix4().setPosition(0, H - 0.9, 0)); for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, c = a + Math.PI / 9, P = (t, h) => [Math.cos(t) * 0.9, H - 0.9 + h, Math.sin(t) * 0.9]; for (const h of [0.55, 1.1]) b.rod(P(a, h), P(c, h), 0.02, OC, 3); if (i % 2) b.rod(P(a, 0), P(a, 1.1), 0.02, OC, 4); }
    b.rod([0, H + 1.05, -1.35], [0, H + 1.05, 1.35], 0.06, OC, 6); for (const z of [-1.15, 0, 1.15]) b.box(-0.12, H + 1.3, z, 0.24, 0.4, 0.62, 0x4a4f52, 0).box(-0.25, H + 1.27, z, 0.03, 0.33, 0.54, 0xe4e3d8); return b; },
};
const GEO = {}; export const tvar = (n) => GEO[n] || (GEO[n] = zdiel(TVARY[n]().build()));
/** po zmene stupňa grafiky dostanú už použité tvary novú sieť */
export const obnovTvary = (daj) => { for (const n in GEO) daj(GEO[n], TVARY[n]().build()); };
/** lampa typu JŽ do iného modelu: päta [x, y, z], smer výložníka v radiánoch (0 = -x); vráti polohu svetla */
export function lampaJZ(b, x, y, z, ry = 0) { const g = tvar('lampa'), M = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); b.p.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).transformDirection(M); b.n.push(v.x, v.y, v.z); b.c.push(c.getX(i), c.getY(i), c.getZ(i)); } return [x - 1.2 * Math.cos(ry), y + 9.44, z + 1.2 * Math.sin(ry)]; }

/** elektrifikovaná hrana; krátka medzera v údajoch medzi dvoma elektrifikovanými sa počíta tiež */
const elek = (net, e) => e.el || (e.len < 80 && [0, 1].every((k) => (net.links.get(e.i * 2 + k) || []).some((q) => net.edges[q >> 1] && net.edges[q >> 1].el)));
const pole = (e) => { const C = e.c[e.n - 1], n = Math.max(1, Math.round(C / SP)); return [n, C / n]; };

/** kreslenie troleja v jednom štvorci po krokoch; W = svet, b = skladačka vrstvy, klic = štvorec */
export function* trolej(W, b, runs, G, ox, oz, klic, kluc = klic) {
  const net = W.net, w = [], sl = [], I = {}, daj = (t, X, Z, rot, y) => (I[t] || (I[t] = [])).push([X - ox, y, Z - oz, rot]); { const F = (l) => (l || []).filter((q) => q.kluc !== kluc); W.brany = F(W.brany); W.stlpy = F(W.stlpy); } /* pri prestavbe štvorca jeho staré stožiare neprekážajú novým */ // zoznam brán sa medzi krokmi môže vymeniť, preto sa vždy číta z W
  const strop = (X, Z, m = 0) => (W.stropy || []).concat(domy(X, Z).filter((q) => q.nad)).find((q) => odBudovy(q, X, Z) <= m), domy = (X, Z) => (W.haly ? W.haly(X, Z) : []), dom = (X, Z, m = 0.3) => strop(X, Z, 1) || domy(X, Z).some((q) => odBudovy(q, X, Z) < m) || W.domMapa(X, Z, m) || W.buildings.some((q) => Math.abs(q.c[0] - X) < q.r + 6 && Math.abs(q.c[1] - Z) < q.r + 6 && odBudovy(q, X, Z) < m), st = (x, z) => { let d = 1e9, h = 1; for (const s of net.stations) { const q = Math.abs(s.x - x) + Math.abs(s.z - z); if (q < d) { d = q; h = s.halt; } } return d < (h ? 130 : 700); };
  const drot = (P, Q, h = 1) => { w.push(...P, ...Q); sl.push(h, h); }, rel = (x, y, z) => [x - ox, y, z - oz];

  /** cestný most nad bodom: [vzdialenosť od kraja mostovky, spodok, vrch]; r = dosah od kraja */
  const cmost = (X, Z, y, r) => { let o = null; for (const M of W.land && W.land.mosty ? W.land.mosty.pri(X, Z) : []) { if (!M.Y || X < M.x0 || X > M.x1 || Z < M.z0 || Z > M.z1) continue; const e = W.land.mosty.bod(M, X, Z), d = Math.max(0, e[0] - M.w / 2 - 0.5, -e[2], e[2] - M.L); if (d > r || e[1] < y + 3) continue; if (!o || d < o[0] || (d === o[0] && e[1] - M.th < o[1])) o = [d, e[1] - M.th, e[1]]; } return o; };
  /** násyp nájazdu alebo mostovka: tu stožiar stáť nemôže */
  const podM = (X, Z, y) => cmost(X, Z, y, 2.5) !== null || (W.land && W.land.mosty ? W.land.mosty.pri(X, Z) : []).some((M) => { if (!M.Y || X < M.x0 || X > M.x1 || Z < M.z0 || Z > M.z1) return false; const e = W.land.mosty.bod(M, X, Z); return e[0] < M.w / 2 + 1.5 && e[1] > y + 1; });
  const naNav = (X, Z, r = 1.3) => !!W.navPri && W.navPri(X, Z, r).length > 0; // stožiar nestojí v návestidle
  /** najbližší už postavený stožiar, brána alebo lampa bližšie než r; dva stožiare nesmú stáť cez seba */
  const stlp = (X, Z, y, r) => { let o = null; for (const q of W.stlpy) { const dx = q.x - X, dz = q.z - Z; if (Math.abs(dx) > r || Math.abs(dz) > r || Math.abs(q.y - y) > 5) continue; const d = Math.hypot(dx, dz); if (d < r && W.domMapa(q.x, q.z, 0.1) !== true) { r = d; o = q; } } return o; }, zapis = (X, Z, y, br = 0) => W.stlpy.push({ x: X, z: Z, y, br, klic, kluc });
  /** záves troleja pod nosníkom vo výške yb na mieste, kde ho križuje elektrifikovaná koľaj */
  const zavesy = (Bx, Bz, rx, rz, a, c, yb) => { const hot = new Set(); for (const s of net.around(Bx + rx * (a + c) / 2, Bz + rz * (a + c) / 2, (c - a) / 2 + 2)) { const e = net.edges[s[0]]; if (hot.has(s[0]) || !elek(net, e)) continue; const dx = s[4] - s[2], dz = s[5] - s[3], D = rx * dz - rz * dx; if (Math.abs(D) < 1e-6) continue; const u = ((s[2] - Bx) * dz - (s[3] - Bz) * dx) / D, t = ((s[2] - Bx) * rz - (s[3] - Bz) * rx) / D; if (t < 0 || t > 1 || u < a || u > c) continue; hot.add(s[0]);
      const S = e.s[s[1] - 1] + Math.hypot(dx, dz) * t, y = net.y(s[0], S), [, h] = pole(e), C = e.c[s[1] - 1] + (e.c[s[1]] - e.c[s[1] - 1]) * t, f = (C / h) % 1, yn = y + (h < 25 ? YN : YN - 4 * f * (1 - f)), X = Bx + rx * u, Z = Bz + rz * u; b.rod(rel(X, yb, Z), rel(X, yn, Z), 0.012, OC2, 4); izolator(b, rel(X, yb - 0.04, Z), rel(X, yb - 0.36, Z), sustava(e.nap)); b.rod(rel(X + rx * 0.9, yb, Z + rz * 0.9), rel(X + rx * 0.9, y + YT + 0.3, Z + rz * 0.9), 0.016, OC2, 4).rod(rel(X + rx * 0.9, y + YT + 0.3, Z + rz * 0.9), rel(X, y + YT, Z), 0.011, OC2, 4); } };
  /** priehradový nosník medzi dvoma bodmi */
  const nosnik = (P, Q, v = 0.42) => { const L = Math.hypot(Q[0] - P[0], Q[2] - P[2]), n = Math.max(2, Math.round(L / 0.8)), nx = -(Q[2] - P[2]) / L * 0.16, nz = (Q[0] - P[0]) / L * 0.16, at = (i, s, y) => [P[0] + (Q[0] - P[0]) * i / n + nx * s, P[1] + (Q[1] - P[1]) * i / n + y, P[2] + (Q[2] - P[2]) * i / n + nz * s]; for (const s of [-1, 1]) { b.rod(at(0, s, 0), at(n, s, 0), 0.023, OC2, 4).rod(at(0, s, v), at(n, s, v), 0.023, OC2, 4); for (let i = 0; i < n; i++) b.rod(at(i, s, i % 2 ? 0 : v), at(i + 1, s, i % 2 ? v : 0), 0.012, OC2, 3); } };
  /** keď vedľa koľaje nie je miesto, trolej drží brána cez viac koľají; jedna slúži všetkým koľajam pod sebou a susedné brány majú spoločný stĺp */
  const brana = (p, rx, rz, y) => {
    if (net.nad(p.x, p.z, y, 7) !== null || cmost(p.x, p.z, y, 3)) return; // pod mostom nosník nie je
    for (const q of W.brany) { const dx = p.x - q.x, dz = p.z - q.z, u = dx * q.rx + dz * q.rz; if (Math.abs(dz * q.rx - dx * q.rz) < 32 && u > q.a - 1 && u < q.c + 1) return; }
    const N = {}, SP2 = {}, nast = W.blocked(p.x, p.z, 50), naNast = (X, Z) => nast && nast(X, Z, 0.45); let NN = 0; for (const [m, vedla] of [[2.5, 1], [2.2, 1], [2.05, 1], [2.5, 0], [2.2, 0], [2, 0]]) { // najprv miesto vedľa nástupišťa; keď je len na jednej strane, stačí konzola, na nástupišti stĺp stojí len v krajnom prípade
      if (!vedla && !NN) { NN = 1; const o = N[1] || N[-1]; if (o && o <= 14 && nast) break; }
      for (const sd of [1, -1]) for (let o = 2.4; o < 46 && !N[sd]; o += 0.25) { const X = p.x + rx * o * sd, Z = p.z + rz * o * sd; if (dom(X, Z, vedla && m < 2.3 ? 0.12 : 0.3)) break; if (net.near(X, Z, 4) >= m && !(vedla && naNast(X, Z)) && !podM(X, Z, y) && !naNav(X, Z, 1.1)) { const q = stlp(X, Z, y, 2.4); if (q && !(q.br && Math.abs(q.y - y) < 1.2)) continue; N[sd] = o; SP2[sd] = q; } } if (N[1] && N[-1]) break; }
    if (!N[1] && !N[-1]) return; if ((!N[1] || !N[-1]) && (N[1] || N[-1]) > 22) return; const kde = (sd) => (SP2[sd] ? [SP2[sd].x, SP2[sd].z] : [p.x + rx * sd * (N[sd] || 1.2), p.z + rz * sd * (N[sd] || 1.2)]), A = kde(-1), D = kde(1), L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < 2 || (SP2[1] && SP2[1] === SP2[-1])) return;
    const sx = (D[0] - A[0]) / L, sz = (D[1] - A[1]) / L; for (let i = 0; i <= 8; i++) { const X = A[0] + sx * L * i / 8, Z = A[1] + sz * L * i / 8; if (net.nad(X, Z, y, 3.5) !== null || cmost(X, Z, y, 1)) return; } // nosník by prechádzal mostom
    { const q = N[-1] ? A : D; if (W.obj('stoziar', q[0], q[1], y - 0.6, 0.7, 8.6)) return; }
    W.brany.push({ x: A[0], z: A[1], rx: sx, rz: sz, a: N[-1] ? 0 : -0.8, c: N[1] ? L : L + 0.8, nohy: [N[-1] && A, N[1] && D].filter(Boolean), klic, kluc }); const yb = y + 7.7; for (const sd of [-1, 1]) if (N[sd] && !SP2[sd]) { const [X0, Z0] = kde(sd), X = X0 - ox, Z = Z0 - oz; zapis(X0, Z0, y, 1); if (net.naMoste(X0, Z0, y)) b.box(X, y - 0.16, Z, 0.7, 0.1, 0.7, 0x6f777b); else b.box(X, y - 1.75, Z, 0.95, 3.4, 0.95, BET); mreza(b, X, Z, y - 0.05, yb + 0.5, 0.3, 0.2, OC2); const pruh = (q, s, h) => { const w = 0.3 - 0.1 * (h + 0.05) / (yb - y + 0.55); return [X + q * w, y + h, Z + s * w]; }; /* pruhy idú presne po nohe stĺpa */ for (let i = 0; i < 6; i++) for (const [q, s] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) b.rod(pruh(q, s, 0.1 + i * 0.28), pruh(q, s, 0.38 + i * 0.28), 0.045, i % 2 ? 0x1b1c1d : 0xe2bd1f, 4); }
    nosnik(rel(A[0], yb, A[1]), rel(D[0], yb, D[1])); if (!N[1] || !N[-1]) { const o = N[-1] ? [A, 1] : [D, -1], k = L * 0.5 * o[1]; b.rod(rel(o[0][0], y + 5.6, o[0][1]), rel(o[0][0] + sx * k, yb, o[0][1] + sz * k), 0.04, OC2, 5); }
    zavesy(A[0], A[1], sx, sz, 0, L, yb);
    if (L > 20 && hash2(Math.round(p.x), Math.round(p.z)) % 6 === 0) for (const [q, f] of [[N[1] && D, 1], [N[-1] && A, -1]]) { if (!q) continue; const X = q[0] + sx * 2.6 * f, Z = q[1] + sz * 2.6 * f; if (net.near(X, Z, 5) < 2.7 || dom(X, Z, 1) || podM(X, Z, y) || stlp(X, Z, y, 2)) continue; const bl = W.blocked(X, Z, 4); if (bl && bl(X, Z, 0.4)) continue; const r = Math.atan2(-sz * f, sx * f); if (!W.obj('stoziar', X, Z, y - 0.6, 0.9, 17)) { zapis(X, Z, y); daj('veza', X, Z, r, y); for (const e of [-1.15, 0, 1.15]) W.SL.push([X - ox + sz * e, y + 16.25, Z - oz - sx * e]); W.LA.push([X - ox, y + 16.2, Z - oz, y - 0.17]); } break; }
  };
  /** výložník z už postaveného stožiara k ďalšej koľaji */
  const rameno = (q, A, sys) => { const X = A.x + A.rx * A.zz, Z = A.z + A.rz * A.zz, P = (t, h) => rel(q.x + (X - q.x) * t, A.y + h, q.z + (Z - q.z) * t); b.rod(P(0, 7.22), P(1, YN + 0.1), 0.013, OC, 5).rod(P(0, 5.72), P(1, YN), 0.03, OC, 6).rod(P(0.24, 6.02), P(1.18, 5.98), 0.021, OC, 5).rod(P(0.65, 5.83), P(0.88, 5.73), 0.012, OC, 4).rod(P(0.65, 5.98), P(0.65, 5.82), 0.014, OC, 4).rod(P(0.88, 5.73), P(1, 5.53), 0.012, OC, 4); izolator(b, P(0.04, 7.21), P(0.3, 7.16), sys); izolator(b, P(0.04, 5.77), P(0.3, 6.09), sys); };
  /** koniec drôtu: kotevný stožiar za koncom koľaje alebo vedľa nej */
  const kotva = (r, e, k1) => {
    const s = k1 ? e.len : 0, p = net.at(r.e, s), f = k1 ? 1 : -1, tx = p.tx * f, tz = p.tz * f, y = net.y(r.e, s), slepa = !net.links.has(r.e * 2 + (k1 ? 1 : 0));
    for (const m of [2.5, 2.1]) for (const [d, o] of [...(slepa ? [[6, 0], [4.5, 0], [8, 0], [11, 0]] : []), [20, 3.2], [20, -3.2], [12, 3.2], [12, -3.2], [6, 3.3], [6, -3.3], [26, 5], [26, -5], [1, 3.3], [1, -3.3], [16, 7], [16, -7], [-8, 3.3], [-8, -3.3], [10, 10], [10, -10], [35, 3.2], [35, -3.2], [30, 8], [30, -8], [14, 14], [14, -14], [0, 18], [0, -18], [28, 0], [40, 0]]) { const X = p.x + tx * d - tz * o, Z = p.z + tz * d + tx * o; if (net.near(X, Z, 5) < m || dom(X, Z, 0.5)) continue; const bl = W.blocked(X, Z, 4); if ((bl && bl(X, Z, 0.1)) || podM(X, Z, y) || naNav(X, Z) || stlp(X, Z, y, 1.8) || [0.2, 0.4, 0.6, 0.8].some((t) => podM(p.x + (X - p.x) * t, p.z + (Z - p.z) * t, y))) continue; /* ani drôt ku kotve nejde cez most */ if (W.obj('stoziar', X, Z, y - 0.6, 0.8, 8.2)) return; zapis(X, Z, y);
      daj('kotva', X, Z, Math.atan2(-(p.z - Z), p.x - X) + Math.PI, y); const Y = [[YT, 6.1], [YN, 6.75]]; for (const [a, c] of Y) { const m = [(p.x + X) / 2, y + (a + c) / 2, (p.z + Z) / 2]; drot(rel(p.x, y + a, p.z), rel(...m)); drot(rel(...m), rel(X, y + c, Z)); const q = 0.9 / Math.max(1.2, Math.hypot(X - p.x, Z - p.z)); b.rod(rel(X + (p.x - X) * q, y + c, Z + (p.z - Z) * q), rel(X + (p.x - X) * q * 0.55, y + c, Z + (p.z - Z) * q * 0.55), 0.06, IZ, 7); } return; }
    if (W.vrstvy) (W.bezKotvy || (W.bezKotvy = [])).push([p.x, p.z]);
  };

  for (const r of runs) {
    const e = net.edges[r.e], [n, h] = pole(e), S = (k) => net.zc(r.e, k * h), s0 = r.pts[0][2], s1 = r.pts[r.pts.length - 1][2], el = elek(net, e);
    const sup = (k) => { const p = net.at(r.e, S(k)), zz = k === 0 || k === n ? 0 : (k % 2 ? 0.2 : -0.2); return { x: p.x, z: p.z, rx: -p.tz, rz: p.tx, zz, y: net.y(r.e, S(k)) }; }, tun = (s) => e.tu.some((q) => s > q[0] - 1 && s < q[1] + 1), strany = r.e % 2 ? [1, -1] : [-1, 1];
    let sused = null; const volne = (A, o) => { sused = null; for (const sd of strany) { const X = A.x + A.rx * o * sd, Z = A.z + A.rz * o * sd; if (net.near(X, Z, 6) < 2.45 || net.nad(X, Z, A.y, 5) !== null) continue; const bl = W.blocked(X, Z, 4); if ((bl && bl(X, Z, -0.3)) || dom(X, Z, 0.1) || podM(X, Z, A.y) || naNav(X, Z)) continue; const q = stlp(X, Z, A.y, 1.7); if (q) { sused = sused || q; continue; } return [X, Z, sd]; } return null; };
    const stoziar = (k) => { const A = sup(k); if (tun(S(k)) || cmost(A.x, A.z, A.y, 2.5)) return; /* pod cestným mostom stožiar nie je, drôt drží zo stožiarov pred ním a za ním */ const vis = strop(A.x, A.z, 1);
      if (vis) { const X = A.x + A.rx * A.zz, Z = A.z + A.rz * A.zz; if (vis.y > A.y + YN) b.rod(rel(X, vis.y, Z), rel(X, A.y + YN, Z), 0.03, OC2, 4).rod(rel(X, vis.y, Z), rel(X, vis.y - 0.25, Z), 0.08, IZ, 7).rod(rel(X + A.rx * 0.8, vis.y, Z + A.rz * 0.8), rel(X, A.y + YT, Z), 0.022, OC2, 4); return; } const m = volne(A, 3.15); if (!m && sused) return rameno(sused, A, sustava(e.nap)); if (!m) return brana(A, A.rx, A.rz, A.y); if (W.obj('stoziar', m[0], m[1], A.y - 0.6, 0.7, 8.2)) return; zapis(m[0], m[1], A.y); daj((net.naMoste(m[0], m[1], A.y) ? 'mastm' : st(A.x, A.z) ? 'mreza' : 'mast') + (sustava(e.nap) > 1 ? '2' : ''), m[0], m[1], Math.atan2(-A.rz * m[2], A.rx * m[2]), A.y); };
    /** uzol: 0 = nič, 1 = stožiar kreslí táto hrana, 2 = drôt tu končí */
    const uzol = (k1) => { const L = net.links.get(r.e * 2 + (k1 ? 1 : 0)) || []; if (L.some((q) => !net.edges[q >> 1])) return h > 40 && !k1 ? 1 : 0; const v = new Set([r.e]); for (const q of L) { v.add(q >> 1); for (const z of net.links.get(q) || []) if (net.edges[z >> 1]) v.add(z >> 1); } const E = [...v].map((i) => net.edges[i]).filter((x) => elek(net, x)); if (!L.some((q) => elek(net, net.edges[q >> 1]))) return 2; return Math.min(...E.map((x) => x.i)) === r.e && Math.max(...E.map((x) => pole(x)[1])) > 30 ? 1 : 0; };
    for (let k = 0; k < n; k++) {
      const mid = S(k + 0.5); if (mid < s0 || mid >= s1) continue; yield; // pole patrí štvorcu, kde má stred
      if (el) {
        const A = sup(k), B = sup(k + 1), pt = (t, y) => { const s = S(k + t), p = net.at(r.e, s), z = A.zz + (B.zz - A.zz) * t; return [p.x - p.tz * z - ox, y + net.y(r.e, s), p.z + p.tx * z - oz]; }, Q = 12, kr = net.nad(A.x, A.z, A.y, 70) !== null, /** pod cestným mostom nosné lano plynulo klesne; kde je most priveľmi nízko, drôt pod ním nie je */
          podmost = (c, m) => { const o = cmost(c[0] + ox, c[2] + oz, c[1] - YT, 28); if (!o) return 0; const str = o[1] - 0.25 + 0.07 * Math.max(0, o[0] - 5); if (str < c[1] + 0.12) c[1] = Math.max(c[1] - 0.5, str - 0.12); m[1] = Math.max(c[1] + 0.1, Math.min(m[1], str)); return o[0] < 5 && (c[1] + 0.15 > o[1] || m[1] + 0.05 > o[1]) ? 1 : 0; }; let pc = pt(0, YT), pm = pt(0, YN), pn = podmost(pc, pm);
        for (let i = 1; i <= Q; i++) { const t = i / Q, c = pt(t, YT), m = pt(t, h < 25 ? YN : YN - 4 * t * (1 - t)), sm = kr && net.nad(c[0] + ox, c[2] + oz, c[1] - YT, 8); if (sm) m[1] = Math.max(c[1] + 0.12, Math.min(m[1], sm - 0.22)); /* nosné lano pod mostom inej trate klesne */ const n1 = podmost(c, m); if (!n1 && !pn) { drot(pc, c, e.nap === 1 ? 1.25 : 1); drot(pm, m, 0.85); if (i < Q && i % 2 === 0 && h >= 25) drot(c, m, 0.4); } pn = n1; pc = c; pm = m; }
        if (k > 0) stoziar(k); else { const u = uzol(false); if (u) stoziar(0); if (u === 2) kotva(r, e, false); } if (k === n - 1) { const u = uzol(true); if (u) stoziar(n); if (u === 2) kotva(r, e, true); }
      }
      // lampy typu JŽ: v stanici husto, pri priecestí často, na trati nie sú
      const A = sup(k + 0.5), hs = hash2(Math.round(A.x), Math.round(A.z)) % 100, vst = st(A.x, A.z); if (e.depo || tun(mid) || hs >= (vst ? 62 : W.crossings.some((c) => Math.hypot(c.x - A.x, c.z - A.z) < 45) ? 80 : 0)) continue; const m = volne(A, 3.05); if (!m || net.nad(m[0], m[1], A.y, 4.6) !== null || net.naMoste(m[0], m[1], A.y) || W.cestaMapa(m[0], m[1]) || W.plochy.some((q) => Math.abs(q.c[0] - m[0]) < q.r + 1 && Math.abs(q.c[1] - m[1]) < q.r + 1 && odBudovy(q, m[0], m[1]) < 0.5) /* zásobník alebo hromada pri násypke */ || (W.stavby || []).some((q) => vnutri(q, m[0], m[1])) /* násypka nad koľajou */ || W.lampaZle(m[0], m[1], A.y) || W.obj('lampa', m[0], m[1], A.y - 0.6, 0.5, 10.2)) continue; zapis(m[0], m[1], A.y); const lx = A.rx * m[2], lz = A.rz * m[2]; daj('lampa', m[0], m[1], Math.atan2(-lz, lx), A.y); W.SL.push([m[0] - lx * 1.2 - ox, A.y + 9.46, m[1] - lz * 1.2 - oz]); W.LA.push([m[0] - lx * 1.2 - ox, A.y + 9.4, m[1] - lz * 1.2 - oz, A.y - 0.17]);
    }
  }
  yield; if (w.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w, 3)); g.setAttribute('sl', new THREE.Float32BufferAttribute(sl, 1)); const l = new THREE.LineSegments(g, W.m.wire); G.add(l); G.userData.wire = l; }
  for (const [t, L] of Object.entries(I)) { const im = new THREE.InstancedMesh(t === 'mast' ? W.mastG : t === 'mast2' ? W.mastG2 : t === 'mastm' ? W.mastM[0] : t === 'mastm2' ? W.mastM[1] : tvar(t), W.m.mast, L.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1); L.forEach((s, i) => { q.setFromAxisAngle(UP, s[3]); m.compose(v.set(s[0], s[1], s[2]), q, one); im.setMatrixAt(i, m); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); im.name = t; G.add(im); yield; }
}
