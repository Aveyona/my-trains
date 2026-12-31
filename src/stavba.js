// Stavba domu pri trati: rozostavané múry, lešenie, plot s tabuľou, bager nakladá hlinu na nákladné auto a robotníci v prilbách murujú.
// Kde stojí, vychádza z mapy a z mesiaca, čo práve robí bager zo spoločného času. Naraz sa kreslí len najbližšia stavba. Pracuje sa cez deň okrem nedele a dažďa.
import { naPozemku } from './mimo-pozemkov.js';
import * as THREE from 'three';
import { odev, papier } from './odev.js';
import { Stavbar as Builder } from './build.js';
import { shell, wheels } from './auta.js';
import { ZivotDepa } from './zivot-depa.js';
import { dorobPostavy } from './clen.js';
import { nah, cislo, miesto, skDatum } from './plan-aut.js';
import { Stvorce, plocha } from './stvorce.js';
import { efekty } from './efekty.js';

const U0 = -10.5, U1 = 10.5, V = 7, ZLTA = 0xe9b21a, TM = 0x2b2d30, HLINA = 0x6a4c33, TEHLA = [0xb5623a, 0xa85632, 0xbd6d44], REF = 0xe6ee4a, hl = (k) => k * k * (3 - 2 * k), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const siet = (b) => { const o = new THREE.Mesh(b.build(), mat); o.castShadow = o.receiveShadow = true; return o; };
/** múry po vrstvách, s otvormi na okná a dvere, na jednom rohu vyššie */
function dom(b) {
  const L = 7.4, S = 6, x0 = -8.6, z0 = -3.4, F = 0.2; b.box(x0 + L / 2, F / 2 - 0.15, z0 + S / 2, L + 0.7, F + 0.3, S + 0.7, 0x9a9a94); const mur = (ax, az, bx, bz, ot, vys) => { const l = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / l, dz = (bz - az) / l, ry = Math.atan2(-dz, dx); for (let r = 0; r < 11; r++) { const y = F + 0.125 + r * 0.25; let u = 0; const D = vys(y) * l; while (u < D - 0.05) { const o = ot.find((q) => u >= q[0] - 0.01 && u < q[1] - 0.01 && y > q[2] && y < q[3]); if (o) { u = o[1]; continue; } const n = Math.min(D, ...ot.filter((q) => q[0] > u + 0.01 && y > q[2] && y < q[3]).map((q) => q[0]), u + 1.6); b.box(ax + dx * (u + n) / 2, y, az + dz * (u + n) / 2, n - u - 0.012, 0.238, 0.3, TEHLA[(r + (u * 3 | 0)) % 3], ry); u = n; } } };
  mur(x0, z0, x0 + L, z0, [[1.2, 2.6, 1.0, 2.35], [4.4, 5.8, 1.0, 2.35]], (y) => (y < 2.1 ? 1 : y < 2.6 ? 0.7 : 0.45)); mur(x0, z0 + S, x0 + L, z0 + S, [[2.8, 3.9, 0, 2.3]], (y) => (y < 1.4 ? 1 : y < 2 ? 0.62 : 0.3)); mur(x0, z0, x0, z0 + S, [[2.2, 3.7, 1.0, 2.35]], (y) => (y < 2.3 ? 1 : 0.6)); mur(x0 + L, z0, x0 + L, z0 + S, [], (y) => (y < 1.2 ? 1 : y < 1.9 ? 0.5 : 0)); mur(x0 + 4, z0, x0 + 4, z0 + S, [[2.2, 3.2, 0, 2.3]], (y) => (y < 1.2 ? 1 : 0.35));
  for (let i = 0; i < 4; i++) { const x = x0 + 0.4 + i * 2.1; for (const z of [z0 - 0.5, z0 - 1.3]) b.rod([x, 0, z], [x, 3.1, z], 0.024, 0xa9afb3, 6); for (const y of [1.55, 2.6]) b.rod([x, y, z0 - 0.5], [x, y, z0 - 1.3], 0.02, 0xa9afb3, 5); } for (const y of [1.55, 2.1, 2.6]) for (const z of y === 1.55 ? [z0 - 0.5, z0 - 1.3] : [z0 - 1.3]) b.rod([x0 + 0.4, y, z], [x0 + 6.7, y, z], 0.02, 0xa9afb3, 5); for (let i = 0; i < 3; i++) b.box(x0 + 3.55, 1.6, z0 - 0.65 - i * 0.24, 6.4, 0.04, 0.22, 0xa8814f); // lešenie
}
function zem(b, r) {
  for (const [x, z, n] of [[-0.3, 4.6, 5], [1.0, 4.7, 3]]) { b.box(x, 0.07, z, 1.1, 0.12, 0.95, 0x9a7a50); for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) b.box(x - 0.39 + j * 0.26, 0.25 + i * 0.24, z, 0.245, 0.225, 0.9, TEHLA[(i + j) % 3]); } for (let i = 0; i < 7; i++) b.box(-3.2 + (i % 2) * 0.1, 0.1 + (i >> 1) * 0.13, 5.0 + (i % 2) * 0.45, 3.0, 0.1, 0.2, [0xb58a55, 0xa87c48][i % 2]); // tehly a dosky
  b.box(9.2, 1.1, -5.7, 1.1, 2.2, 1.1, 0x2f6fb0).box(9.2, 2.25, -5.7, 1.16, 0.12, 1.16, 0xe9ecee).box(9.2, 1.05, -5.13, 0.75, 1.9, 0.03, 0x3a7ac0); // toaleta
  b.rod([-0.5, 0.75, 2.6], [0.1, 1.2, 2.6], 0.36, 0xe0701c, 12).rod([-0.5, 0.35, 2.6], [0.15, 0.35, 2.6], 0.05, TM, 6).box(-0.35, 0.35, 2.6, 0.5, 0.5, 0.5, TM); for (const s of [-1, 1]) b.rod([-0.55, 0.2, 2.6 + s * 0.36], [-0.55, 0.2, 2.6 + s * 0.42], 0.2, 0x17181a, 12); // miešačka
  void r;
}
/** kopa hliny */
const kopa = (b, x, z, R, H, i0) => { const g = new THREE.SphereGeometry(1, 16, 7, 0, 6.2832, 0, 1.5708), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 0.13 * Math.sin(a * 3 + i0) + 0.08 * Math.sin(a * 7 + i0 * 2); p.setXYZ(i, p.getX(i) * R * k, Math.max(0, p.getY(i)) ** 1.4 * (H + 0.35) - 0.4, p.getZ(i) * R * k); } g.computeVertexNormals(); b.geo(g, HLINA, new THREE.Matrix4().setPosition(x, 0, z)); };
function auto() {
  const b = new Builder(), w = 1.2; shell(b, [[-3.9, 0.55], [-3.95, 1.4], [-3.75, 1.65], [-3.45, 2.75], [-2.1, 2.8], [-2.05, 0.55]], w, 0x2f5fa0, 0.03); b.quad([-1.08, 1.72, -3.76], [1.08, 1.72, -3.76], [1.05, 2.62, -3.51], [-1.05, 2.62, -3.51], 0x12181d); b.quad([-1.05, 2.62, -3.51], [1.05, 2.62, -3.51], [1.08, 1.72, -3.76], [-1.08, 1.72, -3.76], 0x12181d); for (const s of [-1, 1]) b.box(s * (w - 0.01), 2.15, -2.85, 0.04, 0.75, 0.95, 0x12181d).box(s * 0.85, 1.0, -3.95, 0.36, 0.2, 0.05, 0xf4f3e4).box(s * 0.9, 0.85, 3.62, 0.3, 0.14, 0.05, 0xb01818);
  b.box(0, 0.75, 0.6, 1.0, 0.26, 6.0, TM); const K = 0x8a9096; b.box(0, 1.08, 0.95, 2.4, 0.08, 5.1, K).box(0, 1.65, -1.6, 2.4, 1.2, 0.07, K).box(0, 1.55, 3.5, 2.4, 0.95, 0.07, K); for (const s of [-1, 1]) { b.box(s * 1.17, 1.6, 0.95, 0.07, 1.05, 5.1, K); for (let i = 0; i < 6; i++) b.box(s * 1.22, 1.6, -1.4 + i * 0.94, 0.05, 1.05, 0.08, 0x767c82); } b.box(0, 0.85, 3.56, 2.3, 0.2, 0.1, TM); wheels(b, w, [-2.9, 1.5, 2.75], 0.5); return b;
}
/** pásový bager z pohyblivých dielov; predok = −z */
function bager() {
  const G = new THREE.Group(), d = new Builder(), t = new Builder(), v = new Builder(), r = new Builder(), l = new Builder(); for (const s of [-1, 1]) { shell(d, [[-1.75, 0.35], [-1.5, 0.75], [1.5, 0.75], [1.75, 0.35], [1.5, 0.02], [-1.5, 0.02]].map(([z, y]) => [z, y]), 0.27, 0x232528); const p = d.p; for (let i = p.length - 1, n = 0; i >= 0 && n < 1e9; i--, n++) if (i % 3 === 0 && !(p.pos && i < p.pos)) p[i] += s * 0.95; p.pos = p.length; for (let i = 0; i < 5; i++) d.rod([s * 1.2, 0.36, -1.15 + i * 0.57], [s * 1.24, 0.36, -1.15 + i * 0.57], 0.2, 0x55595c, 10); } d.box(0, 0.6, 0, 1.5, 0.35, 1.6, TM).rod([0, 0.7, 0], [0, 0.95, 0], 0.6, TM, 16);
  t.box(0, 1.1, 0.35, 2.4, 0.28, 3.0, TM).box(0.35, 1.72, 0.85, 1.65, 1.0, 1.9, ZLTA).box(-0.05, 1.5, 1.75, 2.4, 0.95, 0.35, 0x3a3d40).box(-0.75, 1.95, -0.35, 0.85, 1.45, 1.35, 0x16202a).box(-0.75, 2.7, -0.35, 0.92, 0.09, 1.42, ZLTA).box(-0.75, 1.36, -0.35, 0.9, 0.28, 1.4, ZLTA); for (const x of [-1.18, -0.32]) for (const z of [-1.03, 0.33]) t.box(x, 2.0, z, 0.06, 1.4, 0.06, ZLTA); t.rod([0.75, 2.2, 1.2], [0.75, 2.6, 1.2], 0.05, 0x2a2c2f, 8).box(0.35, 1.9, -0.11, 0.9, 0.05, 0.02, TM);
  const osi = (b, P, c, w0, w1) => { for (let i = 1; i < P.length; i++) { const a = P[i - 1], e = P[i], L = Math.hypot(e[0] - a[0], e[1] - a[1]), k = i / P.length, w = w0 + (w1 - w0) * k; b.box(0, (a[1] + e[1]) / 2, (a[0] + e[0]) / 2, 0.28, w, L + 0.12, c, 0, Math.atan2(e[1] - a[1], -(e[0] - a[0]))); } }; osi(v, [[0, 0], [-1.6, 0.55], [-4, 0]], ZLTA, 0.55, 0.32); v.rod([0, 0.75, -1.2], [0, 0.5, -3.1], 0.07, 0xc8ccce, 8); osi(r, [[0.45, 0.14], [0, 0], [-2.3, 0]], ZLTA, 0.4, 0.22); r.rod([0, 0.26, 0.2], [0, 0.2, -1.6], 0.06, 0xc8ccce, 8);
  shell(l, [[0.05, 0.12], [-0.4, 0.3], [-0.85, 0.12], [-0.98, -0.35], [-0.62, -0.48], [-0.2, -0.3]], 0.45, 0x4a4d50); for (let i = 0; i < 4; i++) l.box(-0.33 + i * 0.22, -0.42, -1.02, 0.08, 0.06, 0.24, 0x8d9296); const S = siet(d), T = siet(t), B = siet(v), R = siet(r), L = siet(l), hr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), new THREE.MeshLambertMaterial({ color: HLINA })); hr.scale.set(1, 0.6, 0.9); hr.position.set(0, 0.0, -0.5); L.add(hr); B.position.set(0.35, 1.45, -0.75); R.position.set(0, 0, -4); L.position.set(0, 0, -2.3); R.add(L); B.add(R); T.add(B); G.add(S, T); return { G, T, B, R, L, hr };
}
// kľúčové polohy: čas, otočenie, výložník, násada, lyžica, hlina v lyžici
const KL = [[0, 0, 0.3, -1.25, -0.3, 0], [0.16, 0, 0.22, -1.75, -0.95, 1], [0.3, 0, 0.8, -1.85, -1.25, 1], [0.48, -1.72, 0.85, -1.55, -1.2, 1], [0.6, -1.72, 0.82, -1.45, 0.35, 0], [0.7, -1.72, 0.85, -1.5, 0.2, 0], [0.9, 0, 0.7, -1.3, -0.2, 0], [1, 0, 0.3, -1.25, -0.3, 0]], CYKLUS = 17;
function tabula() { const c = document.createElement('canvas'); c.width = 512; c.height = 300; const g = c.getContext('2d'); g.fillStyle = '#f4c21a'; g.fillRect(0, 0, 512, 300); g.strokeStyle = '#16181a'; g.lineWidth = 14; g.strokeRect(12, 12, 488, 276); g.fillStyle = '#16181a'; g.textAlign = 'center'; g.font = '900 76px Arial, sans-serif'; g.fillText('STAVBA', 256, 118); g.font = '700 38px Arial, sans-serif'; g.fillText('Zákaz vstupu', 256, 186); g.fillText('nepovolaným osobám', 256, 238); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const G = new THREE.Group(), z = new Builder(); z.box(0, 0, -0.012, 1.5, 0.88, 0.02, 0x8d9296); G.add(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.88), new THREE.MeshLambertMaterial({ map: t })), siet(z)); return G; }

export class Stavba extends Stvorce {
  /** P = [soľ, šanca na štvorec, od a do koľko metrov od koľaje, u0, u1, polovičná šírka, najväčší rozdiel výšky, najviac domov v štvorci]; používa to aj cvicenie.js */
  constructor(h, P = [861, 0.12, 22, 85, U0, U1, V, 0.55, 90]) { super(h, 330, 2592000); this.P = P; this.m = null; this.T = 0; }
  reset() { super.reset(); this.zrus(); }
  zrus() { const m = this.m; this.St = null; if (!m) return; m.lud && m.lud.reset(); this.h.scene.remove(m.G); m.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== mat) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.m = null; }
  miesta(ch) {
    const { net } = this.h, [sol, san, n0, n1, u0, u1, sir, dY, domov] = this.P, hs = ch.hs || [], id = cislo(miesto(net, (ch.cx + 0.5) * 200, (ch.cz + 0.5) * 200), sol, skDatum(this.h.plan.cas()).getMonth()); if (!hs.length || hs.length > domov || nah(id, 1) > (this.cast ?? san)) return [];
    let nic = false; for (let i = 0; i < 26; i++) { const x = (ch.cx + nah(id, 2, i)) * 200, z = (ch.cz + nah(id, 3, i)) * 200, n = net.near(x, z, n1 + 5); if (n < n0 || n > n1 || naPozemku(net, x, z, 14)) continue; let na = 0, md = 1e9; for (let k = 0; k < 16; k++) { const a = k * 0.3927, e = net.near(x + Math.cos(a) * 9, z + Math.sin(a) * 9, 99); if (e < md) { md = e; na = a; } } const a = Math.atan2(Math.cos(na), Math.sin(na)), v = plocha(this.h, x, z, a, u0, u1, sir, dY); /* dlhšou stranou k trati */ if (v === null) nic = true; else if (v) return [{ typ: 'stavba', id: cislo(id, 4), x, z, a }]; } return nic ? null : [];
  }
  sanca() { return 1; }
  obsad() { return []; }
  W(m, u, v) { const c = Math.cos(m.a), s = Math.sin(m.a); return [m.x + u * c + v * s, m.z - u * s + v * c]; }
  /** stavia po častiach, každá v inej snímke; do scény sa pridá až hotové */
  *postav(s) {
    const { land, scene } = this.h, G = new THREE.Group(), b = new Builder(), m = (this.m = { x: s.x, z: s.z, a: s.a, id: s.id, G }); m.y = land.y(s.x, s.z, 0); const Y = (u, v) => land.y(...this.W(m, u, v), m.y) - m.y; dom(b); yield; zem(b); kopa(b, 3.2, -4.6, 2.2, 1.7, 1); kopa(b, 5.9, -5.2, 1.5, 0.9, 4); yield;
    const plot = (u, v, du, dv) => { const y = Y(u, v), y2 = Y(u + du, v + dv), P = (k, h) => [u + du * k, y + (y2 - y) * k + h, v + dv * k]; for (const h of [0.15, 1.95]) b.rod(P(0.02, h), P(0.98, h), 0.02, 0xaab0b4, 5); for (const k of [0.02, 0.98]) b.rod(P(k, 0.02), P(k, 1.97), 0.02, 0xaab0b4, 5); for (let i = 1; i < 9; i++) b.rod(P(i / 9, 0.15), P(i / 9, 1.95), 0.006, 0x9aa0a4, 3); for (const h of [0.6, 1.05, 1.5]) b.rod(P(0.02, h), P(0.98, h), 0.006, 0x9aa0a4, 3); b.box(u, y + 0.06, v, 0.26, 0.13, 0.6, 0x8a8a86); }; for (let i = 0; i < 8; i++) { const u = U0 + i * 2.625; plot(u, V, 2.625, 0); if (i !== 6) plot(u, -V, 2.625, 0); } for (let i = 0; i < 5; i++) for (const u of [U0, U1]) plot(u, -V + i * 2.8, 0, 2.8);
    yield; G.add(siet(b)); yield; const t = tabula(); t.position.set(-2, Y(-2, V) + 1.25, V + 0.04); G.add(t); yield; const t2 = tabula(); t2.position.set(3, Y(3, -V) + 1.25, -V - 0.04); t2.rotation.y = Math.PI; G.add(t2); yield; const A = siet(auto()); A.position.set(8.0, Y(8, 1.2), 1.5); A.rotation.y = 0; const na = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6, 0, 6.2832, 0, 1.5708), new THREE.MeshLambertMaterial({ color: HLINA })); na.scale.set(1.05, 0.7, 2.2); na.position.set(0, 1.35, 1); A.add(na); m.na = na; G.add(A); yield; const B = (m.B = bager()); B.G.position.set(3.2, Y(3.2, 1.5), 1.5); G.add(B.G); G.position.set(s.x, m.y, s.z); G.rotation.y = s.a; scene.add(G);
    m.lud = new ZivotDepa(scene, { zem: (x, z, y) => this.h.land.y(x, z, y), postupne: 1 }); this.poloz(0);
  }
  ludia(m) {
    const L = m.lud, y = m.y, H = odev, S = (u, v, a) => [...this.W(m, u, v), m.a + a], muz = (i, o, vyb, B) => L.clen(y, { hore: [0xe0701c, 0x2a4f86, 0x5d646b, 0xe0701c][i], dole: [0x2c3a52, 0x3a3a3c, 0x23272b, 0x4a4438][i], vlasy: [0x3a2618, 0x1d1713, 0x9a958c, 0x6b4a2c][i], ...o }, { doplnky: H([0xf2d022, 0xf2d022, 0xf4f4ee, 0xe0701c][i]), ...vyb }, B[0], B[1], B[2]); L.kl = m;
    const lyz = (b) => b.rod([0, -0.52, 0], [0, -0.66, -0.05], 0.017, 0x9a6a3c, 6).box(0, -0.72, -0.1, 0.1, 0.015, 0.2, 0xaeb4b8), pap = papier, teh = (b) => b.box(-0.2, -0.5, -0.22, 0.4, 0.24, 0.26, TEHLA[0]); // murár, nosič tehál, majster, pomocník pri bagri
    L.slucka(muz(0, {}, { nastroj: lyz }, S(-0.75, -1.2, Math.PI / 2)), [S(-0.75, -1.2, Math.PI / 2), S(-0.75, 0.4, Math.PI / 2), S(-0.75, 1.4, Math.PI / 2)], 0.8, [16, 'praca']); const n = muz(1, {}, { nastroj: teh }, S(0.4, 3.9, Math.PI)); n.c.vzdy = 'nesie'; L.slucka(n, [S(0.4, 3.9, Math.PI), S(-0.55, 2.1, Math.PI / 2)], 0.95, [4, 'nesie']); L.slucka(muz(2, {}, { nastroj: pap }, S(-0.2, -5.4, Math.PI / 2)), [S(-0.2, -5.4, 0.9), S(0.9, 0.3, Math.PI / 2), S(5.6, 4.6, 0.4)], 0.9, [13, 'zapisuje']); L.slucka(muz(3, {}, {}, S(6.0, 5.2, 0.5)), [S(6.0, 5.2, 0.5), S(5.3, 5.6, 0.5)], 0.8, [9, 'mava']);
  }
  poloz(f) { const { B, na } = this.m; let i = 1; while (i < KL.length - 1 && KL[i][0] < f) i++; const a = KL[i - 1], c = KL[i], k = hl(Math.max(0, Math.min(1, (f - a[0]) / (c[0] - a[0])))), v = (j) => a[j] + (c[j] - a[j]) * k; B.T.rotation.y = v(1); B.B.rotation.x = v(2); B.R.rotation.x = v(3); B.L.rotation.x = v(4); B.hr.visible = v(5) > 0.5; void na; return v(5) < a[5] - 0.02 && a[5] > 0; }
  /** smie teraz stáť? cvičenie hasičov je len v určené dni */
  kedy() { return true; }
  /** nájde najbližšiu a postaví ju mimo očí hráča; kým sa stavia, vracia null */
  najdi(dt, c) {
    this.T += dt; if ((this.tH -= dt) <= 0) { this.hladaj(c); const s = this.A[0]; if (this.m && (!s || s.id !== this.m.id)) { const D = Math.hypot(this.m.x - c.x, this.m.z - c.z); if (D > 200 || !this.A.some((q) => q.id === this.m.id)) this.zrus(); } if (this.m && !this.kedy() && Math.hypot(this.m.x - c.x, this.m.z - c.z) > 130) this.zrus(); if (!this.m && s && this.kedy() && (s.D > 70 || !this.bol)) { this.St = this.postav(s); if (!this.bol) for (const x of this.St) void x; /* prvýkrát ešte za načítacou obrazovkou */ } this.bol = 1; } else dorobPostavy();
    if (this.St && this.St.next().done) this.St = null; return this.St ? null : this.m;
  }
  krok(dt, c) {
    const m = this.najdi(dt, c); if (!m) return;
    const cas = this.h.plan.cas(), H = this.h.hod(), D = Math.hypot(m.x - c.x, m.z - c.z), rob = H > 6.5 && H < 17 && !this.h.ces.prsi && skDatum(cas).getDay() !== 0; if (rob !== !!m.rob && (m.rob === undefined || D > 110 || rob)) { m.rob = rob; if (rob) this.ludia(m); else m.lud.reset(); }
    if (m.rob) { const t = cas / CYKLUS, n = Math.floor(t), sype = this.poloz(t - n); m.na.scale.y = 0.25 + ((n + (t - n > 0.58 ? 1 : 0)) % 9) * 0.075; if (sype && D < 130) { const [x, z] = this.W(m, 7.9, 2.2); efekty(this.h.scene).daj('substrat', [x, m.y + 2.6, z], [0, -0.5, 0], 30 * dt, 0.4, 0.3); } if (D < 160) m.lud.krok(dt); }
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { auto as sklapac, bager, dom as hruba, tabula };
