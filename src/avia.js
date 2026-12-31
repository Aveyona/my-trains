// Modrá Avia so skriňou a okienkami, v ktorej prídu lazníčky (misia Lazníčky idú sadiť: ráno), a bicykle chlapov z misie Automatické brzdy.
// Podoba podľa záberov filmu Nevera po slovensky (filmovamista.cz: Príchod žien z lazov, Chlapi sa stretávajú s elektrárňou). Značka auta je odhad podľa tvaru kabíny, rozmery podľa Avie A 30 zaokrúhlené.
// Auto stojí pri nástupišti, Domino otvorí zadné dvere, ženy po jednej zostúpia (src/domino.js) a auto odíde po najbližšej ceste.
import * as THREE from 'three';
import { Builder } from './build.js';

const MODRA = 0x2f5f94, TMAVA = 0x234a75, STRECHA = 0xc9bda2, SKLO = 0x28333c, GUMA = 0x121314, KOV = 0x9aa0a4, SATKY = [0xb8362c, 0x2f5f8a, 0x4a7a3c], PLET = [0xe3b08c, 0xe8b896, 0xdca683];
const PRED = -3.05, ZAD = 3.05, SK = -1.25 /* čelo skrine */, W = 1.05, Y0 = 0.86, Y1 = 2.92, OKNA = [0.35, 1.05, 1.75]; // stredy okienok na boku
let MAT = null; const mat = () => (MAT ||= new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));

function karoseria() {
  const b = new Builder(); b.box(0, 0.66, 0.4, 0.9, 0.2, 5.2, 0x1f2124); // rám
  // kabína: spodok, šikmé čelné sklo, strecha
  b.box(0, 0.98, -2.2, 2 * W - 0.06, 0.78, 1.66, MODRA).box(0, 1.24, PRED + 0.02, 1.7, 0.2, 0.06, 0x1c2024).box(0, 0.62, PRED + 0.04, 2 * W, 0.16, 0.14, 0xb9bdbf);
  { const x = W - 0.05, yo = 1.37, yh = 2.08, z0 = PRED + 0.03, z1 = PRED + 0.42, z2 = SK - 0.12; b.quad([x, yo, z0], [-x, yo, z0], [-x + 0.08, yh, z1], [x - 0.08, yh, z1], SKLO); for (const s of [-1, 1]) { const L = [[s * x, yo, z0], [s * x, yo, z2], [s * (x - 0.08), yh, z2], [s * (x - 0.08), yh, z1]]; b.quad(...L, SKLO); b.box(s * (x - 0.03), 1.72, -1.83, 0.05, 0.74, 0.07, MODRA).box(s * (x - 0.03), 1.72, z2 - 0.03, 0.05, 0.74, 0.12, MODRA).rod([s * (x - 0.01), yo, z0], [s * (x - 0.08), yh, z1], 0.035, MODRA, 6); b.box(s * (W + 0.12), 1.62, PRED + 0.3, 0.14, 0.26, 0.04, GUMA).rod([s * (x - 0.02), 1.5, PRED + 0.24], [s * (W + 0.12), 1.55, PRED + 0.3], 0.014, GUMA, 5); b.rod([s * 0.74, 1.02, PRED + 0.03], [s * 0.74, 1.02, PRED - 0.045], 0.12, 0xf1efe4, 14); b.box(s * 0.98, 1.02, PRED + 0.02, 0.1, 0.14, 0.05, 0xd98324); b.box(s * (W - 0.02), 1.3, -2.2, 0.02, 0.03, 1.5, TMAVA).box(s * (W - 0.015), 1.12, -1.55, 0.03, 0.04, 0.14, KOV); } b.box(0, 2.13, (z1 + z2) / 2, 2 * W - 0.24, 0.1, z2 - z1 + 0.1, MODRA).box(0, 1.7, z2 + 0.03, 2 * W - 0.2, 0.8, 0.05, MODRA); }
  // vodič
  b.box(-0.42, 1.52, -1.86, 0.44, 0.5, 0.26, 0x5a5f4a).geo(new THREE.SphereGeometry(0.115, 12, 9), 0xdca683, new THREE.Matrix4().setPosition(-0.42, 1.9, -1.9)).box(-0.42, 1.99, -1.92, 0.24, 0.07, 0.26, 0x3a3d40);
  // skriňa: podlaha, čelo, strecha, boky s tromi okienkami; vzadu je otvor pre dvere
  const zs = (SK + ZAD) / 2, L = ZAD - SK; b.box(0, Y0, zs, 2 * W, 0.08, L, 0x4a4238).box(0, (Y0 + Y1) / 2, SK, 2 * W, Y1 - Y0, 0.05, MODRA).box(0, Y1 + 0.03, zs, 2 * W + 0.08, 0.07, L + 0.08, STRECHA);
  for (const s of [-1, 1]) { const x = s * (W - 0.02), a = 2.0, c = 2.5, o = OKNA[0] - 0.31, e = OKNA[2] + 0.31; b.box(x, (Y0 + a) / 2, zs, 0.05, a - Y0, L, MODRA).box(x, (c + Y1) / 2, zs, 0.05, Y1 - c, L, MODRA).box(x, (a + c) / 2, (SK + o) / 2, 0.05, c - a, o - SK, MODRA).box(x, (a + c) / 2, (e + ZAD) / 2, 0.05, c - a, ZAD - e, MODRA); for (const z of [0.7, 1.4]) b.box(x, (a + c) / 2, z, 0.05, c - a, 0.08, 0xd9d3c2); b.box(s * (W + 0.008), 1.86, zs, 0.02, 0.05, L, 0xd9d3c2); b.box(s * (W + 0.008), a - 0.015, 1.05, 0.03, 0.04, 2.06, 0xd9d3c2).box(s * (W + 0.008), c + 0.015, 1.05, 0.03, 0.04, 2.06, 0xd9d3c2); b.box(s * (W - 0.04), (Y0 + Y1) / 2, ZAD - 0.03, 0.08, Y1 - Y0, 0.06, TMAVA); b.box(s * (W - 0.13), 0.72, ZAD + 0.01, 0.2, 0.12, 0.05, 0x9c1a14); b.box(s * (W - 0.32), 1.18, 0.9, 0.36, 0.06, 3.4, 0x7a5c3f); }
  b.box(0, Y1 - 0.04, ZAD - 0.03, 2 * W, 0.08, 0.06, TMAVA); for (let i = 0; i < 2; i++) b.box(0, 0.32 + i * 0.26, ZAD + 0.3 - i * 0.16, 0.6, 0.04, 0.2, KOV); for (const s of [-1, 1]) b.rod([s * 0.3, 0.3, ZAD + 0.36], [s * 0.3, 0.84, ZAD + 0.02], 0.02, KOV, 6);
  for (const z of [-2.3, 1.6]) for (const s of [-1, 1]) { b.rod([s * (W - 0.3), 0.38, z], [s * (W - 0.02), 0.38, z], 0.38, GUMA, 16).rod([s * (W - 0.02), 0.38, z], [s * (W - 0.005), 0.38, z], 0.2, 0xc8c4b8, 12); b.box(s * (W - 0.14), 0.83, z, 0.3, 0.05, 0.94, TMAVA); }
  return b.build();
}
function dvere(s) { const b = new Builder(), w = W - 0.09; b.box(-s * w / 2, (Y1 - Y0) / 2, 0, w, Y1 - Y0 - 0.1, 0.045, MODRA).box(-s * w / 2, 1.42, 0, 0.42, 0.36, 0.06, SKLO).box(-s * (w - 0.08), 0.9, 0.04, 0.04, 0.3, 0.04, KOV); return b.build(); }
/** žena v šatke, ktorú vidno v okienku */
function zena(i) { const b = new Builder(); b.box(0, -0.34, 0, 0.34, 0.42, 0.24, [0x7a5a48, 0x8a8f94, 0x6b2f3a][i]).geo(new THREE.SphereGeometry(0.105, 12, 9), PLET[i], new THREE.Matrix4().setPosition(0, 0, -0.02)).geo(new THREE.SphereGeometry(0.125, 12, 9, 0, 6.3, 0, 1.75).rotateX(0.5), SATKY[i], new THREE.Matrix4().setPosition(0, 0.012, 0.02)); return b.build(); }

export class Avia {
  /** h = { scene, land, net, cars, ces } */
  constructor(h) {
    this.h = h; const m = mat(), G = (this.g = new THREE.Group()); G.rotation.order = 'YXZ'; const k = new THREE.Mesh(karoseria(), m); k.castShadow = true; G.add(k); this.o = 0; this.oc = 0;
    this.dv = [-1, 1].map((s) => { const d = new THREE.Mesh(dvere(s), m); d.position.set(s * (W - 0.05), Y0 + 0.02, ZAD); G.add(d); return d; });
    this.hl = [0, 1, 2].map((i) => { const z = new THREE.Mesh(zena(i), m); z.position.set((i === 1 ? -1 : 1) * 0.8, 2.22, OKNA[i]); z.rotation.y = i === 1 ? Math.PI / 2 : -Math.PI / 2; G.add(z); return z; }); G.visible = false; h.scene.add(G);
  }
  /** voľné miesto pri nástupišti p: mimo domov, koľají a nástupíšť, čo najbližšie k bodu k0, kde zastaví vlak; false = nezmestí sa */
  postav(p, k0) {
    const { land, net, ces } = this.h, L = ces.os(p).L, t = Avia.blizko(ces, p, k0).t, m = ces.miesto(p, t, 0, {}), q = ces.miesto(p, t + 1, 0, {}), l = Math.hypot(q.x - m.x, q.z - m.z) || 1, tx = (q.x - m.x) / l, tz = (q.z - m.z) / l, sir = ces.os(p).W / 2, P = ces.world.platforms.filter((r) => r.rows.length > 1); let n = null;
    for (const s of [1, -1]) for (let o = sir + 2.4; o < 30; o += 1.6) for (let e = -32; e <= 32; e += 4) {
      const x = m.x - tz * s * o + tx * e, z = m.z + tx * s * o + tz * e, d = Math.hypot(o, e); if (n && d >= n.d) continue; const T = [-3.4, -1.7, 0, 1.7, 3.6, 5].map((k) => [x + tx * k, z + tz * k]); let y0 = 1e9, y1 = -1e9;
      if (T.some(([a, b]) => { const u = land.at(a, b); if (!u || u[2] > 90) return true; y0 = Math.min(y0, u[0]); y1 = Math.max(y1, u[0]); return net.near(a, b, 6) < 4.2 || land.vDome(a, b, 1.5) || P.some((r) => ces.naPerone(r, a, b, 1.6)); }) || y1 - y0 > 0.9) continue;
      let k = d; for (let i = 1; i < 6; i++) if (net.near(x + (m.x - x) * i / 7, z + (m.z - z) * i / 7, 3) < 2) { k += 25; break; } if (!n || k < n.d) n = { d: k, x, z, sm: e > 0 ? 1 : -1 };
    }
    if (!n) return false; this.x = n.x; this.z = n.z; this.a = Math.atan2(-tx * n.sm, -tz * n.sm); /* zadné dvere k stredu nástupišťa */ this.o = this.oc = 0; this.D = null; this.hl.forEach((z) => { z.visible = true; }); this.g.visible = true; this.poloz(); return true;
  }
  /** najbližšie miesto na nástupišti p k bodu k: t pozdĺž, d vzdialenosť */
  static blizko(ces, p, k) { const L = ces.os(p).L; let b = { t: L / 2, d: 1e9 }; if (k) for (let t = Math.min(3, L / 2); t <= L - 2; t += 3) { const m = ces.miesto(p, t, 0, {}), d = Math.hypot(m.x - k.x, m.z - k.z); if (d < b.d) b = { t, d }; } return b; }
  poloz() { const { land } = this.h, s = -Math.sin(this.a), c = -Math.cos(this.a), Y = (a, b) => land.y(this.x + s * a - c * b, this.z + c * a + s * b, this.y || 0), p = Y(2, 0), z = Y(-2, 0); this.y = (p + z) / 2; this.g.position.set(this.x, this.y, this.z); this.g.rotation.set(Math.atan2(p - z, 4), this.a, Math.atan2(Y(0, -0.8) - Y(0, 0.8), 1.6) * -1); }
  /** bod vo svete podľa súradníc auta: x doprava, z dozadu */
  W(x, z) { const s = Math.sin(this.a), c = Math.cos(this.a); return { x: this.x + x * c + z * s, z: this.z - x * s + z * c }; }
  get schodik() { return this.W(0, ZAD + 0.75); }
  otvor(ano = 1) { this.oc = ano; }
  /** i-ta žena vystúpila */
  vystupila(i) { if (this.hl[i]) this.hl[i].visible = false; }
  /** odchod po najbližšej ceste; keď tam žiadna nie je, auto ostane stáť */
  odid() {
    if (this.D || !this.g.visible) return; this.oc = 0; const w = this.h.cars.naCeste(this.x, this.z, 70); if (!w) { this.D = []; return; }
    const { g, n, s } = w.l, D = [this.W(0, -7), { x: w.x, z: w.z }], d = s[n - 1] - w.s > w.s ? 1 : -1; let i = 0; while (i < n - 1 && s[i] < w.s) i++; if (d < 0) i--; for (let dl = 0; i >= 0 && i < n && dl < 320; i += d) { const q = D[D.length - 1], b = { x: g[2 * i], z: g[2 * i + 1] }; dl += Math.hypot(b.x - q.x, b.z - q.z); D.push(b); } this.D = D; this.v = 0;
  }
  krok(dt, cam) {
    if (!this.g.visible) return; this.o += (this.oc - this.o) * Math.min(1, dt * 2.5); this.dv.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * this.o * -1.9; }); if (!this.D || !this.D.length || this.o > 0.06) return;
    const c = this.D[0], dx = c.x - this.x, dz = c.z - this.z, l = Math.hypot(dx, dz); this.v = Math.min(8, this.v + dt * 1.2); let u = Math.atan2(-dx, -dz) - this.a; u = Math.atan2(Math.sin(u), Math.cos(u)); const v = Math.min(this.v, Math.abs(u) > 0.5 ? 3 : 8); this.a += Math.max(-dt * v * 0.22, Math.min(dt * v * 0.22, u)); this.x += -Math.sin(this.a) * v * dt; this.z += -Math.cos(this.a) * v * dt; this.poloz();
    this.tc = (this.tc || 0) + dt; if (l < 4 || this.tc > 12) { this.tc = 0; this.D.shift(); if (!this.D.length) this.zrus(); } if (cam && Math.hypot(cam.x - this.x, cam.z - this.z) > 260) this.zrus();
  }
  zrus() { this.g.visible = false; this.D = null; }
}

/** bicykel opretý na stojane */
let BIC = null; export function bicykel() {
  if (!BIC) { const b = new Builder(), R = 0.33, F = 0x2b3a2e; for (const z of [-0.52, 0.52]) { b.geo(new THREE.TorusGeometry(R, 0.018, 6, 28).rotateY(Math.PI / 2), GUMA, new THREE.Matrix4().setPosition(0, R + 0.02, z)); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6; b.rod([0, R + 0.02 - Math.sin(a) * R, z - Math.cos(a) * R], [0, R + 0.02 + Math.sin(a) * R, z + Math.cos(a) * R], 0.003, KOV, 4); } }
    const K = [0, 0.33, 0.06], S = [0, 0.8, 0.2], H = [0, 0.82, -0.32], P = [0, 0.35, -0.52], Z = [0, 0.35, 0.52]; for (const [a, c, r] of [[K, S, 0.016], [K, H, 0.017], [S, H, 0.016], [K, Z, 0.011], [S, Z, 0.01], [H, P, 0.015]]) b.rod(a, c, r, F, 7); b.rod(H, [0, 1.0, -0.28], 0.012, KOV, 6).rod([-0.27, 1.02, -0.2], [0, 1.0, -0.28], 0.012, KOV, 6).rod([0.27, 1.02, -0.2], [0, 1.0, -0.28], 0.012, KOV, 6).rod(S, [0, 0.93, 0.23], 0.012, KOV, 6).box(0, 0.95, 0.24, 0.15, 0.06, 0.26, 0x4a2f1c).rod([0, 0.75, -0.42], [0, 0.75, -0.5], 0.05, 0xf4ecc8, 10).rod([-0.09, 0.33, 0.06], [0.09, 0.33, 0.06], 0.07, KOV, 10).rod([0.02, 0.4, 0.4], [0.2, 0.02, 0.36], 0.01, KOV, 5); BIC = b.build(); }
  const m = new THREE.Mesh(BIC, mat()); m.castShadow = true; m.rotation.order = 'YXZ'; return m;
}
/** baterka v ruke Domina: svietiaca hlavica a žiara, bez skutočného svetla, aby hra v noci nespomalila */
export function lampas() {
  const G = new THREE.Group(), c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,244,205,.95)'); q.addColorStop(0.25, 'rgba(255,226,150,.4)'); q.addColorStop(1, 'rgba(255,210,120,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.2, 10).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x2a2c2f }))); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.position.z = -0.13; s.scale.setScalar(0.9); G.add(s); G.position.set(0.02, -0.6, -0.08); G.visible = false; return G;
}
