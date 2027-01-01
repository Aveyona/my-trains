// Model závesného rogala podľa skutočných rozmerov (src/planes/rogala.js): plachta s vlastnou kresbou, rúrky, laná, hrazda, postroj a prilba.
// Počiatok je miesto závesu pilota pod krídlom, nos smeruje k −z, hrazda je 1,55 m pod ním. Používa ho Hangár aj let (RogaloLet).
import * as THREE from 'three';
import { Builder } from '../build.js';
import { ZavesModel, prehybne, ohyb } from '../zaves-model.js';
import { Ruky } from '../pilot.js';
import { najdiRogalo, maKolieska } from './rogala.js';
import { podorys, kresliPlachtu, farbyRogala } from './plachta.js';

const RURA = 0xb9bec3, TMAVA = 0x25282d, LANO = 0x6d7276, GUMA = 0x1b1c1e, NS = 44, NU = 12;
export const HRAZDA = { y: -1.55, x: 0.72, z: -0.12 };

/** výška bodu krídla nad závesom; strana 1 = vrch, 0 = spodok */
function profil(r, P) {
  const hr = r.ds > 0.5 ? 0.125 : 0.02, kl = r.ds > 0.5 ? 0.055 : 0.095, tw = (r.stup < 3 ? 9 : 6) * Math.PI / 180;
  const ob = (u) => (u < 0.32 ? (kl / 0.1024) * (0.64 * u - u * u) : (kl / 0.4624) * (0.36 + 0.64 * u - u * u)), hru = (u) => hr * 5 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
  return (s, u, vrch) => { const c = P.hl(s), zak = 0.02 + 0.2 * s + u * c * Math.tan(tw * s ** 1.25) + 0.05 * Math.max(0, 1 - s * 7) * u, pr = Math.cos(s * (r.lat + 0.4) * Math.PI * 2) * 0.006 * u; // medzi výstuhami sa plachta jemne vydúva
    const V = c * (ob(u) + hru(u)); if (vrch) return zak + V - pr; const d = c * (ob(u) - hru(u) * 0.55), q = Math.max(0, Math.min(1, (u - r.ds + 0.14) / 0.14)); return zak + (r.ds > 0.5 ? d * (1 - q) + (V - 0.006) * q : u < r.ds ? V - 0.006 - c * 0.02 * Math.sin(u / r.ds * Math.PI) : V - 0.006) - pr; };
}
function plocha(r, P, Y, vrch) {
  const p = [], uv = [], I = [], N = NS * 2; for (let i = 0; i <= N; i++) { const a = i / NS - 1, s = Math.min(1, Math.abs(a)) ** 0.85, b = a < 0 ? -1 : 1, x = b * s * P.h; for (let j = 0; j <= NU; j++) { const u = (j / NU) ** 1.5, z = P.nab(s) + P.hl(s) * u; p.push(x, Y(s, u, vrch), z); uv.push(0.5 + (vrch ? 1 : -1) * b * s / 2, 1 - (z - P.z0) / (P.z1 - P.z0)); } }
  const q = NU + 1; for (let i = 0; i < N; i++) for (let j = 0; j < NU; j++) { const a = i * q + j, b = a + 1, c = a + q, d = c + 1; I.push(...(vrch ? [a, b, c, c, b, d] : [a, c, b, c, d, b])); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
/** sploštená rúrka medzi dvoma bodmi, dlhšia strana prierezu ide v smere letu */
function plocha2(b, A, B, sir, hlb, c) { const a = new THREE.Vector3(...A), e = new THREE.Vector3(...B), y = e.clone().sub(a), l = y.length(); y.normalize(); const x = new THREE.Vector3().crossVectors(y, new THREE.Vector3(0, 0, 1)).normalize(), z = new THREE.Vector3().crossVectors(x, y), m = new THREE.Matrix4().makeBasis(x.multiplyScalar(sir), y.multiplyScalar(l), z.multiplyScalar(hlb)).setPosition(a.add(e).multiplyScalar(0.5)); b.geo(new THREE.CylinderGeometry(1, 1, 1, 12), c, m); }
function kostra(r, P, Y, X) {
  const b = new Builder(), { y: hy, x: hx, z: hz } = HRAZDA, zad = P.nab(0) + P.hl(0) + 0.22, nos = [0, -0.03, P.nab(0) + 0.1], chv = [0, 0.02, zad], ma = (k) => X.includes(k), sp = ma('hra'), la = ma('lan') ? 0.0025 : 0.0045, rura = ma('kar') ? TMAVA : RURA, spo = (s, u) => Y(s, u, 0);
  b.rod(nos, [0, -0.05, 0], 0.024, rura, 10).rod([0, -0.05, 0], chv, 0.024, rura, 10).rod(chv, [0, 0.022, zad + 0.06], 0.028, GUMA, 10); b.geo(new THREE.SphereGeometry(0.085, 12, 8), TMAVA, new THREE.Matrix4().makeScale(1, 0.7, 1.3).setPosition(0, 0.02, P.nab(0) + 0.03));
  const sk = 0.62, prK = (k) => [k * sk * P.h, spo(sk, 0.06) + 0.005, P.nab(sk) + 0.1]; for (const k of [-1, 1]) {
    for (let i = 0; i < 10; i++) { const s0 = i / 10 * 0.97, s1 = (i + 1) / 10 * 0.97, B = (s) => [k * s * P.h, (Y(s, 0.03, 1) + spo(s, 0.03)) / 2, P.nab(s) + 0.05 + 0.02 * (1 - s)]; if (r.ds < 0.5) b.rod(B(s0), B(s1), 0.022, rura, 8); }
    const zo = [k * 0.03, -0.1, -0.1], ro = [k * hx, hy, hz]; if (sp) plocha2(b, zo, ro, 0.014, 0.036, TMAVA); else b.rod(zo, ro, 0.0145, rura, 10);
    if (r.ds < 0.5) b.rod([0, -0.02, 0.1], prK(k), 0.025, rura, 10); const K = prK(k); // priečna rúrka, pri dvojitom poťahu je vnútri krídla
    for (const [c, q] of [[nos, 1], [[0, 0.0, zad - 0.12], 1], [[K[0], spo(sk, 0.1) - 0.004, K[2] + 0.04], r.vzp ? 2 : 1]]) if (q) b.rod(ro, c, q === 2 ? 0.015 : la, q === 2 ? TMAVA : LANO, q === 2 ? 8 : 4);
    if (r.vez) { const v = [0, 1.0, -0.06]; b.rod(v, [K[0], Y(sk, 0.08, 1), K[2] + 0.04], la * 0.8, LANO, 4); for (const s of [0.3, 0.5, 0.72]) b.rod([0, 1.0, -0.04], [k * s * P.h, Y(s, 0.97, 1), P.nab(s) + P.hl(s) * 0.97], 0.002, LANO, 3); }
    b.rod([k * hx, hy, hz], [k * (hx + 0.05), hy, hz], 0.022, GUMA, 10);
  }
  if (r.vez) { b.rod([0, Y(0, 0.35, 1) - 0.1, -0.05], [0, 1.0, -0.05], 0.015, rura, 10); b.rod([0, 1, -0.05], [0, Y(0, 0.02, 1), P.nab(0) + 0.06], la * 0.8, LANO, 4).rod([0, 1, -0.05], [0, 0.06, zad - 0.08], la * 0.8, LANO, 4); }
  if (sp) { const Z = (i) => [(i / 8 - 1) * hx, hy, hz - 0.1 * (1 - (i / 8 - 1) ** 2)]; for (let i = 0; i < 16; i++) plocha2(b, Z(i), Z(i + 1), 0.013, 0.032, TMAVA); } else { b.rod([-hx, hy, hz], [hx, hy, hz], 0.0145, rura, 10); for (const k of [-1, 1]) b.rod([k * 0.24, hy, hz], [k * 0.48, hy, hz], 0.018, TMAVA, 10); }
  b.rod([0, -0.04, 0], [0, -0.28, 0], 0.012, 0x17181a, 6); return b.build();
}
/** koliesko na hrazde, os v smere x; lúče ukazujú, že sa točí */
export const KOLESO = 0.13;
function koliesko() {
  const b = new Builder(), L = (x0, x1, q, c) => b.rod([x0, 0, 0], [x1, 0, 0], q, c, 28); L(-0.03, 0.03, KOLESO, GUMA); L(-0.034, 0.034, 0.092, 0xe8b21e); L(-0.036, 0.036, 0.074, TMAVA); L(-0.044, 0.044, 0.03, 0xe8b21e);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; for (const x of [-0.036, 0.036]) b.rod([x, 0, 0], [x, Math.cos(a) * 0.082, Math.sin(a) * 0.082], 0.011, 0xe8b21e, 6); } return b.build();
}
/** postroj visiaci pod krídlom; bežný je otvorený vak, pretekársky hladká špička */
function postroj(c, pret) {
  const b = new Builder(), B = pret ? [[0.02, -0.62], [0.13, -0.58], [0.205, -0.35], [0.225, 0], [0.205, 0.45], [0.16, 0.95], [0.1, 1.4], [0.045, 1.68], [0.01, 1.74]] : [[0.02, -0.42], [0.17, -0.4], [0.205, -0.2], [0.2, 0.25], [0.175, 0.8], [0.15, 1.3], [0.12, 1.42], [0.02, 1.45]];
  const m = (sx, sy) => new THREE.Matrix4().makeScale(sx, sy, 1).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition(0, -1.2, 0); b.geo(new THREE.LatheGeometry(B.map(([x, y]) => new THREE.Vector2(x, y)), 22), c, m(1, 0.92));
  b.box(0, -1.39, 0.35, 0.05, 0.03, pret ? 1.3 : 1.0, 0x17181a); b.box(0, -1.02, 0.12, 0.2, 0.06, 0.55, 0x17181a); for (const z of [-0.14, 0.34]) b.rod([0, -0.28, 0], [0, -1.01, z], 0.009, 0x17181a, 5); for (const k of [-1, 1]) b.box(k * 0.185, -1.2, -0.02, 0.05, 0.1, 0.4, 0x2b2e33); return b.build();
}
/** výška závesu krídla motorového rogala nad zemou; hrazda je potom 0,95 m nad zemou pred pilotom */
export const TROJKOLKA = 2.5;
/** trojkolka motorového rogala pod krídlom. c = farba krytu, tr = tvar podľa typu { kap: 1 malý predný kryt, 2 vaňa okolo posádky, 3 uzavretá škrupina; spat: kryty kolies; mot: 2 dvojtakt, 4 štvortakt; kol: polomer kolies }, pilot = sedí v nej pilot (let).
 *  Vracia { telo, vr, os }: geometriu trojkolky, vrtule (stred v nule, točí sa okolo z) a miesto jej stredu. Počiatok je záves krídla, zem je v −TROJKOLKA. Tvary sú odhad podľa fotografií. */
function trojkolka(c, tr = {}, pilot = 0) {
  const b = new Builder(), v = new Builder(), H = TROJKOLKA, R = 0x2b2f34, K = tr.kol || 0.2, kap = tr.kap || 1, Y = (y) => y - H, rod = (A, B, r, f, n = 8) => b.rod([A[0], Y(A[1]), A[2]], [B[0], Y(B[1]), B[2]], r, f, n), box = (x, y, z, w, h, d, f) => b.box(x, Y(y), z, w, h, d, f);
  const ell = (x, y, z, sx, sy, sz, f, t0 = 0, t1 = Math.PI, os = 0) => b.geo(new THREE.SphereGeometry(1, 22, 14, 0, Math.PI * 2, t0, t1 - t0), f, new THREE.Matrix4().makeScale(sx, sy, sz).multiply(new THREE.Matrix4().makeRotationX(os)).setPosition(x, Y(y), z));
  for (const [x, z] of [[0, -1.4], [-0.85, 1], [0.85, 1]]) { rod([x - 0.07, K, z], [x + 0.07, K, z], K, GUMA, 18); rod([x - 0.078, K, z], [x + 0.078, K, z], K * 0.5, 0xc9ced2, 12); if (tr.spat) ell(x, K + 0.05, z - 0.03, 0.12, K + 0.04, K * 2.1, c, 0, Math.PI * 0.62); }
  rod([0, 0.42, -1.45], [0, 0.42, 1.3], 0.04, R); rod([0, K, -1.4], [0, 0.46, -1.25], 0.028, R);
  for (const s of [-1, 1]) { if (kap === 3) { const m = new THREE.Matrix4().makeRotationZ(s * 0.36).setPosition(s * 0.5, Y(0.36), 1); b.geo(new THREE.BoxGeometry(0.78, 0.035, 0.2), 0x202327, m); } else { rod([s * 0.85, K, 1], [0, 0.48, 0.75], 0.026, R); rod([s * 0.85, K, 1], [0, 0.44, 1.3], 0.02, R); rod([s * 0.85, K + 0.04, 1], [0, 1.05, 1.28], 0.018, R); } }
  rod([0, 0.42, 1.28], [0, H - 0.03, 0], 0.036, R); if (kap < 3) rod([0, 0.44, -1.4], [0, H - 0.06, -0.02], 0.02, R); // stožiar a predná vzpera, škrupina ju nemá
  box(0, 0.55, 0.45, 0.46, 0.08, 0.5, 0x2c3035); box(0, 0.82, 0.72, 0.44, 0.5, 0.08, 0x2c3035); box(0, 0.75, 1.0, 0.46, 0.08, 0.42, 0x2c3035); box(0, 1.05, 1.2, 0.44, 0.52, 0.08, 0x2c3035); if (kap < 2) box(0, 0.3, 0.75, 0.5, 0.26, 0.6, 0xe6e2d3); // sedadlá a nádrž
  if (kap === 1) { ell(0, 0.58, -1.0, 0.31, 0.33, 0.62, c, 0, Math.PI * 0.62, -Math.PI / 2); box(0, 1.0, -0.82, 0.44, 0.3, 0.02, 0x9fc3d6); }
  else if (kap === 2) { ell(0, 0.78, -0.25, 0.44, 0.5, 1.5, c, Math.PI * 0.5, Math.PI); ell(0, 0.8, -1.2, 0.36, 0.42, 0.42, 0x9fc3d6, 0, Math.PI * 0.5); } // vaňa od nosa po zadné sedadlo a nízky štít
  else { ell(0, 0.85, -0.1, 0.5, 0.6, 1.75, c, Math.PI * 0.42, Math.PI); ell(0, 0.93, -0.75, 0.47, 0.72, 0.95, 0x9fc3d6, 0, Math.PI * 0.5); box(0, 0.55, 1.45, 0.5, 0.5, 0.5, c); } // škrupina s preskleným vrchom vpredu, boky ostávajú otvorené pre hrazdu
  box(0, 0.8, -0.72, 0.4, 0.14, 0.05, 0x17191c); for (const s of [-1, 1]) { rod([s * 0.2, 0.42, -0.9], [s * 0.2, 0.42, -0.6], 0.016, R); box(s * 0.2, 0.44, -0.75, 0.1, 0.02, 0.24, 0x3a3f45); }
  if (tr.mot === 4) { box(0, 1.22, 1.5, 0.3, 0.3, 0.42, 0x6a7076); for (const s of [-1, 1]) { rod([s * 0.15, 1.22, 1.4], [s * 0.36, 1.22, 1.4], 0.075, 0x8a9096, 10); rod([s * 0.15, 1.22, 1.58], [s * 0.36, 1.22, 1.58], 0.075, 0x8a9096, 10); rod([s * 0.34, 1.12, 1.4], [s * 0.2, 0.98, 1.8], 0.03, 0xa9aeb2, 8); } box(0, 1.5, 1.38, 0.5, 0.2, 0.05, 0x1d1f22); }
  else { box(0, 1.22, 1.5, 0.4, 0.34, 0.36, 0x6a7076); box(0, 1.45, 1.42, 0.3, 0.1, 0.26, 0x3a3f45); box(0, 1.62, 1.36, 0.46, 0.24, 0.05, 0x1d1f22); rod([-0.26, 1.1, 1.38], [-0.26, 1.0, 1.82], 0.06, 0xa9aeb2, 10); }
  rod([0, 1.22, 1.68], [0, 1.22, 1.86], 0.07, 0xb9bec2, 10); rod([0, 1.22, 1.86], [0, 1.22, 1.93], 0.09, c, 12);
  if (pilot) { box(0, 0.93, 0.5, 0.4, 0.62, 0.26, 0x2f4a6b); box(0, 1.27, 0.48, 0.13, 0.1, 0.13, 0xe2b48c); for (const s of [-1, 1]) { rod([s * 0.13, 0.66, 0.4], [s * 0.17, 0.74, -0.08], 0.085, 0x26364a); rod([s * 0.17, 0.74, -0.08], [s * 0.19, 0.46, -0.62], 0.07, 0x26364a); box(s * 0.19, 0.45, -0.72, 0.11, 0.12, 0.27, 0x1c1c1c); } }
  for (let i = 0; i < 3; i++) v.geo(new THREE.SphereGeometry(1, 10, 8), 0x1b1c1e, new THREE.Matrix4().makeRotationZ(0.5 + i * 2.0944).multiply(new THREE.Matrix4().makeTranslation(0, 0.43, 0)).multiply(new THREE.Matrix4().makeRotationY(0.35)).multiply(new THREE.Matrix4().makeScale(0.075, 0.42, 0.012)));
  return { telo: b.build(), vr: v.build(), os: [0, Y(1.22), 1.88] };
}
let pis = null; const pisma = () => pis || (pis = (document.fonts ? Promise.all([document.fonts.load('700 40px BarlowT', 'Aáčľžšť'), document.fonts.load('600 40px BarlowC', 'Aáčľžšť')]) : Promise.resolve()).catch(() => 0));
const platno = () => { const c = document.createElement('canvas'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export class Rogalo3D {
  /** i = { id, d: { f farby, k vzor, t nápis, x vylepšenia }, dym = farba dymovníc na hrazde }, body = šírka kresby v bodoch */
  constructor(i, body = 2048, pilot = 0) { this.pil = pilot; this.G = new THREE.Group(); this.w = body; this.T = [platno(), platno()]; const k = { roughness: 0.62, metalness: 0 }; this.mV = new THREE.MeshStandardMaterial({ ...k, map: this.T[0], emissive: 0xffffff, emissiveMap: this.T[0], emissiveIntensity: 0.06 }); this.mS = new THREE.MeshStandardMaterial({ ...k, map: this.T[1], emissive: 0xffffff, emissiveMap: this.T[1], emissiveIntensity: 0.16 }); this.mK = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.35 }); this.mP = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }); this.daj(i); }
  /** prerobí len to, čo sa zmenilo */
  daj({ id, d = {}, dym = '', op = [] }) {
    this.i = { id, d, dym, op };
    const r = (this.r = najdiRogalo(id)), P = podorys(r), F = farbyRogala(r, d), X = d.x || [], kt = id + X.join();
    if (id !== this.id) { const Y = (this.Y = profil(r, P)); this.zmaz('v', 's'); this.v = new THREE.Mesh(plocha(r, P, Y, 1), this.mV); this.s = new THREE.Mesh(plocha(r, P, Y, 0), this.mS); this.v.castShadow = true; this.v.receiveShadow = true; this.s.receiveShadow = true; this.G.add(this.v, this.s); this.id = id; this.kF = ''; }
    if (kt !== this.kT) { this.kT = kt; this.zmaz('k'); this.k = new THREE.Mesh(kostra(r, P, this.Y, X), this.mK); this.k.castShadow = true; this.G.add(this.k); }
    const ko = maKolieska(id, d); if (ko !== !!this.ko) { this.zmaz('ko', 'k2'); if (ko) { const g = koliesko(); [this.ko, this.k2] = [-1, 1].map((k) => { const m = new THREE.Mesh(g, this.mP); m.position.set(k * (HRAZDA.x - 0.17), HRAZDA.y, HRAZDA.z); m.castShadow = true; this.G.add(m); return m; }); } }
    if (dym + id !== this.kD) { this.kD = dym + id; this.zmaz('dy'); if (dym) { const b = new Builder(), { x, y, z } = HRAZDA; for (const k of [-1, 1]) b.rod([k * (x + 0.02), y + 0.07, z - 0.02], [k * (x + 0.02), y + 0.07, z + 0.3], 0.034, 0xe7e9ea, 14).rod([k * (x + 0.02), y + 0.07, z + 0.3], [k * (x + 0.02), y + 0.07, z + 0.35], 0.036, parseInt(dym.slice(1), 16), 14); this.dy = new THREE.Mesh(b.build(), this.mP); this.G.add(this.dy); } }
    const st = [op[0], op[4]].map((q) => Math.round((q || 0) / 1000) / 10), V = d.v || [], kF = [1, 2].map((s) => JSON.stringify([F, d.k, d.t, st, V.map((v) => (v.t === 'sprej' ? v.b.filter((b) => b.s === s) : v.s && v.s !== s ? 0 : v))])), kS = this.kF || []; if (V.length && !this.pis) { this.pis = 1; pisma().then(() => this.znova()); } if (kF.join() !== kS.toString()) { this.kF = kF; for (const q of [0, 1]) { if (kF[q] === kS[q]) continue; const t = this.T[q], w = t.image.width; kresliPlachtu(t.image, r, { F, k: d.k, t: d.t, v: V, st, znova: () => this.znova() }, q, this.w); if (w !== t.image.width || t.vys !== t.image.height) { t.dispose(); t.vys = t.image.height; } t.needsUpdate = true; } }
    const kP = id + F.pos + X.includes('pos') + F.pri; if (kP !== this.kP) { this.kP = kP; this.zmaz('p', 'h', 'vr'); if (r.druh === 'motor') { const g = trojkolka(F.pos, r.tr, this.pil); this.mP.side = THREE.DoubleSide; this.p = new THREE.Mesh(g.telo, this.mP); this.vr = new THREE.Mesh(g.vr, this.mP); this.vr.position.set(...g.os); this.G.add(this.vr); } else this.p = new THREE.Mesh(postroj(F.pos, X.includes('pos')), this.mP); const b = new Builder(); b.geo(new THREE.SphereGeometry(0.155, 20, 14), F.pri, new THREE.Matrix4().makeScale(0.92, 1, 1.12)); b.geo(new THREE.SphereGeometry(0.15, 18, 8, Math.PI * 1.15, Math.PI * 0.7, 1.25, 0.62), 0x15181c, new THREE.Matrix4().makeScale(1, 1, 1.18)); this.h = new THREE.Mesh(b.build(), this.mP); this.p.castShadow = this.h.castShadow = true; this.G.add(this.p, this.h); this.prilba(this.pk); }
  }
  /** prekreslí krídlo, keď sa dosťahuje písmo alebo obrázok */
  znova() { if (this.kon) return; this.kF = ''; this.daj(this.i); if (this.naZmenu) this.naZmenu(); }
  /** kde je prilba: poloha [x, y, z] voči závesu */
  prilba(p = [0, -1.08, -0.6]) { this.pk = p; this.h.position.set(...p); }
  /** kolieska prešli po zemi d metrov */
  kotul(d) { if (this.ko) this.ko.rotation.x = this.k2.rotation.x -= d / KOLESO; }
  zmaz(...K) { for (const k of K) if (this[k]) { this.G.remove(this[k]); this[k].geometry.dispose(); this[k] = null; } }
  uprac() { this.kon = 1; this.zmaz('v', 's', 'k', 'p', 'h', 'vr', 'dy', 'ko', 'k2'); this.T.forEach((t) => t.dispose()); for (const m of [this.mV, this.mS, this.mK, this.mP]) m.dispose(); }
}

/** rogalo hráča za letu: kĺbový pilot a tieň ako pri ZavesModel, krídlo, postroj a prilba podľa Hangára. trieda = prístroje v pohľade pilota (src/let-kokpit.js) */
export class RogaloLet extends ZavesModel {
  constructor(scene, i) {
    super(scene, 0); this.G.remove(this.kr); this.kr.material.dispose(); const R = (this.R = new Rogalo3D(i, 1024)), P = this.pilot; for (const m of [R.mV, R.mS, R.mK]) prehybne(m, this.U); this.kr = new THREE.Group(); this.kr.position.y = 1.95; this.kr.add(R.G); this.G.add(this.kr); this.trieda = R.r.zv ? 'retro' : R.r.stup; this.farba = farbyRogala(R.r, i.d || {}).pos; this.hr = { bx: HRAZDA.x, by: HRAZDA.y, bz: HRAZDA.z };
    R.p.position.y = 1.17; P.vak.clear(); P.vak.add(R.p); /* postroj visí okolo tela pilota */ P.prilba.visible = false; R.h.position.set(0, 0, 0); P.hl.add(R.h);
  }
  /** pri pristátí na brucho (T.brucho) pilot ostane ležať, hrazda klesne kolieskami na zem a tie sa točia */
  daj(T, dt, zem) { super.daj(T, dt, zem); this.nz = (this.nz || 0) + ((T.brucho ? 1.95 + HRAZDA.y - KOLESO : 0) - (this.nz || 0)) * Math.min(1, dt * 7); this.G.position.y -= this.nz; if (T.brucho) this.R.kotul(T.v * dt); }
  odlozene(...a) { super.odlozene(...a); if (this.R.ko) this.kr.position.y += KOLESO; }
  uprac() { super.uprac(); this.R.G.add(this.R.p, this.R.h); this.R.uprac(); }
}

/** vlastné motorové rogalo za letu z letiska: rovnaké rozhranie ako RogaloModel (src/rogalo-model.js), tvar a farby podľa Hangára. Pilot sedí 0,45 m za závesom krídla, preto je všetko posunuté o ZT dopredu. */
const ZT = -0.42, RA = new THREE.Vector3(), RB = new THREE.Vector3(), RC = new THREE.Vector3(), NIC = { y: 0, p: 0, a: 0, r: 0 };
export class TrikeLet {
  constructor(scene, i) {
    const R = (this.R = new Rogalo3D(i, 1024, 1)), G = (this.G = new THREE.Group()); this.scene = scene; G.rotation.order = 'YXZ'; this.U = ohyb(); for (const m of [R.mV, R.mS, R.mK]) prehybne(m, this.U); this.kr = new THREE.Group(); this.kr.position.set(0, TROJKOLKA, ZT); this.kr.add(R.G);
    this.telo = R.p; this.telo.position.copy(this.kr.position); this.telo.add(R.vr, R.h); R.prilba([0, 1.45 - TROJKOLKA, 0.48]); this.di = new THREE.Mesh(new THREE.CircleGeometry(0.86, 20), new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide })); this.di.position.copy(R.vr.position); this.telo.add(this.di);
    this.trieda = 'motor'; this.farba = 0x2f4a6b; this.hr = { bx: HRAZDA.x, by: HRAZDA.y, bz: HRAZDA.z }; this.pr = [0, 0.98, ZT - 0.62]; this.ruky = new Ruky(this.farba, R.mP); G.add(this.telo, this.kr, this.ruky.G); this.pz = 0; this.f = 0;
    this.tien = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); this.tien.renderOrder = 2; scene.add(G, this.tien);
  }
  daj(T, dt, zem) {
    const { G, U } = this, o = T.po || NIC, v = T.v || 0; G.visible = true; G.position.set(T.x, T.y + o.y, T.z); G.rotation.set((T.p || 0) * 0.6 + o.p * 0.6, T.a + o.a, -((T.r || 0) + o.r) * 0.7); this.ot = T.ot || 0; this.f += dt * this.ot * 40; this.R.vr.rotation.z = this.f; this.R.vr.visible = this.ot < 0.6; this.di.visible = this.ot > 0.25;
    this.pz += ((T.po ? -o.fi : 0) * 0.13 - this.pz) * Math.min(1, dt * 3); this.kr.rotation.set((T.p || 0) * 0.5 + o.p * 0.5 + this.pz, 0, -(T.r || 0) * 0.45 - o.r * 0.5); U.uO.value = T.let ? 0.003 * (o.n ?? 1) : -0.002 + Math.min(1, v / 14) * 0.002; U.uV.value = T.let ? 0.004 : 0; U.uT.value = (U.uT.value + dt) % 100;
    this.kr.updateMatrix(); for (const i of [0, 1]) { const s = i ? 1 : -1; this.ruky.poloz(i, RA.set(s * 0.2, 1.15, ZT + 0.5), RB.set(s * 0.42, HRAZDA.y, HRAZDA.z).applyMatrix4(this.kr.matrix), RC.set(s, -1, 0), 0.055); }
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.4 && h < 160; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = 2.6 + h * 0.01; this.tien.scale.set(s, 1, s); }
  }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.telo.remove(this.R.vr, this.R.h, this.di); this.di.geometry.dispose(); this.di.material.dispose(); this.tien.geometry.dispose(); this.tien.material.dispose(); this.R.uprac(); }
}
