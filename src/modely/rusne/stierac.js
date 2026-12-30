// Stierače podľa typu rušňa: rovnaké vonku aj v kabíne. Čap je na skrini pod sklom alebo nad ním, rameno sa kýva po rovine preloženej tvarom čela.
// TYPY sú z fotografií: O = okno v predĺžení [X0, X1, Y0, Y1] (strana +x), p = čap [x, y] (pod oknom alebo nad ním), r = 1 dvojité rameno (lišta ostáva zvislá),
// k = kde parkuje (−1 pri strede rušňa, 1 pri kraji), L = najdlhšia lišta, max = najväčšia výchylka v stupňoch, jeden = jediný stierač, spolu = obidva sa kývu rovnakým smerom.
// Roviny a dĺžku čapu na každom čele zmeral tools/stierace.py do data/stierace.json. Po zmene TYPY alebo tvaru čela ho treba spustiť znova.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import ROVINY from '../../../data/stierace.json';

const E36 = { O: [0.08, 1.17, 2.75, 3.47], p: [0.72, 2.63], k: -1, L: 0.52 }, E75 = { O: [0.1, 1.16, 2.8, 3.36], p: [0.64, 2.765], k: -1, L: 0.42 }, E18 = { O: [0.18, 0.96, 2.74, 3.22], p: [0.62, 3.33], r: 1, k: -1, L: 0.4 }, E24 = { O: [0.12, 0.92, 2.82, 3.5], p: [0.38, 3.64], k: 1, L: 0.5 };
const E751 = { O: [0.1, 1.28, 2.86, 3.4], p: [0.66, 2.77], r: 1, k: -1, L: 0.36 }, E81 = { O: [0.1, 1.22, 2.1, 2.94], p: [0.6, 3.04], k: 1, L: 0.52, spolu: 1 }, E770 = { O: [0.94, 1.38, 2.9, 3.58], p: [1.2, 3.68], k: 1, L: 0.42 }, E11 = { O: [0.07, 1.36, 2.89, 3.54], p: [0.72, 3.575], k: -1, L: 0.5, max: 62 };
export const TYPY = {
  350: { O: [0.08, 1.06, 2.7, 3.78], p: [0.6, 2.56], r: 1, k: -1, L: 0.62 }, 363: E36, 362: E36, 163: E36, 162: E36, 263: E36, 361: E36, 131: { ...E36, p: [0.76, 2.62], r: 1, L: 0.46 },
  754: E75, 750: E75, 753: E75, 757: E75, 756: E75, 749: E751, 751: E751, 752: E751, 742: { O: [0.94, 1.38, 2.74, 3.4], p: [1.2, 3.48], k: 1, L: 0.42 }, 770: E770, 771: E770,
  t47: { O: [0.45, 0.89, 2.08, 2.84], p: [0.64, 2.93], k: 1, L: 0.4 },
  7426: { O: [-0.66, 1.3, 3.13, 3.77], p: [0.32, 3.8], k: 1, L: 0.5, max: 60, jeden: 1 }, 735: { O: [0.64, 1.18, 3.56, 4.0], p: [0.92, 4.07], k: 1, L: 0.3 }, 736: { O: [-0.58, 0.58, 3.38, 3.94], p: [0.05, 4.0], k: 1, L: 0.42, max: 62, jeden: 1 },
  730: { O: [0.42, 1.0, 3.46, 3.9], p: [0.62, 3.965], k: 1, L: 0.34 }, 731: { O: [0.1, 1.16, 3.43, 3.86], p: [0.62, 3.93], k: 1, L: 0.34 }, 710: { O: [0.32, 1.18, 3.05, 3.45], p: [0.74, 3.51], k: 1, L: 0.3 },
  720: [{ O: [0.5, 1.3, 2.72, 3.22], p: [0.86, 3.255], k: 1, L: 0.38, spolu: 1 }, { O: [0.92, 1.35, 2.7, 3.22], p: [1.14, 3.255], k: 1, L: 0.38 }], 721: [{ O: [0.48, 1.32, 2.74, 3.34], p: [0.88, 3.42], k: 1, L: 0.44, spolu: 1 }, { O: [0.95, 1.37, 2.74, 3.34], p: [1.16, 3.42], k: 1, L: 0.42 }],
  781: { O: [0.1, 1.24, 2.88, 3.36], p: [0.98, 3.46], k: 1, L: 0.36 }, 381: { O: [-0.78, 0.78, 2.7, 3.36], p: [0.12, 2.5], r: 1, k: -1, L: 0.62, jeden: 1 }, 383: { O: [0.1, 1.14, 2.72, 3.44], p: [0.5, 2.56], r: 1, k: -1, L: 0.6 },
  240: E24, 230: E24, 181: E18, 183: E18, 130: E18, 140: E18, 110: E11, 210: E11, 810: E81, 812: E81, 811: E81, 813: { ...E81, O: [0.1, 1.26, 2.1, 2.9] }, 8131: { O: [0.04, 1.22, 2.12, 2.96], p: [0.63, 3.07], r: 1, k: 1, L: 0.62, spolu: 1 },
  850: { O: [0.42, 0.98, 2.1, 2.9], p: [0.72, 3.0], k: 1, L: 0.5 },
  840: { O: [-0.8, 0.8, 1.97, 3.0], p: [-0.05, 1.82], r: 1, k: 1, L: 0.85, jeden: 1 }, 861: { O: [-0.54, 0.54, 2.4, 3.4], p: [0.08, 2.32], r: 1, k: -1, L: 0.85, jeden: 1 }, 8611: { O: [-0.54, 0.54, 2.4, 3.4], p: [0.08, 2.32], r: 1, k: -1, L: 0.85, jeden: 1 }, 660: { O: [-0.84, 0.84, 2.08, 3.26], p: [0.12, 1.9], r: 1, k: -1, L: 0.9, jeden: 1 }, 661: { O: [-0.84, 0.84, 2.08, 3.26], p: [0.12, 1.9], r: 1, k: -1, L: 0.9, jeden: 1 },
  495: { O: [0.06, 1.02, 1.78, 2.79], p: [0.86, 1.63], r: 1, k: 1, L: 0.6 },
  425: { O: [0.06, 1.04, 1.64, 2.56], p: [0.86, 1.5], r: 1, k: 1, L: 0.6 },
  561: { O: [-0.8, 0.8, 2.46, 3.5], p: [-0.2, 2.34], r: 1, k: -1, L: 0.62, jeden: 1 }, 671: { O: [-0.86, 0.86, 2.32, 3.18], p: [0, 2.17], k: -1, L: 0.66, max: 74, jeden: 1 }, 460: { O: [0.1, 1.06, 2.46, 3.02], p: [0.56, 3.12], k: -1, L: 0.44, spolu: 1 },
  '69muv': { O: [0.07, 1.02, 2.05, 2.6], p: [0.5, 2.68], k: 1, L: 0.38 },
};
const typ = (id) => { const k = String(id).split('q')[0]; return TYPY[k] || (/^193[2-5]?$/.test(k) && TYPY[383]) || TYPY[k.replace(/r$/, '')]; };
const { sin, cos, min, hypot, PI } = Math;
/** rozmery jedného stierača; uhly od zvislice k +x, pri čape hore sa meria od smeru nadol; dy = smer od čapu na sklo */
function rozmer(T, s) {
  const [X0, X1, Y0, Y1] = T.O, hore = T.p[1] > (Y0 + Y1) / 2, d = hore ? T.p[1] - Y1 : Y0 - T.p[1], H = Y1 - Y0, k = hore ? 0.02 : 0.03, zr = s < 0 && !T.spolu ? -1 : 1, posun = s < 0 && T.spolu ? -X0 - X1 : 0;
  let L = min(T.L, H - 0.07), A, vl, vp; const M = (T.max || 52) * PI / 180, vlavo = T.p[0] - X0 - 0.035, vpravo = X1 - T.p[0] - 0.035, po = T.jeden ? 0.78 : 0.93;
  if (T.r) { for (;; L -= 0.02) { A = d + H - k - L / 2; const m = Math.acos(min(1, (d + k + L / 2) / A)); vl = min(m, Math.asin(min(1, vlavo / A))); vp = min(m, Math.asin(min(1, vpravo / A))); if (L < 0.3 || (A * sin(vl) > vlavo * po && A * sin(vp) > vpravo * po)) break; } } else { const R = d + H - k; A = R - L / 2; vl = min(M, Math.asin(min(1, vlavo / R))); vp = min(M, Math.asin(min(1, vpravo / R))); }
  const u0 = T.k < 0 ? -vl : vp, u1 = T.k < 0 ? vp : -vl; return { x: zr * T.p[0] + posun, y: T.p[1], dy: hore ? -1 : 1, zr, A, L, r: T.r ? 1 : 0, u0, u1 };
}
/** stierače na jednom čele: konec 0 = predné, 1 = zadné (pri dvoch rôznych čelách) */
export function rozmery(id, konec = 0) { const t = typ(id); if (!t) return []; const T = Array.isArray(t) ? t[konec] || t[0] : t; return (T.jeden ? [1] : [1, -1]).map((s) => rozmer(T, s)); }
/** poloha stredu lišty a jej smer pri fáze f (0 = zaparkovaný), v rovine okna */
export function lista(W, f) { const u = (W.u0 + W.u1) / 2 + (W.u0 - W.u1) / 2 * cos(f); return { u, x: W.zr * W.A * sin(u), y: W.dy * W.A * cos(u), q: W.r ? [0, W.dy] : [W.zr * sin(u), W.dy * cos(u)] }; }

const MAT = new THREE.MeshStandardMaterial({ color: 0x17191a, roughness: 0.6, metalness: 0.1, side: THREE.DoubleSide }), TV = new Map();
/** telesá sú v rovine okna: x doprava, y po skle, −z von */
function telesa(W, dl) {
  const kl = [W.A, W.L, W.r, dl].map((v) => v.toFixed(3)).join(); if (TV.has(kl)) return TV.get(kl); const b = () => new Builder(), hotovo = (q) => { const g = q.build(); g.deleteAttribute('color'); return g; };
  const li = (q, y) => { q.box(0, y, -0.004, 0.007, W.L, 0.014, 0).box(0, y, -0.016, 0.013, W.L * 0.98, 0.008, 0).box(0, y, -0.026, 0.009, W.L * 0.56, 0.012, 0); for (const k of [-0.27, 0.27]) q.box(0, y + k * W.L, -0.021, 0.015, 0.022, 0.014, 0); return q; };
  const cap = (q) => q.rod([0, 0, -0.056], [0, 0, dl], 0.013, 0, 10).rod([0, 0, -0.056], [0, 0, -0.026], 0.021, 0, 12), rm = (q, w) => { const n = W.A * 0.42; return q.box(0, n / 2, -0.044, w * 1.5, n, 0.014, 0).box(0, (n + W.A) / 2, -0.04, w, W.A - n + 0.02, 0.009, 0).rod([0, W.A, -0.046], [0, W.A, -0.022], 0.009, 0, 8); };
  const T = W.r ? { a: hotovo(rm(cap(b()), 0.013)), l: hotovo(li(b(), 0).box(0, 0, -0.034, 0.075, 0.018, 0.012, 0)) } : { a: hotovo(li(rm(cap(b()), 0.016), W.A)) }; TV.set(kl, T); return T;
}
/** skupina stieračov jedného čela v súradniciach skrine; nastav(f) ich pohne. R = zmerané roviny [z, dz/dx, dz/dy, čap] */
export function celoStieracov(id, konec = 0) {
  const G = new THREE.Group(), R = (ROVINY[String(id).split('q')[0]] || {}).r, W = rozmery(id, konec), casti = []; G.name = 'stierace'; if (!R) return { G, W: [], nastav() {} };
  W.forEach((w, i) => {
    const [z, kx, ky, dl] = (R[konec] || R[0])[i], P = new THREE.Group(), X = new THREE.Vector3(1, 0, kx).normalize(), Y = new THREE.Vector3(0, 1, ky), Z = new THREE.Vector3().crossVectors(X, Y).normalize(); Y.crossVectors(Z, X); w.P = P; P.matrixAutoUpdate = true;
    P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); P.position.set(w.x, w.y, z); w.sy = hypot(1, ky); w.sx = hypot(1, kx); const T = telesa(w, dl), m = (g) => { const q = new THREE.Mesh(g, MAT); q.castShadow = false; P.add(q); return q; }, otoc = w.dy < 0 ? PI : 0;
    const r = w.r ? [-1, 1].map((s) => { const q = m(T.a); q.position.x = s * 0.028; return q; }) : [m(T.a)], l = w.r ? m(T.l) : null; casti.push((f) => { const p = lista(w, f), a = -Math.atan2(p.x, p.y); for (const q of r) q.rotation.z = a; if (l) { l.position.set(p.x, p.y, 0); l.rotation.z = otoc; } }); G.add(P);
  }); const o = { G, W, f: -1, nastav(f) { if (o.f === f) return; o.f = f; for (const c of casti) c(f); } }; o.nastav(0); return o;
}
/** časť modelu, na ktorej je kabína: pri dvojdielnych jednotkách sa polovice medzi sebou vymieňajú, stierač preto patrí polovici, nie telu */
export function skrina(B) { const n = (o) => { let v = 0; o.traverse((q) => { if (q.isMesh) v += q.geometry.attributes.position.count; }); return v; }; let k = null, m = 0; for (const c of B.children) if (!c.isMesh && !c.isLight) { const v = n(c); if (v > m) { m = v; k = c; } } return k || B; }
/** pridá stierače na vonkajší model: L.stier = [predné čelo, zadné čelo] */
export function vonkuStierace(id, L) {
  const R = ROVINY[String(id).split('q')[0]]; if (!R || L.stier) return L; L.stier = [];
  for (const [B, k] of [[L.body, R.k], [L.par && L.par.body, R.pk]]) for (const e of (B && k) || []) { const c = celoStieracov(id, e); if (e) { c.G.rotation.y = PI; c.G.position.z = 2 * (R.os || 0); } (L.par ? skrina(B) : B).add(c.G); L.stier.push(c); } return L;
}
/** cudzie vlaky: v daždi sa hýbu stierače na čele v smere jazdy */
export function hybStieracmi(L, dt, dazd, vzad = 0) { const S = L.stier; if (!S || !S.length) return; S.forEach((c, i) => { const ide = i === (vzad ? S.length - 1 : 0) && dazd > 0.05; if (!ide && c.f <= 0) return; const f = c.f + dt / (dazd > 0.6 ? 1.25 : 2.6) * 2 * PI; c.nastav(ide ? f % (2 * PI) : f >= 2 * PI ? 0 : f); }); }
