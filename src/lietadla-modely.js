// Modely lietadiel: dopravné podľa skutočných rozmerov typu a malé športové. Nos k −z, stred trupu v nule, jednotky metre.
// Každé lietadlo je jedna sieť s farbou vrcholov (jedno kreslenie), svetlá kreslí naraz src/lietadla.js.
import * as THREE from 'three';
import { Builder } from './build.js';

const BIELA = 0xf3f4f2, SIVA = 0xaeb4b8, TMAVA = 0x2a2e33, SKLO = 0x18222c, MOTOR = 0x8d9499;
export const LAK = new THREE.MeshLambertMaterial({ vertexColors: true });

/** krídlo alebo chvostová plocha: od koreňa ku koncu, k = [x, y, z nábežnej hrany, hĺbka, hrúbka] */
function plocha(b, k, e, col) {
  const rez = ([x, y, z, c, h], zv) => [[x, y, z], [x + (zv ? h / 2 : 0), y + (zv ? 0 : h / 2), z + c * 0.32], [x, y, z + c], [x - (zv ? h / 2 : 0), y - (zv ? 0 : h / 2), z + c * 0.32]];
  const zv = Math.abs(e[1] - k[1]) > Math.abs(e[0] - k[0]), A = rez(k, zv), B = rez(e, zv), kl = zv ? e[1] < k[1] : e[0] < k[0]; // otočenie stien, aby normály mierili von
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (kl !== zv) b.quad(A[i], A[j], B[j], B[i], col); else b.quad(A[i], B[i], B[j], A[j], col); }
  if (kl !== zv) b.quad(B[0], B[1], B[2], B[3], col); else b.quad(B[3], B[2], B[1], B[0], col);
}
/** teleso otočené okolo osi z: P = [[z, polomer, zdvih stredu], …] od nosa dozadu, farba podľa uhla */
function trup(b, P, n, col, spodok = col) {
  const bod = (i, j) => { const [z, r, y = 0] = P[i], a = j / n * Math.PI * 2; return [Math.sin(a) * r, y + Math.cos(a) * r, z]; };
  for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n; j++) {
    const a = bod(i, j), c = bod(i, j + 1), d = bod(i + 1, j + 1), e = bod(i + 1, j), f = Math.abs((j + 0.5) / n - 0.5) < 0.16 ? spodok : col, u = (q, s) => { const [z, r, y = 0] = P[s]; void z; return [q[0] / (r || 1), (q[1] - y) / (r || 1), 0]; };
    for (const T of [[a, e, d], [a, d, c]]) { const m = [0, 0, 0]; T.forEach((q) => { const w = u(q, q === a || q === c ? i : i + 1); m[0] += w[0]; m[1] += w[1]; }); const l = Math.hypot(...m) || 1; b.tri(T[0], T[1], T[2], f, [m[0] / l, m[1] / l, 0]); }
  }
}
/** prúdový motor: gondola so stredom x, y a prednou hranou z */
const prud = (b, x, y, z, r, l, col) => { const g = new Builder(); trup(g, [[0, r * 0.86], [l * 0.12, r], [l * 0.55, r], [l * 0.85, r * 0.72], [l, r * 0.5]], 12, col); posun(b, g, x, y, z); b.geo(new THREE.CircleGeometry(r * 0.86, 12), TMAVA, new THREE.Matrix4().makeRotationY(Math.PI).setPosition(x, y, z + 0.02)); b.geo(new THREE.CircleGeometry(r * 0.5, 10), TMAVA, new THREE.Matrix4().setPosition(x, y, z + l)); };
const posun = (b, g, x, y, z) => { for (let i = 0; i < g.p.length; i += 3) b.p.push(g.p[i] + x, g.p[i + 1] + y, g.p[i + 2] + z); for (const v of g.n) b.n.push(v); for (const v of g.c) b.c.push(v); };

/** rozmery typov: L dĺžka, S rozpätie, r polomer trupu, m motory pod krídlom (na stranu), mr ich polomer, vz = motory vzadu, T = chvost do T, vr = vrtule, hk = hornoplošník */
export const TYPY = {
  uzky: { L: 37.6, S: 35.8, r: 1.98, m: 1, mr: 1.15 },
  uzkyDlhy: { L: 44.5, S: 35.8, r: 1.98, m: 1, mr: 1.2 },
  siroky: { L: 63.7, S: 62, r: 2.9, m: 1, mr: 1.75 },
  stvormotorovy: { L: 72, S: 64.5, r: 3.2, m: 2, mr: 1.35 },
  regionalny: { L: 36.2, S: 28.7, r: 1.55, m: 1, mr: 0.95 },
  vzadu: { L: 32.5, S: 24.8, r: 1.35, vz: 1, mr: 0.72, T: 1 },
  turbovrtulovy: { L: 27.2, S: 27, r: 1.38, vr: 1, hk: 1, T: 1, mr: 0.55 },
  sukromny: { L: 16.5, S: 16.3, r: 0.92, vz: 1, mr: 0.52, T: 1 },
};
/** dopravné lietadlo; c = { chvost, trup, spodok, motor } farby spoločnosti */
function dopravne(t, c) {
  const { L, S, r } = t, b = new Builder(), n0 = -L / 2, T = c.trup ?? BIELA, sp = c.spodok ?? (c.trup ?? 0xd9dcde), tl = t.T ? 1 : 0;
  /** bod tesne nad povrchom nosa: vzdialenosť od špičky v polomeroch, uhol od vrchu */
  const na = (k, u) => { const f = (k - 1.1) / 1.1, R = r * (0.74 + 0.21 * f) * 1.04, y = -r * (0.14 - 0.11 * f); return [Math.sin(u) * R, y + Math.cos(u) * R, n0 + r * k]; };
  trup(b, [[n0, r * 0.06, -r * 0.28], [n0 + r * 0.35, r * 0.42, -r * 0.24], [n0 + r * 1.1, r * 0.74, -r * 0.14], [n0 + r * 2.2, r * 0.95, -r * 0.03], [n0 + r * 3.2, r], [L / 2 - r * 6.6, r], [L / 2 - r * 4, r * 0.82, r * 0.14], [L / 2 - r * 1.7, r * 0.42, r * 0.42], [L / 2, r * 0.1, r * 0.58]], 16, T, sp);
  // okná kabíny a pás okien cestujúcich
  for (const s of [-1, 1]) { for (const [u, w] of [[0.06, 0.5], [0.56, 1.0]]) { const q = [na(1.1, s * u), na(1.1, s * w), na(1.75, s * w), na(1.75, s * u)]; b.quad(...q, SKLO); b.quad(...q.reverse(), SKLO); } b.box(s * r * 0.975, r * 0.2, -r * 0.6, 0.06, r * 0.13, L - r * 11, 0x59636c); }
  const y = t.hk ? r * 0.95 : -r * 0.55, kz = -L * 0.09, ck = t.hk ? S * 0.105 : S * 0.2, ce = t.hk ? S * 0.06 : S * 0.045, sip = t.hk ? 0.02 : 0.27, zd = t.hk ? 0 : S * 0.045;
  for (const s of [-1, 1]) {
    const x = (k) => s * S / 2 * k; if (t.hk) plocha(b, [0, y, kz, ck, ck * 0.17], [x(1), y + 0.2, kz + S * 0.02, ce, ce * 0.12], SIVA);
    else { const c1 = ck * 0.62, z1 = kz + S / 2 * 0.34 * 0.62; plocha(b, [s * r * 0.4, y, kz, ck, ck * 0.11], [x(0.34), y + zd * 0.34, z1, c1, c1 * 0.1], SIVA); plocha(b, [x(0.34), y + zd * 0.34, z1, c1, c1 * 0.1], [x(0.97), y + zd, kz + S / 2 * sip * 2.05, ce, ce * 0.1], SIVA); plocha(b, [x(0.97), y + zd, kz + S / 2 * sip * 2.05, ce, 0.16], [x(1), y + zd + S * 0.055, kz + S / 2 * sip * 2.05 + S * 0.045, ce * 0.45, 0.1], c.konce ?? c.chvost); }
    if (t.m) for (let i = 0; i < t.m; i++) { const f = t.m > 1 ? [0.36, 0.64][i] : 0.33, l = t.mr * 3.4, mz = kz + S / 2 * f * 0.6 - l * 0.55; prud(b, x(f), y + zd * f - t.mr * 1.12, mz, t.mr, l, c.motor ?? T); b.box(x(f), y + zd * f - t.mr * 0.2, mz + l * 0.62, 0.3, t.mr * 0.7, l * 0.7, SIVA); }
    if (t.vz) { const l = t.mr * 4.6; prud(b, s * (r + t.mr * 1.15), r * 0.35, L / 2 - r * 7.2, t.mr, l, c.motor ?? T); b.box(s * (r + t.mr * 0.3), r * 0.35, L / 2 - r * 7.2 + l * 0.5, t.mr * 1.2, 0.16, l * 0.45, SIVA); }
    if (t.vr) { trup0(b, x(0.3), y - 0.35, kz - 2.6, 0.55, 5.4, c.motor ?? T); }
    const hy = tl ? r * 1.0 + S * 0.17 : r * 0.45, hz = tl ? L / 2 - r * 1.6 : L / 2 - r * 3.1; plocha(b, [s * (tl ? 0.05 : r * 0.3), hy, hz, S * (tl ? 0.075 : 0.1), 0.3], [s * S * (tl ? 0.13 : 0.175), hy + (tl ? 0 : S * 0.012), hz + S * (tl ? 0.03 : 0.085), S * 0.04, 0.14], tl ? c.chvost : SIVA);
  }
  const hv = S * 0.17; plocha(b, [0, r * 0.6, L / 2 - r * (tl ? 4.4 : 4.7), S * 0.155, 0.5], [0, r + hv, L / 2 - r * (tl ? 1.9 : 1.4), S * (tl ? 0.09 : 0.06), 0.22], c.chvost);
  const ky = t.hk ? y + 0.2 : y + zd; return { g: b.build(), vrt: t.vr ? [[-S * 0.15, y - 0.35, kz - 2.75, 1.95], [S * 0.15, y - 0.35, kz - 2.75, 1.95]] : [], sv: { kon: [S / 2, ky, t.hk ? kz + 1 : kz + S / 2 * sip * 2.05], chv: [0, r * 0.6, L / 2], vrch: [0, r * 1.05, 0], dol: [0, -r * 1.05, 0], pred: [r * 1.2, y, kz] }, dl: L };
}
const trup0 = (b, x, y, z, r, l, col) => { const g = new Builder(); trup(g, [[0, r * 0.3], [l * 0.12, r * 0.8], [l * 0.4, r], [l * 0.8, r * 0.8], [l, r * 0.2]], 10, col); posun(b, g, x, y, z); };

/** malé lietadlá: h = hornoplošník so vzperami, d = dolnoplošník, u = ultraľahké, k = klzák */
const MALE = { h: { L: 8.3, S: 11, r: 0.62, c: 1.55, hk: 1 }, d: { L: 7.3, S: 9.2, r: 0.56, c: 1.45 }, u: { L: 6.4, S: 9.6, r: 0.5, c: 1.15, hk: 1 }, k: { L: 6.8, S: 15, r: 0.36, c: 0.85, kl: 1 } };
const FARBY = [[0xf3f4f2, 0xc8261c], [0xf3f4f2, 0x1f4fa3], [0xf0c419, 0x23272b], [0xf3f4f2, 0x1f7a3c], [0xd8331f, 0xf3f4f2], [0xf3f4f2, 0xe07b18]];
function male(k, f) {
  const t = MALE[k], { L, S, r } = t, b = new Builder(), [A, P] = FARBY[f % FARBY.length], n0 = -L * 0.32, k0 = L + n0, y = t.hk ? r * 1.15 : t.kl ? r * 0.55 : -r * 0.55, kz = t.kl ? -0.35 : -0.75;
  trup(b, t.kl ? [[n0, 0.04, -0.05], [n0 + 0.5, r * 0.65], [n0 + 1.5, r * 1.05], [0, r * 0.9], [1, r * 0.4, 0.06], [k0, 0.09, 0.12]] : [[n0, r * 0.42, -0.05], [n0 + 0.25, r * 0.78, -0.04], [n0 + 1.1, r * 0.95], [0.9, r], [L * 0.32, r * 0.55, 0.06], [k0, 0.09, 0.16]], 12, A, t.kl ? A : P);
  { const g = new THREE.SphereGeometry(1, 12, 8); b.geo(g, SKLO, new THREE.Matrix4().makeScale(r * 0.82, r * (t.hk ? 0.72 : 0.85), t.kl ? 0.95 : 1.15).setPosition(0, r * (t.hk ? 0.55 : 0.6), t.kl ? n0 + 1.35 : -0.15)); }
  if (!t.kl) b.box(0, r * 0.05, L * 0.14, r * 1.7, 0.1, L * 0.34, P); // pás na boku
  for (const s of [-1, 1]) {
    plocha(b, [0, y, kz, t.c, t.c * 0.14], [s * S * 0.3, y + S * (t.hk ? 0.005 : 0.022), kz + 0.03, t.c * (t.kl ? 0.85 : 0.98), t.c * 0.13], A); plocha(b, [s * S * 0.3, y + S * (t.hk ? 0.005 : 0.022), kz + 0.03, t.c * (t.kl ? 0.85 : 0.98), t.c * 0.13], [s * S / 2, y + S * (t.hk ? 0.012 : 0.042), kz + 0.18, t.c * (t.kl ? 0.42 : 0.7), t.c * 0.08], P);
    if (t.hk) b.rod([s * r * 0.8, -r * 0.6, 0], [s * S * 0.26, y - 0.04, 0.1], 0.04, A, 6); const T = t.kl; plocha(b, [0, T ? 1.35 : 0.2, k0 - 0.95, 0.85, 0.08], [s * S * (T ? 0.085 : 0.155), T ? 1.35 : 0.2, k0 - 0.75, 0.55, 0.05], A);
    if (!t.kl) { b.rod([s * r * 0.5, -r * 0.7, 0.35], [s * 1.15, -r - 0.62, 0.45], 0.045, SIVA, 6).rod([s * 1.08, -r - 0.62, 0.45], [s * 1.22, -r - 0.62, 0.45], 0.2, TMAVA, 12); }
  }
  if (!t.kl) b.rod([0, -r * 0.6, n0 + 0.6], [0, -r - 0.6, n0 + 0.55], 0.045, SIVA, 6).rod([-0.06, -r - 0.62, n0 + 0.55], [0.06, -r - 0.62, n0 + 0.55], 0.19, TMAVA, 12).rod([0, -0.05, n0], [0, -0.05, n0 - 0.3], 0.13, P, 10);
  plocha(b, [0, 0.12, k0 - 1.35, 1.25, 0.1], [0, 1.4, k0 - 0.6, 0.65, 0.06], P);
  return { g: b.build(), vrt: t.kl ? [] : [[0, -0.05, n0 - 0.2, 0.95]], sv: { kon: [S / 2, y + S * 0.012, kz + 0.4], chv: [0, 0.2, k0], vrch: [0, 1.42, k0 - 0.35], dol: [0, -r, 0.2], pred: [0.2, -r * 0.4, n0] }, dl: L };
}

/** vrtuľníky: 1 malý (R44), 2 stredný (EC135, Bell 429), 3 veľký (Mi-17, AW139); rz = polomer rotora, n = počet listov */
const VRTULNIKY = { 1: { L: 9, r: 0.66, rz: 5, n: 2 }, 2: { L: 10.4, r: 0.86, rz: 5.2, n: 4 }, 3: { L: 17, r: 1.3, rz: 8.4, n: 5 } };
const FARBYV = [[0xc8261c, 0xf2c81e], [0xf3f4f2, 0x1f4fa3], [0x1f3a5c, 0xd9dcde], [0xf3f4f2, 0xc8261c], [0x2a2e33, 0xe07b18], [0xf2c81e, 0x23272b]];
function vrtulnik(k, f) {
  const t = VRTULNIKY[k], { r, L } = t, b = new Builder(), [A, P] = FARBYV[f % FARBYV.length], zc = L - L * 0.3, g = (x, y, z, sx, sy, sz, c) => b.geo(new THREE.SphereGeometry(1, 16, 10), c, new THREE.Matrix4().makeScale(sx, sy, sz).setPosition(x, y, z));
  g(0, 0, -r * 0.4, r * 1.02, r * 1.05, r * 2.35, A); g(0, r * 0.12, -r * 1.0, r * 0.97, r * 0.88, r * 1.78, SKLO); b.box(0, r * 1.05, r * 0.4, r * 1.0, r * 0.5, r * 2.2, P); b.box(0, -r * 0.35, r * 0.1, r * 2.02, r * 0.18, r * 2.1, P);
  b.rod([0, r * 0.35, r * 1.1], [0, r * 0.6, zc], r * 0.24, A, 10); plocha(b, [0, r * 0.5, zc - r * 1.1, r * 1.3, 0.1], [0, r * 0.5 + r * 1.7, zc + r * 0.1, r * 0.8, 0.07], P); for (const s of [-1, 1]) { plocha(b, [0, r * 0.55, zc - r * 2.2, r * 0.7, 0.07], [s * r * 1.35, r * 0.55, zc - r * 2.2, r * 0.6, 0.05], P);
    if (k > 2) { b.rod([s * r * 0.9, -r * 0.5, r * 1.2], [s * r * 1.25, -r * 1.35, r * 1.2], 0.09, SIVA, 6).rod([s * r * 1.15, -r * 1.35, r * 1.2], [s * r * 1.35, -r * 1.35, r * 1.2], 0.4, TMAVA, 12); } else { b.rod([s * r * 1.15, -r * 1.55, -r * 2], [s * r * 1.15, -r * 1.55, r * 1.5], 0.045, TMAVA, 6); for (const z of [-r * 1.1, r * 0.8]) b.rod([s * r * 1.15, -r * 1.55, z], [s * r * 0.6, -r * 0.6, z], 0.04, TMAVA, 6); } }
  b.rod([0, r * 1.2, 0], [0, r * 1.85, 0], 0.08, TMAVA, 8); const vb = -r * (k > 2 ? 1.65 : 1.6);
  return { g: b.build(), vrt: [], rot: [0, r * 1.85, 0, t.rz, t.n, 26], zad: [r * 0.16, r * 1.75, zc + r * 0.5, r * 1.0], spodok: -vb, sv: { kon: [r * 1.35, r * 0.55, zc - r * 2], chv: [0, r * 2.1, zc + r * 0.6], vrch: [0, r * 1.4, r * 1.2], dol: [0, -r * 1.1, 0], pred: [0, -r * 0.6, -r * 2.2] }, dl: L };
}
const NAPIS = 'milan bez mapy'; let NAP = null, CES = null; const STI = new Map();
const platno = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const pisz = (x, w, h, v, NAPIS_ = NAPIS) => { x.font = `900 ${v}px "Barlow Condensed", Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(NAPIS_, w / 2, h / 2 + v * 0.04, w * 0.94); };
/** nápis na oboch bokoch a zospodu trupu vírnika */
export const napis = () => { if (!NAP) { const B = new Builder(), uv = [], q = (a, b, c, d) => { B.quad(a, b, c, d, 0xffffff); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); }; q([-0.56, -0.12, -1.3], [-0.56, -0.12, 1.0], [-0.56, 0.26, 1.0], [-0.56, 0.26, -1.3]); q([0.56, -0.12, 1.0], [0.56, -0.12, -1.3], [0.56, 0.26, -1.3], [0.56, 0.26, 1.0]); q([-0.24, -0.62, 1.1], [-0.24, -0.62, -1.3], [0.24, -0.62, -1.3], [0.24, -0.62, 1.1]); const g = B.build(); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.userData.hned = 1; NAP = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: platno(512, 84, (x) => { x.fillStyle = '#f6c51c'; x.fillRect(0, 0, 512, 84); x.fillStyle = '#16191c'; pisz(x, 512, 84, 72); }) })); } return NAP.clone(); };
/** menovka nad vedúcim vírnikom, aby sa skupina dala spoznať aj zo zeme */
export const menovka = (t = NAPIS) => { let m = STI.get(t); if (!m) STI.set(t, m = new THREE.SpriteMaterial({ map: platno(512, 96, (x) => { x.fillStyle = 'rgba(16,21,15,.72)'; x.beginPath(); x.roundRect(4, 4, 504, 88, 24); x.fill(); x.fillStyle = '#ffd84a'; pisz(x, 512, 96, 64, t); }), transparent: true, depthWrite: false, fog: false })); const s = new THREE.Sprite(m); s.renderOrder = 6; return s; };
/** nápis Chmelko na oboch bokoch Cessny a zospodu krídla */
export const napisCessny = () => { if (!CES) { const B = new Builder(), uv = [], q = (a, b, c, d) => { B.quad(a, b, c, d, 0xffffff); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); }; q([-0.655, -0.34, -0.85], [-0.655, -0.34, 1.35], [-0.6, 0.1, 1.35], [-0.6, 0.1, -0.85]); q([0.655, -0.34, 1.35], [0.655, -0.34, -0.85], [0.6, 0.1, -0.85], [0.6, 0.1, 1.35]); q([1.2, 0.56, 0.5], [4.4, 0.56, 0.5], [4.4, 0.56, -0.3], [1.2, 0.56, -0.3]); const g = B.build(); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.userData.hned = 1; CES = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: platno(512, 104, (x) => { x.fillStyle = '#f3f4f2'; x.fillRect(0, 0, 512, 104); x.fillStyle = '#1f4fa3'; pisz(x, 512, 104, 92, 'Chmelko'); }), side: THREE.DoubleSide })); } return CES.clone(); };
/** vírnik: kabína pre dvoch za sebou, voľný rotor, tlačná vrtuľa vzadu a dvojitý chvost */
function virnik(f) {
  const b = new Builder(), A = [0xf6c51c, 0xf3f4f2, 0xc8261c][f % 3], P = 0x23272b;
  trup(b, [[-2.1, 0.08, -0.22], [-1.8, 0.34, -0.15], [-1.2, 0.5, -0.05], [0.2, 0.52, -0.02], [1.0, 0.4, 0.05], [1.5, 0.22, 0.12]], 12, A, A); b.geo(new THREE.SphereGeometry(1, 14, 8), SKLO, new THREE.Matrix4().makeScale(0.44, 0.62, 1.15).setPosition(0, 0.42, -0.55));
  b.box(0, 1.15, 0.55, 0.12, 1.7, 0.24, P, 0, 0.1).box(0, 0.2, 1.25, 0.6, 0.5, 0.6, P); b.rod([0, -0.4, 0.8], [0, -0.3, 3.1], 0.06, P, 8); for (const s of [-1, 1]) { plocha(b, [s * 0.75, -0.4, 2.65, 0.75, 0.06], [s * 0.8, 0.85, 2.85, 0.5, 0.05], A); plocha(b, [0, -0.3, 2.65, 0.7, 0.05], [s * 0.78, -0.3, 2.65, 0.7, 0.05], P); b.rod([s * 0.3, -0.4, 0.5], [s * 0.95, -0.88, 0.6], 0.045, P, 6).rod([s * 0.88, -0.9, 0.6], [s * 1.02, -0.9, 0.6], 0.2, TMAVA, 12); } plocha(b, [0, -0.3, 2.7, 0.8, 0.06], [0, 0.95, 2.95, 0.5, 0.05], A);
  b.rod([0, -0.45, -1.4], [0, -0.85, -1.45], 0.04, P, 6).rod([-0.06, -0.9, -1.45], [0.06, -0.9, -1.45], 0.18, TMAVA, 12);
  return { g: b.build(), vrt: [[0, 0.3, 1.75, 0.86]], rot: [0, 2.02, 0.65, 4.3, 2, 17], spodok: 1.1, sv: { kon: [0.95, -0.5, 0.6], chv: [0, 0.95, 3.2], vrch: [0, 2.1, 0.65], dol: [0, -0.6, 0], pred: [0, -0.2, -2.1] }, dl: 5.2 };
}
const ROTORY = new Map(), DISK = new THREE.MeshBasicMaterial({ color: 0x1a1d20, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false });
/** otáčajúci sa rotor: listy a priehľadný kruh v jednom vrchole, r = [x, y, z, polomer, listy, otáčky rad/s] */
export function rotor([x, y, z, R, n]) {
  const k = R + '|' + n; let q = ROTORY.get(k); if (!q) { const b = new Builder(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; b.box(Math.cos(a) * R * 0.52, 0, -Math.sin(a) * R * 0.52, R * 0.96, 0.03, R * 0.052, TMAVA, a); } q = [b.build(), new THREE.CircleGeometry(R, 32).rotateX(-Math.PI / 2)]; for (const g of q) g.userData.hned = 1; ROTORY.set(k, q); }
  const m = new THREE.Mesh(q[0], LAK), d = new THREE.Mesh(q[1], DISK); m.add(d); m.position.set(x, y, z); return m;
}

const HOTOVE = new Map();
/** hotový tvar podľa kľúča; typ z TYPY + farby spoločnosti, alebo 'm' + druh malého + číslo farby */
export function tvar(typ, c) {
  const k = typ + '|' + (typeof c === 'number' ? c : Object.values(c).join()); let t = HOTOVE.get(k); if (t) return t;
  t = typ === 'mg' ? virnik(c) : typ[0] === 'v' && VRTULNIKY[typ[1]] ? vrtulnik(typ[1], c) : typ[0] === 'm' && MALE[typ[1]] && typ.length === 2 ? male(typ[1], c) : dopravne(TYPY[typ], c); t.g.userData.hned = 1; HOTOVE.set(k, t); return t;
}

const V = { chvost: 0x24408e };
/** farby chvosta a trupu podľa prvých troch písmen volacieho znaku, bez nápisov a znakov spoločností */
const SPOL = { RYR: { chvost: 0x10275c, spodok: BIELA, konce: 0xf1c933 }, RYS: { chvost: 0x10275c, konce: 0xf1c933 }, WZZ: { chvost: 0xc6007e, motor: 0xc6007e, konce: 0x3a1a72 }, WMT: { chvost: 0xc6007e, motor: 0xc6007e }, WUK: { chvost: 0xc6007e, motor: 0xc6007e }, DLH: { chvost: 0x0a1d3d }, AUA: { chvost: 0xd81e2a, spodok: 0x9aa7b0 }, LOT: { chvost: 0x16356f }, CSA: { chvost: 0xc9302c }, TVS: { chvost: 0x1c86c7, motor: 0x1c86c7 }, TVQ: { chvost: 0x1c86c7, motor: 0x1c86c7 }, THY: { chvost: 0xc3202b }, PGT: { chvost: 0xf2b21c, motor: 0xf2b21c }, SXS: { chvost: 0xf08a1c }, UAE: { chvost: 0xb02a2a, trup: 0xf4f1ea }, QTR: { chvost: 0x5c1f3a, trup: 0xd9dbdc }, ETD: { chvost: 0xb89a5e }, BAW: { chvost: 0x22356e }, KLM: { chvost: BIELA, trup: 0x2f9fd8, spodok: BIELA }, AFR: { chvost: 0xdfe3ea, konce: 0x24306b }, SWR: { chvost: 0xd52b1e }, EZY: { chvost: 0xf36f21 }, EJU: { chvost: 0xf36f21, konce: 0xf36f21 }, EWG: { chvost: 0x8b1d4f }, FDB: { chvost: 0x1f5fa8 }, SIA: { chvost: 0x1b2f5e }, UPS: { chvost: 0x4a2c17 }, DHK: { chvost: 0xf2c211, trup: 0xf2c211, spodok: 0xf2c211 }, BCS: { chvost: 0xf2c211, trup: 0xf2c211, spodok: 0xf2c211 }, FDX: { chvost: 0x4d2a7f }, CLX: { chvost: 0xc62a2f }, ROT: { chvost: 0x1c3f7c }, BTI: { chvost: 0xb6cf2f }, FIN: { chvost: BIELA, konce: 0x1b2a5e } };
const INE = [V, { chvost: 0xb3262b }, { chvost: 0x1f7a63 }, { chvost: 0x39424c }, { chvost: 0x2f7fc1 }, { chvost: 0xd9822b }];
export const farbySpol = (let_, h) => SPOL[(let_ || '').slice(0, 3)] || INE[h % INE.length];

/** druh modelu podľa kódu typu ICAO; null = nekresliť (balóny a pozemné) */
export function druhTypu(t, vys, kmh) {
  t = (t || '').toUpperCase();
  if (/^(BALL|DRON|GND|TWR|SHIP|ULTR)/.test(t)) return null; if (/^(GYRO|MTO|CAVA|CALI)/.test(t)) return 'mg';
  if (/^(R22|R44|R66|G2CA|H269|B06|B47|EN28|EN48|EXEC|ALO2|H500)$/.test(t)) return 'v1'; if (/^(MI\d|A139|A149|A169|A189|H60|S70|S76|UH60|S92|AS32|EC25|EC75|B412|B212|UH1|NH90|H47|KA\d)/.test(t)) return 'v3'; if (/^(EC\d|H1[2346]\d|AS\d\d$|A109|A119|B407|B429|B430|B505|B222|BK11|ALO3|GAZL|MD\d\d$|MD60|LAMA)/.test(t)) return 'v2';
  if (/^(A321|A21N|B739|B39M|B3XM|B752|B753)$/.test(t)) return 'uzkyDlhy';
  if (/^(A318|A319|A320|A19N|A20N|B73\d|B37M|B38M|B73|BCS1|BCS3|MD8|MD9|C919)/.test(t)) return 'uzky';
  if (/^(A30|A31|A33|A35|A3ST|A337|B76|B77|B78)/.test(t)) return 'siroky';
  if (/^(A34|A38|B74|A124|A225|IL96|IL76|IL62)/.test(t)) return 'stvormotorovy';
  if (/^(E170|E75|E190|E195|E290|E295|SU95|A148|A158)/.test(t)) return 'regionalny';
  if (/^(CRJ|E135|E145|E35L|F70|F100|B712)/.test(t)) return 'vzadu';
  if (/^(AT4|AT7|DH8|SF34|SB20|F50|L410|JS|D328|E120|AN2|AN3|C295|C30J|C130)/.test(t)) return 'turbovrtulovy';
  if (/^(C25|C5|C6|C7|LJ|GL|F2TH|F9|FA|H25|CL|E5|E45|E50|E55|PRM|HDJT|PC24|BE4|G15|G28|ASTR|GA[4-8])/.test(t)) return 'sukromny';
  if (/^(GLID|AS2|AS3|DISC|DG|LS\d|VENT|JANU|DUOD|ARCU|NIMB)/.test(t)) return 'mk';
  if (/^(C1[4-8]|C2[01]|P28|PA|DA\d|DV2|SR2|SR1|BE[1-3]|Z[1-5]|ZL|M20|RV|AA|TB|DR4|P92|P20|TEC|VIPE|SAVG|WT9|BRI|CRUZ|EV97|CTLS|ULAC|SHRK|PIVI|TL|PC6|PC7|P68|C4|MOR|S10|TOBA|YK|L13|L200)/.test(t)) return /^(C1|C2|PC6|P92|CTLS|SAVG|ULAC|P68)/.test(t) ? 'mh' : 'md';
  return vys > 7500 || kmh > 560 ? 'uzky' : kmh > 330 ? 'sukromny' : kmh > 40 ? 'md' : null;
}
