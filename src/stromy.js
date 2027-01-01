// Modely stromov: kmeň s konármi a kôrou, koruna v tvare druhu a listy podľa druhu. Všetko sa počíta, netreba žiadne súbory.
import * as THREE from 'three';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** druhy v poradí ako trees.types; poradie sa nesmie meniť, používajú ho úpravy mapy aj okolia staníc */
export const STROMY = ['Smrek', 'Smrek vysoký', 'Jaseň', 'Javor poľný', 'Ker', 'Borovica', 'Breza', 'Smrek štíhly', 'Topoľ', 'Dub', 'Vŕba', 'Agát', 'Smrekovec', 'Kosodrevina', 'Jedľa', 'Ovocný strom', 'Buk', 'Hrab', 'Lipa', 'Javor horský', 'Jelša', 'Jarabina'];
const V = (x, y, z) => new THREE.Vector3(x, y, z), ZLATY = 2.39996;

function platno(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ------------------------------------------------------------ listy
/** tvary listov: stopka v bode 0,0, špička v 1,0 */
const obrysListu = (g, B) => { g.beginPath(); g.moveTo(0, 0); for (const [x, y] of B) g.lineTo(x, y); for (let i = B.length - 1; i >= 0; i--) g.lineTo(B[i][0], -B[i][1]); g.closePath(); g.fill(); };
const oval = (s, f = 0.5) => (g) => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(f * 0.45, -s * 1.3, f + 0.3, -s * 1.1, 1, 0); g.bezierCurveTo(f + 0.3, s * 1.1, f * 0.45, s * 1.3, 0, 0); g.fill(); };
const perovity = (n, l, s) => (g) => { const o = oval(s / l); for (let i = 0; i < n; i++) for (const q of [-1, 1]) { g.save(); g.translate(0.1 + i / n * 0.75, 0); g.rotate(q * 1.05); g.scale(l, l); o(g); g.restore(); } g.save(); g.translate(0.8, 0); g.scale(l, l); o(g); g.restore(); };
const TVAR = {
  dub: (g) => obrysListu(g, [[0.12, 0.05], [0.2, 0.17], [0.28, 0.1], [0.38, 0.27], [0.48, 0.14], [0.6, 0.33], [0.7, 0.17], [0.82, 0.25], [0.9, 0.12], [1, 0.03]]),
  javor: (g) => obrysListu(g, [[0.12, 0.1], [0.02, 0.36], [0.24, 0.3], [0.3, 0.58], [0.44, 0.4], [0.62, 0.52], [0.6, 0.2], [0.78, 0.22], [1, 0]]),
  lipa: (g) => obrysListu(g, [[-0.08, 0.16], [0.02, 0.36], [0.24, 0.44], [0.5, 0.37], [0.76, 0.17], [1, 0]]),
  topol: (g) => obrysListu(g, [[0.03, 0.3], [0.16, 0.42], [0.4, 0.33], [0.7, 0.13], [1, 0]]),
  breza: (g) => obrysListu(g, [[0.12, 0.16], [0.3, 0.3], [0.55, 0.22], [0.8, 0.08], [1, 0]]),
  jelsa: (g) => obrysListu(g, [[0.12, 0.14], [0.35, 0.33], [0.65, 0.4], [0.9, 0.24], [0.93, 0]]),
  buk: oval(0.27), agat: perovity(5, 0.34, 0.075), jasen: perovity(4, 0.44, 0.075), jarabina: perovity(6, 0.36, 0.055), ovocie: oval(0.25), list: oval(0.24),
};
/** farby: leto, jar, jeseň; l = dĺžka listu v bodoch, n = počet listov, p = plody [farba, počet, polomer] */
const LISTY = {
  dub: { l: 46, n: 210, leto: [[76, 108, 40]], jar: [[122, 146, 58]], jesen: [[158, 104, 42], [134, 86, 36], [150, 124, 50]] },
  javor: { l: 48, n: 190, leto: [[84, 122, 44]], jar: [[126, 160, 58]], jesen: [[214, 158, 40], [204, 116, 34], [190, 160, 56]] },
  lipa: { l: 42, n: 210, leto: [[90, 126, 46]], jar: [[128, 166, 60]], jesen: [[206, 172, 52], [180, 160, 60]] },
  topol: { l: 34, n: 260, leto: [[88, 118, 50]], jar: [[132, 156, 66]], jesen: [[212, 176, 50], [190, 168, 62]] },
  breza: { l: 27, n: 270, leto: [[104, 138, 54]], jar: [[142, 178, 68]], jesen: [[222, 182, 48], [206, 164, 44]] },
  jelsa: { l: 36, n: 240, leto: [[72, 106, 42]], jar: [[110, 142, 56]], jesen: [[96, 112, 46], [120, 116, 48]] },
  buk: { l: 38, n: 240, leto: [[80, 118, 42]], jar: [[132, 172, 60]], jesen: [[186, 104, 36], [166, 82, 30], [200, 138, 46]] },
  agat: { l: 66, n: 130, leto: [[104, 134, 58]], jar: [[134, 160, 76]], jesen: [[186, 172, 66], [150, 150, 60]], kv: [[238, 236, 220], 16, 9] },
  jasen: { l: 78, n: 110, leto: [[80, 114, 46]], jar: [[116, 148, 58]], jesen: [[196, 178, 62], [160, 156, 60]] },
  jarabina: { l: 62, n: 140, leto: [[88, 118, 50]], jar: [[122, 152, 64]], jesen: [[190, 84, 34], [206, 122, 40]], p: [[206, 70, 24], 9, 4] },
  ovocie: { l: 33, n: 230, leto: [[88, 118, 52]], jar: [[126, 158, 70]], jesen: [[190, 150, 52], [156, 134, 52]], p: [[186, 44, 30], 7, 8], kv: [[244, 226, 230], 40, 7] },
  list: { l: 27, n: 280, leto: [[88, 122, 46]], jar: [[118, 156, 58]], jesen: [[184, 116, 38], [198, 156, 52], [142, 114, 44]] },
};
const VRBA = { leto: [94, 124, 54], jar: [136, 162, 70], jesen: [196, 180, 72] };
const css = (c, v) => `rgb(${Math.min(255, c[0] * v) | 0},${Math.min(255, c[1] * v) | 0},${Math.min(255, c[2] * v) | 0})`;

/** holé vetvičky na zimu */
function vetvicky(g, w, r) {
  const vet = (x, y, a, l, w2) => { const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, v = 0.8 + r() * 0.4; g.strokeStyle = css([122, 108, 94], v); g.lineWidth = w2; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); if (l > 16) for (let i = 0; i < 3; i++) { const k = 0.35 + r() * 0.65; vet(x + (ex - x) * k, y + (ey - y) * k, a + (r() - 0.5) * 1.9, l * (0.45 + r() * 0.25), Math.max(1.8, w2 * 0.66)); } };
  for (let i = 0; i < 5; i++) vet(w / 2, w / 2, i / 5 * 6.28 + r() * 0.5, w * (0.27 + r() * 0.1), 4);
}
/** obrázok jednej vetvičky s listami alebo ihličím */
export function listie(druh, rok = 'leto') {
  if (LISTY[druh]) { const L = LISTY[druh], w = rok === 'zima' ? 256 : 512; return platno(w, w, (g) => {
    const r = rng(23 + druh.length * 7); if (rok === 'zima') return vetvicky(g, w, r); const F = L[rok] || L.leto, T = TVAR[druh], c = w / 2, konce = [];
    g.lineCap = 'round'; for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283 + r() * 0.4, d = w * (0.3 + r() * 0.11); konce.push([a, d]); g.strokeStyle = '#4b3d2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * d, c + Math.sin(a) * d); g.stroke(); }
    for (let i = 0; i < L.n; i++) { const [a, d] = konce[r() * 13 | 0], k = Math.pow(r(), 0.62), q = r() < 0.5 ? -1 : 1, b = a + q * (0.35 + r() * 0.75), l = L.l * (0.75 + r() * 0.5), x = c + Math.cos(a) * d * k + (r() - 0.5) * 26, y = c + Math.sin(a) * d * k + (r() - 0.5) * 26, v = 0.55 + 0.55 * i / L.n + r() * 0.22;
      g.save(); g.translate(x, y); g.rotate(b); g.scale(l, l); g.fillStyle = css(F[r() * F.length | 0], v); T(g); g.strokeStyle = 'rgba(226,236,170,.3)'; g.lineWidth = 0.035; g.beginPath(); g.moveTo(0, 0); g.lineTo(0.9, 0); g.stroke(); g.restore(); }
    const P = rok === 'jar' ? L.kv : L.p; if (P) for (let i = 0; i < P[1]; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.36, x = c + Math.cos(a) * d, y = c + Math.sin(a) * d; for (let k = 0; k < (P[2] < 6 ? 11 : 3); k++) { g.fillStyle = css(P[0], 0.75 + r() * 0.35); g.beginPath(); g.arc(x + (r() - 0.5) * P[2] * 5, y + (r() - 0.5) * P[2] * 4, P[2] * (0.8 + r() * 0.4), 0, 6.3); g.fill(); if (P === L.p && P[2] > 6) break; } }
  }); }
  if (druh === 'vrba') return platno(256, 512, (g, w, h) => { // previsnuté prúty s úzkymi listami
    const r = rng(29), F = VRBA[rok]; for (let i = 0; i < 26; i++) { let x = w * (0.08 + r() * 0.84), y = h * (0.02 + 1.1 * (x / w - 0.5) ** 2 + r() * 0.07); const x0 = x, L = h * (0.4 + r() * 0.36), s = (r() - 0.5) * 0.22; g.strokeStyle = F ? '#8a8446' : '#a08a4c'; g.lineWidth = F ? 1.6 : 2.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x0 + s * L * 0.4, y + L); g.stroke();
      if (F) for (let k = 0; k < L; k += 7) { const b = 1.57 + (r() < 0.5 ? -1 : 1) * (0.3 + r() * 0.45), l = 22 + r() * 14, X = x0 + s * k * 0.4, Y = y + k; g.save(); g.translate(X, Y); g.rotate(b); g.scale(l, l); g.fillStyle = css(F, 0.6 + 0.4 * i / 26 + r() * 0.25); oval(0.11)(g); g.restore(); } } });
  if (druh === 'kosa') return platno(256, 256, (g, w) => { // vzpriamené výhonky kosodreviny: z každého trčia husté ihlice ako z kefy
    const r = rng(61), X = []; for (let i = 0; i < 11; i++) { const k = (i % 6) / 5 - 0.5; X.push([w * (0.5 + k * 0.34), w * 0.97, k * 1.0 + (r() - 0.5) * 0.35, w * (i < 6 ? 0.62 + r() * 0.24 : 0.34 + r() * 0.2)]); }
    g.lineCap = 'round'; for (const [x, y, a, L] of X) { const dx = Math.sin(a), dy = -Math.cos(a); g.strokeStyle = '#4d3b28'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * L, y + dy * L); g.stroke();
      for (let i = 0; i < 210; i++) { const k = 0.2 + 0.8 * Math.sqrt(r()), s = r() < 0.5 ? -1 : 1, b = a + s * (0.95 - k * 0.55) * (0.5 + r() * 0.6), l = w * (0.075 + r() * 0.05), v = 0.5 + 0.38 * k + r() * 0.3, px = x + dx * L * k, py = y + dy * L * k; g.strokeStyle = `rgb(${70 * v | 0},${98 * v | 0},${50 * v | 0})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.sin(b) * l, py - Math.cos(b) * l); g.stroke(); } }
  });
  if (druh === 'tuft') return platno(256, 256, (g, w) => { const r = rng(23); for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.3, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, v = 0.62 + r() * 0.55; for (let k = 0; k < 46; k++) { const b = r() * 6.28, l = w * (0.09 + r() * 0.09); g.strokeStyle = css([68 + r() * 12, 100, 52], v); g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke(); } } });
  // vetva ihličnana: vľavo pri kmeni, vpravo koniec
  return platno(512, 256, (g, w, h) => {
    const r = rng(11), mak = druh === 'mak', jed = druh === 'jedla', nc = mak ? rok === 'zima' ? null : rok === 'jesen' ? [196, 146, 40] : rok === 'jar' ? [122, 164, 66] : [96, 132, 60] : jed ? [48, 80, 50] : [54, 86, 44];
    const ihly = (x, y, a, l) => { const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l; g.strokeStyle = nc ? '#4a3a28' : '#7a6650'; g.lineWidth = nc ? 2.4 : 7; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); if (!nc) return; const n = l / (mak ? 2.6 : 1.5); for (let i = 0; i < n; i++) { const k = i / n, v = 0.62 + 0.4 * k + r() * 0.3, X = x + (ex - x) * k, Y = y + (ey - y) * k; g.strokeStyle = css(nc, v); g.lineWidth = 2; for (const s of [-1, 1]) { const b = a + s * (0.6 + r() * 0.45), q = (mak ? 8 : 6) + r() * 5; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(b) * q, Y + Math.sin(b) * q); g.stroke(); } } };
    const N = mak ? 12 : jed ? 17 : 14; for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const k = (i + 0.4 + r() * 0.4) / N, L = h * 0.5 * Math.pow(Math.sin(Math.min(1, k * 1.25 + 0.16) * 1.5708), 0.8) * (1 - Math.pow(k, 3) * 0.75) * (0.6 + r() * 0.42), a = s * (jed ? 1.02 : 0.8) + (r() - 0.5) * 0.3; ihly(k * (w - 50), h / 2, a, L); if (L > 45) for (const [z, o] of [[0.45, -0.6], [0.62, 0.55]]) ihly(k * (w - 50) + Math.cos(a) * L * z, h / 2 + Math.sin(a) * L * z, a + s * o, L * 0.32); }
    ihly(2, h / 2, 0, w - 22);
  });
}
export const SEZONNE = [...Object.keys(LISTY), 'vrba', 'mak'];

// ------------------------------------------------------------ kôra
export function kora(druh) {
  const t = platno(128, 256, (g, w, h) => {
    const r = rng(41), pas = (x, y, a, b, c) => { for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + ox, y + oy, a, b, 0, 0, 6.3); g.fill(); } }, seda = (v, a) => `rgba(${v},${v},${v},${a})`;
    g.fillStyle = druh === 'breza' ? '#f0eee6' : druh === 'hladka' ? '#d2d2ce' : '#b2aea6'; g.fillRect(0, 0, w, h);
    if (druh === 'breza') { for (let i = 0; i < 46; i++) pas(r() * w, r() * h, 5 + r() * 16, 0.8 + r() * 1.4, seda(60, 0.55)); for (let i = 0; i < 7; i++) pas(r() * w, r() * h, 9 + r() * 12, 4 + r() * 6, seda(34, 0.85)); }
    else if (druh === 'hladka') { for (let i = 0; i < 70; i++) pas(r() * w, r() * h, 6 + r() * 16, 3 + r() * 12, seda(r() < 0.5 ? 120 : 245, 0.13)); for (let i = 0; i < 30; i++) pas(r() * w, r() * h, 5 + r() * 9, 0.9, seda(70, 0.3)); }
    else if (druh === 'supiny') { for (let i = 0; i < 420; i++) { const x = r() * w, y = r() * h, a = 4 + r() * 5, b = 4 + r() * 6; pas(x + 1, y + 1.5, a, b, seda(48, 0.4)); pas(x, y, a, b, seda(150 + r() * 95 | 0, 0.6)); } }
    else { for (let i = 0; i < 230; i++) pas(r() * w, r() * h, 1 + r() * 2.2, 12 + r() * 30, seda(r() < 0.6 ? 46 : 238, 0.42)); for (let i = 0; i < 90; i++) pas(r() * w, r() * h, 3 + r() * 4, 0.9, seda(50, 0.45)); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ------------------------------------------------------------ stavba stromu
let DET = 1; // detailnosť 0–1: menej listových kariet a hrán, tvar koruny ostáva rovnaký, preto strom sedí so svojím obrázkom v diaľke
class Karty {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  bod(q, n, u, v, c) { this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.uv.push(u, v); this.c.push(c * 1.0, c * 1.0, c * 1.0); }
  quad(o, u, v, nor, c) { const b = this.p.length / 3; for (const [a, d] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = o.clone().addScaledVector(u, a).addScaledVector(v, d); this.bod(q, nor.isVector3 ? nor : nor(q), a / 2 + 0.5, d / 2 + 0.5, c); } this.i.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  /** ohnutá vetva: body stredu B, polovičná šírka s (vektor) v každom bode */
  vetva(B, S, nor, C) { const b = this.p.length / 3; B.forEach((q, i) => { for (const d of [-1, 1]) this.bod(q.clone().addScaledVector(S[i], d), nor, i / (B.length - 1), d / 2 + 0.5, C[i]); if (i) { const a = b + i * 2; this.i.push(a - 2, a, a + 1, a - 2, a + 1, a - 1); } }); }
  /** previsnutý záves: obrázok visí od prvého bodu (hore) po posledný (dole) */
  zaves(B, S, nor, C) { const b = this.p.length / 3; B.forEach((q, i) => { for (const d of [-1, 1]) this.bod(q.clone().addScaledVector(S, d * [0.35, 0.8, 1, 1][i]), nor[i], d / 2 + 0.5, 1 - i / (B.length - 1), C[i]); if (i) { const a = b + i * 2; this.i.push(a - 2, a - 1, a + 1, a - 2, a + 1, a); } }); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g; }
}
class Drevo extends Karty {
  /** rúrka cez body P s polomermi R; far(k) = farba v časti k */
  rura(P, R, n, far) {
    n = Math.max(3, Math.round(n * (0.4 + DET * 0.6)));
    const b = this.p.length / 3, m = Math.max(1, Math.round(R[0] * 5)); let L = 0, u = null;
    P.forEach((q, i) => {
      const d = (P[i + 1] || q).clone().sub(P[i - 1] || q).normalize(); if (!u) u = Math.abs(d.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0); u = u.addScaledVector(d, -u.dot(d)).normalize(); const w = d.clone().cross(u); if (i) L += q.distanceTo(P[i - 1]); const c = far(i / (P.length - 1));
      for (let k = 0; k <= n; k++) { const a = k / n * 6.2832, e = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w, Math.sin(a)), z = q.clone().addScaledVector(e, R[i]); this.p.push(z.x, z.y, z.z); this.n.push(e.x, e.y, e.z); this.uv.push(k / n * m, L / 2.2); this.c.push(c[0], c[1], c[2]); if (i && k < n) { const t = b + i * (n + 1) + k; this.i.push(t - n - 1, t - n, t + 1, t - n - 1, t + 1, t); } }
    });
  }
}
const farba = (h) => new THREE.Color(h).toArray();
/** kmeň od koreňov po výšku Y; krk = body na napojenie konárov */
function kmen(D, r, Y, R0, R1, col, vln = 0.12) {
  const f1 = r() * 6, f2 = r() * 6, os = (y) => V((Math.sin(y * 0.42 + f1) - Math.sin(f1)) * vln, y, (Math.cos(y * 0.36 + f2) - Math.cos(f2)) * vln), P = [], R = []; for (const k of [-0.02, 0.03, 0.1, 0.28, 0.5, 0.75, 1]) { P.push(os(Y * k)); R.push((R0 + (R1 - R0) * Math.max(0, k)) * (k < 0 ? 1.65 : k < 0.05 ? 1.2 : 1)); }
  D.rura(P, R, 8, typeof col === 'function' ? col : () => col); return os;
}
const vysledok = (c, D, o) => { const leaf = c.geo(), trunk = D.geo(); let W = 0, H = 0; for (const g of [leaf, trunk]) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { W = Math.max(W, Math.abs(p[i]), Math.abs(p[i + 2])); H = Math.max(H, p[i + 1]); } } return { leaf, trunk, H: H * 1.01, W: W * 2.02, ...o }; };

/**
 * Listnatý strom. H výška, W šírka koruny, y0 kde začína koruna (0–1), s = výška najširšieho miesta koruny (0–1), p = plnosť obrysu (2 = elipsa),
 * n chumáčov, f kariet v chumáči, b veľkosť chumáča, z polovičná veľkosť karty, k polomer kmeňa, vet konárov, uh ich sklon, tex list, kora, col farba kôry
 */
function listnac(seed, o) {
  const { H, W, y0, s = 0.42, p = 2, n = 34, f = 9, b = 0.15, z = 0.78, k = 0.24, vet = 8, uh = 0.7, svetlo = 1 } = o, fd = Math.max(3, Math.round(f * DET)), zd = z * Math.pow(f / fd, 0.36), r = rng(seed), c = new Karty(), D = new Drevo(), yb = H * y0, hc = H - yb, col = farba(o.col), rc0 = W * b, C = [];
  const obr = (q) => q < s ? Math.pow(1 - Math.pow((s - q) / s, p), 1 / p) : Math.pow(1 - Math.pow((q - s) / (1 - s), p), 1 / p), stred = V(0, yb + hc * s, 0), os = kmen(D, r, yb + hc * 0.72, k, k * 0.3, col, o.vln);
  for (let i = 0, x = 0; i < n && x < 900; x++) { const q = 0.03 + r() * 0.95, m = obr(q); if (r() > 0.25 + m * 0.75) continue; const vn = i % 5 === 4 ? 0.35 : 0.82 + r() * 0.18, a = i * ZLATY + r() * 0.5, rc = rc0 * (0.75 + r() * 0.5), R = Math.max(0, (W / 2 * m - rc * 0.75) * vn), P = V(Math.cos(a) * R, Math.min(H - rc * 0.8, yb + hc * q), Math.sin(a) * R); if (C.some((e) => e[0].distanceTo(P) < rc * 0.72) && x < 600) continue; P.add(os(P.y).setY(0)); C.push([P, rc, 0.9 + r() * 0.2]); i++; }
  const N = (q) => V(q.x / (W / 2), (q.y - stred.y) / (hc * 0.55), q.z / (W / 2));
  C.sort((a, d) => N(d[0]).length() - N(a[0]).length()).forEach(([P, rc, ton], i) => {
    if (i % Math.max(1, Math.floor(C.length / vet)) === 0) { const d = Math.hypot(P.x, P.z), y = Math.min(yb + hc * 0.66, Math.max(yb * 0.86, P.y - d * uh)), A = os(y), M = A.clone().lerp(P, 0.5).add(V(0, d * 0.06, 0)), h = k * (0.42 - 0.2 * (y - yb * 0.8) / H); D.rura([A, M, P], [h, h * 0.62, h * 0.22], 5, () => col); }
    for (let j = 0; j < fd; j++) {
      const d = V(r() - 0.5, r() - 0.4, r() - 0.5).normalize(), e = N(P); if (e.lengthSq() > 0.05 && d.dot(e) < 0 && r() < 0.6) d.negate(); const q = P.clone().addScaledVector(d, rc * (0.55 + r() * 0.5)), s2 = zd * (0.8 + r() * 0.45), u = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(d).normalize(), v = d.clone().cross(u).normalize().addScaledVector(d, (r() - 0.5) * 1.1).normalize(), von = Math.min(1, N(q).length()); if (o.vis && o.tex === 'vrba') { const t = V(-q.z, 0, q.x).normalize(); u.copy(t); v.set(-q.x, 0, -q.z).normalize().multiplyScalar(0.55 + r() * 0.5).add(V(0, 1, 0)).normalize(); }
      c.quad(q, u.multiplyScalar(s2), v.multiplyScalar(s2), (x) => N(x).normalize().lerp(d, 0.38).add(V(0, 0.22, 0)).normalize(), (0.5 + 0.62 * von * von) * (0.86 + 0.24 * d.y) * ton * 1.28 * svetlo);
    }
  });
  if (o.vis) for (let i = 0; i < o.vis; i++) { if (i % 10 >= DET * 10) { r(); r(); r(); r(); continue; } const a = i * ZLATY, q = 0.12 + r() * 0.74, m = obr(q), R = W / 2 * m * (0.72 + r() * 0.3), L = (o.visL || 1.7) * (0.75 + r() * 0.5), y = yb + hc * q - L * 0.55, sm = V(Math.cos(a), 0, Math.sin(a)), t = V(-Math.sin(a), 0, Math.cos(a)); c.quad(V(Math.cos(a) * R, Math.max(L + 0.35, y), Math.sin(a) * R), t.multiplyScalar(o.visS || 0.8), V(sm.x * -0.14, 1, sm.z * -0.14).multiplyScalar(L), V(sm.x, 0.55, sm.z).normalize(), (0.8 + r() * 0.4) * svetlo); }
  return vysledok(c, D, { tex: o.tex, kora: o.kora || 'brazdy', list: true });
}

/** smutná vŕba: z klenby konárov sa prúty najprv oblúkom rozchádzajú von a potom visia, každý trs inak dlhý a inak natočený, aby koruna nebola plochý záves */
function vrba(seed) {
  const H = 10.5, W = 9.6, r = rng(seed), c = new Karty(), D = new Drevo(), col = farba(0x75664f), os = kmen(D, r, H * 0.42, 0.36, 0.24, col, 0.16), T = [];
  for (let i = 0; i < 9; i++) { // hlavné konáre idú šikmo hore, na konci sa skláňajú; medzi nimi je vidieť oblohu
    const a = i * ZLATY + r() * 0.5, d = i ? W * (0.12 + 0.17 * ((i * 0.618) % 1)) : 0.2, y = H * (0.9 - 1.9 * (d / W) ** 2 + (r() - 0.5) * 0.05), A = os(H * (0.3 + 0.12 * r())), P = V(Math.cos(a) * d, y, Math.sin(a) * d), M = A.clone().lerp(P, 0.5).add(V(0, 0.45, 0)); D.rura([A, M, P], [0.17, 0.11, 0.04], 5, () => col); T.push([P, a, 0.85 + r() * 0.3]);
  }
  const N = Math.round(130 * DET), z = Math.pow(1 / DET, 0.4);
  for (let i = 0; i < N; i++) {
    const [P, a0, ton] = T[i % 9], dnu = i % 4 === 3, a = i % 9 ? a0 + (r() - 0.5) * 2.3 : r() * 6.283, sm = V(Math.cos(a), 0, Math.sin(a)), v = (dnu ? 0.35 : 0.8) + r() * (dnu ? 0.5 : 0.95), A = P.clone().addScaledVector(sm, r() * 0.35).add(V((r() - 0.5) * 0.9, -0.45 + r() * 0.5, (r() - 0.5) * 0.9));
    const R = Math.hypot(A.x + sm.x * v, A.z + sm.z * v), k = R > W * 0.49 ? W * 0.49 / R : 1, B = A.clone().addScaledVector(sm, v * 0.62).add(V(0, 0.28 + r() * 0.22 - v * 0.1, 0)), dl = H * (0.3 + r() * 0.42), C = A.clone().addScaledVector(sm, v).add(V(0, -dl * 0.42, 0)), E = C.clone().addScaledVector(sm, 0.12 + r() * 0.1).add(V(0, -dl * 0.62, 0)); for (const q of [B, C, E]) { q.x *= k; q.z *= k; } E.y = Math.max(0.7 + r() * 0.8, E.y); C.y = Math.max(C.y, E.y + 0.5);
    const t = a + 1.5708 + (r() - 0.5) * 1.3, S = V(Math.cos(t), 0, Math.sin(t)).multiplyScalar((0.42 + r() * 0.34) * z), h = dnu ? 0.62 : 0.86 + r() * 0.26, n = V(sm.x, 0.3, sm.z).normalize();
    c.zaves([A, B, C, E], S, [V(sm.x * 0.5, 0.9, sm.z * 0.5).normalize(), V(sm.x * 0.8, 0.7, sm.z * 0.8).normalize(), n, n], [1.12, 1.1, 0.92, 0.74].map((q) => q * h * ton));
  }
  return vysledok(c, D, { tex: 'vrba', kora: 'brazdy', list: true });
}

/** Ihličnan: H výška, w dĺžka spodných konárov, e tvar kužeľa, y0 začiatok koruny, kr odstup praslenov, n konárov, pad ovísanie, zv = previsnuté vetvičky pod konármi */
function ihlicnan(seed, o) {
  const { H = 15.5, w = 3.3, e = 0.85, y0 = 0.085, kr = 0.74, n = 5.4, pad = 0.34, zv = 1, tex = 'needle' } = o, r = rng(seed), c = new Karty(), D = new Drevo(), col = farba(o.col || 0x6b5545), yb = H * y0; let pv = 0; kmen(D, r, H, o.k || 0.23, 0.02, col, 0.04);
  for (let y = yb; y < H - 0.5; y += kr * (0.62 + 0.62 * (1 - y / H)) * (0.85 + r() * 0.3)) {
    pv++; const q = 1 - (y - yb) / (H - yb), L = 0.32 + w * Math.pow(q, e) * (0.86 + r() * 0.26), m = Math.max(4, Math.round(n * (0.62 + q * 0.5))), a0 = r() * 6.28;
    for (let i = 0; i < m; i++) {
      const a = a0 + (i + r() * 0.6) / m * 6.283, l = L * (0.72 + r() * 0.4), sm = V(Math.cos(a), 0, Math.sin(a)), t = V(-sm.z, (i % 2 ? 1 : -1) * (0.3 + r() * 0.4), sm.x).normalize(), sp = pad * (0.5 + q * 0.75), P = [V(0, y, 0), sm.clone().multiplyScalar(l * 0.55).setY(y - l * sp * 0.62 + (1 - q) * l * 0.22), sm.clone().multiplyScalar(l).setY(y - l * sp * (o.dvih ? 0.55 : 0.82) + (1 - q) * l * 0.5)], s = l * (o.sir || 0.4) * (DET < 0.8 ? 1.12 : 1), nor = V(sm.x * 0.7, 0.8, sm.z * 0.7).normalize(), sv = 0.92 + r() * 0.2; if (DET < 0.6 && q > 0.12 && (pv + i) % 3 === 2) continue;
      c.vetva(P, [t.clone().multiplyScalar(s * 0.8), t.clone().multiplyScalar(s), t.clone().multiplyScalar(s * 0.8)], nor, [0.42, 0.82 * sv, 1.22 * sv]);
      if (zv && (DET > 0.95 || (DET > 0.6 && (pv + i) % 5 < (DET > 0.8 ? 3 : 1)))) { const h = zv * Math.min(0.66, 0.12 + l * 0.2), S = V(sm.x * 0.12, -h, sm.z * 0.12); c.vetva(P.slice(0).map((x, k) => x.clone().add(V(0, -h * (k ? 0.72 : 0.2), 0))), [S.clone().multiplyScalar(0.7), S, S.clone().multiplyScalar(0.75)], V(sm.x * 0.85, 0.4, sm.z * 0.85).normalize(), [0.36, 0.62 * sv, 0.86 * sv]); }
    }
  }
  for (const u of [V(0.3, 0, 0), V(0, 0, 0.3)]) c.vetva([V(0, H - 1.1, 0), V(0, H - 0.4, 0), V(0, H + 0.35, 0)], [u, u.clone().multiplyScalar(0.8), u.clone().multiplyScalar(0.4)], V(0, 1, 0), [0.8, 1, 1.15]);
  return vysledok(c, D, { tex, kora: 'supiny' });
}

/** borovica: vysoký kmeň hore hrdzavý, na konároch oblé „obláčiky“ ihličia */
function borovica(seed) {
  const r = rng(seed), H = 16, c = new Karty(), D = new Drevo(), dole = farba(0x74604e), hore = farba(0xb87546), os = kmen(D, r, H * 0.95, 0.27, 0.06, (k) => { const q = Math.min(1, Math.max(0, (k - 0.2) * 2.4)); return dole.map((v, i) => v + (hore[i] - v) * q); }, 0.2), T = [];
  for (let i = 0; i < 14; i++) { const k = i / 13, a = i * ZLATY + r() * 0.7, y = H * (0.52 + k * 0.42), d = i === 13 ? 0 : (2.7 - k * 1.5) * (0.65 + r() * 0.45), P = V(Math.cos(a) * d, y + 0.45, Math.sin(a) * d).add(os(y).setY(0)); T.push([P, 1.5 - k * 0.45 + r() * 0.25]); if (d) { const A = os(y - 0.5); D.rura([A, A.clone().lerp(P, 0.55).add(V(0, -0.12, 0)), P.clone().add(V(0, -0.15, 0))], [0.075, 0.055, 0.025], 5, () => hore); } }
  for (let i = 0; i < 4; i++) { const y = H * (0.3 + i * 0.055), a = i * ZLATY, A = os(y); D.rura([A, A.clone().add(V(Math.cos(a) * 0.8, 0.05, Math.sin(a) * 0.8))], [0.04, 0.015], 4, () => dole); } // suché konáre
  const nb = Math.round(26 * DET), zb = Math.pow(1 / DET, 0.36); for (const [P, R] of T) for (let i = 0; i < nb; i++) { const a = r() * 6.28, h = Math.min(1, r() * 1.35 - 0.35), w = Math.sqrt(1 - h * h), d = V(Math.cos(a) * w, h, Math.sin(a) * w), q = P.clone().add(V(d.x * R, d.y * R * 0.5, d.z * R).multiplyScalar(0.6 + r() * 0.45)), z = (0.5 + r() * 0.24) * zb, u = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(d).normalize(), v = d.clone().cross(u).normalize().addScaledVector(d, (r() - 0.5) * 1.1).normalize(); c.quad(q, u.multiplyScalar(z), v.multiplyScalar(z), d.clone().add(V(0, 0.55, 0)).normalize(), 0.6 + 0.46 * (d.y * 0.5 + 0.5) + r() * 0.14); }
  return vysledok(c, D, { tex: 'tuft', kora: 'supiny' });
}
/** kosodrevina: nízky široký porast z piatich vankúšov, vysoký do 2 m; konáre ležia pri zemi a na koncoch sa dvíhajú, vetvičky preto smerujú nahor a von */
function kosodrevina(seed) {
  const r = rng(seed), c = new Karty(), D = new Drevo(), col = farba(0x5d4b3c), V5 = [[0, 0, 2.1, 1.5]]; for (let i = 0; i < 5; i++) { const a = i * 1.257 + r() * 0.5, d = 1.75 + r() * 0.45; V5.push([Math.cos(a) * d, Math.sin(a) * d, 1.45 + r() * 0.45, 0.9 + r() * 0.45]); }
  for (const [x, z, R, H] of V5) { const a = Math.atan2(z, x) + 0.4, q = Math.hypot(x, z) ? 1 : 0; D.rura([V(x * 0.25, 0, z * 0.25), V(x * 0.7, 0.16, z * 0.7), V(x + Math.cos(a) * R * 0.55 * q, H * 0.62, z + Math.sin(a) * R * 0.55 * q)], [0.09, 0.07, 0.03], 4, () => col); }
  const vrch = (x, z) => { let y = 0; for (const [a, b, R, H] of V5) { const d = Math.hypot(x - a, z - b) / R; if (d < 1) y = Math.max(y, H * Math.sqrt(1 - d * d * 0.94)); } return y; }, nk = Math.round(210 * DET), zk = 0.52 * Math.pow(1 / DET, 0.36);
  for (let i = 0; i < nk; i++) { const q = V5[i % 9 < 3 ? 0 : i % 5 + 1], a = r() * 6.28, d = Math.sqrt(r()) * q[2] * 0.97, x = q[0] + Math.cos(a) * d, z = q[1] + Math.sin(a) * d, H = vrch(x, z), y = Math.max(0.14, H * (0.42 + r() * 0.58)), e = 0.25, n = V((vrch(x - e, z) - vrch(x + e, z)) / (2 * e), 1, (vrch(x, z - e) - vrch(x, z + e)) / (2 * e)).normalize(), v = n.clone().multiplyScalar(0.55).add(V(0, 0.75, 0)).add(V((r() - 0.5) * 0.9, 0, (r() - 0.5) * 0.9)).normalize(), u = V(r() - 0.5, (r() - 0.5) * 0.3, r() - 0.5).cross(v).normalize(); // vankúše majú vlastný tvar, medzi nimi ostáva tmavšia medzera
    c.quad(V(x, y, z), u.multiplyScalar(zk * (0.85 + r() * 0.3)), v.multiplyScalar(zk * 0.9), n, 0.42 + 0.4 * y / 1.75 + 0.14 * n.y + r() * 0.13); }
  return vysledok(c, D, { tex: 'kosa', kora: 'supiny', nizky: 1 }); // nizky: do diaľky má aj obrázok zhora a na svahu sa sklopí podľa terénu
}

/** detail 0–1 podľa nastavenia kvality */
export const druhy = (detail = 1) => { DET = detail; try { return zoznam(); } finally { DET = 1; } };
const zoznam = () => [
  ihlicnan(1, {}), ihlicnan(2, { H: 17, w: 3 }),
  listnac(5, { H: 14, W: 8.4, y0: 0.24, s: 0.46, n: 36, tex: 'jasen', col: 0x8d8578, z: 0.86, k: 0.24, uh: 0.95 }), // jaseň
  listnac(8, { H: 8.6, W: 7.2, y0: 0.2, s: 0.42, p: 2.3, n: 30, b: 0.17, tex: 'javor', col: 0x7d6d5a, k: 0.19 }), // javor poľný
  listnac(9, { H: 2.4, W: 2.9, y0: 0.02, s: 0.45, p: 2.4, n: 22, f: 8, b: 0.17, z: 0.4, k: 0.05, vet: 6, tex: 'list', col: 0x6d5c48, vln: 0.02 }), // ker
  borovica(3),
  listnac(12, { H: 13, W: 5.6, y0: 0.24, s: 0.36, p: 1.75, n: 32, f: 8, b: 0.16, z: 0.62, k: 0.15, vet: 9, uh: 1.15, tex: 'breza', kora: 'breza', col: 0xf4f1e8, vis: 34, visL: 0.95, visS: 0.55 }), // breza
  ihlicnan(21, { H: 16.5, w: 2.1, e: 0.62, n: 5, pad: 0.5 }), // horský smrek, úzky
  listnac(31, { H: 21, W: 3.9, y0: 0.1, s: 0.36, p: 2.1, n: 46, f: 8, b: 0.2, z: 0.62, k: 0.27, vet: 14, uh: 2.4, tex: 'topol', col: 0x82786a }), // topoľ
  listnac(33, { H: 16, W: 13, y0: 0.22, s: 0.44, p: 2.4, n: 46, f: 9, b: 0.13, z: 0.98, k: 0.44, vet: 11, uh: 0.42, tex: 'dub', col: 0x6f6253, vln: 0.22 }), // dub
  vrba(35),
  listnac(37, { H: 14, W: 7.8, y0: 0.32, s: 0.56, n: 24, f: 9, b: 0.17, z: 0.82, k: 0.24, vet: 12, uh: 0.95, tex: 'agat', col: 0x74624c, vln: 0.34 }), // agát
  ihlicnan(39, { H: 16.5, w: 2.9, e: 0.74, y0: 0.14, kr: 0.86, n: 6, pad: 0.26, zv: 0.8, dvih: 1, tex: 'mak', col: 0x7c5f4a }), // smrekovec
  kosodrevina(41),
  ihlicnan(43, { H: 18, w: 2.9, e: 0.6, y0: 0.08, kr: 0.74, n: 7, pad: 0.14, zv: 0.75, sir: 0.42, tex: 'jedla', col: 0x8d8a82 }), // jedľa
  listnac(45, { H: 5.2, W: 4.9, y0: 0.24, s: 0.45, p: 2.3, n: 24, f: 8, b: 0.17, z: 0.5, k: 0.14, vet: 8, uh: 0.6, tex: 'ovocie', col: 0x6e5d4b }), // ovocný strom
  listnac(47, { H: 18, W: 10.5, y0: 0.26, s: 0.45, p: 2.2, n: 46, f: 9, b: 0.135, z: 0.92, k: 0.32, vet: 10, uh: 0.9, tex: 'buk', kora: 'hladka', col: 0x9b9a92 }), // buk
  listnac(49, { H: 13, W: 8.6, y0: 0.2, s: 0.4, p: 2.1, n: 38, f: 9, b: 0.145, z: 0.8, k: 0.23, vet: 10, uh: 0.8, tex: 'buk', kora: 'hladka', col: 0x8b8779, svetlo: 0.93 }), // hrab
  listnac(51, { H: 15, W: 10.4, y0: 0.16, s: 0.34, p: 2.2, n: 46, f: 9, b: 0.135, z: 0.92, k: 0.34, vet: 9, uh: 0.7, tex: 'lipa', col: 0x786c5d }), // lipa
  listnac(53, { H: 15.5, W: 10.6, y0: 0.22, s: 0.42, p: 2.5, n: 42, f: 9, b: 0.145, z: 0.95, k: 0.3, vet: 10, uh: 0.75, tex: 'javor', col: 0x857a6c }), // javor horský
  listnac(55, { H: 14, W: 6.2, y0: 0.2, s: 0.32, p: 1.8, n: 36, f: 8, b: 0.16, z: 0.7, k: 0.2, vet: 10, uh: 0.6, tex: 'jelsa', col: 0x5e5449 }), // jelša
  listnac(57, { H: 8, W: 5.4, y0: 0.26, s: 0.42, p: 2.1, n: 28, f: 8, b: 0.165, z: 0.64, k: 0.13, vet: 9, uh: 1, tex: 'jarabina', kora: 'hladka', col: 0x8d8777 }), // jarabina
];
