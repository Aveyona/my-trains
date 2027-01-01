// Model vetroňa podľa skutočných rozmerov (src/planes/vetrone.js): trup s kabínou, krídlo s profilom, chvost, koleso, vzdušné brzdy. Jeden spôsob stavby pre všetky typy, tvar určujú údaje stroja.
// Počiatok je na zemi pod ťažiskom, nos smeruje k −z, jednotky metre. Vetron3D stojí v hale (na kolese, jedno krídlo na zemi), VetronLet je stroj hráča za letu s pohyblivými brzdami a podvozkom.
// Detaily tvaru (prierez trupu, zúženie krídla, veľkosť chvosta) sú odhad podľa výkresov a fotografií; rozpätie, dĺžka a plocha krídla sú skutočné.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { Doska } from './pristroje3d.js';
import { najdiVetron, farbyVetrona } from './vetrone.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, GUMA = 0x1b1c1e, KOV = 0x8d9499;
/** hladká sieť z radov bodov s farbou každého bodu; rady majú rovnaký počet bodov */
export class Siet {
  constructor() { this.p = []; this.c = []; this.i = []; this.f = new THREE.Color(); }
  /** R = rady bodov [[x, y, z], …], F = farba radu alebo funkcia (rad, bod) → farba; kruh = rad sa uzavrie do prstenca */
  pas(R, F, kruh = false, vyn = null) {
    const n = R[0].length, z = this.p.length / 3; R.forEach((r, a) => r.forEach((q, b) => { this.p.push(q[0], q[1], q[2]); this.f.set(typeof F === 'function' ? F(a, b) : F); this.c.push(this.f.r, this.f.g, this.f.b); }));
    for (let a = 0; a + 1 < R.length; a++) for (let b = 0; b < (kruh ? n : n - 1); b++) { if (vyn && vyn(a, b)) continue; const q = z + a * n + b, w = z + a * n + (b + 1) % n; this.i.push(q, w, q + n, w, w + n, q + n); } return this;
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeVertexNormals(); return g; }
}
/** polovica hrúbky súmerného profilu v podiele hĺbky; u = 0 nábežná, 1 odtoková hrana */
const hrubka = (u, t) => 5 * t * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
export const NU = 12, UU = Array.from({ length: NU + 1 }, (_, i) => (1 - Math.cos(i / NU * Math.PI)) / 2);
/** prstenec profilu: N = nábežná hrana [x, y, z], c = hĺbka (k +z), h = smer hrúbky (jednotkový), t = hrúbka, pr = prehnutie */
export function profil(N, c, h, t, pr = 0) { const P = []; for (let i = 0; i <= NU; i++) { const u = UU[i], d = hrubka(u, t) + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } for (let i = NU - 1; i > 0; i--) { const u = UU[i], d = -hrubka(u, t) * 0.8 + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } return P; }
/** hladká krivka cez body [[t, hodnota…], …]: hodnota stĺpca k v mieste t */
export function krivka(P, k) { return (t) => { let i = 0; while (i < P.length - 2 && P[i + 1][0] < t) i++; const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], u = med((t - b[0]) / (c[0] - b[0]), 0, 1), m0 = (c[k] - a[k]) / (c[0] - a[0] || 1) * (c[0] - b[0]), m1 = (d[k] - b[k]) / (d[0] - b[0] || 1) * (c[0] - b[0]), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * b[k] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[k] + (u3 - u2) * m1; }; }
const lomena = (P) => (s) => { let i = 0; while (i < P.length - 2 && P[i + 1][0] < s) i++; const a = P[i], b = P[i + 1]; return a[1] + (b[1] - a[1]) * med((s - a[0]) / (b[0] - a[0]), 0, 1); };
/** rozmery a polohy častí stroja, z ktorých sa skladá model aj pohyblivé diely */
export function tvarVetrona(v) {
  const q = v.tv, dl = v.dl, pol = v.roz / 2, sir = krivka(q.tp, 1), vrch = krivka(q.tp, 2), spod = krivka(q.tp, 3), tko = (q.tp.find((r) => r[3] === Math.min(...q.tp.map((x) => x[3]))) || [0.3])[0], z0 = -(tko + 0.02) * dl, zT = (t) => z0 + t * dl;
  const hk = lomena(q.hk), nb = lomena(q.nb), c0 = hk(0), zk = zT(q.tkr) - c0 * 0.25, vz = Math.tan(q.vzo * Math.PI / 180), lz = q.lom ? Math.tan(q.lom[1] * Math.PI / 180) : 0;
  const hlbka = (s) => hk(s) * (s > 0.97 ? 0.5 + 0.5 * Math.sqrt(Math.max(0, 1 - ((s - 0.97) / 0.03) ** 2)) : 1), nab = (s) => zk + nb(s), yKr = (s) => q.yk + vz * s * pol + (q.lom ? lz * Math.max(0, s - q.lom[0]) ** 1.5 / (1 - q.lom[0]) ** 0.5 * pol : 0);
  return { q, dl, z0, rk: q.rk, pol, ct: hk(1), sir, vrch, spod, zT, zk, hlbka, nab, yKr, konY: yKr(1) - 0.06 * hk(1), chvZ: zT(1), chvY: spod(0.95), kolZ: zT(tko) + 0.05 };
}
function stavba(v, F) {
  const S = new Siet(), G = new Siet(), b = new Builder(), T = tvarVetrona(v), { pol, q } = T, NT = 56, NO = 24, f = F, [k0, k1] = q.kab;
  // trup: prierezy od nosa po chvost podľa obrysu z údajov; kabína je sklo, ktoré z obrysu vystupuje
  const kap = (t) => (t <= k0 || t >= k1 ? 0 : q.kb * Math.sin(Math.PI * ((t - k0) / (k1 - k0)) ** 0.75) ** 0.6);
  const rad = (t, sklo) => { const w = T.sir(t), h1 = T.vrch(t) + (sklo ? kap(t) : 0), h0 = T.spod(t), y = h0 + (h1 - h0) * 0.42, z = T.zT(t), R = []; for (let i = 0; i < NO; i++) { const a = i / NO * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); R.push([Math.sign(c) * Math.abs(c) ** 0.8 * w, y + (s > 0 ? Math.abs(s) ** 0.9 * (h1 - y) : -(Math.abs(s) ** 0.8) * (y - h0)), z]); } return R; };
  const tt = Array.from({ length: NT + 1 }, (_, i) => i / NT), i0 = Math.ceil(NO * 0.06), i1 = Math.floor(NO * 0.44), vSkle = (t, i) => t > k0 && t < k1 && i >= i0 && i <= i1;
  S.pas(tt.map((t) => rad(t, false)), (a, i) => { const t = tt[a]; return t < 0.03 ? f.prk : vSkle(t, i) ? 0x1c2126 : t > 0.06 && t < 0.5 && (i === 0 || i === NO / 2) ? f.pruh : f.trup; }, true, (a, i) => tt[a] > k0 && tt[a + 1] < k1 && i >= i0 && i < i1);
  { const kt = tt.filter((t) => t >= k0 && t <= k1 + 1e-9), R = kt.map((t) => { const r = rad(t, true), y = T.spod(t) + (T.vrch(t) - T.spod(t)) * 0.42; return r.slice(i0, i1 + 1).map((p) => [p[0] * 1.015, y + (p[1] - y) * 1.012 + 0.003, p[2]]); }); G.pas(R, f.kabina); if (q.kb > 0.15) for (const j of [0.5]) { const t = k0 + (k1 - k0) * j, r = rad(t, true).slice(i0, i1 + 1); for (let i = 0; i + 1 < r.length; i++) b.rod([r[i][0] * 1.02, r[i][1] + 0.006, r[i][2]], [r[i + 1][0] * 1.02, r[i + 1][1] + 0.006, r[i + 1][2]], 0.012, f.trup, 5); } }
  // krídlo: rezy od trupu po koniec, pás pri konci vo farbe pruhu
  const NS = 30, ss = Array.from({ length: NS + 1 }, (_, i) => 1 - (1 - i / NS) ** 1.5), hore = [0, 1, 0];
  for (const k of [-1, 1]) {
    const R = [], C = []; for (const s of ss) { const c = T.hlbka(s), N = [k * s * pol, T.yKr(s), T.nab(s)]; R.push(profil(N, c, [-k * 0.05, 1, 0], 0.16 - 0.04 * s, 0.025)); C.push(s > 0.9 && s < 0.972 ? f.pruh : f.kridlo); }
    const kon = R[NS], st = kon.reduce((a, p) => [a[0] + p[0] / kon.length, a[1] + p[1] / kon.length, a[2] + p[2] / kon.length], [0, 0, 0]); R.push(kon.map(() => st)); C.push(f.kridlo); S.pas(R, (a) => C[a], true);
    if (q.wl) { const c = T.hlbka(0.96), z = T.nab(1), y = T.yKr(1), W = [[k * (pol - 0.02), y, z + c * 0.05, c * 0.9], [k * (pol + q.wl * 0.14), y + q.wl * 0.5, z + c * 0.38, c * 0.62], [k * (pol + q.wl * 0.24), y + q.wl, z + c * 0.7, c * 0.3]]; S.pas(W.map(([x, yy, zz, cc]) => profil([x, yy, zz], cc, [k, 0.12, 0], 0.1)), f.pruh, true); }
    if (q.gon) { const c = T.ct, z = T.nab(1) + c * 0.4, y = T.yKr(1) + 0.02, x = k * (pol - 0.07), R2 = []; for (let i = 0; i <= 10; i++) { const u = i / 10, r = 0.085 * Math.sin(Math.PI * u) ** 0.7 + 0.002, zz = z + (u - 0.45) * c * 1.25; R2.push(Array.from({ length: 10 }, (_, j) => [x + Math.cos(j / 10 * 6.2832) * r, y + Math.sin(j / 10 * 6.2832) * r, zz])); } S.pas(R2, f.pruh, true); }
  }
  // chvost: kýl so smerovkou, výškovka na trupe, na kýle alebo hore v tvare T
  const zc = T.chvZ, K_ = q.kyl, y0 = (T.vrch(0.93) + T.spod(0.93)) / 2, stupne = K_.okr ? [0, 0.35, 0.7, 0.9, 1] : [0, 0.5, 1], kc = (u) => K_.c * (1 - u * (1 - K_.zu)) * (K_.okr && u > 0.85 ? Math.sqrt(Math.max(0.12, 1 - ((u - 0.85) / 0.16) ** 2)) : 1), kN = (u) => [0, y0 + u * K_.h, zc - K_.c + u * K_.sp + (K_.okr && u > 0.85 ? (K_.c * (1 - u * (1 - K_.zu)) - kc(u)) * 0.5 : 0)];
  const KR = stupne.map((u) => profil(kN(u), kc(u), [1, 0, 0], 0.11)); S.pas(KR, (a, i) => (i > NU * 0.6 && i < NU * 2 - NU * 0.6 ? f.prk : f.trup), true); { const P = KR[KR.length - 1], st = [0, kN(1)[1], kN(1)[2] + kc(1) / 2]; S.pas([P, P.map(() => st)], f.trup, true); }
  const T_ = q.chv >= 1, yv = y0 + q.chv * K_.h + (T_ ? 0.015 : 0), zv = zc - K_.c + q.chv * K_.sp + (T_ ? 0.03 : K_.c * 0.12), cv = q.cv;
  for (const k of [-1, 1]) S.pas([0, 0.5, 0.93, 1].map((s) => profil([k * s * q.vk / 2, yv, zv + s * cv * 0.28], cv * (1 - 0.45 * s) * (s === 1 ? 0.55 : 1), hore, 0.1)), (a, i) => (i > NU * 0.62 && i < NU * 2 - NU * 0.62 && !T_ ? f.trup : f.trup), true);
  // ostroha alebo koliesko pod chvostom, lyža pod nosom, háčik vleku
  const yo = T.chvY, zo = T.zT(0.95); b.rod([0, yo + 0.03, zo - 0.1], [0, yo - 0.08, zo], 0.022, KOV, 8); if (!v.zv) b.rod([-0.025, yo - 0.09, zo], [0.025, yo - 0.09, zo], 0.06, GUMA, 14); else b.box(0, yo - 0.08, zo - 0.03, 0.05, 0.03, 0.22, KOV);
  if (q.lyz) for (let i = 0; i < 6; i++) { const t0 = 0.06 + i * 0.04, A = (t) => [0, T.spod(t) - 0.02, T.zT(t)]; b.rod(A(t0), A(t0 + 0.04), 0.035, 0x6b5a3c, 8); }
  b.rod([0, T.spod(0.03) + 0.02, T.zT(0.03)], [0, T.spod(0.03) - 0.03, T.zT(0.03) + 0.03], 0.012, KOV, 6);
  // vnútro kabíny: prístrojová doska s krytom, knipel, modrá páka bŕzd vľavo, sedadlo; pilot je zvlášť, pri pohľade z očí sa skryje
  const te = k0 + (k1 - k0) * (v.pilot === '2 osoby' ? 0.36 : 0.56), oci = [0, T.vrch(te) + kap(te) - (q.kb > 0.15 ? 0.16 : 0.13), T.zT(te)], td = k0 + (k1 - k0) * (v.pilot === '2 osoby' ? 0.1 : 0.2), wd = T.sir(td) * 1.25, hd = 0.2, doska = { p: [0, oci[1] - 0.3, T.zT(td)], w: wd, h: hd, sklon: 0.25 };
  const n = new Builder(), [dx, dy, dz] = doska.p; n.box(dx, dy, dz, wd, hd, 0.03, 0x15181b, 0, -doska.sklon); n.box(dx, dy + hd / 2 + 0.015, dz + 0.05, wd * 1.08, 0.025, 0.16, 0x0e1012); n.box(dx, dy - hd / 2 - 0.1, dz + 0.02, wd * 0.5, 0.2, 0.03, 0x1b1e22);
  const ys = T.spod(te) + 0.12; n.rod([0, ys, oci[2] - 0.42], [0, ys + 0.34, oci[2] - 0.47], 0.013, 0x2b2f34, 8); n.rod([0, ys + 0.34, oci[2] - 0.47], [0, ys + 0.44, oci[2] - 0.48], 0.02, 0x101214, 8); const xs = -T.sir(te) * 0.78; n.rod([xs, ys + 0.3, oci[2] - 0.5], [xs, ys + 0.3, oci[2] - 0.2], 0.008, KOV, 6); n.rod([xs, ys + 0.3, oci[2] - 0.36], [xs + 0.03, ys + 0.36, oci[2] - 0.36], 0.014, 0x1f5fa8, 8); n.box(0, ys + 0.02, oci[2] + 0.02, T.sir(te) * 1.5, 0.04, 0.45, 0x3a3f45); n.box(0, ys + 0.32, oci[2] + 0.3, T.sir(te) * 1.4, 0.6, 0.04, 0x3a3f45, 0, -0.35);
  const P = new Builder(), sed = v.pilot === '2 osoby' ? [0, (k1 - k0) * 0.4 * v.dl] : [0]; for (const o of sed) { const z = oci[2] + o + 0.06, y = oci[1] - (o ? 0.02 : 0); P.geo(new THREE.SphereGeometry(0.115, 14, 10), 0xe9e6dc, new THREE.Matrix4().makeTranslation(0, y + 0.01, z)); P.box(0, y - 0.1, z - 0.04, 0.1, 0.09, 0.09, 0xe2b48c); P.box(0, y - 0.36, z + 0.06, Math.min(0.42, T.sir(te) * 1.5), 0.42, 0.22, 0x2f4a6b, 0, -0.3); }
  return { T, telo: S.build(), sklo: G.build(), drobne: b.build(), vnutro: n.build(), pilot: P.build(), oci, doska };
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
    this.i = { id, d, op }; const v = najdiVetron(id); if (!v) return; const F = farbyVetrona(v, d), k = id + JSON.stringify(F); if (k === this.k) return; this.k = k; this.v = v; this.zmaz(); this.zrusDosku();
    const s = stavba(v, F), T = (this.T = s.T); this.mT.metalness = v.kov ? 0.55 : 0.08; this.mT.roughness = v.kov ? 0.42 : v.zv ? 0.55 : 0.3;
    const pridaj = (g, m, tien = true) => { const o = new THREE.Mesh(g, m); o.castShadow = tien; o.receiveShadow = true; this.L.add(o); this.D.push(o); return o; };
    this.D = []; pridaj(s.telo, this.mT); pridaj(s.sklo, this.mS, false); pridaj(s.drobne, this.mD); pridaj(s.vnutro, this.mD, false); this.P = pridaj(s.pilot, this.mD, false); this.oci = s.oci; this.doska = s.doska; this.kabina(this.zvnutra);
    this.kol = pridaj(koleso(T.rk), this.mD); this.kol.position.set(0, T.rk, T.kolZ);
    this.B = []; const dlz = T.pol * 0.16; for (const q of [-1, 1]) { const o = pridaj(brzda(dlz), this.mD, false), s0 = 0.36, c = T.hlbka(s0); o.position.set(q * s0 * T.pol, T.yKr(s0) + c * 0.07, T.nab(s0) + c * 0.52); o.userData.y = o.position.y; this.B.push(o); }
    // postoj na zemi: chvost na ostrohe, v hale navyše jedno krídlo na zemi
    this.sklon = Math.atan2(T.chvY - 0.15, T.zT(0.95) - T.kolZ); this.os = T.kolZ; this.naklon = Math.atan2(T.konY - (T.nab(1) + T.ct * 0.8) * Math.sin(this.sklon) - 0.03, T.pol); this.poloz(this.stoj ? 1 : 0, 1); this.diely(0, 1);
  }
  /** k = 0 vodorovne (let), 1 stojí na zemi; kr = 1 krídlo položené na zemi */
  poloz(k, kr = 0) { this.L.rotation.set(this.sklon * k, 0, -this.naklon * k * kr); }
  /** vzdušné brzdy 0 až 1 a podvozok 1 von, 0 dnu (pevný ostáva vonku) */
  diely(br, pod) { this.br = br; this.pod = pod; if (!this.T) return; for (const o of this.B) { o.visible = br > 0.02; o.scale.y = Math.max(0.01, br * 0.16); } const zat = this.v.podvozok === 'zatahovaci'; this.kol.position.y = this.T.rk + (zat ? (1 - pod) * this.T.rk * 1.5 : 0); this.kol.visible = !zat || pod > 0.05; }
  /** pohľad z očí pilota: skryje pilota a sklo spriehľadní; oči sú v this.oci, plocha na prístroje v this.doska = { p, w, h, sklon } (súradnice modelu, pred postojom na zemi) */
  kabina(b) {
    this.zvnutra = !!b; if (this.P) this.P.visible = !b; this.mS.opacity = b ? 0.1 : 0.78; if (b && !this.dos && this.v && typeof document !== 'undefined') { const v = this.v, d = this.doska, pr = Math.min(0.08, d.w / 3.4);
      this.dos = new Doska({ pristroje: [['rychlost', { pad: v.pad, let: v.let, vne: v.vne }], ['vario', { max: 5 }], ['vyska']], stlpce: 3, priemer: pr, roztec: pr * 1.15 }); this.dos.G.position.set(d.p[0], d.p[1], d.p[2] + 0.022); this.dos.G.rotation.x = -d.sklon; this.L.add(this.dos.G); }
    if (this.dos) this.dos.G.visible = !!b;
  }
  /** údaje letu na prístroje (len pri pohľade z očí): T.v m/s, T.vz m/s, T.nm výška nad morom */
  pristroje(T, dt) { if (this.dos && this.zvnutra) this.dos.daj(T, dt); }
  zrusDosku() { if (this.dos) { this.L.remove(this.dos.G); this.dos.uprac(); this.dos = null; } }
  kotul(d) { if (this.kol) this.kol.rotation.x -= d / this.T.rk; }
  zmaz() { for (const o of this.D || []) { this.L.remove(o); o.geometry.dispose(); } this.D = []; this.B = []; this.kol = null; }
  uprac() { this.zmaz(); this.zrusDosku(); this.k = ''; for (const m of [this.mT, this.mS, this.mD]) m.dispose(); }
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
    this.R.diely(this.br, this.pod); this.R.pristroje(T, dt); this.R.poloz(this.st, (T.v || 0) < 1 && !T.let ? 1 : 0); if (!T.let) this.R.kotul((T.v || 0) * dt);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.5 && h < 200; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); this.tien.scale.set(this.R.T.pol * 0.22 + h * 0.01, 1, this.R.T.dl * 0.3 + h * 0.01); }
  }
  /** pohľad z očí: zapne vnútro kabíny; poloha očí a dosky v súradniciach modelu */
  kabina(b) { this.R.kabina(b); }
  get oci() { return this.R.oci; }
  get doska() { return this.R.doska; }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.R.uprac(); this.tien.geometry.dispose(); this.tien.material.dispose(); }
}
