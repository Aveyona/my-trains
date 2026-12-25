// Graffiti na staniciach: vlastné nápisy, podpisy a kresby (žiadne nekopíruje skutočné dielo).
const FARBY = { modra: ['#a9dcf2', '#3f86bd', '#17191c', '#5e2769'], ohen: ['#ffe07a', '#d8452a', '#1c1412', '#f3f0e6'], zelena: ['#d4f07a', '#3c8f3a', '#10180f', '#e9c93a'], chrom: ['#f4f6f7', '#8f989e', '#14171a', '#b3262a'], ruzova: ['#ffc4e4', '#c2368c', '#1c0f1a', '#54c0c4'] };
const nahoda = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
/** veľký farebný nápis s obrysom, tieňom a bublinami */
export const napis = (text, paleta = 'modra', seed = 7) => (g, w, h) => {
  const r = nahoda(seed * 7919 + 1), [f0, f1, ob, von] = FARBY[paleta], Z = [...text], n = Z.length; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 30; i++) { g.fillStyle = [von, f1, ob, von][i % 4]; g.globalAlpha = 0.8; g.beginPath(); g.arc(w * (0.06 + 0.88 * i / 29), h * (0.5 + (i % 2 ? 0.2 : -0.24) + (r() - 0.5) * 0.1), h * (0.05 + r() * 0.09), 0, 7); g.fill(); } g.globalAlpha = 1;
  const V = Math.min(h * 0.68, w * 1.18 / n), P = Z.map((z, i) => [z, w * (0.5 + (i - (n - 1) / 2) * 0.86 / n), h * (0.53 + (i % 2 ? 0.035 : -0.035)), (r() - 0.5) * 0.24, 0.94 + r() * 0.16]), kazde = (f) => { for (const [z, x, y, a, s] of P) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s * 1.12); g.font = `900 ${V}px "Arial Black", Arial, sans-serif`; f(z); g.restore(); } };
  kazde((z) => { g.strokeStyle = von; g.lineWidth = V * 0.3; g.strokeText(z, 0, 0); }); kazde((z) => { g.strokeStyle = g.fillStyle = ob; g.lineWidth = V * 0.17; for (let e = 0; e < 5; e++) g.strokeText(z, V * 0.016 * e, V * 0.016 * e); });
  kazde((z) => { const q = g.createLinearGradient(0, -V * 0.42, 0, V * 0.42); q.addColorStop(0, f0); q.addColorStop(0.55, f1); q.addColorStop(1, f0); g.fillStyle = q; g.fillText(z, 0, 0); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = V * 0.018; g.strokeText(z, -V * 0.018, -V * 0.018); });
  for (let i = 0; i < 7; i++) { const x = w * (0.1 + r() * 0.8), y = h * 0.8; g.strokeStyle = ob; g.lineWidth = V * 0.014; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h * (0.06 + r() * 0.1)); g.stroke(); }
};
/** rýchle podpisy sprejom */
export const podpisy = (seed, n = 3) => (g, w, h) => {
  const r = nahoda(seed * 104729 + 3), S = ['Edo', 'VLK 87', 'Šina', 'RUDO', 'Ťuk', 'max', 'Koľaj', 'ZETA', 'oko', 'BUM']; r(); g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < n; i++) { const t = S[r() * S.length | 0], u = w / n, x = u * (i + 0.5), y = h * (0.38 + r() * 0.24), v = Math.min(h * 0.5, u * 1.5 / t.length); g.save(); g.translate(x, y); g.rotate(-0.06 - r() * 0.14); g.transform(1, 0, -0.22, 1, 0, 0); g.font = `italic 700 ${v}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`; g.strokeStyle = g.fillStyle = ['#16181a', '#2447a0', '#a3262c', '#1c1d20', '#1f6b3a'][r() * 5 | 0]; g.lineWidth = v * 0.07; g.fillText(t, 0, 0); g.strokeText(t, 0, 0); const q = u * 0.36; g.beginPath(); g.moveTo(-q, v * 0.52); g.quadraticCurveTo(0, v * 0.72, q, v * 0.44); g.lineTo(q * 0.5, v * 0.74); g.stroke(); g.lineWidth = v * 0.03; for (let k = 0; k < 3; k++) { const a = (r() - 0.5) * q * 1.6; g.beginPath(); g.moveTo(a, v * 0.3); g.lineTo(a, v * (0.6 + r() * 0.5)); g.stroke(); } g.restore(); }
};
/** usmiaty rušeň s oblakmi dymu */
export const vlacik = (g, w, h) => {
  g.fillStyle = '#5a86cf'; for (const [x, y, q] of [[0.14, 0.22, 0.09], [0.3, 0.12, 0.07], [0.72, 0.1, 0.08], [0.88, 0.25, 0.1], [0.09, 0.5, 0.07]]) for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(w * x + Math.cos(i * 1.257) * h * q * 0.7, h * y + Math.sin(i * 1.257) * h * q * 0.7, h * q * 0.6, 0, 7); g.fill(); }
  const X = w * 0.24, W = w * 0.52, R = w * 0.12; g.lineWidth = h * 0.035; g.strokeStyle = '#e9d23e'; g.fillStyle = '#2f7d44'; g.beginPath(); g.moveTo(X, h); g.lineTo(X, h * 0.4 + R); g.quadraticCurveTo(X, h * 0.4, X + R, h * 0.4); g.lineTo(X + W - R, h * 0.4); g.quadraticCurveTo(X + W, h * 0.4, X + W, h * 0.4 + R); g.lineTo(X + W, h); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.fillStyle = '#eef0ea'; g.beginPath(); g.arc(w * 0.5 + s * w * 0.11, h * 0.6, h * 0.085, 0, 7); g.fill(); g.fillStyle = '#16181a'; g.beginPath(); g.arc(w * 0.5 + s * w * 0.1, h * 0.61, h * 0.04, 0, 7); g.fill(); } g.strokeStyle = '#16181a'; g.lineWidth = h * 0.025; g.beginPath(); g.arc(w * 0.5, h * 0.72, h * 0.13, 0.4, 2.74); g.stroke();
};
