// Model vetroňa podľa skutočných rozmerov (src/planes/vetrone.js): trup s kabínou, krídlo s profilom, chvost, koleso, vzdušné brzdy. Jeden spôsob stavby pre všetky typy, tvar určujú údaje stroja.
// Počiatok je na zemi pod ťažiskom, nos smeruje k −z, jednotky metre. Vetron3D stojí v hale (na kolese, jedno krídlo na zemi), VetronLet je stroj hráča za letu s pohyblivými brzdami a podvozkom.
// Detaily tvaru (prierez trupu, zúženie krídla, veľkosť chvosta) sú odhad podľa výkresov a fotografií; rozpätie, dĺžka a plocha krídla sú skutočné.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { najdiVetron, farbyVetrona } from './vetrone.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, GUMA = 0x1b1c1e, KOV = 0x8d9499;
/** hladká sieť z radov bodov s farbou každého bodu; rady majú rovnaký počet bodov */
class Siet {
  constructor() { this.p = []; this.c = []; this.i = []; this.f = new THREE.Color(); }
  /** R = rady bodov [[x, y, z], …], F = farba radu alebo funkcia (rad, bod) → farba; kruh = rad sa uzavrie do prstenca */
  pas(R, F, kruh = false) {
    const n = R[0].length, z = this.p.length / 3; R.forEach((r, a) => r.forEach((q, b) => { this.p.push(q[0], q[1], q[2]); this.f.set(typeof F === 'function' ? F(a, b) : F); this.c.push(this.f.r, this.f.g, this.f.b); }));
    for (let a = 0; a + 1 < R.length; a++) for (let b = 0; b < (kruh ? n : n - 1); b++) { const q = z + a * n + b, w = z + a * n + (b + 1) % n; this.i.push(q, w, q + n, w, w + n, q + n); } return this;
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeVertexNormals(); return g; }
}
/** polovica hrúbky súmerného profilu v podiele hĺbky; u = 0 nábežná, 1 odtoková hrana */
const hrubka = (u, t) => 5 * t * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
const NU = 12, UU = Array.from({ length: NU + 1 }, (_, i) => (1 - Math.cos(i / NU * Math.PI)) / 2);
/** prstenec profilu: N = nábežná hrana [x, y, z], c = hĺbka (k +z), h = smer hrúbky (jednotkový), t = hrúbka, pr = prehnutie */
function profil(N, c, h, t, pr = 0) { const P = []; for (let i = 0; i <= NU; i++) { const u = UU[i], d = hrubka(u, t) + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } for (let i = NU - 1; i > 0; i--) { const u = UU[i], d = -hrubka(u, t) * 0.8 + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } return P; }
/** rozmery a polohy častí stroja, z ktorých sa skladá model aj pohyblivé diely */
export function tvarVetrona(v) {
  const H = v.tr[1], W = v.tr[0], dl = v.dl, z0 = -v.kol * dl - 0.12, rk = v.stup === 1 || v.zv ? 0.2 : 0.17, dno = rk * 0.75, pol = v.roz / 2, ct = Math.max(v.kor * 0.3, 2 * v.plo / v.roz - v.kor), moderne = v.wl > 0 || v.stup >= 3, e = moderne ? 1.5 : 1;
  const tm = 0.27, rb = v.kov ? 0.13 : 0.09, sir = (t) => { const a = W / 2 * Math.sqrt(Math.sin(Math.PI / 2 * Math.min(1, t / tm))), s = hl(tm, 0.62, t); return (a * (1 - s) + (rb - (rb - 0.055) * t) * s) * (t > 0.985 ? Math.sqrt(Math.max(0.05, (1 - t) / 0.015)) : 1); };
  const vys = (t) => { const a = H / 2 * Math.sin(Math.PI / 2 * Math.min(1, t / tm)) ** 0.62, s = hl(tm + 0.03, 0.6, t); return (a * (1 - s) + (rb * 1.25 - (rb * 1.25 - 0.07) * t) * s) * (t > 0.985 ? Math.sqrt(Math.max(0.05, (1 - t) / 0.015)) : 1); };
  const os = (t) => dno + H / 2 - H * 0.2 * (1 - hl(0, tm, t)) + H * 0.2 * hl(tm, 0.7, t), zT = (t) => z0 + t * dl;
  const tk = v.kry < 0.7 ? 0.36 : 0.34, zk = zT(tk) - v.kor * 0.3, yk = os(tk) - vys(tk) + 2 * vys(tk) * v.kry, vz = Math.tan(v.vzo * Math.PI / 180);
  const hlbka = (s) => (v.kor + (ct - v.kor) * s ** e) * (s > 0.965 ? 0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - ((s - 0.965) / 0.035) ** 2)) : 1), nab = (s) => zk + (moderne ? v.sip * pol * s * s : v.sip * s), yKr = (s) => yk + vz * s * pol;
  return { H, W, dl, z0, rk, dno, pol, ct, sir, vys, os, zT, zk, yk, hlbka, nab, yKr, konY: yKr(1) - 0.05 * ct, chvZ: zT(1), chvY: os(0.97) - vys(0.97) };
}
function stavba(v, F) {
  const S = new Siet(), G = new Siet(), b = new Builder(), T = tvarVetrona(v), { pol } = T, NT = 46, NO = 24, f = F;
  // trup: prierezy od nosa po chvost, horná časť nad kabínou je sklo
  const rad = (t) => { const w = T.sir(t), h = T.vys(t), y = T.os(t), z = T.zT(t), R = []; for (let i = 0; i < NO; i++) { const a = i / NO * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = s < 0 ? 0.82 : 1; R.push([Math.sign(c) * Math.abs(c) ** 0.85 * w, y + Math.sign(s) * Math.abs(s) ** 0.85 * h * k, z]); } return R; };
  const tt = Array.from({ length: NT + 1 }, (_, i) => (i / NT) ** 1.25 * 0.999 + 0.001), vSkle = (t, i) => t >= v.kab[0] && t <= v.kab[1] && i > NO * 0.07 && i < NO * 0.43, pruhT = (t) => t > 0.05 && t < 0.52;
  S.pas([[...Array(NO)].map(() => [0, T.os(0), T.z0 - 0.02]), ...tt.map(rad)], (a, i) => { const t = a ? tt[a - 1] : 0; return t < 0.035 ? f.prk : vSkle(t, i) ? 0x20262c : pruhT(t) && (i === 0 || i === NO / 2) ? f.pruh : f.trup; }, true);
  { const kt = tt.filter((t) => t >= v.kab[0] - 0.01 && t <= v.kab[1] + 0.01), R = kt.map((t) => { const r = rad(t), y = T.os(t), n = hl(v.kab[0] - 0.01, v.kab[0] + 0.06, t) * (1 - hl(v.kab[1] - 0.1, v.kab[1] + 0.01, t)) * 0.06 * (v.zv || v.kov ? 1.6 : 1) + 0.012; return r.slice(Math.ceil(NO * 0.07), Math.floor(NO * 0.43) + 1).map((q) => [q[0] * 1.02, y + (q[1] - y) * (1 + n / Math.max(0.1, T.vys(t))) + 0.004, q[2]]); }); G.pas(R, f.kabina); }
  // krídlo: rezy od konca po koniec, konce a pás pri konci vo farbe pruhu
  const NS = 26, ss = Array.from({ length: NS + 1 }, (_, i) => 1 - (1 - i / NS) ** 1.6), hore = [0, 1, 0];
  for (const k of [-1, 1]) {
    const R = [], C = []; for (const s of ss) { const c = T.hlbka(s), N = [k * s * pol, T.yKr(s), T.nab(s)]; R.push(profil(N, c, [-k * 0.05, 1, 0], 0.16 - 0.04 * s, 0.025)); C.push(s > 0.9 && s < 0.975 ? f.pruh : f.kridlo); }
    const kon = R[NS], st = kon.reduce((a, q) => [a[0] + q[0] / kon.length, a[1] + q[1] / kon.length, a[2] + q[2] / kon.length], [0, 0, 0]); R.push(kon.map(() => st)); C.push(f.kridlo); S.pas(R, (a) => C[a], true);
    if (v.wl) { const c = T.hlbka(0.99), z = T.nab(1), y = T.yKr(1), W = [[k * pol, y, z + c * 0.15, c * 0.8], [k * (pol + v.wl * 0.18), y + v.wl * 0.55, z + c * 0.4, c * 0.58], [k * (pol + v.wl * 0.3), y + v.wl, z + c * 0.68, c * 0.34]]; S.pas(W.map(([x, yy, zz, cc]) => profil([x, yy, zz], cc, [k, 0.15, 0], 0.1)), f.pruh, true); }
  }
  // chvost: kýl so smerovkou a výškovka dole alebo hore
  const zc = T.chvZ, kc = v.chv === 'T' ? 0.95 : 1.2, y0 = T.os(0.9), K = [0, 0.5, 1].map((q) => [[0, y0 + q * v.vys, zc - kc + q * kc * 0.42], kc * (1 - q * 0.42)]);
  S.pas(K.map(([N, c]) => profil(N, c, [1, 0, 0], 0.11)), (a, i) => (i > NU * 0.62 && i < NU * 2 - NU * 0.62 ? f.prk : f.trup), true); S.pas([profil(K[2][0], K[2][1], [1, 0, 0], 0.11), profil(K[2][0], K[2][1], [1, 0, 0], 0.11).map(() => [0, K[2][0][1], K[2][0][2] + K[2][1] / 2])], f.trup, true);
  const qv = v.chv === 'T' ? 1 : 0.16, yv = y0 + qv * v.vys + (v.chv === 'T' ? 0.02 : 0), cv = v.chv === 'T' ? 0.62 : 0.9, zv = zc - kc + qv * kc * 0.42 + (v.chv === 'T' ? 0.02 : -0.15);
  for (const k of [-1, 1]) S.pas([0, 0.55, 0.96, 1].map((s) => profil([k * s * v.vk / 2, yv, zv + s * cv * 0.3], cv * (1 - 0.5 * s) * (s === 1 ? 0.5 : 1), hore, 0.1)), f.trup, true);
  // podvozok a drobnosti: ostroha alebo koliesko pod chvostom, lyža pod nosom, háčik vleku
  const yo = T.chvY; b.rod([0, yo + 0.02, zc - 0.55], [0, yo - 0.09, zc - 0.42], 0.022, KOV, 8); if (!v.zv) { b.rod([-0.025, yo - 0.1, zc - 0.42], [0.025, yo - 0.1, zc - 0.42], 0.06, GUMA, 14); } else b.box(0, yo - 0.09, zc - 0.45, 0.05, 0.03, 0.22, KOV);
  if (v.lyz) { for (let i = 0; i < 6; i++) { const t0 = 0.05 + i * 0.045, t1 = t0 + 0.045, A = (t) => [0, T.os(t) - T.vys(t) * 0.82 - 0.025, T.zT(t)]; b.rod(A(t0), A(t1), 0.035, 0x6b5a3c, 8); } }
  b.rod([0, T.os(0.02) - T.vys(0.02) * 0.6, T.zT(0.02)], [0, T.os(0.02) - T.vys(0.02) * 0.6 - 0.04, T.zT(0.02) + 0.03], 0.012, KOV, 6);
  return { T, telo: S.build(), sklo: G.build(), drobne: b.build() };
}
/** koleso s diskom, os v smere x, stred v počiatku */
function koleso(r) { const b = new Builder(); b.rod([-0.055, 0, 0], [0.055, 0, 0], r, GUMA, 22); b.rod([-0.06, 0, 0], [0.06, 0, 0], r * 0.55, 0xc9ced2, 14); return b.build(); }
/** doska vzdušnej brzdy na vrchu krídla: stojí v počiatku, výška 1 (mení sa mierkou) */
function brzda(dlz) { const b = new Builder(); b.box(0, 0.5, 0, dlz, 1, 0.012, 0xb9bec3); b.box(0, 1, 0, dlz, 0.02, 0.05, 0xd9dcde); return b.build(); }

export class Vetron3D {
  /** i = { id, d: { f: zmenené farby }, op }; stoj = v hale stojí na kolese s jedným krídlom na zemi */
  constructor(i, stoj = true) {
    this.G = new THREE.Group(); this.L = new THREE.Group(); this.L.rotation.order = 'ZXY'; this.G.add(this.L); this.stoj = stoj;
    this.mT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.08, side: THREE.DoubleSide }); this.mS = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.78, side: THREE.DoubleSide }); this.mD = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 });
    this.br = 0; this.pod = 1; if (i) this.daj(i);
  }
  /** prerobí model, keď sa zmenil stroj alebo jeho farby */
  daj({ id, d = {}, op = [] }) {
    this.i = { id, d, op }; const v = najdiVetron(id); if (!v) return; const F = farbyVetrona(v, d), k = id + JSON.stringify(F); if (k === this.k) return; this.k = k; this.v = v; this.zmaz();
    const s = stavba(v, F), T = (this.T = s.T); this.mT.metalness = v.kov ? 0.55 : 0.08; this.mT.roughness = v.kov ? 0.42 : v.zv ? 0.55 : 0.3;
    const pridaj = (g, m, tien = true) => { const o = new THREE.Mesh(g, m); o.castShadow = tien; o.receiveShadow = true; this.L.add(o); this.D.push(o); return o; };
    this.D = []; pridaj(s.telo, this.mT); pridaj(s.sklo, this.mS, false); pridaj(s.drobne, this.mD);
    this.kol = pridaj(koleso(T.rk), this.mD); this.kol.position.set(0, T.rk, 0.05);
    this.B = []; const dlz = T.pol * 0.16; for (const q of [-1, 1]) { const o = pridaj(brzda(dlz), this.mD, false), s0 = 0.36, c = T.hlbka(s0); o.position.set(q * s0 * T.pol, T.yKr(s0) + c * 0.07, T.nab(s0) + c * 0.52); o.userData.y = o.position.y; this.B.push(o); }
    // postoj na zemi: chvost na ostrohe, v hale navyše jedno krídlo na zemi
    this.sklon = Math.atan2(T.chvY - 0.16, T.chvZ - 0.45); this.naklon = Math.atan2(T.konY - (T.nab(1) + T.ct * 0.8) * Math.sin(this.sklon) - 0.03, T.pol); this.poloz(this.stoj ? 1 : 0, 1); this.diely(0, 1);
  }
  /** k = 0 vodorovne (let), 1 stojí na zemi; kr = 1 krídlo položené na zemi */
  poloz(k, kr = 0) { this.L.rotation.set(this.sklon * k, 0, -this.naklon * k * kr); }
  /** vzdušné brzdy 0 až 1 a podvozok 1 von, 0 dnu (pevný ostáva vonku) */
  diely(br, pod) { this.br = br; this.pod = pod; if (!this.T) return; for (const o of this.B) { o.visible = br > 0.02; o.scale.y = Math.max(0.01, br * 0.16); } const zat = this.v.podvozok === 'zatahovaci'; this.kol.position.y = this.T.rk + (zat ? (1 - pod) * this.T.rk * 1.5 : 0); this.kol.visible = !zat || pod > 0.05; }
  kotul(d) { if (this.kol) this.kol.rotation.x -= d / this.T.rk; }
  zmaz() { for (const o of this.D || []) { this.L.remove(o); o.geometry.dispose(); } this.D = []; this.B = []; this.kol = null; }
  uprac() { this.zmaz(); this.k = ''; for (const m of [this.mT, this.mS, this.mD]) m.dispose(); }
}

/** vetroň hráča za letu: { G, daj(T, dt, zem), skry(), uprac() }. T = { x, y, z, a, p, r, v, vz, let, br (brzdy 0 až 1), kl (klapky 0 až 1), pod (podvozok 1 von, 0 dnu) }; y je výška zeme pod kolesom */
export class VetronLet {
  constructor(scene, i) {
    this.scene = scene; this.R = new Vetron3D(i, false); this.G = this.R.G; this.G.rotation.order = 'YXZ'; this.trieda = 'vetron'; this.br = 0; this.pod = 1; this.st = 1; scene.add(this.G);
    this.tien = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.22, depthWrite: false })); this.tien.visible = false; scene.add(this.tien);
  }
  daj(T, dt, zem) {
    const G = this.G, k = Math.min(1, dt * 6); G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set(T.p || 0, T.a || 0, -(T.r || 0));
    this.br += (med(T.br || 0, 0, 1) - this.br) * k; this.pod += (med(T.pod ?? 1, 0, 1) - this.pod) * Math.min(1, dt * 2.5); this.st += ((T.let ? 0 : 1) * (1 - hl(6, 14, T.v || 0)) - this.st) * Math.min(1, dt * 3); // na zemi pri malej rýchlosti klesne chvost
    this.R.diely(this.br, this.pod); this.R.poloz(this.st, (T.v || 0) < 1 && !T.let ? 1 : 0); if (!T.let) this.R.kotul((T.v || 0) * dt);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.5 && h < 200; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); this.tien.scale.set(this.R.T.pol * 0.22 + h * 0.01, 1, this.R.T.dl * 0.3 + h * 0.01); }
  }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.R.uprac(); this.tien.geometry.dispose(); this.tien.material.dispose(); }
}
