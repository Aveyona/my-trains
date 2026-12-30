// Kresba na Vectronoch radu 193: farebné vlny a slovenský vrch, päť podôb. Vlastná kresba podľa fotografií skutočných rušňov, logo dopravcu na nej zámerne nie je.
import * as THREE from 'three';

// vrch: [x, y] od ľavej päty (0, 0) po pravú (1, 0), najvyšší bod má y = 1; chr = hrebene od vrcholov nadol
// f: krem = strecha a čelo prvého konca, neb = obloha [pri prvom konci, uprostred, pri druhom], A, B, C = tri vlny zhora nadol, spod = spodok, k2 = druhý koniec, jaz = stred čela, vrch = [svetlá stena, tieň, hrebene]
export const HORY = [
  { id: '193', nazov: 'Kriváň', cislo: '193 131-8', vrch: [[0, 0], [0.12, 0.1], [0.22, 0.27], [0.3, 0.36], [0.37, 0.6], [0.43, 0.8], [0.47, 1], [0.52, 0.93], [0.56, 0.72], [0.63, 0.55], [0.7, 0.45], [0.79, 0.24], [0.9, 0.12], [1, 0]], chr: [[6, 0.44, 0.45, 0.55, 0], [4, 0.3, 0.2, 0.36, 0], [9, 0.66, 0.24, 0.78, 0]],
    f: { krem: '#f7d596', neb: ['#f9c877', '#f5a94e', '#e98b45'], svah: '#fbd9a6', A: ['#97cf86', '#cfe3a4'], B: ['#e4482a', '#f28a4e'], C: ['#f39a5a', '#fbd0a0'], spod: '#f6cfa8', k2: ['#8d6e58', '#c79a5e'], jaz: ['#f6cfa8', '#e2532b'], vrch: ['#d86fb4', '#b04c97', '#f5b6dc'], pis: '#9fc0e6' } },
  { id: '1932', nazov: 'Lomnický štít', cislo: '193 132-6', vrch: [[0, 0], [0.08, 0.2], [0.15, 0.32], [0.2, 0.28], [0.28, 0.52], [0.34, 0.66], [0.37, 0.6], [0.45, 0.86], [0.5, 1], [0.54, 0.88], [0.59, 0.62], [0.65, 0.7], [0.7, 0.78], [0.76, 0.5], [0.85, 0.3], [0.92, 0.18], [1, 0]], chr: [[8, 0.47, 0.5, 0.56, 0], [5, 0.32, 0.3, 0.4, 0], [12, 0.72, 0.4, 0.68, 0]],
    f: { krem: '#2f86b4', neb: ['#2f86b4', '#4fa3b4', '#7ab9b0'], svah: '#8ccbc0', A: ['#63b24a', '#b7dc84'], B: ['#2f9a86', '#7fd0a8'], C: ['#ee8a2c', '#f9c65a'], spod: '#f4b62e', k2: ['#4d8f9c', '#9cc6b4'], jaz: ['#f4b62e', '#2f86b4'], vrch: ['#3f86a4', '#2c6a8a', '#f4fbff'], pis: '#1f5f86' } },
  { id: '1933', nazov: 'Gerlachovský štít', cislo: '193 133-4', vrch: [[0, 0], [0.1, 0.22], [0.2, 0.5], [0.28, 0.72], [0.34, 0.9], [0.4, 1], [0.46, 0.92], [0.5, 0.78], [0.56, 0.74], [0.62, 0.84], [0.68, 0.8], [0.75, 0.56], [0.84, 0.36], [0.92, 0.2], [1, 0]], chr: [[5, 0.42, 0.55, 0.3, 0], [9, 0.6, 0.45, 0.68, 0], [7, 0.52, 0.4, 0.5, 0.05]],
    f: { krem: '#dc2f2a', neb: ['#e23a2c', '#ea5a34', '#f29a52'], svah: '#f6a25e', A: ['#f2b22c', '#f9dc86'], B: ['#d9c08c', '#f3e3bd'], C: ['#4a3a3c', '#e06a48'], spod: '#e8553c', k2: ['#ee8a48', '#f7c48c'], jaz: ['#cdb06a', '#dc2f2a'], vrch: ['#d8322c', '#a9201f', '#ffe3d2'], pis: '#fff3df' } },
  { id: '1934', nazov: 'Vršatec', cislo: '193 134-2', vrch: [[0, 0], [0.06, 0.24], [0.12, 0.3], [0.16, 0.56], [0.2, 0.5], [0.25, 0.78], [0.3, 0.72], [0.35, 0.94], [0.4, 0.86], [0.45, 1], [0.49, 0.8], [0.53, 0.84], [0.58, 0.62], [0.63, 0.82], [0.69, 0.76], [0.74, 0.5], [0.8, 0.56], [0.87, 0.32], [0.94, 0.2], [1, 0]], chr: [[9, 0.43, 0.6, 0.48, 0.1], [5, 0.27, 0.4, 0.22, 0], [13, 0.62, 0.45, 0.68, 0]],
    f: { krem: '#62c2a4', neb: ['#62c2a4', '#8fcf9c', '#6bc3b8'], svah: '#a5dcb4', A: ['#1f5c94', '#4f9ac4'], B: ['#28a9b8', '#8adcd8'], C: ['#1a7f9e', '#58c2cc'], spod: '#22b3c6', k2: ['#2486a4', '#62bcc4'], jaz: ['#22b3c6', '#1f5c94'], vrch: ['#f59a2e', '#dc7420', '#ffd48a'], pis: '#eafcff' } },
  { id: '1935', nazov: 'Veľký Rozsutec', cislo: '193 135-9', vrch: [[0, 0], [0.1, 0.14], [0.19, 0.34], [0.25, 0.62], [0.3, 0.74], [0.34, 0.66], [0.4, 0.88], [0.45, 1], [0.5, 0.9], [0.54, 0.94], [0.6, 0.7], [0.64, 0.74], [0.7, 0.48], [0.79, 0.28], [0.9, 0.12], [1, 0]], chr: [[7, 0.43, 0.5, 0.5, 0], [4, 0.28, 0.35, 0.34, 0], [11, 0.66, 0.4, 0.7, 0]],
    f: { krem: '#a987b8', neb: ['#a987b8', '#d79a94', '#b58fb4'], svah: '#e6b8a4', A: ['#4a4a86', '#8a86be'], B: ['#6fb3b0', '#bfe0d6'], C: ['#5a4a8c', '#a596c8'], spod: '#5c6cae', k2: ['#7c6a9c', '#b8a2c8'], jaz: ['#5c6cae', '#4a4a86'], vrch: ['#a48cc4', '#7a62a4', '#fbf2ff'], pis: '#eef0ff' } },
];

const W = 4096, H = 552, Z0 = -9.3, Z1 = 9.3, Y0 = 1.5, Y1 = 4.02, KES = new Map();
/** hladká krivka cez body T = [[x, y], …], x od 0 do 1 */
const krivka = (T) => (x) => { let i = 1; while (i < T.length - 1 && x > T[i][0]) i++; const p = (k) => T[Math.max(0, Math.min(T.length - 1, k))], [x1, y1] = p(i - 1), [x2, y2] = p(i), t = Math.min(1, Math.max(0, (x - x1) / (x2 - x1))), d = (a, b, c) => (c[0] === a[0] ? 0 : (c[1] - a[1]) / (c[0] - a[0])), m1 = d(p(i - 2), 0, p(i)) * (x2 - x1), m2 = d(p(i - 1), 0, p(i + 1)) * (x2 - x1), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y1 + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * y2 + (t3 - t2) * m2; };
/** hranice vĺn zhora nadol: y 0 = hrana strechy, 1 = spodok skrine */
const K = [
  [[0, 0.3], [0.08, 0.3], [0.17, 0.33], [0.32, 0.5], [0.48, 0.7], [0.6, 0.74], [0.71, 0.62], [0.8, 0.3], [0.86, -0.04], [0.92, -0.3], [1, -0.3]],
  [[0, 0.44], [0.08, 0.44], [0.17, 0.48], [0.32, 0.66], [0.48, 0.83], [0.6, 0.86], [0.71, 0.76], [0.8, 0.48], [0.865, 0.12], [0.92, -0.16], [1, -0.2]],
  [[0, 0.6], [0.08, 0.61], [0.17, 0.67], [0.32, 0.86], [0.48, 0.99], [0.6, 0.99], [0.71, 0.91], [0.8, 0.68], [0.87, 0.31], [0.925, -0.02], [1, -0.1]],
  [[0, 0.62], [0.08, 0.64], [0.17, 0.75], [0.32, 1.0], [0.48, 1.12], [0.6, 1.12], [0.71, 1.04], [0.8, 0.84], [0.875, 0.5], [0.935, 0.1], [0.96, -0.06], [1, -0.08]],
].map(krivka);

function kresba(h) {
  const c = document.createElement('canvas'); const m = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches ? 0.5 : 1; /* na mobile polovičná, aby nezabrala veľa pamäte */ c.width = W * m; c.height = H * m; const q = c.getContext('2d'), f = h.f, X = (x) => x * W, Y = (y) => y * H, N = 160; q.scale(m, m);
  const pas = (a, b, col, x0 = 0, x1 = 1) => { q.fillStyle = col; q.beginPath(); for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; q.lineTo(X(x), Y(a(x))); } for (let i = N; i >= 0; i--) { const x = x0 + (x1 - x0) * i / N; q.lineTo(X(x), Y(b(x))); } q.fill(); };
  const prechod = (a, b, x0 = 0, x1 = 1) => { const g = q.createLinearGradient(X(x0), 0, X(x1), 0); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const vlakna = (a, b, n, col, w, x0, x1) => { q.strokeStyle = col; q.lineWidth = w; for (let k = 1; k < n; k++) { const t = k / n; q.beginPath(); for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; q.lineTo(X(x), Y(a(x) + (b(x) - a(x)) * t)); } q.stroke(); } };
  const jas = (s, a) => { q.globalAlpha = a; s(); q.globalAlpha = 1; };
  { const g = q.createLinearGradient(0, 0, W, 0); f.neb.forEach((k, i) => g.addColorStop([0.16, 0.5, 0.86][i], k)); g.addColorStop(0, f.krem); q.fillStyle = g; q.fillRect(0, 0, W, H); }
  // vzdialené svahy za vrchom
  const s1 = krivka([[0.28, 0.72], [0.42, 0.42], [0.54, 0.62], [0.68, 0.5], [0.8, 0.14], [0.9, -0.05]]), s2 = krivka([[0.28, 0.8], [0.42, 0.56], [0.56, 0.72], [0.7, 0.6], [0.8, 0.3], [0.9, 0.05]]), dno = () => 1;
  jas(() => pas(s1, dno, f.svah, 0.28, 0.9), 0.55); jas(() => pas(s2, dno, f.svah, 0.28, 0.9), 0.75); jas(() => vlakna(s1, s2, 6, '#ffffff', 1.6, 0.3, 0.9), 0.35);
  // vrch
  { const x0 = 0.455, w = 0.21, zem = 0.8, v = 0.52, P = ([a, b]) => [X(x0 + a * w), Y(zem - b * v)]; q.lineJoin = 'round'; const g = q.createLinearGradient(0, Y(zem - v), 0, Y(zem)); g.addColorStop(0, f.vrch[0]); g.addColorStop(1, f.svah); q.fillStyle = g; q.beginPath(); h.vrch.forEach((p) => q.lineTo(...P(p))); q.fill();
    // tieň na pravých stenách: od každého vyššieho bodu po hrebeň, ktorý z neho ide nadol
    const I = h.vrch; for (const [i, ax, ay, bx, by] of h.chr) { const t = q.createLinearGradient(0, P(I[i])[1], 0, Y(zem)); t.addColorStop(0, f.vrch[1]); t.addColorStop(1, f.vrch[1] + '00'); q.fillStyle = t; q.beginPath(); q.moveTo(...P(I[i])); let j = i; while (j < I.length - 1 && (I[j + 1][1] < I[j][1] || j === i)) q.lineTo(...P(I[++j])); q.lineTo(...P([Math.min(1, I[j][0] + 0.07), 0])); q.lineTo(...P([bx, by])); q.lineTo(...P([ax, ay])); q.fill(); }
    q.strokeStyle = f.vrch[2]; q.lineWidth = 4; q.beginPath(); I.forEach((p) => q.lineTo(...P(p))); q.stroke(); q.lineWidth = 2.6; for (const [i, ax, ay, bx, by] of h.chr) { q.beginPath(); q.moveTo(...P(I[i])); q.lineTo(...P([ax, ay])); q.lineTo(...P([bx, by])); q.stroke(); for (const u of [0.35, 0.7]) { const m = [I[i][0] + (ax - I[i][0]) * u, I[i][1] + (ay - I[i][1]) * u]; q.beginPath(); q.moveTo(...P(m)); q.lineTo(...P([m[0] + 0.045 * (i % 2 ? 1 : -1), m[1] - 0.17])); q.stroke(); } } }
  // spodok a tri vlny
  { const n = krivka([[0, 0.6], [0.17, 0.72], [0.32, 0.95], [0.4, 1.1], [1, 1.1]]); pas(n, dno, f.spod, 0, 0.42); }
  const do2 = (a) => { const g = q.createLinearGradient(0, 0, W, 0); g.addColorStop(0, a[0]); g.addColorStop(0.45, a[0]); g.addColorStop(0.8, a[1]); g.addColorStop(1, a[0]); return g; };
  pas(K[2], K[3], prechod(f.C[0], f.C[1], 0.05, 0.95)); pas(K[1], K[2], do2(f.B)); pas(K[0], K[1], prechod(f.A[0], f.A[1], 0.15, 0.85), 0, 1);
  jas(() => vlakna(K[0], K[1], 9, '#ffffff', 2, 0, 1), 0.36); jas(() => vlakna(K[1], K[2], 13, '#ffffff', 2, 0, 1), 0.36); jas(() => vlakna(K[2], K[3], 8, '#ffffff', 2, 0, 1), 0.42);
  { const n = krivka([[0, 0.92], [0.13, 0.98], [0.25, 1.2], [0.4, 1.5]]); jas(() => vlakna(K[3], n, 6, f.B[0], 2, 0, 0.36), 0.3); }
  // druhý koniec: pokojná plocha pod vlnami, ktoré nad ňou vybehnú až k streche
  pas(K[3], dno, prechod(f.k2[1], f.k2[0], 0.68, 0.88), 0.62, 1); jas(() => vlakna(K[3], (x) => K[3](x) + 0.95, 15, '#ffffff', 2, 0.64, 0.99), 0.3);
  // čelo druhého konca: pás pod oknami a farebný spodok
  q.fillStyle = prechod(f.k2[0] + '00', f.k2[0], 0.92, 0.97); q.fillRect(X(0.92), 0, W, Y(0.56)); q.fillStyle = prechod(f.k2[1] + '00', f.k2[1], 0.93, 0.975); q.fillRect(X(0.93), Y(0.56), W, Y(0.22)); q.fillStyle = prechod(f.jaz[1] + '00', f.jaz[1], 0.92, 0.985); q.fillRect(X(0.92), Y(0.78), W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** zberá plochy skrine a dá im súradnice kresby; na oboch bokoch je tá istá, zrkadlovo otočená */
export class Kresba {
  constructor(h) { this.h = h; this.p = []; this.u = []; this.n = []; }
  tri(a, b, c) { const u = [0, 1, 2].map((i) => b[i] - a[i]), v = [0, 1, 2].map((i) => c[i] - a[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; for (const q of [a, b, c]) { this.p.push(...q); this.n.push(n[0] / l, n[1] / l, n[2] / l); this.u.push((q[2] - Z0) / (Z1 - Z0), (q[1] - Y0) / (Y1 - Y0)); } }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  build() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(this.p.length).fill(1), 3));
    let t = KES.get(this.h.id); if (!t) KES.set(this.h.id, t = kresba(this.h)); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, vertexColors: true, roughness: 0.42, metalness: 0.05 })); m.castShadow = m.receiveShadow = true; m.userData.kresba = 1; /* z diaľky ju dialka.js nechá s obrázkom */ return m;
  }
}
