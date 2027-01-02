// Rogalo bez motora (závesný klzák) s pilotom a padák paraglajdistu. Nos k −z, y = 0 sú nohy stojaceho pilota, jednotky metre.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Pilot } from './pilot.js';

const RAM = 0x2b2f34, KOZA = 0xe2b48c, FARBY = [[0xe8b21e, 0xf4f4ef, 0x1f5fa8], [0xd23a2a, 0xf4f4ef, 0x23262b], [0x2f8f5a, 0xf4f4ef, 0xe07a1e], [0x7a3fa0, 0xf0d040, 0xf4f4ef], [0x2a86c8, 0xf4f4ef, 0xd23a2a]];
const GEO = {}, M = new THREE.MeshLambertMaterial({ vertexColors: true }), MD = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
/** krídlo rogala, počiatok v závese; f = farby */
function kridlo(f) {
  const k = new Builder(), S = 5, nos = [0, 0.05, -1.55], kon = [S, 0.12, 1.15], zad = [0, 0.12, 1.05]; const L = (p, q, t, v) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + v * Math.sin(t * Math.PI), p[2] + (q[2] - p[2]) * t];
  for (const s of [-1, 1]) { const Z = (q) => [q[0] * s, q[1], q[2]]; [[f[0], 0, 0.3], [f[1], 0.3, 0.62], [f[1], 0.62, 0.8], [f[2], 0.8, 1]].forEach(([c, a, b]) => { const A = L(nos, kon, a, 0.08), B = L(nos, kon, b, 0.08), C = L(zad, [S, 0.1, 1.55], b, 0.02), D = L(zad, [S, 0.1, 1.55], a, 0.02), H = (p, q) => [(p[0] * 2 + q[0]) / 3, (p[1] * 2 + q[1]) / 3 + 0.14, (p[2] * 2 + q[2]) / 3], E = H(A, D), F = H(B, C); k.quad(Z(A), Z(E), Z(F), Z(B), c); k.quad(Z(E), Z(D), Z(C), Z(F), c); });
    k.rod(nos, Z(kon), 0.032, RAM, 6); k.rod([0, 0, -0.1], Z([2.5, 0.05, 0]), 0.022, RAM, 5); k.rod([0, 0, 0], Z([0.7, -1.55, -0.12]), 0.016, 0x3b4046, 6); for (const e of [[0, 0.05, -1.5], [0, 0.1, 1], Z([2.5, 0.05, 0])]) k.rod(Z([0.7, -1.55, -0.12]), e, 0.005, 0x777c80, 3); }
  k.rod([-0.7, -1.55, -0.12], [0.7, -1.55, -0.12], 0.017, 0x3b4046, 6); k.rod(nos, zad, 0.028, RAM, 6); k.rod([0, 0.1, -0.05], [0, 1.0, -0.05], 0.014, RAM, 5); for (const e of [[0, 0.08, -1.5], [0, 0.14, 1.02], [2.5, 0.16, 0.02], [-2.5, 0.16, 0.02], [3.4, 0.16, 1.2], [-3.4, 0.16, 1.2]]) k.rod([0, 1.0, -0.05], e, 0.004, 0x777c80, 3); /* stožiarik a horné laná */ for (const s of [-1, 1]) for (const t of [0.2, 0.42, 0.62, 0.8]) { const A = L(nos, kon, t, 0.08), C = L(zad, [S, 0.1, 1.55], t, 0.02); k.rod([s * A[0], A[1] + 0.045, A[2] + 0.1], [s * C[0], C[1] + 0.012, C[2]], 0.006, 0xe6e6e0, 3); } /* výstuhy */ return k.build();
}
const tien = () => [GEO.t ||= new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), GEO.tm ||= new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })];
const med = (x, a, b) => Math.max(a, Math.min(b, x)), NIC = { y: 0, p: 0, a: 0, r: 0 };
const daj = (k, f) => (GEO[k] ||= f());

/** plachta sa prehýba podľa zaťaženia, pri veľkej rýchlosti sa jej odtoková hrana chveje a v zákrute sa vydutie presunie: na strane, kam pilot preniesol váhu, sa plachta napne a odtoková hrana klesne, na druhej sa vyduje a zdvihne; U = { uO: prehnutie, uV: chvenie, uT: čas, uR: presun vydutia } */
export const ohyb = () => ({ uO: { value: 0 }, uV: { value: 0 }, uT: { value: 0 }, uR: { value: 0 } });
const PREHNI = (sh) => { sh.vertexShader = 'uniform float uO, uV, uT, uR;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += uO * position.x * position.x - uR * position.x * smoothstep( - 0.2, 1.3, position.z ) * step( - 0.5, position.y ) + uV * sin( uT * 46.0 + position.x * 5.0 ) * smoothstep( 0.1, 1.0, position.z ) * smoothstep( 0.3, 1.2, abs( position.x ) ) * step( - 0.5, position.y );'); };
export function prehybne(mat, U) { mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U); PREHNI(sh); }; mat.customProgramCacheKey = () => 'krídlo'; mat.userData.ohyb = 1; return mat; }

/** rogalo bez motora; rozhranie ako RogaloModel: daj({ x, y, z, a, p, r, let, v, po }, dt, zem). T.pad = pretiahnutie a T.vg = napnutie plachty 0 až 1 (src/lietanie.js), T.start = štart zo zeme { zd: zdvihnutie na ramená, nes: koľko nesie krídlo } (src/choc.js), po = výpočet z src/let-pocit.js (len rogalo hráča), bez neho si model vystačí s polohou a náklonom. */
export class ZavesModel {
  constructor(scene, i = 0) {
    const f = FARBY[i % FARBY.length], c = f[2] === 0xf4f4ef ? f[0] : f[2]; this.scene = scene; this.G = new THREE.Group(); this.G.rotation.order = 'YXZ'; this.U = ohyb(); this.kr = new THREE.Mesh(daj('k' + i % FARBY.length, () => kridlo(f)), prehybne(MD.clone(), this.U)); this.kr.position.y = 1.95; this.telo = new THREE.Group(); this.telo.position.y = 1.95; this.pilot = new Pilot(c); this.telo.add(this.pilot.G);
    this.trieda = 1; this.farba = c; this.hr = { bx: 0.7, by: -1.55, bz: -0.12 }; this.kr.castShadow = true; this.G.add(this.kr, this.telo); this.di = this.vr = { visible: false }; this.tien = new THREE.Mesh(...tien()); this.tien.renderOrder = 2; scene.add(this.G, this.tien); this.cl = 0; this.vy = 0; this.rs = 0;
  }
  daj(T, dt, zem) {
    const l = !!(T.let || T.brucho), P = T.po, v = T.v || 0, h = zem === null || zem === undefined ? 1e9 : T.y - zem; if (this.y0 !== undefined && dt > 0) this.vy += (med((T.y - this.y0) / dt, -9, 9) - this.vy) * Math.min(1, dt * 3); this.y0 = T.y; if (l && !this.bol) this.cl = this.cl0 === undefined ? 9 : 0; this.cl0 = 1; this.bol = l; if (l) this.cl += dt;
    const o = P || NIC; this.G.visible = true; this.G.position.set(T.x, T.y + o.y, T.z); this.G.rotation.set((T.p || 0) * 0.7 + o.p, T.a + o.a, -(T.r || 0) - o.r);
    const S = l ? null : T.start, zd = S ? S.zd : 1, ns = S ? S.nes : 0; if (!l && this.v0 > 2.5 && v < 0.3 && S && S.zd < 0.5) this.tp = 1.8; /* nevydarený štart: pilot spadne na kolená a krídlo si sadne nosom na zem */ this.v0 = v; this.tp = Math.max(0, (this.tp || 0) - dt); const kn = this.tp > 0 ? Math.min(1, (1.8 - this.tp) / 0.25, this.tp / 0.5) : 0, ky = ns * 0.07 - 0.36 * (1 - zd) - 0.3 * kn;
    const brzdi = P ? P.fi < -0.2 : false, pris = l && !T.lezi && !T.brucho && !T.lpa && this.cl > 3 && (h < 9 || (brzdi && h < 18)) /* kto brzdí na pristátie, vzpriami sa skôr, ako naozaj */ && this.vy < -0.1, dosad = pris && h < 2.6 ? 1 - med(h / 2.6, 0, 1) : 0, rs = P ? P.ri : med((T.r || 0) * 1.6, -1, 1); this.pris = pris; this.pilot.krok(Math.min(dt, 0.1), { lez: l && this.cl > 0.7 && !pris ? 1 : 0, v: l ? 0 : v, kmit: l && this.cl < 1.5 ? 1 : pris ? 0.35 + dosad * 0.5 : 0, vzduch: l, f: T.lpa ? -0.85 : P ? P.fi : 0 /* v loopingu drží pilot hrazdu odtlačenú */, r: l ? rs : 0, flare: dosad, hup: o.r * 3, drep: 1 - zd, nes: ns, kolena: kn, ky, ...this.hr });
    this.kr.position.y = 1.95 + this.pilot.hop * 0.7 + ky; this.kr.rotation.x = -0.24 * (1 - zd) - 0.2 * kn; /* pred štartom je rogalo opreté hrazdou o zem, nosom dole */ const U = this.U; U.uR.value += ((l ? rs * 0.022 : 0) - U.uR.value) * Math.min(1, dt * 3); U.uO.value = l ? 0.0035 * Math.min(4, o.n ?? T.g ?? 1 / Math.cos(T.r || 0)) : -0.0025 + Math.min(1, v / 9) * 0.003; const pd = l ? T.pad || 0 : 0, vg = T.vg || 0; U.uO.value *= (1 - 0.6 * pd) * (1 - 0.25 * vg); /* pretiahnutá plachta zmäkne, napnutá je plochšia */ U.uV.value = l ? med((v - 13 - 3 * vg) / 12, 0, 1) * 0.016 + pd * 0.035 : 0; U.uT.value = (U.uT.value + dt) % 100;
    this.tien.visible = h > 0.4 && h < 160; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = 2.6 + h * 0.01; this.tien.scale.set(s, 1, s); }
  }
  /** bez pilota: krídlo odložené na zemi, nos dole proti vetru */
  odlozene(x, y, z, a, sk = 0) { this.telo.visible = this.tien.visible = false; this.G.visible = true; this.G.position.set(x, y, z); this.G.rotation.set(sk, a, 0); this.kr.position.y = 1.55; }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); if (this.kr.material) this.kr.material.dispose(); }
}

/** vrchlík padáka: oblúk z komôr, šnúry a sediaci pilot; počiatok = nohy stojaceho pilota */
function vrchlik(f) {
  const k = new Builder(), N = 14, bod = (i, z) => { const t = (i / N - 0.5) * 2, a = t * 0.95, h = 1 - 0.45 * t * t; return [Math.sin(a) * 4.9, 7.9 + (Math.cos(a) - 1) * 4.2, z * h]; }; for (let i = 0; i < N; i++) { const c = i < 3 || i > N - 4 ? f[2] : i % 4 < 2 ? f[0] : f[1], A = bod(i, -1.2), B = bod(i + 1, -1.2), C = bod(i + 1, 1.3), D = bod(i, 1.3), H = (p, q) => [(p[0] * 2 + q[0]) / 3, (p[1] * 2 + q[1]) / 3 + 0.3, (p[2] * 2 + q[2]) / 3], E = H(A, D), F = H(B, C); k.quad(A, E, F, B, c); k.quad(E, D, C, F, c); k.quad(B, C, D, A, f[1]); }
  for (let i = 0; i <= N; i += 2) for (const z of [-0.8, 0.6]) k.rod([i < N / 2 ? -0.22 : 0.22, 1.5, 0], bod(i, z), 0.006, 0x55595e, 3); return k.build();
}
function sediaci(c) { const b = new Builder(); b.rod([0, 0.95, 0.1], [0, 1.45, 0.02], 0.17, c, 9); b.box(0, 0.85, 0.12, 0.42, 0.2, 0.5, 0x26292e); b.box(0, 1.15, 0.3, 0.36, 0.5, 0.18, 0x26292e); b.geo(new THREE.SphereGeometry(0.15, 11, 8), 0xf0f0ea, new THREE.Matrix4().setPosition(0, 1.72, 0)); for (const s of [-1, 1]) { b.rod([s * 0.11, 0.9, 0], [s * 0.12, 0.88, -0.48], 0.075, 0x2a3444, 7); b.rod([s * 0.12, 0.88, -0.48], [s * 0.12, 0.45, -0.62], 0.06, 0x2a3444, 7); b.box(s * 0.12, 0.4, -0.67, 0.11, 0.1, 0.26, 0x1c1c1c); b.rod([s * 0.2, 1.38, 0.02], [s * 0.36, 1.62, -0.05], 0.045, c, 6); b.rod([s * 0.36, 1.62, -0.05], [s * 0.3, 1.86, -0.02], 0.04, KOZA, 6); } return b.build(); }
/** paraglajdista vo vzduchu */
export class PadakModel {
  constructor(scene, i = 0) { const f = FARBY[i % FARBY.length]; this.scene = scene; this.G = new THREE.Group(); this.G.rotation.order = 'YXZ'; this.kr = new THREE.Mesh(daj('v' + i % FARBY.length, () => vrchlik(f)), MD); this.telo = new THREE.Mesh(daj('q' + i % FARBY.length, () => sediaci(f[2] === 0xf4f4ef ? f[0] : f[2])), M); this.kr.castShadow = this.telo.castShadow = true; this.G.add(this.kr, this.telo); scene.add(this.G); }
  daj(T) { this.G.visible = true; this.G.position.set(T.x, T.y, T.z); this.G.rotation.set(0, T.a, -(T.r || 0) * 0.8); }
  skry() { this.G.visible = false; }
  uprac() { this.scene.remove(this.G); }
}
/** padák rozprestretý na tráve pred štartom, body kladie na zem funkcia y(x, z) */
export function rozlozeny(i, x0, z0, a, y) { const f = FARBY[i % FARBY.length], b = new Builder(), N = 10, c = Math.cos(a), s = Math.sin(a), P = (u, v) => { const x = x0 + u * c - v * s, z = z0 + u * s + v * c; return [x, y(x, z) + 0.12 + 0.05 * Math.sin(u * 2.3), z]; }; for (let k = 0; k < N; k++) { const u = (k / N - 0.5) * 8.4, w = u + 0.84, h = (q) => 1.2 * (1 - 0.35 * (q / 4.2) ** 2); b.quad(P(u, -h(u)), P(w, -h(w)), P(w, h(w)), P(u, h(u)), k < 2 || k > 7 ? f[2] : k % 4 < 2 ? f[0] : f[1]); } return new THREE.Mesh(b.build(), MD); }
