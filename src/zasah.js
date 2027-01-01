// Zásah pri mimoriadnej udalosti: auto s majákom príde k vlaku, tím urobí svoju prácu a odíde. Polícia prejde vozňom a vyvedie podozrivého,
// hasiči natiahnu hadicu a hasia, záchranári vynesú pacienta na nosidlách, colníci prezrú vozne. Každá udalosť má vlastný scenár v SCENAR.
import * as THREE from 'three';
import { spolu } from './odev.js';
import { Stavbar as Builder } from './build.js';
import { shell, wheels } from './auta.js';
import { model } from './vozidla.js';
import { Clen } from './clen.js';
import { efekty } from './efekty.js';
import { F as PODLAHA } from './modely/vagony/spolocne.js';

// policajti podľa skutočnosti: čierna bunda so sivými plecami, tmavozelené nohavice, čierna šiltovka
const TIM = {
  policia: { ob: { hore: 0x16181b, dole: 0x1d2a22, ciapka: 0x141518, uniforma: 0 }, plecia: 0x767b80, chrbat: 'POLÍCIA', vys: 0, k: 0xaeb4b8, nap: 'POLÍCIA' },
  colnici: { ob: { hore: 0x24402f, dole: 0x1c2b23, ciapka: 0x24402f, uniforma: 0, bunda: 1 }, plecia: 0xc9b24a, chrbat: 'COLNÍCI', vys: 0, k: 0xeef0ee, nap: 'COLNÁ SPRÁVA', col: 1 },
  zachranka: { ob: { hore: 0xe8462a, dole: 0xc93a22, ciapka: 0, uniforma: 0, prac: 1 }, plecia: 0xe6f03a, chrbat: 'ZÁCHRANÁR', vys: 1, k: 0xf6d21a, nap: 'ZÁCHRANKA' },
  odtah: { ob: { hore: 0xd8641a, dole: 0x2a2f36, ciapka: 0x2a2f36, uniforma: 0, prac: 1 }, plecia: 0xe6f03a, chrbat: 'ODŤAH', vys: 3, k: 0xe07a1c, nap: 'ODŤAHOVÁ SLUŽBA', oranz: 1 },
  servis: { ob: { hore: 0xe0701c, dole: 0x26364e, ciapka: 0x26364e, uniforma: 0, prac: 1 }, plecia: 0xe6f03a, chrbat: 'SERVIS', vys: 0, k: 0xf1f1ec, nap: 'SERVIS VLAKOV', col: 1, oranz: 1 },
  hasici: { ob: { hore: 0x20242c, dole: 0x20242c, ciapka: 0xe0c41c, uniforma: 0, prac: 1 }, plecia: 0xe6f03a, chrbat: 'HASIČI', vys: 2, k: 0xc41c1c, nap: 'HASIČI' },
};
const MODRA = 0x1f62c4, ZLTA = 0xdcee2e, SKLO = 0x12181d;
/** nápis ako priehľadná tabuľka šírky w */
function napis(t, w, farba) { const c = document.createElement('canvas'), g = c.getContext('2d'); c.height = 64; g.font = '900 52px Arial, sans-serif'; const s = Math.ceil(g.measureText(t).width) + 12; c.width = s; g.font = '900 52px Arial, sans-serif'; g.fillStyle = farba; g.textBaseline = 'middle'; g.fillText(t, 6, 35); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 8; return new THREE.Mesh(new THREE.PlaneGeometry(w, w * 64 / s), new THREE.MeshLambertMaterial({ map: m, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); }

/** nápis na chrbte bundy; odstáva od tela, preto sa kreslí ako nepriehľadný, inak ho telo zakryje */
const naChrbat = (t) => { const n = napis(t, 0.27, '#eef0ee'); Object.assign(n.material, { transparent: false, depthWrite: true, polygonOffset: false, alphaTest: 0.4 }); n.position.set(0, 1.33, 0.172); return n; };

// ---------------------------------------------------------------- výbava
const telo = (b, T) => { for (const s of [-1, 1]) b.geo(new THREE.BoxGeometry(0.085, 0.012, 0.055), T.plecia, new THREE.Matrix4().makeRotationZ(-s * 0.5).setPosition(s * 0.137, 1.449, 0.008)); }; // nárameníky ležia na pleciach
const prilba = (c, kl = 0x14202a) => Object.assign((b) => { b.geo(new THREE.SphereGeometry(0.128, 14, 9, 0, 6.3, 0, 1.75), c, new THREE.Matrix4().setPosition(0, 1.665, 0.005)); b.box(0, 1.655, -0.112, 0.17, 0.075, 0.03, kl); b.geo(new THREE.CylinderGeometry(0.15, 0.158, 0.02, 16), c, new THREE.Matrix4().setPosition(0, 1.64, 0.012)); }, { o: { schov: 1 } });
const flasa = (b) => { b.rod([0, 1.02, 0.2], [0, 1.44, 0.2], 0.075, 0xd9c21a, 10).box(0, 1.24, 0.135, 0.24, 0.4, 0.05, 0x22262a); }; // dýchací prístroj a reflexné pásy
const vesta = (b) => b.geo(new THREE.CylinderGeometry(0.2, 0.19, 0.42, 14).scale(1, 1, 0.74), 0x23272b, new THREE.Matrix4().setPosition(0, 1.2, 0)).box(-0.1, 1.08, -0.16, 0.1, 0.12, 0.05, 0x181b1e).box(0.1, 1.08, -0.16, 0.1, 0.12, 0.05, 0x181b1e);
const stit = (b) => b.box(-0.1, -0.42, -0.22, 0.52, 1.05, 0.03, 0x2a3036).box(-0.1, -0.12, -0.225, 0.4, 0.2, 0.035, 0x7f97a5);
const kufrik = (c) => (b) => b.box(0.02, -0.72, -0.04, 0.16, 0.26, 0.4, c).box(0.02, -0.57, -0.04, 0.03, 0.04, 0.14, 0x1a1c1e);
const baterka = (b) => b.rod([0.02, -0.57, -0.1], [0.02, -0.57, -0.3], 0.022, 0x1a1c1e, 7).rod([0.02, -0.57, -0.3], [0.02, -0.57, -0.31], 0.03, 0xfff6cf, 8);
const prudnica = (b) => b.rod([0.02, -0.5, 0.05], [0.02, -0.66, -0.34], 0.04, 0xc4231d, 8).rod([0.02, -0.66, -0.34], [0.02, -0.7, -0.44], 0.026, 0xb9bec2, 8);
const CIV = [{ hore: 0x6c6f73, dole: 0x2b3440, ciapka: 0x3a2f28 }, { hore: 0x7a2f2f, dole: 0x2f3a4c, ciapka: 0 }, { hore: 0x3a5a44, dole: 0x25282c, ciapka: 0x1d2226 }];
const nah = (n) => Math.random() * n | 0;

/** model rovnaký ako v premávke (auto prišlo po ceste), lak zafarbený natrvalo */
const LAKY = { 13: 0xf2dc2a, 14: 0xb81c16, 15: 0xeef0f2 }; export const vozidlo = (k) => { const z = model(k, true), g = new THREE.BufferGeometry(), c = z.attributes.color.clone(), m = z.attributes.mt, f = new THREE.Color(LAKY[k]); for (let i = 0; i < m.count; i++) if (m.getX(i) < 0.5) c.setXYZ(i, c.getX(i) * f.r, c.getY(i) * f.g, c.getZ(i) * f.b); g.setAttribute('position', z.attributes.position); g.setAttribute('normal', z.attributes.normal); g.setAttribute('color', c); return g; };
/** pretína úsečka niektorý plot? */
export const cezPlot = (P, x, z, X, Z) => { for (const [a, b, c, d] of P) { if (Math.min(a, c) > Math.max(x, X) || Math.max(a, c) < Math.min(x, X) || Math.min(b, d) > Math.max(z, Z) || Math.max(b, d) < Math.min(z, Z)) continue; const o = (p, q, r, s, t, u) => (r - p) * (u - q) - (s - q) * (t - p); if (o(a, b, c, d, x, z) * o(a, b, c, d, X, Z) < 0 && o(x, z, X, Z, a, b) * o(x, z, X, Z, c, d) < 0) return true; } return false; };

export class Zasah {
  /** h = { scene, ces, world, net, vypravca, loco(), flip(), vlak(), snd } a nepovinne mimo = tím pri nehode mimo vozňov, ine() = miesta ostatných áut [x, z], ploty() = úseky plotov */
  constructor(h) { this.h = h; this.m = new THREE.MeshLambertMaterial({ vertexColors: true }); this.G = null; this.faza = ''; this.L = []; this.t = 0; this.postup = 0; this.zvuk = 0; }
  /** tím je pri vlaku alebo v ňom a pracuje */
  get namieste() { return this.faza === 'pracuje'; }
  /** je ešte niekto z tímu vo vozni alebo vo dverách? */
  get vnutri() { return this.L.some((c) => !c.hotovy && (c.voz || c.U.some((q) => q.u === 'dvere'))); }
  get ef() { return efekty(this.h.scene); }
  reset() {
    this.T0 = null;
    for (const c of this.L) c.zahod(); this.L = []; if (this.G) { this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== this.m) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
    this.G = this.A = this.maj = this.N = this.had = this.pes = this.scenar = null; this.faza = ''; if (!this.h.mimo || (this.nav && this.h.ces.navyse === this.nav)) this.h.ces.navyse = null; this.nav = null; this.d0 = null; this.zvuk = 0; this.postup = 0; this.prac = null;
  }
  auto(T, x, y, z, ry) {
    const b = new Builder(), g = new THREE.Group(), V = T.vys; let mj, tx;
    if (V === 0) { // SUV
      const w = 0.93; shell(b, [[-2.3, 0.42], [-2.32, 0.78], [-2.2, 0.98], [-1.2, 1.12], [2.24, 1.16], [2.34, 0.9], [2.32, 0.42]], w, T.k); shell(b, [[-1.22, 1.1], [-0.42, 1.6], [0.1, 1.68], [1.55, 1.65], [2.2, 1.14]], w - 0.02, SKLO, 0.32); shell(b, [[-0.5, 1.6], [0.05, 1.7], [1.6, 1.68], [1.95, 1.4], [1.6, 1.62], [0.1, 1.65]], w - 0.015, T.k, 0.32);
      for (const s of [-1, 1]) { const X = s * (w + 0.008), pas = (z0, z1, y0, y1, c, sk = 0) => { const P = [[X, y0, z0], [X, y0, z1], [X, y1, z1 + sk], [X, y1, z0 + sk]]; if (s < 0) b.quad(...P, c); else b.quad(P[3], P[2], P[1], P[0], c); }; const m1 = T.col ? 0x2c6b45 : MODRA, m2 = T.col ? 0xd8a92a : ZLTA; pas(-1.9, 2.2, 1.0, 1.1, m1); for (let i = 0; i < 6; i++) pas(0.42 + i * 0.27, 0.69 + i * 0.27, 0.56, 1.0, i % 2 ? m2 : m1, 0.2); pas(-2.2, -1.85, 0.8, 0.98, m2); for (const zz of [-0.3, 0.72]) b.box(s * (w - 0.1), 1.38, zz, 0.05, 0.5, 0.07, T.k); b.box(s * (w + 0.09), 1.14, -0.78, 0.2, 0.15, 0.1, T.k); b.box(s * (w - 0.24), 0.86, -2.3, 0.36, 0.11, 0.07, 0xf4f3e4); b.box(s * (w - 0.17), 0.98, 2.3, 0.28, 0.13, 0.07, 0xb01818); b.box(s * w, 0.45, 0, 0.05, 0.14, 1.95, 0x24272a); }
      b.box(0, 0.66, -2.31, 1.0, 0.26, 0.06, 0x17191b); b.box(0, 0.5, -2.345, 0.52, 0.11, 0.02, 0xf4f4f0); b.box(0, 0.78, 2.345, 0.52, 0.11, 0.02, 0xf4f4f0); wheels(b, w, [-1.38, 1.36], 0.36); mj = [1.76, 0.32]; tx = [T.col ? 1.5 : 1.12, 0.83, -0.42, w + 0.014];
    } else if (V === 1) { // sanitka
      const w = 1.0; shell(b, [[-2.75, 0.45], [-2.78, 1.0], [-2.05, 1.28], [-1.35, 2.15], [-1.0, 2.42], [2.75, 2.46], [2.8, 0.45]], w, T.k); b.quad([-0.86, 1.36, -2.02], [0.86, 1.36, -2.02], [0.8, 2.1, -1.42], [-0.8, 2.1, -1.42], SKLO); b.quad([-0.8, 2.1, -1.42], [0.8, 2.1, -1.42], [0.86, 1.36, -2.02], [-0.86, 1.36, -2.02], SKLO);
      for (const s of [-1, 1]) { b.box(s * w, 1.68, -0.95, 0.03, 0.6, 0.8, SKLO); b.box(s * (w + 0.004), 1.02, 0.2, 0.03, 0.26, 5.0, 0xd8301c); b.box(s * (w + 0.004), 1.2, 0.2, 0.03, 0.05, 5.0, 0xf4f4ee); b.box(s * 0.72, 0.9, -2.76, 0.32, 0.2, 0.05, 0xf4f3e4); b.box(s * 0.86, 1.1, 2.79, 0.14, 0.5, 0.05, 0xb01818); } wheels(b, w, [-1.75, 1.7], 0.36); mj = [2.52, -0.6]; tx = [2.0, 1.72, 1.1, w + 0.014];
    } else if (V === 3) { // odťahovka s plošinou, ložná plocha je 1,02 m nad zemou
      const w = 1.1; b.box(0, 1.5, -2.7, 2 * w, 1.75, 1.7, T.k); b.box(0, 1.85, -3.56, 2 * w - 0.3, 0.75, 0.04, SKLO); b.box(0, 0.75, -3.57, 2 * w, 0.35, 0.1, 0x2a2e32); b.box(0, 0.72, 0.6, 1.0, 0.24, 6.0, 0x2a2e32); b.box(0, 0.94, 1.2, 2 * w, 0.14, 5.4, 0x8b9196); b.box(0, 1.35, -1.6, 2 * w - 0.2, 0.7, 0.1, 0x5c6267); for (const s of [-1, 1]) { b.box(s * w, 1.85, -2.75, 0.03, 0.65, 1.1, SKLO); b.box(s * (w - 0.04), 1.06, 1.2, 0.08, 0.12, 5.4, T.k); b.box(s * 0.8, 0.95, -3.58, 0.34, 0.18, 0.05, 0xf4f3e4); b.box(s * 0.85, 0.8, 3.92, 0.3, 0.14, 0.05, 0xb01818); } wheels(b, w, [-2.5, 2.3], 0.46); mj = [2.44, -2.7]; tx = [1.4, 1.25, -2.72, w + 0.014];
    } else { // hasičské auto
      const w = 1.2; b.box(0, 1.75, -2.75, 2 * w, 2.1, 1.9, T.k); b.box(0, 1.85, 0.9, 2 * w, 2.3, 5.2, T.k); b.box(0, 2.15, -3.71, 2 * w - 0.3, 0.85, 0.04, SKLO); b.box(0, 0.8, -3.72, 2 * w, 0.4, 0.1, 0xf4f4ee); for (const s of [-1, 1]) { b.box(s * w, 2.15, -2.8, 0.03, 0.75, 1.3, SKLO); b.box(s * (w + 0.005), 0.92, 0, 0.03, 0.22, 7.2, 0xf4f4ee); for (let i = 0; i < 3; i++) b.box(s * (w + 0.004), 1.62, -0.75 + i * 1.6, 0.03, 0.95, 1.35, 0x9aa1a5); b.box(s * 0.85, 1.0, -3.73, 0.36, 0.2, 0.05, 0xf4f3e4); b.box(s * 0.45, 3.1, 0.9, 0.07, 0.09, 4.8, 0xc8ccce); } for (let i = 0; i < 12; i++) b.box(0, 3.1, -1.3 + i * 0.4, 0.9, 0.05, 0.05, 0xc8ccce); wheels(b, w, [-2.55, 2.1], 0.5); mj = [2.9, -2.7]; tx = [1.7, 2.6, 0.9, w + 0.02];
    }
    const dr = V === 0 && !T.col ? 15 : V === 1 ? 13 : V === 2 ? 14 : 0; if (dr) { const e = { 15: [1.6, -0.05, 1.12, 0.83, -0.42, 0.93], 13: [2.39, -0.95, 1.5, 1.45, 0.05, 1.03], 14: [3.08, -3.4, 1.1, 2.78, 1.3, 1.26] }[dr]; mj = [e[0], e[1]]; tx = [e[2], e[3], e[4], e[5]]; } const o = new THREE.Mesh(dr ? vozidlo(dr) : b.build(), this.m); o.castShadow = o.receiveShadow = true; g.add(o); for (const s of [-1, 1]) { const n = napis(T.nap, tx[0], V === 2 ? '#fff' : V ? '#c0261a' : '#17191b'); n.position.set(s * tx[3], tx[1], tx[2]); n.rotation.y = s * Math.PI / 2; g.add(n); }
    this.maj = [-1, 1].map((s) => { const k = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.11, 0.26), new THREE.MeshBasicMaterial({ color: T.oranz ? 0xffa015 : !V && !T.col && s > 0 ? 0xff2a22 : 0x2f7bff, fog: false })); k.position.set(s * 0.34, mj[0], mj[1]); g.add(k); return k; }); g.position.set(x, y, z); g.rotation.y = ry; return g;
  }
  /** voľné miesto na auto v okolí bodu, aspoň 6 m od koľají a mimo budov */
  miestoAuta(x, z) { const { net, world } = this.h, ine = this.h.ine ? this.h.ine() : [], pl = this.h.ploty ? this.h.ploty() : [], cez = (X, Z) => { if (cezPlot(pl, x, z, X, Z)) return true; for (let k = 1; k <= 12; k++) if (net.near(x + (X - x) * k / 12, z + (Z - z) * k / 12, 3) < 1.7) return true; return false; }; for (const prisne of [1, 0]) for (const r of [9, 13, 18, 24, 31]) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (net.near(X, Z, 12) < 6.5 || world.buildings.some((b) => Math.hypot(b.c[0] - X, b.c[1] - Z) < b.r + 3)) continue; if (ine.some((q) => Math.hypot(q[0] - X, q[1] - Z) < 8.5)) continue; const bl = world.blocked(X, Z, 5); if ((bl && bl(X, Z, 2.4)) || (prisne && cez(X, Z))) continue; return [X, Z]; } return null; }
  // ---------------------------------------------------------------- miesto pri vlaku
  /** vozeň, ktorého sa udalosť týka, a dvere, ktorými sa doň vchádza: { w, s, z, sch, F, von: [x, z] } */
  ciel(ktory) {
    if (this.d0) return this.vonku({ ...this.d0 }); const rus = this.k === 'dymrus'; // horí v rušni, nie vo vozni
    const { ces, net } = this.h, V = this.h.vlak(), body = this.h.loco(); let W = rus ? [] : V.prevoz(); const os = W.length > 0; if (!os && !rus) W = V.voz.filter((w) => w.G); if (!W.length) W = [{ G: body, sirka: 1.5, nakl: 1 }];
    const w = W[Math.max(0, Math.min(W.length - 1, ktory < 0 ? W.length + ktory : ktory))], z = ces.vl.get('ja'), D = !rus && z && z.D ? z.D : [], d0 = D.length ? D.filter((d) => d.w === w || d.w.G === w.G)[0] || D[D.length >> 1] : null; w.G.updateMatrixWorld(true); if (d0) { this.per = d0.p; return this.vonku({ w: d0.w, s: d0.s, z: d0.z, sch: d0.sch, F: d0.F }); }
    const sch = w.sirka || 1.41, v = new THREE.Vector3(), miesto = (s) => { let m = 0; for (const o of [3.2, 5, 8]) { v.set(s * o, 0, 0).applyMatrix4(w.G.matrixWorld); const y = ces.zem(v.x, v.z, w.G.position.y - 0.8); m += Math.min(6, net.near(v.x, v.z, 6)) - Math.min(4, Math.abs(y - w.G.position.y + 0.8)) * 0.8; } return m; }, s = miesto(1) >= miesto(-1) ? 1 : -1; this.per = null; return this.vonku({ w, s, z: os ? (w.dvere || [-11.2, 11.2])[0] : 0, sch, F: w.F || PODLAHA, nad: !os });
  }
  vonku(d) { d.von = this.pri(d, 1.5); return d; }
  /** bod vedľa vozňa: o metrov od boku, posun u pozdĺž */
  pri(d, o, u = 0) { d.w.G.updateMatrixWorld(true); const v = d.w.G.localToWorld(new THREE.Vector3(d.s * (d.sch + o), 0, d.z + u)); return [v.x, v.z]; }
  clen(o, vyb) { const c = new Clen(this.h, this.m, { uniforma: 0, ...o }, vyb); c.F = PODLAHA; this.L.push(c); return c; }
  uniforma(T, vyb = {}) { const c = this.clen(T.ob, { ...vyb, doplnky: spolu((b) => telo(b, T), vyb.doplnky) }), n = naChrbat(T.chrbat); if (!vyb.bezNapisu) c.g.add(n); return c; }
  /** auto príde po teréne, ak je tam kade; inak už stojí na mieste */
  prides(T, d) {
    const { ces, net, world } = this.h, R = d.cesta, m = R ? [R.x, R.z] : this.miestoAuta(...d.von); if (!m) { const v = this.pri(d, 13); this.A = { x: v[0], z: v[1] }; return; } const [X, Z] = m, y0 = d.w.G.position.y, y = ces.zem(X, Z, y0 - 0.8); this.A = { x: X, z: Z }; if (Math.abs(y - y0) > 7) return; const v = d.w.G.localToWorld(new THREE.Vector3(0, 0, 1)).sub(d.w.G.position).setY(0).normalize();
    let S = R ? R.S : null; if (!S) for (const k of [1, -1]) { let ok = true; const bl = world.blocked(X + v.x * k * 24, Z + v.z * k * 24, 30); for (let i = 1; i <= 12 && ok; i++) { const x = X + v.x * k * i * 4, z = Z + v.z * k * i * 4, h = ces.zem(x, z, y); if (net.near(x, z, 6) < 4.5 || (bl && bl(x, z, 1.8)) || Math.abs(h - y) > 0.5 + i * 0.45 || (world.land && world.land.vDome(x, z, 1.6))) ok = false; } if (ok) { S = [v.x * k, v.z * k]; break; } }
    const a = S ? Math.atan2(S[0], S[1]) + (T.oranz ? Math.PI : 0) /* odťahovka cúva plošinou k vraku */ : Math.atan2(-(d.von[0] - X), -(d.von[1] - Z)) + 0.9; const g = this.auto(T, X, y, Z, a); this.G.add(g); Object.assign(this.A, { g, a, S, k: S ? 0 : 1, kam: 1 }); this.posun(0); for (const q of this.maj || []) { const z = new THREE.Mesh(new THREE.CircleGeometry(1.5, 18), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: q.material.color.clone() } }, vertexShader: 'varying vec2 u; void main(){ u=position.xy/1.5; vec4 p=modelViewMatrix*vec4(0.0,0.0,0.0,1.0); p.xy+=position.xy; gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform vec3 c; varying vec2 u; void main(){ float d=max(0.0,1.0-length(u)); gl_FragColor=vec4(c*d*d*0.75,1.0); }' })); z.frustumCulled = false; q.add(z); }
  }
  posun(dt) { const A = this.A; if (!A || !A.g || !A.S) return; const { ces } = this.h; A.k = Math.max(0, Math.min(1, A.k + Math.sign(A.kam - A.k) * dt / 6)); const e = 1 - (1 - A.k) ** 2, r = 48 * (1 - e), x = A.x + A.S[0] * r, z = A.z + A.S[1] * r, y = ces.zem(x, z, A.g.position.y), y2 = ces.zem(x - A.S[0] * 1.6, z - A.S[1] * 1.6, y), y1 = ces.zem(x + A.S[0] * 1.6, z + A.S[1] * 1.6, y); A.g.position.set(x, (y1 + y2) / 2, z); A.g.rotation.order = 'YXZ'; A.g.rotation.x = Math.atan2(y2 - y1, 3.2) * (this.tim === 'odtah' ? -1 : 1); if (A.kam === 0 && A.k === 0) A.g.visible = false; }
  /** k = kľúč udalosti */
  prid(tim, st, k = '', d0 = null) {
    this.reset(); this.vrt = null; this.d0 = d0; const T = this.T = TIM[tim]; this.G = new THREE.Group(); this.h.scene.add(this.G); this.t = 0; this.k = k; this.tim = tim; const d = this.d = this.ciel({ dieta: -1, porod: 2, drogy: 1, zlodej: 1, infarkt: 1, unik: 1, pasovane: 0, vozne: 1, dym: this.kdeDym ?? 1 }[k] ?? 0);
    this.prides(T, d); this.faza = 'prichod'; this.scenar = this['s_' + k] ? k : { policia: 'hliadka', zachranka: 'infarkt', hasici: 'dym', colnici: 'pasovane' }[tim]; if (!this.per && !d.nad) this.h.ces.navyse = this.nav = [{ ...d, tv: 0 }];
  }
  /** člen vystúpi z auta v poradí i a ide k bodu */
  zAuta(c, i, kam, r) { const A = this.A, y = this.d.w.G.position.y - 0.8, a = A.g ? A.g.rotation.y : 0, s = i % 2 ? 1 : -1, x = A.x + Math.cos(a) * s * 1.6 - Math.sin(a) * (i > 1 ? 1 : -0.6), z = A.z - Math.sin(a) * s * 1.6 - Math.cos(a) * (i > 1 ? 1 : -0.6); c.na(x, z, y); c.dom = [x, z]; c.cakaj(0.25 + i * 0.35); if (kam) c.chod(kam[0], kam[1], r); return c; }
  domov(c, r) { return c.chod(...(c.dom || [this.A.x, this.A.z]), r).zmiz(); }
  vPraci() { if (this.faza === 'nastup') this.faza = 'pracuje'; }
  /** prechádza vozňom a prezerá sedadlá, kým sa zásah neskončí */
  prehliadka(c, od) { const z = [-9, -5.5, -2, 1.5, 5, 8.6], D = this.d; let i = od; const dalej = () => { if (this.faza === 'odchod') return; if (!D.w.t || !D.w.t.m.os) { c.cakaj(1, 'hlada').robi(dalej); return; } c.vozen(z[i % 6]).cakaj(1.4 + Math.random() * 1.6, 'hlada', undefined).robi(() => { i += 1 + nah(2); dalej(); }); }; dalej(); }
  otoc(c, k) { return Math.atan2(-(k[0] - c[0]), -(k[1] - c[1])); }

  // ---------------------------------------------------------------- scenáre: s_ = príchod a práca, o_ = odchod
  s_hliadka() {
    const { d, T } = this, C = [0, 1, 2].map((i) => this.uniforma(T, i === 1 ? { nastroj: baterka } : {})), von = this.pri(d, 1.9, 1.3); C.forEach((c, i) => { this.zAuta(c, i, i < 2 ? this.pri(d, 1.4 + i * 0.8, i * 0.4) : von, 1.9); if (i < 2 && !d.nad) c.dvere(d, 1).robi(() => { this.vPraci(); this.prehliadka(c, i * 2); }); else if (i < 2) c.robi(() => { this.vPraci(); this.obchodz(c, i); }); else c.cakaj(9999, 'straz', this.otoc(von, [this.A.x, this.A.z])); }); this.C = C;
  }
  o_hliadka(pod) {
    const { d, C } = this, dv = d.nad ? null : d; if (pod) { const o = CIV[nah(3)], p = (this.P = this.clen(o)); p.vzdy = 'puta'; const A = C[0]; if (dv) { p.voz = d.w; p.lz = A.voz ? A.lz : d.z; p.lx = 0; p.g.visible = true; } else p.na(...this.pri(d, 1.2)); p.dom = C[0].dom; }
    const rad = pod ? [C[0], this.P, C[1]] : [C[0], C[1]]; rad.forEach((c, i) => { const bol = c.voz; c.zrus(); if (bol && dv) c.vozen(d.z).cakaj(i * 1.7).dvere(d, -1); else c.cakaj(i * 1.1); c.chod(...this.pri(d, 1.5)); this.domov(c, 1.35); }); C[2].zrus().cakaj(rad.length * 1.7 + 1, 'straz'); this.domov(C[2]); if (this.pes) this.pes.von = 1;
  }
  /** hľadaný terorista: dvojice so štítom a prilbami idú naraz k obom dverám */
  s_hrozba() {
    const { d } = this, V = { ob: { hore: 0x15181b, dole: 0x15181b, ciapka: 0 }, plecia: 0x2a2e32, chrbat: 'POLÍCIA' }, dr = { ...d, z: d.nad ? d.z : (d.w.dvere || [-11.2, 11.2]).slice(-1)[0] }; if (!d.nad && dr.z !== d.z) (this.h.ces.navyse || (this.h.ces.navyse = [])).push({ ...dr, tv: 0 });
    this.C = [0, 1, 2, 3].map((i) => { const c = this.uniforma(V, { doplnky: spolu(vesta, prilba(0x1b1f23)), nastroj: i % 2 ? null : stit }), D = i < 2 ? d : dr; c.D = D; c.r = 2.6; if (!(i % 2)) c.vzdy = 'nesie'; this.zAuta(c, i, this.pri(D, 1.3 + (i % 2) * 0.9), 2.6); c.cakaj(1.6 - (i % 2) * 0.3); if (!D.nad) c.dvere(D, 1).robi(() => { this.vPraci(); this.prehliadka(c, i < 2 ? 1 : 4); }); else c.robi(() => { this.vPraci(); this.obchodz(c, i); }); return c; });
  }
  o_hrozba() { const { C, d } = this, p = (this.P = this.clen(CIV[2])); p.vzdy = 'puta'; if (!d.nad) { p.voz = d.w; p.lz = C[0].voz ? C[0].lz : 0; p.g.visible = true; } else p.na(...this.pri(d, 1.2)); p.dom = C[0].dom; [C[0], p, C[1], C[2], C[3]].forEach((c, i) => { const D = c.D || d, bol = c.voz; c.zrus(); if (bol && !D.nad) c.vozen(D.z).cakaj((i < 3 ? i : i - 2.5) * 1.6).dvere(D, -1); c.chod(...this.pri(D, 1.5)); this.domov(c, 1.7); }); }
  s_dieta() { const { d, T } = this, c = this.uniforma(T), b = this.uniforma(T), v = this.pri(d, 2.2, 1.6); this.C = [c, b]; this.zAuta(c, 0, this.pri(d, 1.4)); if (!d.nad) c.dvere(d, 1).robi(() => this.vPraci()).vozen(5); else c.robi(() => this.vPraci()); c.cakaj(9999, 'klaci'); this.zAuta(b, 1, v).cakaj(9999, 'mava', this.otoc(v, d.von)); }
  o_dieta() { const { d, C } = this, p = this.clen({ hore: 0x2a7ac4, dole: 0x2f3a4c, ciapka: 0x141518 }, { m: 0.64 }); if (!d.nad) { p.voz = d.w; p.lz = 5; p.lx = 0.2; p.g.visible = true; } else p.na(...this.pri(d, 1.2)); [C[0], p].forEach((c, i) => { const bol = c.voz; c.zrus(); if (bol) c.vozen(d.z).cakaj(i * 0.9).dvere(d, -1); c.r = 1.1; c.dom = [C[0].dom[0] + i * 0.5, C[0].dom[1] + i * 0.3]; c.chod(...this.pri(d, 1.5, i * 0.5)); this.domov(c, 1.1); }); C[1].zrus().cakaj(4, 'mava'); this.domov(C[1]); }
  /** slávny spevák: polícia drží uličku, fanúšikovia jasajú a fotia */
  s_vip() {
    const { d, T } = this; this.C = [0, 1].map((i) => { const c = this.uniforma(T), v = this.pri(d, 2.6, i ? 1.7 : -1.7); this.zAuta(c, i, v).cakaj(9999, 'straz', this.otoc(v, this.pri(d, 9))); return c; }); this.fan = [...Array(9)].map((_, i) => { const u = (i - 4) * 0.95, v = this.pri(d, 4.2 + Math.abs(i - 4) * 0.22 + (i % 2) * 0.7, u + (u >= 0 ? 1 : -1)), c = this.clen({ hore: [0xc4231d, 0x2a7ac4, 0xe0b52a, 0x7a3a8a, 0x2f8a5a][i % 5], dole: 0x2b3440, ciapka: 0, vlasy: [0x2a1c14, 0xb08a50, 0x7a3a1c][i % 3] }); c.na(...v); c.dom = this.pri(d, 16, u * 2.4); c.cakaj(9999, 'jasa', this.otoc(v, d.von)); return c; });
    const s = (this.P = this.clen({ hore: 0xe8e4da, dole: 0x15171a, ciapka: 0, vlasy: 0x16120f })); s.dom = this.C[0].dom; const v = this.pri(d, 2.9); if (!d.nad) { s.voz = d.w; s.lz = d.z; s.lx = 0; s.cakaj(4).robi(() => { s.g.visible = true; }).dvere(d, -1); } else s.na(...this.pri(d, 1.2)); s.chod(...v, 1).robi(() => this.vPraci()).cakaj(9999, 'mava', this.otoc(d.von, this.pri(d, 9)));
  }
  o_vip() { this.P.zrus(); this.domov(this.P); this.C.forEach((c, i) => { c.zrus().cakaj(1 + i); this.domov(c); }); this.fan.forEach((c, i) => { c.zrus().cakaj(2 + i * 0.4, 'mava'); this.domov(c); }); }
  /** mládež na vozňoch: po jednom zlezú a hliadka ich odvedie */
  s_vozne() {
    const { d, T } = this, g = d.w.t && d.w.t.telo; let h = 3; if (g) { if (!g.boundingBox) g.computeBoundingBox(); h = Math.min(4.4, g.boundingBox.max.y); } this.mla = [0, 1, 2].map((i) => { const od = [0.2 - i * 0.2, h, (i - 1) * 2.2], c = this.clen(CIV[i]), p = c.svet(d.w, ...od); c.x = p.x; c.y = p.y; c.z = p.z; c.a = i * 2; c.strecha = 1; c.g.visible = true; c.cakaj(9999, 'jasa'); c.od = od; return c; });
    this.C = [0, 1].map((i) => { const c = this.uniforma(T), v = this.pri(d, 2.6, i ? 2.6 : -2.6); this.zAuta(c, i, v, 1.9).robi(() => { if (i) return; this.vPraci(); this.mla.forEach((m, j) => { const x = this.pri(d, 1.7, (j - 1) * 1.1); m.zrus().cakaj(2 + j * 5, 'volny').zlez(d.w, m.od, ...x).robi(() => { m.strecha = 0; }).cakaj(9999, 'puta', this.otoc(d.von, this.pri(d, 6))); }); }).cakaj(9999, i ? 'straz' : 'mava', this.otoc(v, d.von)); return c; });
  }
  o_vozne() { this.mla.forEach((m, i) => { const hore = m.strecha; m.zrus(); if (hore) m.zlez(this.d.w, m.od, ...this.pri(this.d, 1.7)).robi(() => { m.strecha = 0; }); m.dom = this.C[0].dom; m.vzdy = 'puta'; m.cakaj(0.8 + i * 1.3); this.domov(m, 1.3); }); this.C.forEach((c, i) => { c.zrus().cakaj(i ? 5 : 0.2); this.domov(c, 1.3); }); }
  /** colníci svietia do vozňov a chodia popri vlaku */
  obchodz(c, i) { const { d } = this; let n = i; const dalej = () => { if (this.faza === 'odchod') return; const u = [-5, 3, -1.5, 6][n++ % 4] + (i ? 7 : 0), v = this.pri(d, 0.9, u); c.chod(...this.pri(d, 1.5, u), 1.1).cakaj(3 + Math.random() * 2, n % 3 ? 'hlada' : 'klaci', this.otoc(this.pri(d, 1.5, u), v)).robi(dalej); }; dalej(); }
  /** po zrážke: policajti obchádzajú vlak a zapisujú okolnosti */
  /** po zrážke: jeden policajt fotí vlak zo všetkých strán, druhý meria brzdnú dráhu, tretí pri kabíne vypočúva rušňovodiča */
  s_zrazka() {
    const { d, T } = this, C = (this.C = [0, 1, 2].map((i) => this.uniforma(T, { nastroj: i === 1 ? (b) => b.rod([0, -0.56, -0.02], [0, -1.32, -0.28], 0.012, 0xe8c21c, 5).geo(new THREE.TorusGeometry(0.15, 0.018, 5, 14).rotateY(Math.PI / 2), 0x1b1d1f, new THREE.Matrix4().setPosition(0, -1.36, -0.3)) : i === 0 ? (b) => b.box(0, -0.58, -0.05, 0.13, 0.09, 0.08, 0x16181a) : (b) => b.box(0, -0.58, -0.08, 0.17, 0.012, 0.23, 0xf1f1ec) }))), P = (o, u) => { const v = this.pri(d, o, u); return o > 0.8 && this.h.net.near(v[0], v[1], 6) < d.sch + Math.min(o, 1.2) ? this.pri(d, 0.75, u) : v; } /* pri vedľajšej koľaji ostávajú medzi koľajami */, kon = () => this.faza === 'odchod';
    let n = 0; const foti = () => { if (kon()) return; const u = [0, 5.5, 8.5, 2.5, -4, -8][n % 6], v = P(2.3 + (n % 2) * 0.8, u); n++; C[0].chod(...v, 1.3).cakaj(1.1, 'foti', this.otoc(v, P(0, u))).robi(() => { if (this.ef && C[0].g.visible) this.ef.daj('blesk', [C[0].x, C[0].y + 1.55, C[0].z], [0, 0, 0], 1, 0, 0); }).cakaj(0.9, 'foti', this.otoc(v, P(0, u))).robi(foti); }; this.zAuta(C[0], 0, P(2.3, 0)); C[0].robi(() => { this.vPraci(); foti(); });
    let m = 0; const meria = () => { if (kon()) return; const u = m++ % 2 ? 1 : -26; C[1].chod(...P(1.3, u), 1.15).cakaj(3.2, 'klaci').robi(meria); }; C[1].vzdy = 'meria'; this.zAuta(C[1], 1, P(1.3, 1)); C[1].robi(meria); const v = P(1.7, 0.4); this.zAuta(C[2], 2, v); C[2].robi(() => this.vPraci()).cakaj(9999, 'zapisuje', this.otoc(v, P(0, 0.4)));
  }
  o_zrazka() { this.C[1].vzdy = null; this.o_pasovane(); }
  s_pasovane() { const { d, T } = this; this.C = [0, 1, 2].map((i) => { const c = this.uniforma(T, { nastroj: i < 2 ? baterka : null }); this.zAuta(c, i, this.pri(d, 1.6, i * 2 - 2)); if (i < 2) c.robi(() => { this.vPraci(); this.obchodz(c, i); }); else c.cakaj(9999, 'nesie', this.otoc(this.pri(d, 1.6), d.von)); return c; }); }
  o_pasovane() { this.C.forEach((c, i) => { c.zrus().cakaj(i * 0.7); this.domov(c); }); }

  /** záchranári: s nosidlami k dverám, dnu, von s pacientom a k sanitke */
  s_infarkt() { this.nosidla(); }
  s_porod() { this.nosidla(); }
  nosidla() {
    const { d, T } = this, N = (this.N = new THREE.Group()), b = new Builder(), p = new Builder(); b.box(0, 0.78, 0, 0.56, 0.1, 1.9, 0xe98a1c).box(0, 0.84, -0.72, 0.46, 0.08, 0.36, 0xf4f4ee); for (const s of [-1, 1]) { b.rod([s * 0.27, 0.8, -1.05], [s * 0.27, 0.8, 1.05], 0.018, 0xb9bec2, 6); for (const z of [-0.75, 0.75]) b.rod([s * 0.25, 0.74, z], [s * 0.25, 0.1, z * 1.05], 0.016, 0xb9bec2, 6).rod([s * 0.23, 0.08, z * 1.05], [s * 0.27, 0.08, z * 1.05], 0.08, 0x17191b, 10); }
    p.geo(new THREE.SphereGeometry(1, 12, 8), this.k === 'porod' ? 0xe9b8c4 : 0x9ec4d8, new THREE.Matrix4().makeScale(0.25, 0.15, 0.72).setPosition(0, 0.9, 0.22)); p.geo(new THREE.SphereGeometry(0.1, 12, 8), 0xe8b896, new THREE.Matrix4().setPosition(0, 0.95, -0.68)); p.geo(new THREE.SphereGeometry(0.105, 12, 8), 0x4a3020, new THREE.Matrix4().makeScale(1, 0.9, 1).setPosition(0, 0.965, -0.71)); if (this.k === 'porod') p.geo(new THREE.SphereGeometry(1, 10, 7), 0xf6f3ec, new THREE.Matrix4().makeScale(0.1, 0.09, 0.2).setPosition(0.05, 1.08, -0.2)).geo(new THREE.SphereGeometry(0.055, 10, 7), 0xf0c6a6, new THREE.Matrix4().setPosition(0.05, 1.11, -0.42));
    const P = (N.pac = new THREE.Mesh(p.build(), this.m)); P.visible = false; const M = new THREE.Mesh(b.build(), this.m); M.castShadow = P.castShadow = true; N.add(M, P); this.G.add(N); const st = this.pri(d, 2.5), st2 = this.pri(d, 2.5, 2.2);
    this.C = [0, 1, 2].map((i) => this.uniforma(T, i === 2 ? { nastroj: kufrik(0xd8301c) } : {})); const [a, c, l] = this.C; this.zAuta(a, 0, st, 1.7); this.zAuta(c, 1, st2, 1.7); this.zAuta(l, 2, this.pri(d, 1.4), 2.1); a.vzdy = c.vzdy = 'tlaci'; this.nes = [a, c]; const dnu = (q, i) => { q.robi(() => { q.vzdy = 0; if (this.nes) { this.nes = null; } }).chod(...this.pri(d, 1.4)); if (!d.nad) q.dvere(d, 1).vozen(d.z > 0 ? 6 - i : -6 + i); q.cakaj(9999, i ? 'klaci' : 'praca'); }; l.cakaj(0.3); if (!d.nad) l.dvere(d, 1).vozen(d.z > 0 ? 5 : -5); l.robi(() => this.vPraci()).cakaj(9999, 'klaci'); dnu(a, 0); c.cakaj(1.6); dnu(c, 1);
  }
  o_infarkt() {
    const { d, C, N } = this, [a, c, l] = C, st = this.pri(d, 2.5), st2 = this.pri(d, 2.5, 2.2); [a, c, l].forEach((q, i) => { const bol = q.voz; q.zrus(); q.vzdy = i < 2 ? 'nesie' : 0; if (bol) q.vozen(d.z).cakaj(i * 1.7).dvere(d, -1); }); a.chod(...st, 1.2).cakaj(4.6, 'praca'); c.chod(...st2, 1.2).robi(() => { N.pac.visible = true; }).cakaj(1.2, 'praca').robi(() => { a.zrus(); this.nes = [a, c]; a.vzdy = c.vzdy = 'tlaci'; const v = this.vrt || [this.A.x, this.A.z]; a.chod(...v, 1.35).robi(() => { N.visible = false; this.nes = null; }); c.chod(...v, 1.3); if (this.vrt) { /* pacienta prevzal vrtuľník */ a.vzdy = c.vzdy = 'tlaci'; a.robi(() => { a.vzdy = c.vzdy = 0; }); this.domov(a, 1.6); this.domov(c, 1.6); } else { a.zmiz(); c.zmiz(); } }); l.cakaj(2); this.domov(l);
  }
  o_porod() { this.o_infarkt(); }
  /** cestujúcemu prišlo zle: jeden záchranár s kufríkom ho ošetrí na mieste */
  s_lekar() { const { d, T } = this, c = this.uniforma(T, { nastroj: kufrik(0xd8301c) }), b = this.uniforma(T), v = this.pri(d, 2.4, 1.4); this.C = [c, b]; this.zAuta(c, 0, this.pri(d, 1.4), 2); if (!d.nad) c.dvere(d, 1).vozen(d.z > 0 ? 4 : -4); c.robi(() => this.vPraci()).cakaj(9999, 'klaci'); this.zAuta(b, 1, v).cakaj(9999, 'nesie', this.otoc(v, d.von)); }
  o_lekar() { this.C.forEach((c, i) => { const bol = c.voz; c.zrus(); if (bol) c.vozen(this.d.z).dvere(this.d, -1); c.cakaj(i * 2); this.domov(c); }); }

  /** hasiči: hadica od auta, dvaja s prúdnicou hasia podvozok, ďalší kontroluje kolesá */
  s_dym() {
    const { d, T } = this, V = { doplnky: spolu(prilba(0xe0c41c), flasa) }; this.C = [0, 1, 2, 3].map((i) => this.uniforma({ ...T, ob: { ...T.ob, ciapka: 0 } }, { ...V, nastroj: i === 0 ? prudnica : null, bezNapisu: 1 })); const [a, b, c, e] = this.C, oh = this.ohnisko(), u = (oh.lz - d.z), s1 = this.pri(d, 4.4, u + 0.6), s2 = this.pri(d, 5.4, u + 1.5), k = this.pri(d, 0.5, u);
    this.had = { od: null, a, b, t: 0 }; this.zAuta(a, 0, s1, 2.1).robi(() => { this.vPraci(); this.hasia = 1; }).cakaj(9999, 'hadica', this.otoc(s1, k)); this.zAuta(b, 1, s2, 2).cakaj(9999, 'hadica', this.otoc(s2, k)); this.zAuta(c, 2).cakaj(9999, 'praca'); const s3 = this.pri(d, 1.7, u - 3.4); this.zAuta(e, 3, s3, 1.8).cakaj(9999, 'hlada', this.otoc(s3, k));
  }
  o_dym() { this.hasia = 0; const { d, C } = this, oh = this.ohnisko(), v = this.pri(d, 1.1, oh.lz - d.z + 0.8); C[3].zrus().chod(...v).cakaj(2.4, 'klaci', this.otoc(v, this.pri(d, 0.2, oh.lz - d.z))); this.domov(C[3], 1.7); C.slice(0, 3).forEach((c, i) => { c.zrus().cakaj(1.2 + i * 0.6); this.domov(c, 1.6); }); }
  /** únik látky: hasiči v ochranných oblekoch utesnia ventil, tretí riedi únik vodou */
  s_unik() {
    const { d } = this, OB = { ob: { hore: 0xd9dd2a, dole: 0xd9dd2a, ciapka: 0, topanky: 0x1c1c1c, vlasy: 0xd9dd2a }, plecia: 0xd9dd2a, chrbat: 'HASIČI' }, V = { doplnky: spolu(prilba(0xd9dd2a, 0x2b3a44), (b) => b.box(0, 1.22, 0.19, 0.3, 0.46, 0.16, 0xc9cd22)), bezNapisu: 1 }; this.C = [0, 1, 2].map((i) => this.uniforma(OB, { ...V, nastroj: i === 2 ? prudnica : i ? kufrik(0x3a3f44) : null })); const k = this.pri(d, 0.2);
    this.C.forEach((c, i) => { const v = i < 2 ? this.pri(d, 0.75, i * 1.1 - 0.5) : this.pri(d, 5, 2.2); this.zAuta(c, i, v, 1.5); if (i === 2) { this.had = { a: c, b: c, t: 0 }; c.robi(() => { this.hasia = 1; }).cakaj(9999, 'hadica', this.otoc(v, k)); } else c.robi(() => this.vPraci()).cakaj(9999, i ? 'praca' : 'klaci', this.otoc(v, k)); });
  }
  o_unik() { this.hasia = 0; this.C.forEach((c, i) => { c.zrus().cakaj(0.6 + i * 0.7); this.domov(c); }); }

  /** auto po zrážke na priecestí: dvaja pracujú pri ňom, tretí stráži s hadicou, štvrtý prezerá okolie */
  s_vrak() {
    const { d, T } = this, V = { doplnky: spolu(prilba(0xe0c41c), flasa), bezNapisu: 1 }; this.C = [0, 1, 2, 3].map((i) => this.uniforma({ ...T, ob: { ...T.ob, ciapka: 0 } }, { ...V, nastroj: i === 2 ? prudnica : i === 1 ? kufrik(0x3a3f44) : null })); const k = this.pri(d, -1);
    this.C.forEach((c, i) => { const v = [this.pri(d, 0.5, 0.9), this.pri(d, 0.6, -1.2), this.pri(d, 4.2, 1.8), this.pri(d, 2.4, -4.2)][i]; this.zAuta(c, i, v, 1.9); if (!i) c.robi(() => this.vPraci()); if (i === 2) this.had = { a: c, b: c, t: 0 }; c.cakaj(9999, ['praca', 'klaci', 'hadica', 'hlada'][i], this.otoc(v, k)); });
  }
  o_vrak() { this.C.forEach((c, i) => { c.zrus().cakaj(0.6 + i * 0.7); this.domov(c, 1.6); }); }

  /** odťahovka: pracovník zaháči vrak a stojí pri ňom, vrak na plošinu presúva src/nehody.js */
  s_odtah() { const { d, T } = this, c = this.uniforma(T), k = this.pri(d, -1), v = this.pri(d, 0.9, 1.4); this.C = [c]; this.zAuta(c, 0, v, 1.6); c.cakaj(2.5, 'klaci', this.otoc(v, k)).robi(() => this.vPraci()).cakaj(9999, 'hlada', this.otoc(v, k)); }
  o_odtah() { this.C[0].zrus(); this.domov(this.C[0], 1.8); }

  /** servisák pri poruche: technik kľačí pri podvozku alebo robí pri skrini, druhý podáva náradie */
  s_servis() { const { d, T } = this, c = this.uniforma(T, { nastroj: (b) => b.rod([0, -0.52, -0.02], [0, -0.9, -0.1], 0.017, 0xaeb4b8, 7) }), e = this.uniforma(T, { nastroj: kufrik(0xc42b24) }), k = this.pri(d, 0), v = this.pri(d, 0.55), w = this.pri(d, 1.5, 1.5); this.C = [c, e]; this.zAuta(c, 0, v, 1.9).robi(() => this.vPraci()); const rob = () => { if (this.faza !== 'odchod') c.cakaj(6, 'klaci', this.otoc(v, k)).cakaj(4, 'praca', this.otoc(v, k)).robi(rob); }; rob(); this.zAuta(e, 1, w, 1.7).cakaj(9999, 'hlada', this.otoc(w, k)); }
  o_servis() { this.C.forEach((c, i) => { c.zrus().cakaj(i * 0.8); this.domov(c, 1.6); }); }

  /** evakuácia vlaku, ktorý sa na trati nedá opraviť: hasiči stoja pri dverách, ľudia po jednom vystúpia a čakajú bokom od koľaje */
  s_evak() {
    const { d, T } = this, { net } = this.h, C = (this.C = [0, 1].map((i) => { const c = this.uniforma({ ...T, ob: { ...T.ob, ciapka: 0 } }, { doplnky: prilba(0xe0c41c), bezNapisu: 1 }), v = this.pri(d, 1.5, i ? 1.3 : -1.3); this.zAuta(c, i, v, 1.9).robi(() => this.vPraci()).cakaj(9999, i ? 'mava' : 'nesie', this.otoc(v, this.pri(d, 0))); return c; })); void C;
    let o = 6; for (; o < 15; o++) { const a = this.pri(d, o), b = this.pri(d, o + 3); if (net.near(...a, 8) > 5 && net.near(...b, 8) > 5) break; } let cez = o > 14; for (let q = 3; q < o; q += 0.7) if (net.near(...this.pri(d, q), 4) < 1.5) cez = true; /* cez susednú koľaj ľudia nejdú, počkajú pozdĺž vlaku */ const n = 13; this.ev = [...Array(n)].map((_, i) => { const dt = i % 5 === 3, c = this.clen({ hore: [0xc4231d, 0x2a7ac4, 0xe0b52a, 0x7a3a8a, 0x2f8a5a, 0x5a4a3a][i % 6], dole: [0x2b3440, 0x3a3228, 0x24324a][i % 3], ciapka: 0, vlasy: [0x2a1c14, 0xb08a50, 0x7a3a1c, 0x9a958c][i % 4] }, dt ? { m: 0.66 } : {}), v = cez ? this.pri(d, 1.15 + (i % 2) * 0.55, (i - 6) * 1.1 + (i < 6 ? -1.6 : 1.6)) : this.pri(d, o + (i / 5 | 0) * 1.15, (i % 5 - 2) * 1.25 + (i % 2) * 0.3); if (d.nad) c.na(...this.pri(d, 1.2)); else { c.voz = d.w; c.lz = d.z; c.lx = 0; } c.dom = this.C[0].dom; c.cakaj(7 + i * 2.1); if (!d.nad) c.robi(() => { c.g.visible = true; }).dvere(d, -1); c.r = dt ? 1.0 : 1.2; c.chod(...this.pri(d, 1.9)).chod(...v).cakaj(9999, i % 4 === 1 ? 'hlada' : 'volny', this.otoc(v, this.pri(d, 0, (i % 5 - 2) * 3))); return c; });
  }
  o_evak() { [...this.ev, ...this.C].forEach((c, i) => { c.zrus().cakaj(i * 0.3); this.domov(c, 1.4); }); }

  /** posila po rozhodnutí rušňovodiča: psovod, pyrotechnik, ďalšia hliadka alebo krabice pri colníkoch */
  posila() {
    if (!this.G || this.faza === 'odchod') return; const { d, k, T } = this; if (k === 'drogy') { const c = this.uniforma(T); this.zAuta(c, 1, this.pri(d, 1.5), 2.2); if (!d.nad) c.dvere(d, 1).robi(() => this.prehliadka(c, 3)); this.C.push(c); this.psik(c); }
    else if (k === 'hrozba') { const c = this.uniforma({ ob: { hore: 0x4a5236, dole: 0x4a5236, ciapka: 0 }, plecia: 0x4a5236, chrbat: 'PYROTECHNIK' }, { doplnky: spolu(prilba(0x4a5236), (b) => b.box(0, 1.15, 0, 0.48, 0.62, 0.38, 0x515a3c).box(0, 1.5, 0, 0.36, 0.14, 0.32, 0x515a3c)) }); c.D = d; this.zAuta(c, 1, this.pri(d, 1.5), 1.2); if (!d.nad) c.dvere(d, 1).vozen(0); c.cakaj(9999, 'klaci'); this.C.push(c); }
    else if (k === 'zlodej') { const c = this.uniforma(T); this.zAuta(c, 1, this.pri(d, 1.5), 2.2); if (!d.nad) c.dvere(d, 1).robi(() => this.prehliadka(c, 4)); this.C.push(c); } else if (k === 'pasovane') this.krab = 0;
  }
  odidiPosila() { for (const c of this.C.slice({ drogy: 3, zlodej: 3, hrozba: 4 }[this.k] || 99)) { const D = this.d, bol = c.voz; c.zrus().cakaj(5.5); if (bol) c.vozen(D.z).dvere(D, -1); this.domov(c); } }
  psik(c) { const b = new Builder(), H = 0x5a4028, C = 0x1d1916; b.geo(new THREE.SphereGeometry(1, 10, 7), H, new THREE.Matrix4().makeScale(0.13, 0.15, 0.33).setPosition(0, 0.5, 0)); b.geo(new THREE.SphereGeometry(1, 10, 7), C, new THREE.Matrix4().makeScale(0.12, 0.09, 0.26).setPosition(0, 0.58, 0.03)); b.geo(new THREE.SphereGeometry(0.105, 10, 7), H, new THREE.Matrix4().setPosition(0, 0.72, -0.36)); b.box(0, 0.69, -0.48, 0.08, 0.075, 0.16, C); for (const s of [-1, 1]) { b.box(s * 0.06, 0.84, -0.33, 0.045, 0.1, 0.03, C); for (const z of [-0.2, 0.22]) b.rod([s * 0.08, 0.45, z], [s * 0.08, 0.02, z - 0.02], 0.03, H, 6); } b.rod([0, 0.55, 0.3], [0, 0.42, 0.56], 0.03, C, 6); b.box(0, 0.55, -0.1, 0.29, 0.07, 0.16, 0xd9dd2a); const g = new THREE.Mesh(b.build(), this.m); g.castShadow = true; g.rotation.order = 'YXZ'; this.h.scene.add(g); this.G.add(g); this.pes = { g, c, x: c.x, z: c.z, y: c.y }; }

  // ---------------------------------------------------------------- dym a únik ešte počas jazdy
  /** ohnisko pod vozňom vo svete: { P, lz } */
  ohnisko(rus) { const V = this.h.vlak(), W = rus ? [] : V.voz.filter((w) => w.G), w = this.d && this.d.w ? this.d.w : W[Math.min(W.length - 1, 1)] || { G: this.h.loco() }, lz = this.d ? this.d.z * 0.6 : 0; const v = w.G.localToWorld(new THREE.Vector3((this.d ? this.d.s : 1) * 0.75, 0.62, lz)); return { P: [v.x, v.y, v.z], lz }; }
  /** volá sa z udalostí každý snímok; u = práve bežiaca udalosť */
  /** iskry od zaseknutej brzdy a tráva, ktorá sa za vlakom chytá; T0 = ohniská pri trati, najviac 6 */
  iskri(dt) {
    const o = this.ohnisko().P, v = Math.abs(this.h.S ? this.h.S.v : 0), L = (this.T0 ||= []), q = L[L.length - 1]; if (v > 0.5) this.ef.daj('iskry', [o[0], o[1] - 0.3, o[2]], [0, 1.4, 0], Math.min(90, 20 + v * 4) * dt, 1.8, 0.1);
    if (v > 3 && (!q || Math.hypot(q[0] - o[0], q[2] - o[2]) > 45)) { const w = this.h.vlak().voz.filter((x) => x.G)[1] || this.h.vlak().voz[0], G = (w && w.G) || this.h.loco(), r = G.localToWorld(new THREE.Vector3(3.3, 0, 0)); if (this.h.net.near(r.x, r.z, 3) > 1.8) L.push([r.x, this.h.ces.zem(r.x, r.z, o[1] - 0.8), r.z]); if (L.length > 6) L.shift(); } this.horiTrava(dt, 0);
  }
  horiTrava(dt, p) { for (const q of this.T0 || []) { const s = Math.max(0, 1 - p * 1.3); if (s < 0.05) return; this.ef.daj('ohen', q, [0, 1, 0], 26 * s * dt, 0.35, 0.5); this.ef.daj('dym', q, [0, 1.1, 0], 12 * s * dt, 0.4, 0.5); } }
  sleduj(u, dt) {
    if (u && u.k === 'iskry' && u.faza === 'cesta') return this.iskri(dt); if (!u || !['dym', 'unik', 'dymrus', 'iskry'].includes(u.k) || u.faza === 'ponuka') return; const E = this.ef, o = this.ohnisko(u.k === 'dymrus'), p = u.faza === 'stoji' ? this.postup : 0; if (u.k === 'iskry') this.horiTrava(dt, p); if (u.k !== 'unik') { const s = this.hasia ? Math.max(0.05, 1 - p * 1.35) : 1; E.daj('dym', o.P, [0, 1.2, 0], 26 * s * dt, 0.35, 0.5); if (s > 0.35) E.daj('ohen', o.P, [0, 1.1, 0], 30 * s * dt, 0.3, 0.35); } else if (p < 0.7) E.daj('kvapky', o.P, [0, -0.4, 0], 40 * (1 - p) * dt, 0.15, 0.12);
  }
  hadica(dt) {
    const H = this.had; if (!H || !this.A) return; H.t -= dt; const R = H.a.ruka(new THREE.Vector3()); if (H.t <= 0 && (H.a.v > 0.05 || H.b.v > 0.05 || !H.m)) {
      H.t = 0.12; const { ces } = this.h, A = this.A, z = (x, zz) => ces.zem(x, zz, H.a.y) + 0.05, a = [A.x, A.z], b = [H.a.x, H.a.z], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, P = [new THREE.Vector3(a[0], z(...a) + 0.9, a[1])]; for (let i = 1; i < 9; i++) { const k = i / 9, o = Math.sin(k * 9) * Math.min(1.1, l * 0.1) * Math.sin(k * Math.PI), x = a[0] + dx * k - dz / l * o, y = a[1] + dz * k + dx / l * o; P.push(new THREE.Vector3(x, z(x, y), y)); } P.push(R.clone().add(new THREE.Vector3(-dx / l * 0.7, -0.45, -dz / l * 0.7)), R.clone());
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 40, 0.042, 6); if (H.m) { H.m.geometry.dispose(); H.m.geometry = g; } else { H.m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xd8d2bf })); H.m.castShadow = true; H.m.frustumCulled = false; this.G.add(H.m); }
    }
    if (H.m) H.m.visible = H.a.g.visible; this.zvuk = 0; if (!this.hasia) return; this.zvuk = 0.7; const o = H.ciel || this.ohnisko().P, dx = o[0] - R.x, dz = o[2] - R.z, l = Math.hypot(dx, dz) || 1, t = l / 11, vy = (o[1] - R.y + 4.9 * t * t) / t; this.ef.daj('voda', [R.x, R.y, R.z], [dx / t, vy, dz / t], 170 * dt, 0.3, 0.03); this.ef.daj('para', o, [0, 1.3, 0], 16 * dt, 0.5, 0.4); this.ef.daj('voda', o, [-dx / l * 1.5, 1.4, -dz / l * 1.5], 34 * dt, 0.9, 0.2);
  }
  /** koniec zásahu: scenár odchodu, potom odíde auto */
  odidi(sPod) { if (!this.G || this.faza === 'odchod' || this.faza === '') return; if (!this.C) return this.reset(); this.faza = 'odchod'; this.tv = 0; const o = this['o_' + this.scenar]; if (o) o.call(this, sPod); this.odidiPosila(); }
  krok(dt) {
    if (this.vrak) this.krokVrak(dt); if (!this.G) return; this.t += dt; const A = this.A, lok = this.d0 || this.h.vlak().voz.length ? this.d.w.G.position : this.h.loco().position; if (this.maj) this.maj.forEach((m, i) => { m.visible = (this.t * 1.7 + i * 0.5) % 1 < 0.5 && (this.faza !== 'odchod' || this.tim !== 'policia' || this.tv < 6); }); if (this.h.ces.navyse && !this.h.mimo) for (const d of this.h.ces.navyse) d.tv += dt; this.posun(dt);
    if (this.faza === 'prichod' && (!A.g || !A.S || A.k > 0.985)) { this.faza = 'nastup'; const d = this.ciel({ dieta: -1, porod: 2, drogy: 1, zlodej: 1, infarkt: 1, unik: 1, pasovane: 0, vozne: 1, dym: 1 }[this.k] ?? 0); if (this.per || !d.nad) { this.d = d; this.h.ces.navyse = this.per || d.nad ? null : [{ ...d, tv: 0 }]; } this['s_' + this.scenar](); }
    // vlak sa pohol: kto je vnútri, ide s ním, kto je vonku, ostane; po chvíli scéna zmizne
    const v = this.min ? Math.hypot(lok.x - this.min.x, lok.z - this.min.z) / Math.max(dt, 1e-3) : 0; this.min = { x: lok.x, z: lok.z }; if (v > 0.6) for (const c of this.L) if ((c.voz || (c.U[0] && c.U[0].u === 'dvere')) && this.faza === 'odchod') { c.zrus(); c.g.visible = false; c.hotovy = true; if (c.g2 && c.g2.parent) c.g2.parent.remove(c.g2); c.voz = null; }
    for (const c of this.L) if (!c.hotovy) c.krok(dt, this.t); if (this.nes && this.N) { const [a, c] = this.nes, N = this.N, dx = a.x - c.x, dz = a.z - c.z, l = Math.hypot(dx, dz) || 1; if (l < 4.5) { N.position.set((a.x + c.x) / 2, (a.y + c.y) / 2, (a.z + c.z) / 2); N.rotation.y = Math.atan2(-dx, -dz); } else { N.position.set(a.x - Math.sin(a.a + Math.PI) * 1.2, a.y, a.z - Math.cos(a.a + Math.PI) * 1.2); N.rotation.y = a.a; } }
    this.hadica(dt); if (this.scenar === 'vip' && this.faza === 'pracuje' && Math.random() < dt * 2.2) { const f = this.fan[nah(this.fan.length)]; this.ef.daj('blesk', [f.x, f.y + 1.6, f.z], [0, 0, 0], 1, 0, 0); }
    if (this.pes) { const p = this.pes, c = p.c, r = 0.95, tx = c.x + Math.cos(c.a) * 0.55 - Math.sin(c.a) * r * 0.5, tz = c.z - Math.sin(c.a) * 0.55 - Math.cos(c.a) * r * 0.5, dx = tx - p.x, dz = tz - p.z, l = Math.hypot(dx, dz), s = Math.min(l, 3 * dt); if (l > 0.03) { p.x += dx / l * s; p.z += dz / l * s; } p.g.position.set(p.x, c.y + Math.abs(Math.sin(this.t * 11)) * 0.03 * Math.min(1, l * 6), p.z); p.g.rotation.y = c.a; p.g.visible = c.g.visible; }
    if (this.krab !== undefined && this.k === 'pasovane' && this.faza === 'pracuje') { const n = Math.min(12, Math.floor((this.krab += dt) / 2)); if (n !== this.kn) { this.kn = n; const b = new Builder(), [x, z] = this.pri(this.d, 2.2, 3.5), y = this.h.ces.zem(x, z, this.C[0].y); for (let i = 0; i < n; i++) b.box((i % 3) * 0.46, 0.17 + Math.floor(i / 6) * 0.34, (Math.floor(i / 3) % 2) * 0.46, 0.42, 0.32, 0.42, i % 2 ? 0xb58a55 : 0xa87d4a, 0.05 * (i % 4)); if (this.kr) { this.G.remove(this.kr); this.kr.geometry.dispose(); } if (n) { this.kr = new THREE.Mesh(b.build(), this.m); this.kr.castShadow = true; this.kr.position.set(x, y, z); this.G.add(this.kr); } } }
    if (this.faza === 'odchod') { this.tv += dt; const hot = this.L.every((c) => c.hotovy); if (hot && A.g && A.S) A.kam = 0; if ((hot && (!A.g || (A.S ? A.k === 0 : this.tv > 60))) || this.tv > (this.vrt ? 170 : 90)) return this.reset(); }
    if (Math.hypot(A.x - lok.x, A.z - lok.z) > 700) this.reset();
  }
  // ---------------------------------------------------------------- hasenie vrakov pri odstraňovaní nehody
  /** m = { x, y, z (vrak), ox, oz (kde stojí servisné vozidlo), bx, bz (smer nabok) } alebo null */
  hasVrak(m) {
    if (!m) { if (this.vrak) { for (const c of this.vrak.C) c.zahod(); if (this.vrak.had && this.vrak.had.m) { this.h.scene.remove(this.vrak.had.m); this.vrak.had.m.geometry.dispose(); } this.vrak = null; this.zvuk = 0; } return; } if (this.vrak) return; const T = TIM.hasici, C = [0, 1].map(() => { const c = new Clen(this.h, this.m, { ...T.ob, uniforma: 0, ciapka: 0 }, { doplnky: spolu((b) => telo(b, T), prilba(0xe0c41c), flasa), nastroj: prudnica }); return c; }), dx = m.x - m.ox, dz = m.z - m.oz, l = Math.hypot(dx, dz) || 1;
    C.forEach((c, i) => { const s = i ? -1 : 1, r = Math.max(2, l - 6.5), x = m.ox + dx / l * r + m.bx * 2.7 * s, z = m.oz + dz / l * r + m.bz * 2.7 * s; c.na(m.ox + m.bx * 2.6 * s, m.oz + m.bz * 2.6 * s, m.y - 0.3); c.chod(x, z, 1.8).robi(() => { this.vrak.ide = 1; }).cakaj(99999, 'hadica', Math.atan2(-(m.x - x), -(m.z - z))); }); this.vrak = { C, m, t: 0, ide: 0, H: C.map(() => ({ t: 0 })) };
  }
  krokVrak(dt) { const V = this.vrak, { m } = V; V.t += dt; const o = [m.x, m.y + 1.1, m.z], q = Math.max(0.15, 1 - (V.postup || 0)); this.ef.daj('dym', o, [0, 1.6, 0], 30 * q * dt, 0.6, 1.3); if (q > 0.3) this.ef.daj('ohen', [m.x, m.y + 0.5, m.z], [0, 1.5, 0], 45 * q * dt, 0.5, 1.2); this.zvuk = V.ide ? 0.8 : 0; for (const c of V.C) { c.krok(dt, V.t); if (!V.ide || !c.U[0] || c.U[0].u !== 'cakaj') continue; const R = c.ruka(new THREE.Vector3()), dx = o[0] - R.x, dz = o[2] - R.z, l = Math.hypot(dx, dz) || 1, t = l / 12, vy = (o[1] - R.y + 4.9 * t * t) / t; this.ef.daj('voda', [R.x, R.y, R.z], [dx / t, vy, dz / t], 130 * dt, 0.35, 0.03); this.ef.daj('para', o, [0, 1.4, 0], 9 * dt, 0.6, 0.8); } }
}
// pre prehľad modelov v administrácii (katalog.js)
export { TIM, CIV, napis, naChrbat, telo, prilba, spolu, flasa, vesta, stit, kufrik, baterka, prudnica };
