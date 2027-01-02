// Model vetroňa podľa skutočných rozmerov (src/planes/vetrone.js): trup s kabínou, krídlo s profilom, chvost, koleso, vzdušné brzdy. Jeden spôsob stavby pre všetky typy, tvar určujú údaje stroja.
// Počiatok je na zemi pod ťažiskom, nos smeruje k −z, jednotky metre. Vetron3D stojí v hale (na kolese, jedno krídlo na zemi), VetronLet je stroj hráča za letu.
// Pohyblivé diely (kridielka, klapky, výškovka, smerovka, brzdy, riadiaca páka, bavlnka na kabíne) a ohyb krídla sa hýbu vo vrcholovom programe: každý bod nesie záves a číslo dielu, takže stroj ostáva na pár kreslení.
// Detaily tvaru (prierez trupu, zúženie krídla, veľkosť chvosta, rozsah kormidiel, ohyb krídla, vybavenie kabíny) sú odhad podľa výkresov a fotografií; rozpätie, dĺžka a plocha krídla sú skutočné.
// lod: 0 = celý stroj s kabínou, 0.5 = redšia sieť pre telefón, 1 a viac = stroj v diaľke bez vnútra.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { doskaVetrona } from './pristroje3d.js';
import { najdiVetron, farbyVetrona } from './vetrone.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, GUMA = 0x1b1c1e, KOV = 0x8d9499, NIC = [0, 0, 0, 0];
const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** čísla pohyblivých dielov vo vrcholovom programe */
export const tmavsia = (f, k) => new THREE.Color(f).multiplyScalar(k).getHex();
export const DIEL = { krL: 1, krP: 2, vyL: 3, sm: 4, klL: 5, klP: 6, paka: 7, brz: 10, bavlnka: 11, vyP: 12, brL: 13, brP: 14 }, DIELOV = 16;
/** hladká sieť z radov bodov s farbou každého bodu; rady majú rovnaký počet bodov. kf = [x, y, z, diel] alebo funkcia (bod) → to isté: záves pohyblivého dielu pre ďalšie pásy */
export class Siet {
  constructor() { this.p = []; this.c = []; this.i = []; this.k = []; this.kf = null; this.f = new THREE.Color(); }
  /** R = rady bodov [[x, y, z], …], F = farba radu alebo funkcia (rad, bod) → farba; kruh = rad sa uzavrie do prstenca */
  pas(R, F, kruh = false, vyn = null) {
    const n = R[0].length, z = this.p.length / 3, kf = this.kf; R.forEach((r, a) => r.forEach((q, b) => { this.p.push(q[0], q[1], q[2]); this.f.set(typeof F === 'function' ? F(a, b) : F); this.c.push(this.f.r, this.f.g, this.f.b); const k = kf ? (typeof kf === 'function' ? kf(q) : kf) : NIC; this.k.push(k[0], k[1], k[2], k[3]); }));
    for (let a = 0; a + 1 < R.length; a++) for (let b = 0; b < (kruh ? n : n - 1); b++) { if (vyn && vyn(a, b)) continue; const q = z + a * n + b, w = z + a * n + (b + 1) % n; this.i.push(q, w, q + n, w, w + n, q + n); } return this;
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('kor', new THREE.Float32BufferAttribute(this.k, 4)); g.setIndex(this.i); g.computeVertexNormals(); return g; }
}
/** sieti z Buildera pridá závesy: O = [[x0, x1, y0, y1, z0, z1, [x, y, z, diel]], …], bod v kvádri patrí dielu */
/** štítky s popiskami v kabíne: jedna sieť, jeden obrázok, jedno kreslenie. plochy = [[x, y, z, šírka, výška, sklon, x0, y0, x1, y1]] (stred plochy v modeli, sklon = vrch od pilota, výrez plátna v bodoch zhora), kresli(c, W) nakreslí štvorcové plátno. Bez dokumentu (Node) vráti null. */
export function stitok(plochy, kresli, W = 512) {
  if (typeof document === 'undefined' || !plochy.length) return null; const cv = document.createElement('canvas'); cv.width = cv.height = W; const c = cv.getContext('2d'); c.fillStyle = '#15181b'; c.fillRect(0, 0, W, W); kresli(c, W); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const P = [], N = [], U = [], I = []; plochy.forEach(([x, y, z, w, h, a, x0, y0, x1, y1], j) => { const co = Math.cos(a), si = Math.sin(a); for (const [ex, ey] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + ex * w / 2, y + ey * h / 2 * co, z - ey * h / 2 * si); N.push(0, si, co); U.push((ex < 0 ? x0 : x1) / W, 1 - (ey < 0 ? y1 : y0) / W); } I.push(j * 4, j * 4 + 1, j * 4 + 2, j * 4, j * 4 + 2, j * 4 + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.75 })); m.uprac = () => { g.dispose(); t.dispose(); m.material.dispose(); }; return m;
}
/** pomôcky na kreslenie štítkov: text v rámčeku a okrúhly prístroj s ručičkou */
export const pismo = (c, t, x, y, s = 14, f = '#d8dcdf', z = 'center') => { c.font = `bold ${s}px sans-serif`; c.textAlign = z; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(t, x, y); };
export const ciselnik = (c, x, y, r, n, u, f = '#e8ebee') => { c.fillStyle = '#050607'; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); c.strokeStyle = '#6b7278'; c.lineWidth = 2; c.stroke(); c.strokeStyle = f; c.lineWidth = 1.5; for (let i = 0; i <= 10; i++) { const a = 2.4 + i * 0.45; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); c.lineTo(x + Math.cos(a) * r * 0.93, y + Math.sin(a) * r * 0.93); c.stroke(); } const a = 2.4 + u * 4.5; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72); c.stroke(); pismo(c, n, x, y + r * 0.5, r * 0.26, '#aab1b6'); };
/** zapečené tieňovanie do farieb bodov: plochy otočené nadol sú tmavšie, takže model má tvar aj bez tieňov a odleskov (telefón) */
export function zapec(g, k = 0.26) { const N = g.attributes.normal, C = g.attributes.color; for (let i = 0; i < N.count; i++) { const u = med((N.getY(i) + 0.75) / 1.1, 0, 1), f = 1 - k * (1 - u * u * (3 - 2 * u)); C.setXYZ(i, C.getX(i) * f, C.getY(i) * f, C.getZ(i) * f); } return g; }
export function zavesy(g, O = []) { const P = g.attributes.position, K = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); for (const o of O) if (x >= o[0] && x <= o[1] && y >= o[2] && y <= o[3] && z >= o[4] && z <= o[5]) { K.set(o[6], i * 4); break; } } g.setAttribute('kor', new THREE.BufferAttribute(K, 4)); return g; }
/** pohyb dielov a ohyb krídla vo vrcholovom programe materiálu; U = { uK: uhly dielov, uO: osi dielov, uOh: (ohyb na meter štvorcový, polovica šírky trupu; záporná = ohyb podľa vzdialenosti od zvislej osi, pre listy rotora) } */
export function pohyb(m, U) {
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute vec4 kor;\nuniform float uK[' + DIELOV + '];\nuniform vec3 uO[' + DIELOV + '];\nuniform vec2 uOh;\nvec3 otocDiel(vec3 p, vec3 o, float a) { float c = cos(a), s = sin(a); return p * c + cross(o, p) * s + o * dot(o, p) * (1.0 - c); }\n' + s.vertexShader
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nint kd = int(kor.w + 0.5);\nif (kd > 0) objectNormal = otocDiel(objectNormal, uO[kd], uK[kd]);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nif (kd > 0) transformed = kor.xyz + otocDiel(transformed - kor.xyz, uO[kd], uK[kd]);\nfloat ox = uOh.y < 0.0 ? max(0.0, length(transformed.xz) + uOh.y) : max(0.0, abs(transformed.x) - uOh.y);\ntransformed.y += uOh.x * ox * ox;'); };
  m.customProgramCacheKey = () => 'mypl-pohyb'; return m;
}
export const novePohyby = () => ({ uK: { value: new Float32Array(DIELOV) }, uO: { value: Array.from({ length: DIELOV }, () => new THREE.Vector3(1, 0, 0)) }, uOh: { value: new THREE.Vector2(0, 0.4) } });
/** polovica hrúbky súmerného profilu v podiele hĺbky; u = 0 nábežná, 1 odtoková hrana */
const hrubka = (u, t) => 5 * t * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
export const NU = 12, UU = Array.from({ length: NU + 1 }, (_, i) => (1 - Math.cos(i / NU * Math.PI)) / 2);
/** prstenec profilu: N = nábežná hrana [x, y, z], c = hĺbka (k +z), h = smer hrúbky (jednotkový), t = hrúbka, pr = prehnutie; u0 až u1 = len časť hĺbky (krídlo bez kormidla, samotné kormidlo) */
export function profil(N, c, h, t, pr = 0, u0 = 0, u1 = 1) { const P = [], U = (i) => u0 + UU[i] * (u1 - u0); for (let i = 0; i <= NU; i++) { const u = U(i), d = hrubka(u, t) + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } for (let i = NU - 1; i > 0; i--) { const u = U(i), d = -hrubka(u, t) * 0.8 + pr * 4 * u * (1 - u); P.push([N[0] + h[0] * d * c, N[1] + h[1] * d * c, N[2] + u * c + h[2] * d * c]); } return P; }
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
const stredRadu = (R) => R.reduce((a, p) => [a[0] + p[0] / R.length, a[1] + p[1] / R.length, a[2] + p[2] / R.length], [0, 0, 0]), os = (A, B) => new THREE.Vector3(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize();
function stavba(v, F, lod = 0) {
  const S = new Siet(), G = new Siet(), b = new Builder(), T = tvarVetrona(v), { pol, q } = T, dal = lod >= 1, NT = dal ? 24 : lod ? 40 : 56, NO = dal ? 12 : lod ? 16 : 24, f = F, [k0, k1] = q.kab, OS = {}, Z = [];
  // trup: prierezy od nosa po chvost podľa obrysu z údajov; kabína je sklo, ktoré z obrysu vystupuje. Kovový trup má po obvode tmavšie spoje plechov.
  const kap = (t) => (t <= k0 || t >= k1 ? 0 : q.kb * Math.sin(Math.PI * ((t - k0) / (k1 - k0)) ** 0.75) ** 0.6);
  const rad = (t, sklo) => { const w = T.sir(t), h1 = T.vrch(t) + (sklo ? kap(t) : 0), h0 = T.spod(t), y = h0 + (h1 - h0) * 0.42, z = T.zT(t), R = []; for (let i = 0; i < NO; i++) { const a = i / NO * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); R.push([Math.sign(c) * Math.abs(c) ** 0.8 * w, y + (s > 0 ? Math.abs(s) ** 0.9 * (h1 - y) : -(Math.abs(s) ** 0.8) * (y - h0)), z]); } return R; };
  const tt = Array.from({ length: NT + 1 }, (_, i) => i / NT), i0 = Math.ceil(NO * 0.06), i1 = Math.floor(NO * 0.44), vSkle = (t, i) => t > k0 && t < k1 && i >= i0 && i <= i1, spoj = tmavsia(f.trup, 0.86);
  S.pas(tt.map((t) => rad(t, false)), (a, i) => { const t = tt[a]; return t < 0.03 ? f.prk : vSkle(t, i) ? 0x1c2126 : dal && t > 0.06 && t < 0.5 && (i === 0 || i === NO / 2) ? f.pruh : v.kov && !dal && a % 7 === 3 && t > k1 ? spoj : f.trup; }, true, (a, i) => tt[a] > k0 && tt[a + 1] < k1 && i >= i0 && i < i1);
  const kt = tt.filter((t) => t >= k0 && t <= k1 + 1e-9), KR_ = kt.map((t) => { const r = rad(t, true), y = T.spod(t) + (T.vrch(t) - T.spod(t)) * 0.42; return r.slice(i0, i1 + 1).map((p) => [p[0] * 1.015, y + (p[1] - y) * 1.012 + 0.003, p[2]]); }); G.pas(KR_, f.kabina);
  if (!dal) { const ts = tt.filter((t) => t > 0.06 && t < 0.5); for (const j of [0, NO / 2]) S.pas(ts.map((t) => { const p = rad(t, false)[j]; return [[p[0] * 1.005, p[1] + 0.024, p[2]], [p[0] * 1.005, p[1] - 0.024, p[2]]]; }), f.pruh); } // ozdobný pás na boku trupu s ostrým okrajom
  if (!dal) { // výstelka kabíny: zvnútra je trup sivý, nie vo farbe laku
    const a0 = Math.max(0, tt.findIndex((t) => t >= k0 - 0.03) - 1), a1 = Math.min(NT, tt.findIndex((t) => t > k1 + 0.02)), ts = tt.slice(a0, a1 + 1); S.pas(ts.map((t) => { const y = T.spod(t) + (T.vrch(t) - T.spod(t)) * 0.42; return rad(t, false).map((p) => [p[0] * 0.95, y + (p[1] - y) * 0.95, p[2]]); }), (a, i) => (Math.sin(i / NO * 6.2832) > -0.35 ? 0x8b8f92 : 0x4c5055), true, (a, i) => ts[a] > k0 && ts[a + 1] < k1 && i >= i0 && i < i1); }
  if (!dal) { // rám kabíny: lem po stranách, oblúk vpredu a vzadu, pri dvojmiestnej aj v strede
    const ram = tmavsia(f.trup, 0.8), obluk = (j) => { const r = KR_[med(Math.round(j * (KR_.length - 1)), 0, KR_.length - 1)]; for (let i = 0; i + 1 < r.length; i++) b.rod([r[i][0] * 1.006, r[i][1] + 0.004, r[i][2]], [r[i + 1][0] * 1.006, r[i + 1][1] + 0.004, r[i + 1][2]], 0.011, ram, 5); };
    for (let a = 0; a + 1 < KR_.length; a++) for (const e of [0, KR_[a].length - 1]) b.rod(KR_[a][e], KR_[a + 1][e], 0.008, ram, 5); obluk(0.04); obluk(0.97); if (q.kb > 0.15) obluk(0.5);
  }
  // krídlo: rezy od trupu po koniec, pás pri konci vo farbe pruhu. Klapky a kridielka sú samostatné kusy so závesom v 74 % hĺbky, krídlo je v ich mieste skrátené.
  const NS = dal ? 10 : lod ? 18 : 30, zakl = Array.from({ length: NS + 1 }, (_, i) => 1 - (1 - i / NS) ** 1.5), hore = [0, 1, 0], UH = 0.74, PL = v.klapky ? [[0.075, 0.55, 'kl'], [0.565, 0.955, 'kr']] : [[0.5, 0.955, 'kr']], hr = PL.flatMap((x) => [x[0], x[1]]);
  const ss = [...zakl.filter((s) => hr.every((x) => Math.abs(s - x) > 0.006)), ...hr.flatMap((x) => [x - 0.0015, x + 0.0015])].sort((a, c) => a - c), rez = (s) => (PL.some((x) => s > x[0] && s < x[1]) ? UH : 1), tl = (s) => 0.16 - 0.04 * s;
  for (const k of [-1, 1]) {
    const N = (s) => [k * s * pol, T.yKr(s), T.nab(s)], h = [-k * 0.05, 1, 0], R = [], C = []; for (const s of ss) { R.push(profil(N(s), T.hlbka(s), h, tl(s), 0.025, 0, rez(s))); C.push(s > 0.9 && s < 0.972 ? f.pruh : f.kridlo); }
    const kon = R[R.length - 1], st = stredRadu(kon); R.push(kon.map(() => st)); C.push(f.kridlo); S.pas(R, (a) => C[a], true);
    for (const [a, c, co] of PL) { const sl = ss.filter((s) => s > a && s < c), id = DIEL[co + (k < 0 ? 'L' : 'P')], zp = (s) => [k * s * pol, T.yKr(s) + 0.03 * T.hlbka(s), T.nab(s) + UH * T.hlbka(s)], A = zp(k < 0 ? c : a), B = zp(k < 0 ? a : c); OS[id] = os(A, B); S.kf = [A[0], A[1], A[2], id];
      const Q = sl.map((s) => profil(N(s), T.hlbka(s), h, tl(s), 0.025, UH, 1)), Cq = sl.map((s) => (s > 0.9 && s < 0.972 ? f.pruh : f.kridlo)); S.pas([Q[0].map(() => stredRadu(Q[0])), ...Q, Q[Q.length - 1].map(() => stredRadu(Q[Q.length - 1]))], (r) => Cq[med(r - 1, 0, Cq.length - 1)], true); S.kf = null; }
    if (v.brzdy) { // vzdušná brzda: doska v ploche krídla, ktorá sa zdvihne nad krídlo
      const s0 = 0.28, s1 = 0.44, id = k < 0 ? DIEL.brL : DIEL.brP, bod = (s, u, dy) => { const c = T.hlbka(s); return [k * s * pol, T.yKr(s) + (0.441 * tl(s) * (u < 0.5 ? 1 : 0.93) + 0.025) * c + dy, T.nab(s) + u * c]; }, A = bod(k < 0 ? s1 : s0, 0.46, 0), B = bod(k < 0 ? s0 : s1, 0.46, 0); OS[id] = os(A, B); S.kf = [A[0], A[1], A[2], id];
      S.pas([s0, s1].map((s) => [bod(s, 0.46, 0.002), bod(s, 0.58, 0.002), bod(s, 0.58, 0.012), bod(s, 0.46, 0.012)]), tmavsia(f.kridlo, 0.88), true); S.kf = null; }
    if (q.wl) { const c = T.hlbka(0.96), z = T.nab(1), y = T.yKr(1), W = [[k * (pol - 0.02), y, z + c * 0.05, c * 0.9], [k * (pol + q.wl * 0.14), y + q.wl * 0.5, z + c * 0.38, c * 0.62], [k * (pol + q.wl * 0.24), y + q.wl, z + c * 0.7, c * 0.3]]; S.pas(W.map(([x, yy, zz, cc]) => profil([x, yy, zz], cc, [k, 0.12, 0], 0.1)), f.pruh, true); }
    if (q.gon) { const c = T.ct, z = T.nab(1) + c * 0.4, y = T.yKr(1) + 0.02, x = k * (pol - 0.07), R2 = []; for (let i = 0; i <= 10; i++) { const u = i / 10, r = 0.085 * Math.sin(Math.PI * u) ** 0.7 + 0.002, zz = z + (u - 0.45) * c * 1.25; R2.push(Array.from({ length: 10 }, (_, j) => [x + Math.cos(j / 10 * 6.2832) * r, y + Math.sin(j / 10 * 6.2832) * r, zz])); } S.pas(R2, f.pruh, true); }
    else if (!dal && !q.wl) { const c = T.ct, x = k * (pol - 0.12), y = T.yKr(1) - 0.02, z = T.nab(1) + c * 0.45; b.rod([x, y, z], [x, y - 0.07, z + 0.05], 0.012, KOV, 5); } // oporný oblúčik pod koncom krídla
  }
  // chvost: kýl so smerovkou, výškovka na trupe, na kýle alebo hore v tvare T; smerovka aj výškovka majú záves v 60 % hĺbky
  const zc = T.chvZ, K_ = q.kyl, y0 = (T.vrch(0.93) + T.spod(0.93)) / 2, stupne = K_.okr ? [0, 0.35, 0.7, 0.9, 1] : [0, 0.5, 1], kc = (u) => K_.c * (1 - u * (1 - K_.zu)) * (K_.okr && u > 0.85 ? Math.sqrt(Math.max(0.12, 1 - ((u - 0.85) / 0.16) ** 2)) : 1), kN = (u) => [0, y0 + u * K_.h, zc - K_.c + u * K_.sp + (K_.okr && u > 0.85 ? (K_.c * (1 - u * (1 - K_.zu)) - kc(u)) * 0.5 : 0)], UK = 0.6;
  { const kus = (u0, u1) => { const R = stupne.map((u) => profil(kN(u), kc(u), [1, 0, 0], 0.11, 0, u0, u1)); R.push(R[R.length - 1].map(() => stredRadu(R[R.length - 1]))); return R; }, zs = (u) => [0, kN(u)[1], kN(u)[2] + UK * kc(u)], A = zs(0), B = zs(1);
    S.pas(kus(0, UK), f.trup, true); OS[DIEL.sm] = os(A, B); S.kf = [A[0], A[1], A[2], DIEL.sm]; S.pas(kus(UK, 1), f.prk, true); S.kf = null; }
  const T_ = q.chv >= 1, yv = y0 + q.chv * K_.h + (T_ ? 0.015 : 0), zv = zc - K_.c + q.chv * K_.sp + (T_ ? 0.03 : K_.c * 0.12), cv = q.cv, sv = [0, 0.5, 0.93, 1];
  for (const k of [-1, 1]) { const cs = (s) => cv * (1 - 0.45 * s) * (s === 1 ? 0.55 : 1), kus = (u0, u1) => sv.map((s) => profil([k * s * q.vk / 2, yv, zv + s * cv * 0.28], cs(s), hore, 0.1, 0, u0, u1)), zs = (s) => [k * s * q.vk / 2, yv, zv + s * cv * 0.28 + UK * cs(s)], A = zs(k < 0 ? 0.93 : 0), B = zs(k < 0 ? 0 : 0.93), id = k < 0 ? DIEL.vyL : DIEL.vyP;
    S.pas(kus(0, UK), f.trup, true); OS[id] = os(A, B); S.kf = [A[0], A[1], A[2], id]; S.pas(kus(UK, 1), f.trup, true); S.kf = null; }
  // ostroha alebo koliesko pod chvostom, lyža pod nosom, háčik vleku, snímač tlaku
  const yo = T.chvY, zo = T.zT(0.95); b.rod([0, yo + 0.03, zo - 0.1], [0, yo - 0.08, zo], 0.022, KOV, 8); if (!v.zv) b.rod([-0.025, yo - 0.09, zo], [0.025, yo - 0.09, zo], 0.06, GUMA, 14); else b.box(0, yo - 0.08, zo - 0.03, 0.05, 0.03, 0.22, KOV);
  if (q.lyz) for (let i = 0; i < 6; i++) { const t0 = 0.06 + i * 0.04, A = (t) => [0, T.spod(t) - 0.02, T.zT(t)]; b.rod(A(t0), A(t0 + 0.04), 0.035, 0x6b5a3c, 8); }
  b.rod([0, T.spod(0.03) + 0.02, T.zT(0.03)], [0, T.spod(0.03) - 0.03, T.zT(0.03) + 0.03], 0.012, KOV, 6);
  if (!dal) { if (T_) { const u = 0.82, N = kN(u); b.rod([0, N[1], N[2] + 0.02], [0, N[1], N[2] - 0.42], 0.007, KOV, 5); b.rod([0, N[1], N[2] - 0.42], [0, N[1], N[2] - 0.5], 0.004, 0x2a2d30, 5); } else b.rod([0, T.vrch(0.004) - 0.03, T.zT(0) + 0.02], [0, T.vrch(0.004) - 0.03, T.zT(0) - 0.16], 0.006, KOV, 5);
    b.box(0, T.spod(0.3) - 0.005, T.kolZ, 0.2, 0.012, T.rk * 2.5, 0x22262a); } // otvor podvozku
  const te = k0 + (k1 - k0) * (v.pilot === '2 osoby' ? 0.36 : 0.56), oci = [0, T.vrch(te) + kap(te) - (q.kb > 0.15 ? 0.16 : 0.13), T.zT(te)], td = k0 + (k1 - k0) * (v.pilot === '2 osoby' ? 0.1 : 0.2), wd = T.sir(td) * 1.25, hd = lod ? 0.29 : 0.2, doska = { p: [0, oci[1] - (lod ? 0.345 : 0.3), T.zT(td)], w: lod ? Math.min(wd, 0.33) : wd, h: hd, sklon: 0.25, zv: lod ? 1.45 : 1 }; // na telefóne vyššia doska a väčšie prístroje po dvoch
  const P = new Builder(), sed = v.pilot === '2 osoby' ? [0, (k1 - k0) * 0.4 * v.dl] : [0], ws = Math.min(0.42, T.sir(te) * 1.5);
  // pilot: hlava s klobúkom a okuliarmi, plecia, ruky k páke; pri pohľade z očí sa skryje
  for (const o of sed) { const z = oci[2] + o + 0.06, y = oci[1] - (o ? 0.02 : 0), B_ = dal ? b : P; B_.geo(new THREE.SphereGeometry(0.105, dal ? 8 : 14, dal ? 6 : 10), 0xe2b48c, new THREE.Matrix4().makeTranslation(0, y, z)); B_.geo(new THREE.SphereGeometry(0.112, dal ? 8 : 14, dal ? 4 : 7, 0, 6.2832, 0, 1.5), 0xeeeae0, new THREE.Matrix4().makeTranslation(0, y + 0.02, z)); B_.box(0, y - 0.36, z + 0.06, ws, 0.42, 0.22, 0x2f4a6b, 0, -0.3);
    if (!dal) { B_.geo(new THREE.CylinderGeometry(0.155, 0.165, 0.012, 14), 0xeeeae0, new THREE.Matrix4().makeTranslation(0, y + 0.05, z - 0.005)); B_.box(0, y + 0.012, z - 0.098, 0.16, 0.035, 0.02, 0x14171a); B_.box(0, y - 0.105, z + 0.01, 0.09, 0.07, 0.09, 0xe2b48c); for (const s of [-1, 1]) { B_.rod([s * ws * 0.48, y - 0.2, z + 0.02], [s * ws * 0.5, y - 0.42, z - 0.16], 0.045, 0x2f4a6b, 7); B_.rod([s * ws * 0.5, y - 0.42, z - 0.16], [s * 0.05, y - 0.47, z - 0.44], 0.038, 0x2f4a6b, 7); } } }
  // vnútro kabíny: prístrojová doska s krytom a kompasom, riadiaca páka, modrá páka bŕzd vľavo, zelené vyváženie, žltá rukoväť vypínača, páka podvozku a klapiek, pedále, sedadlo s pásmi, bavlnka na skle
  if (!dal) { const n = b, [dx, dy, dz] = doska.p; n.box(dx, dy, dz, wd, hd, 0.03, 0x15181b, 0, -doska.sklon); n.box(dx, dy + hd / 2 + 0.015, dz + 0.05, wd * 1.08, 0.025, 0.16, 0x0e1012); n.box(dx, dy - hd / 2 - 0.1, dz + 0.02, wd * 0.5, 0.2, 0.03, 0x1b1e22); n.geo(new THREE.SphereGeometry(0.032, 10, 8), 0x101214, new THREE.Matrix4().makeTranslation(dx, dy + hd / 2 + 0.055, dz + 0.04)); n.rod([dx - wd * 0.36, dy - hd / 2 - 0.03, dz + 0.035], [dx - wd * 0.36, dy - hd / 2 - 0.03, dz + 0.075], 0.018, 0xe0b81c, 8);
    for (const [o, i] of sed.map((o, i) => [o, i])) { const zo_ = oci[2] + o, ys = T.spod(te) + 0.12, xs = -T.sir(te) * 0.78, xp = -xs;
      n.rod([0, ys, zo_ - 0.42], [0, ys + 0.22, zo_ - 0.45], 0.013, 0x2b2f34, 8); n.rod([0, ys + 0.22, zo_ - 0.45], [0, ys + 0.31, zo_ - 0.46], 0.02, 0x101214, 8); if (!i) Z.push([-0.045, 0.045, ys - 0.02, ys + 0.34, zo_ - 0.5, zo_ - 0.38, [0, ys, zo_ - 0.42, DIEL.paka]]);
      n.rod([xs, ys + 0.3, zo_ - 0.55], [xs, ys + 0.3, zo_ - 0.1], 0.008, KOV, 6); n.rod([xs, ys + 0.3, zo_ - 0.42], [xs + 0.035, ys + 0.36, zo_ - 0.42], 0.015, 0x1f5fa8, 8); if (!i) Z.push([xs - 0.02, xs + 0.06, ys + 0.275, ys + 0.39, zo_ - 0.445, zo_ - 0.395, [xs, ys - 0.5, zo_ - 0.42, DIEL.brz]]);
      n.rod([xs + 0.01, ys + 0.2, zo_ - 0.3], [xs + 0.04, ys + 0.235, zo_ - 0.3], 0.013, 0x2f9a4c, 8); if (v.klapky) { n.rod([xs, ys + 0.38, zo_ - 0.5], [xs, ys + 0.38, zo_ - 0.18], 0.007, KOV, 6); n.rod([xs, ys + 0.38, zo_ - 0.3], [xs + 0.035, ys + 0.43, zo_ - 0.3], 0.014, 0x101214, 8); }
      if (v.podvozok === 'zatahovaci') { n.rod([xp, ys + 0.3, zo_ - 0.5], [xp, ys + 0.3, zo_ - 0.2], 0.008, KOV, 6); n.rod([xp, ys + 0.3, zo_ - 0.45], [xp - 0.035, ys + 0.36, zo_ - 0.45], 0.014, 0x101214, 8); }
      for (const s of [-1, 1]) n.box(s * 0.11, ys + 0.1, zo_ - 0.95, 0.09, 0.13, 0.02, 0x2b2f34, 0, -0.5); // pedále
      n.box(0, ys + 0.02, zo_ + 0.02, T.sir(te) * 1.5, 0.04, 0.45, 0x3a3f45); n.box(0, ys + 0.32, zo_ + 0.3, T.sir(te) * 1.4, 0.6, 0.04, 0x3a3f45, 0, -0.35); n.box(0, ys + 0.66, zo_ + 0.4, 0.2, 0.16, 0.05, 0x24282c, 0, -0.2); for (const s of [-1, 1]) n.box(s * 0.09, ys + 0.36, zo_ + 0.275, 0.04, 0.5, 0.012, 0x7f8a92, 0, -0.35); }
    if (!lod) { const ys = T.spod(te) + 0.12, xw = T.sir(te) * 0.86; n.box(xw, ys + 0.24, oci[2] - 0.25, 0.02, 0.13, 0.3, 0x2b2f34); n.rod([dx + wd * 0.42, dy + hd / 2 + 0.03, dz + 0.1], [dx + wd * 0.42, dy + hd / 2 + 0.03, dz + 0.14], 0.014, 0xc62828, 8); n.rod([dx - wd * 0.42, dy + hd / 2 + 0.03, dz + 0.1], [dx - wd * 0.42, dy + hd / 2 + 0.03, dz + 0.14], 0.014, 0xe9e9e4, 8); n.rod([dx + wd * 0.34, dy - hd / 2 - 0.04, dz + 0.035], [dx + wd * 0.34, dy - hd / 2 - 0.04, dz + 0.07], 0.012, 0x101214, 8); } // vrecko na mapy, červená rukoväť núdzového odhodenia a biela záklopka kabíny, vetranie
    const tb = k0 + (k1 - k0) * (v.pilot === '2 osoby' ? 0.16 : 0.3), yb = T.vrch(tb) + kap(tb) * 1.012 + 0.012, zb = T.zT(tb); n.rod([0, yb, zb], [0, yb + 0.012, zb + 0.13], 0.004, 0xd02a2a, 4); Z.push([-0.01, 0.01, yb - 0.01, yb + 0.03, zb - 0.01, zb + 0.14, [0, yb, zb, DIEL.bavlnka]]); OS[DIEL.bavlnka] = new THREE.Vector3(0, 1, 0.1).normalize(); }
  return { T, telo: lod ? zapec(S.build()) : S.build(), sklo: G.build(), drobne: zavesy(b.build(), Z), pilot: dal ? null : zavesy(P.build()), oci, doska, OS, stit: [[doska.p[0], doska.p[1] - hd / 2 - 0.1, doska.p[2] + 0.037, wd * 0.48, 0.19, 0, 0, 0, 512, Math.round(512 * 0.19 / (wd * 0.48))]], x0: T.sir(q.tkr) };
}
/** koleso s diskom, os v smere x, stred v počiatku */
function koleso(r) { const b = new Builder(); b.rod([-0.055, 0, 0], [0.055, 0, 0], r, GUMA, 22); b.rod([-0.06, 0, 0], [0.06, 0, 0], r * 0.55, 0xc9ced2, 14); return zavesy(b.build()); }
export class Vetron3D {
  /** i = { id, d: { f: zmenené farby }, op, lod }; stoj = v hale stojí na kolese s jedným krídlom na zemi */
  constructor(i, stoj = true) {
    this.G = new THREE.Group(); this.L = new THREE.Group(); this.L.rotation.order = 'ZXY'; this.G.add(this.L); this.stoj = stoj; this.U = novePohyby(); this.lod = (i && i.lod) || 0;
    this.mT = pohyb(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.08, side: THREE.DoubleSide }), this.U); this.mS = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.78, side: THREE.DoubleSide }); this.mD = pohyb(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 }), this.U);
    this.br = 0; this.pod = 1; if (i) this.daj(i);
  }
  /** prerobí model, keď sa zmenil stroj alebo jeho farby */
  daj({ id, d = {}, op = [], lod = this.lod }) {
    this.i = { id, d, op }; this.lod = lod; const v = najdiVetron(id); if (!v) return; const F = farbyVetrona(v, d), k = id + lod + JSON.stringify(F); if (k === this.k) return; this.k = k; this.v = v; this.zmaz(); this.zrusDosku();
    const s = stavba(v, F, lod), T = (this.T = s.T); this.mT.metalness = v.kov ? 0.55 : 0.08; this.mT.roughness = v.kov ? 0.42 : v.zv ? 0.55 : 0.3;
    const pridaj = (g, m, tien = true) => { const o = new THREE.Mesh(g, m); o.castShadow = tien; o.receiveShadow = true; this.L.add(o); this.D.push(o); return o; };
    this.D = []; pridaj(s.telo, this.mT); pridaj(s.sklo, this.mS, false); pridaj(s.drobne, this.mD); this.P = s.pilot ? pridaj(s.pilot, this.mD, false) : null; this.oci = s.oci; this.doska = s.doska; this.stit = s.stit; this.kabina(this.zvnutra);
    this.kol = pridaj(koleso(T.rk), this.mD); this.kol.position.set(0, T.rk, T.kolZ);
    for (const n in s.OS) this.U.uO.value[n].copy(s.OS[n]); this.U.uOh.value.set(0, s.x0); this.oh = (v.tv.ohyb || 0.25) / (T.pol - s.x0) ** 2; this.U.uK.value.fill(0);
    // postoj na zemi: chvost na ostrohe, v hale navyše jedno krídlo na zemi
    this.sklon = Math.atan2(T.chvY - 0.15, T.zT(0.95) - T.kolZ); this.os = T.kolZ; this.naklon = Math.atan2(T.konY - (T.nab(1) + T.ct * 0.8) * Math.sin(this.sklon) - 0.03, T.pol); this.poloz(this.stoj ? 1 : 0, 1); this.diely(0, 1); if (this.stoj) this.riadenie({ vy: 0.5, n: -0.15 });
  }
  /** k = 0 vodorovne (let), 1 stojí na zemi; kr = 1 krídlo položené na zemi */
  poloz(k, kr = 0) { this.L.rotation.set(this.sklon * k, 0, -this.naklon * k * kr); }
  /** vzdušné brzdy 0 až 1 a podvozok 1 von, 0 dnu (pevný ostáva vonku) */
  diely(br, pod) { this.br = br; this.pod = pod; if (!this.T) return; const K = this.U.uK.value; K[DIEL.brL] = K[DIEL.brP] = -br * 1.4; K[DIEL.brz] = br * 0.3; const zat = this.v.podvozok === 'zatahovaci'; this.kol.position.y = this.T.rk + (zat ? (1 - pod) * this.T.rk * 1.5 : 0); this.kol.visible = !zat || pod > 0.05; }
  /** kormidlá −1 až 1: kr kridielka (kladné = náklon doprava), vy výškovka (kladné = nos dolu), sm smerovka (kladné = doprava), kl klapky 0 až 1, n násobok preťaženia pre ohyb krídla, sk sklz pre bavlnku */
  riadenie({ kr = 0, vy = 0, sm = 0, kl = 0, n = 0, sk = 0 }) {
    const K = this.U.uK.value, kla = kl * 0.45; K[DIEL.krL] = kr * 0.38 + kla * 0.3; K[DIEL.krP] = -kr * 0.38 + kla * 0.3; K[DIEL.klL] = K[DIEL.klP] = kla; K[DIEL.vyL] = K[DIEL.vyP] = vy * 0.36; K[DIEL.sm] = sm * 0.5; K[DIEL.bavlnka] = sk;
    const a = Math.hypot(kr, vy) * 0.28; K[DIEL.paka] = a; if (a > 1e-4) this.U.uO.value[DIEL.paka].set(-vy, 0, -kr).normalize(); this.U.uOh.value.x = this.oh * n;
  }
  /** pohľad z očí pilota: skryje pilota a sklo spriehľadní; oči sú v this.oci, plocha na prístroje v this.doska = { p, w, h, sklon } (súradnice modelu, pred postojom na zemi) */
  kabina(b) {
    this.zvnutra = !!b; if (this.P) this.P.visible = !b; this.mS.opacity = b ? 0.1 : 0.78; if (b && !this.dos && this.v && this.lod < 1 && typeof document !== 'undefined') { this.dos = doskaVetrona(this); this.dos.G.scale.setScalar(this.doska.zv || 1); const v = this.v, H = this.stit[0][9];
      // štítok pod prístrojmi: rádio, najvyššia rýchlosť a hmotnosť zo skutočných údajov stroja, popisy pák podľa farieb
      this.sti = this.lod ? null : stitok(this.stit, (c, W) => { const k = H / 200; c.fillStyle = '#0a0c0d'; c.fillRect(W * 0.08, 10 * k, W * 0.84, 46 * k); pismo(c, '122.500', W * 0.5, 34 * k, 34 * k, '#7be08a'); pismo(c, 'RÁDIO', W * 0.5, 68 * k, 13 * k, '#9aa1a6'); c.strokeStyle = '#9aa1a6'; c.lineWidth = 2; c.strokeRect(W * 0.06, 82 * k, W * 0.88, 52 * k); pismo(c, `NAJVIAC ${v.vne} km/h`, W * 0.5, 98 * k, 17 * k); pismo(c, `NAJVIAC ${v.mtow} kg`, W * 0.5, 120 * k, 17 * k);
        const P = [['#e0b81c', 'VYPNUTIE LANA'], ['#3f8fe0', 'BRZDY'], ['#3fbf62', 'VYVÁŽENIE']]; if (v.klapky) P.push(['#d8dcdf', 'KLAPKY']); if (v.podvozok === 'zatahovaci') P.push(['#d8dcdf', 'PODVOZOK']); P.forEach(([f, t], i) => { const x = W * (0.08 + (i % 2) * 0.46), y = (150 + Math.floor(i / 2) * 17) * k; c.fillStyle = f; c.fillRect(x, y - 5 * k, 12 * k, 10 * k); pismo(c, t, x + 18 * k, y, 12 * k, '#d8dcdf', 'left'); }); }); if (this.sti) this.L.add(this.sti); }
    if (this.dos) this.dos.G.visible = !!b; if (this.sti) this.sti.visible = !!b;
  }
  /** údaje letu na prístroje (len pri pohľade z očí): T.v m/s, T.vz m/s, T.nm výška nad morom */
  pristroje(T, dt) { if (this.dos && this.zvnutra) this.dos.daj(T, dt); }
  zrusDosku() { if (this.dos) { this.L.remove(this.dos.G); this.dos.uprac(); this.dos = null; } if (this.sti) { this.L.remove(this.sti); this.sti.uprac(); this.sti = null; } }
  kotul(d) { if (this.kol) this.kol.rotation.x -= d / this.T.rk; }
  zmaz() { for (const o of this.D || []) { this.L.remove(o); o.geometry.dispose(); } this.D = []; this.P = null; this.kol = null; }
  uprac() { this.zmaz(); this.zrusDosku(); this.k = ''; for (const m of [this.mT, this.mS, this.mD]) m.dispose(); }
}

/** vetroň hráča za letu: { G, daj(T, dt, zem), skry(), uprac() }. T = { x, y, z, a, p, r, v, vz, let, br (brzdy 0 až 1), kl (klapky 0 až 1), pod (podvozok 1 von, 0 dnu) }; y je výška zeme pod kolesom.
 *  Výchylky kormidiel sa odhadujú zo zmeny náklonu, sklonu a smeru, ohyb krídla z náklonu a zo zmien zvislej rýchlosti (v nepokojnom vzduchu sa krídlo chveje). */
export class VetronLet {
  constructor(scene, i) {
    this.scene = scene; this.R = new Vetron3D(i, false); this.G = this.R.G; this.G.rotation.order = 'YXZ'; this.trieda = 'vetron'; this.br = 0; this.pod = 1; this.st = 1; this.q = { kr: 0, vy: 0, sm: 0, kl: 0, n: 0, sk: 0, c: 0 }; scene.add(this.G);
    this.tien = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.22, depthWrite: false })); this.tien.visible = false; scene.add(this.tien);
  }
  daj(T, dt, zem) {
    const G = this.G, k = Math.min(1, dt * 6); G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set(T.lpa ? T.lp || 0 : T.p || 0, T.a || 0, -(T.r || 0)); /* pri loopingu je T.lp celý uhol sklonu */
    this.br += (med(T.br || 0, 0, 1) - this.br) * k; this.pod += (med(T.pod ?? 1, 0, 1) - this.pod) * Math.min(1, dt * 2.5); this.st += ((T.let ? 0 : 1) * (1 - hl(6, 14, T.v || 0)) - this.st) * Math.min(1, dt * 3); // na zemi pri malej rýchlosti klesne chvost
    this.R.diely(this.br, this.pod); this.R.pristroje(T, dt); this.R.poloz(this.st, (T.v || 0) < 1 && !T.let ? 1 : 0); if (!T.let) this.R.kotul((T.v || 0) * dt);
    const q = this.q, m = this.m || (this.m = { r: T.r || 0, p: T.p || 0, a: T.a || 0, vz: T.vz || 0 }), d = Math.max(dt, 1e-3), dr = uhol((T.r || 0) - m.r) / d, dp = uhol((T.p || 0) - m.p) / d, da = uhol((T.a || 0) - m.a) / d, az = ((T.vz || 0) - m.vz) / d, vp = (this.R.v.pad || 65) / 3.6, tlak = med(((T.v || 0) / vp) ** 2, 0, 1), j = Math.min(1, dt * 5); m.r = T.r || 0; m.p = T.p || 0; m.a = T.a || 0; m.vz = T.vz || 0; q.c += dt;
    /* let môže poslať T.kri, T.vys, T.sme (−1 až 1, ako pri lietadlách: vys kladné = nos hore) a T.turb (0 až 1) */ q.kr += ((T.kri !== undefined ? med(T.kri, -1, 1) : med(dr * 1.6, -1, 1)) - q.kr) * j; q.vy += ((T.vys !== undefined ? -med(T.vys, -1, 1) : med(-dp * 3 - (T.let ? 0.08 : -0.3 * (1 - tlak)), -1, 1)) - q.vy) * j; q.sm += ((T.sme !== undefined ? med(T.sme, -1, 1) : med(dr * 1.1 - da * 0.25, -1, 1)) - q.sm) * j; q.kl += (med(T.kl || 0, 0, 1) - q.kl) * Math.min(1, dt * 2);
    q.n += (med((T.g !== undefined && T.let ? T.g : (T.let ? 1 / Math.max(0.35, Math.cos(T.r || 0)) : tlak) + med(az / 9.81, -1.2, 1.2)) + (T.turb || 0) * 0.35 * (Math.sin(q.c * 11.3) + 0.6 * Math.sin(q.c * 19.7 + 1)) - 0.15, -1, 5) - q.n) * Math.min(1, dt * 9); q.sk += (med(-q.sm * 0.5 + da * 0.3, -0.6, 0.6) + Math.sin(q.c * 23) * 0.04 * tlak - q.sk) * Math.min(1, dt * 8); this.R.riadenie(q);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.5 && h < 200; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); this.tien.scale.set(this.R.T.pol * 0.22 + h * 0.01, 1, this.R.T.dl * 0.3 + h * 0.01); }
  }
  /** pohľad z očí: zapne vnútro kabíny; poloha očí a dosky v súradniciach modelu */
  kabina(b) { this.R.kabina(b); }
  get oci() { return this.R.oci; }
  get doska() { return this.R.doska; }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.R.uprac(); this.tien.geometry.dispose(); this.tien.material.dispose(); }
}
